from pathlib import Path
def apply33(page):
    def edit(a,b):
        nonlocal page
        assert page.count(a)==1,(a,page.count(a))
        page=page.replace(a,b)
    def js(name):
        return Path(__file__).with_name(name+'.js').read_text('utf8')+'\n'
    start=page.index(' if(m<300)return care(',page.index('function note10('))
    end=page.index("\n}",page.index("return warm12('日常'",start))
    page=page[:start]+""" if(plan.cue&&m>=1020&&!/雨/.test(wx))return plan.cue
 if(m>=420&&m<1290&&temp>=20&&temp<30&&!/雨/.test(wx)){
  const line=personal135(k,n,slot,id===16)
  if(line)return line
 }
 return everyday32(k,m,n,id,wx,temp,obs32)"""+page[end:]
    edit("function note10(k,wx='',warn=false,temp=null){",js('daily32')+js('rhythm33')+"function note10(k,wx='',warn=false,temp=null,obs32=null){")
    edit('Math.min(4,options.length-1)','Math.min(6,options.length-1)')
    edit('hazard14,liveSnapshot?.current?.temp);','hazard14,liveSnapshot?.current?.temp,liveSnapshot?.current);')
    edit("颱風動向有更新，晚點再看看喔。","有颱風消息，晚點再看看喔。")
    start=page.index(" return (m<300?'夜深了':m<540?")
    end=page.index("+'，'+(prefs.welcome",start)
    page=page[:start]+" return ['早安','早呀','午安','下午好','傍晚好','晚上好',m<300?'夜深了':'晚安'][hourSlot32(m)]"+page[end:]
    edit('    const headline=changes[0]||',"""    const revision=weekly32(k,id,list,ok?source.at:0,now,false)
    if(revision.length)changes.splice(0,changes.length,...revision)
    const headline=changes[0]||""")
    edit('if(v.list.length){opened=v.id;', 'if(v.list.length){weekly32(v.k,v.id,v.list,v.at,Date.now(),true);opened=v.id;')
    edit("return '<header>'+stamp(fest,month,true)", """return '<header class="'+(sun?'sunday33':'')+'">'+stamp(fest,month,true)""")
    edit('if(document.hidden||seq!==epoch||k!==active||!force&&window.level30','if(navigator.onLine===false||document.hidden||seq!==epoch||k!==active||!force&&window.level30')
    edit("if(!toggle21.checked){if($('reason29'))","if(!toggle21.checked){render33(away,[]);if($('reason29'))")
    edit('     explain29(k,grade,reading||current',"""     try{
       const lines=rhythm33(k,rows,rain,now,reading,km<=5?hist:{},s?.at,official||alerts.some(x=>x.start<=now&&x.end>now)||!fresh(a,30)||!fresh(s,90))
       const headline=card?.join('')||''
       const extra=lines.filter(x=>!x.includes('舒適')&&!(x.startsWith('明早')&&/明天早|明早|明天清晨/.test(headline))&&!(x.startsWith('中午')&&/中午/.test(headline))&&!(/今晚|回家/.test(x)&&/晚上|今晚|傍晚/.test(headline))).map(x=>x.split('。')[0])
       render33(away,card?card[0]==='storm'?[]:extra.slice(0,1):lines)
     }catch{render33(away,[])}
     explain29(k,grade,reading||current""")
    page=page.replace("(d<0?'涼':'暖')","(d<0?'低':'高')")
    edit('id,theme,small,phase,','id,theme,small,phase,hourSlot32(m),')
    edit('const pose=Math.floor((Date.now()+28800000)/86400000)%3,festive=',"""const scene=wet?2:/寒流|低溫/.test(wx)?5:night?7:minutes>=set-80?3:[0,1,4,6][(Math.floor((Date.now()+28800000)/86400000)+(minutes<540?0:minutes<780?1:2))%4]
  const pose=scene===1?0:scene===4?2:1,festive=""")
    edit('data-family="three" stroke-linecap', """data-family="three" data-pose="'+scene+'" stroke-linecap""")
    edit("+umbrella+\n  p('M-33-27", """+umbrella+
  (scene===3?l('M-44-15H44','#ab744a',4)+l('M-40-14V0M40-14V0','#433738',3)+l('M-44-17H44','#f8c691',1):'')+
  (scene===3?'<g transform="translate(0 9)">':'')+
  (scene===3?l('M-30-26L-34-20V-12M-22-25L-24-21V-12','#263c4b',6)+l('M-36-11h6M-26-11h6',ink,3):
  p('M-33-27""")
    edit("H-22Z',ink)+\n  l('M-24-50","H-22Z',ink))+\n  l('M-24-50")
    edit("  p('M17-5L17-2","  (scene===3?l('M19-25L18-20V-12M26-25L27-20V-12',jeans,5)+l('M15-11h5M24-11h5',ink,2):p('M17-5L17-2")
    edit("  p('M16-47", "  '')+\n  p('M16-47")
    edit("  l('M-3-11L-4-3", """  (scene===3?'</g><g transform="translate(0 -1)">':'')+
  (scene===7?l('M-36-22v6',milk,.8)+el(-36,-13,5,6,'#ffd98740')+rect(-39,-17,6,8,'#ec9d4c')+rect(-38,-16,4,5,'#ffe399')+l('M-39-17h6M-39-9h6',ink,1):'')+
  (scene===6?l('M-36-22l-4-10m4 10v-9','#78955f',1)+all(5,i=>dot(-40+2*Math.cos(i*1.257),-32+2*Math.sin(i*1.257),1.6,milk))+dot(-40,-32,1.4,'#e8a63e')+dot(-36,-31,2,'#f99f89'):'')+
  l('M-3-11L-4-3""")
    edit("l('M-5-20L-11-25M5-20L11-25',skin,3.3)", "l(scene===4?'M-5-20L-11-25M5-20L11-25L12-32':'M-5-20L-11-25M5-20L11-25',skin,3.3)")
    edit(")+(extra?.prop||'')+'</g>'",")+(scene===3?'</g>':'')+(extra?.prop||'')+'</g>'")
    edit(' return (out+sparkle+(family?',""" const petal33=night?'#f5ca87':openSea?'#e5f4f0':terrain15==='city'?'#f7bda4':'#fff2cb'
 out+='<g opacity=".82" transform="translate('+(W-(phone?34:67))+' '+(H-5)+')">'+all(4,i=>{
   const x=i*7-11,y=-10-(i*13%19)
   return pen('M'+x+' 0q-4 -8 2 '+y,night?'#587374':'#678461',1)+el(x-3,y*.6,4,1.6,'#86a07c')+
   (wet?dot(x-4,y*.6-1,1.2,'#d3ecf6'):all(5,j=>dot(x+2+Math.sin(j*1.257)*2,y-8+Math.cos(j*1.257)*2,1.5,petal33))+dot(x+2,y-8,1.3,'#d9a650'))
 })+'</g>'
 return (out+sparkle+(family?""")
    page=page.replace("早安，星期三了耶。","早，今天也加油。").replace('下午想喝杯冰的嗎？','旅途還順利嗎？').replace('天快暗了，到家了嗎？','今天過得還好嗎？').replace("天快暗了，路上小心喔。","傍晚了，路上小心喔。")
    return page
