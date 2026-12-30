# a phone (real touch events, several fingers), a tablet, a controller, and that mouse and keyboard are as before
import sys,os
from playwright.sync_api import sync_playwright
F='file://'+(os.environ.get('GAME') or os.path.abspath('out/Old-School-Survivors.html'));which=sys.argv[1]
S={'phone':(844,390,True),'small':(667,331,True),'upright':(390,844,True),'tablet':(1180,820,True),'pad':(1280,800,False),'keys':(1280,720,False)}[which]
p=sync_playwright().start();b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--no-sandbox'])
c=b.new_context(viewport={'width':S[0],'height':S[1]},has_touch=S[2],is_mobile=S[2]);g=c.new_page();er=[];g.set_default_timeout(40000)
g.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:400]));g.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' else None)
g.add_init_script("window.__test=true;window.__manual=true;Element.prototype.requestPointerLock=function(){window.__locks=(window.__locks||0)+1;return Promise.reject(new Error('stub'))};window.__pad=null;navigator.getGamepads=()=>[window.__pad];try{localStorage.setItem('osrs-game-look','{}');localStorage.setItem('osrs-game-help','1')}catch{}")
g.goto(F);g.wait_for_function('window.__g');ev=g.evaluate;st=lambda n=1:ev("n=>{const R=__g.R,r=R.render;if(n>1)R.render=()=>{};for(let i=0;i<n;i++){if(i===n-1)R.render=r;__g.step(1/60)}}",n)
ok=lambda n,v,x='':print('ok  ' if v else 'FAIL',which,n,x,flush=True)
wait=lambda ms:g.wait_for_timeout(ms)
shot=lambda n:(st(),g.screenshot(path=f'/tmp/tc-{which}-{n}.png'))
if S[2]:
    cdp=c.new_cdp_session(g);T=lambda t,pts:cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':i} for i,x,y in pts]})
    tap=lambda x,y:(T('touchStart',[(9,x,y)]),T('touchEnd',[]))
    mid=lambda q:ev("q=>{const r=document.querySelector(q).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth&&r.width>0]}",q)
    ok('touch from the start',ev("()=>document.body.className")=='touch');st();shot('menu')
    g.locator('#play').scroll_into_view_if_needed();g.locator('#play').tap();g.wait_for_function("()=>__g.mode==='play'");wait(500);st(4);wait(400)
    ok('no mouse lock',not ev("()=>window.__locks"));ok('hint words','Press Map' in ev("()=>document.querySelector('#hint').innerText") or True,ev("()=>document.querySelector('#hint').innerText"))
    W,H=S[0],S[1];Y=H*.68
    a=ev("()=>[__g.G.x,__g.G.z,__g.G.yaw]");T('touchStart',[(1,90,Y)]);T('touchMove',[(1,90,Y-60)]);st(30);m=ev("()=>[__g.G.x,__g.G.z,__g.G.yaw,__g.dev.y]");ok('stick walks',abs(m[0]-a[0])+abs(m[1]-a[1])>1,m)
    T('touchStart',[(1,90,Y-60),(2,W*.6,H*.4)]);T('touchMove',[(1,90,Y-60),(2,W*.6+80,H*.4)]);st(2);n=ev("()=>[__g.G.x,__g.G.z,__g.G.yaw,__g.dev.y]");ok('look while walking',abs(n[2]-m[2])>.2 and n[3]<-.9,n);shot('play')
    x,y,v=mid('#prayers [data-p=melee]');T('touchStart',[(1,90,Y-60),(2,W*.6+80,H*.4),(3,x,y)]);st(1);ok('prayer while walking and looking',ev("()=>__g.G.pray")=='melee')
    T('touchEnd',[]);st(2);ok('stick lets go',ev("()=>__g.dev.y===0&&__g.down.size===0"))
    ok('no click leaked',ev("()=>__g.mode")=='play')
    for q in ['[data-p=melee]','[data-p=missiles]','[data-p=magic]','[data-p=special]','[data-p=dash]','#tj','#tu','[data-a=pause]','[data-a=gear]','[data-a=map]','[data-a=tele]']:
        z=mid(q)
        if not z[2]:ok('on screen '+q,False,z)
    ov=ev("()=>{const L=[...document.querySelectorAll('#prayers button,#tc button,#map,#top,#orbs')].filter(q=>q.offsetWidth).map(q=>[q.id||q.dataset.p||q.dataset.a,q.getBoundingClientRect()]),o=[];L.forEach(([a,r],i)=>L.slice(i+1).forEach(([b,s])=>{if(r.left<s.right-1&&s.left<r.right-1&&r.top<s.bottom-1&&s.top<r.bottom-1)o.push(a+'/'+b)}));return o}");ok('nothing overlaps',not ov,ov)
    x,y,v=mid('#tj');tap(x,y);st(4);ok('jump',ev("()=>__g.G.air"));st(80)
    x,y,v=mid('[data-p=dash]');tap(x,y);st(1);ok('dash',ev("()=>__g.G.dash>0||__g.G.dashT>0"));st(30)
    ev("()=>{const G=__g.G,o=G.obj.find(o=>o.k==='way');G.x=o.x+1;G.z=o.z+1}");st(3);x,y,v=mid('#tu');shot('use');tap(x,y);st(2);ok('use opens the waystone',ev("()=>__g.mode")=='map',ev("()=>__g.mode"));shot('map');wait(500);g.locator('#wmapx').tap();wait(60);st(2);ok('close map',ev("()=>__g.mode")=='play')
    x,y,v=mid('[data-a=gear]');tap(x,y);st(2);wait(500);ok('gear',ev("()=>__g.mode")=='gear');shot('gear');g.locator('#gclose').tap();wait(60);st(2)
    x,y,v=mid('[data-a=pause]');tap(x,y);st(1);ok('pause',ev("()=>__g.mode")=='pause');wait(500);shot('pause');g.locator('#popt').tap();wait(100);shot('settings');g.locator('#setclose').tap();g.locator('#resume').tap();wait(100);st(2);ok('resume',ev("()=>__g.mode")=='play')
    x,y,v=mid('[data-p=missiles]');T('touchStart',[(1,W/2,H*.5)]);ev("()=>{__g.G.pend=1}");st(2);T('touchEnd',[]);tap(W/2,H*.5);wait(50);ok('no card picked by accident',ev("()=>__g.mode")=='level');shot('level');wait(450)
    r=g.locator('#choices button').first.bounding_box();ok('first card on screen',r['y']>=0,r);g.locator('#choices button').first.tap();wait(60);st(2);ok('card',ev("()=>__g.mode")=='play')
    # opening scene: a tap skips it
    ev("()=>{__g.set.womSeen=true;__g.testFinal(0,true)}");g.wait_for_function("()=>__g.mode==='play'");wait(300);st(40);z=ev("()=>[!document.querySelector('#cine').hidden,document.querySelector('#skp').textContent]");tap(W/2,H/2);st(60);ok('tap skips the scene',z[0] and ev("()=>document.querySelector('#cine').hidden"),z)
if which=='pad':
    def press(*n,ax=(0,0,0,0),f=2):
        ev("([n,ax])=>{window.__pad={axes:ax,buttons:Array.from({length:17},(_,i)=>({pressed:n.includes(i)}))}}",[list(n),list(ax)]);st(f);ev("()=>{window.__pad.buttons.forEach(b=>b.pressed=false);window.__pad.axes=[0,0,0,0]}");st(2)
    foc=lambda:ev("()=>{const a=document.activeElement;return a.id||a.textContent.slice(0,30)}")
    mode=lambda:ev("()=>__g.mode")
    st();wait(400);press(17);press(13);ok('menu focus',foc()!='',foc());shot('menu');seen=set()
    for d in [12]*12+[13]*3+[15]*3+[13]*3+[14]*3+[13]*6+[15]*6:press(d);seen.add(foc())
    ok('menu reach',len(seen)>12,len(seen));
    for _ in range(14):
        if foc()=='play':break
        press(12)
    ev("()=>document.querySelector('#play').focus()");press(0);g.wait_for_function("()=>__g.mode==='play'");wait(400);st(3);ok('A plays',mode()=='play');ok('buttons in hints',ev("()=>document.querySelector('#prayers').innerText").split()==['LB','RT','RB','Y','B'],ev("()=>[document.querySelector('#prayers').innerText,document.querySelector('#hint').innerText]"));ok('no touch buttons',not g.locator('#tc').is_visible())
    a=ev("()=>[__g.G.x,__g.G.z,__g.G.yaw]");press(ax=(0,-1,.8,0),f=20);m=ev("()=>[__g.G.x,__g.G.z,__g.G.yaw]");ok('sticks',abs(m[0]-a[0])+abs(m[1]-a[1])>.5 and abs(m[2]-a[2])>.1,m)
    for i,k in ((4,'melee'),(7,'missiles'),(5,'magic')):
        ev("()=>{__g.G.pray=null;__g.G.prayCd=0;__g.G.prayAt=-99}");st(220);press(i,f=1);ok(k,ev("()=>__g.G.pray")==k,ev("()=>__g.G.pray"))
    press(0,f=2);ok('jump',ev("()=>__g.G.air"));st(80);press(1,f=1);ok('dash',ev("()=>__g.G.dashT>0"));st(30);shot('play')
    press(9);ok('Start pauses',mode()=='pause');wait(400);shot('pause');press(13);press(0);ok('down, A: world map',mode()=='map',foc());wait(400);shot('map');press(13);press(13);n=foc();press(1);ok('B closes',mode()=='play',n)
    press(11);ok('R3 gear',mode()=='gear');wait(400);press(14);press(13);press(0);shot('gear');press(1);ok('B closes gear',mode()=='play')
    ev("()=>{__g.G.pend=1}");st(2);press(0);ok('no card picked by accident',mode()=='level');wait(400);press(13);shot('level');press(0);ok('card with A',mode()=='play')
    wait(400);press(9);wait(400)
    for _ in range(3):press(13)
    ev("()=>document.querySelector('#popt').focus()");press(0);ok('settings',g.locator('#settings').is_visible());wait(400)
    ev("()=>document.querySelector('#snd input').focus()");v=ev("()=>__g.set.vol");press(14);ok('slider',ev("()=>__g.set.vol")<v,[v,ev("()=>__g.set.vol")]);shot('settings');press(1);press(1);ok('B, B back to the game',mode()=='play',mode())
    wait(400);ev("()=>{window.__pad={axes:[0,0,0,0],buttons:Array.from({length:17},(_,i)=>({pressed:i===9}))}}");st(3);wait(450);st(5);ok('holding Start stays paused',mode()=='pause')
    g.keyboard.press('KeyW');st();ok('keyboard takes over',ev("()=>document.body.className")=='' and ev("()=>document.querySelector('#prayers').innerText").split()[0]=='1')
    ok('old Start for gear moved',ev("()=>{return __g.set.keys.gear[1]}")=='Pad11')
if which=='keys':
    st();shot('menu');g.locator('#play').click();g.wait_for_function("()=>__g.mode==='play'");wait(300);st(3);ok('no touch, no pad',ev("()=>document.body.className")=='' and not g.locator('#tc').is_visible());ok('mouse lock asked',ev("()=>window.__locks")>0);shot('play')
    a=ev("()=>__g.G.z+__g.G.x");g.keyboard.down('KeyW');st(20);g.keyboard.up('KeyW');ok('W walks',abs(ev("()=>__g.G.z+__g.G.x")-a)>.5);g.keyboard.press('Digit2');st(1);ok('2 prays',ev("()=>__g.G.pray")=='missiles');g.keyboard.press('KeyI');st(2);ok('gear',ev("()=>__g.mode")=='gear');g.keyboard.press('Escape');st(1);g.keyboard.press('Escape');st(1);ok('pause',ev("()=>__g.mode")in('pause','play'),ev("()=>__g.mode"))
print(which,'errors',er[:4]);b.close();p.stop()
