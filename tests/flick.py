import sys;sys.path.insert(0,'scripts')
from gt import G
from PIL import Image
g=G();g.start('falador','dharok');g.g.wait_for_timeout(300);g.ev("()=>{const R=__g.R;window.__r=R.render;R.render=()=>{}}")
print(g.ev("""()=>{const G=__g.G,o=[];G.sum=3;G.champT=.1;let n=0;for(let i=0;i<30*70&&n<5;i++){G.pend=0;G.hp=Math.max(G.hp,60);G.t=70+i/30;const f=G.flicks[0];if(f&&f.w-f.t<.15&&!G.pray)__g.setPray(f.style);const p=G.stat.perfect,e=f?.e,h=e?.hp,al=G.E.filter(x=>!x.dead).length;const near=G.E.filter(x=>!x.dead&&Math.hypot(x.x-G.x,x.z-G.z)<6.4).length,k=G.kills;__g.step(1/30);if(G.stat.perfect>p){n++;o.push({who:e.d.n,streak:G.streak,took:Math.round(h-e.hp)+' of '+Math.round(e.max),stunned:e.expo?.toFixed(1),near,killed:G.kills-k,buff:G.buffP.toFixed(2)});__g.setPray(null);if(n===3){for(let q=0;q<5;q++)__g.step(1/30);break;}}}return o}"""))
g.ev("()=>{__g.R.render=__r;const G=__g.G;const e=G.E.find(e=>e.boss);if(e)G.yaw=Math.atan2(G.x-e.x,G.z-e.z)-.2;G.pitch=.4;document.querySelector('#banner').classList.remove('on')}");g.g.wait_for_timeout(450);g.shot('work/flick.png');print(g.er[:3])
