def tune30(page):
    def edit(a,b):
        nonlocal page
        if a not in page:
            raise ValueError(a)
        page=page.replace(a,b)
    edit("if(r.ok)window.lettersEconomy23=r.headers.get('X-Letters-Economy')==='1'", """if(r.ok&&r.headers.has('X-Letters-Economy')){
    window.level30=Number(r.headers.get('X-Letters-Economy'))||0
    window.lettersEconomy23=window.level30>=3
  }""")
    edit('window.lettersEconomy23||document.hidden||warming175','window.level30>=1||document.hidden||warming175')
    edit('const fresh95=',"""const ttl30=kind=>life95[kind]*60000*(window.level30>=2&&['week','short'].includes(kind)?1.5:1)
 const fresh95=""")
    edit('life95[kind]*60000;', 'ttl30(kind);')
    edit('if(pending91.has(path))',"""if(!force&&window.level30>=4&&kind==='week'&&v?.at>Date.now()-4*3600000&&v.at<=Date.now())return v
   if(pending91.has(path))""")
    edit('const moving175=()=>performance.now()-moved175<(touching22?350:190)','const moving175=()=>performance.now()-moved175<(touching22?350:220)')
    edit('touching22?355:195','touching22?355:225')
    edit('if(t-lastSweep23<300000)return','if(t>=lastSweep23&&t-lastSweep23<300000&&day(t).slice(0,10)===day(lastSweep23).slice(0,10))return')
    edit('const stamp=stamp135()\n   for(const [k,v] of previous135)',"""for(const path of memory.keys()){
     if(memory.size<=36)break
     const k=path.split('/')[1]
     if(k&&k!==active&&k!==prefs.base&&!prefs.saved.includes(k)&&!pending91.has(path))memory.delete(path)
   }
   const stamp=stamp135()
   for(const [k,v] of previous135)""")
    edit('if(!sameMinute||event.persisted){','if(!sameMinute){')
    edit("lastSweep23=t", """if(lastSweep23&&day(t).slice(0,10)!==day(lastSweep23).slice(0,10)){
     previous135.clear();drawings12.clear();art95.clear()
   }
   for(const map of [trust29,waiting29])for(const [k,x] of map){
     if(x.t>t+60000||x.t<t-6*H||map.size>40&&k!==active&&k!==prefs.base&&!prefs.saved.includes(k))map.delete(k)
   }
   lastSweep23=t""")
    edit('const idle20=idle22','const idle20=idle22; if(idle20>=3600000)previous135.clear()')
    edit("const fmt=(v,u)=>v==null?'—':v+u;", "const fmt=(v,u)=>!Number.isFinite(v)||v<0||u==='%'&&v>100?'—':v+u;")
    edit('let x=data?.current;',"""let x=data?.current;
    if(!Array.isArray(data?.history)||data.history.some(row=>!Array.isArray(row)))data={...data,history:[]}
    if(x&&(!Number.isFinite(x.rain)||x.rain<0))data={...data,current:x={...x,rain:null}}""")
    edit('const fallback=!a?.value&&originalAlert;', "const fallback=!a?.value&&originalAlert&&info.day===localDay(now);")
    edit('})):s.value.rain', '})):Array.isArray(s.value?.rain)?s.value.rain:[]')
    edit("if(!force&&Date.now()<next18)return;", "if(!force&&Date.now()<next18&&next18-Date.now()<3600000)return;")
    edit("if(document.hidden||seq!==epoch||k!==active)", "if(document.hidden||seq!==epoch||k!==active||!force&&window.level30>=3)")
    edit("if(memory.size>4)memory.delete(memory.keys().next().value)", "while(memory.size>4)memory.delete([...memory.keys()].find(id=>id!==k&&id!==prefs.base&&!prefs.saved.includes(id))||memory.keys().next().value)")
    edit("if(!memory.has(k)){", "if(memory.size>=4&&!memory.has(k))memory.delete([...memory.keys()].find(id=>id!==prefs.base&&!prefs.saved.includes(id))||memory.keys().next().value);if(!memory.has(k)){")
    edit("if(ready&&$('view6')", "if(ready&&idle22<3600000&&$('view6')")
    edit('id="warning5" role="status"', 'id="warning5" style="min-height:48px" role="status"')
    edit('v.at<prev.at))merged', "v.at<prev.at||name==='air'&&Number.isFinite(prev.value?.t)&&v.value?.t<prev.value.t))merged")
    edit('const blob=await new Promise(resolve=>canvas.toBlob','const dimensions30=canvas.width+\' × \'+canvas.height;const blob=await new Promise(resolve=>canvas.toBlob')
    edit("status.textContent=canvas.width+' × '+canvas.height+",'status.textContent=dimensions30+')
    edit('if(request!==version||!post.open)return;\n      if(!blob)', 'if(request!==version||!post.open){canvas.width=canvas.height=0;return}\n      if(!blob)')
    edit('try{entry=JSON.parse(fm.readString(path))}catch(e){}',"""try{entry=JSON.parse(fm.readString(path))}catch(e){
 try{entry=JSON.parse(fm.readString(path+'.previous'))}catch{}
}""")
    return page
