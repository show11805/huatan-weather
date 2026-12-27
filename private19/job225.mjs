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
 const cold=await bulletins()
 await call({op:'bulletin',cold})
 if(process.env.BULLETIN_ONLY==='true')process.exit(0)
 const {rows,obs}=await call({op:'start'})
 const archive=[],logs={}
 let custom=[]
 for(const {k,v} of rows){
  if(k==='custom')custom=JSON.parse(v)
  else if(k.startsWith('raw:'))archive.push(unpack(v))
  else if(k.startsWith('log:'))logs[k.slice(4)]=unpack(v)
 }
 const s=await collect([...fixed,...custom],day(Date.now()))
 s.bulletin=cold.out
 if(s.audit.ok<1||s.audit.obs<1)throw Error('Coverage unavailable')
 s.obs['10007010']={id:'A0G720',v:Object.fromEntries(obs.filter(o=>Number.isFinite(o.temp)&&o.temp>=-45&&o.temp<=55).map(o=>[o.t,o.temp]))}
 const summary=score(s,archive,logs)
 const recent=Object.fromEntries([1,2,3,4].map(n=>{const d=shift(s.d,-n);return [d,pack(logs[d])]}))
 if(!(await call({op:'save',d:s.d,raw:pack(s),logs:recent,summary})).ok)throw Error('Storage failed')
 console.log('Archive verified')
}catch(e){console.error(/^Archive \d+$/.test(e.message)?e.message:'Verification job incomplete');process.exitCode=1}
