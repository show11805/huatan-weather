(()=>{
 const panel=document.querySelector('details#sizes'),refresh=document.getElementById('btn-refresh')
 if(!panel||!refresh)return
 let task,button
 function clear(){task?.abort();task=null;button?.remove();button=null}
 async function update(){
  clear()
  if(!panel.open||document.hidden)return
  const controller=task=new AbortController(),timer=setTimeout(()=>controller.abort(),5000)
  try{
   const r=await fetch('/settings-access',{cache:'no-store',signal:controller.signal})
   if(!r.ok)return
   const {url}=await r.json()
   if(!url||controller!==task||!panel.open||document.hidden)return
   const target=new URL(url)
   if(target.protocol!=='https:'&&target.hostname!=='localhost')return
   button=document.createElement('button')
   button.type='button';button.id='ownerEntry19'
   button.style.cssText='display:flex;align-items:center;justify-content:center;gap:.6em;min-height:44px;width:100%;letter-spacing:.08em'
   button.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6Z M8 12L11 15L16 9"/></svg>家庭管理中心<span aria-hidden="true">›</span>'
   button.onclick=()=>location.assign(target.href)
   refresh.after(button)
  }catch{}finally{clearTimeout(timer)}
 }
 panel.addEventListener('toggle',update)
 document.addEventListener('visibilitychange',update)
 addEventListener('pagehide',clear)
 addEventListener('pageshow',e=>{if(e.persisted)update()})
 update()
})()
