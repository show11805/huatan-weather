from pathlib import Path
def widget21(page):
    root=Path(__file__).parent
    core=(root/'judge21.mjs').read_text('utf8').replace('export function','function')
    a=page.index('return `// 天氣來信 · Scriptable')
    b=page.index('await startLetters192()',a)
    s=page[a:b]
    def rep(x,y):
        nonlocal s
        assert x in s,x
        s=s.replace(x,y)
    rep('Scriptable 20.0 小型','Scriptable 21.0 小型')
    rep('核心 20.0 · 內容 ','核心 21.0 · 樣式 ')
    rep('let entry,old=false',core+'\nlet entry,old=false')
    rep('value={temp:x.temp,sky:',"value={station:x.station,held:!!data.quality21?.held,km:x.near28?.km,temp:x.temp,sky:")
    rep('value={temp,sky,label:x.StationName',"value={held:!!o.quality21?.held,km:x.near28?.km,temp,sky:x.WeatherElement?.Weather||sky,label:x.StationName")
    rep("const pt=series.find(a=>a.t<=now&&a.t>now-hour)", "const pt=series.find(a=>a.t<=now&&a.t>now-hour&&a.temp<=55)")
    rep('const data=await fetchFeed(\'now\'),x=data&&data.current',"""const data=await fetchFeed('now'),x=data&&data.current
   const hours=data?.feeds?.forecast?.value?.hours
   const fallback=Array.isArray(hours)&&hours.find(v=>v.t<=now&&now-v.t<hour&&Number.isFinite(v.temp)&&v.temp>=-45&&v.temp<=55)""")
    rep('series:data.feeds?.forecast?.value?.hours||[]}',"""series:Array.isArray(hours)?hours:[]}
   else if(fallback)value={t:fallback.t,temp:fallback.temp,sky:'',label:'整點預報',series:hours}""")
    s=s[:s.index(' if(value&&Number.isFinite(entry?.temp)')]+(root/'widget21.js').read_text('utf8')+'\n'+s[s.index('function draw20(profile)'):]
    rep("old?profile.retry:profile.refresh","old?Math.min(60,profile.retry*Math.max(1,entry?.failures||1)):entry?.held||entry?.grade==='C'?15:entry?.fast?10:h<6?30:profile.refresh")
    rep("const fresh20=!old&&","const fresh20=!old&&!entry?.held&&entry?.label!=='整點預報'&&")
    rep("old||now-entry.t>20*60000?'舊資料 · ':''","old?'舊資料 · ':entry.held?'待核對 · ':entry.label!=='整點預報'&&now-entry.t>=20*60000?'先前觀測 · ':''")
    rep("entry.label==='整點預報'?' ':' 實測 '","entry.label==='整點預報'||old||entry.held||now-entry.t>=20*60000?' ':' 實測 '")
    rep("entry.temp+'°  '","Number(entry.temp.toFixed(1))+'°  '")
    page=page[:a]+s+page[b:]
    return page.replace('安裝或更新小工具 20.0','安裝或更新小工具 21.0').replace('19.x 請覆蓋原腳本升級一次，20.0 已支援內容自動更新。','更新至 21.0 時，請保留原腳本名稱，覆蓋後執行一次。').replace('舊版升級一次就好。','請在 30 分鐘內完成。')
