import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
const dir=process.argv[2]
const read=f=>readFileSync(join(dir,f),'utf8')
const html=read('index.html'),js=read(html.match(/main-[a-f0-9]{16}\.js/)[0])
const css=html+read(html.match(/letters-[a-f0-9]{16}\.css/)[0])
function part(a,b){
 const i=js.indexOf(a),j=js.indexOf(b,i+1)
 assert(i>=0&&j>i,'Missing release code '+a)
 return js.slice(i,j)
}
const H=3600000,t=Date.parse('2026-12-28T06:00:00+08:00')
const [turn,clean,comfort]=Function('H',part(' function turns24',' function tips21(')+';return [turns24,salutation274,comfort273]')(H)
const verse=Function('liveSnapshot','warn','sunset','rise',part('function liveVerse(m)','let previousLive175')+';return liveVerse(360)')
const wetDays=Function('list',part('const wet=list.filter',',dry=list.filter')+';return wet')
const letter=Function('comfort273',`const D=86400000,H=3600000,prefs={},esc=String,locationName=()=>'花壇',stamp=()=>'',md25=()=>'',cities=['彰化縣'],places={10007080:[0,'花壇鄉']};`+part('  function letter(x)','  function open()')+';return letter')(comfort)
const art=Function('card',part('const [,context,title,line,value,say]=card','if(old?.dataset.key===stamp)')+'const el={dataset:{}};'+part('el.className=\'memo21','const icon=kind===')+'return el')
for(const theme of ['light','dark'])for(const kind of ['cold','warm']){
 const prefix=theme==='light'?'[data-theme=white] ':''
 assert(css.includes(prefix+'.memo21.'+kind+'{--scene:url("/tip-'+kind+'-'+theme+'-22.webp")'),theme+' '+kind+' scene')
}
assert(css.includes('.memo21[data-band="mild"]'))
assert(js.includes('salutation274(poemText,greeting())')&&js.includes('WL.salutation274(words.textContent'))
for(const h of ['早安','午安','下午好','傍晚好','晚上好','晚安','夜深了']){
 for(const line of [h+'，今天辛苦啦。','今天辛苦啦，'+h+'。'])assert.equal(clean(line,h+'，小瑞。'),'今天辛苦啦。')
}
let n=0
for(const temp of [12,15,16,18,19,20,21,22,23,26,27,28,30,34,36]){
 const tone=temp<=12?'很冷':temp<16?'偏冷':temp<20?'偏涼':temp<23?'微涼':temp<27?'舒適':temp<30?'偏暖':temp<34?'有點熱':'很熱'
 assert.equal(comfort(temp),tone)
 for(const pop of [49,50,51,69,70]){
  const day={t,lo:temp,hi:temp,tag:'週一',ready:true,pop}
  const weekly=letter({k:'10007080',days:[day],list:[day],hot:day,low:day,wet:wetDays([day]),dry:[],changes:[],day:t,no:1})
  assert(weekly.includes('低溫約 '+temp+'°C')&&weekly.includes('白天高溫約 '+temp+'°C'))
  assert.equal(weekly.includes('<dt>帶傘日</dt><dd>週一'),pop>=50)
  assert.equal(/傘帶|傘放/.test(weekly),pop>=50)
  const home=verse({current:{temp,t:Date.now()}},false,1080,360)
  if(temp<20)assert.match(home,/冷|涼/)
  if(temp>=30)assert.match(home,/熱/)
  for(const d of [-4.5,4.5]){
   const c=turn([{t:t+H,temp}],[{from:t,to:t+3*H,pop}],t,'10007080',{temp:temp-d,t},[])
   const label=[temp,pop,d].join('/')
   assert(c,label)
   const text=c.join('')
   assert.equal(c[0]==='rain',pop>=70,label)
   assert.equal(text.includes('帶把傘'),pop>50,label)
   assert.equal(text.includes('摺疊傘'),pop===50,label)
   assert.equal(text.includes('傘'),pop>=50,label)
   if(pop<70){
    assert.equal(c[4],temp+'°C',label)
    assert(c[1].includes(d>0?'高約 4.5':'低約 4.5'),label)
    const el=art(c)
    assert.equal(el.className,temp<23?'memo21 cold':'memo21 warm',label)
    assert.equal(el.dataset.band==='mild',temp>=20&&temp<27,label)
   }
   if(temp<23)assert.doesNotMatch(home+text+weekly,/偏暖|很熱|有點熱|穿短袖|穿輕便一點/,label)
   if(temp>=30)assert.doesNotMatch(home+text+weekly,/偏涼|微涼|外套|天冷|變冷/,label)
   n++
  }
 }
}
console.log('PASS packaged greetings, reminders, weekly letters and light/dark artwork',n)
