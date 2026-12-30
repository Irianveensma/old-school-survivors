from playwright.sync_api import sync_playwright
import subprocess,time,urllib.request,urllib.error
s=subprocess.Popen(['php','-S','127.0.0.1:8124','-t','work/sitet'],stdout=-3,stderr=-3);time.sleep(1);B='http://127.0.0.1:8124/game/'
def raw(u):
    try:r=urllib.request.urlopen(B+u);d=r.read();return r.status,len(d),d[:30]
    except urllib.error.HTTPError as e:return e.code,len(e.read())
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':900,'height':560});g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto(B);g.screenshot(path='work/login.png');g.fill('[name=password]','testpass99');g.fill('[name=again]','nope');g.click('button');print('mismatch:',g.inner_text('p'))
    g.fill('[name=password]','testpass99');g.fill('[name=again]','testpass99');g.click('button');g.wait_for_function("window.__g",timeout=60000);g.click('[data-s=wilderness]');g.click('#play');g.wait_for_function("__g.mode==='play'",timeout=60000);print('play ok',er)
    print('no login:',[raw(u) for u in('data/game.php','data/password.php','data/','')])
    d=b.new_context().new_page();d.goto(B);print('second visitor sees choose?',d.locator('[name=again]').count());
    for i in range(11):d.fill('[name=password]','wrongpass');d.click('button')
    print(d.inner_text('p'));b.close()
finally:s.terminate()
