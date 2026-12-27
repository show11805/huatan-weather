#!/usr/bin/env python3
"""花壇鄉天氣日報核心管線與產生器單元測試（Python unittest）。"""

import datetime as dt
import json
import os
import tempfile
import unittest

import build
import huatan_weather as hw


class TestHuatanWeather(unittest.TestCase):
    def setUp(self):
        self.today = dt.date(2026, 12, 6)
        self.now = dt.datetime(2026, 12, 6, 8, 45, tzinfo=hw.TAIPEI_TZ)

    def test_open_meteo_multi_model_parse(self):
        days = [(self.today + dt.timedelta(days=i)).isoformat() for i in range(7)]
        payload = {
            "daily": {
                "time": days,
                "weather_code_ecmwf_ifs": [1, 2, 3, 0, 61, 1, 0],
                "temperature_2m_max_ecmwf_ifs": [30.8, 32.6, 31.2, 29.0, 26.0, 27.0, 28.0],
                "temperature_2m_min_ecmwf_ifs": [20.1, 21.0, 20.5, 19.2, 18.0, 17.5, 18.2],
                "precipitation_probability_max_ecmwf_ifs": [5, 10, 15, 20, 70, 10, 5],
                "precipitation_sum_ecmwf_ifs": [0.0, 0.0, 0.2, 0.0, 12.5, 0.0, 0.0],
                "apparent_temperature_max_ecmwf_ifs": [32.0] * 7,
                "apparent_temperature_min_ecmwf_ifs": [20.0] * 7,
                "wind_gusts_10m_max_ecmwf_ifs": [22.0] * 7,
                "uv_index_max_ecmwf_ifs": [6.5] * 7,
                "weather_code_gfs_seamless": [0, 1, 2, 1, 80, 1, 0],
                "temperature_2m_max_gfs_seamless": [31.0, 30.7, 30.9, 28.5, 25.5, 26.8, 27.5],
                "temperature_2m_min_gfs_seamless": [19.8, 20.5, 20.1, 19.0, 18.4, 17.8, 18.0],
                "precipitation_probability_max_gfs_seamless": [8, 12, 10, 25, 65, 15, 10],
                "precipitation_sum_gfs_seamless": [0.0, 0.0, 0.0, 0.5, 9.0, 0.0, 0.0],
            },
            "hourly": {
                "time": ["2026-12-06T08:00", "2026-12-06T12:00", "2026-12-06T20:00"],
                "temperature_2m_ecmwf_ifs": [22.4, 30.1, 23.8],
                "apparent_temperature_ecmwf_ifs": [23.0, 31.2, 24.5],
                "dew_point_2m_ecmwf_ifs": [18.5, 17.2, 19.0],
                "relative_humidity_2m_ecmwf_ifs": [78, 46, 74],
                "precipitation_probability_ecmwf_ifs": [0, 5, 5],
                "precipitation_ecmwf_ifs": [0.0, 0.0, 0.0],
                "wind_speed_10m_ecmwf_ifs": [8.0, 12.0, 6.0],
                "wind_gusts_10m_ecmwf_ifs": [15.0, 24.0, 12.0],
                "wind_direction_10m_ecmwf_ifs": [85, 92, 45],
                "uv_index_ecmwf_ifs": [1.5, 6.4, 0.0],
                "temperature_2m_gfs_seamless": [21.9, 30.5, 23.2],
            },
        }
        res = hw.parse_open_meteo(payload, self.today)
        self.assertIn("ecmwf_ifs", res)
        self.assertIn("gfs_seamless", res)
        self.assertNotIn("jma_seamless", res)
        self.assertEqual(res["ecmwf_ifs"]["days"]["2026-12-06"]["high"], 30.8)
        self.assertEqual(res["ecmwf_ifs"]["hourly_slots"]["2026-12-06T12:00"]["dew_point"], 17.2)

    def test_met_no_timezone_and_stale_rejection(self):
        # UTC 2026-12-05T16:00:00Z == 台北 2026-12-06 00:00（跨日界線驗證）
        fresh_updated = (hw.now_taipei() - dt.timedelta(hours=2)).astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        payload_fresh = {
            "properties": {
                "meta": {"updated_at": fresh_updated},
                "timeseries": [
                    {
                        "time": "2026-12-05T16:00:00Z",
                        "data": {"instant": {"details": {"air_temperature": 20.4}}, "next_1_hours": {"summary": {"symbol_code": "fair_night"}, "details": {"precipitation_amount": 0.0}}},
                    },
                    {
                        "time": "2026-12-06T04:00:00Z",  # 台北 12:00
                        "data": {"instant": {"details": {"air_temperature": 29.8}}, "next_1_hours": {"summary": {"symbol_code": "clearsky_day"}, "details": {"precipitation_amount": 0.0}}},
                    },
                ],
            }
        }
        parsed = hw.parse_met_no(payload_fresh, self.today)
        self.assertIsNotNone(parsed)
        self.assertTrue(parsed["fresh"])
        self.assertEqual(parsed["days"]["2026-12-06"]["low"], 20.4)
        self.assertEqual(parsed["days"]["2026-12-06"]["high"], 29.8)
        self.assertEqual(parsed["hourly_slots"]["2026-12-06T12:00"]["temp"], 29.8)

        # 過期資料（模擬 12/02 舊快取）應標記 fresh=False
        payload_stale = {
            "properties": {
                "meta": {"updated_at": "2026-12-02T19:19:00Z"},
                "timeseries": payload_fresh["properties"]["timeseries"],
            }
        }
        stale_parsed = hw.parse_met_no(payload_stale, self.today)
        self.assertIsNotNone(stale_parsed)
        self.assertFalse(stale_parsed["fresh"])

    def test_cwa_old_and_new_json_formats_and_station_obs(self):
        # 測試新版 PascalCase + 中文 elementName 格式
        p_week = {
            "Records": {
                "Locations": [
                    {
                        "Location": [
                            {
                                "LocationName": "花壇鄉",
                                "WeatherElement": [
                                    {
                                        "ElementName": "最高溫度",
                                        "Time": [{"StartTime": "2026-12-06T06:00:00+08:00", "ElementValue": [{"MaxTemperature": "30"}]}],
                                    },
                                    {
                                        "ElementName": "最低溫度",
                                        "Time": [{"StartTime": "2026-12-06T06:00:00+08:00", "ElementValue": [{"MinTemperature": "20"}]}],
                                    },
                                    {
                                        "ElementName": "12小時降雨機率",
                                        "Time": [{"StartTime": "2026-12-06T06:00:00+08:00", "ElementValue": [{"ProbabilityOfPrecipitation": "10"}]}],
                                    },
                                    {
                                        "ElementName": "天氣現象",
                                        "Time": [{"StartTime": "2026-12-06T12:00:00+08:00", "ElementValue": [{"Weather": "晴時多雲"}]}],
                                    },
                                ],
                            }
                        ]
                    }
                ]
            }
        }
        p_3hr = {
            "records": {
                "locations": [
                    {
                        "location": [
                            {
                                "locationName": "花壇鄉",
                                "weatherElement": [
                                    {
                                        "elementName": "T",
                                        "time": [
                                            {"startTime": "2026-12-06T09:00:00+08:00", "elementValue": [{"value": "23"}]},
                                            {"startTime": "2026-12-06T12:00:00+08:00", "elementValue": [{"value": "30"}]},
                                        ],
                                    }
                                ],
                            }
                        ]
                    }
                ]
            }
        }
        cwa = hw.parse_cwa_town_forecast(p_3hr, p_week, self.today)
        self.assertIsNotNone(cwa)
        self.assertEqual(cwa["days"]["2026-12-06"]["high"], 30.0)
        self.assertEqual(cwa["days"]["2026-12-06"]["low"], 20.0)
        self.assertEqual(cwa["hourly_slots"]["2026-12-06T08:00"]["temp"], 23.0)

        # 花壇站 C0G910 實測解析
        obs_payload = {
            "records": {
                "Station": [
                    {
                        "StationId": "C0G910",
                        "StationName": "花壇",
                        "ObsTime": {"DateTime": "2026-12-06T08:30:00+08:00"},
                        "GeoInfo": {"CountyName": "彰化縣", "TownName": "花壇鄉"},
                        "WeatherElement": {
                            "AirTemperature": 24.6,
                            "RelativeHumidity": 76,
                            "WindSpeed": 1.8,
                            "WindDirection": 95,
                            "Now": {"Precipitation": 0.0},
                            "Weather": "晴",
                            "DailyExtreme": {
                                "DailyHigh": {"TemperatureInfo": {"AirTemperature": 30.4}},
                                "DailyLow": {"TemperatureInfo": {"AirTemperature": 19.9}},
                            },
                        },
                    }
                ]
            }
        }
        obs = hw.parse_cwa_station_obs(obs_payload)
        self.assertEqual(obs["station_id"], "C0G910")
        self.assertEqual(obs["daily_high"], 30.4)

    def test_cwa_html_fallback_rejects_stale_dates(self):
        stale_html = '<thead><tr><th id="PC3_D1" colspan="2">12/05<br>星期六</th></tr></thead>'
        self.assertIsNone(hw.parse_cwa_3hr_html_fallback(stale_html, self.today))

        fresh_html = (
            '<thead><tr><th id="PC3_D1" colspan="3">12/06<br>星期日</th></tr></thead>'
            '<tr class="temp"><td>2170</td><td>2984</td><td>2475</td></tr>'
        )
        parsed = hw.parse_cwa_3hr_html_fallback(fresh_html, self.today)
        self.assertIsNotNone(parsed)
        self.assertEqual(parsed["days"]["2026-12-06"]["low"], 21.0)
        self.assertEqual(parsed["days"]["2026-12-06"]["high"], 29.0)

    def test_outlier_detection_and_quality_gate_freeze(self):
        # 1. 離群值測試（35°C 偏離中位數 30.8°C >= 4.2°C? 若差距 >= 5°C 即踢除）
        kept, warns = hw.detect_outliers([("ECMWF", 30.2), ("GFS", 30.5), ("JMA", 29.9), ("Outlier", 35.6)], threshold_c=5.0)
        self.assertEqual(len(kept), 3)
        self.assertEqual(len(warns), 1)
        self.assertIn("Outlier", warns[0])

        # 2. 模擬 12/06 災難情境（只剩 1 家有效來源且時段全空）：必須觸發 freeze_overwrite
        single_source = {
            "only_one": {
                "id": "only_one",
                "name": "單一來源",
                "fresh": True,
                "updated_at": "12/06",
                "days": {"2026-12-06": {"low": 21.0, "high": 35.0, "rain_prob": 8, "cond": "晴"}},
                "hourly_slots": {},
            }
        }
        latest = hw.synthesize_report_data(
            now_dt=self.now,
            sources=single_source,
            stale_notes=["其餘三個來源過期"],
            aq_om=None,
            aq_moenv=None,
            obs_cwa=None,
            alerts_cwa=[],
            history_records=[],
        )
        self.assertFalse(latest["quality_gate"]["passed"])
        self.assertTrue(latest["quality_gate"]["freeze_overwrite"])

        # 驗證 build.py --respect-gate 拒絕覆蓋既有的好報告
        with tempfile.TemporaryDirectory() as tmp:
            tpl_p = os.path.join(os.path.dirname(os.path.dirname(__file__)), "template.html")
            data_p = os.path.join(tmp, "latest.json")
            out_h = os.path.join(tmp, "report.html")
            out_m = os.path.join(tmp, "report.md")
            with open(data_p, "w", encoding="utf-8") as f:
                json.dump(latest, f, ensure_ascii=False)
            with open(out_h, "w", encoding="utf-8") as f:
                f.write("PREVIOUS_GOOD_HTML")
            rc = build.build_report(tpl_p, data_p, out_h, out_m, respect_gate=True)
            self.assertEqual(rc, 3)
            with open(out_h, "r", encoding="utf-8") as f:
                self.assertEqual(f.read(), "PREVIOUS_GOOD_HTML")

    def test_build_report_renders_full_html_and_markdown(self):
        days = [(self.today + dt.timedelta(days=i)).isoformat() for i in range(7)]
        sources = {}
        for idx, (sid, sname, hi_base) in enumerate((("ecmwf_ifs", "ECMWF", 30.8), ("gfs_seamless", "GFS", 31.0), ("jma_seamless", "JMA", 29.9))):
            sources[sid] = {
                "id": sid,
                "name": sname,
                "fresh": True,
                "updated_at": "12/06",
                "days": {
                    d: {"low": 19.5 + (i % 2), "high": hi_base - (i * 0.4), "rain_prob": 5 + (10 if i == 4 else 0), "precip_mm": 0.0, "cond": "晴時多雲", "gust_max_kmh": 24.0, "uv_max": 6.0}
                    for i, d in enumerate(days)
                },
                "hourly_slots": {
                    "2026-12-06T08:00": {"temp": 22.0 + idx * 0.2, "rain_prob": 5, "apparent": 22.5, "dew_point": 17.0, "wind_dir": 90.0},
                    "2026-12-06T12:00": {"temp": 30.0 + idx * 0.3, "rain_prob": 5, "apparent": 30.8, "dew_point": 16.5, "wind_dir": 95.0},
                    "2026-12-06T20:00": {"temp": 23.5 + idx * 0.1, "rain_prob": 5, "apparent": 24.0, "dew_point": 18.0, "wind_dir": 60.0},
                },
            }
        sources["met_no"] = {
            "id": "met_no",
            "name": "挪威氣象局 (yr.no)",
            "fresh": True,
            "updated_at": "12/06",
            "days": {d: {"low": 20.0, "high": 30.0, "rain_prob": None, "precip_mm": 0.0, "cond": "多雲"} for d in days},
            "hourly_slots": {},
        }
        latest = hw.synthesize_report_data(
            now_dt=self.now,
            sources=sources,
            stale_notes=[],
            aq_om={"current": {"us_aqi": 72, "pm2_5": 19.5}, "today_peak_aqi": 78},
            aq_moenv=None,
            obs_cwa={"station_id": "C0G910", "station_name": "花壇", "temp": 29.0, "rh": None},
            alerts_cwa=[{"title": "陸上強風特報", "end_time": "2026-12-06T23:00:00+08:00"}],
            history_records=[],
        )
        self.assertTrue(latest["quality_gate"]["passed"])
        with tempfile.TemporaryDirectory() as tmp:
            tpl_p = os.path.join(os.path.dirname(os.path.dirname(__file__)), "template.html")
            data_p = os.path.join(tmp, "latest.json")
            out_h = os.path.join(tmp, "report.html")
            out_m = os.path.join(tmp, "report.md")
            with open(data_p, "w", encoding="utf-8") as f:
                json.dump(latest, f, ensure_ascii=False)
            rc = build.build_report(tpl_p, data_p, out_h, out_m, respect_gate=True)
            self.assertEqual(rc, 0)
            with open(out_h, "r", encoding="utf-8") as f:
                html_txt = f.read()
            self.assertIn("<title>天氣來信</title>", html_txt)
            self.assertIn('name="apple-mobile-web-app-title" content="天氣來信"', html_txt)
            self.assertGreaterEqual(html_txt.count("天 氣 來 信"), 3)
            self.assertIn("陸上強風特報", html_txt)
            self.assertIn('data-fs="19px" class="on"', html_txt)
            self.assertIn("wx-partly", html_txt)
            self.assertNotIn("{{", html_txt)
            self.assertNotIn("None%", html_txt)

    def test_cond_avoids_drizzle_when_rain_prob_is_tiny(self):
        days = [(self.today + dt.timedelta(days=i)).isoformat() for i in range(7)]
        sources = {
            "ecmwf_ifs": {
                "id": "ecmwf_ifs",
                "name": "歐洲 ECMWF",
                "fresh": True,
                "days": {d: {"low": 20.0, "high": 30.0, "rain_prob": 6, "precip_mm": 0.0, "cond": "零星毛雨"} for d in days},
                "hourly_slots": {},
            },
            "gfs_seamless": {
                "id": "gfs_seamless",
                "name": "美國 NOAA GFS",
                "fresh": True,
                "days": {d: {"low": 21.0, "high": 30.5, "rain_prob": 5, "precip_mm": 0.0, "cond": "晴時多雲"} for d in days},
                "hourly_slots": {},
            },
        }
        latest = hw.synthesize_report_data(self.now, sources, [], None, None, None, [], [])
        self.assertEqual(latest["today"]["cond"], "晴時多雲")

    def test_moenv_aqi_supports_list_and_dict_payloads(self):
        sample_rows = [
            {"sitename": "汐止", "county": "新北市", "aqi": "40", "pm2.5": "10", "status": "良好"},
            {"sitename": "員林", "county": "彰化縣", "aqi": "81", "pm2.5": "25.4", "status": "普通", "pollutant": "細懸浮微粒"},
            {"sitename": "彰化", "county": "彰化縣", "aqi": "68", "pm2.5": "19.2", "status": "普通", "pollutant": "細懸浮微粒", "publishtime": "2026/12/06 18:00:00"},
        ]
        res_list = hw.parse_moenv_aqi(sample_rows)
        self.assertIsNotNone(res_list)
        self.assertEqual(res_list["primary"]["sitename"], "彰化")
        self.assertEqual(res_list["primary"]["aqi"], 68.0)
        self.assertEqual(res_list["primary"]["pm2_5"], 19.2)

        res_dict = hw.parse_moenv_aqi({"records": sample_rows})
        self.assertIsNotNone(res_dict)
        self.assertEqual(res_dict["primary"]["sitename"], "彰化")


if __name__ == "__main__":
    unittest.main()
