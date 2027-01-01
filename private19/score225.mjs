import {matchRain,rainStats,addRain} from './rain225.mjs'
import {at,shift,places} from './collect225.mjs'
const names=['北部','中部','南部','東部','離島']
const regions=[0,0,0,1,1,1,1,2,2,3,3,4,0,0,2,0,2,0,1,2,4,4]
const H=3600000
export function score(s,archive,logs){
 const keys=Object.keys(s.data)
 archive.sort((a,b)=>b.saved-a.saved)
 if(!Object.hasOwn(logs,shift(s.d,-1))){
  const n=1
  const d=shift(s.d,-n),daily=logs[d]??={}
  for(const k of keys){
   const {id,reason}=s.data[k].pairing
   if(reason||!id)continue
   const obs={}
   for(const a of [s])if(a.obs?.[k]?.id===id)
    for(const [t,v] of Object.entries(a.obs[k].v||{}))if(Number.isFinite(v))obs[t]??=v
   const valid=archive.filter(a=>a.data[k]?.pairing?.id===id&&!a.data[k].pairing.reason&&Array.isArray(a.data[k].h)&&Array.isArray(a.data[k].periods))
   const candidates=valid.filter(a=>a.d===shift(d,-1)&&a.saved<at(d))
   // Keep all five sources from one issue for this station. Prefer a complete batch.
   const prev=candidates.find(a=>[32,36,39,45].every(i=>{
     const row=a.data[k].h[i]
     return row?.length===5&&row.every(Number.isFinite)
   }))||candidates[0]
   const rec=daily[k]?.id===id?daily[k]:{id,points:{},six:{},week:{}}
   matchRain(rec,k,at(d),s,valid)
   rec.actual??={}
   rec.leads??={}
   if(prev){
    rec.issued=prev.saved
    rec.cold=prev.bulletin?.[places[k][0]]?.[d]||null
    rec.textAvailable=!!prev.bulletin?.[places[k][0]]
   }
   for(let h=0;h<24;h++){
    const t=at(d)+h*H,v=obs[t]
    if(!Number.isFinite(v))continue
    const f=prev?.data[k].h[24+h]
    if([8,12,15,21].includes(h)&&f?.length===5&&f.every(Number.isFinite)){
     rec.points[h]=f.map(x=>Math.round(100*(x-v)))
     rec.actual[h]=v
    }
    const a=valid.find(a=>a.saved<t&&a.saved>=t-6*H&&Number.isFinite(a.data[k].h[(t-at(a.d))/H]?.[4]))
    if(a){rec.six[h]=a.data[k].h[(t-at(a.d))/H][4]-v;rec.leads[h]=Math.round((t-a.saved)/60000)}
   }
   for(const a of [...valid].reverse())for(const [h,high,x] of a.data[k].periods){
    const t=at(a.d)+h*H,end=t+12*H
    if(t<=a.saved||end<=at(d)||end>at(d)+24*H)continue
    const values=Array.from({length:12},(_,i)=>obs[t+i*H])
    if(values.every(Number.isFinite)){
     const key=[a.d,t,high]
     rec.week[key]=x-(high?Math.max:Math.min)(...values)
     ;(rec.weekSaved??={})[key]=a.saved
    }
   }
   daily[k]=rec
  }
 }
 const windows={}
 for(const w of [7,14,30,90]){
  const bin=()=>({rain:rainStats(),n:0,days:new Set(),sum:[0,0,0,0,0],hit:[0,0,0,0,0]})
  const all=bin(),groups=names.map(bin),towns=Object.fromEntries(keys.map(k=>[k,bin()]))
  for(let n=1;n<=w;n++){
   const d=shift(s.d,-n)
   for(const k of keys){
    const p=s.data[k].pairing,a=logs[d]?.[k]
    if(p.reason||!a||a.id!==p.id)continue
    addRain(all.rain,a);addRain(towns[k].rain,a)
    for(const v of Object.values(a.points))for(const b of [all,groups[regions[places[k][0]]],towns[k]]){
     b.n++;b.days.add(d)
     v.forEach((x,i)=>{b.sum[i]+=Math.abs(x);if(Math.abs(x)<=200)b.hit[i]++})
    }
   }
  }
  function stats(b){
   const {n,days,sum,hit}=b
   const mae=sum.map(v=>n?v/n/100:null),rank=n>=20&&days.size>=7
   return {n,rank,mae,rain:b.rain.n?b.rain:undefined,pct:hit.map(v=>n?Math.round(v*100/n):null)}
  }
  windows[w]={all:stats(all),regions:groups.map(stats),towns:Object.fromEntries(keys.map(k=>[k,stats(towns[k])]))}
 }
 return {saved:s.saved,windows,pairs:Object.fromEntries(keys.map(k=>[k,s.data[k].pairing])),coverage:s.audit.ok}
}
