# 花壇鄉天氣日報 — 路線 A 雲端執行手冊 (RUNBOOK v2.0)

本手冊適用於 **路線 A（GitHub Actions 預抓取 ＋ Claude 雲端發布推播）**。一律雲端執行，不使用使用者電腦（不使用 remote-devices、內建瀏覽器或 Chrome 擴充）。
所有氣象多模式 API、空品查詢、離群值過濾與固定版型 HTML 編譯皆已由 GitHub 倉庫 `show11805/huatan-weather` 完成，**嚴禁再使用 `web_fetch` 抓取 AccuWeather、WU、The Weather Channel 或一般天氣網站作為預報來源**（避免雲端代理快取過期與誤報問題）。

---

## 1. 固定資訊與硬性規則

- **GitHub 資料倉庫（透過 `github` 連接器即時讀取 `main` 分支最新檔案）**：`show11805/huatan-weather`
  - 核心快照：`data/latest.json`（schema_version `"2.0"`）
  - 預編譯網頁：`out/report.html`（深色手機優先介面、預設「大」字級 19px、動畫 SVG）
  - 預編譯摘要：`out/report.md`
  - 版型編譯腳本：`template.html`、`build.py`
- **固定網址（只更新，不另開）**：`https://claude.ai/artifact/JPGzRGGXD5LypzUA55ZoKg`
  - 若底層需指定既有 code artifact，其識別為 `8cc79307-459f-4bbf-820f-5083b55e5b33`。
  - **重要限制**：更新固定網頁時，**絕對不要傳入 `shared_live` 參數**。
- **歷史保存**：**不存 Google Drive**，不上傳、不比對、不移動任何 Google Drive 檔案（使用者 2026-11-19 指示，之後都不存）。
- **時區與語言**：一律以 `Asia/Taipei` 判斷日期與時間；對使用者的通知與報告文字一律使用**繁體中文（台灣用語）**。

---

## 2. 執行條件

1. 以 `Asia/Taipei` 取得今天日期與星期。
2. 平日 `07:10` 排程：只在週一到週五啟動，不論台股是否開市都照常產出；若啟動當天為週六或週日，直接結束，不產出、不通知。
3. 週末 `08:45` 排程：只在週六、週日啟動，照常產出；若啟動當天為週一到週五，直接結束，不產出、不通知。
4. 使用者明確要求「立即重新產生」的手動觸發除外，照常產出。

---

## 3. 標準執行步驟（每次排程僅需 4 步）

### Step 1：使用 `github` 連接器讀取最新快照
透過 `github` 連接器讀取倉庫 `show11805/huatan-weather`（`main` 分支）的最新檔案：
- `data/latest.json`
- `out/report.html`
- `out/report.md`

### Step 2：執行日期鮮度與 Quality Gate 檢查（防呆必檢）
檢查 `data/latest.json` 中的欄位：
1. **日期鮮度檢查**：比對 `report_date` / `generated_iso` 與目前 `Asia/Taipei` 今日日期：
   - 若日期不是今日（表示 GitHub Actions 尚未完成今日 `06:55` / `08:30` 排程或失敗）：
     - **禁止覆蓋既有固定網址**。
     - 立即用 `PushNotification`（`status` 用 `"proactive"`）全繁體中文通知使用者：「今日花壇鄉氣象自動化快照尚未更新，系統已保留昨日穩定網頁不做覆蓋，請前往倉庫檢視排程狀態。」＋固定網址，並結束任務。
2. **Quality Gate 凍結檢查**：檢查 `quality_gate.freeze_overwrite`：
   - 若 `quality_gate.freeze_overwrite == true`（代表新鮮有效來源少於 2 個）：
     - **嚴禁更新或覆蓋**固定網址 `https://claude.ai/artifact/JPGzRGGXD5LypzUA55ZoKg`。
     - 僅發送 `PushNotification`（`status` 用 `"proactive"`）說明因有效氣象來源不足觸發凍結保護，保留既有安全版本，並附上固定網址。

### Step 3：版型確認（不可擅改樣式）
- **標準模式（預設推薦）**：直接使用倉庫 `show11805/huatan-weather` 中已通過測試並預編譯的 `out/report.html`。
- **選配導讀微調**：若要以更自然的台灣在地口吻潤飾 `overview_html` 或生活建議，**嚴禁修改氣溫、降雨機率、空氣品質指標、觀測值與來源統計等任何數字**，修改後必須使用專案或倉庫內的 `template.html` 與 `build.py` 重新執行編譯：
  `python3 -I build.py template.html data_tuned.json report.html report.md --respect-gate`
  確保完整保留深色底淺色字、預設「大」字級與動畫 SVG 圖示。

### Step 4：更新固定網址與發送繁體中文推播
1. 先用 `Artifact read` 讀取固定網址 `https://claude.ai/artifact/JPGzRGGXD5LypzUA55ZoKg`，再以 `Artifact publish`（帶 `url` 更新到同一網址，**不要傳 `shared_live`**）將最終 `report.html` 更新發布。
2. 每次更新完成（不論成功或失敗）都必須用 `PushNotification` 工具（`status` 用 `"proactive"`）通知使用者：
   - **通知內容全部使用繁體中文、不要出現任何英文字（網址除外）**：例如「空氣品質指標」不要寫成英文縮寫。
   - **排列順序**：
     - 第一句放今天最重要的天氣與警示重點（若有警特報或空氣品質橘紅警示務必置頂提示）
     - 接著列今日溫度區間與降雨機率、明日天氣重點、固定網址 `https://claude.ai/artifact/JPGzRGGXD5LypzUA55ZoKg`
     - 失敗或凍結保護時說明原因，沒有實際驗證成功不可說「已完成」。
