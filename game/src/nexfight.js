// The fight with Nex: five phases, a short shield between them, and one last blast. Every attack shows itself on the floor or over her head first.
// smoke: she flies along a line, clouds follow you. shadow: it gets dark, traps open under your feet. blood: her beasts shield and heal her.
// ice: spikes around you with a way out, then the middle breaks. zaros: everything, faster
import {T,U,FOG,models,set,diff,cam,rnd,pick,sfx,clamp,lerp,angd} from "./core.js";import {shape} from "./abil.js";import {signs,CAST} from "./final.js";import {speak,fetchVoice} from "./music.js";
const TAU=Math.PI*2,F=(style,p,h)=>({style,clip:CAST[style].clip,p,h});
const LEAST=12;// a phase lasts at least this many seconds, whatever you wear
const PHASE=[
 {k:"smoke",n:"Smoke",sub:"Outrun the clouds",every:5.6,flicks:[F("magic","fxKreeM"),F("melee")],do:["dash","clouds"],gap:3.4,fog:[.30,.30,.27],near:14,far:52,light:.9},
 {k:"shadow",n:"Shadow",sub:"Keep moving, and watch your feet",every:5.2,flicks:[F("missiles","fxKreeR"),F("magic","fxKreeM")],do:["traps","blink"],gap:3,fog:[.07,.05,.13],near:7,far:27,light:.74},
 {k:"blood",n:"Blood",sub:"Kill her beasts, they keep her alive",every:5.2,flicks:[F("magic",undefined,"fxBlood"),F("melee")],do:["beasts","siphon"],gap:3,fog:[.26,.06,.06],near:20,far:60,light:.92},
 {k:"ice",n:"Ice",sub:"Find the way out before it breaks",every:5,flicks:[F("magic",undefined,"fxIce"),F("missiles","fxKreeR")],do:["prison","fan"],gap:2.8,fog:[.42,.54,.66],near:22,far:64,light:1},
 {k:"zaros",n:"Zaros",sub:"Everything at once",every:4.6,flicks:[F("magic","fxKril"),F("melee"),F("missiles","fxKreeR")],do:["dash","traps","prison","fan","siphon"],gap:2.2,fog:[.20,.13,.27],near:24,far:66,light:.95}];
const SAY={start:"Four generals dead. Thank you for opening my door.",smoke:"Breathe in.",shadow:"Now find me.",blood:"Yours will do.",ice:"Hold still.",zaros:"Enough games.",run:"Come closer.",beast:"Feed me.",last:"Then we go together.",kill:"Put this one with the others."};
export const LINES=Object.values(SAY);
// the sword, bow or flame over a boss: always on Master, and on the other levels when the icons are off
export const signer=A=>{const S=signs();return{show(e){const G=A.G,q=e&&!G.over&&!G.won&&!(diff().icon&&set.cues!==1)?G.flicks.find(q=>q.e===e&&!q.done):null;for(const k in S)S[k].visible=!!q&&k===q.style;if(!q)return;const o=S[q.style],k=clamp(q.t/q.w,0,1);o.position.set(e.x,e.y+e.top*e.sc+.95+.08*Math.sin(G.time*9),e.z);o.quaternion.copy(cam.quaternion);o.scale.setScalar((1.05+.5*k)*(1+.35*Math.max(0,1-q.t*7))*Math.max(1,cam.position.distanceTo(o.position)/11));}};};
export function nexFight(A){const g=()=>A.G;let SG=null;const col=new T.Color();
 const talk=(e,k,d=3)=>{A.say(e,SAY[k],d);speak("nex",SAY[k]);},ph=e=>e.ph||0,quick=e=>ph(e)===4?.88:1;
 const open=(x,z)=>{const i=A.W.at(x,z);return i>=0&&(!A.W.solid(i)||A.W.part.has(i));};
 const mark=(e,x,z,r,w,m,k=1,o={})=>{if(!open(x,z))return null;const q={x,z,r,t:0,w,m,dmg:e.d.dmg*k,e,...o};g().slams.push(q);return q;};
 const face=(e,a,dt,k=9)=>{e.yaw+=angd(a,e.yaw)*Math.min(1,dt*k);},play=(e,c,rate,dt)=>{A.clip(e,c);e.ct+=dt*rate;};
 const ready=e=>!e.act&&!e.queue&&!(e.shield>0)&&!g().flicks.some(q=>q.e===e);
 const blink=(e,x,z)=>{const p=A.W.near(x,z);if(!p)return;A.fx("fxIceP",e.x,e.z);e.x=p.x;e.z=p.z;e.y=A.W.height(p.x,p.z);A.fx("fxIceP",p.x,p.z);sfx("tele",.6,1.3);};
 // each trick returns the seconds it takes, or 0 when it does not fit here
 const DO={
  dash(e,ry){e.go={k:"dash",t:0,a:ry};sfx("swing",.8,.6);return 1;},
  clouds(e){if(e.cl.length>3)return 0;const n=2+(set.diff>0?1:0),o=rnd(TAU);for(let i=0;i<n;i++)e.cl.push({x:e.x+Math.sin(o+i*TAU/n)*1.6,z:e.z+Math.cos(o+i*TAU/n)*1.6,t:0,s:rnd(TAU)});sfx("bDie",.5,1.7);e.go={k:"cast",t:0,d:.9};return 1;},
  traps(e){const n=5+(ph(e)>3?1:0);for(let i=0;i<n;i++)e.q.push({t:i*.46,f:()=>{const G=g();mark(e,G.x+(G.vlx||0)*.35,G.z+(G.vlz||0)*.35,1.75,1.05*quick(e),"fxIceP");}});e.go={k:"cast",t:0,d:1};return n*.46+.6;},
  blink(e){const G=g(),a=G.yaw+rnd(-.6,.6);blink(e,G.x+Math.sin(a)*4,G.z+Math.cos(a)*4);for(let i=0;i<6;i++)mark(e,e.x+Math.sin(i*TAU/6)*2.3,e.z+Math.cos(i*TAU/6)*2.3,1.35,1.15,"fxIceP");return .8;},
  beasts(e){const G=g();if(G.E.some(q=>q.nex===e&&!q.dead))return 0;for(let i=0;i<2;i++){const p=A.W.spot(e.x,e.z,3,7);if(!p)continue;const q=A.spawn("bloodveld",p.x,p.z);q.nex=e;q.sc*=1.15;q.hp=q.max=Math.max(q.hp,e.max/90*1.9);A.fx("fxBlood",p.x,p.z,1);}talk(e,"beast",2.4);A.hint();e.go={k:"cast",t:0,d:1};e.bt=13;return 1.2;},
  siphon(e){const w=2.3*quick(e),q=mark(e,e.x,e.z,5.6,w,"fxBlood",1.7,{big:1});if(!q)return 0;q.end=()=>{const G=g();if(Math.hypot(G.x-q.x,G.z-q.z)<q.r+.25&&!(G.inv>0)&&!e.dead){e.hp=Math.min(e.max*(5-ph(e))/5,e.hp+e.max*.03);A.fx("fxLevel",e.x,e.z,1);}};talk(e,"run",2);e.go={k:"cast",t:0,d:w};return w+.3;},
  // the way out always leads somewhere you can stand
  prison(e){const G=g(),n=9,R=3.8,L=[];for(let i=0;i<16;i++){const a=i*TAU/16,x=G.x+Math.sin(a)*6,z=G.z+Math.cos(a)*6;if(open(x,z)&&A.W.free(G.x,G.z,x,z,6))L.push(a);}if(!L.length)return 0;const o=pick(L),x=G.x,z=G.z,s=TAU/n;for(let i=0;i<n;i++){const a=o+(i+.5)*s;if(i===0||i===n-1)continue;const X=x+Math.sin(a)*R,Z=z+Math.cos(a)*R;mark(e,X,Z,1.1,1.1,"fxIce",.8,{end:()=>{if(!e.dead)e.sp_.push({x:X,z:Z,t:0,y:rnd(TAU)});}});}mark(e,x,z,3.4,2.75*quick(e),"fxIce",1.5,{big:1});sfx("iceHit",.8,.7);e.go={k:"cast",t:0,d:1.3};return 2.6;},
  fan(e,ry){for(const s of [-.55,0,.55])for(let i=0;i<5;i++)mark(e,e.x+Math.sin(ry+s)*(2.1+i*2.4),e.z+Math.cos(ry+s)*(2.1+i*2.4),1.45,(1.05+i*.1)*quick(e),ph(e)===3?"fxIce":"fxStrike");e.go={k:"cast",t:0,d:1};return 1.2;}};
 const wipe=e=>{const G=g();G.slams=G.slams.filter(q=>q.e!==e);G.flicks=G.flicks.filter(q=>q.e!==e);e.cl=[];e.q=[];e.sp_=[];e.go=null;e.act=null;e.queue=null;e.expo=0;e.fr=0;for(const q of G.E)if(q.nex===e&&!q.dead){q.hp=0;A.kill(q);}};
 const enter=(e,i)=>{const p=PHASE[i];e.ph=i;e.d={...A.BOSS.nex,flicks:p.flicks};e.every=p.every;e.tt=2.4;e.fl=Math.max(e.fl,3.2);e.last_=null;e.bud=0;models.nex.set(p.k);};
 return{
  prep(){if(models.n_puff)return;models.n_puff=shape(s=>{for(const [x,y,z,r,c] of [[0,.5,0,.62,.42],[.55,.42,.2,.46,.36],[-.5,.4,.25,.48,.47],[.1,.38,-.55,.5,.38],[-.25,.85,-.1,.42,.52],[.35,.8,-.1,.36,.46]])s.ball(x,y,z,r,r*.8,r,[c,c,c*.92]);});
   models.n_spike=shape(s=>{s.cone(0,.95,0,0,.55,1.9,[.62,.84,.97]).cone(.38,.55,.12,0,.32,1.15,[.50,.74,.92],0,-.3).cone(-.34,.5,-.16,0,.3,1.05,[.74,.92,1],0,.32);});},
  begin(e){Object.assign(e,{cl:[],q:[],sp_:[],sc:1.45,shield:3});enter(e,0);fetchVoice("nex");talk(e,"start",4);},
  // damage: no phase goes faster than LEAST, and every fifth of her health she changes
  take(e,d){const i=ph(e);d=Math.min(d*(g().E.some(q=>q.nex===e&&!q.dead)?.3:1),e.bud||0);e.bud-=d;const lim=e.max*(4-i)/5;if(e.hp-d>lim)return d;d=Math.max(0,e.hp-lim);
   if(i<4){wipe(e);enter(e,i+1);e.shield=2.4;const p=PHASE[i+1];A.banner(p.n,p.sub,2600);talk(e,p.k);A.fx("fxLevel",e.x,e.z,1.5);sfx("bDie",.8,1.3);g().shake=.6;return d;}
   d=Math.max(0,e.hp-1);wipe(e);e.shield=99;e.go={k:"last",t:0};talk(e,"last",3);mark(e,e.x,e.z,7,2.9,"fxBandosH",2,{big:1});A.banner("Get away from her","",2200);sfx("bDie",1,.8);return d;},
  // true: she does something of her own, the usual moves wait
  step(e,dt,dist,ry){const G=g(),W=A.W,p=PHASE[ph(e)];e.bud=Math.min((e.bud||0)+e.max/5/LEAST*dt,e.max/5/LEAST*2.2);
   for(const q of e.q)if((q.t-=dt)<=0){q.done=true;if(!G.over&&!G.won)q.f();}e.q=e.q.filter(q=>!q.done);
   for(const c of e.cl){c.t+=dt;const dx=G.x-c.x,dz=G.z-c.z,l=Math.hypot(dx,dz)||1,v=Math.min(3.1,1.2+c.t*.6);c.x+=dx/l*v*dt+Math.sin(c.t*1.3+c.s)*dt*.8;c.z+=dz/l*v*dt+Math.cos(c.t*1.1+c.s)*dt*.8;c.h=(c.h||0)-dt;if(l<1.35&&c.t>.8&&c.h<=0&&G.y-W.height(G.x,G.z)<1.2){c.h=.9;A.hit(e.d.dmg*.55,e);}}e.cl=e.cl.filter(c=>c.t<9);
   for(const s of e.sp_){s.t+=dt;const dx=G.x-s.x,dz=G.z-s.z,l=Math.hypot(dx,dz);if(l<1.02&&l>.01){const x=s.x+dx/l*1.02,z=s.z+dz/l*1.02;if(open(x,z)){G.x=x;G.z=z;}}}e.sp_=e.sp_.filter(s=>s.t<1.9);
   if(G.E.some(q=>q.nex===e&&!q.dead))e.hp=Math.min(e.max*(5-ph(e))/5,e.hp+e.max*.0022*dt);
   e.y+=(W.height(e.x,e.z)-e.y)*Math.min(1,dt*12);
   if(G.over||G.won)return false;const c=e.go;
   if(c?.k==="last"){c.t+=dt;face(e,ry,dt);play(e,"zaros_vertical_casting",.5,dt);if(c.t>2.95){e.go=null;e.shield=0;e.hp=0;for(let i=0;i<10;i++)A.fx("fxStrike",e.x+Math.sin(i*2.4)*(1+i*.5),e.z+Math.cos(i*2.4)*(1+i*.5),1.4);G.shake=1;sfx("cannon",1,.7);A.kill(e);}return true;}
   if(e.shield>0){e.shield-=dt;face(e,ry,dt);play(e,"zaros_vertical_casting",.8,dt);return true;}
   if(c?.k==="cast"){c.t+=dt;face(e,ry,dt);play(e,"toa_sot_cast_b",1.1,dt);if(c.t>c.d)e.go=null;return true;}
   if(c?.k==="dash"){c.t+=dt;const AIM=.35,ST=.75*quick(e),V=24;if(!c.lock){face(e,ry,dt,16);play(e,"human_ready",2,dt);if(c.t>AIM){c.lock=true;c.a=Math.atan2(G.x-e.x,G.z-e.z);c.x=e.x;c.z=e.z;c.n=0;for(let s=1.4;s<17;s+=1.6){if(!mark(e,e.x+Math.sin(c.a)*s,e.z+Math.cos(c.a)*s,1.4,ST+s/V,"fxStrike",1.2))break;c.n=s;}}return true;}
    face(e,c.a,dt,20);const t=c.t-AIM-ST;if(t<0){play(e,"human_ready",3,dt);return true;}const s=Math.min(c.n,t*V);e.x=c.x+Math.sin(c.a)*s;e.z=c.z+Math.cos(c.a)*s;play(e,"human_running",2.4,dt);if(s>=c.n){const q=W.near(e.x,e.z);if(q&&W.solid(W.at(e.x,e.z))){e.x=q.x;e.z=q.z;}e.go=null;if(ph(e)>3&&!c.again&&Math.random()<.5)e.go={k:"dash",t:0,again:true};}return true;}
   e.tt-=dt;if(e.bt>0)e.bt-=dt;if(e.tt<=0&&ready(e)&&dist<16&&W.sight(e.x,e.z,G.x,G.z)){let L=p.do.filter(k=>k!==e.last_&&!(k==="beasts"&&e.bt>0));if(!L.length)L=p.do.filter(k=>k!=="beasts");const k=p.k==="blood"&&!(e.bt>0)?"beasts":pick(L),d=DO[k](e,ry);e.last_=k;e.tt=d?d+p.gap*rnd(.85,1.2)*(set.diff===0?1.25:set.diff===2?.9:1):.4;return !!e.go;}
   return false;},
  // the air of the dungeon follows the phase, and clears when she is dead
  tick(dt){const G=g(),e=G.E.find(e=>e.d.nex),s=e&&!e.dead?PHASE[ph(e)]:G.S,k=Math.min(1,dt*1.3);if(!e&&!G.nexSeen)return;G.nexSeen=true;FOG.c.lerp(col.setRGB(...s.fog),k);FOG.n.value=lerp(FOG.n.value,s.near,k);FOG.f.value=lerp(FOG.f.value,s.far,k);U.light.value=lerp(U.light.value,s.light??1,k);},
  flash(e){const q=g().flicks.find(q=>q.e===e);return q?[...CAST[q.style].c,.3+.15*Math.sin(g().time*18)]:e.shield>0?[.8,.7,1,.2]:null;},
  // for tests: one trick, or a phase, right now
  force(e,i,k){if(ph(e)!==i){wipe(e);enter(e,i);}e.shield=0;e.go=null;const G=g();return k?DO[k](e,Math.atan2(G.x-e.x,G.z-e.z)):0;},
  gloat(e){if(e?.d.nex)talk(e,"kill",4);},
  draw(){const G=g(),e=G.E.find(e=>e.d.nex&&!e.dead);if(e)SG??=signer(A);SG?.show(e);
   if(!e)return;// the edge of a big circle follows the floor, so that a slope can't hide it
   for(const q of G.slams)if(q.big&&q.e===e){const n=Math.round(q.r*5);for(let i=0;i<n;i++){const a=i*TAU/n;A.dot(q.x+Math.sin(a)*q.r,q.z+Math.cos(a)*q.r,.26);}}
   for(const c of e.cl){const y=A.W.height(c.x,c.z),s=Math.min(1,c.t*2,(9-c.t)*2)*1.25;models.n_puff.draw({x:c.x,y:y+.1+.08*Math.sin(c.t*2+c.s),z:c.z,yaw:c.t*.7+c.s,scale:s,clip:"play",t:0});A.warn(c.x,c.z,1.35);}
   for(const s of e.sp_)models.n_spike.draw({x:s.x,y:A.W.height(s.x,s.z)-(s.t>1.5?(s.t-1.5)*5:Math.max(0,.12-s.t)*14),z:s.z,yaw:s.y,scale:1.05,clip:"play",t:0});},
  hide(){SG?.show(null);}};}
