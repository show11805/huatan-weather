import assert from 'node:assert/strict'
import fs from 'node:fs'
const profile=JSON.parse(fs.readFileSync(new URL('./widget20.json',import.meta.url)))
const dir=process.argv[2],html=fs.readFileSync(dir+'/index.html','utf8')
const src=fs.readFileSync(dir+'/'+html.match(/main-[0-9a-f]{16}.js/)[0],'utf8')
const a=src.indexOf('return `// 天氣來信 · Scriptable 22.0'),b=src.indexOf('\n`',a)
assert(a>0&&b>a)
const generate=Function('towns','settings','document',src.slice(a,b+2))
const home='10007080',other='10007010',names={[home]:['花壇鄉'],[other]:['彰化市']}
let make=theme=>generate(names,{install:2,base:home,fixed:home,mode:'fixed'},{documentElement:{dataset:{theme}}})
const AsyncFunction=(async()=>{}).constructor
const pref='weather-letters-141.json',vault='letters19-天氣來信'
let measured=19,held=false,now=Date.now(),candidate,requests=[],fail='',offline=false,checks=0,shown,paired=0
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
 if(path.includes('/obs/'))return {...meta,quality21:{held},data:{StationName:'彰師大',StationId:'A0G720',ObsTime:{DateTime:new Date(now).toISOString()},WeatherElement:{AirTemperature:String(measured)}}}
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
env.args={queryParameters:{place:home,fixed:other,mode:'fixed'}}
now=Date.parse('2026-12-29T14:00:00+08:00')+10*day
measured=24.5
assert.match(await run(true),/24.5°/)
env.args={}
now+=600000;measured=15.1
assert.match(await run(),/24.5°.*舊資料/)
now+=600000;measured=24.3
assert.match(await run(),/24.3°/)
now+=600000;measured=27.6
assert.match(await run(),/27.6°/)
assert.equal(+shown.refreshAfterDate-now,600000)
now+=600000;held=true
assert.match(await run(),/待核對/)
assert.equal(+shown.refreshAfterDate-now,900000)
held=false;now=Date.parse('2027-01-11T03:00:00+08:00')
await run()
assert.equal(+shown.refreshAfterDate-now,1800000)
offline=true;now+=1800000;await run();now+=1800000;await run()
assert.equal(+shown.refreshAfterDate-now,3600000)
assert.equal(paired,1)
console.log('PASS 22.0 spike, recovery, held reading, adaptive refresh and offline backoff')
console.log('PASS 19.x migration, authorization, fixed/follow, fallback, pin, cache, daily opt-in, validation, recovery, offline, dark/light, small/medium')
const cache30='weather-letters-'+other+'.json'
const backup30=JSON.parse(files.get(cache30+'.previous'))
assert(Number.isFinite(backup30.temp))
files.set(cache30,'{"partial":')
now+=600000
const recovered30=await run()
assert(recovered30.includes(backup30.temp+'°')&&recovered30.includes('舊資料'))
assert.equal(keys.get(vault),'existing')
assert.equal(JSON.parse(files.get(pref)).fixed,other)
assert.equal(paired,1)
console.log('PASS interrupted weather cache recovers previous observation without pairing')

// Exercise the same loader with an ephemeral key. Never sign test failures with a production key.
const {generateKeyPairSync,sign}=await import('node:crypto')
const {privateKey,publicKey}=generateKeyPairSync('ed25519')
const testPublic=publicKey.export({format:'der',type:'spki'}).subarray(-32).toString('hex')
const productionPublic=fs.readFileSync(new URL('./widget22.pub',import.meta.url),'utf8').trim()
const original22=make
make=t=>original22(t).replace(productionPublic,testPublic)
const source22=make('white').split('const embedded22={rev:1,run:async function(){\n')[1].split('\n}}\nlet floor22')[0]
function issue22(rev,code=source22){
 return {rev,code,sig:sign(null,Buffer.from('weather-letters/22/'+rev+'/'+code),privateKey).toString('hex')}
}
offline=false
const load22=env.Request.prototype.loadJSON
let offer22=issue22(2),queries22=0
env.Request.prototype.loadJSON=async function(){
 const data=await load22.call(this)
 if(this.headers['X-Letters-Core']){queries22++;data.core22=offer22}
 return data
}
const prefs22=files.get(pref)
now+=day;assert.match(await run(true),/核心 22.0 r1 /)
assert.match(await run(true),/核心 22.0 r2 /)
assert.equal(queries22,1)
offer22={...issue22(3),code:"throw Error('tampered')"}
now+=day;await run(true);assert.match(await run(true),/核心 22.0 r2 /)
offer22=issue22(4,"throw Error('trial')")
now+=day;await run(true);assert.match(await run(true),/核心 22.0 r2 /)
offer22=issue22(5);now+=day;await run(true);assert.match(await run(true),/核心 22.0 r5 /)
offer22=issue22(2);now+=day;await run(true);assert.match(await run(true),/核心 22.0 r5 /)
assert.equal(keys.get(vault),'existing');assert.equal(files.get(pref),prefs22);assert.equal(paired,1)
console.log('PASS 22.0 signed core install, daily checks, tamper, rollback, upgrade and replay')

// A network failure must not suppress the next eligible check for an entire day.
now+=day;offline=true;await run(true);offline=false
const beforeRetry=queries22
offer22=false
now+=1799999;await run(true);assert.equal(queries22,beforeRetry)
now++;await run(true);assert.equal(queries22,beforeRetry+1)
now+=1800001;await run(true);assert.equal(queries22,beforeRetry+1)
assert.equal(keys.get(vault),'existing');assert.equal(files.get(pref),prefs22)
console.log('PASS offline 30 min retry and confirmed daily cooldown')
