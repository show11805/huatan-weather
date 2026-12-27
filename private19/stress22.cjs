// Local-only performance and continuity check. Run from work/v75 with Playwright.
const {chromium,webkit,devices}=require('playwright')
const fs=require('node:fs'),assert=require('node:assert/strict')
const dir=process.argv[2]||'../v22/prod'
async function run(phone){
 const b=await(phone?webkit.launch():chromium.launch({channel:'chrome'}))
 try{
  const p=await b.newPage({...phone?devices['iPhone 13']:{viewport:{width:1440,height:900}},serviceWorkers:'block'})
  const errors=[],requests=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{
   Date.now=()=>Date.parse('2026-12-27T14:27:00+08:00')
   localStorage.setItem('huatan.theme5','white')
   localStorage.setItem('letters.prefs',JSON.stringify({saved:['10007080','10007010','63000020'],recent:[],base:'10007080',start:'fixed',nick:'',voice:'warm',welcome:false,alias:{}}))
   window.cls20=0
   if(PerformanceObserver.supportedEntryTypes.includes('layout-shift'))new PerformanceObserver(list=>{
    for(const e of list.getEntries())if(!e.hadRecentInput)window.cls20+=e.value
   }).observe({type:'layout-shift',buffered:true})
  })
  await p.route('**/*',async r=>{
   const path=new URL(r.request().url()).pathname
   let f=dir+(path==='/'?'/index.html':path)
   if(path==='/now'||path.startsWith('/tw/')){
    requests.push(path);f='../v18/fixture-'+path.replaceAll('/','_')+'.json'
    await new Promise(done=>setTimeout(done,150))
   }
   await (fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404})).catch(()=>{})
  })
  await p.goto('https://weather-letters.show11805.workers.dev/')
  await p.waitForSelector('#local6 img.print12')
  await p.waitForTimeout(550)
  const base=await p.evaluate(()=>({nodes:document.querySelectorAll('*').length,dom:Math.round(performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd),cls:PerformanceObserver.supportedEntryTypes.includes('layout-shift')?window.cls20:null}))
  const session=phone?null:await p.context().newCDPSession(p)
  async function counts(){
    if(!session)return
    await session.send('HeapProfiler.collectGarbage')
    const c=await session.send('Memory.getDOMCounters')
    const heap=await session.send('Runtime.getHeapUsage')
    return {...c,heapMB:Math.round(heap.usedSize/104857.6)/10}
  }
  console.log("Initial",await counts())
  const stats=await p.evaluate(async()=>{
   const $=s=>document.querySelector(s),frame=()=>new Promise(r=>requestAnimationFrame(()=>r(performance.now())))
   const keys=['10007010','63000020','10007080'],click=[],visual=[],cold=[],heights=[],views=new Set()
   async function until(test){let t=performance.now();while(!test()){await frame();if(performance.now()-t>6000)throw Error('Render timeout '+document.title)}}
   for(let i=0;i<301;i++){
    const k=keys[i%3],home=k===keys[2]
    const start=await frame()
    $('#tabs6 [data-town="'+k+'"]').click()
    click.push(performance.now()-start)
    await until(()=>home?!$('#area6').children.length:$('#view6 .degrees')?.innerText.includes('°'))
    const duration=(await frame())-start
    if(i<3)cold.push(Math.round(duration));else visual.push(duration)
    if(!home){
     await until(()=>!$('#area6').hasAttribute('aria-busy')&&$('#view6 img.print12')?.naturalWidth)
     if(!$('#view6').dataset.art?.startsWith(k+'|'))throw Error('Mismatched art '+k)
     if(i<9)views.add($('#view6'))
    }
    if($('#tabs6 .on').dataset.town!==k)throw Error('Stale selection')
    if(i%3===2)heights.push(document.querySelectorAll('*').length)
   }
   const themeStart=document.documentElement.dataset.theme
   for(let i=0;i<100;i++){
    const old=document.documentElement.dataset.theme
    $('#mode61').click()
    await until(()=>document.documentElement.dataset.theme!==old&&$('#view6').dataset.art.includes('|'+document.documentElement.dataset.theme+'|'))
   }
   if(document.documentElement.dataset.theme!==themeStart)throw Error('Theme drift')
   const frames=[]
   let last=await frame()
   for(let i=0;i<60;i++){scrollTo(0,i*55);const t=await frame();frames.push(t-last);last=t}
   const dist=v=>{v.sort((a,b)=>a-b);return [.50,.95,1].map(q=>Math.round(v[Math.ceil(v.length*q)-1]))}
   return {cold,click:dist(click),nextFrame:dist(visual),frames:dist(frames),warmViews:views.size,growth:heights.at(-1)-heights[0],overflow:document.documentElement.scrollWidth-innerWidth}
  })
  console.log(phone?'WebKit x3':'Chrome',JSON.stringify({...base,...stats,api:requests.length}),errors)
  assert.equal(stats.overflow,0);assert(stats.growth<15);assert.deepEqual(errors,[])
  assert.equal(new Set(requests).size,requests.length)
  assert(stats.warmViews<=3)
  if(base.cls!=null)assert(base.cls<0.05)
  await p.evaluate(()=>scrollTo(0,0))
  await p.waitForTimeout(450)
  const cycle=async()=> {
    await p.evaluate(async()=>{
      const d=document.querySelector('#sizes')
      for(let i=0;i<12;i++){
        d.open=true;d.open=false
        document.querySelector('#post6').click()
        await new Promise(r=>setTimeout(r,45))
        document.querySelector('#dismiss').click()
        Object.defineProperty(document,'hidden',{value:true,configurable:true})
        document.dispatchEvent(new Event('visibilitychange'))
        delete document.hidden
        document.dispatchEvent(new Event('visibilitychange'))
      }
    })
    await p.waitForTimeout(750)
    return counts()
  }
  console.log("12/24 resume & dialogs",await cycle(),await cycle())
  assert.deepEqual(errors,[])
 }finally{await b.close()}
}
run(false).then(()=>run(true)).catch(e=>{console.error(e);process.exitCode=1})
