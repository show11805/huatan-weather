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
  const live=fetch(req,{cache:'no-cache'});
  event.waitUntil(live.then(response=>{const copy=response.clone();return caches.open(name).then(cache=>storePage(cache,copy))}).catch(()=>{}));
  event.respondWith((async()=>{
    let response;
    try{response=await live;if(response.ok||response.status<500)return response}catch{}
    const saved=await (await caches.open(name)).match(index);
    return saved||response||Response.error()
  })())
});
