import fs from 'node:fs';import assert from 'node:assert/strict';import vm from 'node:vm'
const src=fs.readFileSync('template.html','utf8')
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
const {places}=JSON.parse(cut('{"places":',",home='10007080'"))
let now=0,ctx={H:3600000,places,Date:class extends Date{static now(){return now}},get:()=>3,set(){},prefs:{voice:'warm'},sunTimes:()=>[360,1080,(now/60000+480)%1440]}
vm.runInNewContext(cut('const breaks10=','function occasion70('),ctx)
for(let hour of [7,12,15,18,21]){
let all=[]
for(let day=11;day<25;day++){
 now=Date.parse('2027-01-'+day+'T'+String(hour).padStart(2,'0')+':00:00+08:00')
 let t=ctx.note10('10007010','晴')
 assert.equal(t,ctx.note10('10007080','晴'))
 assert(!/警示/.test(ctx.note10('10007080','晴','強風')))
 if(new Date(now+28800000).getUTCDay()%6)all.push(t)
}
console.log(hour,new Set(all).size,all[0],all[5]);assert.equal(new Set(all).size,10)
}
for(let [d,id] of [['01-01',5],['02-06',1],['05-01',9],['06-09',11],['10-10',14],['12-25',0],['12-31',15],['01-03',17],['01-09',4],['01-10',18]]){
 now=Date.parse('2027-'+d+'T20:00:00+08:00');assert.equal(ctx.day12().id,id)
}
let [scene,region]=new Function('places',cut('function landscape12(','function scene(')+';return [landscape12,region12]')(places)
let n=0
for(let k of Object.keys(places))for(let light of [true,false])for(let mobile of [true,false]){
let svg=scene(k,region(k),n%19,light,mobile,360+n%16*60,n%3?'晴':'雨')
assert.ok(svg.endsWith('</svg>')&&!/NaN|undefined|<animate/.test(svg));n++
}
console.log(n,'layouts checked')
for(const k of ['10007080','10007010','10007020'])for(let id=0;id<19;id++){
 const svg=scene(k,region(k),id,true,true,970,'晴')
 const family=k!=='10007020'
 assert.equal(svg.split('data-family="three"').length-1,family?1:0,k+' scene '+id)
 assert.doesNotMatch(svg,/M-24-6Q-37|M-15-7L-16-19|M0 0L-4-66|M0 0L-5-69/)
}
const saved135=new Map()
ctx.get=(k,d)=>saved135.get(k)??d
ctx.set=(k,v)=>saved135.set(k,v)
ctx.prefs.roles={'10007010':['娘家','工作地點'],'10007080':['我們的家']}
now=Date.parse('2027-01-12T08:00:00+08:00')
const line=()=>ctx.note10('10007010','晴',false,24)
const monday=line()
assert.equal(monday,line())
assert.notEqual(monday,ctx.note10('10007080','晴',false,24))
assert.match(ctx.note10('10007010','晴','強風',24),/風/)
now+=86400000
assert.notEqual(monday,line())
now=Date.parse('2027-01-17T20:15:00+08:00')
assert.match(line(),/上班/)
now=Date.parse('2027-12-25T12:10:00+08:00')
assert.equal(ctx.day12().id,0)
assert.equal(line(),ctx.note10('10007080','晴',false,24))
// Daily data refreshes must not invalidate artwork in the same visual period.
const artCtx={...ctx,document:{documentElement:{dataset:{theme:'white'}}},region12:region,
 day:t=>new Date(t+8*3600000).toISOString(),landscape12:scene,day12:()=>({id:16})}
vm.runInNewContext(cut('const drawings12=', 'function print12('),artCtx)
now=Date.parse('2027-04-12T10:24:00+08:00')
const key=()=>artCtx.art13('10007010','晴',true).key
const before=key()
now+=300000
assert.equal(key(),before)
now+=60000
assert.notEqual(key(),before,'10:30 starts midday')
now-=60000
assert.equal(new Set(['晴','多雲','陰','雨','雷雨','強風','霧','寒流'].map(wx=>artCtx.art13('10007010',wx,true).key)).size,8)
const phases=[270,340,470,630,840,1020,1111,1260]
const dayStart=Date.parse('2027-04-12T00:00:00+08:00')
const savedTime=now
assert.equal(new Set(phases.map(m=>{now=dayStart+m*60000;return key()})).size,8)
now=savedTime
assert.notEqual(artCtx.art13('10007010','雨',true).key,before)
assert.notEqual(artCtx.art13('10007010','晴',false).key,before)
artCtx.document.documentElement.dataset.theme='classic'
assert.notEqual(key(),before)
artCtx.document.documentElement.dataset.theme='white'
now+=86400000
assert.notEqual(key(),before)
for(const k of Object.keys(places).slice(0,12))artCtx.view12(k,'晴',true)
assert.ok(vm.runInNewContext('drawings12.size',artCtx)<=6)
for(const [w,h] of [[1080,1350],[1080,1920],[1290,2796],[500,695],[916,563]]){
 const art=scene('10007010',23,0,true,h/w>.91,720,'雨',360,1080,true,h/w)
 assert.match(art,/data-family="three"/)
 assert.ok(!/NaN|undefined|<animate/.test(art))
}

// Edition artwork is selected by Taiwan civil date, even when the card uses a different place.
const local16=(k,date)=>ctx.edition16(k,new Date(date+'T19:00:00Z'))
for(const [place,date,kind] of [
 ['10007080','2027-02-20','bsk'],['10007010','2027-02-20','bagua'],
 ['65000240','2027-02-20','pingxi'],['67000020','2027-02-20','yanshui'],
 ['10007020','2027-06-09','lukang'],['63000020','2027-12-31','tower'],
 ['10016010','2026-07-14','bay'],['10014050','2026-07-10','balloon'],
 ['66000190','2026-11-12','bloom'],['10007080','2027-07-06','jasmine'],
 ['10007130','2027-07-06','grape'],['10007210','2027-01-20','garden']]){
 const ed=local16(place,date)
 assert.equal(ed.local,kind)
 assert.ok(ctx.seal16(ed,'#875634').includes(ed.name))
 for(const mobile of [false,true])for(const light of [false,true])for(const m of [300,390,550,720,860,1060,1170,1350]){
   const svg=scene(place,region(place),ed.art,light,mobile,m,m===390?'雨':'晴',360,1080,light,0,ed)
   assert.ok(svg.includes('data-edition="'+kind+'"'))
   assert.doesNotMatch(svg,/NaN|undefined|<animate|<script/)
 }
}
assert.equal(local16('10016010','2027-07-14').local,'')
assert.equal(local16('10007080','2027-06-09').art,11)
for(let i=0;i<6;i++)assert.equal(local16('10007080','2027-02-'+String(5+i).padStart(2,'0')).spring,i)
now=Date.parse('2027-02-19T15:59:59Z')
assert.equal(ctx.edition16('10007080').local,'')
now+=1000
assert.equal(ctx.edition16('10007080').local,'bsk')
assert.match(ctx.note10('10007080','雨'),/雨|熱湯圓|傘/)
assert.match(ctx.note10('10007080','晴','颱風'),/風|家|平安|屋/)
now+=86400000
assert.equal(ctx.edition16('10007080').local,'')
console.log('12 local editions, 384 scene variants, lunar dates and midnight checks passed')

// Keep reminders practical even when a holiday and a weather alert overlap.
const stamps17=new Set()
for(let county=0;county<22;county++){
 const key=Object.keys(places).find(k=>places[k][0]===county)
 const ed=local16(key,'2027-12-25')
 const seal=ctx.seal16(ed,'#754433')
 assert.ok(seal.includes(places[key][1]))
 stamps17.add(seal.split('<text')[0])
 for(const id of [0,1,2,3,5,6,7,8,9,10,11,12,13,14,15]){
  for(const white of [true,false]){
   const svg=scene(key,region(key),id,white,white,white?740:1160,'晴')
   assert.doesNotMatch(svg,/undefined|NaN|<animate|<script/)
  }
 }
}
assert.equal(stamps17.size,22)
const preachy17=/願你|留給自己|步調|你已經|抱抱自己|人生|你值得|努力的自己|今天的忙|留一點空白|手機放下來/
for(let name of ['template.html','out/report.html','build.py'])assert.ok(!preachy17.test(fs.readFileSync(name,'utf8')),name)
for(const date of ['01-12','02-20','06-09','08-08','09-15','12-25','12-31']){
 for(const hour of [7,12,15,18,21]){
  now=Date.parse('2027-'+date+'T'+String(hour).padStart(2,'0')+':00:00+08:00')
  for(const key of ['10007080','10007010','63000020','65000240','67000020']){
   assert.match(ctx.note10(key,'晴','強風'),/風/)
   assert.match(ctx.note10(key,'大雨'),/雨/)
   assert.doesNotMatch(ctx.note10(key,'晴'),preachy17)
  }
 }
}
console.log('22 stamp motifs, 660 holiday layouts and 175 greeting scenarios checked')
