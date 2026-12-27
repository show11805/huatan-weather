import {cities,day,shift} from './collect225.mjs'
export function classify(j,now=Date.now()){
 const issue=Date.parse(j?.DatasetInfo?.IssueTime),loc=j?.Locations?.Location
 const idx=cities.indexOf(loc?.LocationName)
 if(!Number.isFinite(issue)||issue>now||now-issue>16*3600000||idx<0)return
 const parts=loc.WeatherElement?.ElementValue?.WeatherDescription
 if(!Array.isArray(parts))return
 const found={}
 for(const line of parts.join('。').split(/[。；\n]/)){
  if(/可能|或|有機會|有望|機率|尚|未|不|無|疑|恐|減弱|遠離|回暖|趨緩|結束|解除|後天|後日|昨天|昨日|上週|上一波/.test(line))continue
  const m=line.match(/(明天|明日|明晨|今天|今日|今晨|今早)[^，。]{0,12}?(強烈大陸冷氣團|大陸冷氣團|寒流)(持續|仍然|仍|開始)?(影響|南下|報到|來襲)/)
  if(!m||/晚|午後|下午|夜|傍晚/.test(m[0]))continue
  const d=shift(day(issue),+m[1].startsWith('明'))
  found[d]=m[2]
 }
 return [idx,found]
}
export async function bulletins(){
 const out={}
 for(let start=9;start<=30;start+=3)await Promise.all([start,start+1,start+2].filter(n=>n<=30).map(async n=>{
  try{
   const r=await fetch('https://opendata.cwa.gov.tw/fileapi/v1/opendataapi/F-C0032-'+String(n).padStart(3,'0')+'?Authorization='+encodeURIComponent(process.env.CWA_API_KEY)+'&downloadType=WEB&format=JSON',{redirect:'follow',signal:AbortSignal.timeout(12000)})
   const j=(await r.json()).cwaopendata
   if(j?.Status!=='Actual')return
   const x=classify(j.Dataset)
   if(x)out[x[0]]=x[1]
  }catch{}
 }))
 console.log('Official county texts',Object.keys(out).length)
 return {saved:Date.now(),out}
}
