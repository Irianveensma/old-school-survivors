import base64,subprocess,os,shutil,json,sys
from playwright.sync_api import sync_playwright
W=[("General Graardor","attack"),("Zulrah Green",""),("TzTok-Jad","attack"),("Abyssal demon","attack"),("King Black Dragon","attack"),("Vorkath","attack"),("Cerberus","attack"),("K'ril Tsutsaroth","attack"),("Kree'arra","attack"),("Alchemical Hydra Green","attack"),("Commander Zilyana","attack"),("Corporeal Beast","attack")]
SETS=[([4716,4720,4722,4718],),([10828,11832,11834,11836,4151,12954,6570],),([4708,4712,4714,4710],),([4732,4736,4738,4734],)]
N=90;S=320
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':1380,'height':820});er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/osrs/out/OSRS-model-viewer.html',timeout=90000);g.wait_for_selector('body[data-ready]',timeout=60000)
    ready=lambda:(g.wait_for_timeout(150),g.wait_for_function("document.querySelector('#load').hidden"))
    g.evaluate("__v.pick(__v.I.find(x=>x.i===2215))");g.wait_for_timeout(800)
    print('steps',g.evaluate("""()=>{const v=__v,x=v.cur,n=x.a.find(a=>/attack/.test(a));v.play(n);const f=x.f[n],q=s=>document.querySelector(s);const pose=()=>{let s='';v.root.traverse(o=>{if(o.isBone)s+=o.quaternion.toArray().map(q=>q.toFixed(4)).join()});return s};const D=v.clips.find(c=>c.name===n).duration;const at=t=>{q('#tl').value=t/D;q('#tl').dispatchEvent(new Event('input'));return pose()};let j=0;f.forEach((v,i)=>{if(i&&f[i+1]-v>f[j+1]-f[j])j=i});const a=f[j]+.01,b=f[j+1]-.01,r=[[a,b]];r.push(at(a)===at(b));q('#sm').click();r.push(at(a)===at(b));q('#sm').click();return r}"""))
    print(g.evaluate("w=>w.map(([n])=>{const x=__v.I.find(x=>x.n===n);return x?[n,x.a.join(' ')]:n+' MISSING'})",W))
    if len(sys.argv)>1:
        shutil.rmtree('work/mt',ignore_errors=True)
        cap="""([n,k])=>{const D=__v.clips.find(c=>c.name===n).duration;__v.play(n);__v.hold=true;}"""
        for i,w in enumerate(W+SETS):
            if len(w)==2:g.evaluate("n=>__v.pick(__v.I.find(x=>x.n===n))",w[0])
            else:g.evaluate("i=>__v.setGear(i)",w[0])
            ready();os.makedirs(f'work/mt/{i}')
            if len(w)==2:g.evaluate("""k=>{const a=__v.cur.a;__v.play(a.find(x=>x.includes(k)&&k)||a.find(x=>/attack|shoot|ranged|spit/.test(x))||a[0])}""",w[1])
            fr=g.evaluate("([N,S])=>__v.record(N,S)",[N,S])
            for k,f in enumerate(fr):open(f'work/mt/{i}/{k:03d}.jpg','wb').write(base64.b64decode(f.split(',')[1]))
        cmd=['ffmpeg','-y','-loglevel','error'];n=len(W+SETS)
        for i in range(n):cmd+=['-framerate','30','-i',f'work/mt/{i}/%03d.jpg']
        lay='|'.join(f'{i%4*S}_{i//4*S}' for i in range(n));cmd+=['-filter_complex',''.join(f'[{i}]' for i in range(n))+f'xstack=inputs={n}:layout={lay},loop=2:{N}:0[v]','-map','[v]','-c:v','libx264','-pix_fmt','yuv420p','-crf','21','out/OSRS-animations.mp4'];subprocess.run(cmd,check=True)
    print(er);b.close()
