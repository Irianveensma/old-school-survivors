import sys;sys.path.insert(0,'scripts')
from gt import G
from PIL import Image
g=G();F=[]
for st in('lumbridge','falador','wilderness'):
    g.start(st,'dharok');g.g.wait_for_timeout(250)
    print(st,g.ev("""()=>{const G=__g.G,W=__g.W,R=__g.R,r=R.render;R.render=()=>{};const off=W.h.OFF,fl=x=>Math.floor(x/off);const s0={x:G.x,z:G.z};W.flow(G.x,G.z);
     const reach=W.st.filter(s=>W.dist[s.b]<1e8).length;let walked=0,ok=0,bad=[];
     for(const s of W.st){const a=[...(W.rev.get(s.b)||[])].filter(a=>W.lnk.get(a*10+(s.d>0?1:0))===s)[0];if(a===undefined){bad.push(['no step-on tile',s.r.join()]);continue;}walked++;G.E=[];G.spawnT=1e9;G.champT=1e9;G.climb=null;G.stCd=0;G.stT=0;G.hp=99;G.lastD=s.d;G.x=(a/W.D|0)+.5;G.z=-(a%W.D)-.5;G.y=W.height(G.x,G.z);G.flowT=0;const want=fl(s.to[0]);let done=false;for(let i=0;i<60;i++){G.spawnT=1e9;const mx=(s.r[0]+s.r[2])/2-G.x,mz=-(s.r[1]+s.r[3])/2-G.z;G.yaw=Math.atan2(mx,mz)+Math.PI;__g.down.clear();if(!G.climb&&!done)__g.down.add('KeyW');G.lastD=s.d;__g.step(1/30);if(fl(G.x)===want&&!G.climb){done=true;break;}}if(done&&!W.solid(W.at(G.x,G.z))&&Math.abs(G.y-W.height(G.x,G.z))<.05)ok++;else bad.push([s.d,s.r.join(),done,fl(G.x),want]);}
     // can enemies on the ground reach a player on the highest floor he can get to?
     G.x=s0.x;G.z=s0.z;W.flow(s0.x,s0.z);const top=W.st.filter(s=>s.d>0&&W.dist[s.b]<1e8).sort((a,b)=>fl(b.to[0])-fl(a.to[0]))[0];let chase=null;if(top){G.climb=null;G.x=top.to[0];G.z=-top.to[1];G.y=W.height(G.x,G.z);W.flow(G.x,G.z);G.E=[];G.hp=1e6;G.s.maxhp=1e6;const D=W.dist[W.at(s0.x,s0.z)];const es=[];for(let i=0;i<6;i++){const e=__g.spawn(G.stage==='wilderness'?'skeleton':'goblin1'in{}?'':G.S.mobs[0][1],s0.x+i*.3,s0.z);e.hp=1e9;es.push(e);}G.atkT=1e9;let t=0;for(;t<30*90;t++){G.spawnT=1e9;G.pend=0;G.atkT=1e9;G.champT=1e9;G.sum=3;__g.down.clear();G.hp=1e6;const w=G.t;G.x=top.to[0];G.z=-top.to[1];__g.step(1/30);if(es.filter(e=>fl(e.x)===fl(G.x)).length>=4)break;}chase=['floor '+fl(G.x),'route '+D,'arrived '+es.filter(e=>fl(e.x)===fl(G.x)).length+'/6',(t/30).toFixed(0)+'s'];}
     R.render=r;const up=G.obj.filter(o=>o.k==='chest'&&o.x>off).length;return {links:W.st.length,reach,walked,ok,bad:bad.slice(0,6),chase,chestsUp:up}}"""),g.er[:2])
def go(st,wx,wy,f,yaw,pitch,n,cd=5):
    g.ev("([wx,wy,f,yaw,p,cd])=>{const G=__g.G,W=__g.W;G.climb=null;G.E=[];G.x=wx-W.x0+f*W.h.OFF;G.z=-(wy-W.y0);G.y=W.height(G.x,G.z);G.flowT=0;G.spawnT=99;__g.down.clear();G.yaw=yaw;G.pitch=p;for(let i=0;i<20;i++){G.spawnT=99;__g.step(1/30);}document.querySelector('#banner').classList.remove('on');G.yaw=yaw;G.pitch=p}",[wx,wy,f,yaw,pitch,cd]);g.g.wait_for_timeout(300);g.shot(f'work/f-{n}.png');F.append(f'work/f-{n}.png')
g.start('falador','dharok');g.g.wait_for_timeout(250);g.ev("()=>{__g.G.items={weapon:2,head:2,body:2,legs:2,cape:2};}")
go('falador',2971,3346,0,.8,.35,0);go('falador',2970.5,3343.5,1,.6,.5,1);go('falador',2983.5,3341.5,2,2.4,.45,2);go('falador',2960.5,3336.5,3,2.2,.35,3)
o=Image.new('RGB',(1920,1080))
for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((960,540),Image.LANCZOS),(i%2*960,i//2*540))
o.save('work/f.png');print(g.er[:3])
