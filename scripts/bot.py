import sys;sys.path.insert(0,'scripts')
from gt import G
import time,json
BOT="""([sec,skill])=>{const R=__g.R,r=R.render;R.render=()=>{};const g=()=>__g.G,dt=1/30;let ms=0,mx=0,n=0,maxE=0;const B=window.__b??={log:[],dec:new Map()};
for(let i=0;i<sec*30;i++){const G=g();if(__g.mode==='soup')break;if(__g.mode==='level'){const c=[...document.querySelector('#choices').children];c[Math.random()*c.length|0].click();continue;}
 const W=__g.W;let ax=0,az=0;for(const e of G.E){if(e.dead)continue;const dx=G.x-e.x,dz=G.z-e.z,d=Math.hypot(dx,dz);const w=G.c.type==='melee'?(e.boss?3.2:1.6):6;if(d<w+2&&d>.01){ax+=dx/d*(w+2-d);az+=dz/d*(w+2-d);}}
 for(const s of G.slams){const dx=G.x-s.x,dz=G.z-s.z,d=Math.hypot(dx,dz)||.1;if(d<s.r+1){ax+=dx/d*9;az+=dz/d*9;}}
 let t=null,bd=1e9;const boss=G.obj.find(o=>o.k==='boss'&&!o.used);if(G.minis>=3&&!G.bossUp&&boss&&G.t>270){G.x=boss.x;G.z=boss.z+.5;__g.hit.add('KeyE');}
 else{for(const o of G.orbs){const d=Math.hypot(o.x-G.x,o.z-G.z);if(d<bd){bd=d;t=o;}}for(const o of G.obj)if((o.k==='chest'&&G.gold>=Math.round(16*1.35**(G.opened||0)*(1+G.t/900))&&!o.open)||(o.k==='altar'&&G.pp<12&&!(o.cd>0))){const d=Math.hypot(o.x-G.x,o.z-G.z)*.6;if(d<bd+8){bd=d;t=o;}}if(!t&&G.E[0])t=G.E[0];if(t){const D={x:0,z:0};const l=Math.hypot(t.x-G.x,t.z-G.z)||1;ax+=(t.x-G.x)/l*2;az+=(t.z-G.z)/l*2;}if(G.near&&G.near.k!=='portal')__g.hit.add('KeyE');}
 if(B.px!==undefined&&Math.hypot(G.x-B.px,G.z-B.pz)<.03){B.st=(B.st||0)+1;}else B.st=0;{const f=Math.floor(G.x/__g.W.h.OFF);if(f>0)(B.fl??={})[f]=(B.fl[f]||0)+1;}B.px=G.x;B.pz=G.z;if(B.st>10){B.wa=Math.random()*6.28;B.wt=25;B.st=0;}if(B.wt>0){B.wt--;ax=Math.sin(B.wa)*5;az=Math.cos(B.wa)*5;}
 const a=Math.atan2(ax,az);G.yaw=a+Math.PI;const K=__g.down;K.clear();if(Math.hypot(ax,az)>.5)K.add('KeyW');if(G.hp<G.s.maxhp*.5&&i%20===0)__g.hit.add('ShiftLeft');if(G.spec>=100&&G.E.filter(e=>!e.dead&&Math.hypot(e.x-G.x,e.z-G.z)<5).length>3)__g.hit.add('KeyQ');
 let want=null;for(const f of G.flicks){if(!B.dec.has(f))B.dec.set(f,[Math.random()<skill,.1+Math.random()*.3]);const [ok,l]=B.dec.get(f);if(ok&&f.w-f.t<l)want=f.style;}if(want!==G.pray)__g.setPray(want);
 const q=performance.now();__g.step(dt);const m=performance.now()-q;ms+=m;if(n>30)mx=Math.max(mx,m);if(m>25&&n>30)B.sp=(B.sp||0)+1;n++;maxE=Math.max(maxE,G.E.length);if(Math.floor(G.t/60)!==B.min){B.min=Math.floor(G.t/60);B.log.push([B.min,'hp',Math.round(G.hp)+'/'+G.s.maxhp,'lv',G.lvl,'k',G.kills,'E',G.E.length,'mini',G.minis,'boss',G.bosses,'gold',G.gold,'ch',G.obj.filter(o=>o.k==='chest').length,'op',G.opened||0,'items',Object.values(G.items).reduce((a,b)=>a+b,0)].join(' '));}}
 R.render=r;const G=g();return {mode:__g.mode,t:Math.round(G.t),hp:Math.round(G.hp),won:!!G.won,killer:G.killerN,minis:G.minis,bosses:G.bosses,kills:G.kills,lvl:G.lvl,ms:(ms/n).toFixed(2),mx:mx.toFixed(1),maxE,floors:__b.fl,sp:__b.sp,stat:G.stat,log:B.log,ups:G.ups}}"""
if __name__=='__main__':
    for a in sys.argv[2:]:
        st,ch,sk=a.split(',');g=G();g.start(st,ch);r=g.ev(BOT,[float(sys.argv[1]),float(sk)]);print(st,ch,{k:v for k,v in r.items() if k not in('log',)});print('   ','\n    '.join(r['log']));print('   ERR',g.er[:3]) if g.er else None;g.g.evaluate("__g.R.render.length");g.shot(f'work/b-{st}-{ch}.png');g.b.close()
