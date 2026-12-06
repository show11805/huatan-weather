# 花壇鄉天氣日報 — 路線 A 雲端執行手冊 (RUNBOOK v2.0)

本手冊適用於 **路線 A（GitHub Actions 預抓取＋Claude 雲端發布推播）**。
所有氣象多模式 API、空品查詢、離群值過濾與固定版型 HTML 編譯皆已由 GitHub 倉庫 `show11805/huatan-weather` 完成，**嚴禁再使用 `web_fetch` 抓取 AccuWeather 或一般天氣網站作為預報來源**（避免雲端代理快取過期與誤報問題）。

---

## 1. 固定資產與硬性規則

- **GitHub 資料倉庫**：`show11805/huatan-weather`
  - 核心快照：`data/latest.json`（schema_version `"2.0"`）
  - 預編譯網頁：`out/report.html`（深色手機優先介面、預設「大」字級 19px、動畫 SVG）
  - 預編譯摘要：`out/report.md`
  - 版型編譯腳本：`build.py` + `template.html`
- **固定公開頁面（請始終更新此頁，勿新建分頁）**：
  - 分享網址：`https://claude.ai/artifact/JPGzRGGXD5LypzUA55ZoKg`
  - 更新目標：`https://claude.ai/code/artifact/8cc79307-459f-4bbf-820f-5083b55e5b33`
  - **重要限制**：更新上述 code artifact 時，**絕對不要傳入 `shared_live` 參數**。
- **儲存限制**：**不要存進 Google Drive**。
- **語言規範**：推播通知（`PushNotification`）與報告文字全程使用**繁體中文（台灣用語）**。

---

## 2. 標準執行流程（每次排程僅需 4 步）

### Step 1：取得 GitHub 倉庫最新快照
從掛載或連接的倉庫 `show11805/huatan-weather` 讀取最新提交的：
- `data/latest.json`
- `out/report.html`
- `out/report.md`

### Step 2：執行鮮度與 Quality Gate 檢查（防呆必檢）
檢查 `data/latest.json` 中的欄位：
1. **日期鮮度檢查**：比對 `report_date` / `generated_iso` 與目前 **台北時間（Asia/Taipei）今日日期**：
   - 若日期不是今日（表示 GitHub Actions 尚未完成今日 06:55 / 08:30 排程或失敗）：
     - 先檢查是否可觸發或等待新 commit；若仍非今日快照，**禁止覆蓋既有固定頁面**。
     - 立即發送 `PushNotification` 告知使用者：「今日 GitHub 氣象管線快照尚未更新（最新僅至 `<report_date>`），已保留昨日安全版本不覆蓋頁面，請檢查 GitHub Actions 執行狀態。」並結束任務。
2. **Quality Gate 凍結檢查**：檢查 `quality_gate.freeze_overwrite`：
   - 若 `quality_gate.freeze_overwrite == true`（代表新鮮有效來源 `< 2` 個）：
     - **嚴禁更新或覆蓋** `8cc79307-459f-4bbf-820f-5083b55e5b33`。
     - 僅發送 `PushNotification` 說明觸發凍結保護與 `quality_gate.reasons` 原因，維持固定網址既有內容安全不動。

### Step 3：版型輸出確認（免重寫 HTML）
- **標準模式（預設推薦）**：直接使用倉庫中已通過測試並預編譯的 `out/report.html`。
- **選配 AI 口吻微調**：若需要為今日總結撰寫更貼近彰化花壇在地作息的導讀，僅可於記憶體內微調 `data/latest.json` 的 `overview_html` 與 `advisories.capsules` 文字敘述（**嚴禁修改氣溫、降雨機率、AQI、觀測值與來源統計等任何數字**），接著使用倉庫內的腳本重新編譯：
  ```bash
  python3 -I build.py template.html /tmp/latest_tuned.json /tmp/report.html /tmp/report.md --respect-gate
  ```
  確保完整保留深色背景、字體大小切換鈕（預設「大」）與動畫 SVG 圖示。

### Step 4：更新固定網頁與發送手機推播
1. 將最終確認的 HTML 內容寫入既有 code artifact：`8cc79307-459f-4bbf-820f-5083b55e5b33`（維持固定網址 `https://claude.ai/artifact/JPGzRGGXD5LypzUA55ZoKg`，**不傳 `shared_live`**）。
2. 呼叫 `PushNotification` 發送精簡繁體中文通知，格式如下：
   - 若 `alerts` 非空或 `air_quality.aqi >= 101` 或 `quality_gate.outlier_warnings` 非空，於標題第一句加上警示標籤（如 `【氣象／空品提醒】`）。
   - 內文包含：
     1. 日期與綜合天氣（例如：`12/06 花壇鄉：20～31°C｜多雲｜降雨 33–58%`）
     2. 空氣品質：`AQI <aqi>（PM2.5 <pm2_5>）`
     3. 重點生活建議（直接摘錄 `advisories.capsules` 關鍵一至兩句，如溫差／雨具／空品提醒）
     4. 昨日實測校驗（若有 `verification.yesterday_vs_obs` 則順帶一提）
     5. 固定連結：`https://claude.ai/artifact/JPGzRGGXD5LypzUA55ZoKg`
