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
     if(t<now-H||t>=mid+3*D)continue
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
     const warm=extreme?temp>=34:!wind&&gap>0
     const compare=temp<34&&gap&&(gap>0)===warm
     const ref=Math.abs(diff)>=4?['昨天','今天','明天'][n]+slot(h):'前三天這時候'
     const line=compare?'比'+ref+(warm?'暖':'冷'):wind?'體感約':'氣溫約'
     const value=compare?Math.abs(gap):Math.round(wind?feel:temp)
     const score=(extreme?10:0)+Math.min(10,Math.abs(gap))+(wind?2:0)-(n===2?16:0)+(h>=6&&h<=18?1:0)+(temp>=34?temp-33:0)
     const d=new Date(t+8*H),rest=restPlan10(d),off=rest.weekend||rest.now||holidays10(d).length
     let phrase=warm?'薄上衣配件小外套，剛剛好。|厚外套可以先掛回衣櫃啦。|短袖搭件薄外套，熱了也好脫。':'厚外套這下派得上用場了。|熱熱的豆漿，這時候喝最舒服。|圍巾也可以一起拿出來啦。'
     if(temp>=34)phrase='冰箱裡的涼茶，剛好可以裝一壺。|水壺裝滿，路上有涼水喝。|冰涼的西瓜，這時候吃最對味。'
     else if(warm&&temp<22)phrase='外套先留著，早晚還用得上。|穿件好脫的外套，熱了也方便。|薄毛衣配外套，穿脫比較方便。'
     else if(!warm&&temp>=20)phrase='怕涼的話，包包裡放件薄外套吧。|薄外套帶著，路上吹風也舒服。'
     else if(!warm&&h<10)phrase=off?'這種早晨，最想窩在被子裡了。|早餐來碗熱粥，暖呼呼的。|熱牛奶配烤吐司，剛剛好。':'上班路上，穿件擋風的外套吧。|送孩子上學的話，小外套也帶上吧。|早餐來杯熱豆漿，暖暖手。'
     else if(!warm&&h>=17)phrase='晚餐來碗熱湯，剛剛好。|晚上那件厚外套用得上囉。|回家路上，外套拉鍊拉高一點吧。'
     const title=warm?(temp>=34?'會很熱喔':gap>=6?'暖不少囉':'會暖一些'):compare?(gap>=-7?'會稍微變冷':'會變冷'):wind?'吹風會更涼':'氣溫偏低'
     candidates.push({score,card:[warm?'warm':'cold',['今天的小叮嚀','明天的小叮嚀','後天先知道'][n],when+title,line,value+'°C',pick(phrase)]})
   }
   for(let i=0;i<3;i++){
     const list=[...byTime].filter(([t])=>t>=mid+i*D&&t<mid+(i+1)*D)
     if(list.length<4||!list.some(([t])=>+hm(t).slice(0,2)<10)||!list.some(([t])=>+hm(t).slice(0,2)>=12))continue
     const temps=list.map(([,v])=>v.temp),range=Math.round(Math.max(...temps)-Math.min(...temps))
     if(range>=10)candidates.push({score:i===2?-12:4,card:['range','穿搭小叮嚀',['今天','明天','後天'][i]+'溫差有點大','高低溫差約',range+'°C',pick('薄外套早晚都用得上。|裡面穿薄一點，再搭件外套。|薄上衣搭外套，熱了就能脫。')]})
   }
   return candidates.sort((a,b)=>b.score-a.score)[0]?.card
 }
 function tips21(snapshot){
   if(snapshot)snapshot21=snapshot
   const away=isAway(),k=active,hero=away?$('view6'):$('local6')?.querySelector('.vista')
   if(!hero)return
   const old=hero.nextElementSibling?.matches('.memo21')?hero.nextElementSibling:null
   if(!toggle21.checked){rendered21.delete(hero);old?.remove();return}
   try{
     const now=Date.now(),feeds=snapshot21?.feeds,s=away?latest.s:feeds?.forecast,a=away?latest.alerts:feeds?.alerts
     const fresh=(v,m)=>v&&!v.error&&now-v.at>=-60000&&now-v.at<m*60000
     const prior=rendered21.get(hero),stampTime=Math.floor(now/60000)
     const official=cold225(now,k)
     if(prior&&prior.official===official&&prior.k===k&&prior.s===s&&prior.a===a&&prior.time===stampTime&&prior.node===old)return
     const alerts=!fresh(a,30)?[]:away?(a.data.find(x=>x.locationName===cities[places[k][0]])?.hazardConditions?.hazards||[]).map(x=>({start:Date.parse(x.validTime.startTime),end:Date.parse(x.validTime.endTime),label:x.info.phenomena+x.info.significance})):a.value||[]
     const rows=!fresh(s,180)?[]:away?val(s,'溫度').map(x=>{
       const t=Date.parse(x.DataTime)
       return {t,temp:valid(x.ElementValue[0].Temperature,-40,55),feel:valid(point(s,'體感溫度','ApparentTemperature',t),-60,75)}
     }):s.value.hours
     const key='hours21.'+k,hist=get(key,{})
     const obs=away?[[Date.parse(latest.sourceTime),latest.e?latest.temp:null]]:snapshot21?.history||[]
     let dirty=false
     for(const [t,temp] of obs)if(Number.isFinite(temp)&&t%H===0&&t<=now&&now-t<4*24*H&&hist[t]!==temp){hist[t]=temp;dirty=true}
     if(dirty){for(let t in hist)if(now-t>4*24*H)delete hist[t];set(key,hist)}
     let card=advice21(rows,alerts,now,k,hist)
     if(official&&card?.[0]!=='storm'){
       const next=new Date(now+8*H).getUTCHours()>=17
       const start=Math.floor((now+8*H)/(24*H))*24*H-8*H+(next?24*H:0)
       const temps=rows.filter(v=>v.t>=Math.max(now-H,start+5*H)&&v.t<start+12*H&&Number.isFinite(v.temp)).map(v=>v.temp)
       const label='氣象署 · '+official+'影響',when=next?'明天':'今天'
       if(card?.[0]==='cold'&&card[2].startsWith(when)&&/凌晨|清晨|早上/.test(card[2]))card[1]=label
       else if(temps.length&&Math.min(...temps)<=18){
         const phrases=['早餐來杯熱豆漿，暖暖手。','那件擋風的外套，早上用得上囉。','早上想來碗熱呼呼的粥。']
         card=['cold',label,when+'早上偏冷','預報低溫約',Math.round(Math.min(...temps))+'°C',phrases[Math.floor(start/(24*H))%3]]
       }
     }
     const remember=node=>rendered21.set(hero,{k,s,a,official,time:stampTime,node})
     if(!card){old?.remove();remember(null);return}
     const [kind,label,title,line,value,say]=card,stamp=card.join('|')
     if(old?.dataset.key===stamp){remember(old);return}
     const el=document.createElement('aside')
     el.className='memo21 '+kind;el.dataset.key=stamp
     const icon=kind==='storm'?'<path d="M18 3C10 2 5 6 5 12c0 6 9 8 12 3 3-5-4-9-7-5-2 3 2 6 4 3M6 21c8 1 13-3 13-9 0-5-6-8-10-5"/>':kind==='cold'?'<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3"/>':'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'
     el.innerHTML='<div class="painting" aria-hidden="true"></div><div><div class="ruby"><svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none">'+icon+'</svg>'+label+'</div><div class="idea">'+title+'</div></div>'+(line?'<div class="diff21">'+line+' <strong>'+value+'</strong></div>':'')+'<div><div class="say"><span>'+say+'</span></div>'+(kind==='storm'?'<div class="buttons21"><a target="_blank" rel="noopener" href="https://www.cwa.gov.tw/V8/C/P/Typhoon/TY_WARN.html">颱風動態 ↗</a><a target="_blank" rel="noopener" href="https://www.dgpa.gov.tw/typh/">停班停課 ↗</a></div>':'')+'</div>'
     if(old)old.replaceWith(el);else hero.after(el)
     remember(el)
   }catch{old?.remove()}
 }
