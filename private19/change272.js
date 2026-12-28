// Compare only the same town and valid times. Keep two compact editions on this device.
 const cache272=new Map()
 function editions272(key,at,now,build){
   let state=cache272.get(key)
   if(!state){
     state=get(key,{})
     if(!Number.isFinite(state?.at)||!state.data||typeof state.data!=='object')state={}
     if(cache272.size>=24)cache272.delete(cache272.keys().next().value)
     cache272.set(key,state)
   }
   if(state.at>at)return null
   if(state.at!==at){
     const data=build()
     if(!data)return null
     const same=state.at&&at-state.at<=12*H&&JSON.stringify(state.data)===JSON.stringify(data)
     const prev=same?state.prev:at-state.at<=12*H?{at:state.at,data:state.data}:null
     state={at,data,prev,changed:same?state.changed:at}
     cache272.set(key,state)
     set(key,state)
   }
   return now-state.changed<3*H&&now-state.prev?.at<=12*H?state:null
 }
 function warning272(k,a,alerts,now,bar){
   const pair=a&&editions272('warnings272.'+k,a.at,now,()=>alerts.filter(x=>x.label&&x.end>x.start).map(x=>[x.label,x.start,x.end]))
   const prior=pair?.prev?.data
   let text=''
   if(Array.isArray(prior)){
     const level=x=>/超大豪雨/.test(x)?4:/大豪雨/.test(x)?3:/豪雨/.test(x)?2:/大雨/.test(x)?1:0
     for(const [name,start,end] of pair.data){
       if(end<=now)continue
       if(prior.some(([n,b,e])=>n===name&&b===start&&e===end))continue
       if(prior.some(([n,,e])=>e>now&&(level(n)&&level(name)>level(n)||/海上/.test(n)&&/陸上/.test(name)&&/颱風/.test(n)&&/颱風/.test(name)))){
         text='警特報升級';break
       }
       text=prior.some(([n])=>n===name||level(n)&&level(name)||/颱風/.test(n)&&/颱風/.test(name))?'警特報更新':'新增警特報'
     }
   }
   const badge=bar?.querySelector('[data-change272]')
   if(!text){badge?.remove();return ''}
   if(bar&&!bar.hidden&&badge?.textContent!==text+' · '){
     const el=badge||document.createElement('span')
     el.dataset.change272='';el.textContent=text+' · '
     if(!badge)bar.prepend(el)
   }
   return text
 }
 function change272(k,at,rows,rain,now,card,official){
   const pair=editions272('change272.'+k,at,now,()=>{
     const t={},p={}
     for(const x of rows)if(x?.t>=at-H&&x.t<=at+36*H&&x.t%H===0&&Number.isFinite(x.temp)&&x.temp>=-40&&x.temp<=55)t[x.t]=x.temp
     for(const x of rain||[])if(x?.from>=at-3*H&&x.from<=at+24*H&&x.to-x.from===3*H&&x.from%H===0&&Number.isFinite(x.pop)&&x.pop>=0&&x.pop<=100)p[x.from]=x.pop
     return Object.keys(t).length?{t,p}:null
   })
   const old=pair?.prev?.data
   if(!old?.t||!old.p||card?.[0]==='storm')return card
   const {t,p}=pair.data
   const time=x=>(Math.floor((x+8*H)/(24*H))>Math.floor((now+8*H)/(24*H))?'明天':'')+new Date(x+8*H).toISOString().slice(11,16)
   const wet=Object.keys(p).map(Number).filter(x=>x+3*H>now&&x<now+9*H&&p[x]>=50).sort((a,b)=>Number(p[b]>=70)-Number(p[a]>=70)||a-b)
   const w=wet[0],rainUp=Number.isFinite(old.p[w])&&p[w]-old.p[w]>=30
   const times=Object.keys(t).map(Number).filter(x=>x>now&&x<=now+24*H&&Number.isFinite(old.t[x])).sort((a,b)=>a-b)
   const changed=times.find(x=>Math.abs(t[x]-old.t[x])>=3)
   const onset=values=>times.find(x=>times.some(y=>y<x&&x-y<=6*H&&values[y]-values[x]>=4.5&&
     Array.from({length:(x-y)/H},(_,i)=>y+i*H).every(t=>times.includes(t))))
   const early=onset(t),before=onset(old.t)
   const sooner=early&&before-early>=3*H&&t[early]<old.t[early]
   const note=sooner?'預計降溫時間提早約 '+(before-early)/H+' 小時':changed?time(changed)+' 預報'+(t[changed]>old.t[changed]?'上修':'下修')+Number(Math.abs(t[changed]-old.t[changed]).toFixed(1))+'°C':''
   const rainNote=rainUp?'降雨機率從 '+old.p[w]+'% 升到 '+p[w]+'%':''
   if(card?.[1]?.includes('氣象署'))return card
   if(card?.[0]==='rain'){
     return rainUp?[card[0],rainNote,...card.slice(2)]:card
   }
   if(card&&/低約|高約/.test(card[1])){
     if(rainUp)return [...card.slice(0,5),rainNote+'，傘帶著喔。']
     if(wet.length||!note)return card
     const down=card[1].includes('低約')
     if(sooner&&down)return [...card.slice(0,5),note+'。']
     if(!changed||t[changed]>=34||down!==(t[changed]<old.t[changed]))return card
     return [...card.slice(0,5),time(changed)+(down?' 比原先預估涼一些。':' 比原先預估暖一些。')]
   }
   if(!note)return card
   const x=sooner?early:changed,up=t[x]>old.t[x]
   return [up?'warm':'cold','天氣有變化',note,sooner?time(x)+' 約':'最新預報約',t[x]+'°C',
     wet.length?'傘帶著喔，回家那段路別淋濕了。':up?(t[x]>=30?'水壺裝滿點，今天用得上。':t[x]<18?'氣溫調高了些，外套還用得上。':'外套挑件好穿脫的，暖了就能脫。'):t[x]>=34?'降溫後還是熱，水壺帶著喔。':t[x]>=25?'雖然降了些，晚點還是暖喔。':t[x]<=16?'怕冷的話，帶件暖一點的外套吧。':'風一吹會涼些，薄外套帶著喔。']
 }
