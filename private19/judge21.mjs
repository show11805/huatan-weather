// No timers, device identifiers or network access. Embedded unchanged in both clients.
export function judge21(x,old,trial,now,ref,supported=false){
 const age=now-x?.t,minute=60000
 if(!Number.isFinite(x?.t)||age<0||age>=75*minute||!Number.isFinite(x.temp)||x.temp< -45||x.temp>55)return 'E'
 const grade=age>=30*minute||x.km>15?'C':age>=20*minute||x.km>5?'B':'A'
 if(!old||old.t>now||now-old.t>=75*minute||!Number.isFinite(old.temp))return grade
 if(x.t<old.t)return 'D'
 const same=x.station===old.station
 const jump=same&&x.t-old.t<=15*minute&&Math.abs(x.temp-old.temp)>=8
 const bounce=!same&&now-old.t<20*minute&&old.previous===x.station
 const confirmed=trial&&trial.station===x.station&&trial.t<x.t&&x.t-trial.t<=30*minute&&Math.abs(trial.temp-x.temp)<3
 if(!confirmed&&(bounce||jump&&!supported&&!(Number.isFinite(ref)&&Math.abs(ref-x.temp)<=3)))return 'D'
 return grade
}
