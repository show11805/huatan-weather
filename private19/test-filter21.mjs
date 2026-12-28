import assert from 'node:assert/strict'
import {filter21} from './filter21.mjs'
const m=new Map(),cache={match:async k=>m.get(k)?.clone(),put:async(k,v)=>m.set(k,v)}
const base=Date.parse('2026-12-28T12:00:00+08:00')
for(const home of [true,false]){
 const run=async(offset,temp,station='S1',other={})=>{
  const t=base+offset*60000
  const body=home?{current:{station,t,temp,name:'花壇'},history:[[t,temp]],...other}:{at:t,data:{StationId:station,WeatherElement:{AirTemperature:temp},ObsTime:{DateTime:new Date(t).toISOString()}}}
  const res=await filter21(home?'/now':'/tw/obs/10007010',Response.json(body),cache,'https://example.org',t)
  assert(res.ok)
  const v=await res.json()
  return [home?v.current.temp:v.data.WeatherElement.AirTemperature,v.quality21.held]
 }
 assert.deepEqual(await run(0,24),[24,false])
 assert.deepEqual(await run(10,15),[24,true])
 assert.deepEqual(await run(10,15),[24,true])
 assert.deepEqual(await run(20,15.2),[15.2,false])
 assert.deepEqual(await run(30,18,'S2'),[18,false])
 assert.deepEqual(await run(35,16),[18,true])
 assert.deepEqual(await run(40,16),[16,false])
}
assert.equal(m.size,2)
console.log('PASS shared observation screening for home and regional routes, repeated bad sample and station recovery')
