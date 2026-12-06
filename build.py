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
    rt = rtext(rains) or "未提供"
    hi_cls = " hi" if m >= 50 else ""
    w = max(0, min(100, m))
    return f'<span class="rp{hi_cls}"><i style="width:{w}%"></i><b>降雨 {esc(rt)}</b></span>'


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
    return f'<svg class="wx wx-{k}{sm_cls}" viewBox="0 0 64 68" aria-hidden="true">{body}</svg>'


def render_period(p: dict[str, Any]) -> str:
    lbl, tm = esc(p.get("label", "")), esc(p.get("time", ""))
    temps = p.get("temps") or []
    rains = p.get("rains") or []
    if not temps:
        return (
            f'<div class="slot"><div class="sl">{lbl}<span>{tm}</span></div>'
            f'<div class="big na">未提供</div>{rain_pill([])}</div>'
        )
    sub_parts = [f"範圍 {r(min(temps))}–{r(max(temps))}°"]
    if p.get("apparent_med") is not None:
        sub_parts.append(f"體感 {r(p['apparent_med'])}°")
    if p.get("gust_max_kmh") is not None and p["gust_max_kmh"] >= 30:
        sub_parts.append(f"陣風 {r(p['gust_max_kmh'])}k")
    return (
        f'<div class="slot"><div class="sl">{lbl}<span>{tm}</span></div>'
        f'<div class="big">{med(temps)}°</div>{rain_pill(rains)}'
        f'<div class="sub2">{" · ".join(sub_parts)}</div></div>'
    )


def render_daycard(d: dict[str, Any], dew_desc: str | None = None, wind_dir_zh: str | None = None) -> str:
    lows = d.get("lows") or []
    highs = d.get("highs") or []
    lo_txt = f"{med(lows)}°" if lows else "—"
    hi_txt = f"{med(highs)}°" if highs else "—"
    cond = d.get("cond") or "未提供"
    slots_html = "".join(render_period(p) for p in (d.get("periods") or []))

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
        f'<div class="range"><span class="lo">{lo_txt}</span><span class="sep">～</span><span class="hi">{hi_txt}</span></div>'
        f'</div><div class="meta"><div class="cond">{esc(cond)}</div>{rain_pill(d.get("rains"))}</div></div>'
        f'<div class="slots">{slots_html}</div>{micro_html}'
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
        head_cls = " head" if idx == 0 else ""

        rows.append(
            f'<div class="wrow{head_cls}">'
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
        msgs.append("資料品質警示：" + "；".join(qg.get("reasons") or []))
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

    lines = [
        "# 花壇鄉天氣日報",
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

    replacements = {
        "{{TITLE_DATE}}": esc(data.get("title_date", "")),
        "{{UPDATED}}": esc(data.get("updated", "")),
        "{{OBS_LINE}}": render_obs_line(data.get("observations"), data.get("air_quality")),
        "{{ALERT_BANNER}}": render_alerts(data.get("alerts") or []),
        "{{GATE_BANNER}}": render_gate_banner(qg),
        "{{CAPSULES}}": render_capsules(adv),
        "{{OVERVIEW_HTML}}": data.get("overview_html", ""),
        "{{TODAY_HEADING}}": esc(today.get("heading", "今日")),
        "{{TODAY_HTML}}": render_daycard(today, dew_desc=adv.get("dew_desc"), wind_dir_zh=adv.get("wind_dir_zh")),
        "{{TOMORROW_HEADING}}": esc(tmr.get("heading", "明日")),
        "{{TOMORROW_HTML}}": render_daycard(tmr),
        "{{WEEK_HTML}}": render_week(data.get("week") or []),
        "{{METHOD_HTML}}": data.get("method_html", ""),
        "{{SRC_NOTE}}": esc(data.get("src_note", "")),
        "{{VERIFICATION_HTML}}": ver_html,
        "{{SOURCE_TABLE_HTML}}": src_tbl,
        "{{DATA_CUTOFF}}": esc(data.get("data_cutoff", "")),
        "{{ARTIFACT_URL}}": esc(data.get("artifact_url", "")),
    }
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
