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
let now=Date.parse('2026-12-27T10:12:00+08:00')
const coords=k=>({latitude:places[k][2],longitude:places[k][3],horizontalAccuracy:200})
let cases=0
async function run({loc=coords(city),param='',sync,offline=false,size='medium',expected=city,calls=1}={}){
 const lines=[],urls=[]
 let count=0,shown,stopped=false,done=false
 class ListWidget{
   addText(s){lines.push(s);return {}}
   setPadding(){}
   addSpacer(){}
   presentMedium(){shown=this}
 }
 const fm={joinPath:(d,f)=>f,documentsDirectory:()=>'',readString:k=>data.get(k),writeString:(k,x)=>data.set(k,x)}
 const Location={setAccuracyToKilometer(){},current(){count++;if(loc==='denied')throw Error('denied');if(loc==='timeout')return new Promise(()=>{});return Promise.resolve(loc)}}
 class Request{
   constructor(url){urls.push(url);this.url=url}
   async loadJSON(){
     if(offline)throw Error('offline')
     if(this.url.endsWith('/now'))return {current:{t:now,sky:'晴',name:'臺中農改',temp:21}}
     if(this.url.includes('/obs/'))return {data:{ObsTime:{DateTime:new Date(now).toISOString()},StationName:'測試',WeatherElement:{AirTemperature:23}}}
     return {data:[]}
   }
 }
 const ctx={ListWidget,Request,Location,Date:class extends Date{static now(){return now}},
   FileManager:{local:()=>fm},args:{widgetParameter:param,queryParameters:sync||{}},
   config:{runsInWidget:!sync,widgetFamily:size},Timer:{schedule(ms,repeat,fn){assert.equal(repeat,false);assert.equal(ms,sync?20000:3500);if(loc==='timeout')fn();return {invalidate(){stopped=true}}}},
   Script:{setWidget:w=>shown=w,complete:()=>done=true},LinearGradient:class{},Color:class{},Font:{systemFont(){},semiboldSystemFont(){}}}
 await runScript.runInNewContext(ctx)
 assert.equal(count,calls)
 assert.equal(stopped,!!calls)
 assert(done)
 assert.equal(+shown.refreshAfterDate,now+1800000)
 assert.equal(new URL(shown.url).searchParams.get('place'),expected)
 assert(lines[0].includes(places[expected][1]))
 assert(urls.length<=(expected===home?1:2))
 for(const url of urls)assert.match(url,/^https:\/\/huatan-now\.show11805\.workers\.dev\/(now|tw\/(obs|short)\/\d{8})$/)
 cases++
 return {lines,urls}
}
const first=await run()
assert.equal(first.urls.length,2)
assert.equal((await run({size:'small'})).urls.length,0)
assert.equal((await run({loc:coords(taipei),expected:taipei})).urls.length,2)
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
assert(!JSON.stringify([...data]).match(/latitude|longitude|horizontalAccuracy/))
for(const k of Object.keys(places))await run({loc:coords(k),expected:k})
console.log(cases,'widget checks passed, including',Object.keys(places).length,'representative points')
