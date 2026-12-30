# the four island bosses: stand still, or play (step out of danger, jump, use the cover, pray right 75% of the time)
import sys,os;sys.path.insert(0,os.path.expanduser('~/w'))
from gt import G
b=sys.argv[1];diffs=[int(q) for q in sys.argv[2]];hows=sys.argv[3].split(',')
g=G(300,200)
JS="""how=>{const g=__g,G=g.G,W=g.W,R=g.R.render;g.R.render=()=>{};for(let i=0;i<60&&!G.campUp;i++)g.step(1/30);const e=G.E.find(e=>e.d.isle);if(!e)return 'no boss';let lo=1,t0=G.time,n=0,ph=[],last=-1;const hx=e.x,hz=e.z,A=(a,b)=>{let d=(a-b)%(6.28318);return d>3.14159?d-6.28318:d<-3.14159?d+6.28318:d;};
const danger=(x,z)=>{let s=0;const D=(a,b)=>Math.hypot(x-a,z-b);for(const q of G.slams)if(D(q.x,q.z)<q.r+.6)s+=10*(q.t>.2?1:.1)+(q.r-D(q.x,q.z));for(const o of e.po||[])if(D(o.x,o.z)<1.9)s+=8;for(const o of e.sk||[]){const d=D(o.x,o.z);if(d<3)s+=(3-d)*3;}
 if(e.bm){const b=e.bm;for(let i=0;i<b.n;i++)for(const la of [0,.25,.5]){const a=b.a+b.w*la+i*6.28318/b.n,dx=x-e.x,dz=z-e.z,al=dx*Math.sin(a)+dz*Math.cos(a);if(al>0&&al<14&&Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<1)s+=9;}}
 for(const o of e.rg||[]){const gx=o.x+Math.sin(o.a)*(o.r+(D(o.x,o.z)<o.r?1:2)),gz=o.z+Math.cos(o.a)*(o.r+(D(o.x,o.z)<o.r?1:2));if(D(o.x,o.z)<o.r+.8)s+=2+D(gx,gz);const d=D(o.x,o.z);if(Math.abs(d-o.r)<.7&&Math.abs(A(Math.atan2(x-o.x,z-o.z),o.a))>1.1/Math.max(1.6,o.r))s+=12;}
 if(e.cv)s+=Math.max(0,D(e.cv.x,e.cv.z)-1.2)*4;const d=D(e.x,e.z);s+=Math.abs(d-6)*.15;s+=Math.max(0,D(hx,hz)-12)*2;return s;};
for(let i=0;i<6600&&g.mode!=='soup'&&!G.over&&!G.won;i++){if(g.mode!=='play')g.back();G.lootQ=G.pend=0;if((e.ph||0)!==last){last=e.ph||0;ph.push((G.time-t0)|0);}
 if(how==='plays'){const s=G.s.speed/30*.9;let best=danger(G.x,G.z)-.1,bx=G.x,bz=G.z;for(let k=0;k<16;k++){const a=k*.3927;let ok=true;for(const m of [.6,1.4])if(W.solid(W.at(G.x+Math.sin(a)*m,G.z+Math.cos(a)*m)))ok=false;if(!ok)continue;const v=Math.min(danger(G.x+Math.sin(a)*.5,G.z+Math.cos(a)*.5),danger(G.x+Math.sin(a)*1.6,G.z+Math.cos(a)*1.6)+.4,danger(G.x+Math.sin(a)*3.2,G.z+Math.cos(a)*3.2)+1);if(v<best){best=v;bx=G.x+Math.sin(a)*s;bz=G.z+Math.cos(a)*s;}}G.x=bx;G.z=bz;
  for(const o of e.wv||[]){const d=Math.hypot(G.x-o.x,G.z-o.z)-o.r;if(d>0&&d<1.5&&G.y-W.height(G.x,G.z)<.05){G.vy=6.2;G.air=true;}}
  for(const q of G.flicks)if(!q.done&&q.w-q.t<.5&&!q.tr){q.tr=1;const ok=Math.random()<.75;G.pray=ok?q.style:null;G.prayAt=G.time;G.prayFor=3;}}
 g.step(1/30);lo=Math.min(lo,G.hp/G.s.maxhp);if(G.over)n=e.hp/e.max;}
g.R.render=R;return [G.over?'DIED':G.won?'won':'?',(G.time-t0|0)+'s','lowest',+lo.toFixed(2),'taken',+(G.stat.taken/G.s.maxhp).toFixed(1),'phases',ph.join('/'),'boss left',+n.toFixed(2)].join(' ')}"""
for d in diffs:
    g.ev("d=>{localStorage.setItem('osrs-game-look','{}');localStorage.setItem('osrs-game-help','1');__g.set.diff=d}",d)
    for how in hows:
        g.ev("b=>__g.testIsle(b)",b);g.g.wait_for_function("()=>__g.mode==='play'",timeout=30000)
        print(b,['Easy','Medium','Master'][d],how,g.ev(JS,how),g.er[:2],flush=True)
g.b.close()
