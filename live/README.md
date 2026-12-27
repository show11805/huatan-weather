# 天氣來信 19.0

huatan-now 僅供 weather-letters 與 weather-letters-admin 的 FEED 服務綁定使用。請保留 workers_dev 和 preview_urls 為 false。原本的公開 /now 與 /health 均已停用。即時資料排程由 WeatherClock 持續執行，使用 live/usage.ps1 透過授權的 D1 查詢檢查。GitHub Pages 僅發佈 legacy 轉址與舊快取退役程式。每日快照由 weather-private.yml 在原排程成功後發送到私有站，透過 GitHub OIDC 驗證指定專案、工作流程、分支與內容。變更前端資產後須同步部署對應版本的私有 Worker。

## 4.0.1 歷史說明（舊公開網址與啟動步驟不再適用）

GitHub Pages 使用 out/report.html。每日工作流程從 template.html 重建日報。即時觀測獨立於預報與每日驗證，主站使用大村鄉臺中農改 72G600，備援為彰師大 A0G720。另列花壇 C0G910 整點觀測。O-A0003-001 與 O-A0001-001 分開查詢，按實際站號及時間存入 D1。每次只用同站資料比較，保留七日，前端最多顯示三小時。

在 live 目錄執行 node test.mjs（Node 24），用 wrangler deploy 更新獨立 Worker。首次部署須以 wrangler d1 execute huatan-observations-v4 --remote --file schema.sql 初始化資料表，並將 CWA_API_KEY 透過 wrangler secret put 設定為加密機密。勿上傳 .env 或授權檔。既有環境無須重設。

部署後查詢 https://huatan-now.show11805.workers.dev/now 一次啟動 WeatherClock。每五分鐘喚醒檢查，與訪客請求共用 115 秒查詢間隔。D1 poll 表 id 1 是最近嘗試時間，id 2 是背景喚醒完成時間，均為 Unix 毫秒。實際觀測時間以 readings.t 為準。若資料超過 20 分鐘，介面提示延遲。超過 40 分鐘時優先改用較新備援。無法連線時保留有效快照與時間標示。

4.0.1 使用 readings_time 索引，每個台灣日首次背景喚醒時清除超過七天資料。每次查詢先取各站最新一筆，再取主測站三小時內至多 19 筆。Worker 邊緣及 WeatherClock 各快取 30 秒，瀏覽器不保留 HTTP 快取。poll 表 id 3 是上次清理的台灣日編號。

GET /health 提供 clockOK 與 fresh，分別表示最近 11 分鐘有背景完成紀錄、主站觀測未滿 20 分鐘。請檢查 JSON 欄位。服務異常時保留既有觀測與時間。

用 PowerShell 執行 ./usage.ps1 -AccountId 帳戶識別碼，使用 CLOUDFLARE_API_TOKEN 或 XDG_CONFIG_HOME 指向的 Wrangler 登入設定。按需查詢帳戶 UTC 當日用量與健康狀態，達 80% 或健康異常時回傳錯誤。統計可能延遲。未設定外部通知，帳戶金鑰不放進 Worker。
