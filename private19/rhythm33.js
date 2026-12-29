const paired33=new Map()
function rhythm33(k,rows,rain,now,reading,hist,at,blocked){
 const day=Math.floor((now+8*H)/(24*H))*24*H-8*H,h=(now-day)/H
 const good=rows.filter(x=>Number.isFinite(x.temp)&&x.temp>=-40&&x.temp<=55&&Number.isFinite(x.t))
 const wet=rain.filter(x=>Number.isFinite(x.pop)&&x.pop>=0&&x.pop<=100&&x.from<x.to&&x.to>now)
 const span=(a,b)=>good.filter(x=>x.t>=day+a*H&&x.t<day+b*H)
 const pops=(a,b)=>wet.filter(x=>x.from<day+b*H&&x.to>day+a*H)
 const lines=[],fmt=t=>Math.round(t*10)/10+'°C'
 if(!blocked&&now-at<=90*60000&&at<=now+60000&&(good.length||wet.length))paired33.set(k,{at,wet,good})
 else paired33.delete(k)
 if(blocked||!Number.isFinite(at)||now-at>90*60000||at>now+60000)return lines
 const morning=h>=5&&h<11,back=h>=15.5&&h<20.5,late=h>=20.5
 const a=late?30:back?Math.ceil(h):morning?11:Math.ceil(h),b=late?34:back?22:morning?15:Math.min(a+4,18)
 const target=span(a,b),p=pops(a,b),pop=Math.max(...p.map(x=>x.pop))
 const label=late?'明早 6–9 時':back?(prefs.roles?.[k]?.includes('工作地點')&&prefs.commute80!==false?'回家路上':'今晚'):morning?'中午前後':''
 if(label&&target.length===b-a&&target.every((x,i)=>x.t===day+(a+i)*H)){
  const temps=target.map(x=>x.temp),t=late?Math.min(...temps):back?temps.at(-1):Math.max(...temps)
  const tip=prefs.voice!=='warm'?'':pop>50?'帶把傘喔。':t<=15?'厚外套用得上。':t<20?'薄外套帶著喔。':t>=34?'水壺裝滿些吧。':morning&&reading?.temp<20&&t>=23?'裡面穿薄一點就好。':''
  lines.push(label+'預報 '+(late?'最低':back?'在 '+new Date(target.at(-1).t+8*H).getUTCHours()+' 時':'最高')+'約 '+fmt(t)+(pop>50?'，降雨機率最高 '+pop+'%':'')+(tip?'。'+tip:''))
 }
 if(reading&&Math.abs(reading.t-now)<=1800000){
  const y=hist[reading.t-24*H]
  if(Number.isFinite(y)&&Math.abs(y-reading.temp)>=2)lines.push('昨天同時段 '+fmt(y)+'，今天 '+fmt(reading.temp))
 }
 for(const other of prefs.saved){
   const prev=paired33.get(other)
   if(!places[other]||!prefs.saved.includes(k)||other===k||!prev||now-prev.at>90*60000||Math.abs(at-prev.at)>90*60000)continue
   const x=wet.find(v=>v.from<now+6*H&&prev.wet.some(w=>w.from===v.from&&w.to===v.to&&w.pop>50&&w.pop-v.pop>=30))
   const y=good.find(v=>v.t>now&&v.t<=now+4*H&&prev.good.some(w=>w.t===v.t&&Math.abs(w.temp-v.temp)>=3))
   const name=u=>(prefs.alias[u]?prefs.alias[u]+' · ':'')+places[u][1]
   if(x||y){
    const t=x?x.from:y.t,clock=new Date(t+8*H).getUTCHours()
    const v=x?prev.wet.find(w=>w.from===t&&w.to===x.to):prev.good.find(w=>w.t===t)
    lines.push((t>=day+24*H?'明天':'')+(x?clock+'–'+new Date(x.to+8*H).getUTCHours()+' 時降雨機率':clock+' 時預報')+' · '+name(k)+' '+(x?x.pop+'%':fmt(y.temp))+'，'+name(other)+' '+(x?v.pop+'%':fmt(v.temp)))
    break
   }
 }
 if(h>=5&&h<16&&pop<=20&&lines.length<2){
  const mild=span(Math.ceil(h),18).filter(x=>x.temp>=21&&x.temp<=26&&pops((x.t-day)/H,(x.t-day)/H+1).some(v=>v.from<=x.t&&v.to>=x.t+H&&v.pop<=20)&&!(x.wind>=8))
  const pair=mild.find((x,i)=>mild[i+1]?.t===x.t+H)
  if(pair&&!/雨/.test(reading?.sky||'')&&!wet.some(x=>x.from<pair.t+2*H&&x.to>pair.t&&x.pop>20))lines.push('今天較舒適的時段 · '+((pair.t-day)/H)+'–'+((pair.t-day)/H+1)+' 時，約 '+fmt(pair.temp))
 }
 return lines.slice(0,2)
}
function render33(away,lines){
 const box=away?$('area6')?.querySelector('.col6>.block6'):$('hours5')
 if(!box)return
 const old=box.querySelector('.rhythm33')
 if(!lines.length){old?.remove();return}
 const text=lines.join('\n')
 if(old?.textContent===text)return
 const el=old||document.createElement('div')
 el.className='rhythm33';el.textContent=text
 if(!old)box.append(el)
}

