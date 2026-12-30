// The silly bosses: ordinary monsters, far too big, each with one trick that decides the fight.
// chicken: kick her eggs back. cow: let her charge past you. goblins: kill the ones that fall off. rat: find the one with the cheese. chinchompa: run, or hit it out of him
import {models,rnd,pick,sfx,angd,clamp,lerp} from "./core.js";import {shape} from "./abil.js";
export function toys(A){const g=()=>A.G,ph=e=>e.ph||0,TAU=Math.PI*2;
 const mark=(e,x,z,r,w,m,k=1,o={})=>{if(A.W.at(x,z)<0)return null;const q={x,z,r,t:0,w,m,dmg:e.d.dmg*k,e,...o};g().slams.push(q);return q;};
 const go=(e,c,rate,dt)=>{A.clip(e,models[e.m].clips[c]?c:"idle");e.ct+=dt*rate;};
 const ground=(e,dt)=>{e.y+=(A.W.height(e.x,e.z)-e.y)*Math.min(1,dt*12);};
 const move=(e,x,z,v,dt)=>{const D={x:0,z:0};A.W.dir(e.x,e.z,x,z,D);const px=e.x,pz=e.z;e.x+=D.x*v*dt;e.z+=D.z*v*dt;A.W.collide(e,Math.min(.45,e.r));ground(e,dt);e.yaw+=angd(Math.atan2(D.x,D.z),e.yaw)*Math.min(1,dt*10);return Math.hypot(e.x-px,e.z-pz)/dt;};
 const face=(e,a,dt,k=9)=>{e.yaw+=angd(a,e.yaw)*Math.min(1,dt*k);};
 const daze=(e,s,t)=>{e.dz=s;e.act=null;A.say(e,t,2.4);sfx("smack",.8,.7);};
 const ready=e=>!e.act&&!e.queue&&!e.fake&&!(e.shield>0)&&!g().flicks.some(q=>q.e===e);
 const T={
  chicken(e,dt){const G=g();e.fly??=[];
   for(const q of G.slams)if(q.egg&&!q.done&&q.t>.2&&Math.hypot(q.x-G.x,q.z-G.z)<1.05&&G.y-A.W.height(q.x,q.z)<.9){q.done=true;e.fly.push({x:q.x,z:q.z,t:0});sfx("swing",.7,1.3);}
   G.slams=G.slams.filter(q=>!q.done);
   for(const f of e.fly){f.t+=dt/.45;if(f.t>=1){A.fx("fxFireH",e.x,e.z,1.6);sfx("cannon",.7,1.4);A.hurt(e,e.max*.03,{dot:1});if(!(e.dz>0))daze(e,1.3,pick(["BWAAAK!","My egg!","Rude!"]));}}e.fly=e.fly.filter(f=>f.t<1);
   if(e.dz>0||!ready(e))return false;e.tt=(e.tt??1.5)-dt;if(e.tt>0)return false;e.tt=[2,1.7,1.4][ph(e)];e.lay=(e.lay||0)+1;sfx("chickDie",.4,.6);
   const egg=(x,z)=>mark(e,x,z,2.3,2.7,"fxFireH",1.1,{egg:1,end:()=>{if(ph(e)>1&&!e.dead){const p=A.W.near(x,z);if(p)A.spawn("chicken",p.x,p.z);}}});
   if(e.lay%4===0&&ph(e)>0){const n=4+ph(e),o=rnd(TAU);for(let i=0;i<n;i++)egg(G.x+Math.sin(o+i*TAU/n)*3.6,G.z+Math.cos(o+i*TAU/n)*3.6);}else{egg(e.x,e.z);if(ph(e)>0)egg(e.x+rnd(-3,3),e.z+rnd(-3,3));}return false;},
  cow(e,dt,dist,ry){const G=g(),c=e.go;if(!c){if(e.dz>0||!ready(e))return false;e.tt=(e.tt??2.5)-dt;if(e.tt>0||dist<2||dist>17||!A.W.sight(e.x,e.z,G.x,G.z))return false;e.go={n:1+ph(e),t:0,a:ry,hit:false,q:[]};A.say(e,pick(["MOOOOO","Moove!","Udder doom!"]),1.6);sfx("cowDie",.8,.6);return true;}
   c.t+=dt;const L=Math.min(20,c.len||20),AIM=.55,W_=.65,V=19;
   if(!c.lock){go(e,"cow_boss_attack",.6,dt);face(e,ry,dt,14);if(c.t>AIM){c.lock=true;c.a=Math.atan2(G.x-e.x,G.z-e.z);c.x=e.x;c.z=e.z;c.q=[];for(let s=1.6;s<L;s+=1.7){const q=mark(e,e.x+Math.sin(c.a)*s,e.z+Math.cos(c.a)*s,1.55,W_+s/V,"fxStrike",1.3);if(!q)break;c.q.push(q);}c.end=c.q.length*1.7;}return true;}
   face(e,c.a,dt,20);const t=c.t-AIM-W_;if(t<0){go(e,"cow_boss_idle",2.4,dt);return true;}
   go(e,"cow_boss_charge",1.6,dt);const s=Math.min(c.end,t*V);e.x=c.x+Math.sin(c.a)*s;e.z=c.z+Math.cos(c.a)*s;ground(e,dt);G.shake=Math.max(G.shake,.25);
   if(s>=c.end){const p=A.W.near(e.x,e.z);if(p){e.x=p.x;e.z=p.z;}if(c.q.some(q=>q.hit))c.hit=true;if(--c.n>0){c.t=0;c.lock=false;return true;}e.go=null;e.tt=[5.5,5,4.5][ph(e)];if(c.hit)A.say(e,"Moo.",2);else daze(e,3.4,pick(["Moo...?","Who put that there","I see stars"]));}return true;},
  goblins(e,dt,dist,ry){const G=g(),w=Math.max(1,Math.ceil(e.hp/e.max*5));e.n??=5;while(e.n>w){e.n--;const p=A.W.near(e.x+rnd(-2,2),e.z+rnd(-2,2));if(p){const q=A.spawn("goblin",p.x,p.z);q.sc=e.sc*.85;q.r=.45;q.hp=q.max=Math.max(q.hp*2,e.max*.012);q.back=11;q.tower=e;A.say(q,pick(["Oi!","Not me!","Who pushed?","My foot!"]),2);}sfx("gobHit",.9,.7);if(e.n===1)A.say(e,"It is just me now.",3);}
   if(!e.seen){e.seen=true;A.say(e,"I am one normal man.",3.5);}
   e.top=1.05*e.n+.3;e.sp=e.d.sp*(1+(5-e.n)*.16);const c=e.go;if(!c){if(e.dz>0||!ready(e)||e.n<2)return false;e.tt=(e.tt??3)-dt;if(e.tt>0||dist>e.n*1.7+1)return false;e.go={t:0,a:ry};A.say(e,"Timber!",1.6);return true;}
   c.t+=dt;go(e,"idle",1,dt);if(!c.lock){face(e,ry,dt,12);if(c.t>.4){c.lock=true;c.a=Math.atan2(G.x-e.x,G.z-e.z);for(let i=0;i<e.n+1;i++)mark(e,e.x+Math.sin(c.a)*(1+i*1.55),e.z+Math.cos(c.a)*(1+i*1.55),1.5,.95,"fxBandosH",1.4);}return true;}
   face(e,c.a,dt,20);e.lean=c.t<1?0:c.t<1.35?((c.t-1)/.35)**2:c.t<3.1?1:Math.max(0,1-(c.t-3.1)/.5);if(c.t>1.35&&!c.down){c.down=true;e.soft=1.75;sfx("gobDie",.8,.8);}if(c.t>3.6){e.lean=0;e.go=null;e.tt=[5,4.2,3.4][ph(e)];}return true;},
  rat(e,dt,dist){const G=g(),c=e.go;if(!c){if(!ready(e))return false;e.tt=(e.tt??4)-dt;if(e.tt>0||dist>14)return false;const n=3+ph(e),L=[];for(let i=0;i<n;i++){const p=i*TAU/n;L.push(p);}
     const me=Math.floor(rnd(0,n)),F=[];for(let i=0;i<n;i++)if(i!==me){const q=A.spawn("rat",e.x,e.z);Object.assign(q,{sc:e.sc,r:e.r,fake:e,hid:99,hp:e.max*.012,max:e.max*.012,slot:i});F.push(q);}e.slot=me;e.hid=99;e.cloak=true;e.go={t:0,n,F,x:G.x,z:G.z,sw:0,left:3+ph(e)*2,o:rnd(TAU)};A.fx("fxIceP",e.x,e.z,2);sfx("tele",.7,.8);A.say(e,"Watch the cheese",2);A.hint();return true;}
   c.t+=dt;const all=[e,...c.F];if(!c.free){if(c.t>1.5){c.sw-=dt;if(c.sw<=0){for(const q of all)q.from=undefined;if(c.left-->0){const a=pick(all),b=pick(all.filter(q=>q!==a)),s=a.slot;a.from=s;b.from=b.slot;a.slot=b.slot;b.slot=s;c.sw=c.sd=[.62,.52,.42][ph(e)];sfx("swing",.4,1.2);}else{c.free=true;c.t=0;for(const q of all)q.hid=0;for(const q of c.F)q.cd=.8;A.say(e,"Squeak?",1.5);for(const q of c.F)A.say(q,"Squeak?",1.5);}}}
     for(const q of all){let a=q.slot*TAU/c.n,r=5.2;if(q.from!==undefined&&c.sd){const k=1-clamp(c.sw/c.sd,0,1),b=q.from*TAU/c.n;a=b+angd(a,b)*k;r+=Math.sin(k*Math.PI)*(q.slot>q.from?1.6:-1.6);}const x=c.x+Math.sin(a+c.o)*r,z=c.z+Math.cos(a+c.o)*r;if(A.W.at(x,z)>=0){q.x=x;q.z=z;}ground(q,dt);q.act=null;face(q,Math.atan2(G.x-q.x,G.z-q.z),dt,14);go(q,"walk",1.6,dt);}return true;}
   for(const q of c.F)if(q.dead&&!q.told){q.told=true;A.say(e,"Wrong rat!",1.6);mark(e,q.x,q.z,2.6,.85,"fxFireH",1.2);for(let i=0;i<2;i++){const p=A.W.near(q.x+rnd(-1,1),q.z+rnd(-1,1));if(p)A.spawn("rat",p.x,p.z);}}
   if(c.t>7||e.hp<(c.hp0??=e.hp)-e.max*.09||c.F.every(q=>q.dead)){for(const q of c.F)if(!q.dead){A.fx("fxIceP",q.x,q.z,1.5);q.gone=true;}G.E=G.E.filter(q=>!q.gone);e.cloak=false;e.go=null;e.tt=[8,7,6][ph(e)];if(c.t<=7)daze(e,2.2,"My cheese!");}return false;},
  chin(e,dt,dist,ry){const G=g(),c=e.go,S0=e.d.sc;if(!c){e.sc=lerp(e.sc,e.dz>0?S0*.6:S0,Math.min(1,dt*6));if(e.dz>0||!ready(e))return false;e.tt=(e.tt??3)-dt;if(e.tt>0||dist>15)return false;const w=[3.4,3.1,2.8][ph(e)],q=mark(e,e.x,e.z,4.4+ph(e)*.6,w,"fxBandosH",1.9,{big:1});if(!q)return false;e.go={t:0,w,q,hp:e.hp,b:0};A.say(e,pick(["Uh oh","I feel funny","Hold me"]),2);return true;}
   c.t+=dt;const k=c.t/c.w;e.sc=S0*(1+.55*k)*(1+.05*Math.sin(c.t*(10+k*30)));c.b-=dt;if(c.b<=0){c.b=.42-.32*k;sfx("click",.7,1+k);}
   if(c.hp-e.hp>e.max*.075){c.q.done=true;G.slams=G.slams.filter(q=>!q.done);e.go=null;e.tt=[7,6,5][ph(e)];A.fx("fxStrike",e.x,e.z,1.6);daze(e,3.8,"Pfffft");return true;}
   if(c.t<c.w-.5){const v=move(e,G.x,G.z,dist>1.5?5.1+ph(e)*.35:0,dt);go(e,"walk",clamp(v/1.2,1,4),dt);c.q.x=e.x;c.q.z=e.z;}else go(e,"idle",4,dt);
   if(c.t>=c.w){for(const q of G.E)if(q!==e&&!q.dead&&!q.boss&&Math.hypot(q.x-e.x,q.z-e.z)<c.q.r)A.hurt(q,q.max*3,{kb:9});sfx("cannon",1,.8);G.shake=.8;for(let i=0;i<6;i++)A.fx("fxFireH",e.x+Math.sin(i)*2.4,e.z+Math.cos(i)*2.4,1.4);if(ph(e)>0)for(let i=0;i<1+ph(e);i++){const p=A.W.near(e.x+rnd(-3,3),e.z+rnd(-3,3));if(p)A.spawn("chin",p.x,p.z);}e.go=null;e.tt=[7,6,5][ph(e)];daze(e,2.4,pick(["Ow","Again!","Worth it"]));}return true;}};
 const O={
  prep(){if(models.t_egg)return;const Y=[.97,.80,.22],Y2=[.86,.64,.12];models.t_egg=shape(s=>{s.ball(0,.34,0,.27,.36,.27,[.96,.92,.82]);for(const [x,y,z] of [[.2,.4,.12],[-.14,.5,.16],[.02,.28,.25],[-.2,.26,-.1],[.1,.5,-.18]])s.box(x,y,z,.09,.09,.09,[.70,.46,.28],.4,.7);});
   models.t_cheese=shape(s=>{s.cone(0,.12,0,.42,.42,.24,Y,0,0,3).cone(0,.25,0,.40,.42,.03,Y2,0,0,3);for(const [x,z] of [[.1,.12],[-.12,.05],[.02,-.14]])s.ball(x,.26,z,.06,.03,.06,Y2);});
   models.t_star=shape(s=>{s.box(0,0,0,.2,.07,.07,[1,.9,.3]).box(0,0,0,.07,.2,.07,[1,.9,.3]);});},
  // true: the trick is on, the normal boss moves wait
  step(e,dt,dist,ry){if(e.fake)return e.hid>0||e.fake.dead&&(e.hp=0,A.kill(e),true);
   if(e.tower){e.back-=dt;const b=e.tower;if(b.dead||e.back>3)return false;const d=Math.hypot(b.x-e.x,b.z-e.z);const v=move(e,b.x,b.z,6.2,dt);e.act=null;go(e,"walk",clamp(v/1.6,.6,3),dt);if(d<b.r+1.1&&b.n<5&&(b.ups||0)<4){b.ups=(b.ups||0)+1;b.n++;b.hp=Math.min(b.max,b.hp+b.max*.07);b.hp=Math.max(b.hp,b.max*(b.n-1)/5+1);A.say(b,"Back on top!",2);A.fx("fxLevel",b.x,b.z,1);e.gone=true;}else if(b.n>=5||b.ups>3)e.tower=null;return true;}
   const t=e.d.toy;if(!t)return false;if(e.shield>0&&e.go&&t!=="rat"){e.shield-=dt;}
   e.soft=(e.soft||0)-dt;if(T[t](e,dt,dist,ry)){e.fl-=dt;return true;}
   if(e.dz>0){e.dz-=dt;ground(e,dt);go(e,"idle",.4,dt);return true;}return false;},
  sweep(){const G=g();for(const e of G.E)if(e.fake?.dead)e.gone=true;if(G.E.some(e=>e.gone))G.E=G.E.filter(e=>!e.gone);},
  // how much his trick lets through
  more(e){switch(e.d.toy){case"cow":return e.dz>0?2.6:.7;case"chicken":return e.dz>0?1.8:.85;case"goblins":return e.soft>0?2:.9;case"rat":return e.dz>0?2:e.go?1.6:.85;case"chin":return e.dz>0?2.2:.85;}return 1;},
  glow:e=>e.dz>0||e.soft>0,
  draw(){const G=g();for(const q of G.slams)if(q.egg&&!q.done){const k=q.t/q.w;models.t_egg.draw({x:q.x+Math.sin(q.t*40)*.05*k,y:A.W.height(q.x,q.z),z:q.z,yaw:q.t,scale:1.25*(1+.12*k*Math.sin(q.t*24)),clip:"play",t:0,fl:k>.6?[1,.3,.1,.5+.4*Math.sin(q.t*30)]:null});}
   for(const e of G.E){if(e.dead)continue;if(e.fly)for(const f of e.fly)models.t_egg.draw({x:lerp(f.x,e.x,f.t),y:e.y+1+Math.sin(f.t*3.14)*2,z:lerp(f.z,e.z,f.t),yaw:f.t*12,scale:1.25,clip:"play",t:0});
    if(e.d.toy==="rat"&&(!e.go||!e.go.free&&e.go.t<1.35))models.t_cheese.draw({x:e.x+Math.sin(e.yaw)*.35*e.sc,y:e.y+e.top*e.sc*.92,z:e.z+Math.cos(e.yaw)*.35*e.sc,yaw:G.time*1.5,scale:1.7,clip:"play",t:0});
    if(e.d.toy==="goblins"){const a=e.go?.a??e.yaw,h=1.02*e.sc,L=(e.lean||0)*1.5;for(let i=1;i<(e.n??5);i++){const w=e.lean?0:Math.sin(G.time*2.2+i*.7)*.07*i,H=i*h;models.goblin.draw({x:e.x+Math.sin(a)*H*Math.sin(L)+Math.cos(a)*w,y:e.y+H*Math.cos(L)+(e.lean||0)*.1,z:e.z+Math.cos(a)*H*Math.sin(L)-Math.sin(a)*w,yaw:e.yaw+Math.sin(G.time*1.3+i*2)*.5,scale:e.sc*(1-i*.03),clip:i%2?"idle":"slice_surface_goblin_squat_unarmed_attack",t:G.time+i*.4,loop:true,fl:O.glow(e)?[1,.85,.2,.3]:e.hf>0?[1,1,1,.55]:null});}}
    if(e.dz>0)for(let i=0;i<4;i++){const a=G.time*4+i*1.571,r=.35+e.r*.5;models.t_star.draw({x:e.x+Math.sin(a)*r,y:e.y+Math.min(5,e.top*e.sc)+.35,z:e.z+Math.cos(a)*r,yaw:a,scale:1.3,clip:"play",t:0});}}}};
 return O;}
