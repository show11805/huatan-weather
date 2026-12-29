const hourSlot32=m=>m<300||m>=1290?6:m<420?0:m<690?1:m<810?2:m<990?3:m<1110?4:5
const tone32=[
 ['早起了，今天也順順的。','早，昨晚睡得好嗎？','這麼早就起來啦。','新的一天，早。','早起辛苦了。','今天也起得早呢。','一早出門，路上小心。'],
 ['希望你一路都是綠燈。','今天也順順的。','昨晚睡得好嗎？','祝你今天一路順風。','今天出門還順利嗎？','早上好，今天也加油。','一路平安。'],
 ['忙了一上午，辛苦啦。','上午還順利嗎？','午休愉快。','轉眼就到中午了。','早上過得還好嗎？','上午辛苦了。','中午了，吃飯了嗎？'],
 ['今天到現在還順利嗎？','下午了，時間過得真快。','忙到現在，辛苦啦。','今天過得還好嗎？','一轉眼，下午了。','下午也順順的。','今天還順心嗎？'],
 ['傍晚了，路上小心。','今天過得如何？','今天忙到現在，辛苦啦。','這一天過得好快。','今天還順利嗎？','路上順順的。','傍晚了，今天辛苦了。'],
 ['今天辛苦啦。','今天過得還順利嗎？','一轉眼就晚上了。','今天過得還好嗎？','今晚好好休息。','今天也忙了一天吧。','晚上了，辛苦你了。'],
 ['祝你今晚睡得好。','今天辛苦了。','希望你今晚有個好夢。','今晚好眠。','今晚睡個好覺。','今天過得還好嗎？','好好休息，明天見。']
]
function change32(k,t,station,temp,sky,now){
 if(!station||!Number.isFinite(t)||now<t||now-t>30*60000||!Number.isFinite(temp)||temp< -40||temp>55||document.hidden||k!==active)return ''
 const day=Math.floor((t+8*H)/(24*H)),key='view32.'+k
 const old=get(key,null),rain=/雨/.test(sky)&&!/無雨|未降雨|雨停|可能/.test(sky)
 if(old?.station===station&&old.t>=t)return old.t===t&&old.temp===temp&&old.rain===rain&&now-old.seen<20*60000?old.line||'':''
 let line=''
 const comparable=old?.station===station&&old.day===day&&t>old.t&&t-old.t<=10*H&&Number.isFinite(old.temp)
 if(comparable){
   const diff=Math.round((temp-old.temp)*10)/10
   if(rain&&old.clear)line='上次看還沒雨，現在測站有雨了。'
   else if(!rain&&old.rain&&/晴/.test(sky))line='上次看有雨，這會兒測站報晴了。'
   else if(!rain&&Math.abs(diff)>=4.5)line='跟上次看比，氣溫'+(diff>0?'升':'降')+'了 '+Math.abs(diff)+'°C。'
   else if(!rain&&temp>=34&&old.temp<34)line='測站已經有 '+temp+'°C，外頭熱起來了。'
   else if(!rain&&temp<15&&old.temp>=15)line='外頭不到 15°C 了，厚外套用得上。'
 }
 set(key,{station,day,temp,rain,clear:!rain&&/晴|陰|多雲/.test(sky),t,seen:now,line})
 return line
}
function everyday32(k,m,n,id,wx,temp,obs){
 const slot=hourSlot32(m),rest=id!==16
 const pick=(tag,lines)=>choose14('daily32'+tag,n,slot,lines,n+slot+order12())
 const now=Date.now(),t=k===home?obs?.t:Date.parse(latest.sourceTime)
 const station=k===home?obs?.station:latest.e&&latest.station28
 const sky=k===home?obs?.sky:latest.e?.Weather
 const km=k===home?obs?.near28?.km:latest.km28??places[k]?.[6]
 const fresh=station&&km<=5&&Number.isFinite(temp)&&!trust29.get(k)?.held&&now>=t&&now-t<=30*60000
 const line=fresh?change32(k,t,station,temp,sky||'',now):''
 if(line)return line
 if(fresh&&/雨/.test(sky)&&!/無雨|雨停|未降雨|可能/.test(sky))return pick('rain',slot===6?['測站有雨，晚點出門帶把傘。','這會兒有雨，還在外頭的話別淋濕了。']:['測站有雨，傘帶著喔。','外頭有雨，鞋子別淋濕了。','有雨喔，回家那段路別淋濕了。'])
 if(fresh&&Number.isFinite(temp)&&slot!==6){
  if(temp>=34)return pick('hot',['外面熱，水帶夠喔。','外頭熱，冰涼的茶剛剛好。','今天熱，遮陽帽用得上。'])
  if(temp<=15)return pick('cold',['外面冷，厚外套穿著舒服些。','有點冷，來杯熱茶剛剛好。','外頭冷，手放口袋裡暖一點。'])
  if(temp<20)return pick('cool',['外頭涼涼的，薄外套剛好。','這會兒有點涼，來杯熱的嗎？','外面偏涼，袖子放下來舒服些。'])
 }
 if(rest&&slot<2)return pick('rest',['假日早安，睡得好嗎？','假日的早晨，時間過得慢些。','放假了，早上好。'])
 return pick('plain',tone32[slot])
}
function weekly32(k,id,list,at,now,opened){
 if(!list.length||!at||document.hidden)return []
 const key='sunday32.'+k,prev=get(key,null)
 const days=Object.fromEntries(list.map(x=>[x.d,[x.lo,x.hi,x.pop]]))
 if(prev?.id!==id){
   if(opened)set(key,{id,at,days})
   return []
 }
 if(!(at>prev.at))return []
 const changes=[]
 for(const x of list){
   const b=prev.days?.[x.d]
   if(!b||x.d<=new Date(now+8*H).toISOString().slice(0,10))continue
   const label=x.tag
   if(![x.lo,x.hi,b[0],b[1]].every(Number.isFinite))continue
   if(Math.abs(x.lo-b[0])>=3)changes.push(label+'低溫改為 '+x.lo+'°C，原先是 '+b[0]+'°C')
   else if(Math.abs(x.hi-b[1])>=3)changes.push(label+'高溫改為 '+x.hi+'°C，原先是 '+b[1]+'°C')
   else if(Number.isFinite(x.pop)&&Number.isFinite(b[2])&&Math.abs(x.pop-b[2])>=30)changes.push(label+'降雨機率從 '+b[2]+'% 改為 '+x.pop+'%')
 }
 return changes
}

