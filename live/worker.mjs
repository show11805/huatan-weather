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
async function poll(env){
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
  if(!rows.length)throw Error('No valid stations');
  await db.batch([...rows.map(x=>db.prepare('INSERT OR REPLACE INTO readings VALUES(?,?,?)').bind(x.station,x.t,JSON.stringify(x))),
    db.prepare('DELETE FROM readings WHERE t<?').bind(now-7*86400000)]);
}
export default {

  async fetch(req,env){
    if(req.method!=='GET'||new URL(req.url).pathname!=='/now')return new Response(null,{status:404});
    const headers={'Access-Control-Allow-Origin':'https://show11805.github.io','Cache-Control':'no-store'};
    try{
      try{await env.CLOCK.get(env.CLOCK.idFromName('huatan')).fetch('https://internal/start')}catch{console.warn('Clock unavailable')}
      try{await poll(env)}catch{console.warn('Observation unavailable')}
      const now=Date.now();
      const {results}=await env.DB.prepare("SELECT payload FROM readings WHERE station IN ('72G600','C0G910','A0G720') AND t BETWEEN ? AND ? ORDER BY t DESC").bind(now-86400000,now).all();
      const data=choose(results.map(x=>JSON.parse(x.payload)),now);
      if(data)return Response.json(data,{headers});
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
  async fetch(){
    if(await this.storage.getAlarm()===null)await this.arm();
    return new Response('armed');
  }
  async alarm(){
    await this.arm();
    await poll(this.env);
    await this.env.DB.prepare('INSERT OR REPLACE INTO poll VALUES(2,?)').bind(Date.now()).run();
  }
}
