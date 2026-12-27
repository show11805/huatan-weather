"""Post-template guards. Fail the build if an upstream hook disappears."""
def tune23(page):
    def edit(a,b):
        nonlocal page
        assert a in page,a
        page=page.replace(a,b)
    edit('Scriptable 19.2 小型','Scriptable 19.3 小型')
    edit(' function observe(r){',""" function observe(r){
  if(r.ok)window.lettersEconomy23=r.headers.get('X-Letters-Economy')==='1'""")
    edit("if(document.hidden||warming175||light18()", "if(window.lettersEconomy23||document.hidden||warming175||light18()")
    edit("if(liveSnapshot&&JSON.stringify(data)===JSON.stringify(liveSnapshot))return true;", """if(liveSnapshot&&JSON.stringify(data)===JSON.stringify(liveSnapshot))return true;
    const prior23=liveSnapshot?.current
    if(prior23&&prior23.station===x.station&&x.t-prior23.t<900000&&Math.abs(x.temp-prior23.temp)>12){
      const priorHour23=data.feeds?.forecast?.value?.hours?.find(row=>Math.abs(row.t-x.t)<3600000)
      if(!Number.isFinite(priorHour23?.temp)||Math.abs(priorHour23.temp-x.temp)>8)return false
    }""")
    edit('安裝或更新小工具 19.2','安裝或更新小工具 19.3')
    edit("   let rows\n   try{rows=await boundaries()", """   if(cooling('gpsWait',30000)){reason18='定位稍後重試';return null}
   let rows
   try{rows=await boundaries()""")
    edit("if(follow&&!found)pauseUntil('failed',0)", """if(follow&&!found){pauseUntil('failed',0);if(!manual)pauseUntil('gpsWait',30000)}
if(found&&limits.gpsWait)pauseUntil('gpsWait',0)""")
    edit("if(value){entry={...value,saved:now}", """if(value&&Number.isFinite(entry?.temp)&&entry.t<=now&&entry.label!=='整點預報'&&
    (value.label!=='整點預報'?entry.t>value.t:now-entry.t<75*60000))value=null
 if(value){entry={...value,saved:now}""")
    edit("if(x&&Number.isFinite(x.temp)&&x.t<=now","if(x&&x.temp>=-45&&x.temp<=55&&Number.isFinite(x.temp)&&x.t<=now")
    edit("temp>-45&&temp<65&&t<=now","temp>-45&&temp<=55&&(!x.StationId||!entry?.station||entry.station===x.StationId||now-entry.t>=75*60000)&&t<=now")
    edit("label:x.StationName+'站',t,series","label:x.StationName+'站',station:x.StationId,t,series")
    edit("now-entry.t>75*60000","now-entry.t>20*60000")
    edit("const limit=light18()?1:innerWidth<=850?3:5","const limit=light18()?1:innerWidth<=850?2:4")
    edit("if(art95.size>limit){","while(art95.size>limit){")
    edit("if(art95.has(spec.key)){","if(small||art95.has(spec.key)){")
    edit("const held20=recent95()", "if(small&&art95.size>=2)return\n       const held20=recent95()")
    edit("const life95={air:15", """let lastSweep23=0
 function sweep23(){
   const t=Date.now()
   if(t-lastSweep23<300000)return
   lastSweep23=t
   for(const [path,v] of retry18)if(v.until+1800000<t)retry18.delete(path)
   for(const [path,v] of memory)if(!Number.isFinite(v?.at)||v.at<t-6*3600000||v.at>t+60000)memory.delete(path)
   for(const [k,v] of previous135)if(v.stamp!==stamp135())previous135.delete(k)
 }
 const life95={air:15""")
    edit("const renew=()=>{if(!ask10","const renew=()=>{if(!document.hidden)sweep23();if(!ask10")
    edit("addEventListener('pageshow',e=>{if(e.persisted){refresh12();renew()}});","""let wake23
 function resumed23(){
   clearTimeout(wake23)
   if(!document.hidden)wake23=setTimeout(()=>{if(!document.hidden)renew()},16)
 }
 addEventListener('pageshow',e=>{if(e.persisted){refresh12();resumed23()}});""")
    edit("document.addEventListener('visibilitychange',renew)","document.addEventListener('visibilitychange',resumed23)")
    edit("addEventListener('pageshow',()=>{if(!document.hidden)update()});\n  document.addEventListener('visibilitychange',()=>{if(!document.hidden)update(disconnected&&navigator.onLine)});","""let homeWake23
  function wakeHome23(){
    clearTimeout(homeWake23)
    if(!document.hidden)homeWake23=setTimeout(()=>update(disconnected&&navigator.onLine),16)
  }
  addEventListener('pageshow',wakeHome23)
  document.addEventListener('visibilitychange',wakeHome23)""")
    edit("if(v&&Date.now()-v.at<ttl&&!force)","if(fresh95(kind,v)&&!force)")
    edit("if(!v.data?.WeatherElement||!Number.isFinite(Date.parse(v.data.ObsTime?.DateTime)))return null","""const t=Date.parse(v.data?.ObsTime?.DateTime),temp=v.data?.WeatherElement?.AirTemperature
       if(!Number.isFinite(t)||t>Date.now()+60000||!String(temp??'').trim()||!(+temp>=-45&&+temp<=55))return null
       if(v.data.StationId&&places[k][5]&&v.data.StationId!==places[k][5])return null
       const prior=memory.get(path)?.data,prev=Date.parse(prior?.ObsTime?.DateTime)
       if(t<prev)return null
       if(t-prev<900000&&Math.abs(+temp-Number(prior?.WeatherElement?.AirTemperature))>12){
         const predicted=val(memory.get('short/'+k),'溫度').find(x=>Math.abs(Date.parse(x.DataTime)-t)<3600000)
         const ref=Number(predicted?.ElementValue?.[0]?.Temperature)
         if(!Number.isFinite(ref)||Math.abs(+temp-ref)>8)return null
       }""")
    edit("if(saved20&&saved20.at>v.at&&fresh95(kind,saved20))return saved20","""if(saved20&&saved20.at>v.at)return fresh95(kind,saved20)?saved20:null
        if(kind==='air'&&(!v.data.length||saved20?.time>v.time||v.time>Date.now()+60000))return null
        if(kind==='warnings'&&!v.data.length)return null
        if(kind==='short'||kind==='week'){
          const types=kind==='short'?['溫度']:['最高溫度','最低溫度']
          if(types.some(key=>!v.data.find(e=>e.ElementName===key)?.Time.some(x=>Date.parse(x.EndTime||x.DataTime)>Date.now()&&x.ElementValue?.[0])))return null
        }""")
    edit("h=>h?.info?.phenomena&&Number.isFinite(Date.parse(h.validTime?.endTime))","h=>h?.info?.phenomena&&Number.isFinite(Date.parse(h.validTime?.endTime))&&(!h.validTime.startTime||Date.parse(h.validTime.startTime)<Date.parse(h.validTime.endTime))")
    edit("kind==='week'?95:35","kind==='week'?145:55")
    edit("if(!current())return\n     }\n     received(kind,await feed", """if(!current())return
       if(moving175()&&!arriving)await quiet175()
       if(!current())return
     }
     received(kind,await feed""")
    return page
