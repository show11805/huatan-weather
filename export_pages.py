"""Export a small daily document plus content-addressed assets for Pages.

The daily build stays a self-contained HTML file for local use and recovery.
"""
from pathlib import Path
import hashlib
import re
import json
import sys

def export(root, source=Path('out/report.html')):
    root.mkdir(exist_ok=True, parents=True)
    assets = []
    def asset(label, ext, content):
        content = content.strip() + '\n'
        name = label + '-' + hashlib.sha256(content.encode()).hexdigest()[:16] + '.' + ext
        (root / name).write_bytes(content.encode())
        assets.append(name)
        return './' + name

    # Only Scriptable in follow mode downloads this file. Keep it out of the web cache.
    bounds = Path(__file__).with_name('towns-1140318.json')
    (root / bounds.name).write_bytes(bounds.read_bytes())
    (root / 'widget-map.json').write_text(json.dumps({'version':1140318,'script':'18.0'}),encoding='utf-8')
    page = source.read_text(encoding='utf-8')
    if 'Load postcard artwork' not in page:
        (root / 'index.html').write_text(page, encoding='utf-8')
        return
    head, app = page.rsplit('<script>', 1)
    js, tail = app.split('</script>', 1)
    styles = re.findall(r'<style>(.*?)</style>', head, flags=re.S)
    css = asset('letters','css','\n'.join(styles))
    head = re.sub(r'<style>.*?</style>', '', head, flags=re.S).replace('</head>', f'<link rel="stylesheet" href="{css}"></head>')
    def extract(start, stop, swap=''):
        nonlocal js
        i = js.index(start)
        j = js.index(stop, i)
        block = js[i:j]
        js = js[:i]+swap+js[j:]
        return block

    places = extract('{"places":', ",home='10007080'", 'window.lettersPlaces')
    towns = asset('towns','js','window.lettersPlaces='+places+';')
    # Keep the daily report portable. Only Pages loads extra plates on demand.
    if '// Island plates start' in js:
        plates = extract('// Island plates start', '// Island plates end')
        links = {}
        for label in ('water', 'green', 'town', 'festival'):
            function = re.search(r'^function '+label+r'15\(.*?^\}', plates, re.M | re.S)
            if not function:
                raise ValueError('Missing island artwork: '+label)
            links[label] = asset('island-'+label, 'js', 'export default '+function.group())
        js = js.replace('// Island plates end',
                        'landscape12.paints={}\nlandscape12.files='+json.dumps(links)+'\n')
    special = extract('  async function special(', '  share.onclick=', '')
    press = extract('  function press90(', 'async function finish(', '')
    params = 'ctx,w,h,mode,scale,canvas,dark,blue,lock,pure,b,info,obs,liveSnapshot,words,term,cardTemp,cardStamp,landscape,one,liveVerse,warn,serial,greeting6,WL'
    home = extract('      const base=getComputedStyle(b),field=', '      if(request===version&&thumbOnly)', 
                   '      await cards.home({'+params+'},()=>request===version);\n')
    home = home.replace('if(request!==version)return;', 'if(!valid10())return;')
    cards = asset('postcards','js',
        'export function configure({WL,liveSnapshot,obs,degree,stamp,pair6,one,greeting6}){\n'
        +special+press+'async function home({'+params+'},valid10){\n'+home+
        '\n}\nreturn {home,special,press90}\n}')
    js = js.replace('// Load postcard artwork',"""const module10=await import('"""+cards+"""');
      if(request!==version||!post.open)return;
      const cards=module10.configure({WL,liveSnapshot,obs,degree,stamp,pair6,one,greeting6});""")
    js = js.replace('await special(ctx,','await cards.special(ctx,').replace('await finish(canvas,request,mode)', 'await finish(canvas,request,mode,cards)')
    js = js.replace('async function finish(canvas,request,mode){','async function finish(canvas,request,mode,cards){').replace('    press90(canvas,mode);','    cards.press90(canvas,mode);')
    js += """
if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{}),{once:true})
}
"""
    main = asset('main','js',js)
    if 'const cards=module10.configure' not in js or 'cards.press90(canvas,mode)' not in js or 'cards.special(ctx' not in js:
        raise ValueError('Incomplete postcard module')
    page = head.replace('</head>', f'<link rel="preload" as="script" href="{towns}"><link rel="preload" as="script" href="{main}"></head>') + f'<script src="{towns}"></script><script src="{main}"></script>' + tail
    (root/'index.html').write_bytes(page.encode())
    worker = Path(__file__).with_name('offline.js').read_text(encoding='utf-8')
    version = hashlib.sha256((worker+str(assets)).encode()).hexdigest()[:16]
    (root/'sw.js').write_bytes(worker.replace('/*ASSETS*/[]',json.dumps(assets)).replace('VERSION10',version).encode())
    print('Pages HTML',len(page.encode()),'assets',assets)

if __name__ == '__main__':
    export(Path(sys.argv[1]))
