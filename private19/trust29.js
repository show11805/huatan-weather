 const trust29=new Map(),waiting29=new Map()
 function confirm29(k,x,ref,alerts=[],now=Date.now()){
   if(!x.station||!Number.isFinite(x.temp)||x.temp< -45||x.temp>55||!Number.isFinite(x.t)||x.t>now+60000)return false
   const old=trust29.get(k),trial=waiting29.get(k)
   const same=old?.station===x.station
   if(old&&x.t<old.t&&now-old.t<1800000)return false
   const supported=Number.isFinite(ref)&&Math.abs(x.temp-ref)<=3||
     Array.isArray(alerts)&&alerts.some(a=>a.start<=now&&now<a.end&&/雷雨|強降雨|低溫|颱風/.test(a.label))&&Math.abs(x.temp-old?.temp)<10||
     [...trust29.values()].some(y=>y.station!==x.station&&y.area&&x.area===y.area&&y.coords&&x.coords&&Math.hypot(y.coords[0]-x.coords[0],y.coords[1]-x.coords[1])<0.09&&Math.abs(y.t-x.t)<=600000&&Math.abs(y.temp-x.temp)<=2)
   const jump=same&&x.t-old.t<=900000&&Math.abs(x.temp-old.temp)>=8&&!supported
   const bounce=old&&!same&&now-old.t<1200000&&old.previous===x.station
   if((jump||bounce)&&!(trial?.station===x.station&&trial.t<x.t&&x.t-trial.t<=1800000&&Math.abs(trial.temp-x.temp)<3)){
     if(!trial||trial.station!==x.station||trial.t<x.t)waiting29.set(k,x)
     return false
   }
   if(trial&&trial.t<=x.t)waiting29.delete(k)
   trust29.set(k,{...x,previous:same?old.previous:old?.station,changed:same?old.changed:old?x.t:0})
   return true
 }
 function grade29(k,x,now,km){
   if(!Number.isFinite(x?.t)||!Number.isFinite(x.temp)||x.t>now||now-x.t>=75*60000)return 'E'
   const pending=waiting29.get(k)
   if(pending&&pending.t>=x.t&&now-pending.t<1800000)return 'D'
   if(now-x.t>=30*60000||km>15)return 'C'
   return now-x.t>=1200000||km>5?'B':'A'
 }
 function complete29(next,old,now,local){
   if(!old||old.error||!Number.isFinite(old.at)||now-old.at>=90*60000)return next
   if(!next||next.error||!Number.isFinite(next.at)||next.at<old.at)return old
   const start=now-now%H
   const slots=(s,key)=>{
     const values=local?s.value?.[key]:s.data?.find(e=>e.ElementName===(key==='hours'?'溫度':'3小時降雨機率'))?.Time
     const result=new Set()
     for(const v of values||[]){
       const rain=key==='rain',t=local?(rain?v.from:v.t):Date.parse(rain?v.StartTime:v.DataTime)
       const n=local?(rain?v.pop:v.temp):v.ElementValue?.[0]?.[rain?'ProbabilityOfPrecipitation':'Temperature']
       if(t>=start-(rain?2*H:0)&&t<=start+6*H&&String(n??'').trim()&&+n>=(rain?0:-45)&&+n<=(rain?100:55))result.add(t)
     }
     return result
   }
   for(const key of ['hours','rain']){
     const a=slots(next,key),b=slots(old,key)
     if([...b].some(t=>!a.has(t)&&t>start))return old
     if(b.size&&!a.size)return old
   }
   return next
 }
 function select29(card,reading,wet,now,alerts,official){
   if(card?.[0]==='storm')return card
   const serious=alerts.find(a=>a.start<=now&&now<a.end&&/豪雨|高溫|低溫|大雷雨/.test(a.label))
   if(serious){
     const rain=/雨/.test(serious.label)
     return [rain?'rain':/高溫/.test(serious.label)?'warm':'cold','氣象署 · 警特報',esc(serious.label),'','',
       (wet&&!wet.next?wet.advice+' ':'')+(rain?'雨勢可能很大，先看看氣象署的最新消息喔。':/高溫/.test(serious.label)?'白天留意高溫，水壺帶著喔。':'早晚留意低溫，厚外套先備著。')]
   }
   const h=new Date(now+8*H).getUTCHours()
   if(card?.[1]?.includes('氣象署'))return card
   if(!official&&reading&&now-reading.t<1200000&&/雨/.test(reading.sky||'')&&!/無雨|雨停|可能/.test(reading.sky)){
     return ['rain','測站最新觀測','附近有雨',String(new Date(reading.t+8*H).toISOString().slice(11,16))+' 觀測','有雨',
       (h>=19?'晚點還要出門的話，':'')+(wet?.pop===50?'摺疊傘帶著喔。':'帶把傘，路上別淋濕了。')]
   }
   if(wet?.pop>=70||card&&/低約|高約|小叮嚀/.test(card[1])&&/現在|點/.test(card[3]))return card
   const feel=reading?.feel,temp=reading?.temp
   if(Number.isFinite(feel)&&Math.abs(feel-temp)>=4&&Math.abs(feel-temp)<=12&&
      (feel<=16&&feel<temp&&temp<23||feel>=34&&feel>temp&&temp>=27)){
     const cold=feel<=16
     return [cold?'cold':'warm','現在約 '+temp.toFixed(1)+'°C',cold?'外頭感覺更冷些':'外頭感覺更熱些','體感估計約',+feel.toFixed(1)+'°C',
      (wet?wet.note+'\n'+wet.advice:'')+(cold?'外套穿著舒服些。':'水壺裝滿再出門喔。')]
   }
   return card
 }
 function explain29(k,grade,current,card,wet,station){
   const el=$('reason29')
   if(!el)return
   const state={A:'近期實測',B:'近期或鄰站參考',C:'延遲或較遠，改看預報',D:'測站變化待核對',E:'暫無有效實測'}[grade]
   const diff=card?.[1]?.match(/^比.+[低高]約.+°C$/)?.[0]
   const lines=[places[k][1]+' · '+(station||'觀測')+' · '+grade+' '+state]
   if(current&&Number.isFinite(current.t))lines.push('觀測 '+hm(current.t)+' · '+current.temp+'°C')
   if(wet)lines.push(wet.note)
   if(diff)lines.push(diff)
   else if(current&&['A','B'].includes(grade)&&Number.isFinite(current.high)&&current.high>=current.temp&&current.high<=55)
     lines.push('較今日測站高溫低 '+(current.high-current.temp).toFixed(1)+'°C')
   lines.push(card?'優先顯示「'+card[2]+'」':'目前沒有符合條件的提醒','當天溫差達 4.5°C、預報降雨達 50% 提醒，70% 優先。')
   const text=lines.join('\n')
   if(el.textContent!==text)el.textContent=text
 }
