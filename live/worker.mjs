const names={C0G910:'花壇','72G600':'臺中農改',A0G720:'彰師大'};
const minute=60000;
function num(v,min,max){
  if(v==null||String(v).trim()===''||!Number.isFinite(+v)||+v<min||+v>max)return null;
  return +v;
}
export function parse(s,now){
  const station=s.StationId,t=Date.parse(s.ObsTime?.DateTime),e=s.WeatherElement||{};
  const temp=num(e.AirTemperature,-10,50);
  if(!Object.hasOwn(names,station)||s.StationName!==names[station]||temp===null||!(t<=now&&now-t<86400000))return null;
  const extreme=e.DailyExtreme||{};
  return {station,name:names[station],t,temp,rh:num(e.RelativeHumidity,0,100),wind:num(e.WindSpeed,0,90),
    rain:num(e.Now?.Precipitation,0,3000),high:num(extreme.DailyHigh?.TemperatureInfo?.AirTemperature,temp,50),
    low:num(extreme.DailyLow?.TemperatureInfo?.AirTemperature,-10,temp),
    sky:/^[\u4e00-\u9fff]{1,12}$/.test(e.Weather)&&!/(未知|無資料|不明)/.test(e.Weather)?e.Weather:null};
}
export function choose(rows,now){
  const latest=Object.keys(names).map(id=>rows.find(x=>x.station===id)).filter(Boolean);
  const local=latest.find(x=>x.station==='C0G910');
  const current=latest.find(x=>x.station==='72G600'&&now-x.t<=40*minute)||latest.find(x=>x.station==='A0G720'&&now-x.t<=40*minute)||rows[0];
  if(!current)return null;
  return {current,local,history:rows.filter(x=>x.station===current.station&&current.t-x.t<=180*minute).reverse().map(x=>[x.t,x.temp])};
}
export async function poll(env){
  const db=env.DB,now=Date.now();
  const lease=await db.prepare('INSERT INTO poll VALUES(1,?) ON CONFLICT(id) DO UPDATE SET t=excluded.t WHERE poll.t<?').bind(now,now-115000).run();
  if(!lease.meta.changes)return;
  async function source(id,stations){
    const url='https://opendata.cwa.gov.tw/api/v1/rest/datastore/'+id+'?StationId='+stations;
    const response=await fetch(url,{headers:{Authorization:env.CWA_API_KEY},signal:AbortSignal.timeout(5000)});
    if(!response.ok)throw Error('CWA '+response.status);
    return (await response.json()).records.Station.map(s=>parse(s,Date.now())).filter(Boolean);
  }
  const batches=await Promise.allSettled([source('O-A0001-001','C0G910'),source('O-A0003-001','C0G910,72G600,A0G720')]);
  const rows=batches.flatMap(r=>r.value||[]);
  if(batches.some(r=>!r.value?.length))console.warn('CWA partial or missing');
  if(!rows.length)throw Error('No valid stations');
  const unique=new Map(rows.map(x=>[x.station+'-'+x.t,x]));
  await db.batch([...unique.values()].map(x=>db.prepare(
    'INSERT INTO readings VALUES(?,?,?) ON CONFLICT(station,t) DO UPDATE SET payload=excluded.payload WHERE readings.payload<>excluded.payload'
  ).bind(x.station,x.t,JSON.stringify(x))));
}

export async function maintain(db,now){
  const day=Math.floor((now+8*3600000)/86400000);
  const last=await db.prepare('SELECT t FROM poll WHERE id=3').first();
  if(!last||last.t<day){
    await db.batch([db.prepare('DELETE FROM readings WHERE t<?').bind(now-7*86400000),
      db.prepare('INSERT OR REPLACE INTO poll VALUES(3,?)').bind(day)]);
  }
}

export async function read(db,now){
  const latest=await db.batch(Object.keys(names).map(id=>db.prepare(
    'SELECT payload FROM readings WHERE station=? AND t BETWEEN ? AND ? ORDER BY t DESC LIMIT 1'
  ).bind(id,now-86400000,now)));
  const rows=latest.flatMap(r=>r.results.map(x=>JSON.parse(x.payload))).sort((a,b)=>b.t-a.t);
  const data=choose(rows,now);
  if(!data)return null;
  const {station,t}=data.current;
  const history=await db.prepare("SELECT t,json_extract(payload,'$.temp') AS temp FROM readings WHERE station=? AND t BETWEEN ? AND ? ORDER BY t LIMIT 19").bind(station,t-180*minute,t).all();
  data.history=history.results.map(r=>[r.t,r.temp]);
  const yesterday=await db.prepare("SELECT json_extract(payload,'$.temp') AS temp FROM readings WHERE station=? AND t=?").bind(station,t-86400000).first();
  if(yesterday&&Number.isFinite(yesterday.temp))data.yesterday=yesterday.temp;
  return data;
}

const headers={'Access-Control-Allow-Origin':'https://show11805.github.io','Cache-Control':'no-store'};
export default {
  async fetch(req,env,ctx){
    const path=new URL(req.url).pathname;
    if(req.method!=='GET'||!['/now','/health'].includes(path))return new Response(null,{status:404});
    const key=new Request(new URL('/v45'+path,req.url).href);
    const cache=caches.default;
    try{
      const hit=await cache.match(key);
      if(hit)return new Response(hit.body,{status:hit.status,headers:{...headers,'Content-Type':'application/json','X-Huatan-Cache':'hit'}});
    }catch{}
    try{
      const db=env.DB;
      const clock=env.CLOCK.get(env.CLOCK.idFromName('huatan'));
      let data;
      if(path==='/health'){
        const now=Date.now();
        const alarm=await db.prepare('SELECT t FROM poll WHERE id=2').first();
        const latest=await db.prepare('SELECT t FROM readings WHERE station=? ORDER BY t DESC LIMIT 1').bind('72G600').first();
        data={version:'4.5',alarm:alarm?.t,observed:latest?.t,
          clockOK:!!alarm&&now-alarm.t<11*minute,fresh:!!latest&&now-latest.t<20*minute};
      }else{
        try{
          const shared=await clock.fetch('https://internal/now');
          if(shared.ok)data=await shared.json();
        }catch{console.warn('Clock unavailable')}
        if(!data){
          try{await poll(env)}catch{console.warn('Observation unavailable')}
          data=await read(db,Date.now());
        }
      }
      if(data){
        ctx.waitUntil(cache.put(key,Response.json(data,{headers:{'Cache-Control':'public, max-age=30'}})).catch(()=>{}));
        return Response.json(data,{headers:{...headers,'X-Huatan-Cache':'miss'}});
      }
    }catch{console.warn('Storage unavailable')}
    return Response.json({error:'unavailable'},{status:503,headers});
  }
};

export class WeatherClock {
  constructor(ctx,env){this.storage=ctx.storage;this.env=env}
  async arm(){
    const now=Date.now();
    await this.storage.setAlarm(now+300000-now%300000+12000);
  }
  async load(){
    try{await poll(this.env)}catch{console.warn('CWA failed, retaining readings')}
    const data=await read(this.env.DB,Date.now());
    if(data)this.cached={data,until:Date.now()+30000};
    return data;
  }
  async fetch(){
    if(this.cached?.until>Date.now())return Response.json(this.cached.data);
    if(await this.storage.getAlarm()===null)await this.arm();
    if(!this.pending)this.pending=this.load().finally(()=>{this.pending=null});
    return Response.json(await this.pending);
  }
  async alarm(){
    await this.arm();
    const db=this.env.DB;
    await maintain(db,Date.now());
    await poll(this.env);
    this.cached=null;
    const now=Date.now();
    await db.prepare('INSERT OR REPLACE INTO poll VALUES(2,?)').bind(now).run();
    const latest=await db.prepare("SELECT t FROM readings WHERE station='72G600' ORDER BY t DESC LIMIT 1").first();
    if(!latest||now-latest.t>20*minute)console.warn('Primary observation delayed');
  }
}
