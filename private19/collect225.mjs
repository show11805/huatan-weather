import {inspect27} from './quality27.mjs'
import {forecastRain,codisRain} from './rain225.mjs'
import fs from 'node:fs'
import cat from './catalog225.json' with {type:'json'}
export const {places,cities,fixed}=cat
export const day=t=>new Date(t+28800000).toISOString().slice(0,10)
const H=3600000
export const at=d=>Date.parse(d+'T00:00:00+08:00')
export const shift=(d,i)=>day(at(d)+24*H*i)
const ua='WeatherLetters/22.5 https://github.com/show11805/huatan-weather'
const num=x=>x==null||x===''||!(+x>=-45&&+x<=55)?null:+x
const dist=(a,b,x,y)=>Math.round(Math.hypot(111.2*(a-x),111.2*Math.cos(a*Math.PI/180)*(b-y))*10)/10
export function match(k,st,point,elev){
 const g=st?.GeoInfo,c=g?.Coordinates.find(c=>c.CoordinateName==='WGS84')
 const geo=point&&c?dist(+point.Latitude,+point.Longitude,+c.StationLatitude,+c.StationLongitude):null
 const alt=g?.StationAltitude==null?null:Math.round(+g.StationAltitude)
 const diff=Number.isFinite(alt)&&Number.isFinite(elev)?Math.abs(alt-Math.round(elev)):null
 const reason=!st?'沒有同區測站':g.TownCode!==k?'不同鄉鎮':point?.Geocode!==k||point?.LocationName!==places[k][1]?'預報點待核對':!Number.isFinite(geo)||!Number.isFinite(diff)?'座標或海拔待核對':geo>5?'距離超過 5 公里':diff>150?'海拔差超過 150 公尺':''
 return {id:st?.StationId||'',name:st?.StationName||'',geo,alt,diff,reason}
}
async function get(url,opts={}){
 const r=await fetch(url,{...opts,headers:{'User-Agent':ua,...opts.headers},redirect:'error',signal:AbortSignal.timeout(15000)})
 if(!r.ok)throw Error('HTTP '+r.status)
 return r.json()
}
const sleep=t=>new Promise(r=>setTimeout(r,t))
async function pool(items,n,fn){
 let i=0
 await Promise.all(Array.from({length:n},async()=>{while(i<items.length){
 const item=items[i++];try{await fn(item)}catch(e){console.log('Source unavailable',e.message.match(/^HTTP \d+$/)?.[0]||'incomplete')}await sleep(240)
 }}))
}
const cwa=async path=>(await get('https://opendata.cwa.gov.tw/api/v1/rest/datastore/'+path,{headers:{Authorization:process.env.CWA_API_KEY}})).records
const weekFields='最高溫度,最低溫度,12小時降雨機率,天氣現象'
async function weeklyCounty(i){
 const r=await cwa('F-D0047-'+String(i*4+3).padStart(3,'0')+'?ElementName='+encodeURIComponent(weekFields))
 return r.Locations[0].Location
}
export async function allWeeks(){
 const out={}
 await pool(cities.map((_,i)=>i),3,async i=>{for(const t of await weeklyCounty(i))out[t.Geocode]=t})
 return out
}
export async function collect(keys,d,all=false,withWeek=false){
 const data={},stations={},history={},obs={},short={},week={},models={},met={},elev={}
 const raw=await get('https://codis.cwa.gov.tw/api/station_list').catch(()=>({data:[]}))
 for(const group of raw.data)for(const st of group.item)if(!st.stationEndDate)history[st.stationID]=group.stationAttribute==='auto'?'auto_C0':group.stationAttribute
 const counties=all?cities.map((_,i)=>i):[...new Set(keys.map(k=>places[k][0]))]
 const jobs=['O-A0001-001','O-A0003-001',...counties.flatMap(i=>[i*4+1,i*4+3]),...(withWeek?cities.map((_,i)=>i).filter(i=>!counties.includes(i)).map(i=>i*4+3):[])]
 await pool(jobs,3,async n=>{
  if(typeof n==='string'){
   const j=await cwa(n);for(const s of j.Station)if(s.StationId&&s.GeoInfo)stations[s.StationId]=s;return
  }
  const w=n%4===3,r=await cwa('F-D0047-'+String(n).padStart(3,'0')+'?ElementName='+encodeURIComponent(w?weekFields:'溫度,體感溫度,3小時降雨機率'))
  for(const t of r.Locations[0].Location)(w?week:short)[t.Geocode]=t
 })
 const coords=k=>k==='10007080'?[24.025,120.537]:places[k].slice(2,4)
 const terrain={}
 const batches=[];for(let i=0;i<keys.length;i+=6)batches.push(keys.slice(i,i+6))
 await pool(batches,1,async batch=>{
  const q='latitude='+batch.map(k=>coords(k)[0]).join(',')+'&longitude='+batch.map(k=>coords(k)[1]).join(',')
  const j=await get('https://api.open-meteo.com/v1/forecast?'+q+'&timezone=Asia%2FTaipei&models=ecmwf_ifs,gfs_seamless,jma_seamless&hourly=temperature_2m&forecast_days=7')
  const list=Array.isArray(j)?j:[j]
  batch.forEach((k,i)=>{const a=list[i];if(!a||dist(...coords(k),a.latitude,a.longitude)>30||a.utc_offset_seconds!==28800)return
    models[k]=a.hourly;elev[k]=a.elevation})
 })
 await pool(keys,2,async k=>{
  const [lat,lon]=coords(k)
  const j=await get('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat='+lat.toFixed(3)+'&lon='+lon.toFixed(3))
  if(Date.now()-Date.parse(j.properties.meta.updated_at)>12*H)return
  terrain[k]=j.geometry.coordinates[2]
  met[k]=Object.fromEntries(j.properties.timeseries.map(o=>[Date.parse(o.time),num(o.data.instant.details.air_temperature)]))
 })
 for(const k of keys){
  const p=places[k],q=short[k],s=stations[k==='10008130'?'C0I390':p[5]]
  const pairing=match(k,s,q,elev[k])
  pairing.elev=elev[k]??null
  pairing.metHeight=terrain[k]??null
  if(!pairing.reason&&Number.isFinite(terrain[k])&&Math.abs(pairing.alt-terrain[k])>150)pairing.reason='挪威模式高差超過 150 公尺'
  if(!pairing.reason&&k!=='10007010'&&!history[pairing.id])pairing.reason='無對應歷史站'
  const a=models[k]||{},h={},periods=[]
  const rows=q?.WeatherElement?.find(e=>e.ElementName==='溫度')?.Time||[]
  const c=Object.fromEntries(rows.map(x=>[Date.parse(x.DataTime),num(x.ElementValue[0].Temperature)]))
  const base=at(d)
  const bytime=new Map((a.time||[]).map((v,i)=>[Date.parse(v+':00+08:00'),i]))
  for(let i=0;i<168;i++){
    const t=base+i*H,j=bytime.get(t)
    const v=['ecmwf_ifs','gfs_seamless','jma_seamless'].map(m=>num(a['temperature_2m_'+m]?.[j]))
    h[i]=[...v,met[k]?.[t]??null,c[t]??null]
  }
  for(const e of week[k]?.WeatherElement||[])for(const x of e.Time){
    const l=Date.parse(x.StartTime),r=Date.parse(x.EndTime),high=e.ElementName==='最高溫度',value=num(x.ElementValue[0][high?'MaxTemperature':'MinTemperature'])
    if(value!==null&&r-l===12*H&&l>=base&&l<base+168*H)periods.push([(l-base)/H,high?1:0,value])
  }
  const start=Math.floor(Date.now()/H)*H
  const feel=new Set((q?.WeatherElement?.find(e=>e.ElementName==='體感溫度')?.Time||[]).filter(r=>num(r.ElementValue?.[0]?.ApparentTemperature)!==null).map(r=>Date.parse(r.DataTime)))
  const feelGaps=Array.from({length:6},(_,i)=>start+(i+1)*H).filter(t=>!feel.has(t)).length
  data[k]={check:inspect27(s,rows,start),feelGaps,pairing,h:Object.values(h),periods,pop:forecastRain(q?.WeatherElement,base)}
 }
 await pool(keys,2,async k=>{
  const id=data[k].pairing.id
  if(!history[id])return
  const j=await get('https://codis.cwa.gov.tw/api/station',{method:'POST',body:new URLSearchParams({type:'chart_date',stn_type:history[id],stn_ID:id,start:shift(d,-4)+'T00:00:00',end:shift(d,-1)+'T23:59:59',more:''})})
  const s=j?.data?.find(o=>o.StationID===id)
  if(!s)return
  const v={}
  for(const x of s.dts){
   const temp=num(x.AirTemperature?.Instantaneous)
   if(temp===null||!/(T\d\d:00:00|T23:59:00)$/.test(x.DataTime))continue
   v[Date.parse(x.DataTime+'+08:00')]=temp
  }
  obs[k]={id,v,rain:codisRain(s.dts)}
 })
 const saved=Date.now()
 const ok=Object.values(data).filter(a=>a.h.some((v,i)=>at(d)+i*H>saved&&v.every(Number.isFinite))).length
 const audit={towns:Object.keys(places).length,short:Object.keys(places).filter(k=>short[k]?.WeatherElement.some(e=>e.ElementName==='溫度'&&e.Time.some(x=>Date.parse(x.DataTime)>saved&&num(x.ElementValue[0].Temperature)!=null))).length,week:Object.keys(places).filter(k=>week[k]?.WeatherElement.filter(e=>['最高溫度','最低溫度'].includes(e.ElementName)).length===2&&week[k].WeatherElement.filter(e=>['最高溫度','最低溫度'].includes(e.ElementName)).every(e=>e.Time.some(x=>Date.parse(x.StartTime)>saved))).length,ok,obs:Object.values(obs).filter(a=>Object.keys(a.v).length).length}
 console.log('Coverage',audit)
 return {d,saved,data,obs,audit,...(withWeek?{weekly25:week}:{})}
}
if(process.argv[2]==='audit'){
 const keys=[...fixed,'63000020','66000020','10007140','64000010','10015050','10010010']
 const result=await collect(keys,day(Date.now()),true)
 fs.writeFileSync('../v225/probe.json',JSON.stringify(result))
 for(const [k,x] of Object.entries(result.data))console.log(k,x.pairing.name,x.pairing.geo,x.pairing.diff,x.pairing.reason||'ok',x.h[30],x.periods.length,Object.keys(result.obs[k]?.v||{}).length)
}
