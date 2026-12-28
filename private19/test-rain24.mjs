import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {forecastRain,changhuaRain,codisRain,matchRain,addRain,rainStats} from './rain225.mjs'
import {existsSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
const H=3600000,mid=Date.parse('2026-12-28T00:00:00+08:00')
const rain=codisRain([0,1,2,3].map((v,i)=>({DataTime:'2026-12-28T'+['21:00:00','22:00:00','23:00:00','23:59:00'][i],Precipitation:{Accumulation:[-9.8,0,0,0.1][i]}})))
assert.equal(rain[mid+24*H],0.1)
assert.equal(rain[mid+21*H],undefined)
const c=changhuaRain([0,2,4,5,8,0].map((rain,i)=>({t:mid+i*H,rain})))
assert.equal(c[mid+H],undefined);assert.equal(c[mid+3*H],1);assert.equal(c[mid+5*H],undefined)
const pop=forecastRain([{ElementName:'3小時降雨機率',Time:[{StartTime:'2026-12-28T21:00:00+08:00',EndTime:'2026-12-29T00:00:00+08:00',ElementValue:[{ProbabilityOfPrecipitation:'50'}]}]}],mid)
assert.equal(pop[7],50)
const rec={id:'X',points:{}},s={obs:{k:{id:'X',rain}}},item={d:'2026-12-28',saved:mid+20*H,data:{k:{pop}}}
matchRain(rec,'k',mid,s,[{...item,saved:mid+21*H}]);assert(!rec.rain)
matchRain(rec,'k',mid,s,[item]);assert.equal(rec.rain[21][1],0.1)
assert.equal(Object.keys(rec.rain).length,1)
const result=rainStats();addRain(result,rec)
assert.equal(result.hit50,1);assert.equal(result.miss70,1)
// The private history module is only present in the operations workspace.
if(existsSync(new URL("./archive.mjs",import.meta.url))){
const {summarize}=await import("./archive.mjs")
assert.deepEqual((await summarize(gzipSync(JSON.stringify({k:rec})).toString('base64'))).rain,result)
}
const src=readFileSync(new URL('./tips21.js',import.meta.url),'utf8')
const turns=runInNewContext(src.slice(src.indexOf(' function turns24'),src.indexOf(' function tips21('))+'\nturns24',{H})
function tip(from,to,pop,now=6.5,at=9,base,wind=1){
 return turns([{t:mid+at*H,temp:to}], [{from:mid+Math.floor(now/3)*3*H,to:mid+(Math.floor(now/3)+1)*3*H,pop}],mid+now*H,'10007080',{temp:from,t:mid+now*H,wind},[],base)
}
assert.equal(tip(14,21,49)[0],'cold')
assert.match(tip(14,21,50)[5],/傘/)
assert.equal(tip(14,21,69)[0],'cold')
assert.equal(tip(14,21,70)[0],'rain')
assert.equal(tip(21,21,50)[0],'rain')
assert.equal(tip(21,21,49),undefined)
assert.equal(tip(14,21,90,6,9,['storm'])[0],'storm')
assert.equal(tip(23,15,0,12,18)[2],'晚點會變冷')
assert.match(tip(22,15,0,12,18)[2],/稍微/)
assert.match(tip(34,28,0,12,18)[5],/短袖/)
assert.doesNotMatch(tip(14,21,0,6,9,null,8)[5],/穿薄/)
assert.equal(tip(14,21,0,10,9),undefined)
assert.equal(tip(14,21,0,6,11)[2],'氣溫回升，還是微涼')
assert.match(tip(14,21,51)[5],/帶把傘/)

assert.match(tip(28,19,0,12,18)[1],/比現在低約 9°C/)
assert.match(tip(28,19,70,12,18)[5],/傍晚6點左右約 19°C/)
assert.match(turns([{t:mid+12*H,temp:28},{t:mid+18*H,temp:19}],[],mid+7*H,'10007080',{t:mid+7*H,temp:20},[])[1],/比現在高約 8°C/)

assert.match(turns([{t:mid+12*H,temp:28},{t:mid+18*H,temp:19}],[],mid+7*H,'10007080',{t:mid+7*H,temp:26},[])[1],/比中午12點低約 9°C/)
console.log('PASS gauges, 49/50/51/69/70, wind, typhoon, morning and noon comparisons')
