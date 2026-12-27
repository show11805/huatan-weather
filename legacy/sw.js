// Retire only the old Pages installation, leaving other projects alone.
const root=new URL(self.registration.scope)
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 if(root.pathname!=='/huatan-weather/')return
 for(const name of await caches.keys())if(name.startsWith('weather-letters-'+root.pathname+'-'))await caches.delete(name)
 await self.clients.claim()
 const tabs=await self.clients.matchAll({type:'window'})
 await self.registration.unregister()
 await Promise.allSettled(tabs.map(tab=>{
  const u=new URL(tab.url)
  if(u.origin===root.origin&&[root.pathname,root.pathname+'index.html'].includes(u.pathname))return tab.navigate(tab.url)
 }))
})()))
