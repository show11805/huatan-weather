// Run the same Scriptable program that is copied from the widget settings.
// No calls leave this process. Optional argument: a JS file copied from the dialog.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const src=fs.readFileSync('template.html','utf8')
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
const {places}=JSON.parse(cut('{"places":',",home='10007080'"))
const home='10007080',city='10007010',taipei='63000020'
const settings={base:home,fixed:city,mode:'follow'}
const WL={places,ids:Object.keys(places),widgetSettings141:()=>settings}
const make=vm.runInNewContext(cut('function widgetCode141()', "one('#widget6').onclick=")+';widgetCode141',{WL,document:{documentElement:{dataset:{theme:'white'}}}})
const code=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):make()
const runScript=new vm.Script('(async()=>{'+code+'\n})()')
const data=new Map()
const mapName='towns-1140318.json',mapText=fs.readFileSync(mapName,'utf8')
const points=JSON.parse(fs.readFileSync('tests/widget-points.json','utf8'))
let downloads=0
let now=Date.parse('2026-12-27T10:12:00+08:00')
const coords=k=>({latitude:places[k][2],longitude:places[k][3],horizontalAccuracy:200})
let cases=0
async function run({loc=coords(city),param='',sync,offline=false,size='medium',expected=city,calls=1,refined=loc,mapFail=false,legacy=false,manual=false,advance=61000}={}){
 now+=advance
 const lines=[],urls=[]
 let count=0,shown,stopped=false,done=false,alarm
 class ListWidget{
   addText(s){lines.push(s);return {}}
   setPadding(){}
   addSpacer(){}
   presentMedium(){shown=this}
 }
 if(!legacy)ListWidget.prototype.addButton=function(t,opt){this.manual=t;this.action=opt.id}
 const fm={joinPath:(d,f)=>f,documentsDirectory:()=>'',readString:k=>data.get(k),writeString:(k,x)=>data.set(k,x)}
 const Location={
   setAccuracyToKilometer(){},setAccuracyToHundredMeters(){assert.equal(count,1)},
   current(){
     count++
     const result=count===1?loc:refined
     if(result==='denied')throw Error('denied')
     if(result==='rejected')return Promise.reject(Error('no permission'))
     if(result==='timeout')return new Promise(()=>queueMicrotask(alarm))
     if(result==='late')return new Promise(resolve=>{alarm();setTimeout(()=>resolve(coords(city)),10)})
     if(result==='slow')return new Promise(resolve=>setTimeout(()=>resolve(coords(city)),25))
     return Promise.resolve(result)
   }
 }
 class Request{
   constructor(url){if(!url.endsWith(mapName)&&!url.endsWith('/widget-map.json'))urls.push(url);this.url=url}
   async loadString(){
     assert.equal(this.url,'https://show11805.github.io/huatan-weather/'+mapName)
     downloads++;if(mapFail)throw Error('no map')
     return mapText
   }
   async loadJSON(){
     if(offline)throw Error('offline')
     if(this.url.endsWith('/widget-map.json'))return {version:1140318}
     if(this.url.endsWith('/now'))return {current:{t:now,sky:'晴',name:'臺中農改',temp:21}}
     if(this.url.includes('/obs/'))return {data:{ObsTime:{DateTime:new Date(now).toISOString()},StationName:'測試',WeatherElement:{AirTemperature:23}}}
     return {data:[]}
   }
 }
 const ctx={ListWidget,Request,Location,Date:class extends Date{static now(){return now}},
   FileManager:{local:()=>fm},args:{widgetAction:manual?{id:'locate176'}:null,widgetParameter:param,queryParameters:sync||{}},
   config:{runsInWidget:!sync,widgetFamily:size},Timer:{schedule(ms,repeat,fn){assert.equal(repeat,false);assert.equal(ms,sync?20000:3500);alarm=fn;return {invalidate(){stopped=true}}}},
   Script:{setWidget:w=>shown=w,complete:()=>done=true},LinearGradient:class{},Color:class{},Font:{systemFont(){},semiboldSystemFont(){}}}
 await runScript.runInNewContext(ctx)
 assert.equal(count,calls)
 if(shown.manual)assert.equal(shown.action,'locate176')
 assert.equal(stopped,!!calls)
 assert(done)
 assert.equal(+shown.refreshAfterDate,now+1800000)
 assert.equal(new URL(shown.url).searchParams.get('place'),expected)
 assert(lines[0].includes(places[expected][1]))
 assert(urls.length<=(expected===home?1:2))
 for(const url of urls)assert.match(url,/^https:\/\/huatan-now\.show11805\.workers\.dev\/(now|tw\/(obs|short)\/\d{8})$/)
 cases++
 return {lines,urls,manual:shown.manual}
}
await run({param:'固定',calls:0})
assert.equal(downloads,0)
assert.match((await run({mapFail:true,expected:home,calls:0})).lines[1],/地圖待下載/)
await run({expected:home,calls:0})
assert.equal(downloads,1)
const first=await run({manual:true})
await run({calls:0,advance:15000})
await run({calls:1,advance:5000,manual:true})
assert.equal(first.manual,'重新定位')
assert.equal((await run({legacy:true})).manual,undefined)
const pos=(latitude,longitude=120.530, horizontalAccuracy=15)=>({latitude,longitude,horizontalAccuracy})
for(const [y,x,expected] of [[24.02499,120.53723,home],[24.07857,120.54887,city],[24.054,120.53,city],[24.056,120.53,city],[24.055,120.57,home],[24.050,120.53,home]]){
 await run({loc:pos(y,x),expected})
}
const jitter=await run({loc:pos(24.052,120.53,750),refined:pos(24.052),calls:2,expected:home})
assert.match(jitter.lines[1],/交界附近/)
await run({loc:pos(24.051,120.53,850),calls:1,expected:home})
await run({loc:pos(24.051,120.53,850),refined:pos(24.054),calls:2,expected:city,manual:true})
await run({loc:pos(24.05183),expected:city})
await run({loc:pos(24.050),expected:home})
now+=46*60000
await run({loc:pos(24.052),expected:city})
assert.equal(downloads,2)
await run({loc:'slow'})
await run({loc:'rejected',expected:home,manual:true,advance:3000})
await run({loc:'denied',expected:home,advance:3000})
await run({loc:'late',expected:home})
await run({loc:pos(24.02499,120.53723),expected:home})
await run({loc:pos(24.052,120.53,500),refined:'timeout',manual:true,calls:2,expected:home})
await run({loc:pos(24.052,120.53,500),refined:'rejected',manual:true,calls:2,expected:home})
await run({loc:pos(24.052,120.53,500),refined:pos(24.054),advance:301000,calls:2})
await run({loc:pos(24.054),param:'固定',calls:0})
await run({loc:pos(24.054),manual:true})
assert.equal(downloads,2)

data.clear();downloads=0
const fresh=await run()
assert.equal(fresh.urls.length,2)
assert.equal((await run({size:'small'})).urls.length,0)
assert.match((await run({loc:pos(...points[taipei]),refined:null,calls:2,expected:home})).lines[1],/待確認/)
assert.equal((await run({loc:pos(...points[taipei]),manual:true,calls:2,expected:taipei})).urls.length,2)
assert.match((await run({loc:'timeout',expected:home})).lines[1],/逾時/)
assert.match((await run({loc:'denied',expected:home})).lines[1],/權限/)
data.delete('letters-near-176.json')
for(const loc of ['denied','timeout',null,{}, {...coords(city),horizontalAccuracy:-1},{...coords(city),horizontalAccuracy:5100},{...coords(city),latitude:0}, {...coords(city),longitude:NaN}]){
 const fallback=await run({loc,expected:home})
 assert.match(fallback.lines[1],/預設/)
 assert.match(fallback.lines[2],/21°/)
}
await run({param:'固定',calls:0})
await run({sync:{place:home,fixed:city,mode:'fixed'},calls:0})
await run({param:'跟著我',calls:0})
await run({sync:{place:city,mode:'follow',fixed:home},loc:'denied'})
await run({param:'固定',calls:0,expected:home})
await run({loc:'timeout'})
await run({sync:{place:'invalid',mode:'fixed'}})
now+=31*60000
assert.match((await run({offline:true})).lines.join(''),/舊資料/)
now+=6*3600000
assert.match((await run({offline:true})).lines.join(''),/待更新/)
assert(!JSON.stringify([...data].filter(([k])=>k!==mapName)).match(/latitude|longitude|horizontalAccuracy/))
assert.equal(Object.keys(points).length,368)
for(const k of Object.keys(places)){
 data.delete('letters-near-176.json')
 await run({loc:pos(...points[k]),expected:k})
}
assert.equal(downloads,1)
console.log(cases,'widget checks passed, including 368 interior points and bidirectional boundary tests')
