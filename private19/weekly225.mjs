import {places} from './collect225.mjs'
const H=3600000,D=24*H
const iso=t=>new Date(t+8*H).toISOString().slice(0,10)
export function issue(now){
 const t=now+8*H,day=Math.floor(t/D),wd=(new Date(t).getUTCDay()+6)%7
 return iso((day-wd+(wd===6&&t%D>=17*H?7:0))*D-8*H)
}
const fields={'最高溫度':['MaxTemperature',1],'最低溫度':['MinTemperature',0],'12小時降雨機率':['ProbabilityOfPrecipitation',2],'天氣現象':['Weather',3]}
export function daily25(elements){
 const chunks=new Map(),days={}
 for(const e of elements||[]){
  const field=fields[e.ElementName];if(!field)continue
  const [attr,index]=field
  for(const x of e.Time||[]){
   const t=Date.parse(x.StartTime),end=Date.parse(x.EndTime),value=x.ElementValue?.[0]?.[attr]
   if(!Number.isFinite(t)||end-t!==12*H||value==null||!String(value).trim())continue
   if(!chunks.has(t))chunks.set(t,[])
   if(index===3){if(/^[一-龥、，]{1,26}$/.test(value))chunks.get(t)[index]=value}
   else if(Number.isFinite(+value)&&+value>=(index===2?0:-40)&&+value<=(index===2?100:55))chunks.get(t)[index]=+value
  }
 }
 for(const [t,[lo,hi,pop,wx]] of [...chunks].sort((a,b)=>a[0]-b[0])){
  if(!(lo<=hi))continue
  const key=iso(t),r=days[key]??=[lo,hi,null,'']
  r[0]=Math.min(lo,r[0]);r[1]=Math.max(hi,r[1])
  if(pop!=null)r[2]=Math.max(pop,r[2]??0)
  if(wx&&(!r[3]||new Date(t+8*H).getUTCHours()===6))r[3]=wx
 }
 return days
}
export function compose25(week,old,cold,now){
 const groups={},start=issue(now),today=iso(now)
 let count=0
 for(const [k,[i,name]] of Object.entries(places)){
  const group=groups[i]??={},prev=old[i]?.[k],loc=week[k]
  if(prev&&now-prev.at<36*H)group[k]=prev
  if(!loc||loc.LocationName!==name||loc.Geocode!==k)continue
  const next=daily25(loc.WeatherElement)
  if(!Object.keys(next).some(d=>d>=today))continue
  const days={},changes={}
  for(const [date,v] of Object.entries(prev?.days||{}))if(date>=start&&date<today)days[date]=v
  for(const [date,row] of Object.entries(next)){
   if(date<today)continue
   const before=prev?.days?.[date],last=prev?.changes?.[date]
   const label=cold?.out?.[i]?.[date]
   if(label)row[4]=label
   days[date]=row
   if(!before||now-prev.at>36*H)continue
   const ref=last&&now-last[0]<36*H?last[1]:before
   if(Math.abs(row[0]-ref[0])>=3||Math.abs(row[1]-ref[1])>=3||
      (row[2]!=null&&ref[2]!=null&&Math.abs(row[2]-ref[2])>=30&&(row[2]>=50||ref[2]>=50))||
      (row[4]&&row[4]!==ref[4]))changes[date]=[ref===before?now:last[0],ref]
  }
  group[k]={at:now,days,changes};count++
 }
 return {groups,count}
}
export async function sendWeekly25(call,week,cold,comparison){
 try{
   const old=await call({op:'prior25'})
   const {groups,count}=compose25(week,old,cold,Date.now())
   if(count<1)throw Error()
   for(const [i,group] of Object.entries(groups))for(const [k,item] of Object.entries(group)){
    const ref=comparison?comparison[k]:old[i]?.[k]?.comparison31
    if(ref)item.comparison31=ref
    else delete item.comparison31
   }
   const packet={op:'weekly25',groups}
   if(Buffer.byteLength(JSON.stringify(packet))>490000){
    for(const group of Object.values(packet.groups))for(const item of Object.values(group))delete item.comparison31
   }
   const result=await call(packet)
   if(!result.ok)throw Error()
   console.log('Weekly forecasts refreshed',count,'of',Object.keys(places).length)
   if(count<Object.keys(places).length)console.warn('::warning::Weekly coverage partial')
 }catch{console.warn('::warning::Weekly forecast unavailable; keeping the previous edition')}
}
