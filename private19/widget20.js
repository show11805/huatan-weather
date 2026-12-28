// Only bounded display data is accepted. Never load executable updates.
const defaults20=__PROFILE20__
const paths20=['a','b'].map(k=>fm.joinPath(fm.documentsDirectory(),'letters-widget20-'+k+'.json'))
function valid20(x){
 const int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b
 const text=(s,max)=>typeof s==='string'&&s.trim()&&s.length<=max&&![...s].some(c=>c.charCodeAt(0)<32||c.charCodeAt(0)===127)
 const arr=(a,n,ok)=>Array.isArray(a)&&a.length===n&&a.every(ok)
 const color=s=>typeof s==='string'&&s.length===7&&s[0]==='#'&&[...s.slice(1)].every(c=>'0123456789abcdefABCDEF'.includes(c))
 const bright=s=>[1,3,5].reduce((n,i,j)=>n+parseInt(s.slice(i,i+2),16)*[.299,.587,.114][j],0)
 return x&&x.schema===1&&Object.keys(x).length===Object.keys(defaults20).length&&int(x.revision,1,999999)&&x.version==='20.0.'+x.revision&&
 [x.day,x.night].every(a=>arr(a,2,s=>color(s)&&bright(s)<112))&&arr(x.white,2,s=>color(s)&&bright(s)>210)&&
 arr(x.size,2,n=>int(n,20,29))&&x.size[0]<=24&&x.size[1]>=24&&int(x.pad,10,14)&&int(x.refresh,15,30)&&int(x.retry,30,60)&&int(x.forecast,2,4)&&
 [x.dayNote,x.nightNote].every(a=>arr(a,2,s=>text(s,16)))&&[x.rainNote,x.hotNote,x.coldNote].every(s=>text(s,16))&&arr(x.icons,3,s=>text(s,2))
}
function read20(path){
 try{
  const v=JSON.parse(fm.readString(path))
  if(valid20(v.profile)&&Number.isFinite(v.at)&&v.at>0)return {...v,path}
 }catch{}
}
const slots20=paths20.map(read20).filter(Boolean).sort((a,b)=>b.profile.revision-a.profile.revision||b.at-a.at)
const prior20=slots20.find(v=>v.profile.revision>=defaults20.revision)
const stable20=prior20?.profile||defaults20
const checkFile20=fm.joinPath(fm.documentsDirectory(),'letters-check20.json')
let last20=0
try{last20=Number(fm.readString(checkFile20))}catch{}
const due20=!(last20<=now&&last20>now-24*hour)
let next20=null,asked20=false
async function fetchFeed(route){
 try{
  const req=privateRequest(baseURL+route)
  req.timeoutInterval=6
  const ask=due20&&!asked20&&(route==='now'||route.startsWith('tw/obs/'))
  if(ask){
   asked20=true
   req.headers={...req.headers,'X-Letters-Profile':'1'}
   try{fm.writeString(checkFile20,String(now))}catch{}
  }
  const data=await req.loadJSON()
  if(ask&&valid20(data?.profile20)&&data.profile20.revision>stable20.revision)next20=data.profile20
  return data
 }catch{return null}
}
function save20(profile){
 if(profile!==next20)return
 const path=paths20.find(p=>p!==prior20?.path)
 try{
  fm.writeString(path,JSON.stringify({at:now,profile}))
  if(JSON.stringify(read20(path)?.profile)!==JSON.stringify(profile))throw Error('write')
 }catch{try{fm.remove(path)}catch{}}
}
