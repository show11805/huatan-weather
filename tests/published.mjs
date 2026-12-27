import assert from 'node:assert/strict'
import fs from 'node:fs'
const root=process.argv[2],site='https://show11805.github.io/huatan-weather/',api='https://huatan-now.show11805.workers.dev/'
const local=fs.readFileSync(root+'/index.html','utf8')
const entry=local.match(/main-[a-f0-9]+\.js/)[0]
const day=s=>s.match(/data-day="([0-9-]+)"/)?.[1]
const taipei=t=>new Date(t+28800000).toISOString().slice(0,10)
async function get(url){
 const r=await fetch(url,{signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error('HTTP '+r.status)
 return r
}
for(let i=0;i<5;i++){
 try{
   const page=await (await get(site+'?check='+entry)).text()
   assert(page.includes(entry)&&day(page)>=day(local))
   if(day(page)!==taipei(Date.now()))console.log('::warning::Taipei snapshot date is '+day(page))
   break
 }catch(e){if(i===4)throw e;await new Promise(r=>setTimeout(r,7000))}
}
const files=fs.readdirSync(root).filter(n=>/^(main-|island-|postcards-|letters-|towns-|widget-map)/.test(n))
for(const name of files){
 const r=await get(site+name)
 assert(Buffer.from(await r.arrayBuffer()).equals(fs.readFileSync(root+'/'+name)),name)
}
console.log('Published',entry,day(local),files.length,'assets')
try{
 const [h,d,w]=await Promise.all(['health','now','tw/week/10007010'].map(async route=>(await get(api+route)).json()))
 const now=Date.now(),f=d.feeds||{},hr=3600000,start=now-now%hr
 const checks={
   clock:h.clockOK,primary:h.fresh,temperature:Number.isFinite(d.current?.temp)&&now-d.current.t<1200000,
   warnings:Array.isArray(f.alerts?.value)&&!f.alerts.error&&now-f.alerts.at<1200000,
   air:Number.isFinite(f.air?.value?.aqi)&&now-f.air.value.t<2*hr,
   forecast:[1,2,3,4,5,6].every(i=>f.forecast?.value?.hours?.some(x=>x.t===start+i*hr&&Number.isFinite(x.temp))),
   week:new Set(w.data?.find(x=>x.ElementName==='最高溫度')?.Time?.filter(x=>Date.parse(x.EndTime)>now).map(x=>taipei(Date.parse(x.StartTime)))).size>=7
 }
 console.log('Worker',h.version,'schema',h.schema,'feeds',checks)
 for(const [name,ok] of Object.entries(checks))if(!ok)console.log('::warning::Check '+name+' freshness or completeness')
}catch(e){console.log('::warning::Weather health check unavailable',e.message)}
