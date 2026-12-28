import {judge21} from './judge21.mjs'
// One anonymous observation per town in the local Cloudflare cache. Never cache a response with credentials.
export async function filter21(path,response,cache,origin,now=Date.now()){
 const home=path==='/now',town=home?'10007080':path.slice(-8)
 if(!response.ok||!home&&!/^\/tw\/obs\/\d{8}$/.test(path))return response
 const data=await response.clone().json()
 const raw=home?data?.current:data?.data
 if(!raw)return response
 const station=home?raw.station:raw.StationId
 const t=home?raw.t:Date.parse(raw.ObsTime?.DateTime)
 const temp=home?raw.temp:raw.WeatherElement?.AirTemperature
 if(!station||raw.near28&&raw.near28.town!==town||!String(temp??'').trim())return new Response(null,{status:503})
 const x={station,t,temp:Number(temp),km:raw.near28?.km}
 const key=origin+'/internal-observation-v21/'+(home?'home':town)
 const cached=await cache.match(key).catch(()=>null)
 const state=cached?await cached.json().catch(()=>null):null
 const old=state?.good,trial=state?.trial
 const rows=data.feeds?.forecast
 const ref=rows&&!rows.error&&Math.abs(now-rows.at)<5400000?rows.value?.hours?.find(r=>Math.abs(r.t-t)<3600000)?.temp:null
 const hist=home&&Array.isArray(data.history)?data.history.filter(r=>r[0]<t&&t-r[0]<=900000&&Number.isFinite(r[1])).sort((a,b)=>b[0]-a[0])[0]:null
 const base=hist&&(!old||old.station===station&&hist[0]>old.t&&trial?.t!==hist[0])?{station,t:hist[0],temp:hist[1]}:old
 const grade=judge21(x,base,trial,now,ref)
 const hold=grade==='D'||grade==='E'
 const save=async record=>{try{await cache.put(key,Response.json(record,{headers:{'Cache-Control':'public, max-age=4500'}}))}catch{}}
 if(hold){
   if(grade==='D'&&(!trial||trial.t<x.t)&&(!old||old.t<=x.t))await save({good:old,trial:x})
   if(!old||now-old.t>=4500000||old.t>now){
     if(!hist||grade!=='D')return new Response(null,{status:503})
     data.current={station,name:raw.name,near28:raw.near28,t:hist[0],temp:hist[1]}
     data.history=[hist]
     delete data.yesterday
   }else if(home){data.current=old.raw;data.history=[[old.t,old.temp]];delete data.yesterday}
   else {data.data=old.raw;data.at=old.at}
 }else if(!old||old.station!==station||old.t!==t||old.temp!==x.temp||trial){
   await save({good:{...x,raw,at:data.at,previous:old?.station===station?old.previous:old?.station}})
 }
 data.quality21={grade,held:hold,checked:!!base}
 return Response.json(data)
}
