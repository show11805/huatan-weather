import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const H=3600000,now=Date.parse('2026-12-28T12:00:00+08:00')
const db=new Map()
const [change,warn]=Function('H','get','set',readFileSync(new URL('./change272.js',import.meta.url),'utf8')+';return [change272,warning272]')(H,k=>db.get(k),(k,v)=>db.set(k,v))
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
