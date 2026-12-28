def polish28(s):
    def rep(a,b):
        nonlocal s
        assert a in s,a
        s=s.replace(a,b)
    rep("!places[k][5]||memory.has", "memory.has")
    rep("if(kind==='obs'&&!places[k][5])return null;", "")
    rep("!places[active][5]||obs&&","obs&&")
    rep("kind==='obs'&&!places[active][5]||fresh95","fresh95")
    rep("if(v.data.StationId&&places[k][5]&&v.data.StationId!==places[k][5])","if(v.data.near28?v.data.near28.town!==k:v.data.StationId&&v.data.StationId!==places[k][5])")
    rep("prev=Date.parse(prior?.ObsTime?.DateTime)","prev=prior?.StationId===v.data.StationId?Date.parse(prior?.ObsTime?.DateTime):NaN")
    rep("return {s,e:real?e:null,sourceTime","""const near=o?.data?.near28,g=o?.data?.GeoInfo
   const site=real?((near?.cross?(g?.TownName||'')+' · ':'')+String(o.data.StationName).replace(/站$/,'')+'站'+(near?.far||near?.town==='68000050'?' · '+near.km.toFixed(near.town==='68000050'?2:1)+' 公里':'')):''
   return {s,station28:o?.data?.StationId,km28:near?.km,e:real?e:null,sourceTime""")
    rep("o.data.StationName+'站 實測 '+hm(t)","site+(now-t>2400000?' 先前觀測 ':now-t>1200000?' 最近觀測 ':' 實測 ')+hm(t)")
    rep("places[k][6]+' km'","(latest.km28??places[k][6])+' 公里'")
    for k in ['active','k']:
        rep('places['+k+'][5],'+('latest.' if k=='active' else '')+'e.Weather','latest.station28,'+('latest.' if k=='active' else '')+'e.Weather')
    rep("(!x.StationId||!entry?.station", "(x.near28?.town===code||!x.StationId||!entry?.station")
    rep("label:x.StationName+'站'", "label:x.StationName.replace(/站$/,'')+'站'+(x.near28?.far?' '+x.near28.km.toFixed(1)+' 公里':'')")
    rep("m<270?'夜深了':m<a+180?'早安':m<690?'上午好':m<810?'午安':m<b-35?'下午好':m<b+30?'向晚了':'晚安'", "m<300?'夜深了':m<540?'早安':m<660?'上午好':m<810?'午安':m<1020?'下午好':m<1140?'傍晚好':m<1290?'晚上好':'晚安'")
    rep('const slot=m<270?4:m<690?0:m<810?1:m<set-35?2:m<set+30?3:4','const slot=m<300?4:m<660?0:m<810?1:m<1020?2:m<1140?3:4')
    rep(".map(x=>x.info.phenomena+x.info.significance+' 至 '", ".map(x=>(Date.parse(x.validTime.startTime)>now?'預告 · ':'')+x.info.phenomena+x.info.significance+' 至 '")
    rep('note10(k,wx,warn,temp)',"note10(k,e&&now-Date.parse(latest.sourceTime)<1200000&&e.Weather||wx,warn.split('、').filter(x=>!x.startsWith('預告')).join('、'),temp)".replace('warn.split',"(warn||'').split"))
    a=s.index(' if(/颱風/.test(risk))return care')
    b=s.index(' if(plan.cue)',a)
    s=s[:a]+""" if(/颱風/.test(risk))return care(['颱風動向有更新，晚點再看看喔。','有颱風消息，回家路上多留意風雨喔。'])
 if(/豪雨|大雨|雷雨|強風|大風/.test(risk))return care(['路上慢慢來喔。','回家那段路，平安順順的喔。'])
 if(/低溫/.test(risk)&&temp!=null&&temp<17)return care(['手有點冰的話，口袋裡暖一暖喔。','今天有點冷，來杯熱的吧。'])
 if(/高溫/.test(risk)&&temp>=30)return care(['水壺裝滿再出門喔。','喝口水，歇一會兒吧。'])
 if(m<300)return care(['這個時間，窗外應該很安靜吧。','希望今晚睡得舒服。'])
 if(/雨/.test(wx))return care(['如果碰上雨，別淋濕了喔。','要是路面濕，慢慢走喔。'])
"""+s[b:]
    rep("warn&&!unverified&&(hazard14||true)","warn&&!unverified&&hazard14")
    rep("liveSnapshot?.current?.sky,warn", "Date.now()-liveSnapshot?.current?.t<1200000?liveSnapshot?.current?.sky:'',warn")
    rep("!['72G600','C0G910','A0G720'].includes(x.station)","(x.near28?.town!=='10007080'&&!['72G600','C0G910','A0G720'].includes(x.station))")
    rep('||x.t<obs||','||(x.t<obs&&(!liveSnapshot?.current||x.station===liveSnapshot.current.station))||')
    rep("const prefix=x?.station==='72G600'?", "const prefix=x?.near28?((x.near28.cross?x.near28.area+'・':'')+x.name.replace(/站$/,'')+'站'+(x.near28.far?' · '+x.near28.km.toFixed(1)+' 公里':'')):x?.station==='A0G720'?'彰化市・彰師大站':x?.station==='72G600'?")
    rep("label:x.name+'站',t:x.t","label:x.name.replace(/站$/,'')+'站'+(x.near28?.far?' '+x.near28.km.toFixed(1)+' 公里':''),t:x.t")
    rep("if(temp<20)return '外頭涼涼的，外套穿著舒服些。'", "if(temp<20)return care(['今天涼涼的，路上慢慢來喔。','外頭有點涼，喝點熱的吧。','今天涼涼的，手還暖嗎？'])")
    rep('天冷早點鑽被窩，今天辛苦了。','晚上涼，喝口熱的吧。')
    rep('這麼晚了，還沒睡呀？','祝你今晚好眠。')
    rep("let label=sky(wx)?'預報 '+wx:sky(e?.Weather)?'觀測 '+e.Weather:''","let label=sky(e?.Weather)&&source.includes(' 實測 ')?'觀測 '+e.Weather:sky(wx)?'預報 '+wx:sky(e?.Weather)?'先前觀測 '+e.Weather:''")
    rep('</head>',"""<style>.memo21[data-band="mild"]{--tone:#c4dfd4;--bg:#182e31;--edge:#435f61}
[data-theme="white"] .memo21[data-band="mild"]{--tone:#276056;--bg:#f0f7f2;--edge:#ccded6}</style></head>""")
    return s.replace('Scriptable 19.3 小型','Scriptable 19.4 小型').replace('更新小工具 19.3','更新小工具 19.4')
