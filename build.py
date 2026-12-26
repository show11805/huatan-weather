#!/usr/bin/env python3
"""花壇鄉天氣日報 產生器（路線 A 升級版，保留固定深色版面與 SVG 動畫）。

用法：
  python3 -I build.py template.html data/latest.json out/report.html out/report.md [--respect-gate]
"""

from __future__ import annotations

import argparse
import html as html_lib
import json
import math
import os
import statistics
import sys
from typing import Any


def r(x: float) -> int:
    return int(math.floor(x + 0.5))


def med(v: list[float | int]) -> int:
    return r(statistics.median(v))


def esc(text: Any) -> str:
    return html_lib.escape(str(text if text is not None else ""))


def rtext(v: list[float | int] | None) -> str | None:
    if not v:
        return None
    m = med(v)
    return f"{m}%" if max(v) - min(v) < 25 else f"{r(min(v))}–{r(max(v))}%"


def rain_pill(rains: list[float | int] | None) -> str:
    if not rains:
        return '<span class="rp na"><b>未提供</b></span>'
    m = med(rains)
    spread = f'<small>各家 {r(min(rains))}–{r(max(rains))}%</small>' if r(max(rains))!=r(min(rains)) else ""
    hi_cls = " hi" if m >= 50 else ""
    w = max(0, min(100, m))
    return f'<span class="rp{hi_cls}"><i style="width:{w}%"></i><b>降雨 {m}%</b>{spread}</span>'


CLOUD = "M17 50h30a11 11 0 0 0 1-22 14 14 0 0 0-27-4 11 11 0 0 0-4 26z"


def _sun(cx: int, cy: int, rad: int, cls: str = "") -> str:
    rays = "".join(
        f'<rect x="{cx - 1.6}" y="{cy - rad - 9}" width="3.2" height="6" rx="1.6" transform="rotate({a} {cx} {cy})"/>'
        for a in range(0, 360, 45)
    )
    return (
        f'<g class="sun{cls}"><g class="rays" style="transform-origin:{cx}px {cy}px">{rays}</g>'
        f'<circle cx="{cx}" cy="{cy}" r="{rad}"/></g>'
    )


def _cloud(cls: str = "cloud") -> str:
    return f'<path class="{cls}" d="{CLOUD}"/>'


def wx_kind(cond: str | None) -> str:
    c = cond or ""
    if "雷" in c:
        return "thunder"
    if "雨" in c:
        return "rain"
    if "霧" in c:
        return "cloud"
    if "晴" in c and ("雲" in c or "陰" in c):
        return "partly"
    if "晴" in c:
        return "sun"
    return "cloud"


def wx_icon(cond: str | None, small: bool = False) -> str:
    k = wx_kind(cond)
    if k == "sun":
        body = _sun(32, 32, 12)
    elif k == "partly":
        body = _sun(22, 20, 10, " small") + '<g transform="translate(6 6)">' + _cloud("cloud front") + "</g>"
    elif k == "cloud":
        body = (
            '<g transform="translate(10 -10)"><path class="cloud back" '
            'd="M30 40h22a8 8 0 0 0 1-16 10 10 0 0 0-19-3 8 8 0 0 0-4 19z"/></g>'
            + _cloud("cloud front")
        )
    elif k == "rain":
        drops = "".join(
            f'<line class="drop d{i}" x1="{x}" y1="52" x2="{x - 3}" y2="60"/>'
            for i, x in enumerate((24, 33, 42))
        )
        body = _cloud("cloud dark") + drops
    else:
        body = _cloud("cloud dark") + '<path class="bolt" d="M34 48l-7 10h6l-3 8 10-12h-6l4-6z"/>'
    sm_cls = " sm" if small else ""
    defs = (
        '<defs>'
        '<radialGradient id="wxGold" cx=".38" cy=".32" r=".9">'
        '<stop offset="0" stop-color="#fffbe8"/><stop offset=".55" stop-color="#f2dc9b"/>'
        '<stop offset="1" stop-color="#c29936"/></radialGradient>'
        '<linearGradient id="wxCloud" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0" stop-color="#fffbf0"/><stop offset="1" stop-color="#d6cab0"/></linearGradient>'
        '</defs>'
    )
    return f'<svg class="wx wx-{k}{sm_cls}" viewBox="0 0 64 68" aria-hidden="true">{defs}{body}</svg>'


def render_period(p: dict[str, Any]) -> str:
    lbl, tm = esc(p.get("label", "")), esc(p.get("time", ""))
    temps = p.get("temps") or []
    rains = p.get("rains") or []
    if not temps:
        return (
            f'<div class="slot"><div class="sl">{lbl}<span>{tm}</span></div>'
            f'<div class="big na">未提供</div>{rain_pill([])}</div>'
        )
    feel = f'<div class="feel">體感 {r(p["apparent_med"])}°</div>' if p.get("apparent_med") is not None else ""
    gust = f'<span>陣風 {r(p["gust_max_kmh"])} km/h</span>' if (p.get("gust_max_kmh") or 0)>=30 else ""
    return (
        f'<div class="slot"><div class="sl">{lbl}<span>{tm}</span></div>'
        f'<div class="big">{med(temps)}°</div>{feel}{rain_pill(rains)}'
        f'<div class="sub2">{gust}</div></div>'
    )


def render_daycard(d: dict[str, Any], dew_desc: str | None = None, wind_dir_zh: str | None = None) -> str:
    lows = d.get("lows") or []
    highs = d.get("highs") or []
    lo_txt = f"{med(lows)}°" if lows else "—"
    hi_txt = f"{med(highs)}°" if highs else "—"
    cond = d.get("cond") or "未提供"
    slots_html = "".join(render_period(p) for p in (d.get("periods") or []))

    spread = any((max(v)-min(v))>=limit for p in d.get("periods") or [] for key,limit in (("temps",4),("rains",40)) if (v:=p.get(key)))
    more = '<details class="ranges"'+(' open' if spread else '')+'><summary>'+('各家分歧較大 · ' if spread else '')+'各時段預報範圍</summary>'
    for p in d.get("periods") or []:
        values = []
        for key,label,unit in (("temps","氣溫","°"),("rains","降雨","%")):
            v = p.get(key) or []
            if v:
                values.append(f"{label} {r(min(v))}–{r(max(v))}{unit}")
        more += '<div>'+esc(p.get("label"))+'　'+"　".join(values)+'</div>'
    more += "</details>"
    micro_items: list[str] = []
    if dew_desc and dew_desc != "未提供":
        micro_items.append(f"露點：{esc(dew_desc)}")
    if wind_dir_zh and wind_dir_zh != "未提供":
        micro_items.append(f"風向：{esc(wind_dir_zh)}")
    if d.get("gust_max_kmh") is not None:
        micro_items.append(f"最大陣風：{r(d['gust_max_kmh'])} km/h")
    if d.get("uv_max") is not None:
        micro_items.append(f"紫外線指數：{d['uv_max']:.0f}")
    if d.get("precip_mm") is not None and d["precip_mm"] > 0:
        micro_items.append(f"預估雨量：{d['precip_mm']:.1f} mm")
    micro_html = f'<div class="micro">{"".join(f"<span>{it}</span>" for it in micro_items)}</div>' if micro_items else ""

    return (
        f'<div class="dtop"><div class="dleft">{wx_icon(cond)}'
        f'<div class="range"><span class="lo">{lo_txt}</span><span class="sep">–</span><span class="hi">{hi_txt}</span></div>'
        f'</div><div class="meta"><div class="cond">{esc(cond)}</div>{rain_pill(d.get("rains"))}</div></div>'
        f'<div class="slots">{slots_html}</div>{more}{micro_html}'
    )


def render_week(week: list[dict[str, Any]]) -> str:
    if not week:
        return '<p class="note">暫無一週預報資料。</p>'
    all_lo = [min(w["lows"]) for w in week if w.get("lows")]
    all_hi = [max(w["highs"]) for w in week if w.get("highs")]
    g_lo = math.floor(min(all_lo)) - 1 if all_lo else 10
    g_hi = math.ceil(max(all_hi)) + 1 if all_hi else 35
    span = max(1.0, float(g_hi - g_lo))

    rows: list[str] = []
    for idx, w in enumerate(week):
        lows = w.get("lows") or []
        highs = w.get("highs") or []
        rains = w.get("rains") or []
        if not lows or not highs:
            continue
        lo_m, hi_m = med(lows), med(highs)
        left_pct = max(0.0, min(100.0, ((lo_m - g_lo) / span) * 100.0))
        width_pct = max(6.0, min(100.0 - left_pct, ((hi_m - lo_m) / span) * 100.0))

        tspread = max(max(highs) - min(highs), max(lows) - min(lows))
        rspread = (max(rains) - min(rains)) if rains else 0
        div = '<span class="flag">各家分歧</span>' if (tspread >= 4 or rspread >= 40) else ""
        precip_tag = f"<span>約 {w['precip_mm']:.1f}mm</span>" if (w.get("precip_mm") or 0) >= 1.0 else ""
        cond = w.get("cond") or "多雲"
        if not div and idx:
            if lo_m==min(med(t["lows"]) for t in week if t.get("lows")):
                div='<span class="flag">本週最低</span>'
            elif hi_m==max(med(t["highs"]) for t in week if t.get("highs")):
                div='<span class="flag">本週最高</span>'
        head_cls = " head" if idx == 0 else ""

        rows.append(
            f'<div class="wrow{head_cls}" tabindex="0" data-index="{len(rows)}">'
            f'<div class="wd"><b>週{esc(w["wk"])}</b><span>{esc(w["date"])}</span></div>'
            f'<div>{wx_icon(cond, small=True)}</div>'
            f'<div class="wm"><div class="trk"><div class="bar" style="left:{left_pct:.1f}%;width:{width_pct:.1f}%">'
            f'<span class="lab lo" style="left:0">{lo_m}°</span>'
            f'<span class="lab hi" style="right:0;transform:translateX(100%)">{hi_m}°</span>'
            f'</div></div><div class="wn"><span>{esc(cond)}</span>{precip_tag}{div}</div></div>'
            f'<div>{rain_pill(rains)}</div>'
            f"</div>"
        )
    return "".join(rows)


# ===== 氛圍版（2026-12-26）：今日一句／生活陪伴／一週溫度金線 =====
MOOD_LINES = {
    "wind": ["風大的一天，把步調放慢一點。", "風在趕路，你不用跟著趕。", "今天的風有點急，人可以穩一點。"],
    "rain": ["雨天適合把行程留一點空白。", "下雨的日子，慢慢來也很好。", "帶著傘出門，心裡比較踏實。"],
    "cold": ["天冷的時候，先把自己照顧暖。", "清晨偏冷，出門前多加一件。", "冷空氣來了，熱飲和外套都別省。"],
    "swing": ["早晚像兩個季節，記得帶外套。", "溫差大的一天，洋蔥式穿法最安心。", "白天暖、清晨涼，別被中午騙了。"],
    "hot": ["太陽很認真，你記得補水休息。", "熱天慢慢走，陰涼處多停一下。", "今天適合把步調放涼一點。"],
    "sun": ["有陽光的日子，心情也亮一點。", "好天氣，適合出門走走。", "陽光正好，把今天過得明亮些。"],
    "aqi": ["空氣不太好，今天對自己溫柔一點。", "空品偏差，戶外活動量力而為。", "今天少一點奔波，多一點休息。"],
    "calm": ["平穩的一天，適合把日子過好。", "天氣安靜，心也可以安靜。", "不冷不熱，正好慢慢來。"],
}


def mood_kind(data: dict[str, Any]) -> str:
    today = data.get("today") or {}
    adv = data.get("advisories") or {}
    alerts = " ".join(a.get("title", "") for a in (data.get("alerts") or []))
    cond = today.get("cond") or ""
    gust = today.get("gust_max_kmh") or 0
    rains = today.get("rains") or []
    rain_med = med(rains) if rains else 0
    lo = med(today["lows"]) if today.get("lows") else None
    hi = med(today["highs"]) if today.get("highs") else None
    swing = adv.get("temp_swing")
    if swing is None and lo is not None and hi is not None:
        swing = hi - lo
    aqi = (data.get("air_quality") or {}).get("aqi") or 0
    if "強風" in alerts or gust >= 50:
        return "wind"
    if rain_med >= 50 or "雨" in cond:
        return "rain"
    if aqi >= 101:
        return "aqi"
    if lo is not None and lo <= 12:
        return "cold"
    if swing is not None and swing >= 9:
        return "swing"
    if hi is not None and hi >= 32:
        return "hot"
    if "晴" in cond:
        return "sun"
    return "calm"


def mood_sentence(data: dict[str, Any], kind: str) -> str:
    lines = MOOD_LINES[kind]
    seed = sum(ord(c) for c in str(data.get("report_date", "")))
    return lines[seed % len(lines)]


def render_mood(data: dict[str, Any]) -> tuple[str, str]:
    kind = mood_kind(data)
    adv = data.get("advisories") or {}
    dress = next((c.get("desc", "") for c in (adv.get("capsules") or []) if c.get("kind") == "dress"), "")
    sub = f'<div class="mood-sub">{esc(dress)}</div>' if dress else ""
    html = (f'<div class="mood"><div class="mood-line">{esc(mood_sentence(data, kind))}</div>{sub}</div>')
    return kind, html


def render_care(data: dict[str, Any], kind: str) -> str:
    today = data.get("today") or {}
    lo = med(today["lows"]) if today.get("lows") else None
    hi = med(today["highs"]) if today.get("highs") else None
    rains = today.get("rains") or []
    rain_med = med(rains) if rains else 0
    aqi = (data.get("air_quality") or {}).get("aqi") or 0
    uv = today.get("uv_max") or 0
    parts: list[str] = []
    if lo is not None and lo <= 12:
        parts.append("厚一點的外套加一杯熱飲")
    elif lo is not None and hi is not None and hi - lo >= 9:
        parts.append("薄外套隨身帶，早晚都用得到")
    elif hi is not None and hi >= 32:
        parts.append("補水、防曬，避開正中午久曬")
    elif hi is not None and hi >= 26:
        parts.append("穿得透氣一點，記得補水")
    else:
        parts.append("照平常的步調出門就好")
    if kind == "wind":
        parts.append("騎車注意側風，陽台物品先固定")
    if rain_med >= 40:
        parts.append("傘帶著，鞋子選不怕濕的")
    if aqi >= 101:
        parts.append("敏感族群戴口罩、減少戶外久留")
    elif uv >= 6:
        parts.append("紫外線偏強，防曬別偷懶")
    return f'<div class="care">今天適合{"，".join(parts)}。</div>'


def render_week_curve(week: list[dict[str, Any]], mobile=False) -> str:
    pts = []
    for w in week:
        if w.get("lows") and w.get("highs"):
            pts.append((w.get("wk", ""), w.get("date", ""), med(w["lows"]), med(w["highs"])))
    if len(pts) < 2:
        return ""
    width, height, pad_x, pad_top, pad_bot = (326, 176, 21, 25, 50) if mobile else (800, 210, 46, 32, 55)
    vals = [p[2] for p in pts] + [p[3] for p in pts]
    v_lo, v_hi = min(vals) - 2, max(vals) + 2
    span = max(1.0, float(v_hi - v_lo))

    def xy(i: int, v: float) -> tuple[float, float]:
        x = pad_x + i * (width - 2 * pad_x) / (len(pts) - 1)
        y = pad_top + (v_hi - v) / span * (height - pad_top - pad_bot)
        return x, y

    def poly(idx: int) -> str:
        return " ".join(f"{xy(i, p[idx])[0]:.0f},{xy(i, p[idx])[1]:.0f}" for i, p in enumerate(pts))

    dots, labels = [], []
    targets = []
    for i, (wk, date, lo, hi) in enumerate(pts):
        hx, hy = xy(i, hi)
        lx, ly = xy(i, lo)
        dx=(width-2*pad_x)/(len(pts)-1)
        targets.append(f'<rect class="target" data-index="{i}" x="{hx-dx/2}" width="{dx}" height="{height}" fill="transparent"/>')
        dots.append(f'<circle cx="{hx:.0f}" cy="{hy:.0f}" r="5" class="curve-dot-hi"/>')
        dots.append(f'<circle cx="{lx:.0f}" cy="{ly:.0f}" r="5" class="curve-dot-lo"/>')
        labels.append(f'<text x="{hx:.0f}" y="{hy - 12:.0f}" class="curve-lab hi{" extreme" if hi==max(p[3] for p in pts) else ""}">{hi}°</text>')
        labels.append(f'<text x="{lx:.0f}" y="{ly + 20:.0f}" class="curve-lab lo{" extreme" if lo==min(p[2] for p in pts) else ""}">{lo}°</text>')
        labels.append(f'<text x="{hx:.0f}" y="{height - 8}" class="curve-wk">週{esc(wk)}</text>')
    variant = "compact" if mobile else "wide"
    return (
        f'<svg class="{variant}" viewBox="0 0 {width} {height}" role="img" aria-label="一週溫度走勢">'
        f'<line x1="{pad_x}" y1="0" x2="{pad_x}" y2="{height-28}" stroke="#d8c79755" stroke-dasharray="3 5"/>'
        f'<polygon points="{poly(3)} {" ".join(reversed(poly(2).split()))}" fill="#afc6b50c"/>'
        f'<polyline points="{poly(2)}" class="curve-line lo"/>'
        f'<polyline points="{poly(3)}" class="curve-line hi"/>'
        f'{"".join(dots)}{"".join(labels)}{"".join(targets)}</svg>'
    )


SOLAR_TERMS = [
    (1, 5, "小寒"), (1, 20, "大寒"), (2, 4, "立春"), (2, 19, "雨水"),
    (3, 6, "驚蟄"), (3, 20, "春分"), (4, 5, "清明"), (4, 20, "穀雨"),
    (5, 6, "立夏"), (5, 21, "小滿"), (6, 6, "芒種"), (6, 21, "夏至"),
    (7, 7, "小暑"), (7, 23, "大暑"), (8, 8, "立秋"), (8, 23, "處暑"),
    (9, 8, "白露"), (9, 23, "秋分"), (10, 8, "寒露"), (10, 24, "霜降"),
    (11, 8, "立冬"), (11, 22, "小雪"), (12, 7, "大雪"), (12, 22, "冬至"),
]
MONTH_EN = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
            "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"]
CN_NUM = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十",
          "十一", "十二", "十三", "十四", "十五"]


def render_ritual(data: dict[str, Any]) -> str:
    """儀式小字：英文月份＋節氣（近似日期，僅作氛圍標示）。"""
    import datetime as _dt
    import re as _re
    m = _re.search(r"(\d{4})-(\d{2})-(\d{2})", str(data.get("report_date", "")))
    if not m:
        return ""
    y, mo, d = (int(x) for x in m.groups())
    try:
        today = _dt.date(y, mo, d)
    except ValueError:
        return ""
    term_name, term_date = "冬至", _dt.date(y - 1, 12, 22)
    for tm, td, name in SOLAR_TERMS:
        cand = _dt.date(y, tm, td)
        if cand <= today:
            term_name, term_date = name, cand
    diff = (today - term_date).days
    if diff == 0:
        term_txt = term_name
    elif diff < len(CN_NUM):
        term_txt = f"{term_name}後第{CN_NUM[diff]}天"
    else:
        term_txt = term_name
    return f"{MONTH_EN[mo - 1]} {y} · {term_txt}"


def render_alerts(alerts: list[dict[str, str]]) -> str:
    if not alerts:
        return ""
    items = "、".join(esc(a.get("title", "")) for a in alerts if a.get("title"))
    return f'<div class="alert-banner"><strong>彰化縣天氣警特報：</strong>{items}</div>'


def render_gate_banner(qg: dict[str, Any]) -> str:
    if qg.get("passed", True) and not qg.get("outlier_warnings"):
        return ""
    msgs: list[str] = []
    if not qg.get("passed", True):
        msgs.append("資料品質警示：" + "；".join(qg.get("reasons") or ["部分資料未通過檢查"]))
    if qg.get("outlier_warnings"):
        msgs.append("離群值提醒：" + "；".join(qg["outlier_warnings"]))
    return f'<div class="gate-banner">{" ｜ ".join(esc(m) for m in msgs)}</div>'


def render_capsules(adv: dict[str, Any]) -> str:
    caps = adv.get("capsules") or []
    if not caps:
        return ""
    cards = []
    for c in caps:
        lvl = esc(c.get("level", "info"))
        cards.append(
            f'<div class="cap {lvl}"><div class="cap-t">{esc(c.get("title", ""))}</div>'
            f'<div class="cap-d">{esc(c.get("desc", ""))}</div></div>'
        )
    return f'<div class="caps">{"".join(cards)}</div>'


def render_obs_line(obs: dict[str, Any] | None, aq: dict[str, Any] | None) -> str:
    parts: list[str] = []
    if obs and obs.get("temp") is not None:
        rh = obs.get("rh")
        rh_txt = f"（濕度 {rh:.0f}%）" if isinstance(rh, (int, float)) else ""
        parts.append(f"{obs.get('station_name', '花壇')}實測 {obs['temp']:.1f}°C{rh_txt}")
    if aq and aq.get("summary") and aq["summary"] != "未提供":
        parts.append(aq["summary"])
    return esc(" ｜ ".join(parts)) if parts else "來源：多國數值模式與氣象公開介面整合"


def render_verification_and_sources(data: dict[str, Any]) -> tuple[str, str]:
    ver = data.get("verification") or {}
    y_obs = ver.get("yesterday_vs_obs")
    mae_14 = ver.get("mae_14d") or {}
    v_parts: list[str] = []
    if y_obs:
        v_parts.append(
            f"昨日（{esc(y_obs['date'])}）預報 {y_obs['pred_low']:.0f}～{y_obs['pred_high']:.0f}°C vs "
            f"{esc(y_obs.get('station', '花壇'))}站實測 {y_obs['obs_low']:.1f}～{y_obs['obs_high']:.1f}°C"
            f"（誤差 低溫 {y_obs['err_low']:+.1f}° / 高溫 {y_obs['err_high']:+.1f}°）。"
        )
    if mae_14.get("ensemble") is not None:
        v_parts.append(f"近 14 日綜合預報平均誤差 (MAE)：{mae_14['ensemble']:.2f}°C。")
    ver_html = f'<p class="note">{" ".join(v_parts)}</p>' if v_parts else '<p class="note">尚無昨日實測對照紀錄（設定 CWA_API_KEY 後將每日自動對比花壇站 C0G910 誤差）。</p>'

    s_meta = data.get("sources_meta") or {}
    rows: list[str] = []
    for k, info in s_meta.items():
        status = "新鮮採用" if info.get("fresh") else f"未採用（{info.get('reason') or '過期'}）"
        td = info.get("today") or {}
        if td and td.get("low") is not None and td.get("high") is not None:
            rp = td.get("rain_prob")
            rp_txt = f" / {rp}%" if rp is not None else " / —"
            t_txt = f"{td['low']}～{td['high']}°C{rp_txt}"
        else:
            t_txt = "—"
        rows.append(
            f"<tr><td>{esc(info.get('name', k))}</td><td>{esc(status)}</td>"
            f"<td>{esc(t_txt)}</td><td>{esc(info.get('updated_at', '—'))}</td></tr>"
        )
    tbl = (
        '<table class="src-table"><thead><tr><th>來源</th><th>狀態</th><th>今日預報</th><th>資料時間</th></tr></thead>'
        f'<tbody>{"".join(rows)}</tbody></table>'
        if rows
        else ""
    )
    return ver_html, tbl


def render_markdown(data: dict[str, Any]) -> str:
    today = data.get("today") or {}
    tmr = data.get("tomorrow") or {}
    adv = data.get("advisories") or {}
    aq = data.get("air_quality") or {}
    qg = data.get("quality_gate") or {}

    def day_line(d: dict[str, Any]) -> str:
        lo = med(d["lows"]) if d.get("lows") else "—"
        hi = med(d["highs"]) if d.get("highs") else "—"
        rt = rtext(d.get("rains")) or "未提供"
        return f"全日 {lo}～{hi}°C，{d.get('cond', '未提供')}，降雨 {rt}"

    def period_rows(d: dict[str, Any]) -> list[str]:
        out = ["| 時段 | 綜合氣溫 | 降雨機率 | 各來源氣溫範圍 |", "|---|---|---|---|"]
        for p in d.get("periods") or []:
            ts = p.get("temps") or []
            if not ts:
                out.append(f"| {p['label']} {p['time']} | 未提供 | 未提供 | — |")
            else:
                rt = rtext(p.get("rains")) or "未提供"
                out.append(f"| {p['label']} {p['time']} | {med(ts)}°C | {rt} | {r(min(ts))}–{r(max(ts))}°C |")
        return out

    kind, _ = render_mood(data)
    lines = [
        "# 花壇鄉天氣日報",
        "",
        mood_sentence(data, kind),
        "",
        f"- 報告日期：{data.get('report_date', '')}",
        f"- 涵蓋期間：{data.get('coverage', '')}",
        f"- 產生時間：{data.get('generated', '')}（Asia/Taipei）",
        f"- Quality Gate：{'通過' if qg.get('passed') else '未通過 / 建議凍結'}（有效來源 {qg.get('fresh_source_count', 0)} 個）",
        f"- 空氣品質：{aq.get('summary', '未提供')}",
        f"- Artifact 網址：{data.get('artifact_url', '')}",
        "",
        "## 生活建議",
    ]
    for cap in adv.get("capsules") or []:
        lines.append(f"- **{cap['title']}**：{cap['desc']}")

    lines.extend(["", f"## {today.get('heading', '今日')}", day_line(today), ""])
    lines.extend(period_rows(today))
    lines.extend(["", f"## {tmr.get('heading', '明日')}", day_line(tmr), ""])
    lines.extend(period_rows(tmr))
    lines.extend(["", "## 一週綜合預報", "", "| 日期 | 最低～最高 | 降雨機率 | 天氣 |", "|---|---|---|---|"])
    for w in data.get("week") or []:
        lo = med(w["lows"]) if w.get("lows") else "—"
        hi = med(w["highs"]) if w.get("highs") else "—"
        rt = rtext(w.get("rains")) or "未提供"
        lines.append(f"| {w['date']} 週{w['wk']} | {lo}～{hi}°C | {rt} | {w.get('cond', '')} |")

    lines.extend(["", "## 資料來源註記", data.get("src_note", "")])
    return "\n".join(lines) + "\n"


def journal(data, kind):
    from datetime import date, timedelta
    from math import sin, cos, acos, tan, radians, degrees, pi
    try:
        day = date.fromisoformat(str(data.get("report_date"))[:10])
    except ValueError:
        return {}
    # Approximate solar noon and apparent horizon at Huatan, UTC+8.
    def sunlight(d):
        g = 2*pi*(d.timetuple().tm_yday-1)/365
        eq = 229.18*(.000075+.001868*cos(g)-.032077*sin(g)-.014615*cos(2*g)-.040849*sin(2*g))
        dec = (.006918-.399912*cos(g)+.070257*sin(g)-.006758*cos(2*g)
               +.000907*sin(2*g)-.002697*cos(3*g)+.00148*sin(3*g))
        lat = radians(24.03)
        half = 4*degrees(acos(cos(radians(90.833))/(cos(lat)*cos(dec))-tan(lat)*tan(dec)))
        noon = 720-4*(120.54-120)-eq
        return round(noon-half), round(noon+half), 2*half
    rise, setting, length = sunlight(day)
    delta = round((length-sunlight(day-timedelta(days=1))[2])*60)
    change = f'比昨天{"長" if delta>0 else "短"}約 {round(abs(delta)/60)} 分鐘' if abs(delta)>=60 else "與昨天相差不到一分鐘"
    def clock(m):
        return f"{m//60:02}:{m%60:02}"
    d = data.get("today") or {}
    o = data.get("observations") or {}
    aq = data.get("air_quality") or {}
    primary = (aq.get("moenv") or {}).get("primary") or {}
    def mid(key, unit):
        return f"{med(d[key]):.0f}{unit}" if d.get(key) else "—"
    temp = f'{o["temp"]:.1f}°' if o.get("temp") is not None else "—"
    rh = f'濕度 {o["rh"]:.0f}%' if o.get("rh") is not None else "濕度待更新"
    stamp = str(o.get("obs_time") or "")[11:16]
    season = day.month%12//3
    verses = {
        "立春":"風還涼，田埂已悄悄換上新綠。", "雨水":"雨滴把窗外的綠，洗深了一點。",
        "驚蟄":"春雷喚醒泥土裡的小住客。", "春分":"晝夜平分，一半留給花，一半留給夢。",
        "清明":"沿著山腳的小路，想起一起走過的人。", "穀雨":"田裡盛著水，也盛著一片天。",
        "立夏":"把竹椅搬到簷下，等第一陣晚風。", "小滿":"穀粒慢慢飽滿，日子也留一點空白。",
        "芒種":"風吹過稻田，一波一波都是夏天。", "夏至":"長長的白日，把影子收在腳邊。",
        "小暑":"一朵茉莉，替傍晚留住清香。", "大暑":"冰塊碰著杯沿，是盛夏的聲音。",
        "立秋":"暑氣還在，日光已慢慢往回走。", "處暑":"等一陣風，把午後的熱帶走。",
        "白露":"草葉上的露水，藏著清晨的光。", "秋分":"白晝與黑夜，在秋天又碰了一次面。",
        "寒露":"晨起的涼意，值得多一件薄衫。", "霜降":"八卦山的輪廓，在暮色裡一層層展開。",
        "立冬":"把熱湯端上桌，冬天就有了香氣。", "小雪":"花壇的冬意，從袖口的一陣風開始。",
        "大雪":"山色沉靜，窗裡的燈慢慢亮起。", "冬至":"白日漸長，光一點一點回來了。",
        "小寒":"用雙手捧住杯子，留一點暖。", "大寒":"走到冬天深處，春天也近了。",
    }
    ritual = render_ritual(data)
    verse = next((v for k,v in verses.items() if k in ritual), "今天，也看看花壇的天空。")
    tips = {
        "wind":("挑一張喜歡的唱片，讓屋裡有自己的節奏。","把椅子挪到窗邊，看看樹梢怎麼寫風。"),
        "rain":("把傘放在門邊，回來時換上乾爽的襪子。","留一頁書，配著屋簷下的雨聲讀。"),
        "cold":("把常用的杯子溫一溫，再泡一壺茶。","讓一碗熱湯，替今天收尾。"),
        "hot":("切一盤冰涼的水果，留給午後。","出門前，先把水壺裝滿。"),
        "aqi":("今天就在屋裡，聽完一張專輯。","把想看的電影找出來，留給今晚。"),
        "sun":("把床單洗一洗，收一點陽光回家。","替窗台的綠葉拂一拂灰。"),
        "swing":("把薄外套掛在門邊，留給晚歸的自己。","替傍晚留一件披肩。"),
        "calm":("挑一張近照，捎給想念的人。","整理一小角桌面，留給喜歡的花。")}
    severe = any(any(w in a.get("title","") for w in ("颱風","豪雨","高溫","大雨","雷雨","低溫")) for a in data.get("alerts") or [])
    choice = "aqi" if (aq.get("aqi") or 0)>=101 else kind
    tip = tips[choice][day.toordinal()%2]
    if not data.get("alerts") and choice=="calm" and day.weekday()>=5:
        tip = "週末，留一頓不用看時鐘的早餐。"
    if day.weekday()==4 and choice=="calm":
        tip = "這一週辛苦了，今晚留給自己喜歡的事。"
    if severe:
        tip = "請先查看氣象署最新警特報，再決定行程。"
    closing = dict(wind="風再大，也願你一路平安。",rain="願回家的路上，有一把好傘。",cold="夜裡，記得替自己添一床被。",hot="願晚風帶來一點清涼。").get(choice,"願今天有一刻，剛好屬於你。")
    if severe:
        closing = "願你和家人都平安。"
    return {
        "{{DAY}}":day.isoformat(), "{{SEASON}}":"冬春夏秋"[season],
        "{{NEXT_RISE}}":clock(sunlight(day+timedelta(days=1))[0]), "{{NEXT_MIN}}":str(sunlight(day+timedelta(days=1))[0]), "{{RISE}}":str(rise), "{{SET}}":str(setting),
        "{{SUN}}":f"日出 {clock(rise)}　 日落 {clock(setting)}",
        "{{LENGTH}}":f"白晝約 {round(length)//60} 小時 {round(length)%60} 分鐘，{change}",
        "{{VERSE}}":verse, "{{TIP}}":tip, "{{CLOSE}}":closing,
        "{{TEMP}}":temp, "{{STAMP}}":esc(stamp), "{{STATION}}":esc(str(o.get("station_name") or "花壇")), "{{OBS_ISO}}":esc(str(o.get("obs_time") or "")), "{{RH}}":rh,
        "{{AIR_TIME}}":esc((str(primary.get("sitename") or "")+" "+str(primary.get("publishtime") or "")[:16]) if primary.get("publishtime") and primary.get("aqi")==aq.get("aqi") else "日報資料"),
        "{{AQ}}":esc(str(aq.get("aqi") if aq.get("aqi") is not None else "—")),
        "{{COND}}":esc(d.get("cond") or "預報待更新"),
        "{{RANGE}}":mid("lows","°")+" – "+mid("highs","°"),
        "{{RAIN}}":mid("rains","%"), "{{DANGER}}":str(int(severe)),
        "{{SKY}}":"storm" if severe else "cloud" if kind=="calm" and "雲" in (d.get("cond") or "") else kind,
    }


def edition(data, path, kind):
    from datetime import date, timedelta
    from pathlib import Path
    day = date.fromisoformat(data["report_date"][:10])
    today = data["today"]
    gate = data.get("quality_gate") or {}
    delta = ""
    try:
        rows = Path(path).with_name("history.jsonl").read_text(encoding="utf8").splitlines()
    except OSError:
        rows = []
    for line in reversed(rows):
        try:
            row = json.loads(line)
            if row["date"] != str(day-timedelta(days=1)):
                continue
            diff = med(today["highs"]) - r(row["pred_today"]["high_med"])
            change = f'{"低" if diff<0 else "高"} {abs(diff)}°' if diff else "相同"
            delta = f'<div class="compare">今日預報高溫與昨日預報相同</div>' if not diff else f'<div class="compare">{("今天明顯轉涼" if diff<=-4 else "今天明顯回暖" if diff>=4 else "高溫小幅變化")}　<span>預報高溫　昨 {r(row["pred_today"]["high_med"])}° → 今 {med(today["highs"])}°（{change}）</span></div>'
            break
        except (KeyError, ValueError, TypeError, IndexError):
            continue
    week = data.get("week") or []
    highlights = []
    for key, func, label, unit in (("lows",min,"最低溫","°"),("highs",max,"最高溫","°"),("rains",max,"降雨機率最高","%")):
        values = [(med(w[key]),"週"+esc(w["wk"])) for w in week if w.get(key)]
        if values:
            extreme = func(v for v,_ in values)
            days = [d for v,d in values if v==extreme]
            names = "、".join(days) if len(days)<4 else f"{days[0]}等 {len(days)} 天"
            highlights.append(f'<div><span>{label}</span><strong>{extreme}{unit}</strong>{names}</div>')
    terms = render_ritual(data).split(" · ")[-1]
    term = terms[:2]
    holiday = {(1,1):"元旦 · 新歲第一頁",(12,31):"歲末 · 今年最後一頁"}.get((day.month,day.day),"")
    if terms==term:
        holiday = f"今日{term}"
    count = gate.get("fresh_source_count",len(gate.get("fresh_sources") or []))
    good = gate.get("passed") and not gate.get("outlier_warnings") and not gate.get("reasons") and not gate.get("freeze_overwrite")
    cond = today.get("cond") or ""
    wet = "雨" in cond or bool(today.get("rains") and med(today["rains"])>=50)
    return {
        "{{SHORT_DATE}}":f'{day.month} 月 {day.day} 日　星期{"一二三四五六日"[day.weekday()]}',
        "{{COMPARE}}":delta, "{{HIGHLIGHTS}}":"".join(highlights),
        "{{TERM}}":esc(term), "{{TERM_DETAIL}}":esc(terms if terms!=term else "節氣交替"),
        "{{HOLIDAY}}":holiday, "{{WET}}":str(int(wet)),
        "{{OVERCAST}}":str(int("陰" in cond or "雲" in cond or wet)),
        "{{CHECK}}":f"{count} 個預報來源通過檢查" if good else "請查看資料品質與來源說明",
        "{{EXPAND}}":"" if good else "open",
    }


def daily_words(data, kind):
    from datetime import date
    day = date.fromisoformat(data["report_date"][:10])
    lines = {
        "wind":"風在趕路，腳步留給自己。|風拂樹梢，聽見了嗎？|風掠過田埂，山還在原地。|風有些急，出門多留幾分鐘。|風從窗邊過，屋裡自有節奏。",
        "cold":"天涼了，讓掌心先暖起來。|冷空氣來了，記得添衣。|天氣偏冷，適合熱湯。|早晚有涼意，別忘了外套。|風裡有些冷，杯裡有些暖。",
        "rain":"今天有雨意，傘就放在門邊。|天色柔了，給行程留點空白。|雲影低垂，聽一聽屋簷。|出門帶把傘，腳步更從容。|雲裡藏著雨，別忘了帶傘。",
        "hot":"熱意漸濃，記得補水。|日頭有勁，樹蔭格外可愛。|天氣熱了，把水壺裝滿。|暑氣裡，留一口清涼。|避開暑氣，給身體歇一歇。",
        "aqi":"空品欠佳，行程留點彈性。|空氣有些沉，今天少些奔波。|空品要留心，運動放輕些。|留意空品，先看看監測值。|空品偏差，減少戶外久留。",
        "sun":"日光入窗，今天多了一點亮。|光落在田間，風景有了顏色。|天光明朗，抬頭看看山。|晴光裡，連影子都有輪廓。|有陽光的日子，窗邊正好。",
        "swing":"早晚溫差大，外套帶著走。|朝夕有涼意，穿搭留點彈性。|白天和夜裡，像兩個季節。|溫度起落間，多備一件衣。|溫差明顯，出門多想一步。",
        "calm":"花壇的天空，今天慢慢讀。|日子平常，也值得記住。|看看遠山，讓眼睛歇一歇。|平靜的一天，從容一點。|今天，聽聽小鎮的聲音。"
    }
    n = day.toordinal()
    lead = lines[kind].split("|")[n%5]
    if n%3:
        suffix = {
            "wind":["風急，腳步放穩些。","腳步可以慢一些。"],
            "sun":["光影落在窗前。","天色敞亮，心也舒展。"],
            "hot":["給自己一點清涼。","記得躲一躲暑氣。"],
            "cold":["有點冷，衣服穿暖。","冷天裡，熱茶剛好。"],
            "rain":["有雨意，傘別忘了。","給雨留一點時間。"],
            "calm":["日子有自己的節奏。","小鎮也有安靜時分。"],
            "swing":["溫差大，記得添衣。","日夜之間，記得保暖。"],
            "aqi":["空品偏差，多留心。","戶外行程量力而為。"],
        }[kind][n%3-1]
        lead = lead.split("，")[0]+"，"+suffix

    # Three independent cycles give 30 days of distinct pairings.
    time = ["留一首歌的時間","空出十分鐘","趁著茶還溫熱","等手邊的事告一段落","找個舒服的角落","在下一次忙碌之前"][n%6]
    action = ["翻幾頁上回沒讀完的書。","寫下今天想記住的小事。","挑張照片，捎給想念的人。","抬頭看看窗外的天色。","聽一首久違的老歌。"][n%5]
    if day.weekday()>=5:
        time = ["週末的空檔","難得的休息日","這個週末","趁著週末","週末留一點時間","給週末一點留白"][n%6]
    if n%6==0 and n%5==4:
        time = "找個自在的角落"
    return lead, time+"，"+action


def reading_guide(data, kind):
    from datetime import date, timedelta
    day = date.fromisoformat(data["report_date"][:10])
    d = data["today"]
    periods = d.get("periods") or []
    alerts = data.get("alerts") or []
    gust = d.get("gust_max_kmh")
    uv = d.get("uv_max")
    aqi = (data.get("air_quality") or {}).get("aqi")
    strong = (gust or 0)>=50 or any("強風" in a.get("title","") for a in alerts)
    warning = ""
    if alerts:
        lines = []
        for a in alerts:
            end = str(a.get("end_time") or "")
            until = f'<small>預計至 {esc(end[5:16].replace("-","/"))}</small>' if len(end)>=16 else ""
            lines.append(f'<span data-until="{esc(end)}"><b>{esc(a.get("title"))}</b> {until}</span>')
        detail = f'本站預估最大陣風 {r(gust)} km/h。' if strong and gust is not None else ""
        advice = "騎車留意側風，固定陽台物品。" if strong else "出行前請查看最新警特報。"
        warning = ('<div class="alert-banner" role="note"><div>彰化縣 · '+ '　'.join(lines)+'</div>'
                   +detail+advice+' <a href="https://www.cwa.gov.tw/" target="_blank" rel="noopener">氣象署 ↗</a></div>')
    care = []
    if d.get("lows") and med(d["lows"])<=12:
        care.append("早晚偏冷，出門穿件防風外套。")
    elif d.get("highs") and med(d["highs"])>=32:
        care.append("白天偏熱，出門記得帶水。")
    elif kind=="swing":
        care.append("日夜溫差大，隨身帶件薄外套。")
    if "雨" in (d.get("cond") or "") or (d.get("rains") and med(d["rains"])>=40):
        care.append("把摺疊傘放進包裡，遇雨也從容。")
    if (aqi or 0)>=101:
        care.append("空品欠佳，留意戶外活動時間。")
    if (uv or 0)>=6:
        care.append("白天留意防曬。")
    if strong and not alerts:
        care.append("陣風較強，留意側風。")
    pick = -1
    if alerts or strong:
        note = "今天的安排先看警示，戶外行程留些彈性。" if alerts else "風勢偏強，今天適合安排室內活動。"
    elif (aqi or 0)>=101 or (uv or 0)>=8:
        note = "留意空品與紫外線，今天不推薦戶外時段。"
    elif aqi is None or uv is None or not (data.get("quality_gate") or {}).get("passed"):
        note = ""
    else:
        choices = []
        for i,p in enumerate(periods):
            feel,wind = p.get("apparent_med"),p.get("gust_max_kmh")
            rain = p.get("rains") or []
            if feel is None or wind is None or not rain:
                continue
            if 15<=feel<=28 and wind<35 and max(rain)<=30 and not (uv>=6 and i==1):
                choices.append((abs(feel-22)+wind/10+med(rain)/10,i))
        note = ""
        if choices:
            pick = min(choices)[1]
            best = periods[pick]
            note = f'{esc(best["label"])}相對舒適，體感約 {r(best["apparent_med"])}°，降雨機率 {med(best["rains"])}%。'
    band = ""
    if note:
        dots = "".join(f'<span class="{"chosen" if i==pick else ""}">{esc(p.get("label"))}</span>' for i,p in enumerate(periods)) if pick>=0 else ""
        band = f'<div class="guide">{note}<div>{dots}</div></div>'
    seasonal = ""
    if day.day==1:
        seasonal = "新年第一頁，從花壇的天空開始。" if day.month==1 else f"{day.month} 月，你好。新的一頁，從窗外的天光開始。"
    if (day+timedelta(days=1)).day==1:
        seasonal = "今年最後一份日報，謝謝你陪花壇走過晴雨。" if day.month==12 else "這個月，有哪一天特別值得記住？"
    return {"{{ALERT_BANNER}}":warning,"{{GUIDE}}":band,
            "{{CARE_HTML}}":'<div class="care">'+"".join(care)+'</div>' if care else "",
            "{{CALENDAR}}":seasonal}


def build_report(template_path: str, data_path: str, out_html: str, out_md: str, respect_gate: bool = False) -> int:
    with open(template_path, "r", encoding="utf-8") as f:
        tpl = f.read()
    with open(data_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    qg = data.get("quality_gate") or {}
    if respect_gate and qg.get("freeze_overwrite") and os.path.exists(out_html):
        print("觸發 Quality Gate 凍結保護：有效來源不足，保留既有的輸出頁面不做覆蓋。")
        return 3

    adv = data.get("advisories") or {}
    today = data.get("today") or {}
    tmr = data.get("tomorrow") or {}
    ver_html, src_tbl = render_verification_and_sources(data)
    kind, mood_html = render_mood(data)

    replacements = {
        "{{TITLE_DATE}}": esc(data.get("title_date", "")),
        "{{UPDATED}}": esc(data.get("updated", "")),
        "{{OBS_LINE}}": render_obs_line(data.get("observations"), data.get("air_quality")),
        "{{ALERT_BANNER}}": render_alerts(data.get("alerts") or []),
        "{{GATE_BANNER}}": render_gate_banner(qg),
        "{{RITUAL_LINE}}": esc(render_ritual(data)),
        "{{MOOD_CLASS}}": f"mood-{kind}",
        "{{MOOD_HTML}}": mood_html,
        "{{CARE_HTML}}": render_care(data, kind),
        "{{CAPSULES}}": render_capsules(adv),
        "{{OVERVIEW_HTML}}": data.get("overview_html", ""),
        "{{TODAY_HEADING}}": esc(today.get("heading", "今日")),
        "{{TODAY_HTML}}": render_daycard(today, dew_desc=adv.get("dew_desc"), wind_dir_zh=adv.get("wind_dir_zh")),
        "{{TOMORROW_HEADING}}": esc(tmr.get("heading", "明日")),
        "{{TOMORROW_HTML}}": render_daycard(tmr),
        "{{WEEK_CURVE_HTML}}": '<div class="week-curve">' + "".join(render_week_curve(data.get("week") or [], m) for m in (True, False)) + "</div>",
        "{{WEEK_HTML}}": render_week(data.get("week") or []),
        "{{METHOD_HTML}}": data.get("method_html", ""),
        "{{SRC_NOTE}}": esc(data.get("src_note", "")),
        "{{VERIFICATION_HTML}}": ver_html,
        "{{SOURCE_TABLE_HTML}}": src_tbl,
        "{{DATA_CUTOFF}}": esc(data.get("data_cutoff", "")),
        "{{ARTIFACT_URL}}": esc(data.get("artifact_url", "")),
    }
    replacements.update(journal(data, kind))
    replacements.update(edition(data, data_path, kind))
    if replacements["{{DANGER}}"]=="0":
        lead, tip = daily_words(data,kind)
        replacements["{{MOOD_HTML}}"] = f'<div class="mood"><div class="mood-line">{esc(lead)}</div></div>'
        replacements["{{TIP}}"] = esc(tip)

    replacements.update(reading_guide(data,kind))
    if replacements["{{DANGER}}"]=="0" and kind=="wind" and (data.get("alerts") or []):
        replacements["{{TIP}}"] = "在窗邊坐一會兒，聽聽風走過樹梢。"
    html_out = tpl
    for k, v in replacements.items():
        html_out = html_out.replace(k, v)

    os.makedirs(os.path.dirname(os.path.abspath(out_html)), exist_ok=True)
    with open(out_html, "w", encoding="utf-8") as f:
        f.write(html_out)

    os.makedirs(os.path.dirname(os.path.abspath(out_md)), exist_ok=True)
    with open(out_md, "w", encoding="utf-8") as f:
        f.write(render_markdown(data))

    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="花壇鄉天氣日報網頁與 Markdown 產生器")
    parser.add_argument("template", help="template.html 路徑")
    parser.add_argument("data", help="data.json / latest.json 路徑")
    parser.add_argument("out_html", help="輸出 report.html 路徑")
    parser.add_argument("out_md", help="輸出 report.md 路徑")
    parser.add_argument("--respect-gate", action="store_true", help="當 Quality Gate 建議凍結且舊檔存在時停止覆蓋")
    args = parser.parse_args()
    return build_report(args.template, args.data, args.out_html, args.out_md, respect_gate=args.respect_gate)


if __name__ == "__main__":
    sys.exit(main())
