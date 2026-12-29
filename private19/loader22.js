const light22=LIGHT22
const fs22=FileManager.local(),path22=k=>fs22.joinPath(fs22.documentsDirectory(),'wl22-'+encodeURIComponent(Script.name())+'-'+k+'.json')
function read22(k){try{return JSON.parse(fs22.readString(path22(k)))}catch{return null}}
function write22(k,x){try{const s=JSON.stringify(x);fs22.writeString(path22(k),s);return fs22.readString(path22(k))===s}catch{return false}}
function trusted22(x){
 if(!x||!Number.isSafeInteger(x.rev)||x.rev<=1||x.rev>999999||typeof x.code!=='string'||!x.code.length||x.code.length>100000||typeof x.sig!=='string'||!/^[a-f0-9]{128}$/.test(x.sig))return false
 try{
  const module={exports:{}},require=undefined
  NACL22
  const bytes=s=>Uint8Array.from(s.match(/../g),h=>parseInt(h,16))
  const msg=encodeURIComponent('weather-letters/22/'+x.rev+'/'+x.code).replace(/%([A-F0-9]{2})/g,(_,v)=>String.fromCharCode(parseInt(v,16)))
  return module.exports.sign.detached.verify(Uint8Array.from(msg,c=>c.charCodeAt(0)),bytes(x.sig),bytes('PUBLIC22'))
 }catch{return false}
}
const marker22=read22('state')||{},last22=read22('check')
let candidate22=null,asked22=false,staged22=0
const embedded22={rev:1,run:async function(){
CORE22
}}
let floor22=1
try{if(Keychain.contains(vault+'-core22'))floor22=Number(Keychain.get(vault+'-core22'))||1}catch{}
const slots22=['a','b'].map(slot=>({slot,data:read22(slot)})).filter(x=>trusted22(x.data)).sort((a,b)=>b.data.rev-a.data.rev)
const stable22=slots22.find(x=>x.data.rev===floor22)
const attempted22=read22('trial')
const trial22=slots22.find(x=>x.data.rev!==attempted22&&x.data.rev>floor22&&x.data.rev!==(marker22.failed||0))
const now22=Date.now()
function request22(req,route){
 if(asked22||!(route==='now'||route.startsWith('tw/obs/'))||last22>now22-86400000&&last22<=now22)return
 asked22=true
 // Reserve a 30 minute retry window until the server acknowledges this check.
 if(!write22('check',now22-86400000+1800000))return
 req.headers={...req.headers,'X-Letters-Ack':'1','X-Letters-Core':String(stable22?floor22:1)}
 return true
}
let selected22
async function execute22(item){
 selected22=item?.data.rev||1
 if(!item)return embedded22.run()
 const run=eval('(async function(){'+item.data.code+'\\n})')
 if(await run()!==true)throw Error('incomplete')
}
let done22=false
if(trial22&&write22('trial',trial22.data.rev)){
 try{
  await execute22(trial22);done22=true
  Keychain.set(vault+'-core22',String(selected22));floor22=selected22
  write22('trial',0)
 }catch{write22('state',{failed:trial22.data.rev})}
}
if(!done22){
 if(stable22){
  try{await execute22(stable22);done22=true}catch{}
 }
 if(!done22)await execute22(null)
}
function settle22(){
 if(!asked22)return
 if(candidate22===false){write22('check',now22);return}
 if(candidate22&&!trial22&&candidate22.rev>=floor22&&(!stable22||candidate22.rev>floor22)&&candidate22.rev!==marker22.failed&&candidate22.rev!==attempted22&&trusted22(candidate22)){
 const target=slots22.find(x=>x.data.rev===floor22)?.slot==='a'?'b':'a'
 if(write22(target,candidate22)){
  staged22=candidate22.rev
  write22('check',now22)
 }
 }
}
if(!staged22)settle22()
Script.complete()
