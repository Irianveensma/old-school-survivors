# stand still, or dodge circles and pray right most of the time, with top gear. No help with health
import sys,os;sys.path.insert(0,os.path.expanduser('~/w'))
from gt import G
b,diff=sys.argv[1],int(sys.argv[2])
g=G(300,200);g.ev("d=>{localStorage.setItem('osrs-game-look','{}');localStorage.setItem('osrs-game-help','1');__g.set.diff=d}",diff)
for how in ['still','still','plays','plays']:
    g.ev("b=>__g.testFinal(0,false,b)",b);g.g.wait_for_function("()=>__g.mode==='play'",timeout=20000)
    print(b,diff,how,g.ev("""how=>{const g=__g,G=g.G,W=g.W,R=g.R.render;g.R.render=()=>{};let lo=1;const pr=['melee','missiles','magic'];for(let i=0;i<5400&&g.mode!=='soup'&&!G.over&&!G.won;i++){if(g.mode!=='play')g.back();G.lootQ=G.pend=0;
      if(how==='plays'){let vx=0,vz=0;for(const q of G.slams){const dx=G.x-q.x,dz=G.z-q.z,l=Math.hypot(dx,dz)||.1;if(q.t>.35&&l<q.r+.7){vx+=dx/l;vz+=dz/l;}}const l=Math.hypot(vx,vz);if(l>.05){const s=G.s.speed/30*.9,x=G.x+vx/l*s,z=G.z+vz/l*s;if(!W.solid(W.at(x,z))){G.x=x;G.z=z;}}
       for(const q of G.flicks)if(!q.done&&q.w-q.t<.5&&!q.tr){q.tr=1;const ok=Math.random()<.75;G.pray=ok?q.style:null;G.prayAt=G.time;G.prayFor=3;}}
      g.step(1/30);lo=Math.min(lo,G.hp/G.s.maxhp);}g.R.render=R;return [G.over?'DIED':G.won?'won':'?',(G.time|0)+'s','lowest',+lo.toFixed(2),'taken',G.stat.taken|0,'of',G.s.maxhp]}""",how),g.er[:2],flush=True)
g.b.close()
