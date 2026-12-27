const {webkit,chromium,devices}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict'),http=require('node:http'),crypto=require('node:crypto')
const dir=process.argv[2]||'../v201/release',html=fs.readFileSync(dir+'/index.html','utf8'),main=html.match(/main-[a-f0-9]{16}.js/)[0]
let v,widget,broken,checks,visits,tag,addr
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,addr),path=u.pathname
 const headers={'Cache-Control':'no-store','X-Letters-Site':v,'X-Letters-Widget':widget}
 const reply=(s,t='application/json',code=200)=>{res.writeHead(code,{...headers,'Content-Type':t+'; charset=utf-8'});res.end(s)}
 if(path==='/version'){checks++;return reply(JSON.stringify({site:v,widget}))}
 if(path==='/sw.js')return reply(fs.readFileSync(dir+'/sw.js','utf8').replaceAll(main,tag).replace(/const name=prefix\+.*?;/,"const name=prefix+'"+v+"';"),'application/javascript')
 if(path==='/settings-access')return reply('{}')
 if(path==='/'){
  if(u.searchParams.get('updated'))visits++
  return reply(html.replaceAll('20.1',v).replaceAll(main,tag),'text/html')
 }
 if(path==='/now'||path.startsWith('/tw/')){
  const file='../v18/fixture-'+path.replaceAll('/','_')+'.json'
  return fs.existsSync(file)?reply(fs.readFileSync(file)):reply('{}','application/json',503)
 }
 if(!/^\/[a-z0-9.-]+$/.test(path))return reply('{}','application/json',404)
 if(path==='/'+tag)return reply(broken?'bad':src,'application/javascript')
 const file=dir+path
 if(!fs.existsSync(file))return reply('{}','application/json',404)
 return reply(fs.readFileSync(file),path.endsWith('js')?'application/javascript':path.endsWith('css')?'text/css':'application/octet-stream')
})
let src
function target(n){v=n;src=fs.readFileSync(dir+'/'+main,'utf8').replaceAll('https://weather-letters.show11805.workers.dev',addr)+'\n// version '+n;tag='main-'+crypto.createHash('sha256').update(src).digest('hex').slice(0,16)+'.js'}
async function run(phone,theme){
 const browser=await(phone?webkit.launch():chromium.launch({channel:'chrome'}))
 try{
 target('20.0');checks=visits=0;broken=false;widget='19.2'
 const p=await browser.newPage({...phone?devices['iPhone 13']:{},viewport:phone?{width:390,height:844}:{width:1440,height:920},deviceScaleFactor:1})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log('page error',e.message.slice(0,150))})
 p.setDefaultTimeout(6500)
 await p.addInitScript(theme=>{
  if(!localStorage.getItem('letters.prefs')){
   localStorage.setItem('huatan.theme5',theme)
   localStorage.setItem('letters.prefs',JSON.stringify({base:'10007080',saved:['10007080','10007010'],recent:[],voice:'warm',start:'fixed',alias:{},nick:'',welcome:false}))
  }
  Date.now=()=>Date.parse('2026-12-27T14:27:00+08:00')
 },theme)
 await p.goto(addr)
 if(!phone)await p.waitForFunction(()=>navigator.serviceWorker.controller!==null)
 await p.waitForSelector('#local6 img.print12')
 await p.waitForTimeout(500)
 assert.equal(checks,0);assert(!await p.isVisible('#news201'))
 await p.click('#sizes summary')
 await p.click('#check201')
 await p.waitForFunction(()=>document.querySelector('#state201').textContent.includes('最新版本'))
 target('20.1')
 await p.evaluate(async()=>letters201.observe(await fetch('/now')))
 await p.waitForTimeout(400)
 assert(!await p.isVisible('#news201'))
 await p.evaluate(()=>document.querySelector('#sizes').open=false)
 await p.waitForSelector('#news201')
 await p.evaluate(()=>document.getElementById('post').showModal())
 await p.waitForSelector('#news201',{state:'hidden'})
 await p.evaluate(()=>document.getElementById('post').close())
 await p.waitForSelector('#news201')
 assert.match(await p.innerText('#version201'),/目前 20.0.*最新 20.1/)
 assert.match(await p.innerText('#more201'),/設定會保留，請放心點立即更新/)
 assert(await p.evaluate(()=>document.querySelector('#news201').getBoundingClientRect().bottom<=document.querySelector('#local6 .vista').getBoundingClientRect().top))
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await p.screenshot({path:'../v201/'+(phone?'phone':'desk')+theme+'.png'})
 await p.click('#later201')
 assert(!await p.isVisible('#news201'))
 await p.evaluate(()=>document.querySelector('#refresh').click())
 await p.waitForTimeout(350)
 assert(!await p.isVisible('#news201'))
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('letters.release.snooze')).until-Date.now()),86400000)
 await p.click('#tabs6 [data-town="10007010"]')
 await p.waitForSelector('#view6')
 await p.click('#sizes summary')
 await p.click('#check201')
 await p.waitForSelector('#news201')
 broken=true
 await p.click('#install201')
 await p.waitForFunction(()=>document.querySelector('#install201').textContent==='重新嘗試')
 assert.equal(visits,0)
 await p.context().setOffline(true)
 await p.evaluate(()=>document.getElementById('install201').click())
 await p.waitForFunction(()=>!document.getElementById('install201').disabled)
 assert.equal(visits,0)
 await p.context().setOffline(false)
 broken=false
 await p.evaluate(()=>{let b=document.querySelector('#install201');b.click();b.click()})
 await p.waitForFunction(()=>document.querySelector('#title201')?.innerText.includes('已更新至 20.1'))
 assert.equal(visits,1)
 assert.equal(await p.getAttribute('#tabs6 .on','data-town'),'10007010')
 assert.equal(await p.getAttribute('html','data-theme'),theme)
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('letters.prefs')).base),'10007080')
 await p.evaluate(()=>{localStorage.setItem('letters.widgetReady180','true');localStorage.setItem('letters.widget.release','19.1')})
 await p.reload()
 await p.waitForFunction(()=>document.querySelector('#install201').textContent==='查看更新')
 await p.click('#install201')
 await p.waitForSelector('#steps14[open]')
 await p.click('#instructions6 .dismiss14')
 await p.reload()
 await p.waitForSelector('#tabs6 .on')
 assert(!await p.isVisible('#news201'))
 assert.deepEqual(errors,[])
 console.log('PASS',phone,theme,'same version, deferred, snooze, manual, corrupt asset, single reload, success, town, theme',checks)
 }finally{await browser.close()}
}
;(async()=>{await new Promise(done=>server.listen(0,'127.0.0.1',done));addr='http://127.0.0.1:'+server.address().port
 for(let phone of [true,false])for(let theme of ['white','classic'])await run(phone,theme)
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close())
