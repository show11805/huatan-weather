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
  return {station,name:names[station],t,temp,gust:num(e.GustInfo?.PeakGustSpeed,0,100),rh:num(e.RelativeHumidity,0,100),wind:num(e.WindSpeed,0,90),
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
    const key=new Request(new URL('/v50'+path,req.url).href);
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
        data={version:'5.0',alarm:alarm?.t,observed:latest?.t,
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


const hour=3600000;
function stamp5(v){
  if(typeof v!=='string')return NaN;
  return Date.parse(v.replace(' ','T')+(/Z|[+-]\d\d:\d\d$/.test(v)?'':'+08:00'));
}
export function alert5(j){
  const a=j.records.location.find(x=>x.locationName==='彰化縣'&&Number(x.geocode)===10007);
  const list=a?.hazardConditions?.hazards;
  if(!Array.isArray(list)||j.success!=='true')throw Error('Incomplete warning response');
  return list.map(x=>{
    const start=stamp5(x.validTime?.startTime),end=stamp5(x.validTime?.endTime);
    if(!x.info?.phenomena||!x.info.significance||!(end>start))throw Error('Warning fields');
    return {label:x.info.phenomena+x.info.significance,start,end};
  });
}
export function forecast5(j,now){
  const town=j.records.Locations.find(x=>x.LocationsName==='彰化縣')?.Location.find(x=>x.LocationName==='花壇鄉');
  const series=name=>town.WeatherElement.find(x=>x.ElementName===name)?.Time||[];
  const points=(name,key)=>new Map(series(name).map(v=>[stamp5(v.DataTime),v.ElementValue[0][key]]));
  const feel=points('體感溫度','ApparentTemperature');
  const hours=[...points('溫度','Temperature')].filter(([t])=>t>now-hour&&t<now+25*hour).map(([t,v])=>({t,temp:num(v,-10,50),feel:num(feel.get(t),-25,65)})).filter(x=>x.temp!=null);
  if(hours.length<6)throw Error('Missing forecast');
  const rain=series('3小時降雨機率').map(x=>({from:stamp5(x.StartTime),to:stamp5(x.EndTime),pop:num(x.ElementValue[0].ProbabilityOfPrecipitation,0,100)})).filter(x=>x.to-x.from===3*hour&&x.to>now&&x.from<now+24*hour&&x.pop!=null);
  return {hours,rain};
}
export function air5(j,t){
  const a=j.find(x=>x.county==='Changhua'&&String(x.id)==='64');
  const v=a?.txt?.match(/^彰化\s+(\d{1,3})(?:\s|\(|$)/);
  if(!v||+v[1]>500)throw Error('Station unavailable');
  return {t,aqi:+v[1]};
}
async function extra5(storage,env){
  const now=Date.now();
  const cache=await storage.get('huatan5')||{};
  const get=async(url,cwa=false)=>{
    const res=await fetch(url,{headers:cwa?{Authorization:env.CWA_API_KEY}:{},signal:AbortSignal.timeout(3800)});
    if(!res.ok)throw Error('Feed status');
    return res.json();
  };
  const cwa=id=>get('https://opendata.cwa.gov.tw/api/v1/rest/datastore/'+id,true);
  let dirty=false;
  async function refresh(name,ttl,fn){
    const last=cache[name]||{};
    if(last.tryAt&&now-last.tryAt<(last.error?5*minute:ttl))return;
    dirty=true;
    try{
      const value=await fn();
      if(name==='air'&&last.value?.t>value.t)throw Error('Older reading');
      cache[name]={value,at:now,tryAt:now};
    }catch{cache[name]={...last,error:true,tryAt:now};console.warn('Feed unavailable',name)}
  }
  await Promise.all([
    refresh('alerts',10*minute,async()=>alert5(await cwa('W-C0033-001?locationName=彰化縣'))),
    refresh('forecast',hour,async()=>forecast5(await cwa('F-D0047-017?LocationName=花壇鄉'),now)),
    refresh('air',15*minute,async()=>{
      for(const t of [now-now%hour,now-now%hour-hour]){
        const code=new Date(t+8*hour).toISOString().slice(0,13).replace(/[-T]/g,'');
        try{return air5(await get('https://airtw.moenv.gov.tw/json/AQI/Taiwan_'+code+'.json'),t)}catch{}
      }
      throw Error('No AQI');
    })
  ]);
  if(dirty)await storage.put('huatan5',cache);
  return cache;
}


export class WeatherClock {
  constructor(ctx,env){this.storage=ctx.storage;this.env=env}
  async arm(){
    const now=Date.now();
    await this.storage.setAlarm(now+300000-now%300000+12000);
  }
  async feeds(){
    if(!this.storage.get)return {};
    if(!this.extras)this.extras=extra5(this.storage,this.env).catch(()=>({})).finally(()=>{this.extras=null});
    return this.extras;
  }
  async load(){
    const extras=this.feeds();
    try{await poll(this.env)}catch{console.warn('CWA failed, retaining readings')}
    const data=await read(this.env.DB,Date.now());
    const feeds=await extras;
    if(data)data.feeds=feeds;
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
    await Promise.all([poll(this.env),this.feeds()]);
    this.cached=null;
    const now=Date.now();
    await db.prepare('INSERT OR REPLACE INTO poll VALUES(2,?)').bind(now).run();
    const latest=await db.prepare("SELECT t FROM readings WHERE station='72G600' ORDER BY t DESC LIMIT 1").first();
    if(!latest||now-latest.t>20*minute)console.warn('Primary observation delayed');
  }
}
