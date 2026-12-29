import assert from 'node:assert/strict'
import fs from 'node:fs'
const site='https://show11805.github.io/huatan-weather/'
for(let i=0;i<10;i++){
 try{
  for(const file of ['index.html','sw.js']){
   const r=await fetch(site+file+'?version='+process.env.GITHUB_SHA,{signal:AbortSignal.timeout(10000)})
   assert(r.ok)
   assert.equal((await r.text()).trim(),fs.readFileSync('legacy/'+file,'utf8').trim())
  }
  assert.equal((await fetch('https://weather-letters.show11812.workers.dev/',{redirect:'manual'})).status,403)
  console.log('Redirect, worker retirement and private access verified')
  break
 }catch(e){if(i===9)throw e;await new Promise(resolve=>setTimeout(resolve,8000))}
}
