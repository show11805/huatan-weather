"""Private weather site runtime refinements, applied before content hashing."""
def tune(page):
    def edit(old,new):
        nonlocal page
        if page.count(old)!=1:
            raise ValueError('Expected one runtime match: '+old[:70])
        page=page.replace(old,new)
    page=page.replace('WEATHER LETTERS 19.0','WEATHER LETTERS 20.0').replace('Weather Letters 19.0','Weather Letters 20.0')
    edit('</head>',"""<style>
#body6 :is(.row6,.times6,.age62,.hours5,#tempSpan,.stamp,.day61,.live-stat){font-variant-numeric:tabular-nums}
#top .vista .reading{contain:layout}
#body6 #top :is(.vista button,#tabs6 button,#mode61,#makeCard,#sizes>summary):active,
#body6 dialog :is(button,a):active{opacity:.76}
#body6 :is(#copy14,#renew192,#refresh6,#refresh):disabled{cursor:progress;opacity:.65}
#body6 #area6 .end62{content-visibility:auto;contain-intrinsic-size:auto 225px}
@media(max-width:850px){
#body6 #area6 .forecast20:not(:focus-within){content-visibility:auto;contain-intrinsic-size:auto 610px}
#body6 #top .vista img.print12{contain:paint}
}
#body6 #offline20{margin:8px auto;font-size:14px;line-height:1.65;text-align:center}
</style></head>""")
    edit('<div class="block6"><h2>未來七天','<div class="block6 forecast20"><h2>未來七天')
    # A hidden SVG fallback does not need hundreds of leaves at startup.
    edit("  one('#fern90').innerHTML=WL.grove90(90315,267)+WL.grove90(777,277,true);","""  function backup20(){
    const fern=one('#fern90')
    if(!fern.childElementCount)fern.innerHTML=WL.grove90(90315,267)+WL.grove90(777,277,true)
  }
  if(!one('#local6 .print12')&&!WL.isAway())backup20()
  document.addEventListener('error',e=>{
    if(e.target?.matches?.('#local6 img.print12')){backup20();e.target.remove()}
  },true)""")
    edit("im.className='print12';im.src=view12(home","im.className='print12';im.fetchPriority='high';im.src=view12(home")
    edit('previous135=null;', 'previous135=new Map();')
    edit("if(!target||previous135?.key.startsWith(target+'|'))return","if(!target||previous135.has(target))return")
    edit('target=[prefs.base,...prefs.saved].find(t=>t!==active&&t!==home&&places[t]&&recent95().includes(t))',"""const held20=recent95()
       target=[prefs.base,...prefs.recent,...prefs.saved].find(t=>t!==active&&t!==home&&places[t]&&held20.includes(t)&&!previous135.has(t))""")
    edit("const prev=previous135\n","const prev=previous135.get(active)\n   previous135.delete(active)\n")
    edit("   previous135=null\n","   last85=active\n")
    edit("     $('area6').replaceChildren();paint();load();return", "     $('area6').replaceChildren();if(!resume135())paint();load();return")
    edit("latest.air===data.air;", "(latest.air??null)===(data.air??null);")
    edit("if(!['s','e','w','air','alerts','sourceTime','base','temp','wx'].every(key=>prev.reading[key]===latest[key]))return false", "if(!['s','e','w','air','alerts','sourceTime','base','temp','wx'].every(key=>(prev.reading[key]??null)===(latest[key]??null)))return false")
    edit("   $('area6').replaceChildren(prev.fragment)", """   $('area6').replaceChildren(prev.fragment)
   refresh80();age175()""")
    edit("     previous135={fragment,key,reading:latest,stamp:stamps135.get(view)}","""     previous135.delete(active)
     previous135.set(active,{fragment,key,reading:latest,stamp:stamps135.get(view)})
     const cap=light18()?1:2
     while(previous135.size>cap)previous135.delete(previous135.keys().next().value)""")
    edit("const stamps135=new WeakMap()","""const stamps135=new WeakMap()
 addEventListener('pagehide',()=>{previous135.clear();drawings12.clear();art95.clear();clearTimeout(warmTimer175)})
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){previous135.clear();art95.clear();drawings12.clear()}
 })""")
    edit("if(drawings12.size>6)", "if(drawings12.size>(light18()?2:small?4:6))")
    edit("if(!document.hidden&&active===k&&art13(target", "if(!document.hidden&&!moving175()&&active===k&&art13(target")
    # Merge redundant swaps requested by concurrent observations and theme changes.
    edit("function swap135(box,im,key,k,wx,small){","""const swapping20=new WeakMap()
function swap135(box,im,key,k,wx,small){
 if(swapping20.get(box)===key)return""")
    edit(" next.decode().then(()=>place(next),()=>{if(next.naturalWidth)place(next)})",""" swapping20.set(box,key)
 next.decode().then(()=>place(next),()=>{if(next.naturalWidth)place(next)}).finally(()=>{
   if(swapping20.get(box)===key)swapping20.delete(box)
 })""")
    edit(' return {quiet175,edition16',""" async function prepareTheme20(theme){
   const k=active,wx=k===home?homeWx12:latest.wx||'',small=innerWidth<=850
   const spec=art13(k,wx,small,theme)
   if(art95.has(spec.key)||document.hidden)return
   const img=new Image()
   img.alt='';img.className='print12';img.decoding='async'
   img.src=view12(k,wx,small,spec)
   try{await img.decode()}catch{return}
   if(k===active&&!document.hidden&&document.documentElement.dataset.theme!==theme)cacheArt175(spec.key,img)
 }
 return {prepareTheme20,quiet175,edition16""")
    edit("  one('#mode61').onclick=()=>{","""  let pendingTheme20=0,desired20=''
  one('#mode61').onclick=async ()=>{""")
    edit("    const pale=['white','paper'].includes(document.documentElement.dataset.theme);\n    let choice;", """    const ticket=++pendingTheme20
    const pale=['white','paper'].includes(desired20||document.documentElement.dataset.theme);
    let choice;""")
    edit("    theme5.value=options.includes(choice)?choice:options[0];applyTheme5()", """    const next=desired20=options.includes(choice)?choice:options[0]
    let timeout
    try{
      if(next!==document.documentElement.dataset.theme)await Promise.race([WL.prepareTheme20(next),new Promise(r=>timeout=setTimeout(r,150))])
    }finally{
      clearTimeout(timeout)
      if(ticket===pendingTheme20){desired20='';theme5.value=next;applyTheme5()}
    }""")
    edit("theme5.onchange=applyTheme5;", "theme5.onchange=()=>{pendingTheme20++;desired20='';applyTheme5()};")
    # Start warnings and live observations first. Avoid starting work for skipped towns.
    edit("await Promise.all(['obs','short','warnings','air','week'].map(async kind=>received(kind,await feed(kind,k,force))));","""await Promise.all(['warnings','obs','short','air','week'].map(async kind=>{
     if(!force&&(kind==='week'||kind==='air')&&!fresh95(kind,memory.get(path18(kind,k)))){
       await new Promise(resolve=>setTimeout(resolve,kind==='week'?95:35))
       if(!current())return
     }
     received(kind,await feed(kind,k,force))
   }));""")
    edit("/tw/'+path,{signal:ctrl.signal}","/tw/'+path,{signal:ctrl.signal,priority:kind==='week'?'low':kind==='warnings'?'high':'auto'}")
    edit("     if(!r.ok)return null;v=await r.json();","""     if(r.status===401||r.status===403){access20(true);return null}
     if(!r.ok)return null
     access20(false);v=await r.json();""")
    edit("        if(!r.ok)throw Error();\n        const incoming", """        if(r.status===401||r.status===403)access20(true)
        if(!r.ok)throw Error();
        access20(false)
        const incoming""")
    edit('const WL=(()=>{',"""let blocked20=false
function access20(denied){
 if(blocked20===denied)return
 blocked20=denied
 const el=document.getElementById('offline20')||document.createElement('div')
 el.id='offline20';el.setAttribute('role','status')
 el.textContent=denied?'裝置授權需確認，請重新開啟天氣來信。':''
 if(denied)document.getElementById('top').prepend(el)
 else el.remove()
}
const WL=(()=>{""")
    edit("      if(Date.now()-v.at<ttl+90000){","""      if(Date.now()-v.at<ttl+90000){
        const saved20=memory.get(path)
        if(saved20&&saved20.at>v.at&&fresh95(kind,saved20))return saved20""")
    edit("},urgent?0:partial?130:65)", "},urgent?0:partial?130:arriving?16:65)")
    # Wait for a quiet frame before nonurgent background updates, never for alerts.
    edit("   draw();\n   quiet175().then(()=>{if(current())persist95(k)});","""   if(document.hidden&&!force&&!arriving&&data.warnings===latest.alerts){
     area.removeAttribute('aria-busy')
     const view=$('view6')
     if(view)view.dataset.period=''
     return
   }
   draw();
   quiet175().then(()=>{if(current()&&!document.hidden)persist95(k)});""")
    edit("  function locate(){","""  const nav20=one('nav'),anchors20=links.map(a=>one(a.hash))
  let offsets20=null,frame20=0,back20=null
  function schedule20(){
    if(frame20||document.hidden)return
    frame20=requestAnimationFrame(()=>{frame20=0;locate();back20?.()})
  }
  function invalidate20(){offsets20=null;schedule20()}
  if(window.ResizeObserver){
    const ro=new ResizeObserver(invalidate20)
    for(const el of [document.body,one('#local6'),nav20,...anchors20])if(el)ro.observe(el)
  }
  document.addEventListener('toggle',invalidate20,true)
  document.addEventListener('homeSelected',invalidate20)
  addEventListener('pageshow',invalidate20)
  function locate(){""")
    start=page.index("    const nav=one('nav');if(WL.isAway()")
    end=page.index('  locate();',start)
    page=page[:start]+"""    if(WL.isAway())return
    if(!offsets20||!window.ResizeObserver){
      const y=window.scrollY
      offsets20={visible:nav20.getClientRects().length,points:anchors20.map(el=>el.getBoundingClientRect().top+y),
        same:one('#today').offsetTop===one('#tomorrow').offsetTop}
    }
    if(!offsets20.visible)return
    const y=window.scrollY
    const read=Math.min(1,Math.max(0,y/Math.max(1,document.documentElement.scrollHeight-innerHeight))).toFixed(3)
    let current
    for(let i=0;i<links.length;i++)if(offsets20.points[i]<y+120)current=links[i]
    if(current===links[1]&&offsets20.same&&activeDay!=='tomorrow')current=links[0]
    if(nav20.style.getPropertyValue('--read')!==read)nav20.style.setProperty('--read',read)
    links.forEach(a=>{if((a===current)!==a.hasAttribute('aria-current'))a===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current')})
  }
  addEventListener('scroll',schedule20,{passive:true})
  let navWidth175=innerWidth
  addEventListener('resize',()=>{if(navWidth175!==innerWidth){navWidth175=innerWidth;invalidate20()}else schedule20()})
"""+page[end:]
    edit("  addEventListener('scroll',toggleBack,{passive:true});toggleBack();", "  back20=toggleBack;toggleBack();")
    edit("    one('#week .wd')?.classList.toggle('today',!stale);restore18();","    one('#week .wd')?.classList.toggle('today',!stale);restore18();invalidate20();")
    edit("if(!WL.isAway())daylight()\n  });\n\n  // Forecast numbers", """if(!WL.isAway()&&(!renderedHome95||Math.floor(renderedHome95/60000)!==Math.floor(Date.now()/60000)))daylight()
    invalidate20()
  });

  // Forecast numbers""")
    edit("foreground13=setTimeout(()=>{if(!ask10", """const idle20=awayAt20?Date.now()-awayAt20:0;awayAt20=0
   foreground13=setTimeout(()=>{if(!ask10""")
    edit("!$('area6').hasAttribute('aria-busy'))load()},90)", "!$('area6').hasAttribute('aria-busy'))load()},idle20>=900000?0:idle20>=300000?35:90)")
    edit(" const renew=()=>{if(!ask10",""" let awayAt20=0
 document.addEventListener('visibilitychange',()=>{if(document.hidden)awayAt20=Date.now()})
 const renew=()=>{if(!ask10""")
    edit("window.addEventListener('connected18',()=>{retry18.clear();renew()})","""window.addEventListener('connected18',()=>{
   retry18.clear()
   if(!isAway()||document.hidden)return
   const retry=()=>{if(isAway()&&!document.hidden)renew()}
   if($('area6').hasAttribute('aria-busy'))Promise.allSettled([...pending91.values()]).then(()=>setTimeout(retry,100))
   else retry()
 })""")
    edit("if(!restore)try{localStorage.setItem(cacheKey,JSON.stringify(data))}catch{}", """if(!restore){
      const save20=()=>{
        removeEventListener('pagehide',save20)
        if(liveSnapshot===data)try{localStorage.setItem(cacheKey,JSON.stringify(data))}catch{}
      }
      if(document.hidden)save20();else {addEventListener('pagehide',save20,{once:true});WL.quiet175().then(save20)}
    }""")
    edit("        for(const btn of formats){", """        for(const btn of formats){
          if(document.hidden||!post.open||request!==version)break
          await WL.quiet175()""")
    edit("      mini.width=mini.height=0;", "      mini.width=mini.height=0;canvas.width=canvas.height=0;")
    return page
