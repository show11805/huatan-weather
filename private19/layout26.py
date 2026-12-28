"""Private layout pass after the report and its weather controls have been assembled."""
from pathlib import Path
import re
import json

def polish26(page):
    def swap(old,new):
        nonlocal page
        if page.count(old)!=1:
            raise ValueError('26.0 layout anchor: '+old[:58])
        page=page.replace(old,new)

    # Keep original elements and their anchors. No fixed mobile toolbar.
    page=re.sub(r'(<section id="(?:today|tomorrow)">\s*<h2>([^<]+)</h2>\s*<details class="expand61"><summary>)[^<]+',r'\1\2　分時與生活指數',page)
    nav=re.search(r'<nav>.*?</nav>',page,re.S)[0]
    swap(nav,'')
    swap('<div id="hours5">',nav.replace('<nav>','<nav aria-label="快速查看">')+'<div id="hours5">')
    sun=re.search(r'<div id="little".*?</div>',page,re.S)[0]
    swap(sun,'')
    swap('<svg class="solar"',sun+'<svg class="solar"')
    swap('one(\'#nowTip\').textContent=(airIndex>100?',"""const secondary26=(airIndex>100?""")
    swap("    const y=liveSnapshot?.yesterday;", """    const urgent26=caution||airIndex>100||usable&&x.sky?.includes('雨')
    const primary26=one('#nowCare'),tip26=one('#nowTip')
    tip26.textContent=!caution&&airIndex>100||!urgent26&&temp!=null&&(temp<=16||temp>=30)?secondary26:''
    primary26.hidden=!!tip26.textContent
    const y=liveSnapshot?.yesterday;""")
    swap("notice.classList.toggle('emergency',!!active.length||unverified);","""notice.classList.toggle('emergency',!!active.length||unverified);
    notice.hidden=!unverified&&!active.length;""")
    swap('now-a.at>1200000||disconnected','!Number.isFinite(a.at)||a.at>now+60000||now-a.at>1200000||disconnected')
    swap("   const cap=light18()?1:innerWidth<=850?2:4","   const cap=light18()?1:innerWidth<=850?3:4")
    swap("   $('local6').querySelector('.vista').before(mailNode25);if(isAway())park95();","""   if(isAway()){
     if(k===home)$('local6').querySelector('.vista').before(mailNode25)
     else mailNode25.remove()
     park95()
   }""")
    swap("   $('alias6').textContent=prefs.alias[active]||'';", """   const alias26=prefs.alias[active]||''
   if($('alias6').textContent!==alias26)$('alias6').textContent=alias26;""")
    swap(" const stamps135=new WeakMap()", """ let trim26
 const stamps135=new WeakMap()""")
    swap("     previous135.clear();art95.clear();drawings12.clear()","""     clearTimeout(trim26)
     const trim=()=>{if(document.hidden){previous135.clear();art95.clear();drawings12.clear()}}
     if(light18())trim();else trim26=setTimeout(trim,90000)""")
    swap("document.dispatchEvent(new Event('wake24'))","clearTimeout(trim26);document.dispatchEvent(new Event('wake24'))")
    swap("node.classList.remove('late62');","")
    # Compound paths add depth without filters, timers or an additional image request.
    swap("const terrain15=land15(region)", """const veil26=night?'#aac6df0e':wet?'#d2e4ec35':light135===4?'#ffcfac29':'#f4f7ef28'
out+=g(0,Y-90,1,path('M0 6 Q'+W*.2+' -5 '+C+' 8 T'+W+' 1V28H0Z',veil26))
const terrain15=land15(region)""")
    swap("out+=path(ridge+'V'+H+'H-2Z',stone+['5a','77','b5','ff'][k])","""out+=path(ridge+'V'+H+'H-2Z',stone+['5a','77','b5','ff'][k])
 if(k<2)out+=path(ridge+'V'+(Y+8)+'H-2Z',veil26)""")
    swap("path(flecks,night?'#b9d2ae32':'#e8e9aa54')","""path(flecks,night?'#b9d2ae27':wet?'#d3eac337':'#f2e7ae48')+pen('M-14-11q3-6 7-4m4-3q4-3 8 0m4 3q3 0 4 3',night?'#bde0ff19':'#fff4cf4a',.66)""")
    swap("house14+pen('M-16-23h31", """house14+path('M-15-22h30v2h-30Z','#2f242e37')+pen('M-16-23h31""")
    swap("if(winter)out+=strand(C+1,Y-20,71,14)", """out+=g(C-44,Y,.92,pen('M-5-59h10m-10 12h10m-10 12h10M-29-7Q0-39 29-7','#f6ce9b73',.63)+pen('M-3-59v5m4 7v6m-3 6v5M-23-11l-2-3m14-3-1-4m11 3v-5m11 6 2-4m11 10 2-3','#522d2766',.75))
 if(winter)out+=strand(C+1,Y-20,71,14)""")
    swap("out+=g(X,Y+7,.91,gate+", """out+=g(C+70,Y-7,phone?.86:.91,pen('M-22-39Q-13-29 4-30M-18-37Q-10-32 2-32M-14-25Q-1-22 12-26',night?'#e7ce9c52':'#fff0bb73',.66))
 out+=g(X,Y+7,.91,gate+pen('M-63-19h27m6 0h56m6 0h27M-33-24h58M-39-21h72',night?'#ffce8a86':'#ffe9b4a3',.72)+""")
    swap('let illuminations=\'\'',"""if(trio&&!boat){
 out+=g(X,Y,1,pen('M-4 1C-93 46 97 44 0 94M3 2C-75 44 108 48 8 94',wet?'#eef8ff63':'#fff6d536',.78)+pen('M-12 12h4m-14 7h6m3 8h8m25 15h6m12 9h9m-4 12h12',wet?'#e0eeeeac':'#fff3ce70',.96))
 if(!city)out+=all(phone?5:9,j=>g(C-96-j*17,H-9-14*(j%3),.66,pen('M0 3q0-8 3-9','#9baa7baa',1)+path('M3-5q-7 1-3-3q1-5 4-1q5-1 2 3Q7-2 3-5',night?'#e3dcbcaa':'#fff9e8')+dot(3,-7,.75,'#c6a057')))
}
if(openSea||terrain15==='river')out+=g(0,Y+19,1,pen(all(phone?7:14,j=>'M'+((j*97+13)%W)+' '+(j*23%35)+'h'+(4+j%5*2)),night?'#d3ddee30':'#fff4d966',.87))
let illuminations=''""")
    swap('return \'<g data-family="three" stroke-linecap="round" stroke-linejoin="round">\'+el(', """return '<g data-family="three" stroke-linecap="round" stroke-linejoin="round">'+el(-22,0,13,1.6,'#281f2629')+el(0,1,10,1.6,'#281f2630')+el(22,0,14,1.6,'#281f2629')+el(""")
    # Keep the upper sky behind the text readable. No duplicate CSS veil or runtime canvas.
    swap(" const sunX=light135", """ if(!ratio)sky[id]=sky[id].map((color,j)=>{
   if(j>=2)return color
   const [r26,g26,b26]=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16))
   const l=(r26*21+g26*72+b26*7)/100
   if(pale)return l<174?blend(color,'#f3f6f4',(174-l)/(245-l)):color
   const cap=j===0?87:92
   return l>cap?blend(color,'#172736',(l-cap)/(l-37)):color
 })
 const sunX=light135""")
    swap("M-9-38l5-2M-13-32l3-2M2-42l4 2","M-9-38l5-2M-13-32l3-2M2-42l4 2M-6-26l3-2M4-34l4-1M11-28l2-3")
    swap("b(4,-30,4,1.6,warm)+(night?o(6,-29,10,glow):'')", "b(4,-30,4,1.6,warm)+(night?o(6,-29,8,glow):'')")
    swap("M-31-23h63M-18-35h35","M-31-23h63M-18-35h35M-22-6h12M11-6h11")
    swap("b(-21,-18,10,11,glass)+b(12,-18,9,11,glass)", "b(-21,-18,10,11,glass)+b(12,-18,9,11,night&&Math.cos(x)>0?'#d6b282':glass)+b(-26,-23,52,2,'#302b343e')")
    swap('const skyWeight=id<4||id>4&&id<16?.28:.52','const skyWeight=id<4||id>4&&id<16?.28:light135===4?.42:.5')
    swap("const dim=(x,y,z)=>dot(x,y,2.3*z,'#f7c97529')","const dim=(x,y,z)=>dot(x,y,2.2*z,'#f7c97520')")
    # Vary everyday lines without changing emergency, holiday or weather precedence.
    def lines(name,rows):
        start=page.index('[',page.index(name)+len(name))
        end=page.index(']]',start)+2 if name.endswith(':') else page.index('\n]',start)+2
        swap(page[start:end],json.dumps([r.split('|') for r in rows],ensure_ascii=False))
    lines('const quiet12=',[
     '早呀，今天睡得好嗎？|今天可以再賴床一下啦。|週末早安，睡飽了嗎？|今天的鬧鐘也放假了。',
     '午安，今天慢慢吃。|放假的中午，時間過得真快。|午安，今天還悠閒嗎？|今天午休可以睡久一點啦。',
     '這個時間，剛好適合睡個午覺。|下午的沙發有點吸引人。|今天沒排行程，在家也舒服。|午覺睡到現在嗎？',
     '傍晚了，今天過得還舒服嗎？|天快暗了，回家路上小心喔。|週末傍晚，時間過得好快。|傍晚啦，晚上可以慢慢來。',
     '晚安，今天有休息到嗎？|今天過得開心嗎？|晚上啦，今天過得好快。|晚安，今晚睡個好覺。'])
    lines("'我們的家':",['早安，昨晚睡得好嗎？|早呀，希望你一路都是綠燈。|早安，今天順順的喔。','午安，上午還好嗎？|午安，今天過得還順嗎？|中午啦，喘口氣了嗎？','下午好，今天還好嗎？|這個時間有點想睡了。|下午了，時間過得好快。','天快暗了，路上小心喔。|傍晚啦，快到家了嗎？|到家了嗎？','今天過得怎麼樣？|今晚好好睡喔。|晚安，今天辛苦啦。'])
    lines("'娘家':",['早安，家裡今天起得早嗎？|早呀，昨晚睡得好嗎？|早安，回家一路順風喔。','午安，今天還順嗎？|午安，家裡都好嗎？|中午了，今天過得好快。','下午了，今天還好嗎？|午覺睡得好嗎？|下午了，難得有空歇一下。','傍晚了，回家路上小心喔。|家裡的燈亮了嗎？|傍晚了，今天過得怎麼樣？','晚安，今晚睡個好覺。|今天過得怎麼樣？|晚上了，家裡還熱鬧嗎？'])
    for a,b in {'早餐想吃什麼？':'早安，今天順順的喔。','今天晚餐想吃什麼？':'回家一路順風喔。','今天晚餐吃什麼？':'今天過得還好嗎？','今天晚餐想好沒？':'今天過得如何？','午餐想吃什麼？':'午安，上午辛苦了。','今天工作還順嗎？':'今天還順嗎？','下午有空喝杯茶嗎？':'下午了，回家前再看一眼天氣。','從窗邊看得到夕陽嗎？':'日落時間為當地估算。','下雨了，出門路上慢慢來。':'傘帶著喔，回家那段路別淋濕了。','忙了一個早上，辛苦了。':'到午休了，總算能歇一會兒。','想先跟你說聲早。':'希望今天順順的。'}.items():
        page=page.replace(a,b)
    swap('const choices=options.filter(v=>!recent.includes(v))',"""const last=get('tone26.'+slot,null)
 const tone=v=>/辛苦/.test(v)?'care':/順/.test(v)?'wish':/加油/.test(v)?'cheer':/歇|休息/.test(v)?'rest':v
 const fresh=options.filter(v=>!recent.includes(v))
 const alt=last?.n===n-1?fresh.filter(v=>tone(v)!==last.tone):fresh
 const choices=alt.length?alt:fresh""")
    swap('set(key,{day:n,line,recent:',"set('tone26.'+slot,{n,tone:tone(line)})\n set(key,{day:n,line,recent:")
    swap("const dock=()=>{if(navMode.matches)one('nav').append(back);else document.body.append(back)};", """const dock=()=>{if(back.parentElement!==document.body)document.body.append(back)};""")
    swap("    const read=Math.min(1,Math.max(0,y/Math.max(1,document.documentElement.scrollHeight-innerHeight))).toFixed(3)","")
    swap("    if(nav20.style.getPropertyValue('--read')!==read)nav20.style.setProperty('--read',read)","")
    swap("for(let i=0;i<links.length;i++)if(offsets20.points[i]<y+120)current=links[i]","let nearest=-Infinity;for(let i=0;i<links.length;i++){const top=offsets20.points[i];if(top<y+120&&top>nearest){nearest=top;current=links[i]}}")
    swap("const a=alerts?.data?.find(x=>x.locationName===cities[i])?.hazardConditions?.hazards;", """const hazards26=alerts?.data?.find?.(x=>x.locationName===cities[i])?.hazardConditions?.hazards;
   const a=Array.isArray(hazards26)&&fresh95('warnings',alerts)?hazards26:null;""")
    swap("const warn=a?.filter(x=>Date.parse(x.validTime.endTime)>now)", "const warn=hazards26?.filter?.(x=>x?.info&&Date.parse(x.validTime?.endTime)>now)")
    swap("esc(warn||'警特報待確認')", "esc(warn?(a?warn:warn+' · 最新狀態待確認'):'警特報待確認')")

    # Township pages use their own live hourly and solar sections.
    sun61="""<div class="sun61">'+['日出 '+tstr(rise),'日落 '+tstr(setAt),'明晨 '+tstr(next)+'（估算）'].map(skyLine61).join('')+'</div>"""
    swap("+'"+sun61+"'",'')
    swap("solar80(k,rise,setAt,m,now)+closing62","solar80(k,rise,setAt,m,now,next)+closing62")
    swap("function solar80(k,rise,end,m,now){","function solar80(k,rise,end,m,now,morning){")
    swap("hm((end-480)*60000)+'</div><small>白晝約 '","hm((end-480)*60000)+'　明晨 '+hm((morning-480)*60000)+'</div><small>白晝約 '")
    swap("   const next=sunTimes(k,now+24*H)[0];","""   const next=sunTimes(k,now+24*H)[0],times26=detail80(s,now)
   const links26=[['#period800','今日'],['#period801','明日'],['.forecast20','一週'],['.solar80','節氣']]
   const shortcut26='<div class="links26" role="navigation" aria-label="快速查看">'+links26.filter(([q])=>q[0]!=='#'||times26.includes(q.slice(1))).map(([q,text])=>'<button type="button" data-jump26="'+q+'">'+text+'</button>').join('')+'</div>'""")
    swap("""    '<div class="col6"><div class="block6"><div class="hourTitle">""", """    shortcut26+'<div class="col6"><div class="block6"><div class="hourTitle">""")
    swap("chart80(weekly65)+detail80(s,now)+","chart80(weekly65)+times26+")
    swap(" const mailNode25=$('mail25')",""" $('area6').addEventListener('click',e=>{
   const button=e.target.closest('.links26 button')
   if(!button)return
   const el=$('area6').querySelector(button.dataset.jump26)
   if(!el)return
   if(el.tagName==='DETAILS')el.open=true
   const dest=el.querySelector('summary,h2')||el
   if(!dest.matches('summary'))dest.tabIndex=-1
   dest.focus({preventScroll:true})
   el.scrollIntoView({behavior:'instant',block:'start'})
 })
 const mailNode25=$('mail25')""")
    swap('</head>' ,'<style>'+Path(__file__).with_name('layout26.css').read_text('utf8')+'</style></head>')
    return page
