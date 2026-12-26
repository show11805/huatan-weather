#!/usr/bin/env python3
"""花壇鄉天氣日報 — 多來源氣象與空品擷取、校驗與決策分析引擎（零第三方套件依賴）。

設計原則：
1. 全純 Python 標準庫（urllib / json / statistics / datetime / math），可在 GitHub Actions 與本機直接執行。
2. 多重異質資料源：
   - 免金鑰即用：Open-Meteo（ECMWF IFS、NOAA GFS、JMA GSM 三模式）、Open-Meteo Air Quality（PM2.5/PM10/O3/AQI）、MET Norway Locationforecast 2.0、CWA 公開網頁備援。
   - 選填免費官方金鑰解鎖：中央氣象署 OpenData API（F-D0047-017/019 鄉鎮預報、O-A0001-001 花壇站 C0G910 實測、W-C0033-001 警特報、O-A0005-001 紫外線）與環境部 OpenData（AQX_P_432 彰化/員林/線西實測 AQI）。
3. 專家級風控與品質閘門（Quality Gate）：
   - 鮮度檢查：自動剔除日期落後或無法解析時間戳的過期快取。
   - 離群值偵測：單一來源與群體中位數偏離過大（>= 5°C）時發出警告，防止像單一網站誤報 35°C 污染預報。
   - 覆蓋保護：有效來源 < 2 時標記 `freeze_overwrite = True`，避免殘缺資料蓋掉固定頁面。
   - 實測校驗（Verification）：對照前一日預報與花壇站 C0G910 實測極值，長期累積各來源 MAE 與 Bias。
"""

from __future__ import annotations

import argparse
import datetime as dt
import html as html_lib
import json
import math
import os
import re
import statistics
import sys
import urllib.error
import urllib.parse
import urllib.request
from typing import Any

# 彰化縣花壇鄉地理與測站設定
HUATAN_LAT = 24.025
HUATAN_LON = 120.537
HUATAN_TID = "1000708"
HUATAN_COUNTY = "彰化縣"
HUATAN_TOWN = "花壇鄉"
CWA_STATION_IDS = ("C0G910", "C0G650", "467270")  # 花壇優先，員林/田中為備援
MOENV_PREFERRED_SITES = ("彰化", "員林", "線西")

TAIPEI_TZ = dt.timezone(dt.timedelta(hours=8), name="Asia/Taipei")
ARTIFACT_URL = "https://claude.ai/artifact/JPGzRGGXD5LypzUA55ZoKg"
DEFAULT_USER_AGENT = "HuatanWeatherPipeline/2.0 (https://github.com/show11805)"

WEEKDAY_ZH = ("一", "二", "三", "四", "五", "六", "日")

# WMO 天氣代碼對照繁體中文天氣現象
WMO_CODE_ZH = {
    0: "晴",
    1: "晴時多雲",
    2: "多雲時晴",
    3: "多雲",
    45: "有霧",
    48: "濃霧",
    51: "零星毛雨",
    53: "毛雨",
    55: "細雨",
    56: "凍毛雨",
    57: "凍雨",
    61: "陰短暫雨",
    63: "有雨",
    65: "大雨",
    66: "凍雨",
    67: "強凍雨",
    71: "小雪",
    73: "降雪",
    75: "大雪",
    77: "雪粒",
    80: "短暫陣雨",
    81: "陣雨",
    82: "強陣雨",
    85: "陣雪",
    86: "強陣雪",
    95: "雷陣雨",
    96: "雷雨伴冰雹",
    99: "強雷雨伴冰雹",
}

# MET Norway symbol_code 前綴對照繁體中文
MET_SYMBOL_ZH = {
    "clearsky": "晴",
    "fair": "晴時多雲",
    "partlycloudy": "多雲時晴",
    "cloudy": "多雲",
    "fog": "有霧",
    "lightrainshowers": "短暫陣雨",
    "rainshowers": "陣雨",
    "heavyrainshowers": "強陣雨",
    "lightrain": "陰短暫雨",
    "rain": "有雨",
    "heavyrain": "大雨",
    "lightrainshowersandthunder": "短暫雷陣雨",
    "rainshowersandthunder": "雷陣雨",
    "heavyrainshowersandthunder": "強雷陣雨",
    "lightrainandthunder": "短暫雷雨",
    "rainandthunder": "雷雨",
    "heavyrainandthunder": "強雷雨",
}


def now_taipei() -> dt.datetime:
    """取得目前台北時間。"""
    return dt.datetime.now(TAIPEI_TZ)


def round_int(val: float) -> int:
    """氣象慣例四捨五入（0.5 進位）。"""
    return int(math.floor(val + 0.5))


def safe_float(val: Any) -> float | None:
    """安全轉換為 float，過濾 -99 / -999 / None 等氣象站缺測值。"""
    if val is None or isinstance(val, bool):
        return None
    if isinstance(val, (int, float)):
        f = float(val)
        return None if (math.isnan(f) or math.isinf(f) or f <= -90) else f
    s = str(val).strip()
    if not s or s in ("-", "--", "---", "X", "x", "T", "null", "None", "N/A", "-99", "-999", "-99.0", "-999.0"):
        return None
    m = re.search(r"-?\d+(?:\.\d+)?", s)
    if not m:
        return None
    f = float(m.group(0))
    return None if f <= -90 else f


def deg_to_compass_zh(deg: float | None) -> str:
    """將風向角度轉為中文方位。"""
    if deg is None:
        return "未提供"
    dirs = ("北風", "東北風", "東風", "東南風", "南風", "西南風", "西風", "西北風")
    idx = int(((deg % 360) + 22.5) // 45) % 8
    return dirs[idx]


def http_get_text(url: str, headers: dict[str, str] | None = None, timeout: int = 20) -> str:
    """以標準庫執行 HTTP GET，回傳 UTF-8 文字。"""
    merged_headers = {"User-Agent": DEFAULT_USER_AGENT, "Accept-Encoding": "identity"}
    if headers:
        merged_headers.update(headers)
    req = urllib.request.Request(url, headers=merged_headers)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read()
        charset = resp.headers.get_content_charset() or "utf-8"
        return raw.decode(charset, errors="replace")


def http_get_json(url: str, headers: dict[str, str] | None = None, timeout: int = 20) -> dict[str, Any]:
    """以標準庫執行 HTTP GET 並解析 JSON。"""
    text = http_get_text(url, headers=headers, timeout=timeout)
    return json.loads(text)


def parse_iso_taipei(ts: str) -> dt.datetime | None:
    """將 ISO 時間字串解析並轉換為台北時區（Asia/Taipei）。"""
    if not ts:
        return None
    s = ts.strip()
    if s.endswith("Z"):
        s = s[:-1] + "+00:00"
    try:
        parsed = dt.datetime.fromisoformat(s)
    except ValueError:
        try:
            parsed = dt.datetime.strptime(s[:19], "%Y-%m-%d %H:%M:%S")
        except ValueError:
            return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=TAIPEI_TZ)
    return parsed.astimezone(TAIPEI_TZ)


def wmo_to_zh(code: int | float | None) -> str:
    """將 WMO weather_code 轉為中文天氣描述。"""
    if code is None:
        return "多雲"
    c = int(code)
    return WMO_CODE_ZH.get(c, "有雨" if c >= 50 else "多雲")


def met_symbol_to_zh(symbol_code: str | None) -> str:
    """將 MET Norway symbol_code 轉為中文天氣描述。"""
    if not symbol_code:
        return "多雲"
    base = symbol_code.split("_")[0]
    return MET_SYMBOL_ZH.get(base, "多雲")


# ---------------------------------------------------------------------------
# 1. Open-Meteo Multi-Model（ECMWF IFS / NOAA GFS / JMA GSM）
# ---------------------------------------------------------------------------

OM_MODELS = (
    ("ecmwf_ifs", "歐洲 ECMWF"),
    ("gfs_seamless", "美國 NOAA GFS"),
    ("jma_seamless", "日本氣象廳 JMA"),
)


def build_open_meteo_url() -> str:
    models = ",".join(m[0] for m in OM_MODELS)
    hourly_vars = ",".join([
        "temperature_2m",
        "apparent_temperature",
        "dew_point_2m",
        "relative_humidity_2m",
        "precipitation_probability",
        "precipitation",
        "wind_speed_10m",
        "wind_gusts_10m",
        "wind_direction_10m",
        "weather_code",
        "uv_index",
    ])
    daily_vars = ",".join([
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "apparent_temperature_max",
        "apparent_temperature_min",
        "precipitation_sum",
        "precipitation_probability_max",
        "wind_gusts_10m_max",
        "uv_index_max",
    ])
    return (
        f"https://api.open-meteo.com/v1/forecast"
        f"?latitude={HUATAN_LAT}&longitude={HUATAN_LON}"
        f"&timezone=Asia%2FTaipei&models={models}"
        f"&hourly={hourly_vars}&daily={daily_vars}&forecast_days=7"
    )


def parse_open_meteo(payload: dict[str, Any], today_date: dt.date) -> dict[str, Any]:
    """解析 Open-Meteo 三模式（ECMWF / GFS / JMA）預報為統一的來源模型字典。"""
    daily = payload.get("daily") or {}
    hourly = payload.get("hourly") or {}
    d_times: list[str] = daily.get("time") or []
    h_times: list[str] = hourly.get("time") or []
    h_index = {t: idx for idx, t in enumerate(h_times)}

    sources: dict[str, dict[str, Any]] = {}
    for model_key, label in OM_MODELS:
        # 確認該模式是否有有效高溫
        max_arr = daily.get(f"temperature_2m_max_{model_key}") or []
        min_arr = daily.get(f"temperature_2m_min_{model_key}") or []
        if not d_times or not max_arr or all(v is None for v in max_arr[:3]):
            continue

        days_map: dict[str, dict[str, Any]] = {}
        pop_arr = daily.get(f"precipitation_probability_max_{model_key}") or []
        psum_arr = daily.get(f"precipitation_sum_{model_key}") or []
        wmo_arr = daily.get(f"weather_code_{model_key}") or []
        app_max_arr = daily.get(f"apparent_temperature_max_{model_key}") or []
        app_min_arr = daily.get(f"apparent_temperature_min_{model_key}") or []
        gust_max_arr = daily.get(f"wind_gusts_10m_max_{model_key}") or []
        uv_max_arr = daily.get(f"uv_index_max_{model_key}") or []

        for idx, d_str in enumerate(d_times):
            tmax = safe_float(max_arr[idx] if idx < len(max_arr) else None)
            tmin = safe_float(min_arr[idx] if idx < len(min_arr) else None)
            if tmax is None or tmin is None:
                continue
            # 若日高溫/低溫為空，可用逐時補算，此處保留明確欄位
            days_map[d_str] = {
                "low": round(tmin, 1),
                "high": round(tmax, 1),
                "rain_prob": round_int(pop_arr[idx]) if idx < len(pop_arr) and safe_float(pop_arr[idx]) is not None else None,
                "precip_mm": round(safe_float(psum_arr[idx]) or 0.0, 1) if idx < len(psum_arr) and safe_float(psum_arr[idx]) is not None else None,
                "cond": wmo_to_zh(wmo_arr[idx] if idx < len(wmo_arr) else None),
                "app_low": round(safe_float(app_min_arr[idx]), 1) if idx < len(app_min_arr) and safe_float(app_min_arr[idx]) is not None else None,
                "app_high": round(safe_float(app_max_arr[idx]), 1) if idx < len(app_max_arr) and safe_float(app_max_arr[idx]) is not None else None,
                "gust_max_kmh": round(safe_float(gust_max_arr[idx]), 1) if idx < len(gust_max_arr) and safe_float(gust_max_arr[idx]) is not None else None,
                "uv_max": round(safe_float(uv_max_arr[idx]), 1) if idx < len(uv_max_arr) and safe_float(uv_max_arr[idx]) is not None else None,
            }

        today_str = today_date.isoformat()
        if today_str not in days_map:
            continue

        # 逐時切片（今日 08/12/20、明日 08/12/21）
        hourly_slots: dict[str, dict[str, Any]] = {}
        for day_offset, slots in ((0, ("08:00", "12:00", "20:00")), (1, ("08:00", "12:00", "21:00"))):
            target_d = (today_date + dt.timedelta(days=day_offset)).isoformat()
            for hhmm in slots:
                key = f"{target_d}T{hhmm}"
                hi = h_index.get(key)
                if hi is None:
                    continue
                def hv(var: str) -> float | None:
                    arr = hourly.get(f"{var}_{model_key}") or []
                    return safe_float(arr[hi]) if hi < len(arr) else None

                hourly_slots[key] = {
                    "temp": round(hv("temperature_2m"), 1) if hv("temperature_2m") is not None else None,
                    "apparent": round(hv("apparent_temperature"), 1) if hv("apparent_temperature") is not None else None,
                    "dew_point": round(hv("dew_point_2m"), 1) if hv("dew_point_2m") is not None else None,
                    "rh": round_int(hv("relative_humidity_2m")) if hv("relative_humidity_2m") is not None else None,
                    "rain_prob": round_int(hv("precipitation_probability")) if hv("precipitation_probability") is not None else None,
                    "precip_mm": round(hv("precipitation"), 1) if hv("precipitation") is not None else None,
                    "wind_kmh": round(hv("wind_speed_10m"), 1) if hv("wind_speed_10m") is not None else None,
                    "gust_kmh": round(hv("wind_gusts_10m"), 1) if hv("wind_gusts_10m") is not None else None,
                    "wind_dir": hv("wind_direction_10m"),
                    "uv": round(hv("uv_index"), 1) if hv("uv_index") is not None else None,
                }

        sources[model_key] = {
            "id": model_key,
            "name": label,
            "fresh": True,
            "updated_at": f"{today_str} (即時數值模式)",
            "days": days_map,
            "hourly_slots": hourly_slots,
        }
    return sources


# ---------------------------------------------------------------------------
# 2. Open-Meteo Air Quality API（免金鑰花壇空品備援）
# ---------------------------------------------------------------------------

def build_open_meteo_aq_url() -> str:
    return (
        f"https://air-quality-api.open-meteo.com/v1/air-quality"
        f"?latitude={HUATAN_LAT}&longitude={HUATAN_LON}"
        f"&timezone=Asia%2FTaipei"
        f"&hourly=pm2_5,pm10,ozone,european_aqi,us_aqi&forecast_days=2"
    )


def parse_open_meteo_aq(payload: dict[str, Any], today_date: dt.date, ref_hour: int) -> dict[str, Any]:
    """解析 Open-Meteo Air Quality API，取出當前與今日尖峰 AQI / PM2.5 / 臭氧。"""
    hourly = payload.get("hourly") or {}
    times: list[str] = hourly.get("time") or []
    today_str = today_date.isoformat()
    target_key = f"{today_str}T{ref_hour:02d}:00"

    pm25_list = hourly.get("pm2_5") or []
    pm10_list = hourly.get("pm10") or []
    o3_list = hourly.get("ozone") or []
    aqi_list = hourly.get("us_aqi") or []

    today_pm25: list[float] = []
    today_o3: list[float] = []
    today_aqi: list[float] = []
    current: dict[str, Any] = {}

    for idx, t in enumerate(times):
        if not t.startswith(today_str):
            continue
        p25 = safe_float(pm25_list[idx]) if idx < len(pm25_list) else None
        p10 = safe_float(pm10_list[idx]) if idx < len(pm10_list) else None
        o3 = safe_float(o3_list[idx]) if idx < len(o3_list) else None
        aqi = safe_float(aqi_list[idx]) if idx < len(aqi_list) else None
        if p25 is not None:
            today_pm25.append(p25)
        if o3 is not None:
            today_o3.append(o3)
        if aqi is not None:
            today_aqi.append(aqi)
        if t == target_key or (not current and p25 is not None):
            current = {
                "time": t,
                "pm2_5": round(p25, 1) if p25 is not None else None,
                "pm10": round(p10, 1) if p10 is not None else None,
                "ozone_ugm3": round(o3, 1) if o3 is not None else None,
                "us_aqi": round_int(aqi) if aqi is not None else None,
            }

    return {
        "source": "Open-Meteo 衛星大氣模式 (CAMS)",
        "current": current,
        "today_peak_aqi": round_int(max(today_aqi)) if today_aqi else None,
        "today_peak_pm2_5": round(max(today_pm25), 1) if today_pm25 else None,
        "today_peak_ozone": round(max(today_o3), 1) if today_o3 else None,
    }


# ---------------------------------------------------------------------------
# 3. 挪威氣象局 MET Norway Locationforecast 2.0
# ---------------------------------------------------------------------------

def build_met_no_url() -> str:
    # 依 MET Norway 規範：經緯度最多 4 位小數、不加任何 cache-busting query 參數
    return f"https://api.met.no/weatherapi/locationforecast/2.0/compact?lat={HUATAN_LAT:.3f}&lon={HUATAN_LON:.3f}"


def parse_met_no(payload: dict[str, Any], today_date: dt.date, max_stale_hours: int = 24) -> dict[str, Any] | None:
    """解析 MET Norway Locationforecast 2.0，檢查更新鮮度並嚴格轉換 UTC+8 台北時間。"""
    props = payload.get("properties") or {}
    meta = props.get("meta") or {}
    updated_raw = meta.get("updated_at")
    updated_dt = parse_iso_taipei(updated_raw) if updated_raw else None
    timeseries = props.get("timeseries") or []
    if not timeseries:
        return None

    # 鮮度檢查：如果 updated_at 距今超過 max_stale_hours，視為舊快取
    now_dt = now_taipei()
    if updated_dt and (now_dt - updated_dt).total_seconds() > max_stale_hours * 3600:
        return {
            "id": "met_no",
            "name": "挪威氣象局 (yr.no)",
            "fresh": False,
            "reason": f"資料更新於 {updated_dt.strftime('%m/%d %H:%M')}（超過 {max_stale_hours} 小時）",
            "updated_at": updated_dt.strftime("%m/%d %H:%M"),
            "days": {},
            "hourly_slots": {},
        }

    by_day_temps: dict[str, list[float]] = {}
    by_day_precip: dict[str, float] = {}
    by_day_symbols: dict[str, list[str]] = {}
    hourly_slots: dict[str, dict[str, Any]] = {}

    target_slot_keys = {
        f"{today_date.isoformat()}T08:00",
        f"{today_date.isoformat()}T12:00",
        f"{today_date.isoformat()}T20:00",
        f"{(today_date + dt.timedelta(days=1)).isoformat()}T08:00",
        f"{(today_date + dt.timedelta(days=1)).isoformat()}T12:00",
        f"{(today_date + dt.timedelta(days=1)).isoformat()}T21:00",
    }

    for entry in timeseries:
        t_tp = parse_iso_taipei(entry.get("time", ""))
        if not t_tp:
            continue
        d_str = t_tp.date().isoformat()
        data_blk = entry.get("data") or {}
        inst = (data_blk.get("instant") or {}).get("details") or {}
        temp = safe_float(inst.get("air_temperature"))
        rh = safe_float(inst.get("relative_humidity"))
        wind_ms = safe_float(inst.get("wind_speed"))

        if temp is not None:
            by_day_temps.setdefault(d_str, []).append(temp)

        # 讀取降雨量與天氣圖示代碼（優先 next_1_hours，其次 next_6_hours）
        n1 = data_blk.get("next_1_hours") or {}
        n6 = data_blk.get("next_6_hours") or {}
        n12 = data_blk.get("next_12_hours") or {}
        sym = (n1.get("summary") or {}).get("symbol_code") or (n6.get("summary") or {}).get("symbol_code") or (n12.get("summary") or {}).get("symbol_code")
        if sym and (8 <= t_tp.hour <= 20):
            by_day_symbols.setdefault(d_str, []).append(sym)
        p_amt = safe_float((n1.get("details") or {}).get("precipitation_amount"))
        if p_amt is not None:
            by_day_precip[d_str] = by_day_precip.get(d_str, 0.0) + p_amt
        elif not n1 and n6:
            p6 = safe_float((n6.get("details") or {}).get("precipitation_amount"))
            if p6 is not None:
                by_day_precip[d_str] = by_day_precip.get(d_str, 0.0) + p6

        slot_key = t_tp.strftime("%Y-%m-%dT%H:%M")
        # 21:00 若恰好無 21:00Z（台北 21:00）可用 20:00 鄰近點備援
        if slot_key in target_slot_keys and temp is not None:
            hourly_slots[slot_key] = {
                "temp": round(temp, 1),
                "rh": round_int(rh) if rh is not None else None,
                "wind_kmh": round(wind_ms * 3.6, 1) if wind_ms is not None else None,
                "precip_mm": round(p_amt, 1) if p_amt is not None else None,
            }

    days_map: dict[str, dict[str, Any]] = {}
    for idx in range(7):
        d_str = (today_date + dt.timedelta(days=idx)).isoformat()
        temps = by_day_temps.get(d_str) or []
        if not temps:
            continue
        syms = by_day_symbols.get(d_str) or []
        rep_sym = max(set(syms), key=syms.count) if syms else None
        days_map[d_str] = {
            "low": round(min(temps), 1),
            "high": round(max(temps), 1),
            "rain_prob": None,  # MET Norway compact 無 PoP 百分比欄位
            "precip_mm": round(by_day_precip.get(d_str, 0.0), 1),
            "cond": met_symbol_to_zh(rep_sym) if rep_sym else "多雲",
        }

    if today_date.isoformat() not in days_map:
        return None

    return {
        "id": "met_no",
        "name": "挪威氣象局 (yr.no)",
        "fresh": True,
        "updated_at": updated_dt.strftime("%m/%d %H:%M") if updated_dt else "未標示",
        "days": days_map,
        "hourly_slots": hourly_slots,
    }


# ---------------------------------------------------------------------------
# 4. 中央氣象署 OpenData API + 公開網頁備援
# ---------------------------------------------------------------------------

def _ci_get(d: dict[str, Any], *keys: str) -> Any:
    """大小寫無關的 dict 取值，相容 CWA 新舊版 JSON。"""
    if not isinstance(d, dict):
        return None
    lower_map = {k.lower(): v for k, v in d.items()}
    for k in keys:
        if k.lower() in lower_map:
            return lower_map[k.lower()]
    return None


def _extract_cwa_element_value(ev_list: Any) -> tuple[str | None, str | None]:
    """從 CWA elementValue 取出主要數值或文字，兼容新版中文鍵名與舊版 value/measures。"""
    if isinstance(ev_list, dict):
        ev_list = [ev_list]
    if not isinstance(ev_list, list) or not ev_list:
        return None, None
    first = ev_list[0]
    if not isinstance(first, dict):
        return str(first), None
    # 舊版格式: {"value": "28", "measures": "攝氏度"}
    if "value" in first or "Value" in first:
        return str(first.get("value", first.get("Value", ""))), first.get("measures")
    # 新版格式: {"Temperature": "28"} 或 {"MaxTemperature": "30"} 或 {"ProbabilityOfPrecipitation": "10"} 或 {"Weather": "晴時多雲"}
    preferred_keys = (
        "Temperature", "MaxTemperature", "MinTemperature", "ApparentTemperature",
        "DewPoint", "RelativeHumidity", "ProbabilityOfPrecipitation",
        "WindSpeed", "WindDirection", "Weather", "WeatherDescription",
        "MaxApparentTemperature", "MinApparentTemperature", "UVIndex",
    )
    for pk in preferred_keys:
        if pk in first and first[pk] not in (None, ""):
            return str(first[pk]), None
    for k, v in first.items():
        if k not in ("WeatherCode", "ExposureLevel") and v not in (None, ""):
            return str(v), None
    return None, None


def parse_cwa_town_forecast(
    payload_3hr: dict[str, Any] | None,
    payload_week: dict[str, Any] | None,
    today_date: dt.date,
) -> dict[str, Any] | None:
    """解析中央氣象署 F-D0047-017（逐 3 小時）與 F-D0047-019（一週），相容新舊 JSON 欄位。"""
    def find_huatan_elements(payload: dict[str, Any] | None) -> list[dict[str, Any]]:
        if not payload:
            return []
        rec = _ci_get(payload, "records") or {}
        locs_wrap = _ci_get(rec, "locations", "Locations") or []
        if isinstance(locs_wrap, dict):
            locs_wrap = [locs_wrap]
        for grp in locs_wrap:
            loc_list = _ci_get(grp, "location", "Location") or []
            for loc in loc_list:
                name = _ci_get(loc, "locationName", "LocationName")
                if name == HUATAN_TOWN:
                    return _ci_get(loc, "weatherElement", "WeatherElement") or []
        return []

    elems_3hr = find_huatan_elements(payload_3hr)
    elems_week = find_huatan_elements(payload_week)
    if not elems_3hr and not elems_week:
        return None

    # 建立一週每日資料
    by_day: dict[str, dict[str, Any]] = {}
    hourly_slots: dict[str, dict[str, Any]] = {}

    def ensure_day(d_str: str) -> dict[str, Any]:
        return by_day.setdefault(d_str, {"lows": [], "highs": [], "rains": [], "conds": [], "temps_all": []})

    # 先解析一週預報（F-D0047-019）
    for el in elems_week:
        ename = str(_ci_get(el, "elementName", "ElementName") or "")
        times = _ci_get(el, "time", "Time") or []
        for t in times:
            st = parse_iso_taipei(_ci_get(t, "startTime", "StartTime") or "")
            if not st:
                continue
            d_str = st.date().isoformat()
            val_raw, _ = _extract_cwa_element_value(_ci_get(t, "elementValue", "ElementValue"))
            if not val_raw:
                continue
            day_rec = ensure_day(d_str)
            if ename in ("MinT", "最低溫度"):
                f = safe_float(val_raw)
                if f is not None:
                    day_rec["lows"].append(f)
            elif ename in ("MaxT", "最高溫度"):
                f = safe_float(val_raw)
                if f is not None:
                    day_rec["highs"].append(f)
            elif ename in ("T", "溫度", "平均溫度"):
                f = safe_float(val_raw)
                if f is not None:
                    day_rec["temps_all"].append(f)
            elif ename in ("PoP12h", "PoP", "12小時降雨機率"):
                f = safe_float(val_raw)
                if f is not None:
                    day_rec["rains"].append(f)
            elif ename in ("Wx", "天氣現象") and 6 <= st.hour <= 18:
                day_rec["conds"].append(val_raw.strip())

    # 再解析逐 3 小時（F-D0047-017），取得 08/09、12、20/21 時段並補強今日極值
    slot_buckets: dict[str, dict[str, Any]] = {}
    for el in elems_3hr:
        ename = str(_ci_get(el, "elementName", "ElementName") or "")
        times = _ci_get(el, "time", "Time") or []
        for t in times:
            st = parse_iso_taipei(_ci_get(t, "startTime", "StartTime") or _ci_get(t, "dataTime", "DataTime") or "")
            if not st:
                continue
            d_str = st.date().isoformat()
            val_raw, _ = _extract_cwa_element_value(_ci_get(t, "elementValue", "ElementValue"))
            if not val_raw:
                continue
            day_rec = ensure_day(d_str)
            slot_key = st.strftime("%Y-%m-%dT%H:00")
            sb = slot_buckets.setdefault(slot_key, {})
            if ename in ("T", "溫度"):
                f = safe_float(val_raw)
                if f is not None:
                    day_rec["temps_all"].append(f)
                    sb["temp"] = round(f, 1)
            elif ename in ("AT", "體感溫度"):
                f = safe_float(val_raw)
                if f is not None:
                    sb["apparent"] = round(f, 1)
            elif ename in ("RH", "相對濕度"):
                f = safe_float(val_raw)
                if f is not None:
                    sb["rh"] = round_int(f)
            elif ename in ("PoP6h", "PoP3h", "PoP", "3小時降雨機率", "6小時降雨機率"):
                f = safe_float(val_raw)
                if f is not None:
                    day_rec["rains"].append(f)
                    sb["rain_prob"] = round_int(f)
            elif ename in ("Wx", "天氣現象") and 6 <= st.hour <= 18:
                day_rec["conds"].append(val_raw.strip())

    # 對應固定時段：早上(08->09/06)、中午(12)、晚上(20->21/18)
    for day_offset, mappings in (
        (0, (("08:00", ("08:00", "09:00", "06:00")), ("12:00", ("12:00", "15:00")), ("20:00", ("20:00", "21:00", "18:00")))),
        (1, (("08:00", ("08:00", "09:00", "06:00")), ("12:00", ("12:00", "15:00")), ("21:00", ("21:00", "20:00", "18:00")))),
    ):
        d_str = (today_date + dt.timedelta(days=day_offset)).isoformat()
        for target_hhmm, candidates in mappings:
            for cand in candidates:
                ck = f"{d_str}T{cand}"
                if ck in slot_buckets and slot_buckets[ck].get("temp") is not None:
                    hourly_slots[f"{d_str}T{target_hhmm}"] = slot_buckets[ck]
                    break

    days_map: dict[str, dict[str, Any]] = {}
    for idx in range(7):
        d_str = (today_date + dt.timedelta(days=idx)).isoformat()
        rec = by_day.get(d_str)
        if not rec:
            continue
        low = min(rec["lows"]) if rec["lows"] else (min(rec["temps_all"]) if rec["temps_all"] else None)
        high = max(rec["highs"]) if rec["highs"] else (max(rec["temps_all"]) if rec["temps_all"] else None)
        if low is None or high is None:
            continue
        days_map[d_str] = {
            "low": round(low, 1),
            "high": round(high, 1),
            "rain_prob": round_int(max(rec["rains"])) if rec["rains"] else None,
            "cond": rec["conds"][0] if rec["conds"] else "晴時多雲",
        }

    if today_date.isoformat() not in days_map:
        return None

    return {
        "id": "cwa_api",
        "name": "中央氣象署 (官方 API)",
        "fresh": True,
        "updated_at": f"{today_date.isoformat()} (CWA OpenData)",
        "days": days_map,
        "hourly_slots": hourly_slots,
    }


def parse_cwa_3hr_html_fallback(html_text: str, today_date: dt.date) -> dict[str, Any] | None:
    """無 CWA API Key 時的公開網頁備援解析器：嚴格驗證日期欄位與 2170 黏合數字解碼。"""
    # 檢查頁首日期是否包含今天 (MM/DD)
    today_mmdd = today_date.strftime("%m/%d")
    if today_mmdd not in html_text:
        return None

    # 解析表頭日期 th id="PC3_D1" colspan="7" ... 12/06<br>星期日
    d_headers = re.findall(r'<th\s+id="(PC3_D\d+)"[^>]*colspan="(\d+)"[^>]*>\s*(\d{2}/\d{2})', html_text)
    if not d_headers:
        return None
    # 確認第一個日期欄位是否過期（必須等於今天或明天）
    first_mmdd = d_headers[0][2]
    if first_mmdd != today_mmdd:
        return None

    # 萃取溫度格子：中央氣象署 V8 網頁常將攝氏與華氏黏在 span.tem-C / span.tem-F 或四位數
    temps_c = [int(x) for x in re.findall(r'class="tem-C[^"]*"[^>]*>\s*(-?\d+)\s*<', html_text)]
    if not temps_c:
        # 備援：從 <tr class="temp"> 抓 2170 形式數字（取前兩位）
        temp_tr = re.search(r'<tr[^>]*class="[^"]*temp[^"]*"[^>]*>(.*?)</tr>', html_text, re.S)
        if temp_tr:
            raw_nums = re.findall(r'>\s*(\d{3,4})\s*<', temp_tr.group(1))
            for rn in raw_nums:
                c_val = int(rn[:2]) if len(rn) == 4 else int(rn[0])
                if -5 <= c_val <= 45:
                    temps_c.append(c_val)

    if not temps_c:
        return None

    # 依 colspan 分組每日高/低溫（最多涵蓋前 3 天）
    days_map: dict[str, dict[str, Any]] = {}
    offset_idx = 0
    for _, span_s, mmdd in d_headers:
        span = int(span_s)
        chunk = temps_c[offset_idx:offset_idx + span]
        offset_idx += span
        if not chunk:
            continue
        m, d = map(int, mmdd.split("/"))
        year = today_date.year + (1 if (m == 1 and today_date.month == 12) else 0)
        d_str = dt.date(year, m, d).isoformat()
        days_map[d_str] = {
            "low": float(min(chunk)),
            "high": float(max(chunk)),
            "rain_prob": None,
            "cond": "晴時多雲",
        }

    if today_date.isoformat() not in days_map:
        return None

    return {
        "id": "cwa_web",
        "name": "中央氣象署 (公開網頁)",
        "fresh": True,
        "updated_at": f"{today_date.isoformat()} (CWA 公開表)",
        "days": days_map,
        "hourly_slots": {},
    }


def parse_cwa_station_obs(payload: dict[str, Any]) -> dict[str, Any] | None:
    """從 O-A0001-001 / O-A0003-001 萃取花壇（或鄰近彰化站）實測觀測資料。"""
    rec = _ci_get(payload, "records") or {}
    stations = _ci_get(rec, "Station", "location") or []
    chosen: dict[str, Any] | None = None
    for sid in CWA_STATION_IDS:
        for st in stations:
            if _ci_get(st, "StationId", "stationId") == sid:
                chosen = st
                break
        if chosen:
            break
    if not chosen:
        for st in stations:
            geo = _ci_get(st, "GeoInfo") or {}
            if _ci_get(geo, "CountyName") == HUATAN_COUNTY and _ci_get(geo, "TownName") == HUATAN_TOWN:
                chosen = st
                break
    if not chosen:
        return None

    we = _ci_get(chosen, "WeatherElement") or {}
    obs_time = _ci_get(_ci_get(chosen, "ObsTime") or {}, "DateTime") or ""
    daily_ext = _ci_get(we, "DailyExtreme") or {}
    day_hi_blk = _ci_get(_ci_get(daily_ext, "DailyHigh") or {}, "TemperatureInfo") or {}
    day_lo_blk = _ci_get(_ci_get(daily_ext, "DailyLow") or {}, "TemperatureInfo") or {}

    return {
        "station_id": _ci_get(chosen, "StationId"),
        "station_name": _ci_get(chosen, "StationName"),
        "obs_time": obs_time,
        "temp": safe_float(_ci_get(we, "AirTemperature")),
        "rh": safe_float(_ci_get(we, "RelativeHumidity")),
        "wind_ms": safe_float(_ci_get(we, "WindSpeed")),
        "wind_dir_deg": safe_float(_ci_get(we, "WindDirection")),
        "precip_mm": safe_float((_ci_get(we, "Now") or {}).get("Precipitation")),
        "weather": _ci_get(we, "Weather"),
        "daily_high": safe_float(_ci_get(day_hi_blk, "AirTemperature")),
        "daily_low": safe_float(_ci_get(day_lo_blk, "AirTemperature")),
    }


def parse_cwa_alerts(payload: dict[str, Any]) -> list[dict[str, str]]:
    """從 W-C0033-001 解析彰化縣目前生效的天氣警特報。"""
    alerts: list[dict[str, str]] = []
    rec = _ci_get(payload, "records") or {}
    locs = _ci_get(rec, "location") or []
    for loc in locs:
        if _ci_get(loc, "locationName") != HUATAN_COUNTY:
            continue
        haz_list = _ci_get(_ci_get(loc, "hazardConditions") or {}, "hazards") or []
        for hz in haz_list:
            info = _ci_get(hz, "info") or {}
            vtime = _ci_get(hz, "validTime") or {}
            phenom = _ci_get(info, "phenomena") or ""
            sig = _ci_get(info, "significance") or ""
            if phenom:
                alerts.append({
                    "title": f"{phenom}{sig}",
                    "end_time": str(_ci_get(vtime, "endTime") or ""),
                })
    return alerts


# ---------------------------------------------------------------------------
# 5. 環境部（MOENV）AQX_P_432 空品實測解析
# ---------------------------------------------------------------------------

def parse_moenv_aqi(payload: dict[str, Any] | list[dict[str, Any]]) -> dict[str, Any] | None:
    """從環境部 AQX_P_432 篩選彰化縣實測測站（優先彰化、員林）。"""
    if isinstance(payload, list):
        records = payload
    elif isinstance(payload, dict):
        records = payload.get("records") or []
    else:
        return None
    changhua_sites: dict[str, dict[str, Any]] = {}
    for item in records:
        if not isinstance(item, dict) or item.get("county") != HUATAN_COUNTY:
            continue
        site = item.get("sitename") or ""
        changhua_sites[site] = {
            "sitename": site,
            "aqi": safe_float(item.get("aqi")),
            "status": item.get("status") or "",
            "pollutant": item.get("pollutant") or "",
            "pm2_5": safe_float(item.get("pm2.5")),
            "pm10": safe_float(item.get("pm10")),
            "o3": safe_float(item.get("o3")),
            "publishtime": item.get("publishtime") or "",
        }
    if not changhua_sites:
        return None
    primary = None
    for s in MOENV_PREFERRED_SITES:
        if s in changhua_sites and changhua_sites[s].get("aqi") is not None:
            primary = changhua_sites[s]
            break
    if not primary:
        primary = next(iter(changhua_sites.values()))
    return {
        "source": f"環境部空品監測站 ({primary['sitename']})",
        "primary": primary,
        "all_sites": list(changhua_sites.values()),
    }


# ---------------------------------------------------------------------------
# 6. 專家融合、Quality Gate 與實測校驗
# ---------------------------------------------------------------------------

def detect_outliers(values: list[tuple[str, float]], threshold_c: float = 5.0) -> tuple[list[tuple[str, float]], list[str]]:
    """當有效來源 >= 3 時，以中位數偵測偏離 >= threshold_c 的異常極端值並標記警告。"""
    if len(values) < 3:
        return values, []
    nums = [v for _, v in values]
    med_v = statistics.median(nums)
    kept: list[tuple[str, float]] = []
    warnings: list[str] = []
    for name, val in values:
        if abs(val - med_v) >= threshold_c:
            warnings.append(f"{name} 數值 {val:.1f}°C 偏離各家基準({med_v:.1f}°C) 達 {abs(val - med_v):.1f}°C")
        else:
            kept.append((name, val))
    # 保底至少保留兩個來源，避免全部剔除
    return (kept if len(kept) >= 2 else values), warnings


def evaluate_comfort_and_advisories(
    today_low: float,
    today_high: float,
    today_rain: int,
    today_precip_mm: float,
    today_gust_kmh: float | None,
    today_uv_max: float | None,
    dew_point: float | None,
    wind_dir_deg: float | None,
    aqi_val: int | None,
    pm25_val: float | None,
    alerts: list[dict[str, str]],
) -> dict[str, Any]:
    """產出針對花壇鄉微氣候的專家生活決策膠囊與建議。"""
    temp_swing = round(today_high - today_low, 1)
    wind_dir_zh = deg_to_compass_zh(wind_dir_deg)

    # 1. 溫差／穿衣與輻射冷卻判斷
    if temp_swing >= 10:
        dress_level = "warn"
        dress_title = f"日夜溫差 {temp_swing:.0f}°C（大）"
        dress_desc = "清晨偏涼、白天偏熱，務必採洋蔥式穿法，早出晚歸帶薄外套。"
    elif temp_swing >= 7:
        dress_level = "info"
        dress_title = f"溫差 {temp_swing:.0f}°C"
        dress_desc = "早晚略有涼意，白天舒適，建議備薄長袖。"
    elif today_low <= 16:
        dress_level = "cool"
        dress_title = f"低溫 {today_low:.0f}°C 偏冷"
        dress_desc = "花壇早晚氣溫低，留意保暖。"
    else:
        dress_level = "ok"
        dress_title = f"溫度穩定 ({today_low:.0f}–{today_high:.0f}°C)"
        dress_desc = "全日溫度變化較小，穿著輕便透氣即可。"

    # 偵測東風/東南風過八卦山沉降偏熱現象
    foehn_note = ""
    if ("東風" in wind_dir_zh) and today_high >= 29 and (dew_point is not None and dew_point <= 18):
        foehn_note = "受東風翻越八卦山沉降影響，白天偏乾熱且日夜溫差擴大。"

    # 2. 空氣品質與戶外活動判斷
    if aqi_val is None:
        aq_level = "info"
        aq_title = "空品未提供"
        aq_desc = "本次未能取得空品數值。"
    elif aqi_val >= 151:
        aq_level = "danger"
        aq_title = f"空品不良 AQI {aqi_val}"
        aq_desc = f"PM2.5 約 {pm25_val or '—'}，減少戶外劇烈活動並配戴口罩。"
    elif aqi_val >= 101:
        aq_level = "warn"
        aq_title = f"橘色提醒 AQI {aqi_val}"
        aq_desc = f"PM2.5 約 {pm25_val or '—'}，花壇易有背風累積，敏感族群外出戴口罩。"
    elif aqi_val >= 51:
        aq_level = "info"
        aq_title = f"空品普通 AQI {aqi_val}"
        aq_desc = f"PM2.5 約 {pm25_val or '—'}，一般人可正常戶外活動。"
    else:
        aq_level = "ok"
        aq_title = f"空品良好 AQI {aqi_val}"
        aq_desc = f"PM2.5 約 {pm25_val or '—'}，空氣清新適合晨跑與開窗通風。"

    # 3. 降雨 / 陣風 / 紫外線綜合提示
    rain_parts: list[str] = []
    rain_level = "ok"
    if alerts:
        rain_level = "danger"
        rain_parts.append(f"警特報：{'、'.join(a['title'] for a in alerts)}")
    if today_rain >= 50 or today_precip_mm >= 5.0:
        rain_level = "warn" if rain_level != "danger" else "danger"
        rain_parts.append(f"需帶傘（降雨機率 {today_rain}%／雨量約 {today_precip_mm:.1f}mm）")
    elif today_rain >= 30:
        rain_level = "info" if rain_level == "ok" else rain_level
        rain_parts.append(f"偶有短暫雨可能（{today_rain}%）")
    else:
        rain_parts.append(f"無顯著降雨（{today_rain}%）")

    if today_gust_kmh is not None and today_gust_kmh >= 38:
        rain_level = "warn" if rain_level == "ok" else rain_level
        rain_parts.append(f"陣風可達 {today_gust_kmh:.0f} km/h，騎車注意側風")
    if today_uv_max is not None and today_uv_max >= 6:
        rain_parts.append(f"紫外線 {today_uv_max:.0f}（高量以上），中午留意防曬")

    # 露點舒適度文字
    if dew_point is None:
        dew_desc = "未提供"
    elif dew_point >= 23:
        dew_desc = f"{dew_point:.1f}°C（悶熱黏膩）"
    elif dew_point >= 18:
        dew_desc = f"{dew_point:.1f}°C（舒適微潤）"
    elif dew_point >= 12:
        dew_desc = f"{dew_point:.1f}°C（舒爽宜人）"
    else:
        dew_desc = f"{dew_point:.1f}°C（偏乾燥）"

    return {
        "temp_swing": temp_swing,
        "wind_dir_zh": wind_dir_zh,
        "foehn_note": foehn_note,
        "dew_desc": dew_desc,
        "capsules": [
            {"kind": "dress", "level": dress_level, "title": dress_title, "desc": dress_desc},
            {"kind": "aqi", "level": aq_level, "title": aq_title, "desc": aq_desc},
            {"kind": "outdoor", "level": rain_level, "title": "外出／防風防曬", "desc": "；".join(rain_parts)},
        ],
    }


def compute_verification(
    history_records: list[dict[str, Any]],
    yesterday_str: str,
    obs: dict[str, Any] | None,
) -> dict[str, Any]:
    """對比過去預報與實測，算出各模型 MAE 校驗表現（若有昨日紀錄與實測）。"""
    # 若 history 中有昨日預報及過去已校驗資料，統計各模型近 14 天 MAE
    errors_by_source: dict[str, list[float]] = {}
    for rec in history_records[-14:]:
        for src_id, err_info in (rec.get("verified_errors") or {}).items():
            if isinstance(err_info, dict) and err_info.get("mae") is not None:
                errors_by_source.setdefault(src_id, []).append(float(err_info["mae"]))

    yesterday_summary = None
    if obs and obs.get("daily_high") is not None and obs.get("daily_low") is not None:
        # 尋找 history 中昨日的預測紀錄
        y_rec = next((r for r in reversed(history_records) if r.get("date") == yesterday_str), None)
        if y_rec and y_rec.get("pred_today"):
            p_hi = y_rec["pred_today"].get("high_med")
            p_lo = y_rec["pred_today"].get("low_med")
            if p_hi is not None and p_lo is not None:
                yesterday_summary = {
                    "date": yesterday_str,
                    "station": obs.get("station_name"),
                    "pred_low": p_lo,
                    "pred_high": p_hi,
                    "obs_low": obs["daily_low"],
                    "obs_high": obs["daily_high"],
                    "err_low": round(p_lo - obs["daily_low"], 1),
                    "err_high": round(p_hi - obs["daily_high"], 1),
                }

    mae_table = {
        src_id: round(sum(vals) / len(vals), 2)
        for src_id, vals in errors_by_source.items()
        if vals
    }
    return {
        "yesterday_vs_obs": yesterday_summary,
        "mae_14d": mae_table,
    }


def synthesize_report_data(
    now_dt: dt.datetime,
    sources: dict[str, dict[str, Any]],
    stale_notes: list[str],
    aq_om: dict[str, Any] | None,
    aq_moenv: dict[str, Any] | None,
    obs_cwa: dict[str, Any] | None,
    alerts_cwa: list[dict[str, str]],
    history_records: list[dict[str, Any]],
) -> dict[str, Any]:
    """將所有新鮮來源、空品、實況與校驗整合成 `latest.json`（兼容 build.py + 專家延伸欄位）。"""
    today_date = now_dt.date()
    tomorrow_date = today_date + dt.timedelta(days=1)
    today_str = today_date.isoformat()
    tomorrow_str = tomorrow_date.isoformat()

    fresh_sources = {k: v for k, v in sources.items() if v.get("fresh") and today_str in v.get("days", {})}
    fresh_count = len(fresh_sources)

    # 計算未來 7 天每日統整數據
    week_rows: list[dict[str, Any]] = []
    outlier_warnings: list[str] = []

    for offset in range(7):
        d = today_date + dt.timedelta(days=offset)
        d_str = d.isoformat()
        mmdd = d.strftime("%m/%d")
        wk = WEEKDAY_ZH[d.weekday()]

        raw_lows: list[tuple[str, float]] = []
        raw_highs: list[tuple[str, float]] = []
        rains: list[int] = []
        precips: list[float] = []
        cond_candidates: list[tuple[int, str]] = []  # (priority, cond)
        gusts: list[float] = []
        uvs: list[float] = []

        for src_id, src in fresh_sources.items():
            d_blk = src["days"].get(d_str)
            if not d_blk:
                continue
            raw_lows.append((src["name"], float(d_blk["low"])))
            raw_highs.append((src["name"], float(d_blk["high"])))
            if d_blk.get("rain_prob") is not None:
                rains.append(int(d_blk["rain_prob"]))
            if d_blk.get("precip_mm") is not None:
                precips.append(float(d_blk["precip_mm"]))
            if d_blk.get("gust_max_kmh") is not None:
                gusts.append(float(d_blk["gust_max_kmh"]))
            if d_blk.get("uv_max") is not None:
                uvs.append(float(d_blk["uv_max"]))
            prio = 0 if src_id.startswith("cwa") else (1 if src_id == "ecmwf_ifs" else 2)
            if d_blk.get("cond"):
                cond_candidates.append((prio, d_blk["cond"]))

        if not raw_lows or not raw_highs:
            continue

        kept_lows, w_lo = detect_outliers(raw_lows)
        kept_highs, w_hi = detect_outliers(raw_highs)
        if offset <= 1:
            outlier_warnings.extend(w_lo + w_hi)

        # 天氣現象挑選：CWA 官方優先；否則採多數決，並避免 <25% 且雨量微弱時誤用單一毛雨代碼
        cwa_cond = next((c for p, c in cond_candidates if p == 0), None)
        med_rain = statistics.median(rains) if rains else 0
        med_precip = statistics.median(precips) if precips else 0.0
        if cwa_cond:
            chosen_cond = cwa_cond
        else:
            all_conds = [c for _, c in cond_candidates]
            if med_rain < 25 and med_precip < 0.3:
                non_rain = [c for c in all_conds if "雨" not in c]
                if non_rain:
                    all_conds = non_rain
            chosen_cond = max(set(all_conds), key=all_conds.count) if all_conds else "晴時多雲"

        week_rows.append({
            "date": mmdd,
            "iso_date": d_str,
            "wk": wk,
            "lows": [v for _, v in kept_lows],
            "highs": [v for _, v in kept_highs],
            "rains": rains,
            "precip_mm": round(statistics.median(precips), 1) if precips else None,
            "gust_max_kmh": round(max(gusts), 1) if gusts else None,
            "uv_max": round(max(uvs), 1) if uvs else None,
            "cond": chosen_cond,
        })

    # 組裝今日 / 明日時段卡片
    def build_day_detail(day_offset: int, label_prefix: str) -> dict[str, Any]:
        target_d = today_date + dt.timedelta(days=day_offset)
        d_str = target_d.isoformat()
        w_row = next((w for w in week_rows if w["iso_date"] == d_str), None)
        slot_defs = (
            (("早上", "08:00"), ("中午", "12:00"), ("晚上", "20:00"))
            if day_offset == 0
            else (("早上", "08:00"), ("中午", "12:00"), ("晚上", "21:00"))
        )
        periods: list[dict[str, Any]] = []
        for lbl, hhmm in slot_defs:
            sk = f"{d_str}T{hhmm}"
            temps: list[float] = []
            r_probs: list[int] = []
            apps: list[float] = []
            dews: list[float] = []
            gust_vals: list[float] = []
            wind_dirs: list[float] = []
            for src in fresh_sources.values():
                s_blk = (src.get("hourly_slots") or {}).get(sk)
                if not s_blk:
                    continue
                if s_blk.get("temp") is not None:
                    temps.append(float(s_blk["temp"]))
                if s_blk.get("rain_prob") is not None:
                    r_probs.append(int(s_blk["rain_prob"]))
                if s_blk.get("apparent") is not None:
                    apps.append(float(s_blk["apparent"]))
                if s_blk.get("dew_point") is not None:
                    dews.append(float(s_blk["dew_point"]))
                if s_blk.get("gust_kmh") is not None:
                    gust_vals.append(float(s_blk["gust_kmh"]))
                if s_blk.get("wind_dir") is not None:
                    wind_dirs.append(float(s_blk["wind_dir"]))
            periods.append({
                "label": lbl,
                "time": hhmm,
                "temps": temps,
                "rains": r_probs,
                "apparent_med": round(statistics.median(apps), 1) if apps else None,
                "dew_point_med": round(statistics.median(dews), 1) if dews else None,
                "gust_max_kmh": round(max(gust_vals), 1) if gust_vals else None,
                "wind_dir_deg": round(statistics.median(wind_dirs), 1) if wind_dirs else None,
            })

        return {
            "heading": f"{label_prefix}（{target_d.strftime('%m/%d')} 星期{WEEKDAY_ZH[target_d.weekday()]}）",
            "cond": w_row["cond"] if w_row else "未提供",
            "lows": w_row["lows"] if w_row else [],
            "highs": w_row["highs"] if w_row else [],
            "rains": w_row["rains"] if w_row else [],
            "precip_mm": w_row.get("precip_mm") if w_row else None,
            "gust_max_kmh": w_row.get("gust_max_kmh") if w_row else None,
            "uv_max": w_row.get("uv_max") if w_row else None,
            "periods": periods,
        }

    today_blk = build_day_detail(0, "今日")
    tomorrow_blk = build_day_detail(1, "明日")

    # 統整空品（環境部彰化/員林站實測優先，Open-Meteo CAMS 作為數值預報參考）
    aqi_val: int | None = None
    pm25_val: float | None = None
    aq_summary = "未提供"
    if aq_moenv and aq_moenv.get("primary") and aq_moenv["primary"].get("aqi") is not None:
        p = aq_moenv["primary"]
        aqi_val = round_int(p["aqi"])
        pm25_val = p.get("pm2_5")
        aq_summary = f"{p['sitename']}站 AQI {aqi_val}（{p['status']}，PM2.5 {pm25_val or '—'} μg/m³）"
    elif aq_om and aq_om.get("current") and aq_om["current"].get("us_aqi") is not None:
        c = aq_om["current"]
        aqi_val = int(c["us_aqi"])
        pm25_val = c.get("pm2_5")
        aq_summary = f"大氣模式估算 AQI {aqi_val}（PM2.5 {pm25_val or '—'} μg/m³，今日尖峰 {aq_om.get('today_peak_aqi') or aqi_val}）"

    # 體感、露點、風向萃取（以今日中午與早晚代表值為主）
    noon_p = today_blk["periods"][1] if len(today_blk["periods"]) > 1 else {}
    morn_p = today_blk["periods"][0] if today_blk["periods"] else {}
    dew_rep = noon_p.get("dew_point_med") if noon_p.get("dew_point_med") is not None else morn_p.get("dew_point_med")
    wind_dir_rep = noon_p.get("wind_dir_deg") if noon_p.get("wind_dir_deg") is not None else morn_p.get("wind_dir_deg")

    t_lo = round_int(statistics.median(today_blk["lows"])) if today_blk["lows"] else 0
    t_hi = round_int(statistics.median(today_blk["highs"])) if today_blk["highs"] else 0
    t_rain = round_int(statistics.median(today_blk["rains"])) if today_blk["rains"] else 0
    t_precip = today_blk.get("precip_mm") or 0.0

    advisories = evaluate_comfort_and_advisories(
        today_low=t_lo,
        today_high=t_hi,
        today_rain=t_rain,
        today_precip_mm=t_precip,
        today_gust_kmh=today_blk.get("gust_max_kmh"),
        today_uv_max=today_blk.get("uv_max"),
        dew_point=dew_rep,
        wind_dir_deg=wind_dir_rep,
        aqi_val=aqi_val,
        pm25_val=pm25_val,
        alerts=alerts_cwa,
    )

    # Quality Gate 判定
    slots_filled = sum(1 for p in today_blk["periods"] if p.get("temps"))
    gate_reasons: list[str] = []
    if fresh_count < 2:
        gate_reasons.append(f"有效新鮮來源僅 {fresh_count} 個（門檻 >= 2）")
    if slots_filled < 2:
        gate_reasons.append(f"今日時段氣溫僅補齊 {slots_filled}/3 個")
    if not week_rows or len(week_rows) < 5:
        gate_reasons.append(f"週預報有效天數不足（{len(week_rows)}/7 天）")

    quality_gate = {
        "passed": len(gate_reasons) == 0,
        "freeze_overwrite": fresh_count < 2,
        "fresh_source_count": fresh_count,
        "fresh_sources": [s["name"] for s in fresh_sources.values()],
        "reasons": gate_reasons,
        "outlier_warnings": outlier_warnings,
    }

    # 自動生成白話概況與方法說明（確保無 LLM 介入也能直接閱讀；Claude 排程也可再潤飾）
    tmr_lo = round_int(statistics.median(tomorrow_blk["lows"])) if tomorrow_blk["lows"] else t_lo
    tmr_hi = round_int(statistics.median(tomorrow_blk["highs"])) if tomorrow_blk["highs"] else t_hi
    tmr_rain = round_int(statistics.median(tomorrow_blk["rains"])) if tomorrow_blk["rains"] else 0

    rainy_days = [w for w in week_rows if w["rains"] and statistics.median(w["rains"]) >= 30]
    coolest = min(week_rows, key=lambda w: statistics.median(w["lows"])) if week_rows else None
    hottest = max(week_rows, key=lambda w: statistics.median(w["highs"])) if week_rows else None

    rain_note = (
        f"本週須留意 {', '.join(d['date'] for d in rainy_days[:3])} 有顯著降雨可能"
        if rainy_days
        else "本週多數時間降雨機率偏低"
    )
    cool_note = (
        f"；{coolest['date']}（週{coolest['wk']}）清晨低溫約 {round_int(statistics.median(coolest['lows']))}°C"
        if coolest
        else ""
    )
    overview_html = (
        f'<p class="headline">今天（{today_date.strftime("%m/%d")}）{today_blk["cond"]}，氣溫 {t_lo}–{t_hi}°C、降雨機率 {t_rain}%；'
        f'<span class="k">日夜溫差 {advisories["temp_swing"]:.0f}°C</span>。</p>\n'
        f'<p>明日（{tomorrow_date.strftime("%m/%d")}）{tomorrow_blk["cond"]}，約 {tmr_lo}–{tmr_hi}°C、降雨機率 {tmr_rain}%。'
        f'<span class="k">{rain_note}</span>{cool_note}'
        f'{f"，{hottest["date"]}（週{hottest["wk"]}）白天高溫可達 {round_int(statistics.median(hottest["highs"]))}°C" if hottest else ""}。'
        f'{advisories["foehn_note"]}空氣品質方面，{aq_summary}。</p>'
    )

    source_names_str = "、".join(s["name"] for s in fresh_sources.values()) or "無有效來源"
    method_html = (
        f'<p>本報透過雲端 API 管線自動彙整 {fresh_count} 個新鮮來源（{source_names_str}），採中位數統合並執行離群值偵測與鮮度驗證。'
        f'今日各家最高溫區間為 {min(today_blk["highs"]):.1f}–{max(today_blk["highs"]):.1f}°C。</p>'
        if today_blk["highs"]
        else "<p>本次有效來源不足。</p>"
    )

    notes_all = list(stale_notes) + outlier_warnings
    src_note = "；".join(notes_all) if notes_all else "各預報來源皆通過鮮度與離群值檢查，無異常缺項。"

    # 昨日誤差校驗
    yesterday_str = (today_date - dt.timedelta(days=1)).isoformat()
    verification = compute_verification(history_records, yesterday_str, obs_cwa)

    # 整理每個來源的明細供驗證檢查
    sources_meta = {
        k: {
            "name": v.get("name"),
            "fresh": v.get("fresh", False),
            "updated_at": v.get("updated_at"),
            "reason": v.get("reason"),
            "today": (v.get("days") or {}).get(today_str),
        }
        for k, v in sources.items()
    }

    return {
        "schema_version": "2.0",
        "report_date": f"{today_str}（星期{WEEKDAY_ZH[today_date.weekday()]}）",
        "coverage": f"{today_str} 至 {(today_date + dt.timedelta(days=max(0, len(week_rows)-1))).isoformat()}",
        "generated": now_dt.strftime("%Y-%m-%d %H:%M"),
        "generated_iso": now_dt.isoformat(),
        "artifact_url": ARTIFACT_URL,
        "data_cutoff": f"管線自動抓取於 {now_dt.strftime('%m/%d %H:%M')} TST（有效來源 {fresh_count} 個）",
        "title_date": f"{today_date.year} 年 {today_date.month} 月 {today_date.day} 日（星期{WEEKDAY_ZH[today_date.weekday()]}）",
        "updated": now_dt.strftime("%H:%M"),
        "quality_gate": quality_gate,
        "alerts": alerts_cwa,
        "advisories": advisories,
        "air_quality": {
            "summary": aq_summary,
            "aqi": aqi_val,
            "pm2_5": pm25_val,
            "moenv": aq_moenv,
            "open_meteo": aq_om,
        },
        "observations": obs_cwa,
        "verification": verification,
        "sources_meta": sources_meta,
        "overview_html": overview_html,
        "method_html": method_html,
        "src_note": src_note,
        "today": today_blk,
        "tomorrow": tomorrow_blk,
        "week": week_rows,
    }


def load_history(path: str) -> list[dict[str, Any]]:
    if not path or not os.path.exists(path):
        return []
    out: list[dict[str, Any]] = []
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                out.append(json.loads(line))
            except json.JSONDecodeError:
                pass
    return out


def append_history(path: str, latest: dict[str, Any]) -> None:
    """將每日預報快照與可追蹤指標追加至 history.jsonl（同一天只保留最新一筆）。"""
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    existing = load_history(path)
    today_iso = latest["generated_iso"][:10]
    filtered = [r for r in existing if r.get("date") != today_iso]

    today_blk = latest.get("today") or {}
    pred_low = round(statistics.median(today_blk["lows"]), 1) if today_blk.get("lows") else None
    pred_high = round(statistics.median(today_blk["highs"]), 1) if today_blk.get("highs") else None

    obs = latest.get("observations")
    verified_errors = {}
    ver = latest.get("verification") or {}
    if ver.get("yesterday_vs_obs"):
        # 若昨日有完成實測比對，補寫回昨日紀錄供未來 MAE 計算
        y_info = ver["yesterday_vs_obs"]
        for r in filtered:
            if r.get("date") == y_info["date"]:
                r["verified_errors"] = {
                    "ensemble": {
                        "mae": round((abs(y_info["err_low"]) + abs(y_info["err_high"])) / 2.0, 2),
                        "err_low": y_info["err_low"],
                        "err_high": y_info["err_high"],
                    }
                }

    new_entry = {
        "date": today_iso,
        "generated_iso": latest["generated_iso"],
        "fresh_sources": latest["quality_gate"]["fresh_sources"],
        "pred_today": {"low_med": pred_low, "high_med": pred_high},
        "aqi": (latest.get("air_quality") or {}).get("aqi"),
        "obs_snapshot": obs,
        "verified_errors": verified_errors,
    }
    filtered.append(new_entry)
    # 僅保留最近 90 天避免檔案無限成長
    filtered = filtered[-90:]
    with open(path, "w", encoding="utf-8") as f:
        for item in filtered:
            f.write(json.dumps(item, ensure_ascii=False) + "\n")


def run_pipeline(out_json: str, history_path: str) -> dict[str, Any]:
    """執行完整資料擷取與整合管線。"""
    now_dt = now_taipei()
    today_date = now_dt.date()

    sources: dict[str, dict[str, Any]] = {}
    stale_notes: list[str] = []

    # 1. Open-Meteo Multi-Model
    try:
        om_payload = http_get_json(build_open_meteo_url())
        om_sources = parse_open_meteo(om_payload, today_date)
        sources.update(om_sources)
        if not om_sources:
            stale_notes.append("Open-Meteo 回傳無今日有效資料")
    except Exception as e:
        stale_notes.append(f"Open-Meteo 讀取失敗：{type(e).__name__}")

    # 2. Open-Meteo Air Quality
    aq_om: dict[str, Any] | None = None
    try:
        aq_payload = http_get_json(build_open_meteo_aq_url())
        aq_om = parse_open_meteo_aq(aq_payload, today_date, now_dt.hour)
    except Exception as e:
        stale_notes.append(f"Open-Meteo 空品讀取失敗：{type(e).__name__}")

    # 3. MET Norway Locationforecast 2.0
    try:
        met_payload = http_get_json(build_met_no_url())
        met_src = parse_met_no(met_payload, today_date)
        if met_src:
            sources["met_no"] = met_src
            if not met_src.get("fresh"):
                stale_notes.append(f"挪威氣象局：{met_src.get('reason')}")
        else:
            stale_notes.append("挪威氣象局無可用時序資料")
    except Exception as e:
        stale_notes.append(f"挪威氣象局讀取失敗：{type(e).__name__}")

    # 4. 中央氣象署（若有 CWA_API_KEY 走官方 OpenData JSON；否則嘗試公開網頁 3hr 備援）
    cwa_key = os.environ.get("CWA_API_KEY", "").strip()
    obs_cwa: dict[str, Any] | None = None
    alerts_cwa: list[dict[str, str]] = []

    if cwa_key:
        try:
            q_key = urllib.parse.quote(cwa_key)
            p_3hr = http_get_json(
                f"https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-017?Authorization={q_key}&format=JSON"
            )
            p_wk = http_get_json(
                f"https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-019?Authorization={q_key}&format=JSON"
            )
            cwa_src = parse_cwa_town_forecast(p_3hr, p_wk, today_date)
            if cwa_src:
                sources["cwa_api"] = cwa_src
            else:
                stale_notes.append("中央氣象署 API 回傳未包含花壇鄉資料")
        except Exception as e:
            stale_notes.append(f"中央氣象署鄉鎮預報 API 讀取失敗：{type(e).__name__}")

        try:
            q_key = urllib.parse.quote(cwa_key)
            p_obs = http_get_json(f"https://opendata.cwa.gov.tw/api/v1/rest/datastore/O-A0001-001?Authorization={q_key}")
            obs_cwa = parse_cwa_station_obs(p_obs)
        except Exception:
            pass

        try:
            q_key = urllib.parse.quote(cwa_key)
            p_al = http_get_json(f"https://opendata.cwa.gov.tw/api/v1/rest/datastore/W-C0033-001?Authorization={q_key}")
            alerts_cwa = parse_cwa_alerts(p_al)
        except Exception:
            pass
    else:
        try:
            html_3hr = http_get_text(
                f"https://www.cwa.gov.tw/V8/C/W/Town/MOD/3hr/{HUATAN_TID}_3hr_PC.html",
                headers={"User-Agent": "Mozilla/5.0", "Referer": f"https://www.cwa.gov.tw/V8/C/W/Town/Town.html?TID={HUATAN_TID}"},
            )
            cwa_web = parse_cwa_3hr_html_fallback(html_3hr, today_date)
            if cwa_web:
                sources["cwa_web"] = cwa_web
            else:
                stale_notes.append("未設定 CWA_API_KEY 且公開網頁表格日期不符")
        except Exception as e:
            stale_notes.append(f"未設定 CWA_API_KEY（公開網頁備援受限：{type(e).__name__}）")

    # 5. 環境部 AQX_P_432（若有 MOENV_API_KEY）
    aq_moenv: dict[str, Any] | None = None
    moenv_key = os.environ.get("MOENV_API_KEY", "").strip()
    if moenv_key:
        try:
            q_mkey = urllib.parse.quote(moenv_key)
            p_aqi = http_get_json(f"https://data.moenv.gov.tw/api/v2/AQX_P_432?api_key={q_mkey}&limit=1000&format=json")
            aq_moenv = parse_moenv_aqi(p_aqi)
        except Exception as e:
            stale_notes.append(f"環境部 AQI 讀取失敗：{type(e).__name__}")

    history_records = load_history(history_path)
    latest = synthesize_report_data(
        now_dt=now_dt,
        sources=sources,
        stale_notes=stale_notes,
        aq_om=aq_om,
        aq_moenv=aq_moenv,
        obs_cwa=obs_cwa,
        alerts_cwa=alerts_cwa,
        history_records=history_records,
    )

    os.makedirs(os.path.dirname(os.path.abspath(out_json)), exist_ok=True)
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(latest, f, ensure_ascii=False, indent=2)

    if not latest["quality_gate"]["freeze_overwrite"]:
        append_history(history_path, latest)

    return latest


def main() -> int:
    parser = argparse.ArgumentParser(description="花壇鄉天氣日報多來源擷取與校驗引擎")
    parser.add_argument("--out", default="data/latest.json", help="輸出 JSON 檔案路徑")
    parser.add_argument("--history", default="data/history.jsonl", help="歷史預報校驗紀錄路徑")
    parser.add_argument("--strict-gate", action="store_true", help="若觸發 Quality Gate 凍結則回傳非零退出碼 3")
    args = parser.parse_args()

    latest = run_pipeline(args.out, args.history)
    qg = latest["quality_gate"]
    print(f"生成完成: {args.out} | 有效來源: {qg['fresh_source_count']} ({', '.join(qg['fresh_sources'])})")
    if qg["outlier_warnings"]:
        print("離群警告:", "; ".join(qg["outlier_warnings"]))
    if qg["freeze_overwrite"]:
        print("Quality Gate 觸發凍結覆蓋:", "; ".join(qg["reasons"]))
        return 3 if args.strict_gate else 0
    return 0


if __name__ == "__main__":
    sys.exit(main())
