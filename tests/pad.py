# every screen with a controller alone: which buttons can the highlight reach, does A press and B go back
import sys,os
from playwright.sync_api import sync_playwright
F='file://'+(os.environ.get('GAME') or os.path.abspath('out/Old-School-Survivors.html'));part=sys.argv[1]
p=sync_playwright().start();b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--no-sandbox'])
g=b.new_page(viewport={'width':1280,'height':800});er=[];g.set_default_timeout(40000);g.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:400]))
look="localStorage.setItem('osrs-game-look','{}');" if part!='new' else ''
g.add_init_script("window.__test=true;window.__manual=true;Element.prototype.requestPointerLock=()=>Promise.reject(new Error('stub'));window.__pad=null;navigator.getGamepads=()=>[window.__pad];try{"+look+"localStorage.setItem('osrs-game-help','1')}catch{}")
g.goto(F);g.wait_for_function('window.__g');ev=g.evaluate
ev("""()=>{window.__r=__g.R.render;const none=()=>{};window.P=(n,ax=[0,0,0,0])=>{const R=__g.R;const m=k=>window.__pad={axes:ax,buttons:Array.from({length:17},(_,i)=>({pressed:i===k}))};R.render=none;m(n);__g.step(1/60);ax=[0,0,0,0];m(-1);__g.step(1/60);R.render=window.__r;};
window.reach=sel=>{P(16);const el=document.querySelector(sel),all=()=>[...el.querySelectorAll('button,input')].filter(b=>!b.disabled&&b.offsetParent),L=all(),q=[document.activeElement],S=new Set(q);while(q.length){const f=q.pop();for(const d of [12,13,14,15]){if(f.type==='range'&&d>13)continue;f.focus();P(d);const a=document.activeElement;if(!S.has(a)&&L.includes(a)){S.add(a);q.push(a);}}}return [L.filter(b=>!S.has(b)).map(b=>b.id||b.getAttribute('aria-label')||b.textContent.slice(0,20)),L.length];}}""")
mode=lambda:ev("()=>__g.mode")
def scr(n,sel):
    r=ev("s=>reach(s)",sel);print('ok  ' if not r[0] and r[1] else 'FAIL',n,'all reachable of',r[1],r[0][:8],flush=True)
def do(k,wait=400):g.wait_for_timeout(wait);ev("k=>P(k)",k)
def foc(q):ev("q=>document.querySelector(q).focus()",q)
ok=lambda n,v,x='':print('ok  ' if v else 'FAIL',n,x,flush=True)
vis=lambda q:ev("q=>!document.querySelector(q).hidden",q)
def play():g.wait_for_function("()=>__g.mode==='play'");ev("()=>{__g.R.render=()=>{};for(let i=0;i<5;i++)__g.step(1/60)}")
def pic(n):ev("()=>{__g.R.render=window.__r;__g.step(1/60)}");g.screenshot(path=f'/tmp/pd-{n}.png')
if part=='new':
    scr('menu','#menu');foc('#play');do(0);ok('A on Play opens the character screen',vis('#creator'));scr('character','#creator');pic('creator');foc('#creator button');do(1);ok('B cancels',not vis('#creator'));foc('#opt');do(0);ok('settings',vis('#settings'));scr('settings','#settings')
    foc('#admb');do(0);scr('settings with admin','#settings');foc('#svb');do(0);scr('settings with save','#settings');do(1);ok('B closes',not vis('#settings'));foc('#mhelp');do(0);scr('help','#help');do(1);ok('B closes help',not vis('#help'));pic('menu')
    foc('#play');do(0);foc('#cok');do(0);play();ok('new character plays',mode()=='play')
if part=='game':
    P=lambda k:do(k);ev("()=>P(16)");foc('#play');P(0);play();g.wait_for_timeout(400)
    P(9);ok('Start pauses',mode()=='pause');scr('pause','#pause')
    for q,s in (('#plog','#clog'),('#phelp','#help'),('#popt','#settings')):foc(q);P(0);ok(q,vis(s));scr(s,s);P(1);ok('B',not vis(s) and mode()=='pause')
    foc('#pmap');P(0);ok('map',mode()=='map');scr('map','#wmap');P(1);ok('B',mode()=='play')
    P(8);ok('View opens the map',mode()=='map');P(1);P(6);ok('LT teleport list',mode()=='map');scr('teleport','#wmap');pic('tele');P(1)
    ev("()=>{const G=__g.G,o=G.obj.find(o=>o.k==='way');G.x=o.x+1;G.z=o.z+1;for(let i=0;i<3;i++)__g.step(1/60)}");P(2);ok('X uses the waystone',mode()=='map');scr('waystones','#wmap');P(1)
    ev("()=>{const G=__g.G,o=G.obj.find(o=>o.k==='ship');G.gold=500;G.x=o.x+1;G.z=o.z;__g.W.flow(G.x,G.z);for(let i=0;i<3;i++)__g.step(1/60)}");P(2);ok('X charters a ship',mode()=='map');scr('ships','#wmap');P(1)
    P(11);ok('R3 gear',mode()=='gear');scr('gear','#gear');P(1);ok('B',mode()=='play')
    ev("()=>{__g.G.pend=1;__g.step(1/60)}");ok('level up',mode()=='level');scr('level up','#level');P(0);ok('A picks',mode()=='play')
    ev("()=>{__g.G.lootQ=1;__g.step(1/60)}");
    if mode()=='level':scr('find','#level');P(0);ok('A picks the find',mode()=='play')
    else:print('no find screen',mode())
if part=='end':
    def fin(win):
        ev("w=>{const g=__g,G=g.G;g.R.render=()=>{};for(let i=0;i<60;i++)g.step(1/30);let n=0;if(w){const e=G.E.find(e=>e.boss);while(!e.dead&&n++<300){for(let i=0;i<8;i++){if(g.mode!=='play')g.back();G.hp=G.s.maxhp;g.step(1/30);}g.hurt(e,e.max/9);}}else{G.inv=0;while(!G.over&&n++<3000){if(g.mode!=='play')g.back();G.hp=Math.min(G.hp,2);if(n>200)G.E.forEach(e=>{});g.step(1/30);}}for(let i=0;i<200&&g.mode!=='soup';i++){if(g.mode!=='play')g.back();g.step(1/30);}}",win)
        g.wait_for_function("()=>{__g.R.render=()=>{};for(let i=0;i<20;i++)__g.step(1/30);return __g.mode==='soup'}")
    ev("()=>P(16)");foc('[data-isle=mother]');do(0);play();fin(False);scr('death screen','#end');pic('dead');print('  focus',ev("()=>document.activeElement.textContent"));foc('#again');do(0);play();ok('A: again',mode()=='play')
    fin(True);scr('win screen','#end');pic('win');foc('#tomenu');do(0);g.wait_for_timeout(200);ok('A: menu',mode()=='menu',mode())
    foc('#play');do(0);play();ev("()=>{const G=__g.G,c=__g.camps[0];G.x=c.x;G.z=-c.y;G.s.maxhp=5;G.hp=2}");fin(False);scr('open world death','#end');foc('#again');do(0);play();ok('A: back to the world',mode()=='play')
print(part,'errors',er[:3]);b.close();p.stop()
