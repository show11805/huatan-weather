 if(value&&value.label!=='整點預報'){
   const prior=entry?.label==='整點預報'?null:entry
   const ref=value.series?.find(row=>Math.abs(row.t-value.t)<hour)?.temp
   const grade=judge21(value,prior,prior?.trial,now,ref)
   if(grade==='D'||grade==='E'){
     if(prior&&grade==='D'&&value.t>=prior.t)entry.trial={station:value.station,t:value.t,temp:value.temp}
     value=null
   }else{
     value.grade=value.held?'D':grade
     if(value.held&&prior?.trial)value.trial=prior.trial
     value.previous=prior?.station===value.station?prior?.previous:prior?.station
     value.fast=!!(prior&&prior.station===value.station&&value.t>prior.t&&value.t-prior.t<=hour&&Math.abs(value.temp-prior.temp)>=3)
   }
 }
 if(value&&value.label==='整點預報'&&entry?.label!=='整點預報'&&Number.isFinite(entry?.temp)&&entry.t<=now&&now-entry.t<75*60000)value=null
 if(value)entry={...value,saved:now,failures:0}
 else{
   old=true
   if(!entry||entry.t>now)entry={}
   entry.failures=Math.min(3,(entry.failures||0)+1)
   entry.failed=true
 }
 try{
   const next=JSON.stringify(entry)
   let raw
   try{raw=fm.readString(path);const last=JSON.parse(raw)
     if(Number.isFinite(last?.temp)&&last.t<=now&&last.t>entry.t&&last.label!=='整點預報'&&now-last.t<75*60000){entry=last;raw=next}
     else if(Number.isFinite(last?.temp)&&last.t<=now&&raw!==next)fm.writeString(path+'.previous',raw)
   }catch{}
   if(raw!==next)fm.writeString(path,next)
 }catch{}
}
old=old||!!entry?.failed
