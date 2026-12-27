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
}
