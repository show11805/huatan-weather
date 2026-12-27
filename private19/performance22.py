"""Performance changes applied to both the live shell and daily export."""
def tune22(page):
    def edit(a,b):
        nonlocal page
        if page.count(a)!=1: raise ValueError(a)
        page=page.replace(a,b)
    edit('const cap=light18()?1:2','const cap=light18()?1:innerWidth<=850?2:4')
    edit('const limit=light18()?2:innerWidth<=850?4:5','const limit=light18()?1:innerWidth<=850?3:5')
    edit('drawings12.size>(light18()?2:small?4:6)','drawings12.size>(light18()?2:small?3:5)')
    edit('   if(document.hidden){previous135.clear();art95.clear();drawings12.clear()}', '''   if(document.hidden){
     previous135.clear();art95.clear();drawings12.clear()
     clearTimeout(warmTimer175)
   }''')
    edit(' economy80.onchange=()=>{',' economy80.onchange=()=>{if(economy80.checked){previous135.clear();art95.clear();drawings12.clear();clearTimeout(warmTimer175)}')
    edit(' const moving175=()=>performance.now()-moved175<190', ''' let touching22=false,quiet22
 document.addEventListener('touchmove',()=>{touching22=true;moved175=performance.now()},{passive:true})
 for(const name of ['touchend','touchcancel'])document.addEventListener(name,()=>{touching22=false},{passive:true})
 const moving175=()=>performance.now()-moved175<(touching22?350:190)''')
    edit(' function quiet175(){\n   return new Promise(resolve=>{',''' function quiet175(){
   if(document.hidden)return Promise.resolve()
   return quiet22??=new Promise(resolve=>{''')
    edit('if(moving175())return setTimeout(check,200)','if(moving175())return setTimeout(check,Math.max(35,(touching22?355:195)-(performance.now()-moved175)))')
    edit('     else setTimeout(check,65)\n   })','     else setTimeout(check,65)\n   }).finally(()=>{quiet22=null})')
    edit('   const height=k!==home?previous?.getBoundingClientRect().height:0;', '''   const height=k!==home&&!previous135.has(k)?previous?.getBoundingClientRect().height:0;''')
    edit('if(!target||previous135.has(target))return','if(!target||previous135.has(target)||document.hidden||moving175())return')
    edit("   if(!isAway()||document.hidden)return;\n   if(!moving175())restyle13();else quiet175().then(restyle13);\n   age175()", """   if(!isAway()||document.hidden)return;
   const k=active
   const update22=()=>{if(!document.hidden&&isAway()&&active===k){restyle13();age175();tips21()}}
   if(!moving175())update22();else quiet175().then(update22)""")
    edit("   node.parentElement.lastChild.textContent=latest.source+' · '+(minutes?minutes+' 分鐘前':'剛剛更新');", """   const age22=latest.source+' · '+(minutes?minutes+' 分鐘前':'剛剛更新')
   if(node.parentElement.lastChild.textContent!==age22)node.parentElement.lastChild.textContent=age22;""")
    edit("    WL.wind80(local75,x.wind,x.windDir);","    if(!old22||old22.wind!==x.wind||old22.windDir!==x.windDir)WL.wind80(local75,x.wind,x.windDir);")
    edit("    liveSnapshot=data;obs=x.t;renderedHome95=0;", "    const old22=liveSnapshot?.current;liveSnapshot=data;obs=x.t;renderedHome95=0;")
    edit("    const oldValue=degree.textContent,parts=val.split('.');", "    if(degree.textContent!==val+'°'||!degree.querySelector('sup')){const parts=val.split('.');")
    edit("if(oldValue!==val+'°'||!degree.querySelector('sup'))degree.replaceChildren(int,dec,sign);","degree.replaceChildren(int,dec,sign)}")
    edit("        if(!force&&liveSnapshot&&!document.hidden&&!incoming.feeds?.alerts?.value?.length&&!liveSnapshot.feeds?.alerts?.value?.length)await WL.quiet175();", """        if(!force&&liveSnapshot&&!document.hidden&&JSON.stringify(incoming.feeds?.alerts?.value)===JSON.stringify(liveSnapshot.feeds?.alerts?.value))await WL.quiet175();""")
    edit("   const ready=['short','obs','air','warnings','week'].every(kind=>{","""   const idle22=awayAt20?Date.now()-awayAt20:0;awayAt20=0
   const ready=['short','obs','air','warnings','week'].every(kind=>{""")
    edit("   const idle20=awayAt20?Date.now()-awayAt20:0;awayAt20=0","   const idle20=idle22")
    edit("   if(ready&&$('view6')?.dataset.period===String(Math.floor(Date.now()/300000)))return", """   if(ready&&$('view6')?.dataset.period===String(Math.floor(Date.now()/300000))){tips21();return}""")
    edit("  function schedule20(){\n    if(frame20||document.hidden)return","  function schedule20(){\n    if(frame20||document.hidden||WL.isAway())return")
    edit("   const path=kind+(['air','warnings'].includes(kind)?'':'/'+k),ttl=life95[kind]*60000;", """   const path=kind+(['air','warnings'].includes(kind)?'':'/'+k),ttl=life95[kind]*60000;
   clearTimeout(cancelTimers22.get(path));cancelTimers22.delete(path)""")
    edit(' function cancel95(next){',' const cancelTimers22=new Map()\n function cancel95(next){')
    edit('     controller.abort();controllers95.delete(path);pending91.delete(path)',"""     if(cancelTimers22.has(path))continue
     // Reuse an in-flight request on a quick A/B/A reversal. seq still guards every paint.
     const abort=()=>{
       cancelTimers22.delete(path)
       if(controllers95.get(path)!==controller||path.endsWith('/'+active))return
       controller.abort();controllers95.delete(path);pending91.delete(path)
     }
     cancelTimers22.set(path,setTimeout(abort,150))""")
    edit("     if(pending91.get(path)===task){pending91.delete(path);controllers95.delete(path)}", """     if(pending91.get(path)===task){clearTimeout(cancelTimers22.get(path));cancelTimers22.delete(path);pending91.delete(path);controllers95.delete(path)}""")
    edit(" async function prepareTheme20(theme){",""" async function prepareTheme22(theme){
   const tip=document.querySelector(isAway()?'#area6 .memo21':'#local6 .memo21')
   if(!tip||document.hidden)return
   const variant=theme==='white'?'light':'dark'
   const kind=['cold','warm','range','storm'].find(v=>tip.classList.contains(v))
   if(!kind||!('decode' in Image.prototype))return
   const asset=new Image()
   asset.src='/tip-'+kind+'-'+variant+'-22.webp'
   try{await asset.decode()}catch{}
 }
 async function prepareTheme20(theme){""")
    edit(' return {tips21,prepareTheme20,quiet175',' return {tips21,prepareTheme20,prepareTheme22,quiet175')
    edit("Promise.race([WL.prepareTheme20(next),new Promise(r=>timeout=setTimeout(r,150))])","Promise.race([Promise.all([WL.prepareTheme20(next),WL.prepareTheme22(next)]),new Promise(r=>timeout=setTimeout(r,150))])")
    edit("theme5.onchange=()=>{pendingTheme20++;desired20='';applyTheme5()};","""theme5.onchange=()=>{
    pendingTheme20++;desired20=''
    if(['white','classic','paper','deep'].includes(theme5.value)){
      const ticket=pendingTheme20,choice=theme5.value
      desired20=choice
      let timer
      Promise.race([Promise.all([WL.prepareTheme20(choice),WL.prepareTheme22(choice)]),new Promise(r=>timer=setTimeout(r,150))]).finally(()=>{
        clearTimeout(timer)
        if(ticket===pendingTheme20){desired20='';applyTheme5()}
      })
    }else applyTheme5()
  };""")
    # A minute tick may change only the age. Leave the other text nodes intact.
    edit("    stamp.textContent=valid?prefix+", "    const stamp22=valid?prefix+")
    edit("    age.textContent=!valid?", "    if(stamp.textContent!==stamp22)stamp.textContent=stamp22;\n    const elapsed22=!valid?")
    edit("    age.textContent=(disconnected?", "    const age22=(disconnected?")
    edit("+age.textContent;\n    if(!local75", "+elapsed22;\n    if(age.textContent!==age22)age.textContent=age22;\n    if(!local75")
    edit("   if(!isAway())document.dispatchEvent(new Event('homeSelected'));", """   if(!isAway()){
     tips21()
     document.dispatchEvent(new Event('homeSelected'))
   }""")
    edit("   const old=hero.nextElementSibling?.matches('.memo21')?hero.nextElementSibling:null", """   const old=hero.nextElementSibling?.matches('.memo21')?hero.nextElementSibling:null
   if(!away&&!snapshot21&&!old)return""")
    return page
