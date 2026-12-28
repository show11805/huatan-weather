"""Apply after all older template transforms, including on daily builds."""
def tune24(page):
    def edit(a,b):
        nonlocal page
        assert page.count(a)==1,a
        page=page.replace(a,b)
    edit('</head>',"""<style>.degrees,#degree,#age,#stamp,.age62,.wrow,.line80,.reading{font-variant-numeric:tabular-nums}</style></head>""")
    # A page restored from bfcache can receive both events in either order.
    edit("document.addEventListener('visibilitychange',()=>{if(!document.hidden)pair70(active)});","document.addEventListener('wake24',()=>pair70(active));")
    edit("clearTimeout(foreground13)}else restyle13()", "clearTimeout(foreground13)}")
    start=page.index(' let wake23')
    end=page.index(' everyMinute18(',start)
    page=page[:start]+""" let wake24,sequence24=0,lastWake24=-Infinity
 function resume24(event){
   if(event.type==='pageshow'&&!event.persisted)return
   if(document.hidden){clearTimeout(wake24);sequence24++;lastWake24=-Infinity;return}
   if(performance.now()-lastWake24<200)return
   clearTimeout(wake24)
   const run=++sequence24
   wake24=setTimeout(()=>{
     if(document.hidden||sequence24!==run)return
     lastWake24=performance.now()
     const sameMinute=awayAt20&&Date.now()>=awayAt20&&Date.now()-awayAt20<30000&&Math.floor(awayAt20/60000)===Math.floor(Date.now()/60000)
     document.dispatchEvent(new Event('wake24'))
     renew()
     if(!sameMinute||event.persisted){
       const repaint=()=>{if(!document.hidden&&sequence24===run)restyle13()}
       if(moving175())quiet175().then(repaint);else repaint()
     }
   },16)
 }
 addEventListener('pageshow',resume24)
 """+page[end:]
    edit("document.addEventListener('visibilitychange',resumed23)","document.addEventListener('visibilitychange',resume24)")
    edit("document.addEventListener('visibilitychange',checkDay);","document.addEventListener('wake24',checkDay);")
    edit("window.addEventListener('pageshow',checkDay);","")
    start=page.index('  let homeWake23')
    end=page.index('  everyMinute18(()=>update());',start)
    page=page[:start]+"""  document.addEventListener('wake24',()=>update(disconnected&&navigator.onLine))
"""+page[end:]
    edit("if(memory.size>20)memory.delete(memory.keys().next().value)", """if(memory.size>20){
     const pinned=[active,prefs.base,...previous135.keys()]
     memory.delete([...memory.keys()].find(p=>p.includes('/')&&!pinned.includes(p.split('/')[1]))||memory.keys().next().value)
   }""")
    edit('while(previous135.size>cap)previous135.delete(previous135.keys().next().value)',"""while(previous135.size>cap){
       const keys=[...previous135.keys()]
       previous135.delete(keys.find(k=>k!==active&&k!==prefs.base&&!prefs.saved.includes(k))||
         keys.find(k=>k!==active&&k!==prefs.base)||keys[0])
     }""")
    edit('for(const [k,v] of previous135)if(v.stamp!==stamp135())previous135.delete(k)',"""const stamp=stamp135()
   for(const [k,v] of previous135)if(v.stamp!==stamp)previous135.delete(k)""")
    edit('const old=memory.get(path)\n        if(old?.at===v.at&&JSON.stringify(old)===JSON.stringify(v))return old',"""const old=memory.get(path)
        if(old&&JSON.stringify(old.data)===JSON.stringify(v.data)){
          if(old.at===v.at&&JSON.stringify(old)===JSON.stringify(v))return old
          v.data=old.data
        }""")
    edit("if(!force&&liveSnapshot&&!document.hidden&&JSON.stringify(incoming.feeds?.alerts?.value)", "if(!force&&liveSnapshot&&!document.hidden&&JSON.stringify(incoming?.feeds?.alerts?.value)")
    edit('const prior=obs;clearTimeout(update.hide);sync.disabled=true;', 'const previous24=liveSnapshot,offline24=disconnected,prior=obs;clearTimeout(update.hide);sync.disabled=true;')
    edit("inflight=null;ready75();if(!document.hidden&&!WL.isAway())daylight()", """inflight=null;ready75();if(!document.hidden&&!WL.isAway()){
        if(!liveSnapshot||liveSnapshot!==previous24||offline24!==disconnected||renderedHome95===0||Math.floor(renderedHome95/60000)!==Math.floor(Date.now()/60000))daylight()
        else freshness(Date.now())
      }""")
    edit("if(!ok&&liveSnapshot&&incoming.feeds)liveSnapshot.feeds=incoming.feeds;", "if(!ok&&liveSnapshot&&incoming.feeds){liveSnapshot.feeds=incoming.feeds;renderedHome95=0}")
    # compose() renders the cached sky synchronously after restoration.
    edit(" refresh12();warm175()\n let awayAt20"," warm175()\n let awayAt20")
    edit("const save20=()=>{","let saved24=false;const save20=()=>{\n        if(saved24)return;saved24=true")
    return page
