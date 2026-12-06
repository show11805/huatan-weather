# 花壇鄉天氣日報 — 路線 A 雲端自動化部署指南

本專案採用 **純 Python 標準函式庫（Zero-Dependency Python stdlib）** 設計，將原本由 Claude `web_fetch` 執行的網頁爬蟲完全轉移至 **GitHub Actions 直連官方與全球氣象 JSON API**，消除代理快取過期毒化與單一來源誤報風險，同時維持既有的手機深色固定網頁與 Claude 推播體驗。

- 適用 GitHub 帳號：`show11805`（推薦新建私有倉庫 `show11805/huatan-weather`）
- 固定輸出頁面：`https://claude.ai/artifact/JPGzRGGXD5LypzUA55ZoKg`
- 若需在本機進一步調整本專案程式碼，建議在 Antigravity 將 `C:\Users\Ray\.gemini\antigravity\scratch\huatan-weather-pipeline` 設為 **active workspace**。

---

## 一、專案檔案結構

上傳至 GitHub 倉庫（例如 `show11805/huatan-weather`）時，請保持以下目錄結構：

```text
huatan-weather/
├── .github/
│   └── workflows/
│       └── huatan_weather.yml      # GitHub Actions 自動排程（每日 06:55 / 08:30 台北時間）
├── tests/
│   └── test_huatan_weather.py      # 7 項離線單元測試（含 Quality Gate 與詞彙防呆測試）
├── data/
│   ├── latest.json                 # 最新結構化氣象／空品／校驗快照（管線自動更新）
│   └── history.jsonl               # 每日預報與實測誤差歷史紀錄（管線自動追加）
├── out/
│   ├── report.html                 # 預編譯完成之深色手機優先日報網頁
│   └── report.md                   # 預編譯完成之純文字／Markdown 摘要
├── huatan_weather.py               # 多模式抓取、異常離群值過濾、Quality Gate 與微氣候引擎
├── build.py                        # 固定版型編譯器（支援 --respect-gate 凍結保護）
├── template.html                   # 深色固定版型樣板（預設「大」字級 19px＋動畫 SVG）
└── CLOUD_SETUP.md                  # 本說明文件
```

> **提示**：`claude_patches/` 資料夾是給您複製貼給 Claude 進行雲端排程升級用的補丁包，可留在本機或一併上傳備份，不會影響 GitHub Actions 執行。

---

## 二、零本機 Git 部署步驟（二選一）

您的電腦無須安裝 `git` 或執行終端機指令，可直接使用以下任一種雲端方式完成部署：

### 方式 A：先在 GitHub 網頁建空倉庫，再讓 Claude 一鍵協助整合（推薦）

1. 登入 GitHub（帳號 `show11805`），點擊右上角 `+` → **New repository**：
   - Repository name：`huatan-weather`
   - 權限：**Private**（私有）
   - 點擊 **Create repository**。
2. 先用「方法 B」的網頁上傳把專案檔傳進該倉庫（或在支援檔案上傳的 Claude 對話中直接將整個 `huatan-weather-pipeline` 資料夾提供給 Claude）。
3. 打開 Claude 對話，貼上 `claude_patches/04_Claude雲端一鍵整合指令.txt` 的內容，讓 Claude 一次完成：
   - 確認並掛載 GitHub 倉庫 `show11805/huatan-weather`
   - 更新 Claude Project 內的 `huatan-weather/RUNBOOK.md`、`template.html`、`build.py`
   - 更新「平日 07:10」與「週末 08:45」兩條排程提示詞與時區設定

### 方式 B：純 GitHub 網頁手動上傳（最穩妥、免工具）

1. 在 GitHub 建立私有倉庫 `show11805/huatan-weather`（同上，不要勾選 Add README）。
2. 在空倉庫頁面點擊藍字 **uploading an existing file**。
3. 將 `huatan-weather-pipeline` 資料夾內的檔案拖曳上傳（建議分批或確認包含以下路徑，勿漏掉隱藏資料夾 `.github`）：
   - 根目錄：`huatan_weather.py`、`build.py`、`template.html`、`CLOUD_SETUP.md`
   - 資料夾：`tests/`、`data/`、`out/`
   - 若 Windows 檔案總管看不到 `.github` 資料夾，請在檔案總管「檢視 → 顯示 → 隱藏的項目」開啟後再拖曳；或直接點擊倉庫上方 **Add file → Create new file**，在檔名欄輸入 `.github/workflows/huatan_weather.yml` 後貼上該檔全文。
4. 捲動到底部點擊 **Commit changes**。

---

## 三、設定 GitHub Actions 寫入權限（必做）

管線每天抓取新資料後，需要把 `data/latest.json`、`data/history.jsonl`、`out/report.html`、`out/report.md` 自動 commit 回倉庫，因此必須開啟寫入權限：

1. 進入倉庫的 **Settings → Actions → General**。
2. 捲動到最下方的 **Workflow permissions**。
3. 勾選 **Read and write permissions**。
4. 點擊 **Save**。

---

## 四、設定選填 API 金鑰與即時推播（Secrets）

即使 **不設定任何 Secret**，管線仍可透過 Open-Meteo（ECMWF、NOAA GFS、JMA 三大模式）、Open-Meteo 衛星大氣空品模式與挪威氣象局（MET Norway）穩定運行並通過 Quality Gate。

若希望納入**中央氣象署官方花壇鄉預報／測站實測校驗／警特報**與**環境部官方彰化測站 AQI**，建議設定以下免費 Secrets：

前往倉庫 **Settings → Secrets and variables → Actions → New repository secret**：

| Secret 名稱 | 是否必填 | 申請／取得方式 | 啟用後獲得的強化功能 |
|---|---|---|---|
| `CWA_API_KEY` | 選填（強烈推薦） | 至 [中央氣象署氣象資料開放平臺](https://opendata.cwa.gov.tw/) 免費註冊登入 → 點擊「取得授權碼」 | 1. 花壇鄉官方鄉鎮預報（`F-D0047-019` / `F-D0047-017`）<br>2. 鄰近自動測站實測溫度（如彰化測站 `C0G910`）與昨日預報 MAE 自動對帳<br>3. 台灣天氣警特報即時橫幅（`W-C0033-001`） |
| `MOENV_API_KEY` | 選填（推薦） | 至 [環境部環境資料開放平臺](https://data.moenv.gov.tw/) 註冊並申請「OpenAPI 會員 API Key」 | 抓取彰化／線西／二林等官方空品測站即時 AQI 與 PM2.5（`aqx_p_432`），缺測時自動降級衛星模式 |
| `NTFY_TOPIC` | 選填 | 於手機安裝 **ntfy** App，自訂一個不易被猜到的頻道名稱（例如 `huatan-wx-你的隨機碼`）並訂閱 | 當出現中央氣象署警特報、空品橘紅警示（`AQI >= 101`）或資料凍結保護時，GitHub Actions 直接發送高優先手機推播 |

---

## 五、首次測試與每日執行時序

### 1. 手動驗收第一跑
1. 前往 GitHub 倉庫的 **Actions** 分頁。
2. 左側點選 **Huatan Weather Daily Snapshot**。
3. 點擊右側 **Run workflow** 按鈕並執行。
4. 等待約 20～40 秒出現綠色勾勾後，點回 **Code** 分頁確認 `data/latest.json`、`out/report.html` 與 `out/report.md` 已更新為最新台北時間。

### 2. 雲端雙段式時序（全自動免開電腦）

| 時段 | GitHub Actions（資料與網頁預編譯） | Claude 雲端排程（發布網頁與繁中推播） |
|---|---|---|
| **平日（週一～週五）** | UTC `55 22 * * 0-4`<br>（台北時間 **06:55** 自動執行） | `CRON_TZ=Asia/Taipei 10 7 * * 1-5`<br>（台北時間 **07:10** 讀取倉庫並推播） |
| **週末（週六～週日）** | UTC `30 0 * * 0,6`<br>（台北時間 **08:30** 自動執行） | `CRON_TZ=Asia/Taipei 45 8 * * 0,6`<br>（台北時間 **08:45** 讀取倉庫並推播） |

---

## 六、本機開發與異常凍結保護說明

- **Quality Gate 凍結保護（exit code `3`）**：
  當當次抓取的有效新鮮來源少於 `2` 個時，管線會自動設定 `quality_gate.freeze_overwrite = true`。執行 `build.py --respect-gate` 會輸出凍結保護訊息並回傳 exit code `3`，刻意保留既有的 `out/report.html` 與 `out/report.md` 不做覆蓋；GitHub Actions 會將 exit code `3` 視為受控的防呆警告（不會讓整個工作流紅字失敗），Claude 排程端也會依新版 `RUNBOOK.md` 停止覆蓋固定網址，只發送資料異常提醒。
- **本機驗證指令**（於本專案根目錄執行）：
  ```powershell
  python -m unittest discover -s tests -v
  python huatan_weather.py --out data/latest.json --history data/history.jsonl
  python -I build.py template.html data/latest.json out/report.html out/report.md --respect-gate
  ```
