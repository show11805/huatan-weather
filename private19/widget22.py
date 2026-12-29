from pathlib import Path
def widget22(page):
    root=Path(__file__).parent
    a=page.index('const local=FileManager.local(),pref=',page.index('async function startLetters192()'))
    b=page.index('Script.complete()\n}\nawait startLetters192()',a)
    core=page[a:b]
    light=next(line for line in core.splitlines() if line.startswith('const lightMode='))
    core=core.replace(light,'const lightMode=light22').replace('const data=await req.loadJSON()', 'const check22=request22(req,route)\n  const data=await req.loadJSON()\n  if(check22){candidate22=data?.core22;settle22()}')
    assert core.count('request22(req,route)')==1
    core=core.replace('核心 21.1 · 樣式 ', "核心 22.0 r'+selected22+' · 樣式 ")+'return true\n'
    core=core.replace("核心 22.0 r'+selected22+' · 樣式 '+profile.version", "核心 22.0 r'+selected22+(staged22?' · 已下載 r'+staged22+'，關閉後再執行':asked22&&candidate22!==false?' · 稍後再檢查 · 樣式 '+profile.version:' · 樣式 '+profile.version)")
    page=page.replace('已授權。更新至 21.1 時，請保留原腳本名稱，覆蓋後執行一次。','已授權。若在 Scriptable 手動預覽底部看不到「核心 22.0」，請複製程式覆蓋同名原腳本。執行後關閉預覽，再執行一次套用更新。')
    lib=(root/'nacl-fast.min.js').read_text('utf8').strip()
    assert not any(x in lib for x in ['`','${','\\'])
    loader=(root/'loader22.js').read_text('utf8').strip().replace('CORE22',core).replace('LIGHT22',light.split('=',1)[1]).replace('PUBLIC22',(root/'widget22.pub').read_text().strip()).replace('NACL22',lib)
    page=page[:a]+loader+page[b+len('Script.complete()'):]
    return page.replace('21.1 小型','22.0 小型').replace('小工具 21.1','小工具 22.0').replace('更新至 21.1','更新至 22.0').replace('日常樣式與提醒會自動更新，核心更新才需重新貼上。','升級至 22.0 後，每天隨天氣查詢檢查一次。已驗證的新核心會在下次執行時試用，失敗時回到可用版本。啟動程式變更時仍需手動更新。')
