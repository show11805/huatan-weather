import fs from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const html=fs.readFileSync('_daily/index.html')
const day=html.toString().match(/data-day="([0-9-]+)"/)[1]
const url=new URL(process.env.ACTIONS_ID_TOKEN_REQUEST_URL)
url.searchParams.set('audience','weather-letters-'+createHash('sha256').update(html).digest('hex'))
const auth=await fetch(url,{headers:{Authorization:'Bearer '+process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN},redirect:'error'})
assert(auth.ok)
const {value}=await auth.json()
assert(value)
for(let i=0;i<3;i++){
 try{
  const r=await fetch('https://weather-letters.show11812.workers.dev/daily-publish',{method:'POST',body:html,redirect:'error',headers:{Authorization:'Bearer '+value},signal:AbortSignal.timeout(45000)})
  if(r.status===409)throw Error('Daily upload HTTP 409 '+(await r.text()).slice(0,150))
  assert(r.ok,'Daily upload HTTP '+r.status)
  const result=await r.json()
  console.log(result)
  assert.equal(result.stamp,day)
  assert.equal(day,new Date(Date.now()+28800000).toISOString().slice(0,10))
  console.log('Verified Taiwan daily edition',day)
  assert(result.checks.health&&result.checks.now)
  for(const path of ['now','health','tw/obs/10007010','tw/short/10007010']){
   const denied=await fetch('https://huatan-now.show11812.workers.dev/'+path,{redirect:'manual',signal:AbortSignal.timeout(10000)})
   assert([403,404].includes(denied.status),'Unexpected public feed status '+denied.status)
  }
  for(const [route,ok] of Object.entries(result.checks))if(!ok)console.log('::warning::Check forecast '+route)
  break
 }catch(e){if(i===2)throw e;await new Promise(resolve=>setTimeout(resolve,10000))}
}
