# makes the item pictures in game/assets/thumbs.json. Run after build_game.py, then run build_game.py again.
# usage: python3 scripts/build_icons.py [path to chrome]
import subprocess,json,sys,os
from playwright.sync_api import sync_playwright
subprocess.run('npx esbuild scripts/icons.js --bundle --minify --format=iife --outfile=work/icons.js --log-level=warning',shell=True,check=True)
h=open('out/Old-School-Survivors.html').read();i=h.rfind('<script>')+8;j=h.rfind('</script>')
open('work/icons.html','w').write(h[:i]+open('work/icons.js').read().replace('</script','<\\/script')+h[j:])
W=[4718,4747,4734,4710,13576,11802,11785,4675,24417,22325,20997,27275];H=[7462,22981,26235,19544];C=[6570,21295]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=sys.argv[1] if len(sys.argv)>1 else None,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'])
    g=b.new_page();g.on('pageerror',lambda e:print(e));g.goto('file://'+os.path.abspath('work/icons.html'));g.wait_for_function('!!window.__icons')
    o=g.evaluate('m=>__icons(m)',[[i,'w'] for i in W]+[[i,'h'] for i in H]+[[i,'c'] for i in C]);b.close()
t=json.load(open('game/assets/thumbs.json'));t.pop('bshield',None);t.update(o);json.dump(t,open('game/assets/thumbs.json','w'));print(len(o),sum(map(len,o.values()))//1024,'kB')
