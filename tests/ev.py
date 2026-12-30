import sys;sys.path.insert(0,'scripts')
from gt import G
from PIL import Image
g=G();o=Image.new('RGB',(1920,2700));n=0
def snap():
    global n;g.shot('work/c.png');o.paste(Image.open('work/c.png').convert('RGB').resize((960,540)),(n%2*960,n//2*540));n+=1
g.start('lumbridge','dharok');g.g.wait_for_timeout(300)
# every event reaches its end, both ways
r=g.ev("""()=>{const out=[],R=__g.R,rr=R.render;R.render=()=>{};const G=__g.G,W=__g.W;const st=n=>{for(let i=0;i<n;i++){G.hp=Math.max(G.hp,60);G.champT=99;G.spawnT=9;G.sum=3;G.t=20;if(__g.mode==='level'&&G.ev?.k!=='sandwich')document.querySelector('#choices').children[0].click();__g.step(1/30);}};
 for(const ok of [1,0])for(const k of ['sandwich','bob','genie','damien','oldman','dwarf']){if(!ok&&!['sandwich','bob','damien'].includes(k))continue;G.ev=null;G.bag=[k];G.evT=0;G.orbs=[];st(2);const v=G.ev;if(!v){out.push([k,'no spawn']);continue;}const d0=Math.hypot(v.x-G.x,v.z-G.z);G.x=v.x+1;G.z=v.z;G.near=null;G.obj=G.obj.filter(o=>Math.hypot(o.x-G.x,o.z-G.z)>4);st(1);const b=[G.hp|0,G.gold,G.lvl,Object.values(G.items).length];__g.hit.add('KeyE');st(1);let m=__g.mode;
  if(k==='sandwich'){const t=document.querySelector('#level p').textContent.toLowerCase();const B=[...document.querySelector('#choices').children];const w=B.find(b=>t.includes(b.textContent.slice(1).toLowerCase()));(ok?w:B.find(b=>b!==w)).click();}
  if(k==='bob'){if(ok)for(let i=0;i<5;i++){const f=G.orbs.find(o=>o.k==='bobfish');if(f){G.x=f.x;G.z=f.z;}st(20);}else st(30*23);}
  if(k==='damien')for(let i=0;i<8&&v.st==='drill';i++){const K={melee:'Digit1',missiles:'Digit2',magic:'Digit3'};const p=ok?v.want:Object.keys(K).find(q=>q!==v.want);__g.hit.add(K[p]);st(4);}
  const s=v.st,say=v.say;st(60);out.push([k,ok,'dist',d0|0,m,s,say,'before',b.join(),'after',[G.hp|0,G.gold,G.lvl,Object.values(G.items).length].join(),'buff',(G.buff>0)?G.buffP:0]);st(60);}
 // chinchompa
 G.ev=null;G.evT=999;G.E=[];G.buff=0;G.ups={};const c=__g.spawn('chin',G.x+1.5,G.z);const near=__g.spawn('cow',G.x+2.6,G.z),far=__g.spawn('cow',G.x+9,G.z);near.fr=far.fr=9;near.hp=near.max=far.hp=500;G.hp=99;c.hp=0.001;G.atkT=99;const T0=G.time;let hurtAt=null;
 G.P=[];c.hp=1;const kill=()=>{G.atkT=0;};kill();for(let i=0;i<200&&hurtAt===null;i++){G.spawnT=9;G.champT=99;if(c.dead)G.atkT=99;const h=near.hp;const hp=G.hp;__g.step(1/30);if(c.dead&&!c.t0)c.t0=G.time;if(c.t0&&G.hp<hp-5)hurtAt=[(G.time-c.t0).toFixed(2),'player',(hp-G.hp).toFixed(0),'near cow',(h-near.hp).toFixed(0),'far cow',500-far.hp];}out.push(['chin',hurtAt]);R.render=rr;return out;}""")
print(*r,sep='\n')
g.start('lumbridge','dharok');g.g.wait_for_timeout(300)
def show(js):g.ev("()=>{const G=__g.G,W=__g.W;const st=n=>{for(let i=0;i<n;i++){G.hp=99;G.champT=99;G.spawnT=9;__g.step(1/30)}};document.querySelector('#hint').classList.remove('on');document.querySelector('#banner').classList.remove('on');"+js+"}");g.g.wait_for_timeout(250);snap()
def meet(k):return f"G.ev=null;G.bag=['{k}'];G.evT=0;st(2);const v=G.ev;const p=W.near(v.x+2,v.z+1.5);G.x=p.x;G.z=p.z;G.y=W.height(p.x,p.z);G.yaw=Math.atan2(G.x-v.x,G.z-v.z);G.pitch=.15;st(12);"
show("G.E=[];G.ev=null;G.bag=['genie'];G.evT=0;st(8);")
show(meet('sandwich'));show(meet('sandwich')+"__g.hit.add('KeyE');__g.step(1/30);")
g.ev("()=>document.querySelector('#choices').children[0].click()")
show(meet('bob')+"__g.hit.add('KeyE');st(15);");show(meet('damien')+"__g.hit.add('KeyE');st(10);");show(meet('oldman'));show(meet('dwarf'))
show("G.ev=null;G.evT=99;G.E=[];G.obj=[];for(let i=0;i<3;i++){const p=W.near(G.x-Math.sin(G.yaw)*(4+i*.5)+(i-1)*1.4*Math.cos(G.yaw),G.z-Math.cos(G.yaw)*(4+i*.5)-(i-1)*1.4*Math.sin(G.yaw));const c=__g.spawn('chin',p.x,p.z);c.sp=0;if(i<2)c.hp=.5;}G.spec=100;G.atkT=99;const h=G.E.slice(0,2);G.pitch=.45;st(3);G.atkT=0;for(let i=0;i<60&&!h[0].dead;i++){st(1);}G.atkT=9;st(38);")
show("G.atkT=9;for(let i=0;i<60&&!G.fx.some(f=>f.m==='fxFireH');i++)st(1);st(5);")
g.start('fightcave','dharok');g.g.wait_for_timeout(300);show("st(5)")
o.save('work/ev.png');print(g.er[:4])
