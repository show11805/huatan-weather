from pathlib import Path
def upgrade29(s):
    def rep(a,b):
        nonlocal s
        assert a in s,a
        s=s.replace(a,b)
    rep(' const toggle21=',Path(__file__).with_name('judge21.mjs').read_text('utf8').replace('export function','function')+'\n'+Path(__file__).with_name('trust29.js').read_text('utf8')+'\n const toggle21=')
    rep('return {salutation274,tips21,','return {confirm29,complete29,salutation274,tips21,')
    rep('if(t<prev)return null',"""if(t<prev)return null
       const prediction29=val(memory.get('short/'+k),'溫度').find(x=>Math.abs(Date.parse(x.DataTime)-t)<3600000)
       if(!confirm29(k,{station:v.data.StationId,t,temp:+temp,held:v.quality21?.held,area:places[k][0]+'',coords:places[k].slice(2,4)},valid(prediction29?.ElementValue?.[0]?.Temperature),k===active?latest.alerts?.data?.find(x=>x.locationName===cities[places[k][0]])?.hazardConditions?.hazards?.map(a=>({start:Date.parse(a.validTime?.startTime),end:Date.parse(a.validTime?.endTime),label:a.info?.phenomena})):[]))return null""")
    start=s.index("       if(t-prev<900000&&Math.abs(+temp-Number(prior?.WeatherElement?.AirTemperature))>12){")
    s=s[:start]+s[s.index('     }else{',start):]
    rep("if(kind==='short'&&old&&old!==v", "if(kind==='short'&&old&&complete29(v,old,Date.now(),false)===old)return old\n        if(kind==='short'&&old&&old!==v")
    rep("function accept(data,restore=false){\n    const x=data?.current;", "function accept(data,restore=false){\n    let x=data?.current;")
    rep("const prior23=liveSnapshot?.current", """const forecast29=WL.complete29(data.feeds?.forecast,liveSnapshot?.feeds?.forecast,Date.now(),true)
    if(forecast29&&forecast29!==data.feeds?.forecast)data={...data,feeds:{...data.feeds,forecast:forecast29}}
    const ref29=forecast29?.value?.hours?.find(row=>Math.abs(row.t-x.t)<3600000)?.temp
    if(!WL.confirm29('10007080',{station:x.station,t:x.t,temp:x.temp,held:data.quality21?.held,area:'4',coords:[24.031,120.530]},ref29,data.feeds?.alerts?.value||[])){
      if(!liveSnapshot?.current)return false
      x=liveSnapshot.current
      data={...data,current:x,history:liveSnapshot.history}
    }
    const prior23=liveSnapshot?.current""")
    start=s.index('    const prior23=liveSnapshot?.current')
    s=s[:start]+s[s.index('    const old22=liveSnapshot?.current',start):]
    rep("const urgent=kind==='warnings'&&value!==latest.alerts", """const urgent=kind==='warnings'&&value!==latest.alerts
     if(!urgent&&!arriving&&latest.e&&latest.s&&(!received135.has('short')||!received135.has('obs')))return""")
    rep("clearTimeout(trim26);document.dispatchEvent(new Event('wake24'))","""clearTimeout(trim26);document.dispatchEvent(new Event('wake24'))
     if(!sameMinute&&isAway()&&latest.base)tips21()""")
    rep('</label><div id="releases201"',"""</label><details id="why29"><summary>小叮嚀判斷依據</summary><div id="reason29">等待天氣資料</div></details><div id="releases201" """.rstrip())
    rep('</head>','<style>#body6 #sizes #why29{grid-column:1/-1;width:100%;min-width:0;box-sizing:border-box;text-align:left;font-size:14px;line-height:1.8;margin:8px 0;letter-spacing:.04em}#body6 #sizes #why29 summary{cursor:pointer;display:block;width:auto;height:auto;color:inherit;font:inherit;padding:10px 0}#why29 summary:after{content:" ＋";float:right}#why29[open] summary:after{content:" －"}#reason29{white-space:pre-line;overflow-wrap:anywhere;background:var(--selected135);border-radius:12px;padding:12px}</style></head>')
    rep("const site=real?((near?.cross?", "const site=real?((o.quality21?.held?'待核對 · ':'')+(near?.cross?")
    rep("const prefix=x?.near28?", "const prefix=liveSnapshot?.quality21?.held?'待核對 · '+(x?.name||'測站'):x?.near28?")
    return s
