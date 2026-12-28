const H=3600000
const number=v=>typeof v==='number'||typeof v==='string'&&v.trim()?Number(v):NaN
export function forecastRain(elements,base){
 const pop=Array(16).fill(null)
 for(const x of elements?.find(e=>e.ElementName==='3小時降雨機率')?.Time||[]){
   const t=Date.parse(x.StartTime),i=(t-base)/(3*H),v=number(x.ElementValue?.[0]?.ProbabilityOfPrecipitation)
   if(Number.isInteger(i)&&i>=0&&i<16&&Date.parse(x.EndTime)-t===3*H&&v>=0&&v<=100)pop[i]=v
 }
 return pop
}
export function codisRain(rows){
 const result={}
 for(const x of rows){
   if(!/T(\d\d:00:00|23:59:00)$/.test(x.DataTime))continue
   const amount=number(x.Precipitation?.Accumulation)
   const t=Date.parse(x.DataTime+'+08:00')+(x.DataTime.endsWith('23:59:00')?60000:0)
   if(Number.isFinite(t)&&amount>=0&&amount<=1000)result[t]=amount
 }
 return result
}
export function changhuaRain(obs){
 const result={},raw=new Map(obs.filter(x=>Number.isFinite(x.rain)&&x.rain>=0&&x.rain<=3000).map(x=>[x.t,x.rain]))
 for(const [t,v] of raw){
   // Day-total gauges: exclude midnight boundaries, resets and gaps.
   if((t/H+8)%24<=1)continue
   const delta=v-raw.get(t-H)
   if(delta>=0&&delta<=1000)result[t]=delta
 }
 return result
}
export function matchRain(rec,k,start,s,valid){
 const gauge=s.obs[k]
 if(gauge?.id!==rec.id||!gauge.rain)return
 for(let h=0;h<24;h+=3){
  const t=start+h*H,values=[1,2,3].map(i=>gauge.rain[t+i*H])
  if(!values.every(x=>Number.isFinite(x)&&x>=0))continue
  for(const a of valid){
    if(a.saved>=t||a.saved<t-24*H)continue
    const i=(t-Date.parse(a.d+'T00:00:00+08:00'))/(3*H)
    const pop=a.data[k]?.pop?.[i]
    if(!Number.isFinite(pop)||pop<0||pop>100)continue
    const rain=rec.rain??={}
    rain[h]=[pop,Math.round(values.reduce((x,y)=>x+y)*100)/100,a.saved]
    break
  }
 }
}
export function rainStats(){
 return {n:0,wet:0,hit50:0,false50:0,miss50:0,hit70:0,false70:0,miss70:0}
}
export function addRain(b,rec){
 for(const pair of Object.values(rec?.rain||{})){
   if(!Array.isArray(pair)||!Number.isFinite(pair[0])||pair[0]<0||pair[0]>100||!Number.isFinite(pair[1])||pair[1]<0)continue
   const wet=pair[1]>=0.1
   b.n++;if(wet)b.wet++
   for(const threshold of [50,70]){
     if(pair[0]>=threshold)b[(wet?'hit':'false')+threshold]++
     else if(wet)b['miss'+threshold]++
   }
 }
}
