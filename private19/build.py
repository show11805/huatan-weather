from pathlib import Path
import sys, shutil, tempfile, re
from urllib.parse import urlparse
here=Path(__file__).resolve().parent
repo=here.parent
sys.path.insert(0,str(repo))
from export_pages import export
origin=sys.argv[1]
out=Path(sys.argv[2])
assert origin=='http://127.0.0.1:19190' or re.fullmatch('https://[a-z0-9.-]+',origin)
out.mkdir(parents=True,exist_ok=True)
page=(repo/'out/report.html').read_text('utf8')
page=re.sub(r'<p class="note">(?:昨日（|尚無昨日實測|近 14 日綜合預報)[^<]*</p>(?=<table class="src-table">)','',page)
for label in ('WEATHER LETTERS','Scriptable','更新至','已執行','Weather Letters'):
    page=page.replace(label+' 18.0',label+' 19.0')
page=page.replace('https://huatan-now.show11805.workers.dev',origin).replace('https://show11805.github.io/huatan-weather/',origin+'/')
start=page.index('return `// 天氣來信 · Scriptable')
end=page.index('widget.url=',start)
snippet=page[start:end].replace('new Request(', 'privateRequest(')
snippet=snippet.replace('const local=FileManager.local()',"""async function startLetters192(){
const vault='letters19-'+Script.name()
const installed=vault+'-install'
let pairedNow=false
if(!config.runsInWidget&&(!Keychain.contains(vault)||!Keychain.contains(installed)||Keychain.get(installed)!==String(initial.install))){
 try{
 const pairing=new Request('"""+origin+"""/pair')
 pairing.method='POST'
 pairing.headers={'Content-Type':'application/json','X-Letters-Client':'widget'}
 pairing.onRedirect=()=>null
 if(Keychain.contains(vault))pairing.headers={...pairing.headers,Authorization:'Bearer '+Keychain.get(vault)}
 pairing.body=JSON.stringify({code:'__TICKET19__'})
 pairing.timeoutInterval=8
 let result
 try{result=await pairing.loadJSON()}catch{throw Error('暫時連不上天氣來信。請確認網路，再執行一次。')}
 if(!result.reused&&!result.secret)throw Error(result.message||'配對失敗，請重新複製程式')
 if(!result.reused)Keychain.set(vault,result.secret)
 Keychain.set(installed,String(initial.install))
 pairedNow=true
 }catch(error){
  const help=new Alert()
  help.title='小工具尚未連接'
  help.message=error.message||'請回天氣來信設定，點「重新產生配對碼」。'
  help.addAction('知道了')
  await help.presentAlert()
  Script.complete()
  return
 }
}
if(!Keychain.contains(vault)){
 const setup=new ListWidget()
 setup.addText('天氣來信')
 setup.addSpacer()
 setup.addText('請先在 Scriptable 打開「天氣來信」，按 ▶ 完成配對。')
 Script.setWidget(setup)
 Script.complete()
 return
}
function privateRequest(url){
 const r=new Request(url)
 r.headers={'Authorization':'Bearer '+Keychain.get(vault),'X-Letters-Client':'widget'}
 r.onRedirect=()=>null
 return r
}
const local=FileManager.local()""".replace('presentAlert()<0)return','presentAlert()<0)throw Error(\'已取消配對\')'))
assert 'function privateRequest' in snippet and snippet.count('privateRequest(')==4
page=page[:start]+snippet+page[end:]
def update(before,after):
    global page
    assert page.count(before)==1,before
    page=page.replace(before,after)
update('Scriptable 19.0 小型','Scriptable 19.2 小型')
update('Script.complete()\n`','Script.complete()\n}\nawait startLetters192()\n`')
update('第一次使用或更新至 19.0</summary>','安裝或更新小工具 19.2</summary><p>配對碼有效 30 分鐘，只能使用一次。請勿轉傳程式。</p>')
update('<div id="enabled14"', '<p id="pairState192" role="status" hidden></p><div id="enabled14"')
update('<p id="copyStatus14" role="status"></p>', '''<p id="copyStatus14" role="status"></p>
 <details id="recover192"><summary>腳本刪掉了，或配對碼失效？</summary>
 <p>按下後會複製一份新程式，前一份未使用的配對碼會失效。請先把腳本命名為「天氣來信」，再貼上執行。</p>
 <button type="button" id="renew192" style="display:block;width:100%;min-height:46px;background:transparent;border:1px solid currentColor;border-radius:12px;color:inherit;font:inherit">重新產生配對碼</button></details>''')
update('在 Scriptable 按 ＋ 或打開舊腳本，貼上新程式取代原內容，命名「天氣來信」。按 ▶ 執行。','打開原腳本，或按 ＋ 新增。先命名「天氣來信」，再貼上整份程式並按 ▶。')
update('已執行 19.0 小工具程式','已在 Scriptable 執行小工具程式')
update("if(!Number.isFinite(entry?.temp)||", "if(manual||!Number.isFinite(entry?.temp)||")
update('now-entry.saved>29*60000','now-entry.saved>=10*60000')
update('widget.refreshAfterDate=new Date(now+30*60000)','widget.refreshAfterDate=new Date(now+(old?30:15)*60000)')
update("status+' · 更新 '+clock(now)","status")
update("if(!manual&&recent&&age<60000", "if(!manual&&recent&&age<(last.stable?25:1)*60000")
update("key:hit.key,at:now","key:hit.key,at:now,stable:!!(recent&&last.key===hit.key&&age>=10*60000&&hit.edge>hit.accuracy+150)")
update('const [o,s]=await Promise.all([fetchFeed(\'tw/obs/\'+code),fetchFeed(\'tw/short/\'+code)])',"""const reuseForecast=!manual&&entry?.forecastAt<=now&&now-entry.forecastAt<30*60000&&entry.t<=now&&now-entry.t<60*60000&&entry.label!=='整點預報'&&entry.series?.some(v=>v.t>now)
   const [o,s]=await Promise.all([fetchFeed('tw/obs/'+code),reuseForecast?null:fetchFeed('tw/short/'+code)])""")
update("const series=rows('溫度')","const series=reuseForecast?entry.series:rows('溫度')")
update("const sky=rows('天氣現象')","const sky=reuseForecast?entry.sky:rows('天氣現象')")
update("label:x.StationName+'站',t,series","label:x.StationName+'站',t,series,forecastAt:reuseForecast?entry.forecastAt:now")
update("if(config.runsInWidget)Script.setWidget(widget)", """if(pairedNow){
 const notice=new Alert()
 notice.title='已成功連接天氣來信'
 notice.message=town+' · '+status+'。主畫面會在 iOS 下次更新時顯示。'
 notice.addAction('查看小工具')
 await notice.presentAlert()
}
if(config.runsInWidget)Script.setWidget(widget)""")
update('一分鐘內重複更新會沿用剛確認的地點。','位置穩定時會短暫沿用上次定位。手動同步會重新查詢氣溫。')
update("   q('#copyStatus14').textContent=''","""   pending19=null
   q('#copy14').textContent='複製小工具程式'
   q('#copyStatus14').textContent=''""")
update(" d.querySelector('#copy14').onclick=async ()=>{",""" let pending19=null,checking192=false
 const state192=q('#pairState192'),renew192=q('#renew192')
 const check192=async()=>{
   if(checking192||!d.open||document.hidden)return
   checking192=true
   const item=pending19
   try{
    const r=await fetch('/widget-status',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:item?.ticket}),signal:AbortSignal.timeout(5000)})
    if(!r.ok)return
    const a=await r.json()
    if(!a.linked||!d.open||item!==pending19||(!item&&renew192.disabled))return
    state192.hidden=false
    state192.textContent='這台裝置已有小工具授權。使用正常就不必重裝。'
    if(item&&a.confirmed){
     pending19=null
     q('textarea')?.remove()
     q('#copyStatus14').textContent=''
     q('#copy14').textContent='複製小工具程式'
     state192.textContent='已完成配對。回主畫面選擇「天氣來信」即可。'
     ready.checked=true
     ready.onchange()
    }
   }catch{}finally{checking192=false}
 }
 const resume192=()=>{if(pending19&&!document.hidden)check192()}
 document.addEventListener('visibilitychange',resume192)
 d.addEventListener('close',()=>{document.removeEventListener('visibilitychange',resume192);pending19=null},{once:true})
 check192()
 renew192.onclick=()=>{if(!renew192.disabled){pending19=null;q('#copy14').click()}}
 d.querySelector('#copy14').onclick=async ()=>{""")
copy=page.index("   const label=q('#copyStatus14'),code=widgetCode141()")
stop=page.index("\n }\n};",copy)
page=page[:copy]+"""   const label=q('#copyStatus14'),btn=q('#copy14')
   if(btn.disabled)return
   btn.disabled=renew192.disabled=true
   q('#recover192').open=false
   state192.hidden=true
   if(pending19&&pending19.until<=Date.now())pending19=null
   q('textarea')?.remove()
   label.textContent='正在準備小工具…'
   const task=pending19&&Date.now()<pending19.until?Promise.resolve(pending19.script):fetch('/widget-setup',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}',signal:AbortSignal.timeout(7500)}).then(async r=>{
    const data=await r.json()
    if(!r.ok||!data.code)throw Object.assign(Error(r.status===403?'請確認這台手機已授權，且管理中心允許配對。':data.message||'請再試一次'),{display:true})
    const script=widgetCode141().replace('__TICKET19__',data.code)
    pending19={script,ticket:data.code,until:data.expires||Date.now()+1800000}
    return script
   })
   try{
    if(navigator.clipboard?.write&&window.ClipboardItem){
     await navigator.clipboard.write([new ClipboardItem({'text/plain':task.then(v=>new Blob([v],{type:'text/plain'}))})])
    }else await navigator.clipboard.writeText(await task)
    label.textContent='已複製，請在 '+new Date(pending19.until).toLocaleTimeString('zh-TW',{hour:'2-digit',minute:'2-digit',hour12:false})+' 前貼到 Scriptable 執行。'
   }catch{
    try{
     const code=await task
     label.textContent='請長按下方程式，選擇全選、複製。請在 '+new Date(pending19.until).toLocaleTimeString('zh-TW',{hour:'2-digit',minute:'2-digit',hour12:false})+' 前執行。'
     const t=q('textarea')||document.createElement('textarea')
     t.setAttribute('aria-label','小工具程式');t.readOnly=true;label.after(t);t.value=code;t.focus();t.select()
    }catch(e){label.textContent=e.display?e.message:'暫時無法連線，請檢查網路後再試。'}
   }finally{
    btn.textContent=pending19?'再複製同一份程式':'複製小工具程式'
    setTimeout(()=>{btn.disabled=renew192.disabled=false},1200)
   }
"""+page[stop:]
from private19.performance20 import tune
page=tune(page)
update('<div id="local6">','<div id="local6" class="wait75">')
update("  local75.classList.add('wait75');","  const slow22=setTimeout(()=>{if(local75.classList.contains('wait75'))local75.classList.add('slow21')},1800);")
update("local75.classList.remove('wait75');status75.remove();","clearTimeout(slow22);local75.classList.remove('wait75','slow21');status75.remove();")
import json
release=json.loads((here/'release.json').read_text('utf8'))
site,widget=release['site'],release['widget']
update(' const stamps135=new WeakMap()', ' /* site '+site+' */\n'+(here/'change272.js').read_text('utf8')+'\n'+(here/'tips21.js').read_text('utf8')+'\n const stamps135=new WeakMap()')
update(' return {prepareTheme20,quiet175,edition16',' return {tips21,prepareTheme20,quiet175,edition16')
update("    one('#week .wd')?.classList.toggle('today',!stale);restore18();invalidate20();","    one('#week .wd')?.classList.toggle('today',!stale);if(!WL.isAway())WL.tips21(liveSnapshot);restore18();invalidate20();")
update('   refresh80();age175()', '   refresh80();age175();tips21()')
update('   previousOpen.forEach(id=>','   tips21();previousOpen.forEach(id=>')
update('     sync10(prior,tail);', "     sync10(prior.nextElementSibling?.matches('.memo21')?prior.nextElementSibling:prior,tail);")
update('<button id="btn-refresh"', '<label id="switch21">天氣變化小叮嚀<input type="checkbox" id="tipsEnabled21"></label><button id="btn-refresh"')
update('</head>','<style>'+(here/'tips21.css').read_text('utf8')+'</style></head>')
assert all(re.fullmatch(r'\d+\.\d+(?:\.\d+)?',v) for v in [site,widget])
page=page.replace('WEATHER LETTERS 20.0','WEATHER LETTERS '+site).replace('Weather Letters 20.0','Weather Letters '+site)
update('</head>',f'<meta name="letters-site" content="{site}"><meta name="letters-widget" content="{widget}"><style>'+(here/'update201.css').read_text('utf8')+'</style></head>')
update('<dialog id="start10"',(here/'notice201.html').read_text('utf8')+'<dialog id="start10"')
update('<button id="btn-refresh"',f'''<div id="releases201"><div class="row201">網站版本<b>{site}</b></div>
<div class="row201">iPhone 小工具最新版<b id="widgetVersion201">{widget}</b></div>
<button type="button" id="check201">檢查更新</button><span id="state201" role="status"></span></div><button id="btn-refresh"''')
update('const pulse18=new EventTarget()', (here/'update201.js').read_text('utf8')+'\nconst pulse18=new EventTarget()')
update('if(r.status===401||r.status===403){access20(true);return null}', 'letters201.observe(r);if(r.status===401||r.status===403){access20(true);return null}')
update('if(r.status===401||r.status===403)access20(true)','letters201.observe(r);if(r.status===401||r.status===403)access20(true)')
update("      const url=new URL(location.href);url.searchParams.set('daily',today);","      letters201.observe(r);if(letters201.pending())return;const url=new URL(location.href);url.searchParams.set('daily',today);")
from private19.performance22 import tune22
page=tune22(page)
from private19.stability23 import tune23
page=tune23(page)
from private19.flow24 import tune24
page=tune24(page)
page=re.sub(r'<details class="plain"><summary>(?:本週高低溫與降雨摘要|一週天氣概況)</summary>.*?</details>', '', page,flags=re.S)
update('</head>','<style>'+(here/'letter25.css').read_text('utf8')+'</style></head>')
update('<div class="vista">','<div id="mail25"><button type="button" id="read25" aria-haspopup="dialog"></button><button id="later25" type="button" aria-label="收起本期提醒" hidden>×</button></div><div class="vista">')
update('<div class="cardTitle">風景郵局', '<button type="button" id="postal25">本週天氣來信</button><div class="cardTitle">風景郵局')
update('<dialog id="post"', '<dialog id="letter25" aria-labelledby="heading25"><div class="strip25">天氣來信<button type="button" id="close25" autofocus aria-label="關閉週報">×</button></div><article tabindex="-1" id="body25"></article></dialog><dialog id="post"')
update(' function init(){', (here/'letter25.js').read_text('utf8')+'\n function init(){\n   letter25()')

update("   const prior=$('view6'),same=", "   $('mail25').remove()\n   const prior=$('view6'),same=")
update("   refresh80();severity80(", "   $('view6').before($('mail25')||mailNode25)\n   refresh80();severity80(")
update("   $('area6').replaceChildren(prev.fragment)", "   $('area6').replaceChildren(prev.fragment);$('view6').before(mailNode25)")
update("   if(isAway())park95();", "   $('local6').querySelector('.vista').before(mailNode25);if(isAway())park95();")
update("   $('mail25').remove()", "   if(mailNode25.parentNode===$('area6'))mailNode25.remove()")
# Three choices per weekday and time slot. Keep the existing holiday and weather priority.
import json
gentle25=[
 '早呀，昨晚睡得好嗎？|早安，今天也順順的喔。|早安，星期三了耶。|早安，願你今天一路都順順的。|星期五早安，這週辛苦啦。|新的一週，想先跟你說聲早。|早呀，今天出門還順嗎？|早安，今天還想再賴床一下嗎？|早呀，今天也替你加油喔。|早安，明天可以多睡一會兒啦。|早安，今天慢慢來就好。|早呀，希望你一路都是綠燈。|早安，今天也加油喔。|早呀，昨晚有睡飽嗎？|星期五啦，早安呀。',
 '忙了一上午，辛苦啦。|午安，忙完一輪了嗎？|午安，今天還順利嗎？|中午啦，有空坐一下了嗎？|午安，這週辛苦你了。|午安，早上還好嗎？|中午啦，終於能喘口氣了。|忙了一個早上，辛苦了。|午安，今天也替你加油。|星期五的午休，特別舒服呢。|午安，今天過得怎麼樣？|上午辛苦啦，午休愉快。|午安，有空瞇一下嗎？|轉眼就中午了，上午還順嗎？|這禮拜快過完啦，辛苦了。',
 '下午了，今天還順嗎？|這時間最容易想睡了。|下午好，今天過得還好嗎？|忙到現在，辛苦你啦。|週末快到了，今天還順利嗎？|星期一過一半啦，辛苦了。|下午啦，想不想喝杯茶？|這會兒，好適合靠著椅背歇一下。|下午了，今天過得真快。|星期五下午啦，辛苦了。|下午了，還好嗎？|這個下午，慢慢來也好。|週三下午啦，這週過一半了。|明天就星期五了耶。|快週末了，想好怎麼休息了嗎？',
 '今天辛苦啦，路上慢慢來。|傍晚了，準備回家了嗎？|今天還順利嗎？回家路上小心喔。|忙了一天，辛苦你了。|星期五啦，這週辛苦了。|傍晚了，今天過得怎麼樣？|辛苦啦，希望你回家一路綠燈。|天快暗了，回家路上慢慢走。|今天也辛苦了，快到家了嗎？|週末到了，今晚可以慢慢來。|這一天過得還好嗎？|傍晚啦，今天還順嗎？|忙完啦？路上小心喔。|傍晚了，回家一路順風喔。|這週辛苦你了，回家路上小心。',
 '晚安，今天辛苦你了。|晚上好，到家了嗎？|今天過得怎麼樣？|晚安，今晚睡個好覺喔。|這週辛苦啦，今晚慢慢過。|晚上了，終於能窩在沙發上啦。|今天過得還好嗎？晚安。|晚安，今天也辛苦了。|今晚過得還好嗎？|週末的晚上，終於可以放鬆啦。|晚安，今天還順利嗎？|今天辛苦啦，晚安。|晚上好，今天辛苦啦。|忙了一天，終於回到家了嗎？|晚安，明早可以多睡一會兒了。'
]
lines25=[x.split('|') for x in gentle25]
assert all(len(row)==15 for row in lines25)
for var,rows in [('work12',[r[:10] for r in lines25]),('daily14',[r[10:] for r in lines25]),("'工作地點':",[r[:3] for r in lines25])]:
    marker=var if var.endswith(':') else 'const '+var+'='
    begin=page.index('[',page.index(marker)+len(marker))
    end=page.index(']]',begin)+2 if var.endswith(':') else page.index('\n]',begin)+2
    page=page[:begin]+json.dumps(rows,ensure_ascii=False)+page[end:]
for old,new in {
 '週末傍晚，冰箱還有什麼菜？':'週末傍晚，時間過得好快。','初四，冰箱還有多少年菜？':'初四啦，這幾天睡得好嗎？','初四啦，瓜子還剩多少？':'初四早安，年假過得好嗎？',
 '今天吃什麼菜？':'今天過得還好嗎？','下午了，冰箱還有水果嗎？':'下午好，今天還悠閒嗎？','家裡還有餅乾嗎？':'今天還好嗎？','中午啦，家裡有煮嗎？':'中午啦，今天過得還好嗎？','冰箱裡的涼茶，剛好可以裝一壺。':'天氣熱，帶瓶涼的在路上喝吧。',
 '週一早安，今天上班加油！':'早安，希望你今天一路順順的。','週一早安，上班加油！':'早安，今天也替你加油。','今天上班也加油！':'今天也替你加油喔。','上班前，':'早上呀，','上班路上':'出門路上','上班外套':'出門外套','上班帶瓶水':'出門帶瓶水',
 '明天要上班了，鬧鐘設好就早點睡吧。':'明早要早起，今晚好好睡喔。','明早要上班，東西放好就歇著吧。':'明早要早起，晚安啦。','明天上班要帶的，睡前放門口就好。':'明早要早起，鬧鐘有設好嗎？',"cue.includes('上班')":"cue.includes('明早要早起')",
 '下班回家，':'回家的時候，','下班遇到雨':'回家遇到雨','下班了，別把傘留在公司喔。':'要回家啦？傘也帶上喔。','下班風涼':'傍晚風涼','下班帶把傘':'回家帶把傘','下班了嗎？':'到家了嗎？','今天工作還順嗎？':'今天過得還順嗎？','先把手邊的忙完，雨大就晚點走。':'雨大了，等小一點再走吧。','星期五啦，晚上吃什麼？':'星期五啦，這週辛苦你了。'
}.items():
    page=page.replace(old,new)
from private19.layout26 import polish26
page=polish26(page)
from private19.bridge261 import bridge261
from private19.release28 import polish28
import subprocess

page=bridge261(page)
page=page.replace('split14(esc(poemText),','split14(esc(salutation274(poemText,greeting())),')
page=page.replace(' return {tips21,',' return {salutation274,tips21,')
page=page.replace(' WL.letter90(WL.home,current12)', ''' const clean274=WL.salutation274(words.textContent,one('#hello').textContent)
 if(clean274!==words.textContent)words.textContent=WL.split14(clean274,'\\n')
 WL.letter90(WL.home,current12)''')
assert 'WL.salutation274(' in page and 'salutation274,tips21,' in page
page=page.replace("temp<y?'別忘了添衣。'", "temp<y&&temp<20?'別忘了添衣。'").replace("昨天的暖意退了，今天多帶一件。","今天的氣溫比昨天低一些。")
page=page.replace("比一小時前涼了 ","比一小時前降了 ").replace("+'°，出門多帶件外套。'", "+'°。'")
page=page.replace("'暖了 ':'涼了 '","'升了 ':'降了 '").replace("?'暖':'涼'","?'升':'降'")
page=page.replace("if(x.temp<=16)return m>=rise-50&&m<660?'晨風有點涼，帶件外套再出門。':'有點涼，薄外套用得上。';","if(x.temp<16)return '外頭冷，外套穿厚一點喔。';if(x.temp<20)return '外頭涼涼的，外套穿著舒服些。';")
page=page.replace("if(temp>=32)return ['出門帶瓶水", "if(temp<20)return '外頭涼涼的，外套穿著舒服些。';if(temp>=30)return ['出門帶瓶水")
from private19.widget20 import upgrade_widget
from private19.release29 import upgrade29
from private19.upgrade21 import widget21
from private19.release30 import tune30
page=tune30(widget21(upgrade_widget(upgrade29(polish28(page)))))
from private19.widget22 import widget22
page=widget22(page)
# Set the existing stale-report notice before the first weather card is parsed.
old311=re.search(r'<div id="old" hidden>[^<]*</div>',page).group()
update(old311,old311+"""<script>(()=>{const day=document.querySelector('[data-day]')?.dataset.day;if(day)document.getElementById('old').hidden=day===new Date(Date.now()+28800000).toISOString().slice(0,10)})()</script>""")
update('</head>',"""<style>
#body6 #top #bar6 #tabs6{min-height:44px}
@media(max-width:850px){#body6 #top #bar6 #date61{min-height:35px;box-sizing:border-box}}
</style></head>""")
update("if($('date61').textContent!==date61())$('date61').textContent=date61();"+chr(10)+"   const tabs=", """const label311=date61()
   if($('date61').textContent!==label311)$('date61').textContent=label311
   const tabs=""")
update('queueMicrotask(restyle13);',"""if(!restyle13.queued){
   restyle13.queued=true
   queueMicrotask(()=>{restyle13.queued=false;if(!document.hidden)restyle13()})
 }""")
update('small?3:5','small?5:6')
update('const limit=light18()?1:innerWidth<=850?2:4','const limit=light18()?1:innerWidth<=850?3:4')
update("if(small||art95.has(spec.key)){","if(art95.has(spec.key)){")
update("if(small&&art95.size>=2)return","if(small&&art95.size>=3)return")
# Only construct a large SVG after the selected town has survived the frame.
update("(oldArt?'':print12(k,wx,innerWidth<=850))","""(oldArt?'':'<img class="print12" decoding="async" alt="" aria-hidden="true">')""")
update("if(oldArt)$('view6').prepend(oldArt)", """if(oldArt)$('view6').prepend(oldArt)
     else{
       const box=$('view6'),img=box.querySelector('img.print12')
       const draw=()=>{
         if(active!==k||!box.isConnected||box.dataset.art!==artKey||!img.isConnected)return
         const small=innerWidth<=850,spec=art13(k,wx,small)
         if(spec.key!==artKey){restyle13();return}
         img.src=view12(k,wx,small,spec)
       }
       if(innerWidth<=850)requestAnimationFrame(draw);else draw()
     }""")
update("if(!key||!svg)return;", "if(!key||!svg||!svg.hasAttribute('src'))return;")
update("const art=print12(active,'',innerWidth<=850);", """const art='<img class="print12" alt="" aria-hidden="true" decoding="async">'
     const arriving=active,run311=seq
     requestAnimationFrame(()=>{
       const img=$('area6').querySelector('.arrival img.print12')
       if(img&&seq===run311&&active===arriving&&!img.hasAttribute('src'))img.src=view12(arriving,'',innerWidth<=850)
     })""")
update("const variant=theme==='white'?'light':'dark'", "const variant=['white','paper'].includes(theme)?'light':'dark'")
update("const asset=new Image()"+chr(10)+"   asset.src='/tip-'+kind+'-'+variant+'-22.webp'","""const url='/tip-'+kind+'-'+variant+'-22.webp'
   const assets=prepareTheme22.cache??=new Map()
   if(assets.has(url))return assets.get(url).decode().catch(()=>{})
   const asset=new Image()
   asset.src=url
   if(!light18()){assets.set(url,asset);if(assets.size>2)assets.delete(assets.keys().next().value)}""")
update('if(ready&&idle22<3600000', 'if(ready&&idle22>=0&&idle22<3600000')
update("document.dispatchEvent(new Event('wake24'))","document.dispatchEvent(new CustomEvent('wake24',{detail:{away:awayAt20?Date.now()-awayAt20:0}}))")
update("document.addEventListener('wake24',()=>update(disconnected&&navigator.onLine))","""document.addEventListener('wake24',e=>{
    const away=e.detail?.away||0
    const stale=away>=300000&&(!obs||Date.now()-obs>=1200000||obs>Date.now()+60000)
    update(navigator.onLine&&(disconnected||(!fail18&&stale&&!(window.level30>=2))))
  })""")

update('return {confirm29,complete29,','return {weather75,sunTimes,confirm29,complete29,')
update("const period=ready&&f.value.rain.find", """if(v?.wx){
        const [rise32,set32,min32]=WL.sunTimes(WL.home,t)
        el.querySelector('time').insertAdjacentHTML('afterend',WL.weather75(v.wx,min32<rise32||min32>=set32))
      }
      const period=ready&&f.value.rain.find""")
update('</head>','<style>'+(here/'layout32.css').read_text('utf8')+'</style></head>')
update("c.classList.toggle('rain14',Number.isFinite(p)&&p>=50)", """c.classList.toggle('rain14',Number.isFinite(p)&&p>=50)
   const pop=c.querySelector('.pop32')||document.createElement('span')
   pop.className='pop32'
   pop.textContent=Number.isFinite(p)?p+'%':'—'
   pop.setAttribute('aria-label','所在三小時降雨機率 '+(Number.isFinite(p)?p+'%':'待更新'))
   c.append(pop)""")
update("const pop=cells[3].textContent.trim(),temp=", """row.classList.toggle('wet32',parseInt(cells[3].textContent,10)>=50)
 const pop=cells[3].textContent.trim(),temp=""")
update("if(el.textContent!==labels[i])el.textContent=labels[i]", """if(el.textContent!==labels[i]){
 const m=String(labels[i]).match(/^(.+?)(%| km\\/h| mm)$/)
 if(m){const u=document.createElement('span');u.className='unit32';u.textContent=m[2];el.replaceChildren(m[1],u)}
 else el.textContent=labels[i]
}""")
update("rows90(area);letter90(k,wx);", """rows90(area);letter90(k,wx)
   for(const cell of area.querySelectorAll('.row6>span')){
     const node=cell.lastChild,parts=node?.nodeType===3&&node.data.match(/^(.+?)(%| km\\/h| mm)$/)
     if(parts){const u=document.createElement('span');u.className='unit32';u.textContent=parts[2];node.replaceWith(parts[1],u)}
   }""")
from private19.polish33 import apply33
page=apply33(page)
page=page.replace('</style>','/* stable34 */#body6 #top #festival:empty{display:none}\n</style>',1)
def change35(old,new):
    global page
    assert old in page,old
    page=page.replace(old,new,1)
change35("rect(0,Y-115,W,135,pale?'#edf3f34d':'#9ab4c72e')","'<defs>'+grad('mist362',pale?['#edf3f300','#edf3f34d','#edf3f34d','#edf3f300']:['#9ab4c700','#9ab4c72e','#9ab4c72e','#9ab4c700'],true)+'</defs>'+rect(0,Y-115,W,135,'url(#mist362)')")
change35("band(-95,112,pale?'#e9efef49':'#aacdd728')","'<defs>'+grad('near362',pale?['#e9efef00','#e9efef49','#e9efef49','#e9efef00']:['#aacdd700','#aacdd728','#aacdd728','#aacdd700'],true)+'</defs>'+band(-95,112,'url(#near362)')")
change35("out+=g(0,Y-90,1,path('M0 6 Q'+W*.2+' -5 '+C+' 8 T'+W+' 1V28H0Z',veil26))","out+='<defs>'+grad('sky362',[veil26,veil26,veil26.slice(0,7)+'00'],true)+'</defs>'+g(0,Y-90,1,path('M0 6 Q'+W*.2+' -5 '+C+' 8 T'+W+' 1V28H0Z','url(#sky362)'))")
change35('if(first&&minutes<600){my=Y-83','if(first&&!night&&!wet&&!over&&minutes<600){my=Y-83')
change35("if(first)out+=all(8,i=>el(mx+14*Math.sin(i),my+3+i*4,54+r()*62,.75+r()*2,'#fff1c999'))","if(first)out+=all(8,i=>{const width=54+r()*62,height=.75+r()*2;return !night&&!wet&&!over&&minutes<600?el(mx+14*Math.sin(i),my+3+i*4,width,height,'#fff1c935'):''})")
change35('blocked20=denied','blocked20=denied; if(denied)window.dispatchEvent(new Event("denied35"))')
change35('#festival:empty{display:none}', '#festival:empty{display:none} .vista:has(>.art34)>img.print12{visibility:hidden} .art34,.under34{contain:layout paint;pointer-events:none} .art34 img{pointer-events:none}')
change35('setTimeout(abort,150)','setTimeout(abort,95)')
change35('if(!document.hidden)sweep23();','if(!document.hidden){if(moving175())quiet175().then(()=>{if(!document.hidden)sweep23()});else sweep23()}')
change35('if(!sameMinute&&isAway()&&latest.base)tips21()', '')
change35("if(rest.length)words.replaceChildren","if(rest.length&&words.textContent!==phrase)words.replaceChildren")
change35("if(comma>0)one('.tip').replaceChildren","if(one('.tip').textContent===message){}else if(comma>0)one('.tip').replaceChildren")
change35("box.querySelector('p').replaceChildren(t,line);","if(box.querySelector('p').textContent!==at+line)box.querySelector('p').replaceChildren(t,line);")
change35("if(art95.has(spec.key)||document.hidden)return","if(art95.has(spec.key)||document.hidden||document.querySelector(isAway()?'#view6 .art34':'#local6 .art34'))return")
change35("if(window.level30>=1||document.hidden||warming175","if(document.querySelector(isAway()?'#view6 .art34':'#local6 .art34')||window.level30>=1||document.hidden||warming175")
change35("if(!document.hidden&&sequence24===run)restyle13()", "if(!document.hidden&&sequence24===run){restyle13();if(isAway()&&latest.base)tips21()}")

change35('</style>',(here/'look36.css').read_text('utf8')+'\n</style>')
change35('if(landscape12.files)loadPlate15(k,ed)',"""const soft=window.soft36?.(k,wx,small,spec)
 if(soft)return soft
 if(landscape12.files)loadPlate15(k,ed)""")
change35("return (wx||'')+(latest.temp", """const delta=Date.now()-Date.parse(latest.sourceTime)
   const observed=latest.e?.Weather
   const local=delta>=0&&delta<=1200000&&(latest.km28??places[k]?.[6])<=5&&!trust29.get(k)?.held&&typeof observed==='string'&&/晴|陰|雨|雲|霧|雪/.test(observed)&&!/未知|無資料/.test(observed)
   return (local?observed:wx||'')+(latest.temp""")
change35('const lines=rhythm33(k,rows',"""const current36=current&&Number.isFinite(current.temp)&&now>=current.t&&now-current.t<=60*60000&&(km??places[k]?.[6])<=5&&!trust29.get(k)?.held?current.temp:null
       const target36=card&&parseFloat(card[4])
       if(card&&current36!==null&&current36<20&&target36>=23&&target36-current36>=4.5&&/晚點|中午|下午|白天/.test(card[2])&&!/明天|後天|明日|氣象署/.test(card.join(''))&&/穿件輕便|透氣的短袖|水壺裝滿/.test(card[5])){
         card=[...card]
         card[5]=(current36<16?'現在還冷，外套先穿著。':'現在還涼，薄外套先穿著。')+(target36>=30?'晚點熱了，水也帶著喔。':'晚點再脫就好。')
       }
       const greeting36=hero.querySelector('.mood-line')
       const conflicts36=(line)=>current36!==null&&current36<20&&/暖洋洋|外面好熱|穿短袖/.test(line)||(/強風|濃霧/.test(alerts.map(x=>x.label).join(''))&&/風很舒服|視野很好/.test(line))||/雨/.test(reading?.sky||'')&&/曬衣|曬被|晴空/.test(line)
       if(greeting36&&conflicts36(greeting36.textContent))greeting36.textContent=/雨/.test(reading?.sky||'')?'外頭有雨，傘帶著喔。':'今天過得還好嗎？'
       const lines=rhythm33(k,rows""")
change35('const extra=lines.filter(x=>!', 'const extra=lines.filter(x=>!conflicts36(x)&&!')
change35('extra.slice(0,1):lines)', 'extra.slice(0,1):lines.filter(x=>!conflicts36(x)))')
change35("esc(view.source+age)","'<span class=\"source36\">'+esc(view.source+age).replace(/(\\d+) 分鐘前/g,'$1&nbsp;分鐘前')+'</span>'")
change35('const age22=latest.source+',"""const age22=latest.source.replace(/ (?:實測|最近觀測|先前觀測) /,minutes>=40?' 先前觀測 ':minutes>=20?' 最近觀測 ':' 實測 ')+""")
change35("if(node.parentElement.lastChild.textContent!==age22)node.parentElement.lastChild.textContent=age22;", """const age36=age22.replace(' 分鐘前','\\u00a0分鐘前')
   if(node.parentElement.lastChild.textContent!==age36)node.parentElement.lastChild.textContent=age36;""")
change35('const age=e?',"""const estimate36=e&&minutes>=40&&s&&now>=s.at&&now-s.at<90*60000?valid(point(s,'溫度','Temperature',base),-40,55):null
   if(Number.isFinite(estimate36))view.apparent='預報約 '+estimate36+'° · '+view.apparent
   const age=e?""")
change35("now-t>2400000?' 先前觀測 ':now-t>1200000?", "now-t>=2400000?' 先前觀測 ':now-t>=1200000?")
change35("const say=gap?(done?", """const startsCool=!done&&!down&&from.t===now&&from.temp<20&&to.temp>=23&&delta>=4.5
     const say=startsCool&&!gap&&!guarded&&!(wind>=6)?(from.temp<16?'現在還冷，外套先穿著。':'現在還涼，薄外套先穿著。')+(to.temp>=30?'晚點熱了，水也帶著喔。':'晚點再脫就好。'):gap?(done?""")
change35("const age22=latest.source.replace", "if(!latest.e)return;const age22=latest.source.replace")
change35('function salutation274(text,heading){',"""function salutation274(text,heading){
   if(/下午/.test(heading)&&/^下午了[，。]/.test(text))text=text.slice(4)||'今天過得還好嗎？'""")
change35("const prior27=new WeakMap()", """const cadence36=new Map()
 function stationLabel36(o,t,now){
  const id=o?.data?.StationId
  if(!id||!Number.isFinite(t))return ' 先前觀測 '
  const prev=cadence36.get(id)
  if(!prev||t>prev.t){
    const minutes=prev?(t-prev.t)/60000:0
    const onHour=t%H===0
    const hourly=onHour&&minutes===60?(prev.hourly||0)+1:0
    cadence36.set(id,{t,hourly,fast:minutes===10||minutes===20||!onHour})
    if(cadence36.size>32)cadence36.delete(cadence36.keys().next().value)
  }
  const sample=cadence36.get(id)
  if(now-t>=40*60000)return sample.hourly>=2&&now-t<H?' 最近整點觀測 ':' 先前觀測 '
  return now-t>=1200000?' 最近觀測 ':' 實測 '
 }
 const prior27=new WeakMap()""")
change35("(now-t>=2400000?' 先前觀測 ':now-t>=1200000?' 最近觀測 ':' 實測 ')",'stationLabel36(o,t,now)')
change35("if(age.textContent!==age22)age.textContent=age22;", """const label36=age22.replace(/(\\d+) (分鐘前|小時前|天前)/g,'$1\\u00a0$2')
    if(age.textContent!==label36)age.textContent=label36;""")


hook='return {key,rise,set,m,id,theme,ed}'
assert page.count(hook)==1
page=page.replace('今年最後一天，早安，今天順順的喔。','今年最後一天，祝你一路綠燈。')
page=page.replace(hook,"if(theme===document.documentElement.dataset.theme)window.art34(key,k,sky,rise,set,m,theme,()=>active,ed.local||![4,16,17,18].includes(id));"+hook)
page=page.replace('function art13(', ";"+(here/'atlas34.js').read_text('utf8')+";\nfunction art13(",1)
change35('airIndex=air&&now-air.t<2*hour5','airIndex=air&&air.t<=now+60000&&now-air.t<2*hour5')
# Keep short-window probabilities distinct from the daily multi-source median.
change35('各來源預報中位數 · 詳細差異可在下方展開','每日降雨率為多來源中位數，短時降雨請看分時預報。')
change35('<span>三小時降雨機率</span>','<span>氣象署 · 每三小時降雨機率</span>')
change35('function air61(aq,air,k){', '''function air61(aq,air,k){
 if(!Number.isFinite(air?.time)||air.time>Date.now()+60000||Date.now()-air.time>=6*H)return '<details id="aq61" class="fold61"><summary>空氣品質 · 待更新</summary><small>暫無近期測站資料</small></details>';''')
change35("box.textContent='彰化 '+when5(air.t)", "box.textContent=(!Number.isFinite(air.t)||air.t>now+60000||now-air.t>=6*hour5)?'空氣品質 · 待更新':'彰化 '+when5(air.t)")
change35("airIndex!=null&&!q.error&&!disconnected?WL.airNote14", "airIndex!=null&&air.t<=now+60000&&now-air.t<2*hour5&&!q.error&&!disconnected?WL.airNote14")
change35("choice=localStorage.getItem('huatan.theme5')||choice", """choice=localStorage.getItem('huatan.theme5')||choice
    if(localStorage.getItem('letters.solar395')==='1'){
      const [r,s]=(localStorage.getItem('letters.sunTimes395')||'360,1080').split(',').map(Number)
      const d=new Date(Date.now()+28800000),m=d.getUTCHours()*60+d.getUTCMinutes()
      choice=m>=r&&m<s?'white':'deep'
    }""")
change35('<label class="themes5">','<label class="remember" style="display:flex;align-items:center;min-height:44px;gap:6px"><input type="checkbox" id="solar395"> 跟隨日出日落</label><label class="themes5">')
change35('active=k;prefs.last92=k;', "active=k;prefs.last92=k;document.dispatchEvent(new Event('solarTown395'));")
change35("  function applyTheme5(){", """  const solar395=one('#solar395')
  try{solar395.checked=localStorage.getItem('letters.solar395')==='1'}catch{}
  function saveSolar395(){
    try{localStorage.setItem('letters.solar395',solar395.checked?'1':'0')}catch{}
  }
  function solarTone395(){
    const [rise,set,m]=WL.sunTimes(WL.active())
    const mark=rise+','+set
    if(solar395.dataset.mark!==mark){
      solar395.dataset.mark=mark
      try{localStorage.setItem('letters.sunTimes395',mark)}catch{}
    }
    return m>=rise&&m<set?'white':'deep'
  }
  function syncSolar395(){if(solar395.checked&&!document.hidden)applyTheme5()}
  document.addEventListener('solarTown395',syncSolar395)
  document.addEventListener('visibilitychange',syncSolar395)
  window.addEventListener('pageshow',syncSolar395)
  solar395.onchange=()=>{pendingTheme20++;desired20='';saveSolar395();applyTheme5()}
  function applyTheme5(){""")
change35("const nextTheme=theme5.value===","const nextTheme=solar395.checked?solarTone395():theme5.value===")
change35("if(!['auto','system'].includes(theme5.value))try", "if(!solar395.checked&&!['auto','system'].includes(theme5.value))try")
change35("theme5.value==='white'?'#ffffff'", "nextTheme==='white'?'#ffffff'")
change35("if(!changed&&btn.dataset.choice===theme5.value)return", """theme5.closest('label').style.display=solar395.checked?'none':''
    if(!changed&&btn.dataset.choice===theme5.value)return""")
change35("one('#mode61').onclick=async ()=>{", """one('#mode61').onclick=async ()=>{
    if(solar395.checked){solar395.checked=false;saveSolar395()}""")
change35("everyMinute18(()=>{if(theme5.value===","everyMinute18(()=>{if(solar395.checked||theme5.value===")
change35('if(ctrl.signal.aborted||!Number.isFinite(v?.at)||v.at>Date.now()+60000)return null','if(ctrl.signal.aborted||controllers95.get(path)!==ctrl||blocked20||!Number.isFinite(v?.at)||v.at>Date.now()+60000)return null\n     const prior40=memory.get(path)\n     if(prior40?.at>v.at)return fresh95(kind,prior40)?prior40:null')
change35('const prediction29=val(memory.get',"const fields40=v.data.WeatherElement\n       for(const [key,max] of [['RelativeHumidity',100],['WindSpeed',100]]){\n         if(fields40[key]!=null&&valid(fields40[key],0,max)===null)fields40[key]=null\n       }\n       const rain40=valid(fields40.Now?.Precipitation,0,3000)\n       const oldRain40=valid(prior?.WeatherElement?.Now?.Precipitation,0,3000)\n       if(fields40.Now&&(rain40===null||rain40===0&&oldRain40>0&&t>prev&&Math.floor((t+28800000)/86400000)===Math.floor((prev+28800000)/86400000)))fields40.Now.Precipitation=null\n       const prediction29=val(memory.get")
change35('if(types.some(key=>!v.data.find','for(const e of v.data)if(/降雨機率/.test(e.ElementName))e.Time=e.Time.filter(x=>valid(x.ElementValue?.[0]?.ProbabilityOfPrecipitation,0,100)!==null)\n          if(types.some(key=>!v.data.find')
change35('if(memory.size>20)','if(memory.size>(light18()?14:20))')
change35('const idle20=idle22; if(idle20>=3600000)previous135.clear()','const idle20=idle22\n   if(idle20>=3600000||idle20<0)previous135.clear()')
change35('if(document.hidden){clearTimeout(wake24);sequence24++','if(document.hidden){clearTimeout(foreground13);clearTimeout(wake24);sequence24++')
change35('const run=++sequence24','const run=++sequence24, wakeTown40=active')
change35('sequence24===run){restyle13()','sequence24===run&&active===wakeTown40){restyle13()')
change35('const fresh=options.filter(v=>!recent.includes(v))','const fresh=options.filter(v=>!recent.includes(v)&&v!==prev?.line)')
change35("'早起辛苦了。'","'今天也起得早，早餐想吃什麼？'")
change35("'早上好，今天也加油。'","'希望今天一路順順的。'")
change35("'今天也忙了一天吧。'","'今天晚餐吃得好嗎？'")
change35("'下午也順順的。'","'下午了，喝口茶嗎？'")
change35("if(temp<20)return pick('cool'","const e40=k===home?obs:latest.e\n  const rh40=k===home?e40?.rh:e40?.RelativeHumidity\n  const wind40=k===home?null:e40?.WindSpeed\n  if(temp>=26&&temp<34&&+rh40>=80&&+rh40<=100)return pick('humid',['外頭有點悶，穿薄一點比較舒服。','今天濕氣重，喝口水吧。'])\n  if(temp<20&&+wind40>=5&&+wind40<=100)return pick('breeze',['風一吹有點涼，外套穿著剛好。','今天風大，外套拉鍊拉起來喔。'])\n  if(temp<20)return pick('cool'")
change35("const label=late?'明早 6–9 時'","if(h>=6&&h<15.5&&prefs.commute80!==false){\n  const evening=span(17,20),chances=pops(17,20)\n  const peak=Math.max(...chances.map(x=>x.pop))\n  const tip=prefs.voice==='warm'?'，回家帶把傘喔。':''\n  if(peak>50)lines.push('傍晚 5–8 時降雨機率最高 '+peak+'%'+tip)\n  else if(evening.length===3&&evening.every((x,i)=>x.t===day+(17+i)*H)&&reading&&Math.abs(reading.t-now)<=1800000&&Number.isFinite(reading.temp)){\n   const low=Math.min(...evening.map(x=>x.temp)),delta=Math.round((reading.temp-low)*10)/10\n   if(delta>=4.5&&low<23)lines.push('傍晚 5–8 時約 '+fmt(low)+'，比現在低約 '+fmt(delta))\n  }\n }\n const label=late?'明早 6–9 時'")
change35("!(x.startsWith('明早')","!(x.startsWith('傍晚')&&/降雨|傘|傍晚|今晚|晚上/.test(headline))&&!(x.startsWith('明早')")
change35('if(x&&(!Number.isFinite(x.rain)||x.rain<0))','if(x){\n      const prev40=liveSnapshot?.current\n      const badRain40=x.rain===0&&prev40?.rain>0&&x.station===prev40.station&&x.t>prev40.t&&Math.floor((x.t+28800000)/86400000)===Math.floor((prev40.t+28800000)/86400000)\n      const safe40=(n,max)=>Number.isFinite(n)&&n>=0&&n<=max?n:null\n      data={...data,current:x={...x,rh:safe40(x.rh,100),wind:safe40(x.wind,100),rain:badRain40?null:safe40(x.rain,3000)}}\n    }\n    if(x&&(!Number.isFinite(x.rain)||x.rain<0))')
with tempfile.TemporaryDirectory() as d:
    src=Path(d)/'report.html'
    src.write_text(page,encoding='utf8')
    export(out,src)
index=out/'index.html'
html=index.read_text('utf8')
main23=re.search(r'main-[0-9a-f]{16}\.js',html).group()
packed23=(out/main23).read_text('utf8')
assert f'name="letters-site" content="{site}"' in html
assert 'function change272(' in packed23 and 'function warning272(' in packed23, 'Missing revision notices'
assert 'const enough=(a,b)=>a-b>=4.5' in packed23, 'Missing same-day threshold'
assert 'function view261(' in packed23 and 'prior27.get(s)' in packed23, 'Missing forecast continuity checks'
assert f'Scriptable {widget} 小型' in packed23
subprocess.run(['node',str(here/'test33.mjs'),str(out)],check=True)
subprocess.run(['node',str(here/'preflight283.mjs'),str(out)],check=True)
subprocess.run(['node',str(here/'test-widget20.mjs'),str(out)],check=True)
assert '/settings-access' in (here/'owner-entry.js').read_text('utf8') and 'huatan-now.show11805' not in packed23
assert all((out/asset).is_file() for asset in re.findall(r'(?:letters|towns)-[0-9a-f]{16}\.(?:css|js)',html))
assert html.count('</body>')==1 and 'id="btn-refresh"' in html
index.write_text(html.replace('</body>', '<script>'+ (here/'owner-entry.js').read_text('utf8')+'</script></body>'), encoding='utf8')
if '--daily' in sys.argv:
    sys.exit(0)
for f in ('seasons-21.webp','storm-21.webp'):shutil.copyfile(here/f,out/f)
for kind in ('cold','warm','range','storm'):
    for shade in ('light','dark'):
        f=f'tip-{kind}-{shade}-22.webp'
        shutil.copyfile(here/f,out/f)
for f in ('admin.html','join.html','qr.js','admin.ico','admin-180.png'):shutil.copyfile(here/f,out/f)
for f in ('icon-192.png','icon-512.png','icon.svg','manifest.webmanifest','apple-touch-icon.png','favicon.ico'):shutil.copyfile(repo/f,out/f)
(out/'widget-map.json').write_text(json.dumps({'version':1140318,'script':widget}),encoding='utf8')
# On a reachable server an explicit denial must take precedence over saved content.
sw=(out/'sw.js').read_text('utf8')
sw=sw.replace("  await self.clients.claim()", """  await self.clients.claim()
  for(const key of await caches.keys())if(key.startsWith('letters-install-'))await caches.delete(key)""")
sw=sw.replace("  if(files.includes(url.href)){", """  if(!files.includes(url.href)&&/^\\/(main|letters|towns)-[a-f0-9]{16}\\.(js|css)$/.test(url.pathname)){
    event.respondWith((async()=>{
      try{
        for(const key of await caches.keys())if(key.startsWith('letters-install-')){
          const staged=await (await caches.open(key)).match(req)
          if(staged)return staged
        }
      }catch{}
      return fetch(req)
    })())
    return
  }
  if(files.includes(url.href)){""")
sw=sw.replace("const first=await Promise.race([live,new Promise(done=>setTimeout(()=>done(null),current?150:1100))]);","const first=await live;")
sw=sw.replace('if(!first||first.status>=500)return saved;',"""if(first?.status===403||first?.status===401){await caches.delete(name);return first}
      if(!first||first.status>=500)return saved;""")
sw=sw.replace('const response=await live;',"""const response=await live;
    if(response?.status===403||response?.status===401)await caches.delete(name);""")
(out/'sw.js').write_text(sw,encoding='utf8')

