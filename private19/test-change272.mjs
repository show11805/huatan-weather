import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const H=3600000,now=Date.parse('2026-12-28T12:00:00+08:00')
const db=new Map()
const source=readFileSync(new URL('./tips21.js',import.meta.url),'utf8')
const [change,warn]=Function('H','get','set',source.slice(source.indexOf(' function care273'),source.indexOf(' function tips21('))+readFileSync(new URL('./change272.js',import.meta.url),'utf8')+';return [change272,warning272]')(H,k=>db.get(k),(k,v)=>db.set(k,v))
const rows=a=>a.map((temp,i)=>({t:now+(i+1)*H,temp}))
const rain=pop=>[{from:now,to:now+3*H,pop}]
const run=(k,v,p=10,c,at=now)=>change(k,at,rows(v),rain(p),now,c)
for(const [i,n] of [2.9,3,-3].entries()){
 assert.equal(run(i,[22],10,null,now-H),null)
 const card=run(i,[22+n])
 assert.equal(!!card,Math.abs(n)>=3)
 if(card)assert.equal(card[0],n>0?'warm':'cold')
}
const umbrella=['rain','傘','時段','機率','50%','傘帶著']
run('rain',[25],20,null,now-H)
assert.match(run('rain',[25],50,umbrella)[1],/20% 升到 50%/)
assert.equal(run('rain',[25],50,['storm'])[0],'storm')
assert.equal(run('other',[25],50,umbrella),umbrella)
run('early',[25,25,25,25,20],10,null,now-H)
assert.match(run('early',[25,20,20,20,20])[2],/提早約 3/)
assert.equal(run('early',[20],10,null,now-H),null)
const alert=(at,label)=>warn('a',{at},label?[{label,start:now-H,end:now+H}]:[],now)
assert.equal(alert(now-3*H,''),'')
assert.equal(alert(now-2*H,'大雨特報'),'新增警特報')
assert.equal(alert(now-H,'豪雨特報'),'警特報升級')
assert.equal(alert(now,''),'')
console.log('PASS revisions, rain, earlier cooling, stale data, isolation, typhoon, warning escalation and removal')

const base=['cold','比現在低約 4.5°C','轉涼','傍晚','20°C','帶外套']
run('both',[27],10,null,now-H)
const both=run('both',[20],10,base)
assert.equal(both[1],base[1]);assert.doesNotMatch(both[5],/°C/)
assert.equal(run('both',[20],10,umbrella),umbrella)
const official=['rain','氣象署 · 寒流']
assert.equal(run('rain',[25],50,official),official)
assert.equal(run('both',[20],10,base,now-H),base)
assert.equal(change('expired',now-14*H,rows([30]),[],now,null),null)
assert.equal(run('expired',[20],10,null),null)
console.log('PASS one temperature difference, high rain, official priority, previous edition expiry')
const text=readFileSync(new URL('./tips21.js',import.meta.url),'utf8')
const turns=Function('H',text.slice(text.indexOf(' function turns24'),text.indexOf(' function tips21('))+';return turns24')(H)
let checks=0
for(const h of [1,6,11,15,19,22])for(const temp of [10,16,19,22,26,29,30,34,36])for(const sign of [-1,1])for(const pop of [0,50,70]){
 const t=now+(h-12)*H
 const current={t,temp,high:temp+(sign<0?4.5:0),low:temp-(sign>0?4.5:0)}
 const from=t-h%3*H
 const c=turns([],[{from,to:from+3*H,pop}],t,'10007010',current,[])
 assert(c)
 if(pop===70)assert.equal(c[0],'rain')
 else {assert.match(c[1],/小叮嚀/);assert.equal(c[4],temp+'°C')}
 assert.doesNotMatch(c[5],/晚點|氣溫會回升|暖了就能脫|傍晚/)
 if(temp>=30)assert.doesNotMatch(c.join(''),/外套|偏涼|涼不少/)
 if(temp<20)assert.doesNotMatch(c.join(''),/回暖|暖了|偏暖|熱起來|短袖/)
 if(temp<=16)assert.doesNotMatch(c[5],/短袖|脫/)
 checks++
}
console.log('PASS observed language',checks)
const clean=Function(source.slice(source.indexOf(' function salutation274'),source.indexOf(' function tips21('))+';return salutation274')()
assert.equal(clean('晚安，今天辛苦你了。','晚安，瑞諺。'),'今天辛苦你了。')
assert.equal(clean('今天辛苦啦，晚安。','晚安。'),'今天辛苦啦。')
for(const d of [4.4,4.5,4.6])for(const sign of [-1,1]){
 const t=now+H,temp=20+sign*d
 const c=turns([{t,temp}],[],now,'66000230',{t:now,temp:20},[])
 assert.equal(!!c,d>=4.5)
 if(c)assert.equal(c[4],Number(temp.toFixed(1))+'°C')
}
const advice=Function('H','hm',source.slice(source.indexOf(' function advice21'),source.indexOf(' function tips21('))+';return advice21')(H,()=> '20:00')
const night=now+8*H
const card=advice([{t:night,temp:18}],[],now+5*H,'66000230',{[night-24*H]:12})
assert.equal(card[4],'18°C')
assert.doesNotMatch(card.join(''),/昨天|6°C/)
console.log('PASS Wuri 18 C, greetings, 4.4/4.5/4.6')

let n28=0
for(const h of [0,5,9,12,15,17,19,21])for(const t of [9,16,18,19.9,20,23,26,27,30,34,37])for(const d of [-5,-4.5,4.5,5])for(const rain of [0,50,70])for(const wind of [0,3,8]){
 const at=now+(h-12)*H
 const card=turns([{t:at+H,temp:t,wind}], [{from:at,to:at+3*H,pop:rain}],at,'68000050',{t:at,temp:t-d},[])
 assert(card)
 if(rain===70)assert.equal(card[0],'rain')
 else assert.equal(card[4],t+'°C')
 if(t>=30)assert.doesNotMatch(card.join(''),/外套|偏涼/)
 if(t<20)assert.doesNotMatch(card.join(''),/有點熱|很熱|偏暖/)
 n28++
}
console.log('PASS',n28,'future weather combinations')

const night282=now+8*H
const make282=(pop,from,at=night282)=>turns([{t:at+H,temp:18}], [{from,to:from+3*H,pop}],at,'10007010',{t:at,temp:23},[])
for(const pop of [49,50,51,60,69,70,90]){
 const same=make282(pop,night282+H),tom=make282(pop,night282+4*H)
 assert.equal(same[0]==='rain',pop>=70)
 for(const c of [same,tom]){
  assert.equal(c.join('').includes('帶把傘'),pop>50)
  assert.equal(c.join('').includes('摺疊傘'),pop===50)
 }
 if(pop>=50){
  assert.match(same.join(''),/21:00–午夜/)
  assert.match(tom.join(''),/明天凌晨 00:00–03:00/)
  assert.doesNotMatch(tom[5],/今天|外套/)
  assert.equal(tom[0]==='rain',pop>=70)
 }
}
assert.doesNotMatch(make282(90,night282-3*H).join(''),/傘/)
assert.doesNotMatch(make282(90,night282+9*H).join(''),/傘/)
console.log('PASS rain thresholds, midnight, expiry and horizon')
