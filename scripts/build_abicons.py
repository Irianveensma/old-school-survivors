# makes the ability pictures from scripts/abicons.js. usage: python3 scripts/build_abicons.py [path to chrome] [output json]
import subprocess,json,sys,os
from playwright.sync_api import sync_playwright
subprocess.run('npx esbuild scripts/abicons.js --bundle --minify --format=iife --outfile=work/abicons.js --log-level=warning',shell=True,check=True)
h=open('out/Old-School-Survivors.html').read();i=h.rfind('<script>')+8;j=h.rfind('</script>')
open('work/abicons.html','w').write(h[:i]+open('work/abicons.js').read().replace('</script','<\\/script')+h[j:])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=sys.argv[1] if len(sys.argv)>1 else None,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'])
    g=b.new_page();g.on('pageerror',lambda e:print(e));g.goto('file://'+os.path.abspath('work/abicons.html'));g.wait_for_function('!!window.__ab');o=g.evaluate('__ab()');b.close()
json.dump(o,open(sys.argv[2] if len(sys.argv)>2 else 'game/assets/abicons.json','w'));print(len(o),sum(map(len,o.values()))//1024,'kB')
