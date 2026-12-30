 let bulletin225=get('bulletin225',{}),checked225=0
 function cold225(now,k){
   const hour=new Date(now+8*H).getUTCHours()
   if(hour>=12&&hour<17)return
   if(now-Math.max(checked225,bulletin225?.checked||0)>30*60000&&navigator.onLine&&!document.hidden){
     checked225=now
     setTimeout(async()=>{
       try{
         const r=await fetch('/cold225',{signal:AbortSignal.timeout(3500)})
         if(!r.ok)return
         bulletin225={...await r.json(),checked:now}
         set('bulletin225',bulletin225);tips21()
       }catch{}
     },1600)
   }
   if(!(now>=bulletin225?.saved&&now-bulletin225.saved<14*H))return
   const date=new Date(now+(hour>=17?32:8)*H).toISOString().slice(0,10)
   const name=bulletin225.out?.[places[k][0]]?.[date]
   return ['寒流','強烈大陸冷氣團','大陸冷氣團'].includes(name)?name:null
 }
 const toggle21=$('tipsEnabled21')
 let snapshot21=null
 const rendered21=new WeakMap()
 toggle21.checked=get('tips21',true)!==false
 toggle21.onchange=()=>{set('tips21',toggle21.checked);tips21()}
 function advice21(rows,alerts,now,k,history){
   const D=24*H,mid=Math.floor((now+8*H)/D)*D-8*H
   const slot=h=>h<5?'凌晨':h<8?'清晨':h<11?'早上':h<14?'中午':h<17?'下午':h<19?'傍晚':'晚上'
   const spin=Math.floor((now+8*H)/D)+Number(k)+[0,5,8,11,14,17,19].filter(h=>h<=(now-mid)/H).length
   const pick=s=>{let a=s.split('|');return a[spin%a.length]}
   if(alerts.some(x=>x.start<=now&&now<x.end&&/颱風/.test(x.label))){
     return ['storm','颱風動態','颱風警報中','','',pick('今天的衣服，先晾在屋裡吧。|手機充飽電，方便和家人聯絡。|家裡的窗戶都關好了嗎？')]
   }
   const byTime=new Map(rows.filter(x=>Number.isFinite(x.t)&&Number.isFinite(x.temp)&&x.temp>=-40&&x.temp<=55).map(x=>[x.t,x]))
   const candidates=[]
   for(const [t,{temp,feel}] of byTime){
     if(t<Math.max(mid,now-H)||t>=mid+3*D)continue
     const n=Math.floor((t-mid)/D),h=Math.floor((t-mid-n*D)/H)
     const when=['今天','明天','後天'][n]+slot(h)
     const before=byTime.get(t-D)?.temp??history[t-D]
     const past=[1,2,3].map(i=>history[t-i*D])
     const avg=past.every(Number.isFinite)?past.reduce((a,b)=>a+b)/3:null
     const diff=Math.round(temp-before),mean=avg==null?0:Math.round(temp-avg)
     const extreme=temp>=34||temp<=12
     const gap=Math.abs(diff)>=4?diff:Math.abs(mean)>=5?mean:0
     const wind=Number.isFinite(feel)&&feel<=16&&feel<=temp-4
     if(!gap&&!extreme&&!wind)continue
     if(temp>=25&&temp<34&&gap<0&&!wind)continue
     const line='預報氣溫約',value=+temp.toFixed(1)
     const score=(extreme?10:0)+Math.min(10,Math.abs(gap))+(wind?2:0)-(n===2?16:0)+(h>=6&&h<=18?1:0)+(temp>=34?temp-33:0)
     const title=comfort273(temp)
     candidates.push({score,card:[temp>=23?'warm':'cold',[slot(h)+'的小叮嚀','明天的小叮嚀','後天先知道'][n],when+title,line,value+'°C',care273(temp,feel)]})
   }
   for(let i=0;i<3;i++){
     const list=[...byTime].filter(([t])=>t>=mid+i*D&&t<mid+(i+1)*D)
     if(list.length<4||!list.some(([t])=>+hm(t).slice(0,2)<10)||!list.some(([t])=>+hm(t).slice(0,2)>=12))continue
     const temps=list.map(([,v])=>v.temp),range=Math.round(Math.max(...temps)-Math.min(...temps))
     if(range>=10)candidates.push({score:i===2?-12:4,card:['range','穿搭小叮嚀',['今天','明天','後天'][i]+'溫差有點大','預報低溫約',Math.min(...temps)+'°C',care273(Math.min(...temps))]})
   }
   return candidates.sort((a,b)=>b.score-a.score)[0]?.card
 }
 // All times are local Taiwan forecast slots. Never infer a minute of rain onset.
 function turns24(rows,rain,now,k,current,alerts,baseCard,official){
   if(baseCard?.[0]==='storm')return baseCard
   const today=Math.floor((now+8*H)/(24*H)),mid=today*24*H-8*H,h=(now-mid)/H
   const clock=n=>(n<5?'凌晨':n<11?'早上':n<13?'中午':n<17?'下午':n<19?'傍晚':'晚上')+(n%12||12)+'點'
   const wet=rain282(rain,now)
   const guarded=alerts.some(a=>a.start<=now&&a.end>now&&/風|雨|低溫/.test(a.label))
   const rainCard=wet&&['rain','降雨小提醒',wet.span,'降雨機率',wet.pop+'%',wet.advice]
   const list=rows.filter(x=>Number.isFinite(x?.temp)&&x.temp>=-40&&x.temp<=55&&Number.isFinite(x.t)&&x.t%H===0&&x.t>=mid&&x.t<mid+24*H).sort((a,b)=>a.t-b.t)
   const hour=t=>(t-mid)/H
   const reading=Number.isFinite(current?.t)&&now>=current.t&&now-current.t<30*60000&&Number.isFinite(current.temp)&&current.temp>=-40&&current.temp<=55?current:null
   const here=list.find(x=>x.t===now-now%H)
   const temp=reading?.temp??here?.temp
   const future=list.filter(x=>x.t>now)
   let card,drop24=''
   // Compare unrounded values within one Taiwan day, including today's measured peak.
   const enough=(a,b)=>a-b>=4.5
   const high=reading&&reading.t>=mid&&Number.isFinite(reading.high)&&reading.high>=temp&&reading.high<=55?reading.high:null
   let peak={t:now,temp},low=peak,change
   for(const x of future){
     if(enough(peak.temp,x.temp)){change={from:peak,to:x};break}
     if(enough(x.temp,low.temp)){change={from:low,to:x};break}
     if(!Number.isFinite(peak.temp)||x.temp>peak.temp)peak=x
     if(!Number.isFinite(low.temp)||x.temp<low.temp)low=x
   }
   if(!change&&reading&&reading.t>=mid){
     const min=reading.low
     if(high!==null&&enough(high,temp))change={from:{temp:high,label:'今天最高溫'},to:{t:now,temp}}
     else if(Number.isFinite(min)&&min>=-40&&enough(temp,min))change={from:{temp:min,label:'今天最低溫'},to:{t:now,temp}}
   }
   const down=change&&change.to.temp<change.from.temp
   if(change){
     const {from,to}=change,done=to.t===now,delta=+Math.abs(to.temp-from.temp).toFixed(1)
     const compare=from.label||(from.t===now?'現在':clock(hour(from.t)))
     const when=done?'現在':clock(hour(to.t))+'左右'
     const label=done?(h<5?'凌晨':h<11?'早上':h<13?'中午':h<17?'下午':h<19?'傍晚':'晚上')+'的小叮嚀':'比'+compare+(down?'低':'高')+'約 '+delta+'°C'
     const feel=done?reading?.feel??here?.feel:to.feel
     const wind=done?reading?.wind:to.wind
     const tone=comfort273(to.temp)
     const warm=to.temp>=23
     const title=done?(h>=17&&h<19&&tone==='偏涼'?'傍晚還是涼涼的':'現在'+tone):
       to.temp>=30?(down?'降溫後還是':'晚點會')+tone:down&&to.temp<18?(delta>=8?'晚點會變冷':'晚點會稍微變冷'):
       down?'晚點降溫，感覺'+tone:to.temp<23?'氣溫回升，還是'+tone:'晚點'+tone
     const gap=Number.isFinite(feel)&&Math.abs(feel-to.temp)>=4&&Math.abs(feel-to.temp)<=12
     const say=gap?(done?'體感估計':'預報體感')+'約 '+Math.round(feel)+'°C，'+(feel<20?'外套先帶著喔。':feel>=30?'水壺帶著喔。':'穿得輕便些就好。'):care273(to.temp,feel,wind,guarded)
     drop24=when+'約 '+(+to.temp.toFixed(1))+'°C'
     card=[warm?'warm':'cold',label,title,when+'約',+to.temp.toFixed(1)+'°C',say]
   }
   if(official&&baseCard?.[1]?.includes('氣象署')){
     if(wet?.pop>=70){
       rainCard[1]='氣象署 · '+official
       rainCard[5]=wet.next===baseCard[2].startsWith('明天')?wet.gear:wet.advice
       return rainCard
     }
     if(!wet||wet.next!==baseCard[2].startsWith('明天'))return baseCard
     return [...baseCard.slice(0,5),wet.note+'\n'+wet.gear]
   }
   if(wet?.pop>=70||wet&&!card){
     if(drop24&&wet.next)rainCard[5]=(drop24.startsWith('現在')?drop24:'今晚'+drop24.replace(/^晚上/,''))+'。\n'+(wet.pop>50?'明天出門帶把傘喔。':'摺疊傘可以先放包包裡。')
     if(drop24&&!wet.next)rainCard[5]=drop24+'。\n'+(change.to.temp>=23?wet.advice:wet.gear)
     return rainCard
   }
   if(wet&&card){
     if(wet.next)return [...card.slice(0,5),wet.note+'\n'+wet.advice]
     card[5]=wet.note+'\n'+(change.to.temp<23?wet.gear:wet.advice)
   }
   return card||baseCard
 }

 function comfort273(t){
   if(t>=34)return '很熱'
   if(t>=30)return '有點熱'
   if(t>=27)return '偏暖'
   if(t>=23)return '舒適'
   if(t>=20)return '微涼'
   return t>=16?'偏涼':t>12?'偏冷':'很冷'
 }
 function care273(t,feel,wind,guarded){
   const chilly=Number.isFinite(feel)&&feel<=15||wind>=6||guarded
   if(t>=30)return '水壺裝滿一點，路上喝幾口吧。'
   if(t>=27)return '穿件透氣的短袖，走起來舒服些。'
   if(t>=23)return chilly?'薄外套帶著，怕涼就披上。':'穿件輕便的衣服就很舒服。'
   if(t<16||chilly)return '怕冷的話，帶件厚一點的外套喔。'
   return t<20?'風一吹，外套穿著舒服些。':'薄外套放包包裡，怕涼就披上。'
 }
 function rain282(rain,now){
   const midnight=Math.floor((now+8*H)/(24*H))*24*H-8*H
   const list=(Array.isArray(rain)?rain:[]).filter(x=>Number.isFinite(x?.from)&&x.from%H===0&&x.to-x.from===3*H&&x.to>now&&x.from<now+9*H&&Number.isFinite(x.pop)&&x.pop>=50&&x.pop<=100).sort((a,b)=>a.from-b.from)
   if(!list.length)return null
   const {from,to,pop}=list.find(x=>x.pop>=70)||list[0]
   const next=from>=midnight+24*H
   const clock=t=>new Date(t+8*H).toISOString().slice(11,16)
   const span=(next?(from<midnight+29*H?'明天凌晨 ':from<midnight+35*H?'明早 ':'明天 '):'')+clock(from)+'–'+(to===midnight+24*H?'午夜':(to>midnight+24*H&&!next?'明天 ':'')+clock(to))
   const localHour=(now-midnight)/H,startHour=(from-midnight)/H
   const advice=pop>50?(next?'明天出門帶把傘喔。':localHour>=19?'還要出門的話，帶把傘喔。':startHour>=16?'帶把傘，回家那段路別淋濕了。':localHour<11&&startHour>=12?'早上先帶把傘，下午可能用得上。':'出門帶把傘喔。'):'摺疊傘可以先放包包裡。'
   const gear=pop>50?(localHour>=19&&!next?'還要出門的話，帶把傘，外套也帶著喔。':'帶把傘，外套也別忘了喔。'):'摺疊傘和外套，先帶著喔。'
   return {from,pop,next,span,advice,gear,note:span+(next?' 降雨 ':' 降雨機率 ')+pop+'%'}
 }
 function salutation274(text,heading){
   const hello=/夜深了|早安|早呀|早啊|上午好|午安|下午好|傍晚好|傍晚了|向晚了|晚上好|晚安/
   if(!text)return text
   if(/辛苦/.test(heading)&&/辛苦/.test(text))return '回家路上，祝你一路綠燈。'
   if(!hello.test(heading)&&!/辛苦/.test(heading))return text
   const clean=text.replace(/^(夜深了|早安|早呀|早啊|上午好|午安|下午好|傍晚好|傍晚了|向晚了|晚上好|晚安)[呀啊喔啦]?[，。！、\s]+/,'').replace(/[，。！\s]+(夜深了|早安|早呀|早啊|上午好|午安|下午好|傍晚好|傍晚了|向晚了|晚上好|晚安)[呀啊喔啦]?[。！]?$/,'。').trim()
   if(!clean||/冰箱|鬧鐘|早起|還沒睡|晚餐吃|午餐吃|睡飽/.test(clean)){
     const lines=/早|上午/.test(heading)?['希望你一路都是綠燈。','今天也順順的喔。']: /晚安|夜深/.test(heading)?['祝你今晚好眠。','希望今晚睡得舒服。']:['今天過得還好嗎？','忙到現在，辛苦啦。']
     return lines[Math.floor((Date.now()+28800000)/86400000)%2]
   }
   return clean
 }
 const evidence31=new Map()
 function remember31(k,v){
   const next=v?.comparison31
   if(!next){evidence31.delete(k);return}
   if(evidence31.size>=6&&!evidence31.has(k))evidence31.delete(evidence31.keys().next().value)
   evidence31.set(k,next)
 }
 function deviation31(model,station,hist,reading,now){
   if(!model||model.id!==station||!reading||reading.t>now||now-reading.t>=1800000||!Number.isFinite(reading.temp))return
   const h=Math.floor(now/H)*H
   if(reading.t<h)return
   const day=new Date(h+8*H).toISOString().slice(0,10)
   const hour=new Date(h+8*H).getUTCHours()
   if(hour<1)return
   const rows=model.days?.[day]
   let sign=0,agree=true,supported=true
   for(const i of [hour-1,hour]){
     const r=rows?.[i],v=hist[h-(hour-i)*H]
     if(!Array.isArray(r)||r.length!==4||![v,...r].every(Number.isFinite)||v< -45||v>55||r[0]< -45||r[0]>55||Math.abs(r[1]-r[0])>5)return
     const delta=v-r[0]
     if(Math.abs(delta)<=2||sign&&sign!==Math.sign(delta)||i===hour&&Math.abs(reading.temp-r[0])<=2)return
     sign=Math.sign(delta)
     if(i===hour&&sign*(reading.temp-r[0])<=2)return
     agree=agree&&r[sign<0?2:3]>=3
     supported=supported&&sign*(v-r[1])>2
   }
   return {sign,agree,supported}
 }
 function note31(signal,x,words){
   const t=x.temp
   if(!signal||t>=23&&t<27||t<23&&signal.sign>0||t>=27&&signal.sign<0)return null
   if((t<23&&/炎熱|悶熱|好熱|很熱|偏熱|有點熱|暖和|回暖|變暖|暖些|暖了|短袖|水壺/.test(words.replace(/手還暖嗎|保暖|暖暖包|暖手/g,"")))||(t>=27&&/好冷|很冷|偏冷|有點冷|偏涼|涼涼|轉涼|有點涼|外套|保暖/.test(words)))return null
   if(Number.isFinite(x.feel)&&(t<23&&x.feel>=26||t>=27&&x.feel<23))return null
   return [t<23?'cold':'warm','連續兩個整點實測',t<16?'比昨天預報的冷些':t<23?'比昨天預報的涼些':t>=34?'比昨天預報的熱':t>=30?'比昨天預報的熱些':'比昨天預報的暖些','現在約',t.toFixed(1)+'°C',care273(t,x.feel,x.wind)]
 }
 function tips21(snapshot){
   if(snapshot)snapshot21=snapshot
   const away=isAway(),k=active,hero=away?$('view6'):$('local6')?.querySelector('.vista')
   if(!hero)return
   const old=hero.nextElementSibling?.matches('.memo21')?hero.nextElementSibling:null
   if(!toggle21.checked){if($('reason29'))$('reason29').textContent='小叮嚀已關閉';document.querySelectorAll('[data-change272]').forEach(n=>n.remove());const w=hero.querySelector('.mood-line');if(w?.dataset.note38&&w.textContent===w.dataset.note38){w.textContent=w.dataset.original38;delete w.dataset.note38}rendered21.delete(hero);old?.remove();return}
   try{
     const now=Date.now(),feeds=snapshot21?.feeds,s=away?latest.s:feeds?.forecast,a=away?latest.alerts:feeds?.alerts
     const fresh=(v,m)=>v&&!v.error&&now-v.at>=-60000&&now-v.at<m*60000
     const prior=rendered21.get(hero),stampTime=Math.floor(now/60000)
     const official=cold225(now,k)
     const current=away?(latest.e?{t:Date.parse(latest.sourceTime),temp:latest.temp,low:valid(latest.e.DailyExtreme?.DailyLow?.TemperatureInfo?.AirTemperature),high:valid(latest.e.DailyExtreme?.DailyHigh?.TemperatureInfo?.AirTemperature),wind:valid(latest.e.WindSpeed,0,100)}:null):snapshot21?.current?{...snapshot21.current}:null
     if(current){
       const rh=away?valid(latest.e.RelativeHumidity,0,100):current.rh
       if(Number.isFinite(rh)&&Number.isFinite(current.wind))current.feel=current.temp+.33*rh/100*6.105*Math.exp(17.27*current.temp/(237.7+current.temp))-.7*current.wind-4
     }
     const km=away?(latest.km28??places[k][6]):current?.near28?.km
     const station=away?latest.station28:current?.station
     const grade=grade29(k,current,now,km)
     const reading=grade==='A'||grade==='B'?{...current,sky:km>5?'':away?latest.e?.Weather:current.sky}:null
     if(reading&&(trust29.get(k)?.changed===reading.t||km>5||Math.floor((reading.t+8*H)/(24*H))!==Math.floor((now+8*H)/(24*H)))){delete reading.low;delete reading.high}
     const ref31=evidence31.get(k)
     const reading24=grade+'|'+station+'|'+(current?[current.t,current.temp,current.low,current.high,current.wind,current.feel,current.sky].join('|'):'')
     if(prior&&prior.ref31===ref31&&prior.reading24===reading24&&prior.official===official&&prior.k===k&&prior.s===s&&prior.a===a&&prior.time===stampTime&&prior.node===old&&prior.words===hero.querySelector('.mood-line')?.textContent)return
     const alerts=!fresh(a,30)?[]:away?(a.data.find(x=>x.locationName===cities[places[k][0]])?.hazardConditions?.hazards||[]).map(x=>({start:Date.parse(x.validTime.startTime),end:Date.parse(x.validTime.endTime),label:x.info.phenomena+x.info.significance})):a.value||[]
     const rows=!fresh(s,180)?[]:away?val(s,'溫度').map(x=>{
       const t=Date.parse(x.DataTime)
       return {t,temp:valid(x.ElementValue[0].Temperature,-40,55),wind:valid(point(s,'風速','WindSpeed',t),0,100),feel:valid(point(s,'體感溫度','ApparentTemperature',t),-60,75)}
     }):s.value.hours
     const key='hours21.'+k+'.'+(station||'forecast'),hist=get(key,{})
     const obs=away?[[Date.parse(latest.sourceTime),latest.e?latest.temp:null]]:snapshot21?.history||[]
     let dirty=false
     for(const [t,temp] of (reading?obs:[]))if(Number.isFinite(temp)&&t%H===0&&t<=now&&now-t<4*24*H&&hist[t]!==temp){hist[t]=temp;dirty=true}
     if(dirty){for(let t in hist)if(now-t>4*24*H)delete hist[t];set(key,hist)}
     let card=advice21(rows,alerts,now,k,reading?hist:{})
     if(official&&card?.[0]!=='storm'){
       const next=new Date(now+8*H).getUTCHours()>=17
       const start=Math.floor((now+8*H)/(24*H))*24*H-8*H+(next?24*H:0)
       const temps=rows.filter(v=>v.t>=Math.max(now-H,start+5*H)&&v.t<start+12*H&&Number.isFinite(v.temp)).map(v=>v.temp)
       const label='氣象署 · '+official+'影響',when=next?'明天':'今天'
       if(card?.[0]==='cold'&&card[2].startsWith(when)&&/凌晨|清晨|早上/.test(card[2]))card[1]=label
       else if(temps.length&&Math.min(...temps)<=18){
         const phrases=['早上出門，外套先帶著喔。','那件擋風的外套，早上用得上囉。','早上還涼，外套穿著舒服些。']
         card=['cold',label,when+'早上'+comfort273(Math.min(...temps)),'預報低溫約',Math.round(Math.min(...temps))+'°C',phrases[Math.floor(start/(24*H))%3]]
       }
     }
     const rain=!fresh(s,180)?[]:away?val(s,'3小時降雨機率').map(x=>({
       from:Date.parse(x.StartTime),to:Date.parse(x.EndTime),pop:valid(x.ElementValue?.[0]?.ProbabilityOfPrecipitation,0,100)
     })):s.value.rain
     if(fresh(s,180)||current)card=turns24(rows,fresh(s,180)?rain:[],now,k,reading,alerts,card,official)
     try{
       const warning=warning272(k,fresh(a,30)&&(!away||Array.isArray(a.data.find(x=>x.locationName===cities[places[k][0]])?.hazardConditions?.hazards))?a:null,alerts,now,away?$('area6')?.querySelector('.warn6'):$('warning5'))
       if(fresh(s,180))card=change272(k,s.at,rows,rain,now,card,official)
       if(warning&&card?.[0]==='storm')card=[card[0],warning,...card.slice(2)]
     }catch{}
     const wet29=rain282(rain,now)
     const lead38=hero.querySelector('.mood-line')
     if(lead38?.dataset.note38){
       if(lead38.textContent===lead38.dataset.note38)lead38.textContent=lead38.dataset.original38
       delete lead38.dataset.note38
     }
     card=select29(card,reading,wet29,now,alerts,official)
     let signal31
     try{
       if(reading&&station&&km<=5&&trust29.get(k)?.changed!==reading.t&&fresh(s,180)&&fresh(a,30)){
         signal31=deviation31(ref31,station,hist,reading,now)
         if(signal31?.supported&&!card&&!wet29&&!official&&!alerts.some(x=>x.start<=now&&x.end>now)){
           const words=hero.querySelector('.mood-line')?.textContent||''
           card=note31(signal31,reading,words)
           if(card&&signal31.agree)card[1]='兩個整點實測 · 多來源核對'
         }
       }
     }catch{}
     explain29(k,grade,reading||current,card,wet29,away?latest.e&&latest.source?.split(' ')[0]:current?.name)
     const reason31=$('reason29')
     if(signal31&&reason31)reason31.textContent+='\n連續兩個整點都比昨天預報'+(signal31.sign<0?'低':'高')+'超過 2°C。'+(signal31.agree?'其他來源多數也指向相同方向。':'以測站實測為準。')+(ref31.share?' 已參考近 14 天表現加權。':' 尚未調整來源權重。')
     if(card&&!alerts.some(a=>a.start<=now&&a.end>now)){
       const words=hero.querySelector('.mood-line'),line=words?.textContent||'',note=card.join('')
       const repeated=/^(早安|早呀|早上好|午安|下午好|晚安)[，。]/.test(line)||['傘','外套','水壺'].some(v=>line.includes(v)&&note.includes(v))
       if(repeated&&!/節|聖誕|跨年|元旦|元宵|除夕/.test(line)&&prefs.voice!=='brief'&&prefs.voice!=='poet'){
         const h=new Date(now+8*H).getUTCHours()
         words.textContent=h<5?'希望你今晚睡得舒服。':h<11?'希望你一路都是綠燈。':h<14?'忙了一上午，辛苦啦。':h<18?'今天過得還好嗎？':'今天辛苦你了。'
       }
     }
     const override39=lead38&&prefs.voice==='warm'&&!/節|元旦|聖誕|除夕|跨年/.test(lead38.textContent)
     const live39=alerts.some(x=>x.start<=now&&x.end>now)
     if(override39&&card&&((card[0]==='storm'&&live39)||(!live39&&!wet29&&['cold','warm'].includes(card[0])&&/轉涼|轉冷|高溫|炎熱/.test(card[2])&&!/已經|明天|明早|明晚/.test(card.slice(1,4).join(''))))){
       lead38.dataset.original38=lead38.textContent
       lead38.dataset.note38=card[0]==='storm'?'颱風有新消息，先看看警報範圍。':/高溫|炎熱/.test(card[2])?'天熱的時候，水帶在身邊喔。':'要轉涼了，外套放手邊喔。'
       lead38.textContent=lead38.dataset.note38
     }
     if(lead38&&wet29?.pop>=70&&prefs.voice==='warm'&&!official&&!alerts.some(x=>x.start<=now&&x.end>now)&&card?.[0]==='rain'&&!/節|元旦|聖誕|除夕|跨年/.test(lead38.textContent)){
       lead38.dataset.original38=lead38.textContent
       lead38.dataset.note38=wet29.next?'明天可能有雨，傘先放門邊喔。':wet29.from>now?'晚點可能有雨，出門帶把傘喔。':'這段時間容易下雨，帶把傘喔。'
       lead38.textContent=lead38.dataset.note38
     }
     const remember=node=>rendered21.set(hero,{ref31,words:hero.querySelector('.mood-line')?.textContent,reading24,k,s,a,official,time:stampTime,node})
     if(!card){old?.remove();remember(null);return}
     const [,context,title,line,value,say]=card,stamp=card.join('|')
     const degree=/°C$/.test(value)?parseFloat(value):NaN
     const thermal=['cold','warm'].includes(card[0])&&Number.isFinite(degree)&&!context.includes('氣象署')
     const kind=thermal?(degree<23?'cold':'warm'):card[0]
     const label=/^比.+[低高]約/.test(context)?'今天的小叮嚀':context
     if(old?.dataset.key===stamp){remember(old);return}
     const el=document.createElement('aside')
     el.className='memo21 '+kind;el.dataset.key=stamp
     if(thermal&&degree>=20&&degree<27)el.dataset.band='mild'
     const icon=kind==='rain'?'<path d="M12 3v2m0 8v6a2 2 0 0 0 4 0M3 13a9 8 0 0 1 18 0q-3-2-6 0-3-2-6 0-3-2-6 0Z"/>':kind==='storm'?'<path d="M18 3C10 2 5 6 5 12c0 6 9 8 12 3 3-5-4-9-7-5-2 3 2 6 4 3M6 21c8 1 13-3 13-9 0-5-6-8-10-5"/>':kind==='cold'?'<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3"/>':'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'
     const art24=kind==='rain'?'<svg viewBox="0 0 150 150" fill="none" aria-hidden="true"><g fill="currentColor" opacity=".12"><circle cx="86" cy="72" r="53"/><ellipse cx="85" cy="132" rx="46" ry="3"/></g><g stroke="currentColor" stroke-linecap="round"><path d="M42 26l-4 9m28-23-5 12m44-6-5 11m26-4-3 7M28 84l-6 14m27 1-2 6m70-14-4 10m24-34-4 9M64 110l-3 7m75-8-5 11" opacity=".55" stroke-width="2"/><g transform="rotate(13 84 72)"><path d="M84 31v80c0 15 19 13 19 1" stroke-width="3"/><path fill="var(--bg)" d="M32 77C38 21 130 21 136 77Q124 68 110 77Q97 68 84 77Q71 68 58 77Q45 68 32 77Z"/><path fill="currentColor" opacity=".52" d="M32 77Q45 68 58 77Q61 40 84 35Q41 35 32 77M84 35V77Q97 68 110 77Q108 41 84 35"/><path d="M58 77Q60 44 84 35Q108 44 110 77"/></g></g></svg>':''
     el.innerHTML='<div class="painting" aria-hidden="true">'+art24+'</div><div><div class="ruby"><svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none">'+icon+'</svg>'+label+'</div><div class="idea">'+title+'</div></div>'+(line?'<div class="diff21">'+line+' <strong>'+value+'</strong></div>':'')+'<div><div class="say"><span>'+say+'</span></div>'+(kind==='storm'?'<div class="buttons21"><a target="_blank" rel="noopener" href="https://www.cwa.gov.tw/V8/C/P/Typhoon/TY_WARN.html">颱風動態 ↗</a><a target="_blank" rel="noopener" href="https://www.dgpa.gov.tw/typh/">停班停課 ↗</a></div>':'')+'</div>'
     if(old)old.replaceWith(el);else hero.after(el)
     remember(el)
   }catch{old?.remove()}
 }
