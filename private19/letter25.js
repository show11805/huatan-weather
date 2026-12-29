 const mailNode25=$('mail25')
 // One issue per Taiwan week. UI stays usable when background data is unavailable.
 const letter25=(()=>{
  const D=86400000,root=$('mail25'),later=$('later25'),read=$('read25'),modal=$('letter25'),article=$('body25')
  const iso=t=>new Date(t).toISOString().slice(0,10),md25=t=>iso(t).slice(5).replace('-','/'),label=t=>'週'+'日一二三四五六'[new Date(t).getUTCDay()]
  let epoch=0,task=null,next=0,current='',model=null,timer,base='',prev='',opened='',memory=new Map()
  const locationName=k=>k==='10007080'?'花壇':places[k][1]
  const stamp=(fest,m,opened)=>{
    const winter=m===12||m<=2
    const art=fest&&/元旦|跨年|春節|元宵/.test(fest)?'<path d="M23 12v29m-4-4h8m-4-3v6"/><rect x="12" y="16" width="22" height="18" rx="8" fill="#c96548"/><path d="M13 22h20m-20 6h20M23 16q-8 9 0 18 8-9 0-18" stroke="#ffdfa6"/>':fest==='聖誕節'?'<path d="M23 10L10 34h26Z" fill="#28675b"/><path d="M23 34v6M15 26l15 3"/>':'<circle cx="28" cy="17" r="7" fill="#e7af62" stroke="none"/><path d="M5 36L18 20l8 8 5-4 10 12" fill="'+(winter?'#76959a':m<6?'#8ca984':m<9?'#428b88':'#b87a54')+'"/><path d="M6 37q8-6 17-2t17-1v9H6" fill="#315e5b" stroke="none"/><path d="M15 24l3-4 5 6-5-2Z" fill="#faf3de" stroke="none"/>'
    return '<svg class="stamp25" viewBox="0 0 70 56" aria-hidden="true"><g transform="translate(20 3) rotate(6 23 25)" stroke="#87633a" stroke-width="1.1"><rect x="2" y="2" width="42" height="46" fill="#fcf3d9" stroke="#d6bd93" stroke-width="2" stroke-dasharray="2 2"/><rect x="6" y="6" width="34" height="37" fill="'+(winter?'#d5e5e4':'#f3dbac')+'"/>'+art+'</g><g opacity=".65" stroke="currentColor" fill="none"><circle cx="19" cy="34" r="14"/><circle cx="19" cy="34" r="11"/><path d="M1 30q6-5 17 0t22 0m-39 5q6-5 17 0t22 0m-39 5q6-5 17 0t22 0"/></g></svg>'
  }
  const env=on=>'<svg class="env25" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"><path d="'+(on?'M2 10l10-8 10 8v11H2ZM2 10l10 6 10-6':'M2 5h20v15H2ZM2 6l10 8L22 6')+'"/></svg>'
  function data(k,now){
    const t=now+8*H,day=Math.floor(t/D)*D,sun=new Date(day).getUTCDay()===0&&t-day>=17*H
    const monday=day-((new Date(day).getUTCDay()+6)%7)*D+(sun?7*D:0)
    const id=iso(monday),date=md25(monday)+' — '+md25(monday+6*D)
    const thursday=new Date(monday+3*D),year=thursday.getUTCFullYear(),no=1+Math.floor((+thursday-Date.UTC(year,0,1))/(7*D))
    const source=memory.get(k),ok=source?.at<=now+60000&&now-source.at<=36*H
    const days=Array.from({length:7},(_,i)=>{
      const t=monday+i*D,d=iso(t),row=ok&&source.days[d],holiday=holidays10(new Date(t))?.[0]||''
      const tag=holiday||label(t)
      if(!Array.isArray(row)||!row.slice(0,2).every(Number.isFinite)||row.length<2||row[0]>row[1])return {t,d,tag,holiday}
      const [lo,hi,pop,wx,cold]=row
      return {t,d,lo,hi,pop,wx,cold,tag,holiday,ready:true}
    })
    const list=days.filter(v=>v.ready&&v.t>=day),changes=[]
    for(const x of list){
      const diff=source.changes?.[x.d]
      if(!diff||now-diff[0]>36*H||!Array.isArray(diff[1])||!diff[1].slice(0,2).every(Number.isFinite))continue
      const [lo,hi,pop,,cold]=diff[1]
      const temp=(n,l)=>x.tag+l+'預報調整為 '+(l==='高溫'?x.hi:x.lo)+'°C'
      if(x.cold&&x.cold!==cold)changes.push(x.tag+'有'+x.cold+'影響')
      else if(Math.abs(x.lo-lo)>=3)changes.push(temp(x.lo-lo,'低溫'))
      else if(Math.abs(x.hi-hi)>=3)changes.push(temp(x.hi-hi,'高溫'))
      else if(pop!=null&&x.pop!=null&&Math.abs(x.pop-pop)>=30)changes.push(x.tag+'降雨機率改為 '+x.pop+'%')
    }
    const hot=list.reduce((p,x)=>!p||x.hi>p.hi?x:p,null),low=list.reduce((p,x)=>!p||x.lo<p.lo?x:p,null)
    let drop=0,fall
    for(let i=1;i<list.length;i++){
      const diff=list[i-1].hi-list[i].hi
      if(list[i].t-list[i-1].t===D&&diff>drop){fall=list[i];drop=diff}
    }
    const wet=list.filter(x=>x.pop>=50),dry=list.filter(x=>x.pop!=null&&x.pop<=20&&/晴/.test(x.wx)&&!/雨/.test(x.wx))
    const headline=changes[0]||(!list.length?'這週的預報還在等氣象署更新':drop>=4?fall.tag+'白天約 '+fall.hi+'°C，'+comfort273(fall.hi):wet.length?wet[0].tag+'降雨機率 '+wet[0].pop+'%':hot.hi>=34?hot.tag+'上看 '+hot.hi+'°C，白天偏熱':low.lo<=16?low.tag+'低溫約 '+low.lo+'°C，外套帶著':hot.tag+'白天約 '+hot.hi+'°C，'+(comfort273(hot.hi)))
    const festive=days.map(x=>x.holiday).filter(Boolean)
    return {k,id,date,year,no,day,sun,days,list,changes,hot,low,wet,dry,headline,drop,fall,at:ok?source.at:0,fest:festive.find(f=>f==='元旦')||festive[0],month:new Date(monday).getUTCMonth()+1}
  }
  const editions26=new Map()
  let displayed26='',retry26=0
  const throttle26=new Map()
  function draw(){
    const now=Date.now(),raw=memory.get(active),saved=editions26.get(active),minute=Math.floor(now/60000)
    if(saved&&saved.raw===raw&&saved.minute===minute&&(!raw||now-raw.at<=36*H))model=saved.model
    else{
      model=data(active,now)
      editions26.delete(active);editions26.set(active,{minute,model,raw})
      if(editions26.size>4)editions26.delete(editions26.keys().next().value)
    }
    const {k,id,sun,headline,date,fest,month}=model
    const seen=opened===id||get('opened25','')===id
    const invite=sun&&!seen&&get('later25','')!==id&&prev!==id
    const title=(sun?'下週':'本週')+'天氣來信'
    const key=[k,id,seen,invite,headline,title,fest,model.changes.length].join('|')
    if(root.dataset.key===key)return
    root.dataset.key=key
    root.classList.toggle('sealed25',invite)
    later.hidden=!invite
    const caption=title+'　'+date+'　›';if($('postal25').textContent!==caption)$('postal25').textContent=caption
    read.innerHTML='<span class="line25">'+env(seen)+esc(invite?'下週'+locationName(k)+'天氣的信到了':title)+(invite?'':'<small>'+(model.changes.length?'已更新':date)+'</small>')+'</span><strong>'+esc(invite?'打開看看下週天氣來信':headline)+'</strong>'+stamp(fest,month,seen)+'<span class="arrow25">›</span>'
    read.setAttribute('aria-label',read.textContent.replace(/\s+/g,' ')+'，閱讀完整週報')
  }
  function letter(x){
   const {id,k,sun,date,year,no,day,days,list,changes,hot,low,wet,dry,headline,drop,fall,at,fest,month}=x
   const nick=prefs.welcome&&prefs.nick?prefs.nick+'，':''
   const who=locationName(k),title=(sun?'下週':'本週')+'天氣來信'
   const greeting=sun?nick+(new Date(Date.now()+8*H).getUTCHours()>=19?'週日晚安。':'週日傍晚好。'):nick+'幫你看了看'+who+'這週的天氣。'
   const first=list[0],intro=!first?'預報還沒到齊，晚點再來看。':
    drop>=4&&fall!==first?fall.tag+'白天降溫，'+hot.tag+'氣溫最高。':
    first.lo<=16?first.tag+'早晚'+comfort273(first.lo)+'，白天約 '+first.hi+'°C。':
    first.pop>=50?first.tag+'有機會下雨。':first.tag+'白天約 '+first.hi+'°C。'
   const groups=[]
   for(const item of list){
     const g=groups.at(-1),a=g?.[0]
     if(a&&!item.holiday&&!a.holiday&&g.length<3&&item.t-g.at(-1).t===D&&item.wx===a.wx&&item.cold===a.cold&&Math.abs(item.hi-a.hi)<=2&&Math.abs(item.lo-a.lo)<=2&&g.every(v=>comfort273(v.lo)===comfort273(item.lo)&&comfort273(v.hi)===comfort273(item.hi)&&Math.abs(v.hi-item.hi)<=2&&Math.abs(v.lo-item.lo)<=2&&v.pop!=null&&item.pop!=null&&Math.abs(v.pop-item.pop)<30&&(v.pop>=50)===(item.pop>=50)&&(v.pop>=70)===(item.pop>=70)))g.push(item)
     else groups.push([item])
   }
   const range=(g,key)=>{const arr=g.map(v=>v[key]),a=Math.min(...arr),b=Math.max(...arr);return a===b?a+'°C':a+' 至 '+b+'°C'}
   const tag=v=>esc(v.tag)+' <small>'+md25(v.t)+'</small>'
   const cues=new Map(),used=new Set()
   const offer=(g,type,lines)=>{
     if(!g||used.has(type)||cues.has(g)||cues.size>=2)return
     used.add(type);cues.set(g,lines[(no+Number(k)+groups.indexOf(g))%lines.length])
   }
   const rainy=groups.find(g=>g.some(v=>v.pop>=50))
   if(rainy)offer(rainy,'rain',rainy.some(v=>v.lo<=15)?['天冷又有雨，怕你回來一路濕答答，傘帶著喔。','傘帶著喔，回家那段路別淋濕了。']:['傘放包包裡吧，怕你回來剛好碰上雨。','傘帶著喔，回家那段路別淋濕了。'])
   for(const g of groups){
     const a=g[0]
     if(a.lo<=17&&a.hi-a.lo>=8)offer(g,'coat',['早晚溫差大，外套挑件好穿脫的喔。','早上涼，外套先帶著，白天再看看。'])
     else if(a.lo<=15)offer(g,'coat',['回來晚的話，穿那件暖一點的外套喔。','早上被窩外面會有點冷，外套先放床邊吧。'])
     else if(a.hi>=34)offer(g,'hot',['這天熱，水壺裝滿再出門喔。','外頭熱，走騎樓那邊會涼快些喔。'])
     else if(a.hi>=20&&dry.includes(a))offer(g,'sun',['趁有太陽曬曬被子，晚上就有你喜歡的陽光味了。','這天曬個被子，晚上蓋起來香香的。'])
   }
   const segments=groups.map(g=>{
    const a=g[0],pop=g.map(x=>x.pop).filter(Number.isFinite)
    const rain=pop.length?'<span class="rain26">降雨機率最高 '+Math.max(...pop)+'%。</span>':''
    return '<section><h3>'+tag(a)+(g.length>1?' ～ '+tag(g.at(-1)):'')+'</h3><p>'+esc((a.cold?a.cold+'影響，':'')+(a.wx?a.wx+'。':''))+'<span class="temp26">低溫約 '+range(g,'lo')+'，</span><span class="temp26">白天高溫約 '+range(g,'hi')+'。</span>'+rain+'</p>'+(cues.has(g)?'<p class="cue25">'+esc(cues.get(g))+'</p>':'')+'</section>'
   }).join('')
   const notes=hot?[['最高溫的一天',hot.tag+'，高溫約 '+hot.hi+'°C'],['早晚穿搭',low.tag+'低溫約 '+low.lo+'°C，'+(low.lo<=16?'暖外套先留著':low.lo<23?'薄外套帶著':'穿輕便一點')],['帶傘日',wet.length?wet.map(v=>v.tag).join('、'):list.some(x=>x.pop==null)?'部分時段待補':'目前沒有達 50% 的時段'],['洗曬衣物',dry.length?dry.slice(0,3).map(v=>v.tag).join('、')+'有陽光，降雨機率較低':'目前還沒有明顯適合的日子'],['降溫幅度',drop?fall.tag+'白天比前一天低 '+drop+'°C':'目前沒有明顯降溫']]:[]
   const missing=days.filter(v=>v.t>=day&&!v.ready).map(v=>v.tag)
   return '<header>'+stamp(fest,month,true)+'<div class="cap25">WEATHER LETTERS　/　'+year+' · '+String(no).padStart(2,'0')+'</div><h2 id="heading25">'+title+'</h2><div>'+esc(cities[places[k][0]]+' '+places[k][1])+'　'+date+'</div></header>'+
    '<div class="opening25"><b>'+esc(greeting)+'</b><p>'+esc(intro)+'</p></div>'+
    (changes.length?'<div class="delta25"><b>這週的天氣有些變化</b><p>'+esc(changes.slice(0,3).join('。'))+'。</p></div>':hot?'<h3 class="lead25">'+esc(headline)+'</h3>':'')+
    segments+(missing.length?'<p class="note25">'+esc(missing.join('、'))+'的預報待補。</p>':'')+
    (notes.length?'<h3 class="notes25">生活小筆記</h3><dl>'+notes.map(([l,r])=>'<dt>'+l+'</dt><dd>'+esc(r)+'</dd>').join('')+'</dl>':'')+
    '<footer>中央氣象署鄉鎮預報'+(at?' · '+md25(at+8*H)+' '+hm(at)+' 整理':'')+'<br>降雨機率採各日半日預報最高值。'+(at&&Date.now()-at>18*H?'目前為先前預報。':'')+'</footer>'
  }
  function open(){
   draw();const v=model
   const key=[v.k,v.id,v.at,v.day,v.sun,v.sun&&new Date(Date.now()+8*H).getUTCHours(),v.headline,v.changes.join(),prefs.welcome,prefs.nick,Math.floor(Date.now()/3600000)].join('|')
   if(key!==displayed26){
     article.innerHTML=letter(v)
     displayed26=key
   }
   if(!modal.open)modal.showModal()
   modal.scrollTop=0;article.scrollTop=0;article.focus({preventScroll:true})
   if(v.list.length){opened=v.id;set('opened25',opened);draw()}
   else refresh(true)
  }
  function refresh(force=false){
   if(document.hidden||ask10)return
   const k=active,now=Date.now()
   if(k!==current){
     current=k;retry26=throttle26.get(k)?.count||0;epoch++;clearTimeout(timer);task?.abort();task=null;next=0
     if(memory.has(k))next=memory.get(k).checked||0
     if(!memory.has(k)){
       const cache=get('weekly25',null)
       if(cache?.k===k&&cache.data?.days&&now-cache.data.at<36*H){memory.set(k,cache.data);remember31(k,cache.data)}
     }
   }
   const issueKey=Math.floor((now+8*H)/H)
   if(model&&model.k===k&&base!==issueKey&&new Date(now+8*H).getUTCDay()===0&&new Date(now+8*H).getUTCHours()===17)next=0
   if(base!==issueKey||model?.k!==k){base=issueKey;draw()}
   if((throttle26.get(k)?.until||0)>now)return
   if(task||now<next&&!force||!navigator.onLine||window.lettersEconomy23&&!force)return
   next=now+30*60000
   const seq=++epoch
   clearTimeout(timer)
   timer=setTimeout(async()=>{
     if(!force)await quiet175()
     if(document.hidden||seq!==epoch||k!==active){if(seq===epoch)next=0;return}
     const controller=task=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000)
     try{
       const r=await fetch('/letter25/'+k,{signal:controller.signal,priority:'low'})
       if(r.status===401||r.status===403||r.status===429){throttle26.set(k,{until:Date.now()+1800000,count:2});return}
       if(!r.ok)throw Error()
       const v=await r.json()
       if(seq!==epoch||active!==k)return
       const valid26=([date,row])=>date>=iso(Date.now()+8*H)&&Array.isArray(row)&&row.length>=2&&
         row.slice(0,2).every(t=>Number.isFinite(t)&&t>=-40&&t<=55)&&row[0]<=row[1]&&
         (row[2]==null||Number.isFinite(row[2])&&row[2]>=0&&row[2]<=100)
       if(!v?.days||!Object.entries(v.days).some(valid26)||!Number.isFinite(v.at)||
          v.at>Date.now()+60000||Date.now()-v.at>36*H||memory.get(k)?.at>v.at)throw Error('incomplete week')
       for(const item of Object.entries(v.days))if(item[0]>=iso(Date.now()+8*H)&&!valid26(item))delete v.days[item[0]]
       const previous29=memory.get(k)
       if(previous29&&Date.now()-previous29.at<6*H&&Object.entries(previous29.days).some(item=>valid26(item)&&!v.days[item[0]]))return
       throttle26.delete(k);retry26=0
       if(memory.get(k)?.at===v.at&&model?.k===k&&model.at===v.at){memory.get(k).checked=next=Date.now()+1800000;return}
       v.checked=Date.now()+30*60000;memory.delete(k);memory.set(k,v)
       if(memory.size>4)memory.delete(memory.keys().next().value)
       if(k===prefs.base||k===home&&!prefs.base)set('weekly25',{k,data:v})
       if(document.hidden){base='';return}
       if(!force)await quiet175()
       if(seq!==epoch||active!==k)return
       remember31(k,v)
       if(v.comparison31||previous29?.comparison31)tips21()
       draw()
       if(modal.open&&model.k===k&&!article.querySelector('section')&&model.list.length)open()
     }catch{if(seq===epoch){next=Date.now()+[2,8,30][Math.min(2,retry26++)]*60000;throttle26.set(k,{until:next,count:retry26})}}
     finally{clearTimeout(timeout);if(task===controller)task=null}
   },force?0:450)
  }
  read.onclick=open
  later.onclick=()=>{prev=model.id;set('later25',prev);draw()}
  $('postal25').onclick=()=>{$('post').close();open()}
  $('close25').onclick=()=>modal.close()
  const outside26=e=>{
    const r=modal.getBoundingClientRect()
    return e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)
  }
  let down26
  modal.addEventListener('pointerdown',e=>{down26=e.isPrimary&&e.button===0&&outside26(e)?e:null})
  modal.addEventListener('pointercancel',()=>{down26=null})
  modal.addEventListener('pointermove',e=>{if(down26&&Math.hypot(e.clientX-down26.clientX,e.clientY-down26.clientY)>9)down26=null})
  modal.addEventListener('click',e=>{
    if(down26&&outside26(e)&&Math.hypot(e.clientX-down26.clientX,e.clientY-down26.clientY)<10)modal.close()
    down26=null
  })
  modal.addEventListener('close',()=>{down26=null})
  document.addEventListener('wake24',()=>refresh())
  addEventListener('connected18',()=>refresh(true))
  everyMinute18(()=>refresh())
  const schedule=()=>{
    const now=Date.now(),local=new Date(now+8*H)
    if(local.getUTCDay()!==0||local.getUTCHours()>=17||document.hidden)return
    const ms=17*H-(now+8*H)%D
    clearTimeout(schedule.id);schedule.id=setTimeout(()=>{schedule.id=0;refresh()},ms+25)
  }
  document.addEventListener('wake24',schedule)
  everyMinute18(()=>{if(!schedule.id)schedule()})
  schedule()
  return refresh
 })()
