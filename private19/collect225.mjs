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
async function get(url,opts={},timeout=15000){
 const r=await fetch(url,{...opts,headers:{'User-Agent':ua,...opts.headers},redirect:'error',signal:AbortSignal.timeout(timeout)})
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
export async function collect(keys,d,all=false,withWeek=false,archive=[]){
 const data={},stations={},history={},obs={},short={},week={},models={},met={},elev={}
 const raw=await get('https://codis.cwa.gov.tw/api/station_list').catch(e=>{
   console.warn('::warning::CODiS station list unavailable',e.name)
   return {data:[]}
 })
 const known={"466881":"cwb","466920":"cwb","466940":"cwb","466990":"cwb","467050":"cwb","467080":"cwb","467110":"cwb","467270":"cwb","467350":"cwb","467410":"cwb","467420":"cwb","467441":"cwb","467480":"cwb","467490":"cwb","467540":"cwb","467571":"cwb","467590":"cwb","467610":"cwb","467620":"cwb","467660":"cwb","467990":"cwb","12J990":"agr","12Q980":"agr","72D080":"agr","72G600":"agr","72Q010":"agr","72T250":"agr","82H840":"agr","A2C560":"agr","A2K570":"agr","B2N890":"agr","C2A650":"agr","C2A660":"agr","C2A880":"agr","C2A920":"agr","C2AA10":"agr","C2AK30":"agr","C2C830":"agr","C2D430":"agr","C2D770":"agr","C2E430":"agr","C2E540":"agr","C2E880":"agr","C2E990":"agr","C2F000":"agr","C2F9A0":"agr","C2FB50":"agr","C2G640":"agr","C2G840":"agr","C2G870":"agr","C2G9C0":"agr","C2H950":"agr","C2H9N0":"agr","C2K250":"agr","C2K280":"agr","C2M410":"agr","C2M920":"agr","C2M940":"agr","C2M9F0":"agr","C2N180":"agr","C2O930":"agr","C2O950":"agr","C2R170":"agr","C2R260":"agr","C2R490":"agr","C2R550":"agr","C2S740":"agr","C2S890":"agr","C2S9A0":"agr","C2SD70":"agr","C2V250":"agr","C2V260":"agr","C2V310":"agr","C2W030":"agr","C2W230":"agr","C2X060":"agr","CAN130":"agr","CAN140":"agr","CAQ030":"agr","G2L020":"agr","G2P820":"agr","K2E360":"agr","K2E710":"agr","K2F750":"agr","U2HA40":"agr","U2HA50":"agr","C0A520":"auto_C0","C0A530":"auto_C0","C0A770":"auto_C0","C0A890":"auto_C0","C0A940":"auto_C0","C0A9F0":"auto_C0","C0AC60":"auto_C0","C0AC70":"auto_C0","C0AC80":"auto_C0","C0ACA0":"auto_C0","C0AD10":"auto_C0","C0AD40":"auto_C0","C0AD50":"auto_C0","C0AG80":"auto_C0","C0AH00":"auto_C0","C0AH10":"auto_C0","C0AH50":"auto_C0","C0AH70":"auto_C0","C0AI00":"auto_C0","C0AJ20":"auto_C0","C0AJ70":"auto_C0","C0AJ80":"auto_C0","C0B010":"auto_C0","C0B050":"auto_C0","C0C460":"auto_C0","C0C490":"auto_C0","C0C620":"auto_C0","C0C630":"auto_C0","C0C660":"auto_C0","C0C670":"auto_C0","C0C680":"auto_C0","C0C720":"auto_C0","C0C750":"auto_C0","C0D360":"auto_C0","C0D540":"auto_C0","C0D560":"auto_C0","C0D650":"auto_C0","C0D660":"auto_C0","C0D670":"auto_C0","C0D680":"auto_C0","C0D700":"auto_C0","C0E610":"auto_C0","C0E730":"auto_C0","C0E740":"auto_C0","C0E750":"auto_C0","C0E780":"auto_C0","C0E810":"auto_C0","C0E820":"auto_C0","C0E850":"auto_C0","C0E920":"auto_C0","C0E930":"auto_C0","C0F0B0":"auto_C0","C0F970":"auto_C0","C0F9I0":"auto_C0","C0F9K0":"auto_C0","C0F9M0":"auto_C0","C0F9N0":"auto_C0","C0F9O0":"auto_C0","C0F9Q0":"auto_C0","C0F9R0":"auto_C0","C0F9S0":"auto_C0","C0F9T0":"auto_C0","C0F9U0":"auto_C0","C0F9X0":"auto_C0","C0FA30":"auto_C0","C0FA50":"auto_C0","C0FB70":"auto_C0","C0G650":"auto_C0","C0G660":"auto_C0","C0G720":"auto_C0","C0G730":"auto_C0","C0G740":"auto_C0","C0G770":"auto_C0","C0G780":"auto_C0","C0G810":"auto_C0","C0G820":"auto_C0","C0G860":"auto_C0","C0G880":"auto_C0","C0G890":"auto_C0","C0G900":"auto_C0","C0G910":"auto_C0","C0G920":"auto_C0","C0G940":"auto_C0","C0G9B0":"auto_C0","C0H890":"auto_C0","C0H960":"auto_C0","C0I360":"auto_C0","C0I370":"auto_C0","C0I380":"auto_C0","C0I390":"auto_C0","C0I410":"auto_C0","C0I420":"auto_C0","C0I460":"auto_C0","C0K330":"auto_C0","C0K390":"auto_C0","C0K400":"auto_C0","C0K410":"auto_C0","C0K420":"auto_C0","C0K430":"auto_C0","C0K440":"auto_C0","C0K450":"auto_C0","C0K460":"auto_C0","C0K470":"auto_C0","C0K480":"auto_C0","C0K500":"auto_C0","C0K510":"auto_C0","C0K530":"auto_C0","C0K590":"auto_C0","C0M640":"auto_C0","C0M660":"auto_C0","C0M670":"auto_C0","C0M680":"auto_C0","C0M690":"auto_C0","C0M700":"auto_C0","C0M710":"auto_C0","C0M720":"auto_C0","C0M740":"auto_C0","C0M750":"auto_C0","C0M760":"auto_C0","C0M770":"auto_C0","C0M780":"auto_C0","C0M790":"auto_C0","C0O830":"auto_C0","C0O860":"auto_C0","C0O900":"auto_C0","C0O960":"auto_C0","C0O980":"auto_C0","C0O990":"auto_C0","C0R120":"auto_C0","C0R130":"auto_C0","C0R140":"auto_C0","C0R160":"auto_C0","C0R190":"auto_C0","C0R220":"auto_C0","C0R270":"auto_C0","C0R341":"auto_C0","C0R470":"auto_C0","C0R520":"auto_C0","C0R540":"auto_C0","C0R560":"auto_C0","C0R570":"auto_C0","C0R580":"auto_C0","C0R600":"auto_C0","C0R640":"auto_C0","C0R650":"auto_C0","C0R660":"auto_C0","C0R700":"auto_C0","C0R741":"auto_C0","C0R780":"auto_C0","C0R820":"auto_C0","C0R930":"auto_C0","C0R960":"auto_C0","C0S690":"auto_C0","C0S730":"auto_C0","C0S760":"auto_C0","C0S810":"auto_C0","C0S840":"auto_C0","C0S920":"auto_C0","C0S930":"auto_C0","C0SB80":"auto_C0","C0T960":"auto_C0","C0T9I0":"auto_C0","C0T9N0":"auto_C0","C0TC60":"auto_C0","C0U600":"auto_C0","C0U650":"auto_C0","C0U770":"auto_C0","C0U780":"auto_C0","C0U860":"auto_C0","C0U890":"auto_C0","C0U910":"auto_C0","C0U940":"auto_C0","C0U990":"auto_C0","C0UB10":"auto_C0","C0V360":"auto_C0","C0V370":"auto_C0","C0V450":"auto_C0","C0V490":"auto_C0","C0V610":"auto_C0","C0V620":"auto_C0","C0V630":"auto_C0","C0V640":"auto_C0","C0V650":"auto_C0","C0V660":"auto_C0","C0V680":"auto_C0","C0V690":"auto_C0","C0V700":"auto_C0","C0V710":"auto_C0","C0V720":"auto_C0","C0V730":"auto_C0","C0V740":"auto_C0","C0V750":"auto_C0","C0V760":"auto_C0","C0V790":"auto_C0","C0V800":"auto_C0","C0V810":"auto_C0","C0V890":"auto_C0","C0V910":"auto_C0","C0V940":"auto_C0","C0W110":"auto_C0","C0W140":"auto_C0","C0W150":"auto_C0","C0W160":"auto_C0","C0W180":"auto_C0","C0W190":"auto_C0","C0W200":"auto_C0","C0W220":"auto_C0","C0W240":"auto_C0","C0X050":"auto_C0","C0X080":"auto_C0","C0X100":"auto_C0","C0X110":"auto_C0","C0X120":"auto_C0","C0X130":"auto_C0","C0X140":"auto_C0","C0X150":"auto_C0","C0X160":"auto_C0","C0X170":"auto_C0","C0X180":"auto_C0","C0X190":"auto_C0","C0X200":"auto_C0","C0X210":"auto_C0","C0X220":"auto_C0","C0X230":"auto_C0","C0X250":"auto_C0","C0X260":"auto_C0","C0X280":"auto_C0","C0X290":"auto_C0","C0X320":"auto_C0","C0Z061":"auto_C0","C0Z070":"auto_C0","C0Z100":"auto_C0","C0Z160":"auto_C0","C0Z170":"auto_C0","C0Z180":"auto_C0","C0Z190":"auto_C0","CAW010":"auto_C0"}
 if(!Array.isArray(raw?.data)||!raw.data.some(g=>g.item?.length)){
  Object.assign(history,known)
  console.warn('::warning::Using validated station types. Live station ID and geography still required.')
 }
 for(const group of (Array.isArray(raw?.data)?raw.data:[]))for(const st of group.item||[])if(!st.stationEndDate)history[st.stationID]=group.stationAttribute==='auto'?'auto_C0':group.stationAttribute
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
 const loadStation=async (k,retry=false)=>{
  const id=data[k].pairing.id
  if(!history[id])return
  const j=await get('https://codis.cwa.gov.tw/api/station',{method:'POST',body:new URLSearchParams({type:'chart_date',stn_type:history[id],stn_ID:id,start:shift(d,retry?-1:-4)+'T00:00:00',end:shift(d,-1)+'T23:59:59',more:''})},retry?35000:15000)
  const s=j?.data?.find(o=>o.StationID===id)
  if(!s)return
  const v={}
  for(const x of s.dts){
   const temp=num(x.AirTemperature?.Instantaneous)
   if(temp===null||!/(T\d\d:00:00|T23:59:00)$/.test(x.DataTime))continue
   v[Date.parse(x.DataTime+'+08:00')]=temp
  }
  obs[k]={id,v,rain:codisRain(s.dts)}
 }
 await pool(keys,3,loadStation)
 const gaps=keys.filter(k=>history[data[k].pairing.id]&&!data[k].pairing.reason&&!Object.keys(obs[k]?.v||{}).some(t=>+t>=at(d)-24*H&&+t<at(d)))
  const missing=gaps.filter(k=>!archive.some(a=>a.obs[k]?.id===data[k].pairing.id&&a.data[k]?.pairing.id===data[k].pairing.id&&!a.data[k].pairing.reason&&Object.entries(a.obs[k].v||{}).some(([t,v])=>+t<=a.saved&&+t>=at(d)-24*H&&+t<at(d)&&Number.isFinite(v))))
 if(missing.length)await pool(missing.slice(0,8),2,k=>loadStation(k,true))
 console.log('CODiS stations returned',Object.keys(obs).length,'of',keys.length)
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

