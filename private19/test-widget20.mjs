import assert from 'node:assert/strict'
import fs from 'node:fs'
const profile=JSON.parse(fs.readFileSync(new URL('./widget20.json',import.meta.url)))
const dir=process.argv[2],html=fs.readFileSync(dir+'/index.html','utf8')
const src=fs.readFileSync(dir+'/'+html.match(/main-[0-9a-f]{16}.js/)[0],'utf8')
const a=src.indexOf('return `// 天氣來信 · Scriptable 20.0'),b=src.indexOf('\n`',a)
assert(a>0&&b>a)
const generate=Function('towns','settings','document',src.slice(a,b+2))
const home='10007080',other='10007010',names={[home]:['花壇鄉'],[other]:['彰化市']}
const make=theme=>generate(names,{install:2,base:home,fixed:home,mode:'fixed'},{documentElement:{dataset:{theme}}})
const AsyncFunction=(async()=>{}).constructor
const pref='weather-letters-141.json',vault='letters19-天氣來信'
let now=Date.now(),candidate,requests=[],fail='',offline=false,checks=0,shown,paired=0
const keys=new Map([[vault,'existing'],[vault+'-install','1']]),files=new Map()
files.set(pref,JSON.stringify({install:1,base:home,fixed:other,mode:'fixed'}))
const fm={joinPath:(_,p)=>p,documentsDirectory:()=>'',readString:p=>files.get(p),writeString:(p,v)=>{if(fail==='disk'&&p.includes('widget20'))throw Error();files.set(p,v)},remove:p=>files.delete(p)}
class Widget{
 lines=[]
 addText(s){this.lines.push(s);return {}}
 addSpacer(){}
 setPadding(){}
 async presentMedium(){shown=this}
}
const env={ListWidget:Widget,
 Script:{name:()=> '天氣來信',setWidget:w=>shown=w,complete(){}},
 Keychain:{contains:k=>keys.has(k),get:k=>keys.get(k),set:(k,v)=>keys.set(k,v)},
 FileManager:{local:()=>fm},args:{},LinearGradient:class{},Font:{systemFont(){},semiboldSystemFont(){}},
 Color:class{constructor(s){if(s===fail)throw Error('invalid');this.s=s}},
 Date:class extends Date{static now(){return now}},
 Alert:class{addAction(){}async presentAlert(){}},
 Request:class{constructor(url){this.url=url}async loadJSON(){
 const path=new URL(this.url).pathname
 assert.equal(this.headers.Authorization,'Bearer existing')
 requests.push(path)
 if(path==='/pair'){paired++;return {reused:true}}
 if(offline)throw Error()
 const meta=this.headers['X-Letters-Profile']?(checks++,{profile20:candidate}):{}
 if(path==='/now')return {...meta,current:{t:now,temp:24,name:'花壇'}}
 if(path.includes('/obs/'))return {...meta,data:{StationName:'彰師大',StationId:'A0G720',ObsTime:{DateTime:new Date(now).toISOString()},WeatherElement:{AirTemperature:'19'}}}
 return {data:[{ElementName:'溫度',Time:[{DataTime:new Date(now+3600000).toISOString(),ElementValue:[{Temperature:'19'}]}]}]}
 }}
}
const run=async(app=false,theme='white',family='small')=>{
 shown=null;requests=[]
 await new AsyncFunction(...Object.keys(env),'config',make(theme))(...Object.values(env),{runsInWidget:!app,widgetFamily:family})
 assert(shown);return shown.lines.join(' ')
}
const day=86400001
const v=n=>({...profile,revision:profile.revision+n-1,version:'20.0.'+(profile.revision+n-1),white:['#FFFFF'+n,'#FFFFFF']})
candidate=v(2)
assert.match(await run(true),new RegExp('彰化市.*'+v(2).version))
assert.equal(JSON.parse(files.get(pref)).fixed,other)
assert.equal(keys.get(vault),'existing')
assert.equal(checks,1)
assert.match(await run(),/19°/)
assert.equal(requests.length,0)
now+=900000
await run(false,'classic','medium')
assert.equal(checks,1);assert.equal(requests.length,1)
for(const x of [{...v(3),refresh:1},{...v(3),white:['x','y']},{...v(3),schema:4},{...v(3),url:'unknown'},v(1)]){
 now+=day;candidate=x;assert((await run(true)).includes(v(2).version))
}
now+=day;candidate=v(3);fail='#FFFFF3';assert((await run(true)).includes(v(2).version))
now+=day;fail='disk';await run(true);fail='';assert((await run(true)).includes(v(2).version))
now+=day;assert((await run(true)).includes(v(3).version))
files.set('letters-widget20-b.json','bad')
assert((await run(true)).includes(v(2).version))
offline=true;now+=900000;assert.match(await run(),/舊資料/)
assert.equal(paired,1)
offline=false;now+=day;env.args.queryParameters={place:home,fixed:home,mode:'follow'}
env.Location={setAccuracyToKilometer(){},current:async()=>{throw Error('permission denied')}}
assert.match(await run(true),/花壇鄉/)
assert.equal(JSON.parse(files.get(pref)).mode,'follow')
env.args={widgetParameter:'固定'}
assert.match(await run(),/固定/)
assert.equal(paired,1)
console.log('PASS 19.x migration, authorization, fixed/follow, fallback, pin, cache, daily opt-in, validation, recovery, offline, dark/light, small/medium')
