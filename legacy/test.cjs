const {chromium,webkit,devices}=require('playwright'),assert=require('node:assert/strict'),vm=require('vm'),fs=require('node:fs')
;(async()=>{
const events={},removed=[],nav=[],root='https://show11805.github.io/huatan-weather/'
const self={registration:{scope:root,unregister:async()=>{}},skipWaiting:async()=>{},clients:{claim:async()=>{},matchAll:async()=>[root,root+'?place=10007010','https://show11805.github.io/other/'].map(url=>({url,navigate:u=>nav.push(u)}))},addEventListener:(k,f)=>events[k]=f}
vm.runInNewContext(fs.readFileSync('legacy/sw.js','utf8'),{URL,self,caches:{keys:async()=>['weather-letters-/huatan-weather/-old','weather-letters-/other/-key'],delete:async x=>removed.push(x)}})
await events.activate({waitUntil:p=>p})
assert.equal(nav.length,2);assert.equal(removed.length,1)
for(const mobile of [false,true]){
const b=await(mobile?webkit.launch():chromium.launch({channel:'chrome'}))
try{
const p=await b.newPage(mobile?devices['iPhone 13']:{})
await p.route('**/*',r=>r.request().url().startsWith(root)?r.fulfill({path:'legacy/index.html'}):r.fulfill({body:'new'}))
for(const path of ['','index.html','?place=10007010&x=extra#unused']){
await p.goto(root+path,{waitUntil:'commit'})
await p.waitForURL('https://weather-letters.show11805.workers.dev/'+(path[0]==='?'?'?place=10007010&share=1':''),{timeout:6000})
}
console.log('redirect verification OK',mobile)
}finally{await b.close()}
}
})()
