// Run after python -I export_pages.py <output>. Only local assets and synthetic weather are used.
const {chromium,webkit,devices}=require('playwright')
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const site=process.argv[2],url='https://test.invalid/huatan-weather/'
async function run(phone){
 const b=await (phone?webkit.launch():chromium.launch({channel:'chrome'}))
 try{
 const p=await b.newPage({...phone?devices['iPhone 13']:{viewport:{width:1440,height:930}},serviceWorkers:'block'})
 p.setDefaultTimeout(6500)
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 let slow=true,now=Date.parse('2027-01-10T23:51:00+08:00'),fail=false,delay=0
 await p.clock.setFixedTime(new Date(now))
 await p.addInitScript(()=>{
   if(!localStorage.getItem('letters.prefs')){
     localStorage.setItem('huatan.theme5','white')
     localStorage.setItem('letters.prefs',JSON.stringify({saved:['10007080','10007010','63000020'],recent:[],base:'10007010',start:'fixed',alias:{},nick:'',voice:'warm',welcome:true}))
   }
 })
 await p.route('**/*',async r=>{
   let u=new URL(r.request().url())
   if(u.host==='test.invalid'){
     const f=path.join(site,path.basename(u.pathname.endsWith('/')?'index.html':u.pathname))
     return fs.existsSync(f)?r.fulfill({path:f}):r.abort()
   }
   if(!u.host.endsWith('workers.dev'))return r.abort()
   const [, ,kind,k]=u.pathname.split('/')
   const city=k==='10007010'
   if(slow&&kind==='week')await new Promise(done=>setTimeout(done,1400))
   if(delay&&kind==='obs'&&!city)await new Promise(done=>setTimeout(done,delay))
   if(fail&&['obs','short'].includes(kind))return r.abort()
   const data=kind==='obs'?{StationName:city?'彰師大':'臺北',ObsTime:{DateTime:new Date(now-60000).toISOString()},WeatherElement:{AirTemperature:city?'19.7':'25.4',Weather:'晴'}}:[]
   if(kind==='warnings')data.push(null,{locationName:'彰化縣',hazardConditions:{hazards:[{},{
     info:{phenomena:'強風',significance:'特報'},validTime:{endTime:new Date(now+3600000).toISOString()}
   }]}})
   if(kind==='air')data.push({county:'Changhua',txt:'彰化 42'},null)
   if(kind==='short'||kind==='week')data.push({ElementName:'溫度',Time:[]})
   return r.fulfill({json:{at:now,data},headers:{'access-control-allow-origin':'*'}})
 })
 await p.goto(url)
 const settle=()=>p.waitForSelector('#area6:not([aria-busy]) #view6')
 await p.waitForSelector('#area6[aria-busy] #view6 .degrees',{timeout:4000})
 assert.equal(await p.locator('#view6 .degrees').textContent(),'19.7°')
 assert.match(await p.locator('#area6 .warn6').innerText(),/強風特報/)
 slow=false
 await settle()
 const temp=()=>p.locator('#view6 .degrees').textContent()
 assert.equal(await temp(),'19.7°')
 assert.match(await p.locator('#area6 .warn6').innerText(),/強風特報/)
 assert.match(await p.locator('#aq61').textContent(),/時間待確認/)
 assert.equal(await p.locator('#pair6 option').count(),0)
 await p.waitForTimeout(450)
 await p.reload();await settle();assert.equal(await temp(),'19.7°')
 delay=480
 await p.evaluate(()=>{
   const buttons=document.querySelectorAll('#tabs6 button')
   for(const i of [2,1,2,1])buttons[i].click()
   for(let j=0;j<7;j++)document.querySelector('#mode61').click()
 })
 await settle();await p.waitForTimeout(800)
 assert.equal(await temp(),'19.7°')
 assert.match(await p.locator('#view6').getAttribute('data-art'),/^10007010\|.*\|classic\|/)
 assert(await p.locator('#view6 .print12').evaluate(i=>i.naturalWidth>0))
 await p.evaluate(()=>{
   const bar=document.querySelector('#tabs6'),el=bar.querySelector('button:last-child')
   for(const [type,x] of [['pointerdown',110],['pointermove',40],['pointerup',40]])el.dispatchEvent(new PointerEvent(type,{clientX:x,bubbles:true}))
   el.dispatchEvent(new MouseEvent('click',{detail:1,bubbles:true}))
   document.querySelector('#station61').open=true
   scrollTo(0,240)
 })
 assert.equal(await p.locator('#tabs6 .on').getAttribute('data-town'),'10007010')
 const resume=()=>p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))
 await resume();await p.waitForTimeout(350)
 assert(await p.locator('#station61').evaluate(e=>e.open))
 assert(Math.abs(await p.evaluate(()=>scrollY)-240)<3)
 now+=35*60000;fail=true;await p.clock.setFixedTime(new Date(now))
 await resume();await p.waitForTimeout(700)
 await settle()
 assert.equal(await temp(),'19.7°')
 assert.match(await p.locator('#view6 .reading').innerText(),/上次資料/)
 assert.match(await p.locator('#date61').textContent(),/11/)
 assert.match(await p.locator('#area6 .times6').textContent(),/01:00/)
 fail=false;await p.locator('#refresh6').click();await settle()
 assert.equal(await p.locator('#view6 [data-old]').count(),0)
 await p.locator('#post6').click()
 await p.evaluate(()=>{
   for(const h of [1680,1350,2796,1500])document.querySelector('[data-height="'+h+'"]').click()
 })
 await p.waitForFunction(()=>document.querySelector('#saveCard').href.startsWith('blob:')&&document.querySelector('#saveCard').download.endsWith('-1500.png'))
 await p.click('#dismiss');await p.waitForTimeout(180)
 assert.equal(await p.locator('#saveCard').getAttribute('href'),null)
 assert.deepEqual(errors,[])
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 console.log(phone?'WebKit':'Chrome','cache, races, drag, resume, midnight, outage, recovery, cards passed')
 }finally{await b.close()}
}
run(false).then(()=>run(true)).catch(e=>{console.error(e);process.exitCode=1})
