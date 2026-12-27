// Only serve this project's own static files. Never intercept a weather API.
const scope=new URL(self.registration.scope);
const prefix='weather-letters-'+scope.pathname+'-';
const name=prefix+'VERSION10';
const core=/*ASSETS*/[];
const files=core.map(path=>new URL(path,scope).href);
const required=core.filter(path=>!path.startsWith('postcards-')&&!path.startsWith('island-'));
const index=scope.href;
async function storePage(cache,response){
  if(!response.ok||!response.headers.get('content-type')?.includes('text/html'))return;
  const text=await response.clone().text();
  if(!text.includes('data-day="')||!required.every(x=>text.includes(x)))return;
  const prior=await cache.match(index);
  const day=t=>t.match(/data-day="([0-9-]+)"/)?.[1]||'';
  if(prior&&day(await prior.text())>day(text))return;
  await cache.put(index,response)
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(name);
  await cache.addAll(required.map(path=>new URL(path,scope).href));
  const page=await fetch(index,{cache:'no-cache'});
  await storePage(cache,page);
  if(!await cache.match(index))throw Error('Incomplete report');
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key);
  await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==scope.origin)return;
  if(files.includes(url.href)){
    event.respondWith((async()=>{
      const cache=await caches.open(name),prior=await cache.match(req);
      if(prior)return prior;
      const result=await fetch(req);
      if(result.ok)try{await cache.put(req,result.clone())}catch{}
      return result
    })());return
  }
  if(req.mode!=='navigate'||![scope.pathname,scope.pathname+'index.html'].includes(url.pathname))return;
  // A normal return visit may use today's matching app shell on a slow connection.
  // Reload and daily rollover still prefer the server. Never cache API responses.
  const live=fetch(req,{cache:'no-cache'}).catch(()=>null);
  const cache=caches.open(name);
  event.waitUntil(live.then(async response=>{
    if(response?.ok){const copy=response.clone();await storePage(await cache,copy)}
  }).catch(()=>{}));
  event.respondWith((async()=>{
    const saved=await cache.then(c=>c.match(index)).catch(()=>null);
    if(saved&&req.cache!=='reload'&&!url.searchParams.has('daily')){
      const today=new Date(Date.now()+28800000).toISOString().slice(0,10);
      const current=(await saved.clone().text()).includes('data-day="'+today+'"');
      const first=await Promise.race([live,new Promise(done=>setTimeout(()=>done(null),current?150:1100))]);
      if(!first||first.status>=500)return saved;
      return first
    }
    const response=await live;
    return response&&response.status<500?response:(saved||response||Response.error())
  })())
});
