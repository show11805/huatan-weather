import assert from 'node:assert/strict';
import {parse,choose} from './worker.mjs';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
const db=new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));
const now=Date.now(),sample={StationId:'C0G910',StationName:'花壇',ObsTime:{DateTime:new Date(now).toISOString()},WeatherElement:{AirTemperature:'22.3',RelativeHumidity:'78',Now:{Precipitation:'0.0'}}};
let row=parse(sample,now);
assert.equal(row.temp,22.3);
assert.equal(row.rain,0);
assert.equal(row.wind,null);
for(const bad of ['-99','-999','',null,'X',55])assert.equal(parse({...sample,WeatherElement:{AirTemperature:bad}},now),null);
assert.equal(parse(sample,now-1),null);
assert.equal(parse({...sample,StationName:'田中'},now),null);
const other={...row,station:'72G600',name:'臺中農改'};
assert.equal(choose([other,row],now).local.name,'花壇');
assert.equal(choose([other,{...row,t:now-41*60000}],now).current.name,'臺中農改');
assert.deepEqual(choose([row,{...row,t:now-4*3600000}],now).history,[[now,22.3]]);
assert.equal(choose([],now),null);
console.log('Station validation, age, history, schema OK');
import {read,maintain,poll,WeatherClock} from './worker.mjs';
const day=86400000;
let cleanups=0,n=0;
const adapter={prepare(sql){return {bind(...a){
 const stmt=db.prepare(sql);
 return {first:()=>stmt.get(...a),all:()=>{const results=stmt.all(...a);n+=results.length;return {results}},run:()=>{
 if(sql.startsWith('DELETE'))cleanups++;
 return {meta:stmt.run(...a)}}}
},first:()=>db.prepare(sql).get()}},batch:async qs=>qs.map(q=>q.all?q.all():q.run())};

const insert=db.prepare('INSERT INTO readings VALUES(?,?,?)');
for(const station of ['72G600','C0G910','A0G720']){
 for(let t=now;t>=now-7*day;t-=station==='C0G910'?3600000:600000){
   insert.run(station,t,JSON.stringify({...row,station,t,name:station==='72G600'?'臺中農改':station==='A0G720'?'彰師大':'花壇'}));
 }
}
const old=db.prepare('SELECT payload FROM readings WHERE t BETWEEN ? AND ? ORDER BY t DESC').all(now-day,now);
const fresh=await read(adapter,now);
assert.equal(fresh.yesterday,22.3);
delete fresh.yesterday;
assert.deepEqual(fresh,choose(old.map(x=>JSON.parse(x.payload)),now));
db.exec("DELETE FROM readings WHERE station='72G600' AND t="+(now-day));
assert.equal((await read(adapter,now)).yesterday,undefined);
console.log('Returned rows',old.length,n);
assert.match(db.prepare('EXPLAIN QUERY PLAN DELETE FROM readings WHERE t<?').get(now).detail,/readings_time/);
const raw=adapter.prepare;
adapter.prepare=(sql)=>{const obj=raw(sql);return {...obj,bind(...a){const q=obj.bind(...a);return sql.startsWith('SELECT')?q:{run:q.run}}}};
await maintain(adapter,now);await maintain(adapter,now+100);
assert.equal(cleanups,1);
const env={DB:adapter};
globalThis.fetch=async()=>Response.json({records:{Station:[sample]}});
await poll(env);
const before=db.prepare('SELECT total_changes() n').get().n;
db.exec('UPDATE poll SET t=1 WHERE id=1');
await poll(env);
assert.equal(db.prepare('SELECT total_changes() n').get().n-before,2);
let armed;
const clock=new WeatherClock({storage:{setAlarm:x=>armed=x,getAlarm:()=>armed??null}},env);
n=0;
await Promise.all(Array.from({length:10},()=>clock.fetch()));
assert.equal(n,22);
await clock.fetch();assert.equal(n,22);
await clock.alarm();assert.ok(armed>Date.now());
db.exec('UPDATE poll SET t=1 WHERE id=1');
globalThis.fetch=async()=>{throw Error('offline')};
assert.equal((await (await clock.fetch()).json()).current.station,'72G600');
console.log('PASS: index, daily cleanup, dedup, coalescing, alarm, outage');
import worker from './worker.mjs';
let cached;
globalThis.caches={default:{match:()=>cached?.clone(),put:async(k,v)=>{cached=v}}};
env.CLOCK={get:()=>clock,idFromName:x=>x};
const request=new Request('https://example.org/now');
const ctx={waitUntil:p=>p};
const miss=await worker.fetch(request,env,ctx),hit=await worker.fetch(request,env,ctx);
assert.equal(miss.headers.get('X-Huatan-Cache'),'miss');
assert.equal(hit.headers.get('X-Huatan-Cache'),'hit');
assert.deepEqual(await hit.json(),await miss.json());
console.log('PASS: edge cache');
import {alert5,air5,forecast5} from './worker.mjs';
const county=hazards=>({success:'true',records:{location:[{locationName:'彰化縣',geocode:10007,hazardConditions:{hazards}}]}});
assert.deepEqual(alert5(county([])),[]);
assert.throws(()=>alert5(county(null)));
assert.throws(()=>alert5(county([{}])));
assert.throws(()=>alert5({records:{location:[]}}));
assert.throws(()=>air5([],now));
assert.throws(()=>air5([{id:64,county:'Changhua',txt:'彰化 -1'}],now));
assert.equal(air5([{id:64,county:'Changhua',txt:'彰化 81(細懸浮微粒)'}],now).aqi,81);
assert.throws(()=>forecast5({records:{Locations:[]}},now));
console.log('PASS: official empty vs invalid, AQ station and forecast guard');
const start18=now-now%3600000;
const times18=Array.from({length:7},(_,i)=>({DataTime:new Date(start18+i*3600000).toISOString(),ElementValue:[{Temperature:'21'}]}))
const mock18=Time=>({records:{Locations:[{LocationsName:'彰化縣',Location:[{LocationName:'花壇鄉',WeatherElement:[{ElementName:'溫度',Time}]}]}]}})
assert.equal(forecast5(mock18(times18),now).hours.length,7)
assert.throws(()=>forecast5(mock18(times18.filter((_,i)=>i!==3)),now))
cached=null
const health18=await (await worker.fetch(new Request('https://example.org/health'),env,ctx)).json()
assert.equal(health18.version,'18.0')
assert.equal(health18.schema,1)
assert(health18.clockOK)
console.log('PASS: continuous forecast, missing hours, version and heartbeat')
