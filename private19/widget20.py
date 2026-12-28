import json
from pathlib import Path

def upgrade_widget(page):
    root=Path(__file__).parent
    defaults=json.loads((root/'widget20.json').read_text('utf8'))
    helper=(root/'widget20.js').read_text('utf8').replace('__PROFILE20__',json.dumps(defaults,ensure_ascii=False,separators=(',',':')))
    a=page.index('return `// 天氣來信 · Scriptable')
    b=page.index('await startLetters192()',a)
    s=page[a:b]
    def edit(before,after):
        nonlocal s
        assert s.count(before)==1,before
        s=s.replace(before,after)
    edit('Scriptable 19.4 小型','Scriptable 20.0 小型')
    edit('let pairedNow=false',"""let pairedNow=false
const migrationKey=vault+'-20-migrate'
let priorInstall=Keychain.contains(migrationKey)?Keychain.get(migrationKey):''""")
    edit(' Keychain.set(installed,String(initial.install))',""" if(result.reused&&Keychain.contains(installed)){
  priorInstall=Keychain.get(installed)
  Keychain.set(migrationKey,priorInstall)
 }else priorInstall=''
 Keychain.set(installed,String(initial.install))""")
    edit('if(v.install===initial.install&&valid(v.base)&&valid(v.fixed)&&validMode(v.mode))settings=v',"""if((v.install===initial.install||String(v.install)===priorInstall)&&valid(v.base)&&valid(v.fixed)&&validMode(v.mode)){
  settings={...v,install:initial.install}
  if(v.install!==initial.install)try{local.writeString(pref,JSON.stringify(settings))}catch{unsaved=true}
 }""")
    edit('const widget=new ListWidget(),wide=', 'const wide=')
    s=s[:s.index('const fetchFeed=async route')]+helper+'\n'+s[s.index('let entry,old=false'):]
    edit('const h=Number(clock(now)',"""function draw20(profile){
const widget=new ListWidget()
const h=Number(clock(now)""")
    edit("lightMode?['#FFFFFF','#DFEAE9'].map(x=>new Color(x)):(night?['#132138','#244746']:['#295761','#57746B']).map(x=>new Color(x))","(lightMode?profile.white:night?profile.night:profile.day).map(x=>new Color(x))")
    edit('widget.setPadding(13,14,13,14)','widget.setPadding(profile.pad,14,profile.pad,14)')
    edit('old?30:15','old?profile.retry:profile.refresh')
    edit("line('天氣來信　'+town", """const fresh20=!old&&Number.isFinite(entry?.temp)&&entry.t<=now&&now-entry.t<=75*60000
const wet20=fresh20&&/雨/.test(entry.sky||'')&&!/無雨/.test(entry.sky)
line(profile.icons[wet20?2:night?1:0]+' 天氣來信　'+town""")
    edit('wide?28:23','profile.size[wide?1:0]')
    edit('.slice(0,4);if(next.length)', '.slice(0,profile.forecast);if(next.length)')
    edit("else if(!refresh)line(night?'晚安，今天也辛苦了。':'把今天的天空，寄給你。',12,'#FFE0A9')","""else if(!refresh){
 const i=Math.floor((now+8*hour)/(24*hour))%2
 const note=wet20?profile.rainNote:fresh20&&entry.temp>=34?profile.hotNote:fresh20&&entry.temp<20?profile.coldNote:night?profile.nightNote[i]:profile.dayNote[i]
 line(config.runsInWidget?note:'核心 20.0 · 內容 '+profile.version,12,'#FFE0A9')
}
return widget
}
let widget,chosen20
for(const profile of [next20,stable20,...slots20.map(v=>v.profile),defaults20]){
 if(!profile)continue
 try{widget=draw20(profile);chosen20=profile;break}catch{}
}
if(!widget){widget=new ListWidget();widget.addText('天氣來信 · 資料待更新')}
""")
    edit('else await widget.presentMedium()', 'else await widget.presentMedium()\nif(chosen20)save20(chosen20)')
    page=page[:a]+s+page[b:]
    return page.replace('安裝或更新小工具 19.4</summary>', '安裝或更新小工具 20.0</summary><p>舊版升級一次就好。保留原腳本名稱，覆蓋程式再執行。日常樣式與提醒會自動更新，核心更新才需重新貼上。要查看目前版本，請在 Scriptable 執行腳本。</p>').replace('這台裝置已有小工具授權。使用正常就不必重裝。','已授權。19.x 請覆蓋原腳本升級一次，20.0 已支援內容自動更新。')
