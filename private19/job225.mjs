import {bulletins} from './cold225.mjs'
import {collect,day,fixed,shift} from './collect225.mjs'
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
 const r=await fetch('https://weather-letters-verification.show11805.workers.dev/',{method:'POST',headers:{Authorization:'Bearer '+(await auth.json()).value},body})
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
 if(process.env.BULLETIN_ONLY==='true')process.exit(process.exitCode||0)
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
 const s=await collect([...fixed,...custom],day(Date.now()))
 s.bulletin=cold.out
 s.obs['10007010']={id:'A0G720',v:Object.fromEntries(obs.filter(o=>Number.isFinite(o.temp)&&o.temp>=-45&&o.temp<=55).map(o=>[o.t,o.temp]))}
 const summary=score(s,archive,logs)
 const total=Object.keys(s.data).length
 const paired=Object.keys(s.data).filter(k=>!s.data[k].pairing.reason)
 const observed=paired.filter(k=>Object.keys(s.obs[k]?.v||{}).some(t=>+t>=Date.parse(shift(s.d,-1)+'T00:00:00+08:00')&&+t<Date.parse(s.d+'T00:00:00+08:00'))).length
 const quality={at:s.saved,total,forecast:s.audit.ok,paired:paired.length,observed,damaged:damaged.size}
 const incomplete=s.audit.ok<total||observed<paired.length||damaged.size>0
 const protect=s.audit.ok<Math.ceil(total*.9)||paired.length<Math.ceil(fixed.length*.8)||observed<Math.ceil(paired.length*.8)
 summary.quality=quality
 const recent=Object.fromEntries([1,2,3,4].map(n=>{const d=shift(s.d,-n);return [d,pack(logs[d])]}))
 for(const d of Object.keys(recent))if(damaged.has('log:'+d)&&!Object.values(logs[d]).some(r=>Object.keys(r.points).length))delete recent[d]
 summary.ignored=[...damaged].filter(k=>k.startsWith('log:')&&!recent[k.slice(4)])
 if(!(await call({op:'save',d:s.d,raw:pack(s),logs:recent,summary,protect})).ok)throw Error('Storage failed')
 if(incomplete)console.warn('::warning::Incomplete coverage, scheduled recovery pending')
 if(protect)throw Error('Insufficient comparable coverage')
 console.log('Archive verified')
}catch(e){console.error(/^Archive \d+$/.test(e.message)?e.message:'Verification job incomplete');process.exitCode=1}
