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
for label in ('WEATHER LETTERS','Scriptable','更新至','已執行','Weather Letters'):
    page=page.replace(label+' 18.0',label+' 19.0')
page=page.replace('https://huatan-now.show11805.workers.dev',origin).replace('https://show11805.github.io/huatan-weather/',origin+'/')
start=page.index('return `// 天氣來信 · Scriptable')
end=page.index('widget.url=',start)
snippet=page[start:end].replace('new Request(', 'privateRequest(')
snippet=snippet.replace('const local=FileManager.local()',"""const vault='letters19-'+Script.name()
const installed=vault+'-install'
let pairedNow=false
if(!config.runsInWidget&&(!Keychain.contains(vault)||!Keychain.contains(installed)||Keychain.get(installed)!==String(initial.install))){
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
}
if(!Keychain.contains(vault))throw Error('請先在 Scriptable 執行一次完成配對')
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
update('Scriptable 19.0 小型','Scriptable 19.1 小型')
update('第一次使用或更新至 19.0</summary>','安裝或更新小工具 19.1</summary><p>沿用這台手機的授權。請在 30 分鐘內執行，請勿轉傳程式。</p>')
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
update(" d.querySelector('#copy14').onclick=async ()=>{",""" let pending19=null
 d.querySelector('#copy14').onclick=async ()=>{""")
copy=page.index("   const label=q('#copyStatus14'),code=widgetCode141()")
stop=page.index("\n }\n};",copy)
page=page[:copy]+"""   const label=q('#copyStatus14'),btn=q('#copy14')
   if(btn.disabled)return
   btn.disabled=true
   q('textarea')?.remove()
   label.textContent='正在準備小工具…'
   const task=pending19&&Date.now()<pending19.until?Promise.resolve(pending19.script):fetch('/widget-setup',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}',signal:AbortSignal.timeout(7500)}).then(async r=>{
    const data=await r.json()
    if(!r.ok||!data.code)throw Object.assign(Error(r.status===403?'請確認這台手機已授權，且管理中心允許配對。':data.message||'請再試一次'),{display:true})
    const script=widgetCode141().replace('__TICKET19__',data.code)
    pending19={script,until:data.expires||Date.now()+1800000}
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
    setTimeout(()=>{btn.disabled=false},1200)
   }
"""+page[stop:]
with tempfile.TemporaryDirectory() as d:
    src=Path(d)/'report.html'
    src.write_text(page,encoding='utf8')
    export(out,src)
index=out/'index.html'
html=index.read_text('utf8')
assert html.count('</body>')==1 and 'id="btn-refresh"' in html
index.write_text(html.replace('</body>', '<script>'+ (here/'owner-entry.js').read_text('utf8')+'</script></body>'), encoding='utf8')
if '--daily' in sys.argv:
    sys.exit(0)
for f in ('admin.html','join.html','qr.js','admin.ico','admin-180.png'):shutil.copyfile(here/f,out/f)
for f in ('icon-192.png','icon-512.png','icon.svg','manifest.webmanifest','apple-touch-icon.png','favicon.ico'):shutil.copyfile(repo/f,out/f)
(out/'widget-map.json').write_text('{"version":1140318,"script":"19.0"}',encoding='utf8')
# On a reachable server an explicit denial must take precedence over saved content.
sw=(out/'sw.js').read_text('utf8')
sw=sw.replace("const first=await Promise.race([live,new Promise(done=>setTimeout(()=>done(null),current?150:1100))]);","const first=await live;")
sw=sw.replace('if(!first||first.status>=500)return saved;',"""if(first?.status===403||first?.status===401){await caches.delete(name);return first}
      if(!first||first.status>=500)return saved;""")
sw=sw.replace('const response=await live;',"""const response=await live;
    if(response?.status===403||response?.status===401)await caches.delete(name);""")
(out/'sw.js').write_text(sw,encoding='utf8')
