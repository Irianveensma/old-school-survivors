// Durial321, last boss of Falador. When he shows up the party guests stop fighting, run and shout. He hunts them: stop him in time, or he takes their health.
// All lines are jokes written for this game, about a day in 2006 when the rules of a safe town broke.
import {models,set,rnd,pick,sfx,clamp,angd} from "./core.js";import {signer} from "./nexfight.js";
const TAU=Math.PI*2,F=(style,h,p)=>({style,clip:"attack",h,p}),LEAST=20;
const PHASE=[{n:"Durial321",sub:"He goes after the crowd. Hit him hard to stop him",every:4.8,do:["hunt","whip","safe"],gap:1.8},
 {n:"No safe spots",sub:"A blue circle is safe. Until it isn't",every:4.4,do:["hunt","liar","lag","whip"],gap:1.4},
 {n:"World full",sub:"Everybody runs, and so should you",every:4.1,do:["liar","lag","ring","hunt","whip"],gap:1.1}];
const PANIC=["The guards are just STANDING there!","I only came for the house party!","This is a safe town! It says so on the sign!","World 111 is full! Let me OUT!","Why can't I hit him back?!","Hide your party hat!","My hat! He's wearing MY HAT!","Everyone run to Falador! Wait...","It's the sixth of the sixth of the sixth!","I was cooking lobsters!","Is there a moderator in the house?!","Report him! Report him AGAIN!","Not the east bank!","He has a WHIP!","Best house party ever! NO WAIT","I left the house for ONE minute!","Log out! LOG OUT!","It won't let me log out!","I had a full inventory!","Tell my cat I love her!","There goes level 99 Construction!","Who left the combat ring on?!","Is this an event? Is there a prize?!","I'm only level 3!","Lock the bank! LOCK THE BANK!"];
const GOT=["There goes Dave!","He got Dave!","Dave had my fishing rod!","DAVE NO"],SAVED=["Thank you! I love you!","I owe you a cake!","You can have my hat!"];
const SAY=["Safe? Who told you that?","No skull. No problem.","Can you hit me? Didn't think so.","Nice hat. Mine now.","I can do this all night."];
export function durialFight(A){const g=()=>A.G;let P=[],SG=null,RG=null;const ph=e=>e.ph||0,quick=e=>[1,.95,.88][ph(e)];
 const open=(x,z)=>{const i=A.W.at(x,z);return i>=0&&(!A.W.solid(i)||A.W.part.has(i));};
 const mark=(e,x,z,r,w,m,k=1,o={})=>{if(!open(x,z))return null;const q={x,z,r,t:0,w,m,dmg:e.d.dmg*k,e,...o};g().slams.push(q);return q;};
 const face=(e,a,dt,k=9)=>{e.yaw+=angd(a,e.yaw)*Math.min(1,dt*k);},play=(e,c,rate,dt)=>{A.clip(e,c);e.ct+=dt*rate;};
 const ready=e=>!e.act&&!e.queue&&!(e.shield>0)&&!g().flicks.some(q=>q.e===e);
 const shout=(p,L,d=2.6)=>{p.say=pick(L);p.sayT=d;};
 // the crowd: they run from him, shout, and nobody can hurt them but him
 const join=(x,z,m)=>P.push({x,z,y:A.W.height(x,z),m:m??"pk_party_guest_"+pick(["red","blue","yellow"]),yaw:rnd(TAU),t:rnd(3),sp:rnd(4,5.2),a:rnd(TAU),at:0,say:"",sayT:0,next:rnd(.2,5)});
 const crowd=dt=>{const G=g(),e=G.E.find(e=>e.d.dur&&!e.dead);for(const p of P){p.t+=dt*1.3;p.sayT-=dt;if(p.dead){p.dt+=dt;continue;}
   if((p.next-=dt)<=0){p.next=rnd(5,11);if(e&&P.filter(q=>q.sayT>0&&Math.hypot(q.x-G.x,q.z-G.z)<22).length<4)shout(p,PANIC);}
   if((p.at-=dt)<=0){p.at=rnd(.8,2);p.a=e&&Math.hypot(p.x-e.x,p.z-e.z)<11?Math.atan2(p.x-e.x,p.z-e.z)+rnd(-.8,.8):Math.hypot(p.x-G.x,p.z-G.z)>18?Math.atan2(G.x-p.x,G.z-p.z)+rnd(-.5,.5):rnd(TAU);}
   const x=p.x,z=p.z,v=e||!G.won?p.sp*(p.hunted?.72:1):0;p.x+=Math.sin(p.a)*v*dt;p.z+=Math.cos(p.a)*v*dt;A.W.collide(p,.35);if(v&&Math.hypot(p.x-x,p.z-z)<v*dt*.4)p.at=0;p.yaw+=angd(p.a,p.yaw)*Math.min(1,dt*10);p.y+=(A.W.height(p.x,p.z)-p.y)*Math.min(1,dt*12);}
  P=P.filter(p=>!(p.dt>2.4));if(e&&P.length<9&&(G.crT=(G.crT||0)-dt)<=0){G.crT=2;const s=A.W.spot(G.x,G.z,12,20);if(s)join(s.x,s.z);}};
 const DO={
  // he runs after one of them. A good hit makes him let go
  hunt(e){const L=P.filter(p=>!p.dead&&Math.hypot(p.x-e.x,p.z-e.z)<17);if(!L.length)return 0;const p=L.sort((a,b)=>Math.hypot(a.x-e.x,a.z-e.z)-Math.hypot(b.x-e.x,b.z-e.z))[Math.min(L.length-1,2)];p.hunted=true;shout(p,["He's after ME!","Why me?!","HELP!","Get him OFF me!"],4);e.go={k:"hunt",t:0,p,hp:e.hp};A.say(e,"You. With the hat.",2);sfx("swing",.8,.6);A.hint();return 1;},
  whip(e,ry){e.go={k:"cast",t:0,d:.9};for(let j=0;j<2+(ph(e)>1?1:0);j++)e.q.push({t:j*.55,f:()=>{const G=g(),a=Math.atan2(G.x-e.x,G.z-e.z);for(let i=0;i<7;i++)mark(e,e.x+Math.sin(a)*(1.4+i*1.7),e.z+Math.cos(a)*(1.4+i*1.7),1.25,(.95+i*.05)*quick(e),"fxStrike");}});return 1.8;},
  safe(e){return zone(e,false);},liar(e){return zone(e,true);},
  // lag: he skips from place to place, and every place he leaves blows up
  lag(e){for(let j=0;j<4;j++)e.q.push({t:j*.6,f:()=>{const G=g();mark(e,e.x,e.z,2.3,1*quick(e),"fxBlood",1.1);const a=rnd(TAU),p=A.W.near(G.x+Math.sin(a)*4.5,G.z+Math.cos(a)*4.5);if(p){e.gh.push({x:e.x,y:e.y,z:e.z,yaw:e.yaw,t:0});e.x=p.x;e.z=p.z;e.y=A.W.height(p.x,p.z);sfx("tele",.5,1.5);}}});A.say(e,"Lag. Yours, not mine.",2);e.go={k:"cast",t:0,d:2.5};return 3;},
  ring(e){const G=g(),n=10,o=rnd(TAU),k=rnd(0,n)|0;for(let i=0;i<n;i++)if(i!==k&&i!==(k+1)%n)mark(e,G.x+Math.sin(o+i*TAU/n)*4.4,G.z+Math.cos(o+i*TAU/n)*4.4,1.6,1.15*quick(e),"fxBlood");mark(e,G.x,G.z,3,2.3*quick(e),"fxBlood",1.3,{big:1});e.go={k:"cast",t:0,d:1.1};return 2.4;}};
 // the blue circle is the only safe place. In the later phases it turns red once you are in it
 function zone(e,lie){const G=g();let s=null;for(let i=0;i<30&&!s;i++){const p=A.W.spot(G.x,G.z,3.5,7.5);if(p&&A.W.free(G.x,G.z,p.x,p.z,Math.hypot(p.x-G.x,p.z-G.z)))s=p;}if(!s)return 0;const w=2.5*quick(e);e.z_={x:s.x,z:s.z,r:2.3,t:0,w};A.say(e,"Go on. Hide in the safe spot.",2.4);sfx("bDie",.5,1.6);e.go={k:"cast",t:0,d:1.4};if(lie)e.z_.lie=1.05;return w+(lie?1.6:.4);}
 const wipe=e=>{const G=g();G.slams=G.slams.filter(q=>q.e!==e);G.flicks=G.flicks.filter(q=>q.e!==e);if(e.go?.p)e.go.p.hunted=false;e.q=[];e.go=e.act=e.queue=e.z_=null;e.expo=e.fr=0;};
 const enter=(e,i)=>{const p=PHASE[i];e.ph=i;e.every=p.every;e.tt=2.4;e.fl=Math.max(e.fl,3.4);e.lt=null;e.bud=0;};
 return{get crowd(){return P;},PANIC,
  clear(){P=[];SG?.show(null);if(RG)RG.visible=false;},
  begin(e){const G=g();Object.assign(e,{q:[],gh:[],z_:null,sc:1.3,shield:2.8});enter(e,0);A.say(e,SAY[0],4);
   // every guest nearby drops the fight and runs
   for(const q of G.E)if(/^guest/.test(q.k)&&!q.dead&&q.qp===undefined){join(q.x,q.z,q.m);q.gone=true;}G.E=G.E.filter(q=>!q.gone);for(let i=P.length;i<12;i++){const s=A.W.spot(G.x,G.z,4,15);if(s)join(s.x,s.z);}P=P.slice(0,16);P.slice(0,3).forEach(p=>shout(p,PANIC,3.5));},
  // while he hunts he looks the other way, and every hit counts for more
  take(e,d){const i=ph(e);d=Math.min(d*(e.go?.k==="hunt"||e.dz>0?1.35:1),e.bud||0);e.bud-=d;const lim=e.max*(2-i)/3;if(i>1||e.hp-d>lim)return d;d=Math.max(0,e.hp-lim);wipe(e);enter(e,i+1);e.shield=2;const p=PHASE[i+1];A.banner(p.n,p.sub,2600);A.say(e,SAY[i+1],3);A.fx("fxLevel",e.x,e.z,1.5);sfx("bDie",.8,1.3);g().shake=.5;for(const q of P)if(Math.random()<.35)shout(q,PANIC);return d;},
  step(e,dt,dist,ry){const G=g(),W=A.W,p=PHASE[ph(e)];e.bud=Math.min((e.bud||0)+e.max/3/LEAST*dt,e.max/3/LEAST*2.2);
   for(const q of e.q)if((q.t-=dt)<=0){q.done=true;if(!G.over&&!G.won)q.f();}e.q=e.q.filter(q=>!q.done);for(const q of e.gh)q.t+=dt;e.gh=e.gh.filter(q=>q.t<1);
   const z=e.z_;if(z&&!G.over&&!G.won){z.t+=dt;if(!z.hit&&z.t>=z.w){z.hit=true;G.shake=.6;sfx("cannon",.8);for(let i=0;i<9;i++){const a=i*2.4,r=3.2+i*.7;A.fx("fxFireH",z.x+Math.sin(a)*r,z.z+Math.cos(a)*r,1.4);}if(Math.hypot(G.x-z.x,G.z-z.z)>z.r+.2&&Math.hypot(G.x-z.x,G.z-z.z)<30)A.hit(e.d.dmg*1.5,e);if(z.lie){z.bad=mark(e,z.x,z.z,z.r+.4,z.lie,"fxBlood",1.3);A.say(e,"I lied.",2);sfx("bDie",.7,1.8);}}if(z.hit)e.z_=null;}
   e.y+=(W.height(e.x,e.z)-e.y)*Math.min(1,dt*12);if(G.over||G.won)return false;const c=e.go;
   if(e.shield>0){e.shield-=dt;face(e,ry,dt);play(e,"idle",1.6,dt);return true;}
   if(e.dz>0){e.dz-=dt;play(e,"idle",.4,dt);return true;}
   if(c?.k==="hunt"){c.t+=dt;const p=c.p,dx=p.x-e.x,dz=p.z-e.z,l=Math.hypot(dx,dz)||1;if(c.hp-e.hp>e.max*.035){e.go=null;p.hunted=false;e.dz=2.8;shout(p,SAVED,3);A.say(e,"Hey!",1.6);sfx("smack",.9,.7);return true;}
    if(c.t<.7){face(e,Math.atan2(dx,dz),dt,14);play(e,"idle",2,dt);return true;}const v=5.4;if(l>1){e.x+=dx/l*v*dt;e.z+=dz/l*v*dt;W.collide(e,.4);}face(e,Math.atan2(dx,dz),dt,14);play(e,"run",1.3,dt);
    if(l<1.4&&c.t>2.6){p.dead=true;p.dt=0;p.t=0;p.hunted=false;p.sayT=0;e.go=null;e.hp=Math.min(e.max*(3-ph(e))/3,e.hp+e.max*.04);A.fx("fxBlood",p.x,p.z,1);A.fx("fxLevel",e.x,e.z,1);sfx("axe",.8);const o=P.filter(q=>!q.dead);if(o.length)shout(pick(o),GOT,3);A.say(e,SAY[3],2);}else if(c.t>7){e.go=null;p.hunted=false;}return true;}
   if(c?.k==="cast"){c.t+=dt;face(e,ry,dt);play(e,"attack",.8,dt);if(e.ct>1.6)e.ct=0;if(c.t>c.d)e.go=null;return true;}
   e.tt-=dt;if(e.tt<=0&&ready(e)&&dist<17&&W.sight(e.x,e.z,G.x,G.z)){const L=p.do.filter(k=>k!==e.lt),k=pick(L),d=DO[k](e,ry);e.lt=k;e.tt=d?d+p.gap*rnd(.85,1.2)*(set.diff===0?1.25:set.diff===2?.9:1):.3;return !!e.go;}return false;},
  force(e,i,k){if(ph(e)!==i){wipe(e);enter(e,i);}e.shield=0;e.go=null;const G=g();return k?DO[k](e,Math.atan2(G.x-e.x,G.z-e.z)):0;},
  tick(dt){if(P.length)crowd(dt);},gloat(e){A.say(e,"Sit. Everyone sit.",4);},flash:e=>e.shield>0?[1,.2,.15,.2]:e.dz>0?[1,.85,.2,.25]:null,
  draw(){const G=g(),e=G.E.find(e=>e.d.dur&&!e.dead);if(e)SG??=signer(A);SG?.show(e);for(const p of P){models[p.m].draw({x:p.x,y:p.y,z:p.z,yaw:p.yaw,scale:1,clip:p.dead?"death":G.won?"dance":"run",t:p.dead?Math.min(p.dt,models[p.m].dur("death")):p.t,loop:!p.dead,fl:p.hunted?[1,.2,.1,.25+.2*Math.sin(G.time*14)]:null});A.shade(p.x,p.z,.4);if(p.hunted)A.warn(p.x,p.z,.8);}
   if(!e)return;for(const q of e.gh)models[e.m].draw({x:q.x,y:q.y,z:q.z,yaw:q.yaw,scale:e.sc,clip:"idle",t:0,fl:[1,.1,.1,.75]});
   for(const q of G.slams)if(q.big&&q.e===e){const n=Math.round(q.r*5);for(let i=0;i<n;i++)A.warn(q.x+Math.sin(i*TAU/n)*q.r,q.z+Math.cos(i*TAU/n)*q.r,.26);}
   const z=e.z_;if(z&&!z.hit){A.good(z.x,z.z,z.r);A.good(z.x,z.z,z.r*clamp(1-z.t/z.w,.05,1));const n=22,R=z.r+1.6+Math.sin(G.time*8)*.2;for(let i=0;i<n;i++)A.warn(z.x+Math.sin(i*TAU/n)*R,z.z+Math.cos(i*TAU/n)*R,.3);}},
  labels(proj,label){const G=g();for(const p of P)if(p.sayT>0&&p.say&&Math.hypot(p.x-G.x,p.z-G.z)<30){const q=proj(p.x,p.y+2,p.z);if(!q.b)label(p.say,q.x|0,q.y|0,p.hunted?"#ff8060":"#ffff00");}const z=G.E.find(e=>e.d.dur&&!e.dead)?.z_;if(z&&!z.hit){const q=proj(z.x,A.W.height(z.x,z.z)+1.2,z.z);if(!q.b)label("Safe spot",q.x|0,q.y|0,"#7fc0ff");}}};}
