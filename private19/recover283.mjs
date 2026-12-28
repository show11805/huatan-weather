import {changhuaRain} from './rain225.mjs'
// Preserve measured hours only. Never use a nearby station or a forecast to fill a gap.
export function recoverChanghua(s,rows,archive){
 const k='10007010',id='A0G720',hour=3600000
 if(s.data[k]?.pairing?.id!==id)return
 const start=Date.parse(s.d+'T00:00:00+08:00')-96*hour
 const v={},current=s.obs[k]
 function add(t,temp){
  if(Number.isSafeInteger(t)&&t%hour===0&&t>=start&&t<=s.saved&&Number.isFinite(temp)&&temp>=-45&&temp<=55)v[t]??=temp
 }
 for(const row of rows)add(row.t,row.temp)
 const prior=archive.filter(a=>a.saved<s.saved&&a.data[k]?.pairing?.id===id&&!a.data[k].pairing.reason).sort((a,b)=>b.saved-a.saved)
 for(const source of [current,...prior.map(a=>a.obs?.[k])]){
  if(source?.id===id)for(const [t,temp] of Object.entries(source.v||{}))add(Number(t),temp)
 }
 s.obs[k]={id,v,rain:changhuaRain(rows)}
}
