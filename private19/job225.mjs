import {counts,checkReceipt} from './once225.mjs'
import {compare31} from './compare31.mjs'
import {sendWeekly25} from './weekly225.mjs'
import {recoverChanghua} from './recover283.mjs'
import {bulletins} from './cold225.mjs'
import {allWeeks,collect,day,fixed,shift} from './collect225.mjs'
import {analyze27} from './quality27.mjs'
import {score} from './score225.mjs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
const pack=x=>gzipSync(JSON.stringify(x)).toString('base64')
const unpack=x=>JSON.parse(gunzipSync(Buffer.from(x,'base64')))
async function call(data){
 const body=JSON.stringify(data),u=new URL(process.env.ACTIONS_ID_TOKEN_REQUEST_URL)
 u.searchParams.set('audience','verify225-'+createHash('sha256').update(body).digest('hex'))
 const auth=await fetch(u,{headers:{Authorization:'Bearer '+process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN}})
 if(!auth.ok)throw Error('OIDC unavailable')
 const r=await fetch('https://weather-letters-verification.show11812.workers.dev/',{method:'POST',headers:{Authorization:'Bearer '+(await auth.json()).value},body})
 if(!r.ok)throw Error('Archive '+r.status)
 return r.json()
}
try{
 let cold={out:{}}
 try{
  cold=await bulletins()
  if(Object.keys(cold.out).length)await call({op:'bulletin',cold})
  if(Object.keys(cold.out).length!==22)throw Error('partial')
 }catch{
  console.warn('::warning::Incomplete official text coverage')
  if(process.env.BULLETIN_ONLY==='true')process.exitCode=1
 }
 if(process.env.BULLETIN_ONLY==='true'){
  // Reuse the afternoon bulletin. Never turn delayed morning jobs into extra collections.
  const hour=new Date(Date.now()+28800000).getUTCHours()
  if(hour<16)process.exit(process.exitCode||0)
  await sendWeekly25(call,await allWeeks(),cold)
  process.exit(process.exitCode||0)
 }
 const {rows,obs}=await call({op:'start'})
 const archive=[],logs={},damaged=new Set()
 let custom=[]
 for(const {k,v} of rows){
  if(k==='custom')custom=JSON.parse(v)
  else try{
   const item=unpack(v)
   if(k.startsWith('raw:')){
    if(!item?.data||!item.obs||!Number.isFinite(item.saved)||item.d!==k.slice(4,14)||Object.values(item.data).some(x=>!x?.pairing||!Array.isArray(x.h)||!x.h.every(Array.isArray)||!Array.isArray(x.periods)||!x.periods.every(Array.isArray)))throw Error()
    archive.push(item)
   }else if(k.startsWith('log:')){
    if(!item||Object.values(item).some(x=>!x?.points||!x.six||!x.week||Object.values(x.points).some(p=>!Array.isArray(p)||p.length!==5||!p.every(Number.isFinite))))throw Error()
    logs[k.slice(4)]=item
   }
  }catch{damaged.add(k)}
 }
 const today=day(Date.now()),yesterday=shift(today,-1)
 const locked=Object.hasOwn(logs,yesterday)
 if(damaged.has('log:'+yesterday))throw Error('Archive incomplete')
 const {weekly25,...s}=await collect([...fixed,...custom],today,false,true,!locked)
 s.bulletin=cold.out
 if(!locked)recoverChanghua(s,obs,[])
 const summary=score(s,archive,logs)
 try{analyze27(s,archive,logs,summary)}catch{console.warn('::warning::Quality diagnostics deferred')}
 // Daily logs retain matched amounts. Do not duplicate hourly gauge arrays in raw snapshots.
 for(const o of Object.values(s.obs))delete o.rain
 const total=Object.keys(s.data).length
 const paired=Object.keys(s.data).filter(k=>!s.data[k].pairing.reason)
 const nextCount=item=>paired.reduce((n,k)=>n+[8,12,15,21].filter(h=>{
   const x=item.data[k]?.h[24+h]
   return x?.length===5&&x.every(Number.isFinite)
 }).length,0)
 const tomorrow=nextCount(s)
 const {samples,rainSamples,observed}=counts(logs[yesterday])
 const slot=new Date(s.saved+28800000).getUTCHours()<8?'a':'b'
 const existing=archive.filter(a=>a.d===s.d)
 const newSlot=!rows.some(r=>r.k==='raw:'+s.d+':'+slot)
 const completeRain=item=>paired.filter(k=>item.data[k]?.pop?.slice(8).filter(Number.isFinite).length===8).length
 const saveForecast=tomorrow>0&&s.audit.ok>0
 const archivedSlots=Math.max(0,...existing.map(nextCount),newSlot&&saveForecast?tomorrow:0)
 const rainSites=completeRain(s)
 console.log('Complete tomorrow rain forecasts',rainSites,'of',paired.length)
 if(rainSites<paired.length)console.warn('::warning::Partial three-hour precipitation coverage')
 const quality={at:s.saved,total,rainSites,archivedRain:Math.max(0,...existing.map(completeRain),newSlot&&saveForecast?rainSites:0),tomorrow:archivedSlots,samples,rainSamples,forecast:s.audit.ok,paired:paired.length,observed,damaged:damaged.size}
 const protect=!saveForecast||(!samples&&!rainSamples)
 quality.review27=Object.keys(summary.monitor27?.issues||{}).length
 quality.missing27=!summary.monitor27
 summary.quality=quality
 const recent={[yesterday]:pack(logs[yesterday])}
 summary.ignored=[...damaged].filter(k=>k.startsWith('log:')&&!recent[k.slice(4)])
 const payload={op:'save',d:s.d,raw:pack(s),logs:recent,summary,protect,saveForecast,once:true}
 // Leave room for the original archive even if optional diagnostics grow.
 if(Buffer.byteLength(JSON.stringify(payload))>470000){
  delete summary.monitor27
  for(const w of Object.values(summary.windows))delete w.q27
  quality.missing27=true
  for(const d of Object.keys(recent)){
   for(const rec of Object.values(logs[d])){delete rec.q27;delete rec.weekSaved}
   recent[d]=pack(logs[d])
  }
 }
 const receipt=await call(payload)
 let comparison
 if(!protect&&s.audit.ok>=Math.ceil(total*.9)&&paired.length>=Math.ceil(fixed.length*.8))try{comparison=compare31(s,archive,summary)}catch{console.warn('Comparison deferred')}
 await sendWeekly25(call,weekly25,cold,comparison)
 if(!receipt.ok||!receipt.audit?.saved)throw Error('Missing forecast receipt')
 checkReceipt(receipt,quality,saveForecast)
 console.log('Confirmed archive',s.d,'next-day slots',archivedSlots,'matched yesterday',samples,'rain',rainSamples)
 console.log('Archive verified')
}catch(e){console.error(/^(Archive \d+|Missing forecast receipt|Archive incomplete|Insufficient comparable coverage|OIDC unavailable)$/.test(e.message)?e.message:'Verification job incomplete');process.exitCode=1}
