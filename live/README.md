# 花壇天氣 4.0

GitHub Pages 使用 out/report.html。每日工作流程從 template.html 重建日報。即時觀測獨立於預報與每日驗證，主站使用大村鄉臺中農改 72G600，備援為彰師大 A0G720。另列花壇 C0G910 整點觀測。O-A0003-001 與 O-A0001-001 分開查詢，按實際站號及時間存入 D1。每次只用同站資料比較，保留七日，前端最多顯示三小時。

在 live 目錄執行 node test.mjs（Node 24），用 wrangler deploy 更新獨立 Worker。首次部署須以 wrangler d1 execute huatan-observations-v4 --remote --file schema.sql 初始化資料表，並將 CWA_API_KEY 透過 wrangler secret put 設定為加密機密。勿上傳 .env 或授權檔。既有環境無須重設。

部署後查詢 https://huatan-now.show11805.workers.dev/now 一次啟動 WeatherClock。每五分鐘喚醒檢查，與訪客請求共用 115 秒查詢間隔。D1 poll 表 id 1 是最近嘗試時間，id 2 是背景喚醒完成時間，均為 Unix 毫秒。實際觀測時間以 readings.t 為準。若資料超過 20 分鐘，介面提示延遲。超過 40 分鐘時優先改用較新備援。無法連線時保留有效快照與時間標示。
