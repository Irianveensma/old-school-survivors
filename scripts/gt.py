import sys,json
from playwright.sync_api import sync_playwright
class G:
    def __init__(s,w=1280,h=720):
        s.p=sync_playwright().start();s.b=s.p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);s.g=s.b.new_page(viewport={'width':w,'height':h});s.er=[]
        s.g.on('pageerror',lambda e:s.er.append(str(e)+(e.stack or '')[:300]));s.g.on('console',lambda m:s.er.append(m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text else None)
        s.g.add_init_script("window.__test=true;window.__manual=true");s.g.goto('file:///home/claude/osrs/out/Old-School-Survivors.html',timeout=90000);s.g.wait_for_function("window.__g",timeout=60000)
    def start(s,st,ch='dharok',pr='false'):s.g.evaluate(f"()=>__g.start('{st}','{ch}',{pr})");
    def run(s,sec,dt=1/30):return s.g.evaluate("([n,dt])=>{const R=__g.R,r=R.render;R.render=()=>{};for(let i=0;i<n;i++){__g.step(dt);if(__g.mode==='level'){document.querySelector('#choices').children[Math.random()*3|0]?.click();}}R.render=r;return __g.mode}",[int(sec/dt),dt])
    def shot(s,f):s.g.evaluate("__g.step(1/60)");s.g.screenshot(path=f)
    def ev(s,j,*a):return s.g.evaluate(j,*a)
