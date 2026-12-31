# the sound recorder: records from an imitated microphone, every effect, saving, a sound pack, and the game playing the result
# python3 tests/sounds.py   (after scripts/build_game.py; pictures in /tmp/sr-*.png)
import sys,os,threading,http.server,functools,wave,math,struct,random,glob
from playwright.sync_api import sync_playwright
W='/tmp/sr-mic.wav';w=wave.open(W,'wb');w.setparams((1,2,48000,0,'NONE',''));w.writeframes(b''.join(struct.pack('<h',int(18000*math.sin(i*.0314*(1+i/90000))*math.exp(-((i%48000)/48000-.5)**2*40)+random.randint(-60,60))) for i in range(96000)));w.close()
H=functools.partial(type('H',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None}),directory='out/web');s=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=s.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{s.server_port}/'
p=sync_playwright().start();exe=(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome')or[None])[0]
b=p.chromium.launch(executable_path=exe,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture='+W,'--autoplay-policy=no-user-gesture-required'])
bad=0
def ok(n,v,x=''):
    global bad;bad+=not v;print('ok  ' if v else 'FAIL',n,x,flush=True)
def page(c,u):
    g=c.new_page();g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)));g.on('console',lambda m:g.er.append(m.text[:200]) if m.type=='error' and 'favicon' not in m.text+str(m.location) else None);g.goto(u);return g
idle=lambda g:g.wait_for_function("()=>__st.res&&!__st.busy")
c=b.new_context(viewport={'width':1280,'height':900},accept_downloads=True,permissions=['microphone']);g=page(c,U+'sounds/');ev=g.evaluate
g.wait_for_selector('#slots button');ok('all sounds listed',ev("()=>document.querySelectorAll('#slots button').length===SLOTS.reduce((a,s)=>a+s[1].length,0)"),ev("()=>document.querySelectorAll('#slots button').length"))
g.click('#orig');g.wait_for_timeout(600);ok('the game\'s own sound plays',ev("()=>document.querySelector('#msg').textContent")=='')
g.click('#rec');g.wait_for_timeout(1500);ok('is recording',g.inner_text('#rec').startswith('Stop'));g.screenshot(path='/tmp/sr-rec.png');g.click('#rec');idle(g)
ok('recorded',ev("()=>__st.raw.length/__st.sr>1&&FX.peak(__st.raw)>.1"),ev("()=>[__st.raw.length/__st.sr,FX.peak(__st.raw),__st.p.a,__st.p.b]"))
g.click('[data-k=fireball]');idle(g);g.wait_for_timeout(200);g.screenshot(path='/tmp/sr-desk.png',full_page=True)
R=ev("""async()=>{const o=[],sr=44100,x=Float32Array.from({length:sr*.6},(_,i)=>Math.sin(i*.05)*Math.sin(i/sr/.6*Math.PI)*.5);const t=async(n,r,q)=>{const t0=performance.now(),y=await FX.render(r,sr,{...FX.defaults(),...q}),m=FX.peak(y);if(!(m>.85&&m<=.93)||[...y].some(v=>!Number.isFinite(v))||y.length<sr*.08)o.push(['BAD',n,m,y.length]);return [y,performance.now()-t0]};let slow=0;for(const [k,,q] of FX.PRESETS)slow=Math.max(slow,(await t(k,x,q))[1]);for(const [k] of FX.LAYERS)if(k!=='none')await t(k,null,{layer:k});for(const [,L] of FX.KNOBS)for(const k of L)for(const v of [k[2],k[3]])await t(k[0]+v,x,{[k[0]]:v,layer:'boom'});for(let i=0;i<25;i++)await t('surprise',x,FX.surprise(FX.defaults()));
const f=y=>{let n=0;for(let i=1;i<y.length;i++)if(y[i-1]<0&&y[i]>=0)n++;return n/y.length*sr};const [a]=await t('a',x,{}),[u]=await t('u',x,{pitch:12}),[s]=await t('s',x,{speed:50});return {o,slow,f:[f(a),f(u),f(s)],l:[a.length,u.length,s.length].map(v=>v/sr)}}""")
ok('every effect gives sound',not R['o'],R['o'][:4]);ok('pitch keeps the length',abs(R['l'][1]-R['l'][0])<.08 and 1.8<R['f'][1]/R['f'][0]<2.2,R['f']);ok('speed keeps the pitch',1.8<R['l'][2]/R['l'][0]<2.2 and .9<R['f'][2]/R['f'][0]<1.1,R['l']);print('     slowest preset',round(R['slow']),'ms')
g.click('#use');g.wait_for_function("()=>document.querySelector('#msg').textContent.startsWith('Done')")
for id in ['block','jump','swing']:
    g.click(f'[data-id={id}]');g.wait_for_timeout(150);g.click('#none');idle(g);g.click('#use');g.wait_for_function("()=>document.querySelector('#msg').textContent.startsWith('Done')")
g.click('[data-id=dodge]');idle(g);ok('recording comes back later',ev("()=>__st.raw?.length>0&&__st.p.layer")=='fire')
with g.expect_download() as d:g.click('#save')
Z='/tmp/sr-pack.zip';d.value.save_as(Z);import zipfile;z=zipfile.ZipFile(Z);ok('pack is a good zip',z.testzip() is None and 'dodge.wav' in z.namelist() and 'raw/dodge.wav' in z.namelist(),z.namelist())
# another browser opens the pack
c2=b.new_context(viewport={'width':412,'height':860},has_touch=True,is_mobile=True,device_scale_factor=2);m=page(c2,U+'sounds/');m.screenshot(path='/tmp/sr-phone-list.png');m.set_input_files('#open',Z);m.wait_for_function("()=>[...document.querySelectorAll('#slots i')].filter(i=>i.textContent==='in game').length===4")
m.locator('[data-id=dodge]').tap();idle(m);m.wait_for_timeout(300);m.screenshot(path='/tmp/sr-phone.png',full_page=True);ok('phone: nothing sticks out',m.evaluate("()=>document.documentElement.scrollWidth<=innerWidth"));ok('phone: no errors',not m.er,m.er[:3])
m.set_input_files('#open',W);m.wait_for_function("()=>document.querySelector('#msg').textContent.includes('not a sound pack')");ok('a wrong file is refused',True)
# the game uses them
t=c.new_page();t.er=[];t.on('pageerror',lambda e:t.er.append(str(e)));t.set_default_timeout(90000)
t.add_init_script("window.__test=true;window.__manual=true;Element.prototype.requestPointerLock=function(){return Promise.reject(new Error('stub'))};const s=AudioBufferSourceNode.prototype.start;window.__pl=[];AudioBufferSourceNode.prototype.start=function(...a){__pl.push([+this.buffer.duration.toFixed(3),this.buffer.sampleRate]);return s.apply(this,a)}")
t.goto(U);t.wait_for_function('window.__g');t.evaluate("()=>__g.start('lumbridge','hero')");t.wait_for_function("()=>__g.mode==='play'");t.wait_for_timeout(1500)
hit=lambda key:t.evaluate("k=>{const g=__g,r=g.R.render;g.R.render=()=>{};__pl.length=0;g.G.froze=0;g.G.dashT=0;g.hit.add(k);g.step(1/60);g.hit.clear();for(let i=0;i<4;i++)g.step(1/60);g.R.render=r;return __pl.slice()}",key)
L=lambda id:ev("async id=>{const d=await new Promise(y=>{const q=indexedDB.open('oss-sounds');q.onsuccess=()=>y(q.result)}),v=await new Promise(y=>{const r=d.transaction('slots').objectStore('slots').get(id);r.onsuccess=()=>y(r.result)});d.close();return v?(v.wav.byteLength-44)/2/new DataView(v.wav).getUint32(24,true):0}",id)
near=lambda q,v:any(abs(a-v)<.02 for a,_ in q)
q=hit('ShiftLeft');ok('the game plays the own dodge',near(q,L('dodge')),[q,L('dodge')]);q=hit('Space');ok('the game plays the own jump',near(q,L('jump')),[q,L('jump')])
old=L('dodge');g.bring_to_front();g.click('#drop');g.wait_for_function("()=>document.querySelector('#msg').textContent.startsWith('Removed')");t.wait_for_timeout(1500);q=hit('ShiftLeft');ok('removed while the game is open: back to normal',q and not near(q,old),q)
ok('no errors',not g.er and not t.er,g.er[:3]+t.er[:3]);b.close();sys.exit(bad>0)
