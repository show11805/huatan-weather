"""Bridge forecast publication gaps in the reading only. Keep raw feeds for tips."""
def bridge261(page):
    def swap(old, new):
        nonlocal page
        if page.count(old) != 1:
            raise ValueError('Unexpected reading template: '+old[:55])
        page=page.replace(old,new)

    swap('const pulse18=new EventTarget()',r"""
function estimate261(temp,rh,wind){
 const ok=(v,min,max)=>v!=null&&String(v).trim()&&+v>=min&&+v<=max
 if(!ok(temp,-45,65)||!ok(rh,0,100)||!ok(wind,0,100))return ''
 const vap=rh/100*6.105*Math.exp(17.27*temp/(237.7+Number(temp)))
 return '體感估計 '+(+temp+.33*vap-.7*wind-4).toFixed(1)+'°'
}
function hour261(t,now){
 const taipei=x=>new Date(x+28800000).toISOString()
 return (taipei(t).slice(0,10)===taipei(now).slice(0,10)?'':'明天 ')+taipei(t).slice(11,16)
}
const pulse18=new EventTarget()""")
    swap(" function reading91(s,o){",r"""
 function view261({s,e,temp,wx,source,base},feel,now){
   const sky=v=>typeof v==='string'&&/^[一-龥、，]{1,26}$/.test(v)&&!/未知|不明|無資料|待更新|暫缺|缺測/.test(v)?v:''
   const next=base+H, canUse=s&&s.at<=now+60000&&now-s.at<6*H&&next>now&&next-now<=H
   let label=sky(wx)?'預報 '+wx:sky(e?.Weather)?'觀測 '+e.Weather:''
   let apparent=feel!==null?'預報體感 '+feel+'°':estimate261(temp,e?.RelativeHumidity,e?.WindSpeed)
   if(canUse&&(!label||!apparent||temp===null)){
     const time=hour261(next,now)
     if(!label){
       const skyNext=sky(point(s,'天氣現象','Weather',next))
       if(skyNext)label=time+' 預報 '+skyNext
     }
     if(!apparent){
       const value=valid(point(s,'體感溫度','ApparentTemperature',next),-60,75)
       if(value!==null)apparent=time+' 預報體感 '+value+'°'
     }
     if(temp===null){
       temp=valid(point(s,'溫度','Temperature',next))
       if(temp!==null)source='預報 '+time
     }
   }
   return {label:label||'暫無天氣現象資料',apparent:apparent||'暫無體感資料',temp,source:temp===null?'暫無氣溫資料':source}
 }
 function reading91(s,o){""")
    swap('   const brief85=s&&now-', '   const view= view261(latest,feel,now);\n   const brief85=s&&now-')
    swap("esc('預報 '+wx)","esc(view.label)")
    swap("esc(source+age)","esc(view.source+age)")
    swap("temp===null?'—':temp.toFixed(e?1:0)", "view.temp===null?'—':view.temp.toFixed(e?1:0)")
    swap("""<span class="feel13">預報體感 '+number(feel,'°')+'""","""<span class="feel13">'+esc(view.apparent)+'""")
    swap("esc(source)+' · '+(e?", "esc(view.source)+' · '+(e?")
    start=page.index("    const feel=one('#feels');\n    feel.textContent='體感待更新';")
    end=page.index('    const h=liveSnapshot.history',start)
    swap(page[start:end],'')
    swap("    const prefix=x?.station===", """    if(x){
      const feel=one('#feels'),f=liveSnapshot.feeds?.forecast
      let label=estimate261(x.temp,x.rh,x.wind)
      if(!label&&Array.isArray(f?.value?.hours)&&f.at<=now+60000&&now-f.at<21600000){
        const base=now-now%3600000
        for(const t of [base,base+3600000]){
          const v=f.value.hours.find(r=>r?.t===t)?.feel
          if(Number.isFinite(v)&&v>=-60&&v<=75){
            label=(t===base?'':hour261(t,now)+' ')+'預報體感 '+v+'°'
            break
          }
        }
      }
      label=label||'暫無體感資料'
      if(feel.textContent!==label)feel.textContent=label
    }
    const prefix=x?.station===""")
    # Display-only prior issue. Weak keys allow the existing feed cache to evict it.
    swap(' function view261(',''' const prior27=new WeakMap()
 function view261(''')
    swap('        keep91(path,v);return v','''        if(kind==='short'&&old&&old!==v&&old.at<v.at&&Date.now()-old.at<90*60000)prior27.set(v,{at:old.at,data:old.data})
        if(kind==='obs'&&old&&Date.parse(old.data?.ObsTime?.DateTime)>Date.parse(v.data?.ObsTime?.DateTime))return old
        keep91(path,v);return v''')
    swap("   const next=base+H, canUse=",'''   const prior=prior27.get(s),safe=prior&&now-prior.at<90*60000
   const next=base+H, canUse=''')
    swap('   if(canUse&&(!label', '''   if(safe){
     const prefix=hm(prior.at)+' 查詢 · '
     if(!label){
       const prev=sky(point(prior,'天氣現象','Weather',now))
       if(prev)label=prefix+'預報 '+prev
     }
     if(!apparent){
       const value=valid(point(prior,'體感溫度','ApparentTemperature',base),-60,75)
       if(value!==null)apparent=prefix+'預報體感 '+value+'°'
     }
     if(temp===null){
       temp=valid(point(prior,'溫度','Temperature',base))
       if(temp!==null)source=prefix+'預報 '+hm(base)
     }
   }
   if(canUse&&(!label''')
    return page
