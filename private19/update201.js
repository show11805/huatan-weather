const letters201=(()=>{
 const el=id=>document.getElementById(id)
 const card=el('news201'),panel=el('sizes'),check=el('check201'),state=el('state201'),widget=el('widgetVersion201')
 const later=el('later201'),install=el('install201'),title=el('title201'),sub=el('version201'),more=el('more201'),actions=el('actions201')
 const site=document.querySelector('meta[name="letters-site"]').content,script=widget.textContent
 const valid=v=>typeof v==='string'&&/^\d{1,5}\.\d{1,5}(?:\.\d{1,5})?$/.test(v)
 const rank=v=>v.split('.').reduce((n,x,i)=>n+Number(x)*[1e10,1e5,1][i],0)
 const newer=(v,old)=>valid(v)&&rank(v)>rank(old)
 const hour=3600000,key='letters.release.snooze',once='letters.release.target'
 const widgetKey='letters.widget.release'
 let widgetNotice=false
 try{
  const old=localStorage.getItem(widgetKey)
  widgetNotice=valid(old)&&newer(script,old)&&localStorage.getItem('letters.widgetReady180')==='true'
  if(!widgetNotice)localStorage.setItem(widgetKey,script)
 }catch{}
 let last=0,timer,task,available='',widgetNext='',busy=false,manual=false,muted='',mode='',success='',stage=0,deferred=false
 const blocked=()=>document.hidden||panel.open||!!document.querySelector('dialog[open]')
 const quiet=()=>{
  if(manual)return false
  if(muted===available&&Date.now()<stage)return true
  try{const v=JSON.parse(localStorage.getItem(key));return v?.site===available&&v.until>Date.now()&&v.until<=Date.now()+24*hour}catch{return false}
 }
 function line(text){more.hidden=!text;more.textContent=text}
 function render(){
  if(busy)return
  if(blocked()){card.hidden=true;return}
  if(success){
   title.textContent='已更新至 '+success
   sub.textContent='今天的天氣來信，準備好了。'
   actions.hidden=true;line('');card.hidden=false
   success=''
   setTimeout(()=>{if(actions.hidden){card.hidden=true;render()}},3500)
   return
  }
  if(!available&&widgetNotice){
   try{if(Number(localStorage.getItem('letters.widget.later.'+script))>Date.now()){card.hidden=true;return}}catch{}
   mode='widget'
   title.textContent='iPhone 小工具有新版'
   sub.textContent='最新可用版本 '+script
   line('需要更新時，請在 Scriptable 貼上新版程式。')
   actions.hidden=false;install.textContent='查看更新';card.hidden=false
   return
  }
  if(!available||quiet()){card.hidden=true;return}
  if(!card.hidden&&mode===available)return
  if(!manual&&scrollY>80&&innerWidth<1920){deferred=true;return}
  deferred=false
  mode=available
  title.textContent='天氣來信有新版本了'
  sub.textContent='目前 '+site+'　→　最新 '+available
  line('設定會保留，請放心點立即更新')
  actions.hidden=false;install.textContent='立即更新';card.hidden=false
  if(manual&&innerWidth<1920)card.scrollIntoView({block:'center',behavior:'instant'})
 }
 function stamp(v,w){
  if(!valid(v)||!valid(w))return false
  last=Date.now()
  if(newer(w,script)){
   widgetNext=w;widget.textContent=w
   state.textContent='小工具有新版，可到「iPhone 小工具」查看。'
  }
  if(newer(v,site)&&(!available||newer(v,available)))available=v
  else if(v===site&&available&&!busy){available='';manual=false;card.hidden=true}
  if(available)render()
  return true
 }
 function observe(r){
  if(r.ok)stamp(r.headers.get('X-Letters-Site'),r.headers.get('X-Letters-Widget'))
 }
 function query(){
  if(task)return task
  last=Date.now()
  task=(async()=>{
   const r=await fetch('/version',{cache:'no-store',signal:AbortSignal.timeout(6500)})
   if(!r.ok)throw Error()
   const v=await r.json()
   if(!stamp(v.site,v.widget))throw Error()
  })().finally(()=>{task=null})
  return task
 }
 function schedule(ms,age){
  clearTimeout(timer)
  if(document.hidden)return
  timer=setTimeout(async()=>{
   if(document.hidden)return
   if(navigator.onLine&&!busy&&(!last||Date.now()-last>=age))try{await query()}catch{}
   if(!document.hidden)schedule(hour,hour)
  },ms)
 }
 check.onclick=async()=>{
  if(check.disabled||busy)return
  check.disabled=true;state.textContent='正在檢查…'
  try{
   await query()
   state.textContent=available?'可更新到 '+available:'網站已是最新版本'
   if(widgetNext)state.textContent+='。小工具有新版，可到「iPhone 小工具」查看。'
   if(available&&panel.open){manual=true;panel.open=false;render()}
  }catch{state.textContent='暫時無法檢查，請稍後再試。'}
  finally{check.disabled=false}
 }
 later.onclick=()=>{
  if(busy)return
  if(mode==='widget'){
   widgetNotice=false;card.hidden=true
   try{localStorage.setItem('letters.widget.later.'+script,String(Date.now()+24*hour))}catch{}
   return
  }
  muted=available;stage=Date.now()+24*hour;manual=false
  try{localStorage.setItem(key,JSON.stringify({site:muted,until:stage}))}catch{}
  card.hidden=true
 }
 async function verify(target,signal){
  const r=await fetch('/?verify='+encodeURIComponent(target),{cache:'no-store',signal})
  if(!r.ok||r.redirected)throw Error()
  const html=await r.text()
  if(!html.includes('<meta name="letters-site" content="'+target+'">')||!html.includes('id="body6"')||!html.includes('data-day="'))throw Error()
  const paths=[...new Set(Array.from(html.matchAll(/(?:href|src)="\.\/((?:main|towns|letters)-[a-f0-9]{16}\.(?:js|css))"/g),m=>m[1]))]
  if(paths.length!==3||!['letters-','towns-','main-'].every(p=>paths.some(f=>f.startsWith(p))))throw Error()
  const files=await Promise.all(paths.map(async path=>{
   const a=await fetch('/'+path,{cache:'no-store',signal})
   if(!a.ok||a.redirected)throw Error()
   const bytes=await a.arrayBuffer()
   const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)).slice(0,8),x=>x.toString(16).padStart(2,'0')).join('')
   if(!path.includes('-'+hash+'.'))throw Error()
   return [path,new Response(bytes,{headers:{'Content-Type':path.endsWith('.css')?'text/css':'application/javascript'}})]
  }))
  if(navigator.serviceWorker?.controller&&window.caches){
   const cache=await caches.open('letters-install-'+target)
   await Promise.all(files.map(([p,a])=>cache.put('/'+p,a)))
  }
 }
 install.onclick=async()=>{
  if(mode==='widget'){
   widgetNotice=false;card.hidden=true
   try{localStorage.setItem(widgetKey,script)}catch{}
   el('widget6').click()
   if(el('steps14'))el('steps14').open=true
   return
  }
  if(busy||!available)return
  const target=available,k=WL.active()
  busy=install.disabled=later.disabled=true
  install.textContent='檢查中…';line('正在確認新版檔案，請稍候。')
  try{
   await verify(target,AbortSignal.timeout(15000))
   if(blocked()||!navigator.onLine||WL.active()!==k||target!==available)throw Error()
   const u=new URL('/',location.href)
   u.searchParams.set('place',k);u.searchParams.set('share','1');u.searchParams.set('updated',target)
   try{sessionStorage.setItem(once,target)}catch{}
   install.textContent='更新中…'
   location.replace(u.href)
  }catch{
   busy=install.disabled=later.disabled=false
   install.textContent='重新嘗試'
   line('這次沒更新成功，原本的頁面還能使用。')
   if(blocked())card.hidden=true
  }
 }
 const url=new URL(location.href),target=url.searchParams.get('updated')
 if(target){
  try{
   if(sessionStorage.getItem(once)===target&&site===target)success=target
   if(sessionStorage.getItem(once)===target&&newer(target,site)){
    available=target
    state.textContent='尚未切換至新版，請確認網路後重試。'
   }
   sessionStorage.removeItem(once)
  }catch{}
  url.searchParams.delete('updated');history.replaceState(null,'',url)
 }
 const reconsider=()=>{if(available||success||widgetNotice)render()}
 panel.addEventListener('toggle',reconsider)
 document.addEventListener('close',reconsider,true)
 document.addEventListener('toggle',e=>{if(e.target.tagName==='DIALOG')reconsider()},true)
 addEventListener('storage',e=>{if(e.key===key){manual=false;muted='';render()}})
 addEventListener('scroll',()=>{if(deferred&&scrollY<40){deferred=false;render()}},{passive:true})
 document.addEventListener('visibilitychange',()=>{if(available||success)render();schedule(5000,hour/2)})
 addEventListener('pageshow',e=>{if(e.persisted){busy=install.disabled=later.disabled=false;schedule(5000,hour/2)}reconsider()})
 addEventListener('pagehide',()=>clearTimeout(timer))
 addEventListener('online',()=>schedule(6000,hour/2))
 schedule(6500,hour/2)
 return {observe,pending:()=>busy}
})()
