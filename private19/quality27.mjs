const at=d=>Date.parse(d+'T00:00:00+08:00'),shift=(d,i)=>new Date(at(d)+28800000+i*86400000).toISOString().slice(0,10)
const H=3600000,finite=Number.isFinite
const stats=()=>Array.from({length:5},()=>[0,0,0])
function add(b,x){b[0]++;b[1]+=Math.round(Math.abs(x)*100);b[2]+=Math.round(x*100)}
function merge(a,b){b.forEach((r,i)=>r.forEach((x,j)=>a[i][j]+=x))}
const band=h=>h<5?4:h<8?0:h<11?1:h<15?2:h<18?3:4
const lead=h=>h<=6?0:h<=12?1:h<=24?2:h<=48?3:4
export function inspect27(st,rows,base){
 const e=st?.WeatherElement,t=Date.parse(st?.ObsTime?.DateTime)
 const times=rows.map(r=>Date.parse(r.DataTime))
 const bad=times.some((x,i)=>!finite(x)||x%H||i&&x<=times[i-1])
 const rh=e?.RelativeHumidity,rain=e?.Now?.Precipitation
 return {t:finite(t)?t:null,temp:e?.AirTemperature!=null&&+e.AirTemperature>=-45&&+e.AirTemperature<=55?+e.AirTemperature:null,
 rain:rain!=null&&+rain>=0?+rain:null,bad:!!bad||rh!=null&&+rh>100,
 gaps:Array.from({length:6},(_,i)=>base+(i+1)*H).filter(x=>!times.includes(x)).length}
}
export function analyze27(s,archive,logs,summary){
 const now=s.saved,keys=Object.keys(s.data),issues={},sites={},base=Math.floor(now/H)*H
 const flag=(k,m)=>(issues[k]??=[]).push(m)
 for(const k of keys){
  const x=s.data[k],p=x.pairing,c=x.check
  const valid=archive.filter(a=>a.saved<now&&a.data[k]?.pairing.id===p.id&&!a.data[k].pairing.reason).sort((a,b)=>b.saved-a.saved)
  const last=valid[0],old=last?.data[k].check
  if(c){
   if(c.bad)flag(k,'欄位或時間序異常')
   if(p.id&&(!c.t||c.t>now+60000||now-c.t>75*60000))flag(k,'觀測時間待查')
   if(old?.t&&c.t){
    if(c.t<old.t)flag(k,'觀測時間倒退')
    if(c.t>old.t&&c.t-old.t<=600000&&finite(c.temp)&&finite(old.temp)&&Math.abs(c.temp-old.temp)>=8)flag(k,'氣溫跳動')
    if(c.t>old.t&&finite(c.rain)&&finite(old.rain)&&c.rain<old.rain&&last.d===s.d)flag(k,'累積雨量回落')
    if(valid.slice(0,2).length===2&&valid.slice(0,2).every(a=>a.data[k].check?.t===c.t))flag(k,'觀測停滯')
   }
   if(c.gaps||Array.from({length:6},(_,i)=>x.h[(base-at(s.d))/H+i+1]?.[4]).some(v=>!finite(v)))flag(k,'六小時缺段')
   if(x.pop.slice(8).filter(finite).length<8)flag(k,'明日降雨缺段')
   if(x.feelGaps)flag(k,'體感缺段')
  }
  if(p.reason)continue
  let revision=null
  if(last)for(let i=24;i<48;i++){
   const before=last.data[k].h[i+(at(s.d)-at(last.d))/H]?.[4],after=x.h[i]?.[4]
   if(finite(before)&&finite(after)&&(!revision||Math.abs(after-before)>Math.abs(revision[1])))revision=[i-24,after-before]
  }
  const values={}
  for(const a of [s,...valid])if(a.obs[k]?.id===p.id)for(const [t,v] of Object.entries(a.obs[k].v))if(finite(v))values[t]??=v
  let hours=0
  for(let n=1;n<=4;n++){
   const d=shift(s.d,-n),rec=logs[d]?.[k]
   if(rec?.id!==p.id)continue
   const time=stats(),ahead=stats()
   for(let h=0;h<24;h++){
    const t=at(d)+h*H,v=values[t]
    if(!finite(v))continue
    hours++
    const used=new Set()
    for(const a of valid){
     const delta=(t-a.saved)/H
     if(delta<=0||delta>168)continue
     const y=a.data[k].h[(t-at(a.d))/H]?.[4],i=lead(delta)
     if(!finite(y)||used.has(i))continue
     if(!used.size)add(time[band(h)],y-v)
     add(ahead[i],y-v);used.add(i)
    }
   }
   // Keep the earliest complete computation when older issues leave the seven-day input.
   if(!rec.q27||ahead.every((b,i)=>b[0]>=rec.q27.ahead[i][0]))rec.q27={time,ahead}
  }
  const altitude=p.alt,kind=altitude>=500?'高地':'低海拔'
  const grade=hours<48?'低':p.geo<=2&&p.diff<=50&&hours>=86&&altitude<500?'高':'中'
  sites[k]={grade,hours,revision,kind}
  if(hours<48)flag(k,'近四日觀測不足')
  if(!Object.keys(s.obs[k]?.v||{}).some(t=>+t>=at(s.d)-24*H&&+t<at(s.d)))flag(k,'昨日觀測缺漏')
 }
 summary.monitor27={sites,issues,at:now}
 for(const [days,w] of Object.entries(summary.windows)){
  const time=stats(),ahead=stats(),rain={},towns={},extreme=[0,0,0],weighted=[0,0,0,0,0];let weight=0
  for(const k of keys){
   if(!sites[k])continue
   const b=stats(),wet={},p=s.data[k].pairing
   let count=0
   for(let n=1;n<=+days;n++){
    const r=logs[shift(s.d,-n)]?.[k]
    if(!r||r.id!==p.id)continue
    for(const [key,error] of Object.entries(r.week||{})){
     const [,t]=key.split(',')
     const saved=r.weekSaved?.[key]
     if(saved&&+t-saved>48*H&&+t-saved<=168*H&&finite(error))add(extreme,error)
    }
    const factor={高:1,中:.75,低:.5}[sites[k].grade]
    for(const row of Object.values(r.points)){
     weight+=factor
     row.forEach((v,i)=>weighted[i]+=Math.abs(v)*factor)
    }
    if(r.q27){
     merge(time,r.q27.time);merge(ahead,r.q27.ahead);merge(b,r.q27.time)
     if(r.q27.time.some(v=>v[0]))count++
    }
    for(const [pop,mm] of Object.values(r.rain||{}))if(finite(pop)&&pop>=0&&pop<=100&&finite(mm)&&mm>=0)
     for(const obj of [rain,wet]){const a=obj[pop]??=[0,0];a[0]++;a[1]+=+(mm>=.1)}
   }
   towns[k]={count,b,wet}
  }
  w.q27={time,ahead,rain,towns,extreme,adjusted:weight?weighted.map(v=>v/weight/100):null}
 }
}
