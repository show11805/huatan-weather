import fs from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const base='https://example.org/weather/'
const today=new Date(Date.now()+28800000).toISOString().slice(0,10)
const html=(label,day=today)=>new Response('<body data-day="'+day+'">'+label,{headers:{'Content-Type':'text/html'}})
let saved,fetcher,handler,puts=0
const cache={match:async()=>saved?.clone(),put:async(k,r)=>{puts++;saved=r}}
vm.runInNewContext(fs.readFileSync('offline.js','utf8'),{
 self:{registration:{scope:base},addEventListener:(k,f)=>{if(k==='fetch')handler=f}},
 caches:{open:async()=>cache},URL,Response,fetch:(...args)=>fetcher(...args),setTimeout,Promise
})
function visit(url=base,mode='navigate',policy='default'){
 let promise,background
 handler({request:{method:'GET',url,mode,cache:policy},waitUntil:p=>background=p,respondWith:p=>promise=p})
 return {promise,background}
}
assert.equal(visit('https://example.org/other/').promise,undefined)
assert.equal(visit('https://api.example.org/now').promise,undefined)
assert.equal(visit(base+'towns-1140318.json','cors').promise,undefined)
saved=html('cached')
let finish
fetcher=()=>new Promise(done=>finish=done)
const first=visit()
assert.match(await (await first.promise).text(),/cached/)
finish(html('new'))
await first.background
assert.match(await saved.clone().text(),/new/)
fetcher=async()=>{throw Error('offline')}
assert.match(await (await visit().promise).text(),/new/)
fetcher=async()=>html('expired','2020-01-01')
await visit().background
assert.equal(puts,1)
fetcher=async()=>html('fresh')
assert.match(await (await visit(base+'?daily='+today).promise).text(),/fresh/)
console.log('Slow navigation, offline fallback, date guard and origin isolation OK')
