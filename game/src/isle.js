// The four bosses of the islands, from easy to insane. Each one trains you for something the Wise Old Man does:
// the Dagannoth Mother (earth) reading casts and jumping, the Kalphite Queen (fire) beams, Vet'ion (death) fakes and safe spots
// that turn, TzKal-Zuk (blood) closing rings and moving cover. Every attack shows itself on the floor first.
import {models,set,rnd,pick,sfx,clamp,angd} from "./core.js";import {shape} from "./abil.js";import {signer} from "./nexfight.js";import {CAST} from "./final.js";import {BEAST} from "./beasts.js";
const TAU=Math.PI*2,F=(style,p,h)=>({style,clip:style==="melee"?"slam":"cast",p,h});
export const ELEM={earth:{n:"Earth",hit:"cannon",v:1.25,tele:[.55,.80,.25]},fire:{n:"Fire",hit:"fireHit",v:1,tele:[1,.55,.10]},death:{n:"Death",hit:"iceHit",v:.6,tele:[.62,.30,1]},blood:{n:"Blood",hit:"bDie",v:1.5,tele:[1,.10,.16]}};
// el: spells. least: seconds a phase lasts at the very least. do: tricks. gap: rest between them
export const ISLEB={
 mother:{el:"earth",isle:0,least:17,say:{start:"RRRAAAGH!",kill:"Grrrh."},hint:["The ground comes at you","Jump over the ring of earth when it reaches you.","agility"],
  after:["Between her teeth","A torn scrap of blue robe. Somebody fed her."],
  ph:[{n:"Dagannoth Mother",sub:"Read her casts, and jump over the waves",every:5.4,do:["wave","rocks"],gap:2.8},{n:"The nest wakes",sub:"Two waves, and no rest",every:4.9,do:["wave","rocks","cone"],gap:2.2}]},
 queen:{el:"fire",isle:3,least:18,say:{start:"Kkkrrrrk!",kill:"Krrrk."},hint:["A line of fire turns around her","Run along with it, or get out of its reach.","firewave"],
  after:["Scratched in the sand","PRACTICE, it says. The letters were made with a staff."],
  ph:[{n:"Kalphite Queen",sub:"Stay ahead of the fire that turns",every:5.1,do:["beam","embers","burrow"],gap:2.4},{n:"She spreads her wings",sub:"Two lines of fire now",every:4.6,do:["beam","embers","burrow","cone"],gap:1.8}]},
 vetion:{el:"death",isle:1,least:16,say:{start:"Who woke me? An old man with spectacles. Now you.",kill:"One more name for the wall.",fake:"Did you count my bones?",mid:"Up, my hounds."},hint:["The safe spots turn","First the circles go off. Then everything between them.","skull"],
  after:["On the inside of his helm","Paid in full. D., Draynor Village."],
  ph:[{n:"Vet'ion",sub:"What is safe now is not safe next",every:4.8,do:["graves","skulls","cone"],gap:2},{n:"Hellhounds",sub:"He takes little damage while they live",every:4.7,do:["hounds","graves","skulls"],gap:1.8},{n:"Vet'ion Reborn",sub:"He was never dead",every:4.2,do:["graves","skulls","wave","cone"],gap:1.3}]},
 zuk:{el:"blood",isle:2,least:18,say:{start:"He promised me a warm-up. You are it.",kill:"Tell the old man I am bored.",mid:"More.",last:"NO MORE COVER."},hint:["Get behind the shield","Stand in the blue circle when he fires, and move along with it.","defence"],
  after:["His last words","The old man pays us all. He waits under Harrowford."],
  ph:[{n:"TzKal-Zuk",sub:"Stay in the moving circle when he fires",every:4.6,do:["cover","ring","embers"],gap:1.8},{n:"Boiling over",sub:"Get away from him before he drinks",every:4.3,do:["cover","ring","siphon","wave"],gap:1.4},{n:"The lid comes off",sub:"Everything you learned",every:4,do:["ring","beam","cover","graves","siphon"],gap:1.1}]}};
export function shapesI(){if(models.e_none)return;const R=[.42,.31,.19],G=[.30,.42,.16],P=[.42,.18,.62],B=[.62,.05,.08];
 models.e_none=shape(s=>s.box(0,-9,0,.01,.01,.01,[0,0,0]));
 // what comes out of the floor, one for each kind of spell, 1 high
 models.e_earth=shape(s=>{for(const [x,z,h,a,b] of [[0,0,1,.1,.1],[.4,.15,.62,.3,-.4],[-.38,.2,.7,.2,.45],[.1,-.42,.58,-.45,0],[-.2,-.3,.45,-.3,.3]])s.cone(x,h*.4,z,.06,.24,h,R,a,b,5);s.box(.2,.12,.42,.3,.24,.26,[.52,.40,.26],.3,.5).box(-.45,.08,-.1,.26,.18,.24,G,.1,.9);});
 models.e_fire=shape(s=>{for(const [x,z,h,c] of [[0,0,1.1,[1,.42,.05]],[.32,.12,.75,[1,.30,.04]],[-.3,.18,.8,[1,.34,.04]],[.05,-.34,.7,[.92,.22,.04]]])s.cone(x,h*.5,z,0,.24,h,c,0,0,5);s.cone(0,.34,.02,0,.17,.68,[1,.86,.30],0,0,5);});
 const skull=(s,x,y,z,k,c)=>{s.ball(x,y,z,.26*k,.27*k,.28*k,c).box(x,y-.24*k,z+.08*k,.28*k,.14*k,.26*k,c);for(const e of [-1,1])s.box(x+e*.10*k,y-.01*k,z+.25*k,.11*k,.11*k,.08*k,[.10,.03,.16]);s.box(x,y-.12*k,z+.27*k,.05*k,.06*k,.05*k,[.10,.03,.16]);};
 models.e_death=shape(s=>{skull(s,0,.95,0,1.1,[.80,.70,.92]);for(let i=0;i<5;i++){const a=i*1.257;s.cone(Math.sin(a)*.34,.3,Math.cos(a)*.34,0,.14,.7,i&1?P:[.28,.10,.44],Math.cos(a)*-.2,Math.sin(a)*.2,5);}});
 models.e_blood=shape(s=>{for(let i=0;i<6;i++){const a=i*1.047,h=.55+(i%3)*.2;s.cone(Math.sin(a)*.32,h*.5,Math.cos(a)*.32,.02,.13,h,i&1?B:[.44,.03,.06],Math.cos(a)*.35,Math.sin(a)*-.35,5).ball(Math.sin(a)*.5,h+.1,Math.cos(a)*.5,.09,.11,.09,[.82,.10,.12]);}s.ball(0,.10,0,.42,.14,.42,[.40,.02,.05]);});
 // what they throw: a lump for magic, a spike for missiles
 models.e_pearth=shape(s=>s.ball(0,.45,0,.30,.27,.32,R).box(.12,.6,.1,.24,.2,.2,[.52,.40,.26],.4,.5).box(-.14,.36,-.1,.2,.2,.24,G,.2,.2));
 models.e_pfire=shape(s=>s.ball(0,.45,.1,.24,.24,.26,[1,.80,.25]).cone(0,.45,-.28,0,.24,.7,[1,.36,.05],-1.571,0,6));
 models.e_pdeath=shape(s=>{skull(s,0,.5,0,1,[.80,.70,.92]);s.cone(0,.5,-.45,0,.24,.7,P,-1.571,0,5);});
 models.e_pblood=shape(s=>s.ball(0,.45,.06,.23,.23,.27,[.78,.06,.10]).cone(0,.45,-.3,0,.2,.6,B,-1.571,0,6));
 for(const [k,c] of [["earth",[.80,.76,.58]],["fire",[.32,.22,.10]],["death",[.86,.82,.70]],["blood",[.22,.12,.12]]])models["e_s"+k]=shape(s=>s.cone(0,.45,.2,0,.075,1.1,c,1.571,0,4).cone(.13,.45,-.2,0,.05,.6,c,1.571,0,4).cone(-.13,.45,-.2,0,.05,.6,c,1.571,0,4));}
export function isleFight(A){const g=()=>A.G;let SG=null;const W=()=>A.W,C=e=>ISLEB[e.k],P=e=>C(e).ph[e.ph||0],nP=e=>C(e).ph.length,EL=e=>C(e).el;
 const slow=()=>set.diff===0?1.15:set.diff===2?.92:1;
 const open=(x,z)=>{const i=W().at(x,z);return i>=0&&(!W().solid(i)||W().part?.has(i));};
 const bit=(e,x,z,s=1,l=.8)=>e.bits.push({x,z,t:0,s,l,y:rnd(TAU)});
 const mark=(e,x,z,r,w,k=1,o={})=>{if(!open(x,z))return null;const q={x,z,r,t:0,w,m:"e_none",dmg:e.d.dmg*k,e,...o};const end=q.end;q.end=()=>{bit(e,q.x,q.z,q.r*.85);if(q.big)for(let i=0;i<9;i++)bit(e,q.x+Math.sin(i*.7)*q.r*.72,q.z+Math.cos(i*.7)*q.r*.72,1.3);sfx(ELEM[EL(e)].hit,.45,ELEM[EL(e)].v*rnd(.92,1.08));end?.();};g().slams.push(q);return q;};
 const face=(e,a,dt,k=6)=>{e.yaw+=angd(a,e.yaw)*Math.min(1,dt*k);},play=(e,c,rate,dt)=>{A.clip(e,c);e.ct+=dt*rate;};
 const ready=e=>!e.act&&!e.queue&&!(e.shield>0)&&!g().flicks.some(q=>q.e===e);
 const talk=(e,k,d=3.4)=>{const s=C(e).say[k];if(s)A.say(e,s,d);};
 const cast=(e,d,c="cast")=>{e.go={k:"cast",t:0,d,c};e.ct=0;};
 // each trick gives the seconds it takes, or 0 when it does not fit here
 const DO={
  // a ring that runs over the ground. In the air you are safe
  wave(e){const n=(e.ph||0)>0?2:1;for(let i=0;i<n;i++)e.q.push({t:.95+i*1.15,f:()=>{e.wv.push({x:e.x,z:e.z,r:1.2,v:6.4/slow(),max:17});g().shake=Math.min(1,g().shake+.35);sfx("cannon",.6,.8);}});cast(e,1.1+(n-1)*1.15,"slam");return 1.8+n*1.1;},
  rocks(e){const n=3+(e.ph||0);for(let i=0;i<n;i++)e.q.push({t:i*.55,f:()=>{const G=g();mark(e,G.x+(G.vlx||0)*.4,G.z+(G.vlz||0)*.4,1.9,1.15*slow());}});cast(e,1);return n*.55+.7;},
  cone(e,ry){for(const s of [-.5,0,.5])for(let i=0;i<5;i++)mark(e,e.x+Math.sin(ry+s)*(2.4+i*2.3),e.z+Math.cos(ry+s)*(2.4+i*2.3),1.45,(1+i*.12)*slow());cast(e,1,"slam");return 1.5;},
  // circles that keep burning for a while
  embers(e){for(let i=0;i<4;i++)e.q.push({t:i*.5,f:()=>{const G=g(),a=rnd(TAU),d=i&1?rnd(1.5,3.5):0;mark(e,G.x+Math.sin(a)*d+(G.vlx||0)*.3,G.z+Math.cos(a)*d+(G.vlz||0)*.3,1.7,1.1*slow(),1,{end(){if(!e.dead)e.po.push({x:this.x,z:this.z,t:0,h:.5});}});}});cast(e,1.1);return 2.6;},
  // a line of fire that turns around the boss
  beam(e,ry){const n=EL(e)==="fire"?(e.ph||0)+1:2,dir=Math.random()<.5?1:-1;e.bm={a:ry+dir*-.9,w:dir*(.72+.06*set.diff),t:0,n,on:1.15*slow(),d:4.6};talk(e,"mid",1.5);cast(e,4.7);return 5;},
  // under the ground, and up again where you stand
  burrow(e){e.go={k:"dig",t:0};A.shake(.3);sfx("cannon",.5,.6);return 3;},
  graves(e){const G=g(),L=[],o=rnd(TAU);for(let i=0;i<6;i++){const a=o+i*TAU/6;L.push([G.x+Math.sin(a)*3.7,G.z+Math.cos(a)*3.7]);}const M=[[G.x,G.z],...L.map((q,i)=>{const a=o+(i+.5)*TAU/6;return[G.x+Math.sin(a)*3.5,G.z+Math.cos(a)*3.5];})];const f=Math.random()<.5,w=1.15*slow();for(const [x,z] of f?L:M)mark(e,x,z,1.62,w);e.q.push({t:w-.05,f:()=>{for(const [x,z] of f?M:L)mark(e,x,z,1.62,1*slow());}});A.hint(e);cast(e,1.3);return 2.7;},
  skulls(e){if(e.sk.length>4)return 0;const n=2+Math.min(2,e.ph||0);for(let i=0;i<n;i++)e.sk.push({x:e.x+Math.sin(i*TAU/n)*1.8,z:e.z+Math.cos(i*TAU/n)*1.8,t:0});cast(e,.9);return 1.6;},
  hounds(e){const G=g();if(G.E.some(q=>q.own===e&&!q.dead)||e.hd>0)return 0;for(let i=0;i<2;i++){const p=W().spot(e.x,e.z,2.5,6);if(!p)continue;const q=A.spawn("hellhound",p.x,p.z);if(!q)continue;q.own=e;q.sc*=1.2;q.hp=q.max=Math.max(q.hp,e.max/60);bit(e,p.x,p.z,1.4);}e.hd=16;talk(e,"mid",2.4);cast(e,1);return 1.3;},
  // the only cover from his blast, and it doesn't stand still
  cover(e){const G=g(),a=Math.atan2(G.x-e.x,G.z-e.z),x=G.x+Math.sin(a+1.571)*rnd(-2,2),z=G.z+Math.cos(a+1.571)*rnd(-2,2),s=Math.random()<.5?1:-1;if(!open(x,z))return 0;e.cv={x,z,vx:Math.sin(a+1.571)*s*1.9,vz:Math.cos(a+1.571)*s*1.9,r:2.1-.15*(e.ph||0),t:0,w:3.3*slow()};A.hint(e);cast(e,e.cv.w);return e.cv.w+.5;},
  // a wall of blood that closes. One opening, and it turns
  ring(e){const G=g();e.rg.push({x:G.x,z:G.z,r:7.5,v:1.75/slow(),a:rnd(TAU),w:rnd()<.5?.5:-.5,t:0});cast(e,1.2);return 4;},
  siphon(e){const w=2.3*slow(),q=mark(e,e.x,e.z,5.6,w,1.6,{big:1,end(){const G=g();if(Math.hypot(G.x-e.x,G.z-e.z)<5.8&&!e.dead){e.hp=Math.min(e.max*(nP(e)-(e.ph||0))/nP(e),e.hp+e.max*.03);A.fx("fxLevel",e.x,e.z,1);}}});if(!q)return 0;cast(e,w);return w+.4;}};
 const wipe=e=>{const G=g();G.slams=G.slams.filter(q=>q.e!==e);G.flicks=G.flicks.filter(q=>q.e!==e);Object.assign(e,{q:[],wv:[],po:[],sk:[],rg:[],bm:null,cv:null,go:null,act:null,queue:null,expo:0,fr:0});for(const q of G.E)if(q.own===e&&!q.dead){q.hp=0;A.kill(q);}};
 const enter=(e,i)=>{e.ph=i;e.every=P(e).every*(set.diff===2?.94:1);e.tt=2.2;e.fl=Math.max(e.fl,3.4);e.lt=null;e.bud=0;};
 const hurt=(e,k)=>{const G=g();if(e.hc>0||G.dash>0)return;e.hc=.55;A.hit(e.d.dmg*k,e);};
 const air=()=>{const G=g();return G.y-W().height(G.x,G.z)>.32;};
 return{ELEM,
  async load(){shapesI();for(const k in ISLEB)models[k]??=BEAST[k]();},
  begin(e){shapesI();Object.assign(e,{q:[],wv:[],po:[],sk:[],rg:[],bits:[],bm:null,cv:null,hc:0,hd:0,shield:2.6});enter(e,0);talk(e,"start",4);A.hint(e);sfx("bDie",.9,.6);},
  // no phase goes faster than `least`, and hounds keep him whole
  take(e,d){const n=nP(e),i=e.ph||0;if(e.go?.k==="dig"&&e.go.t>.5)return 0;d=Math.min(d*(g().E.some(q=>q.own===e&&!q.dead)?.3:1),e.bud||0);e.bud-=d;const lim=e.max*(n-1-i)/n;if(i===n-1||e.hp-d>lim)return d;d=Math.max(0,e.hp-lim);wipe(e);enter(e,i+1);
   if(e.k==="vetion"&&i===1){e.shield=4.6;e.go={k:"fake",t:0};A.banner("Vet'ion is dead","The island is quiet",2300);sfx("bDie",.9,1);return d;}
   e.shield=2.1;const p=P(e);A.banner(p.n,p.sub,2600);talk(e,i+1===n-1&&C(e).say.last?"last":"mid");A.fx("fxLevel",e.x,e.z,1.5);sfx("bDie",.8,.8);A.shake(.5);return d;},
  step(e,dt,dist,ry){const G=g(),w=W(),c=e.go,L=C(e).least;e.bud=Math.min((e.bud||0)+e.max/nP(e)/L*dt,e.max/nP(e)/L*2.2);e.hc-=dt;if(e.hd>0)e.hd-=dt;
   for(const q of e.q)if((q.t-=dt)<=0){q.done=true;if(!G.over&&!G.won)q.f();}e.q=e.q.filter(q=>!q.done);for(const b of e.bits)b.t+=dt;e.bits=e.bits.filter(b=>b.t<b.l);
   e.y+=(w.height(e.x,e.z)-e.y)*Math.min(1,dt*12);if(G.over||G.won)return false;
   const from=(o)=>Math.hypot(G.x-o.x,G.z-o.z);
   for(const o of e.wv){o.r+=o.v*dt;if(!o.hit&&Math.abs(from(o)-o.r)<.42&&!air()){o.hit=true;hurt(e,1);}}e.wv=e.wv.filter(o=>o.r<o.max);
   for(const o of e.po){o.t+=dt;if(o.t>o.h&&from(o)<1.45&&!air())hurt(e,.45);}e.po=e.po.filter(o=>o.t<6);
   for(const o of e.sk){o.t+=dt;const dx=G.x-o.x,dz=G.z-o.z,l=Math.hypot(dx,dz)||1,v=Math.min(4.1,1.4+o.t*.55);o.x+=dx/l*v*dt+Math.sin(o.t*2.1)*dt*.9;o.z+=dz/l*v*dt+Math.cos(o.t*1.7)*dt*.9;o.yaw=Math.atan2(dx,dz);if(l<.9&&o.t>.7){o.t=99;hurt(e,.75);bit(e,o.x,o.z,1);}}e.sk=e.sk.filter(o=>o.t<7.5);
   for(const o of e.rg){o.t+=dt;if(o.t>.9){o.r-=o.v*dt;o.a+=o.w*dt;}const d=from(o),a=Math.atan2(G.x-o.x,G.z-o.z);if(o.t>.9&&Math.abs(d-o.r)<.4&&Math.abs(angd(a,o.a))>1.35/Math.max(1.6,o.r)){hurt(e,1.05);}if(o.r<1.3&&!o.end){o.end=true;for(let i=0;i<5;i++)bit(e,o.x+Math.sin(i*1.3),o.z+Math.cos(i*1.3),1.2);if(d<1.7)hurt(e,1.2);sfx(ELEM[EL(e)].hit,.6);}}e.rg=e.rg.filter(o=>!o.end);
   const b=e.bm;if(b){b.t+=dt;if(b.t>b.on){if(!b.s){b.s=true;sfx("fireCast",.8,.8);}b.a+=b.w*dt;for(let i=0;i<b.n;i++){const a=b.a+i*TAU/b.n,dx=G.x-e.x,dz=G.z-e.z,al=dx*Math.sin(a)+dz*Math.cos(a),si=Math.abs(dx*Math.cos(a)-dz*Math.sin(a));if(al>.6&&al<13.5&&si<.62)hurt(e,.8);}}if(b.t>b.d)e.bm=null;}
   const v=e.cv;if(v){v.t+=dt;if(v.t>.7){const x=v.x+v.vx*dt,z=v.z+v.vz*dt;if(open(x,z)&&open(x+v.vx*.8,z+v.vz*.8)){v.x=x;v.z=z;}else{v.vx*=-1;v.vz*=-1;}}if(v.t>=v.w){e.cv=null;A.shake(.8);sfx("cannon",1,.7);for(let i=0;i<22;i++){const a=i*2.4,r=v.r+1+i*.5;bit(e,v.x+Math.sin(a)*r,v.z+Math.cos(a)*r,1.5,1);}if(from(v)>v.r+.25)hurt(e,1.6);}}
   if(c?.k==="fake"){c.t+=dt;e.shield=1;if(c.t<2.7)play(e,"die",.9,dt);else{if(!c.up){c.up=true;talk(e,"fake",3);A.banner(P(e).n,P(e).sub,2800);A.shake(.7);sfx("bDie",1,.55);for(let i=0;i<8;i++)bit(e,e.x+Math.sin(i*.785)*2,e.z+Math.cos(i*.785)*2,1.4,1.2);}play(e,"cast",.7,dt);if(c.t>4.4){e.go=null;e.shield=0;}}return true;}
   if(e.shield>0){e.shield-=dt;face(e,ry,dt);play(e,"cast",.5,dt);return true;}
   if(c?.k==="dig"){c.t+=dt;if(c.t<.7){play(e,"slam",.8,dt);return true;}if(c.t<2.3){const dx=G.x-e.x,dz=G.z-e.z,l=Math.hypot(dx,dz)||1,V=Math.min(l,5.2*dt);if(open(e.x+dx/l*V,e.z+dz/l*V)){e.x+=dx/l*V;e.z+=dz/l*V;}if((c.d=(c.d??0)-dt)<=0){c.d=.13;bit(e,e.x+rnd(-.4,.4),e.z+rnd(-.4,.4),.7,.5);}return true;}if(!c.m){c.m=true;mark(e,e.x,e.z,3.2,.95*slow(),1.35,{big:1});}if(c.t>2.3+.95*slow()){e.go=null;A.shake(.6);A.clip(e,"cast");e.ct=0;}return true;}
   if(c?.k==="cast"){c.t+=dt;face(e,ry,dt,e.bm?0:6);play(e,c.c,c.d>2?(e.ct<.75?.8:.04):.95,dt);if(c.t>c.d)e.go=null;return true;}
   e.tt-=dt;if(e.tt<=0&&ready(e)&&dist<17&&w.sight(e.x,e.z,G.x,G.z)){let D=P(e).do.filter(k=>k!==e.lt&&!(k==="hounds"&&e.hd>0));const k=P(e).do.includes("hounds")&&!(e.hd>0)?"hounds":pick(D),d=DO[k](e,ry);e.lt=k;e.tt=d?d+P(e).gap*rnd(.85,1.2)*(set.diff===0?1.25:set.diff===2?.9:1):.4;return !!e.go;}
   return false;},
  force(e,i,k){if((e.ph||0)!==i){wipe(e);enter(e,i);}e.shield=0;e.go=null;const G=g();return k?DO[k](e,Math.atan2(G.x-e.x,G.z-e.z)):0;},
  gloat(e){talk(e,"kill",4);},
  // on his own colour while a cast is coming, and lit by the element while he does a trick
  flash(e){const q=g().flicks.find(q=>q.e===e);return q?[...CAST[q.style].c,.3+.15*Math.sin(g().time*18)]:e.shield>0?[...ELEM[EL(e)].tele,.25]:e.go?.k==="cast"?[...ELEM[EL(e)].tele,.12]:null;},
  hidden:e=>e.go?.k==="dig"&&e.go.t>.7,
  draw(){const G=g(),e=G.E.find(e=>e.d.isle);if(!e||e.dead){SG?.show(null);if(!e)return;}const m=models["e_"+EL(e)],y=(x,z)=>W().height(x,z),put=(x,z,s,a=0,dy=0,k=m)=>k.draw({x,y:y(x,z)+dy,z,yaw:a,scale:s,clip:"play",t:0}),T_=G.time;
   for(const b of e.bits)put(b.x,b.z,b.s*Math.min(1,b.t*9),b.y,-Math.max(0,b.t-b.l+.25)*4*b.s);if(e.dead)return;(SG??=signer(A)).show(e);
   for(const q of G.slams)if(q.big&&q.e===e){const n=Math.round(q.r*5);for(let i=0;i<n;i++)A.warn(q.x+Math.sin(i*TAU/n)*q.r,q.z+Math.cos(i*TAU/n)*q.r,.26);}
   for(const o of e.wv){const n=Math.min(52,Math.round(o.r*4.2));for(let i=0;i<n;i++){const a=i*TAU/n,x=o.x+Math.sin(a)*o.r,z=o.z+Math.cos(a)*o.r;if(open(x,z))put(x,z,.52,a);}}
   for(const o of e.po){A.warn(o.x,o.z,1.45);for(let i=0;i<4;i++){const a=i*1.571+o.x;put(o.x+Math.sin(a)*.75,o.z+Math.cos(a)*.75,(.55+.12*Math.sin(T_*9+i*2))*Math.min(1,(6-o.t)*2),a+T_);}}
   for(const o of e.sk){models.e_pdeath.draw({x:o.x,y:y(o.x,o.z)+.55+.14*Math.sin(o.t*3),z:o.z,yaw:o.yaw??0,scale:1.15*Math.min(1,o.t*3),clip:"play",t:0});A.warn(o.x,o.z,.8);}
   for(const o of e.rg){const n=Math.round(o.r*5.5),up=clamp(o.t/.9,0,1);for(let i=0;i<n;i++){const a=i*TAU/n;if(Math.abs(angd(a,o.a))<1.35/Math.max(1.6,o.r))continue;const x=o.x+Math.sin(a)*o.r,z=o.z+Math.cos(a)*o.r;up<1&&i%2?A.warn(x,z,.35):put(x,z,.75*up,a+T_*2);}for(const s of [-1,0,1]){const a=o.a+s*.18;A.good(o.x+Math.sin(a)*o.r,o.z+Math.cos(a)*o.r,.35);}}
   const b=e.bm;if(b)for(let i=0;i<b.n;i++){const a=b.a+i*TAU/b.n;for(let r=1.4;r<13.5;r+=.85){const x=e.x+Math.sin(a)*r,z=e.z+Math.cos(a)*r;if(!open(x,z))continue;b.t<b.on?A.warn(x,z,.4):put(x,z,.62+.1*Math.sin(T_*20+r*3),a+r+T_*3);}}
   const v=e.cv;if(v){A.good(v.x,v.z,v.r);A.good(v.x,v.z,v.r*clamp(1-v.t/v.w,.05,1));const n=20,R=v.r+1.4+.2*Math.sin(T_*8);for(let i=0;i<n;i++)A.warn(v.x+Math.sin(i*TAU/n)*R,v.z+Math.cos(i*TAU/n)*R,.3);}},
  labels(proj,label){const e=g().E.find(e=>e.d.isle&&!e.dead),v=e?.cv;if(v){const q=proj(v.x,W().height(v.x,v.z)+1.3,v.z);if(!q.b)label("Cover",q.x|0,q.y|0,"#7fc0ff");}for(const o of e?.rg??[]){const x=o.x+Math.sin(o.a)*o.r,z=o.z+Math.cos(o.a)*o.r,q=proj(x,W().height(x,z)+1.1,z);if(!q.b)label("Way out",q.x|0,q.y|0,"#7fc0ff");}},
  hide(){SG?.show(null);}};}
