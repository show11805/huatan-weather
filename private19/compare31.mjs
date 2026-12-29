import {at,shift} from './collect225.mjs'
const valid=x=>Number.isFinite(x)&&x>=-45&&x<=55
// Same station, same previous-day issue and same complete samples as score225.
export function compare31(s,archive,summary){
 const out={}
 for(const [k,x] of Object.entries(s.data)){
  const p=x.pairing
  if(!p?.id||p.reason)continue
  const b=summary.windows[14].towns[k]
  const eligible=b?.rank&&b.n>=20&&b.mae.every(Number.isFinite)
  const alternatives=eligible?[0,1,2,3].filter(i=>b.mae[i]+.3<=b.mae[4]&&b.pct[i]>=b.pct[4]):[]
  const share=alternatives.length ? 0.25 : 0
  const days={}
  for(const d of [s.d,shift(s.d,1)]){
   const batch=[s,...archive].filter(a=>a.d===shift(d,-1)&&a.saved<at(d)&&a.data[k]?.pairing?.id===p.id&&!a.data[k].pairing.reason)
     .sort((a,b)=>b.saved-a.saved).find(a=>[32,36,39,45].every(i=>a.data[k].h[i]?.length===5&&a.data[k].h[i].every(valid)))
   if(!batch)continue
   days[d]=batch.data[k].h.slice(24,48).map(row=>{
    if(row?.length!==5||!row.every(valid))return null
    const ref=row[4],others=row.slice(0,4)
    const blended=share?ref*(1-share)+share*alternatives.reduce((sum,i)=>sum+row[i],0)/alternatives.length:ref
    return [ref,Math.round(blended*100)/100,others.filter(v=>v<=ref-1).length,others.filter(v=>v>=ref+1).length]
   })
  }
  if(Object.keys(days).length)out[k]={id:p.id,days,share,n:b?.n||0}
 }
 return out
}
