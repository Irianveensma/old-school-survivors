// Abilities inspired by the OSRS skills. Each one plays differently; numbers per level are in the functions below.
import {T,models,Baked,clamp,rnd,pick,sfx,angd} from "./core.js";import {Sh} from "./look.js";
const S=f=>{const s=new Sh();f(s);const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(new Float32Array(s.p),3));g.setAttribute("color",new T.BufferAttribute(new Float32Array(s.c),4));const o=new T.Group();o.add(new T.Mesh(g,new T.MeshBasicMaterial()));return new Baked({scene:o,animations:[]},{});};
const WOOD=[.42,.27,.14],IRON=[.55,.55,.58],DARK=[.26,.25,.27];
const ELEM=[["water",[.20,.45,.95]],["fire",[.95,.32,.08]],["air",[.90,.92,.95]],["earth",[.50,.36,.16]]],GEMS=[[.15,.30,.90],[.10,.65,.25],[.85,.10,.15],[.85,.92,.98]];
export function shapes(){if(models.a_axe)return;
 models.a_axe=S(s=>{s.box(0,0,0,.05,.05,.8,WOOD).box(.14,0,.3,.24,.05,.2,IRON).box(.27,0,.3,.06,.04,.3,[.75,.76,.8]);});
 models.a_harp=S(s=>{s.box(0,0,-.1,.04,.04,.9,WOOD).cone(0,0,.46,0,.07,.24,IRON,1.571,0,4);for(const e of [-1,1])s.box(e*.06,0,.34,.03,.03,.16,IRON,0,e*-.6);});
 models.a_rock=S(s=>{s.add(new T.IcosahedronGeometry(.42),[.45,.42,.39],new T.Matrix4().makeScale(1,.85,1.1));for(const [x,y,z] of [[.2,.2,.26],[-.26,.1,.2],[.05,-.1,.42]])s.box(x,y,z,.13,.12,.12,[.62,.40,.20],.4,.6);});
 models.a_vine=S(s=>{for(let i=0;i<5;i++){const a=i*1.257,x=Math.sin(a)*.42,z=Math.cos(a)*.42;s.cone(x,.3,z,.03,.07,.6,[.16,.36,.10],Math.cos(a)*-.35,Math.sin(a)*.35,5).cone(x*.62,.72,z*.62,.0,.045,.4,[.24,.48,.14],Math.cos(a)*-.7,Math.sin(a)*.7,5);s.box(x*1.1,.42,z*1.1,.2,.03,.12,[.30,.56,.16],.4,a,.3);}});
 models.a_trap=S(s=>{s.cone(0,.03,0,.42,.45,.05,DARK,0,0,10);for(let i=0;i<10;i++){const a=i*.628;s.cone(Math.sin(a)*.38,.13,Math.cos(a)*.38,0,.05,.18,IRON,0,0,4);}s.cone(0,.07,0,.12,.12,.04,[.70,.16,.10],0,0,8);});
 models.a_pie=S(s=>{s.cone(0,.08,0,.3,.22,.14,[.78,.55,.24],0,0,10).cone(0,.17,0,.24,.27,.05,[.62,.20,.12],0,0,10);for(const r of [0,1.571])s.box(0,.2,0,.5,.03,.07,[.86,.64,.32],0,r);});
 models.a_burnt=S(s=>{s.cone(0,.08,0,.3,.22,.14,[.13,.11,.10],0,0,10).cone(0,.17,0,.24,.27,.05,[.30,.10,.05],0,0,10);for(const r of [0,1.571])s.box(0,.2,0,.5,.03,.07,[.08,.07,.07],0,r);});
 models.a_vial=S(s=>{s.ball(0,.14,0,.15,.15,.15,[.32,.72,.18]).cone(0,.33,0,.05,.06,.14,[.80,.86,.88]).box(0,.42,0,.08,.06,.08,WOOD);});
 models.a_puff=S(s=>{for(let i=0;i<7;i++){const a=i*.9;s.ball(Math.sin(a)*.6,.22+(i%3)*.16,Math.cos(a)*.6,.34,.24,.34,i&1?[.30,.62,.16]:[.40,.72,.22]);}});
 models.a_anvil=S(s=>{s.box(0,.12,0,.5,.24,.4,DARK).box(0,.34,0,.3,.24,.26,IRON).box(0,.56,0,.5,.22,.36,IRON).cone(.42,.58,0,.0,.12,.36,IRON,0,-1.571,5);});
 GEMS.forEach((c,i)=>{models["a_gem"+i]=S(s=>{s.add(new T.OctahedronGeometry(.2),c,new T.Matrix4().makeScale(.85,1.2,.85));});});
 ELEM.forEach(([,c],i)=>{models["a_rune"+i]=S(s=>{s.cone(0,0,0,.24,.24,.12,[.66,.64,.60],1.571,0,9).box(0,0,.05,.16,.24,.08,c,0,0,.785).box(0,0,-.05,.16,.24,.08,c,0,0,.785);});});
 models.a_dummy=S(s=>{s.box(0,.5,0,.1,1,.1,WOOD).box(0,.95,0,.9,.09,.09,WOOD).ball(0,.98,0,.22,.32,.17,[.78,.66,.36]).ball(0,1.42,0,.15,.17,.15,[.84,.74,.46]).box(0,.03,0,.7,.06,.12,WOOD).box(0,.03,0,.12,.06,.7,WOOD).box(0,1.42,.14,.16,.03,.02,[.6,.1,.08]);});
 models.a_mark=S(s=>{s.cone(0,0,0,.2,0,.3,[.80,.08,.05],0,0,4).cone(0,.21,0,0,.2,.12,[1,.35,.2],0,0,4);});
 models.a_flame=S(s=>{for(const [x,z,h,c] of [[0,0,.62,[.98,.58,.10]],[.15,.08,.42,[.94,.32,.06]],[-.14,.1,.46,[.96,.40,.08]],[.02,-.15,.38,[.90,.24,.05]],[0,.04,.3,[1,.86,.35]]])s.cone(x,h/2,z,0,.12,h,c,0,0,5);for(const r of [.5,2.1])s.box(0,.04,0,.5,.08,.09,[.24,.15,.09],0,r);});}
// How much harder an ability hits at level 5 (level 1 is always x1, it grows evenly in between).
const POW={whirl:2.1,burst:1.7,wood:1.65,fish:3,rush:3.8,burn:2.6,mine:2,farm:2.8,hunt:1.6,pocket:2.8,cook:2.6,herb:2.3,smith:2,gems:1.5,rune:1.9,dummy:3,thrall:1.8};
// ---------- the abilities. A: what game.js lends out
export function abilities(A){const g=()=>A.G,u=k=>A.G.ups[k]||0,sp=()=>A.G.s.spell;let st=null;
 const fresh=()=>({axes:[],harps:[],flames:[],rocks:[],vines:[],traps:[],food:[],clouds:[],vials:[],anvils:[],gems:[],runes:[],thralls:[],bursts:[],dummy:null,spin:0,lx:0,lz:0,gone:0,cd:{},mark:null});
 const live=()=>A.G.E.filter(e=>!e.dead),d2=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),near=(o,r)=>live().filter(e=>d2(e,o)<r+e.r);
 const rdy=(k,cd,dt)=>{if(!u(k))return false;st.cd[k]=(st.cd[k]??1)-dt;if(st.cd[k]>0)return false;st.cd[k]=cd;return true;},wait=k=>{st.cd[k]=.4;};
 const stun=(e,t)=>{if(e.boss)t*=.15;e.fr=Math.max(e.fr,t);e.stn=A.G.time+t;};
 // the middle of the busiest spot in reach
 const crowd=(r,w)=>{const L=near(A.G,r);if(!L.length)return null;let b=null,n=-1;for(let i=0;i<Math.min(9,L.length);i++){const e=pick(L),c=L.reduce((a,q)=>a+(d2(q,e)<w?1:0),0);if(c>n){n=c;b=e;}}return b;};
 const O={
  reset(){shapes();st=fresh();},get st(){return st;},
  // your weapon hit something
  struck(e){const l=u("bleed");if(!l||e.dead)return;const d=A.G.s.dmg*(.05+.035*l);e.bl??=[];e.bl.push({t:3,d});if(e.bl.length>3)e.bl.shift();},
  died(e){const l=u("burst");if(st.mark?.e===e)O.reap(e);if(!l||e.boss)return;const depth=(e.byBurst||0);if(depth>=(u("burstChain")?6:1))return;if(Math.random()<.25+.12*l)st.bursts.push({x:e.x,z:e.z,t:.14,l,depth:depth+1,hp:e.max});},
  reap(e){st.mark=null;st.cd.mark=Math.min(st.cd.mark??0,1.2);if(u("markReap")){const G=A.G;G.hp=Math.min(G.s.maxhp,G.hp+G.s.maxhp*.06);G.spec=Math.min(100,G.spec+12);}},
  more(e){return st.mark?.e===e?1.25+.15*u("mark"):1;},// extra damage on the marked enemy
  step(dt){const G=A.G,W=A.W,L=u,m=sp();let P=1;const on=k=>{P=1+(POW[k]-1)*Math.max(0,L(k)-1)/4;};const H=(e,d,o={})=>A.hurt(e,d*m*P,o);
   // whirlwind
   on("whirl");   if(rdy("whirl",7.5-.5*L("whirl"),dt)){if(near(G,4).length){st.spin=1.5+.12*L("whirl");st.tick=0;sfx("swing",.7,.7);}else wait("whirl");}
   if(st.spin>0){st.spin-=dt;st.tick-=dt;G.pl.spin=(G.pl.spin||0)+dt*17;const r=2.4+.26*L("whirl");if(L("whirlPull"))for(const e of near(G,r+2.5))if(!e.boss){const q=d2(e,G)||1;if(q>1.2){e.kx+=(G.x-e.x)/q*26*dt;e.kz+=(G.z-e.z)/q*26*dt;}}if(st.tick<=0){st.tick=.22;G.waves.push({x:G.x,z:G.z,t:.05,r,c:[.92,.92,.85]});sfx("swing",.3,rnd(.8,1.1));for(const e of near(G,r))H(e,5+2.6*L("whirl"),{kb:L("whirlPull")?0:1});}if(st.spin<=0)G.pl.spin=0;}
   // bleeding
   for(const e of G.E){if(!e.bl?.length||e.dead)continue;e.blT=(e.blT??.5)-dt;for(const b of e.bl)b.t-=dt;if(e.blT<=0){e.blT=.5;let d=0;for(const b of e.bl)d+=b.d;if(L("bleedSlow"))e.slow=Math.max(e.slow,.7);A.hurt(e,d*1.0,{dot:1});}e.bl=e.bl.filter(b=>b.t>0);}
   // explode on death
   on("burst");   for(const b of st.bursts){b.t-=dt;if(b.t>0)continue;b.done=true;const r=1.8+.22*b.l;A.fx("fxBlood",b.x,b.z,r/1.7);sfx("bSlam",.25,1.6);for(const e of near(b,r)){e.byBurst=b.depth;H(e,9+8*b.l+Math.min(60,b.hp*.1),{kb:3});if(!e.dead)e.byBurst=0;}}st.bursts=st.bursts.filter(b=>!b.done);
   // woodcutting
   on("wood");   if(rdy("wood",3.6-.22*L("wood"),dt)){const e=pick(near(G,9).concat())??null;if(e){const a=Math.atan2(e.x-G.x,e.z-G.z);for(const k of L("woodTwin")?[0,Math.PI]:[0])st.axes.push({a:a+k,t:0,x:G.x,z:G.z,ox:G.x,oz:G.z,hit:new Set(),back:false});sfx("axe",.45,.8);}else wait("wood");}
   for(const q of st.axes){q.t+=dt;if(!q.back){q.x+=Math.sin(q.a)*15*dt;q.z+=Math.cos(q.a)*15*dt;if(q.t>.62){q.back=true;q.hit.clear();}}else{const l=d2(q,G);if(l<.7||q.t>4){q.done=true;continue;}const v=Math.min(l,17*dt);q.x+=(G.x-q.x)/l*v;q.z+=(G.z-q.z)/l*v;}for(const e of near(q,.65+.12*L("wood")))if(!q.hit.has(e)){q.hit.add(e);H(e,11+7*L("wood"),{kb:1});}}st.axes=st.axes.filter(q=>!q.done);
   // fishing
   on("fish");   if(rdy("fish",6.4-.4*L("fish"),dt)){const c=near(G,14).filter(e=>d2(e,G)>3&&W.clear(G.x,G.z,e.x,e.z,Math.min(13.9,d2(e,G)))).sort((a,b)=>(b.boss?99:0)+b.hp-(a.boss?99:0)-a.hp).slice(0,1+L("fish"));if(c.length){for(const e of c)st.harps.push({e,t:0,x:G.x,z:G.z,on:false});sfx("swing",.5,.6);}else wait("fish");}
   for(const q of st.harps){q.t+=dt;const e=q.e;if(e.dead||q.t>2.2){q.done=true;continue;}if(!q.on){const l=d2(q,e)||.01,v=24*dt;q.yaw=Math.atan2(e.x-q.x,e.z-q.z);if(l<=v+e.r){q.on=true;q.x=e.x;q.z=e.z;H(e,24+17*L("fish"));stun(e,.9);if(L("fishFood"))G.hp=Math.min(G.s.maxhp,G.hp+3);if(e.boss||e.dead)q.done=true;}else{q.x+=(e.x-q.x)/l*v;q.z+=(e.z-q.z)/l*v;}}else{const l=d2(e,G);if(l<1.5+e.r){q.done=true;continue;}const v=Math.min(l,15*dt),ox=e.x,oz=e.z;e.x+=(G.x-e.x)/l*v;e.z+=(G.z-e.z)/l*v;W.collide(e,Math.min(.45,e.r));e.y=W.height(e.x,e.z);if(Math.hypot(e.x-ox,e.z-oz)<v*.2)q.done=true;q.x=e.x;q.z=e.z;}}st.harps=st.harps.filter(q=>!q.done);
   // agility: the dash is a weapon
   on("rush");   if(L("rush")){if(G.dash>0){st.rush??=new Set();for(const e of near(G,1.15))if(!st.rush.has(e)){st.rush.add(e);H(e,14+13*L("rush"),{kb:7});if(L("rushMark"))G.dashT-=.3;}}else st.rush=null;}
   // firemaking
   on("burn");   if(L("burn")){const q=Math.hypot(G.x-st.lx,G.z-st.lz);if(q>1.15){if(q<6)st.flames.push({x:st.lx,z:st.lz,t:(3+.35*L("burn"))*(L("burnLong")?1.8:1),a:rnd(6.28),n:0});st.lx=G.x;st.lz=G.z;if(st.flames.length>30)st.flames.shift();}}
   st.ft=(st.ft??0)-dt;for(const f of st.flames)f.t-=dt;st.flames=st.flames.filter(f=>f.t>0);if(st.ft<=0&&st.flames.length){st.ft=.4;for(const e of live())if(st.flames.some(f=>Math.abs(f.x-e.x)<2&&d2(f,e)<.75+e.r))H(e,3+2.4*L("burn"),{dot:1});}
   // mining
   on("mine");   if(rdy("mine",5.8-.35*L("mine"),dt)){const c=near(G,11);if(c.length){for(let i=0;i<2+L("mine");i++){const e=pick(c);st.rocks.push({x:e.x+rnd(-.5,.5),z:e.z+rnd(-.5,.5),t:-i*.11,a:rnd(6.28)});}}else wait("mine");}
   for(const q of st.rocks){q.t+=dt;if(q.t<.6)continue;q.done=true;A.fx("fxBandosH",q.x,q.z,.6);sfx("bStep",.35,rnd(.9,1.2));for(const e of near(q,1.25+.1*L("mine"))){H(e,14+8*L("mine"));stun(e,.7+.08*L("mine"));}if(L("mineOre")&&Math.random()<.5)G.orbs.push(A.orb("coin",q.x,q.z,4));}st.rocks=st.rocks.filter(q=>!q.done);
   // farming
   on("farm");   if(rdy("farm",7.4-.4*L("farm"),dt)){const e=crowd(12,2.5);if(e){st.vines.push({x:e.x,z:e.z,t:3+.15*L("farm"),n:0,r:1.9+.25*L("farm"),a:rnd(6.28)});sfx("bones",.6,.7);}else wait("farm");}
   for(const q of st.vines){q.t-=dt;q.n-=dt;q.age=(q.age??0)+dt;if(q.n<=0){q.n=.5;for(const e of near(q,q.r)){H(e,4+2.6*L("farm"),{dot:1});stun(e,.6);if(e.dead&&L("farmCrop")&&Math.random()<.2)G.orbs.push(A.orb("snack",e.x,e.z,8));}}}st.vines=st.vines.filter(q=>q.t>0);
   // hunter
   on("hunt");   if(rdy("hunt",4.4-.3*L("hunt"),dt)){if(st.traps.length<2+L("hunt")&&!st.traps.some(q=>d2(q,G)<2)){st.traps.push({x:G.x,z:G.z,t:28,arm:.5});sfx("click",.5,.7);}else wait("hunt");}
   for(const q of st.traps){q.t-=dt;q.arm-=dt;if(q.t<=0){q.done=true;continue;}if(q.arm>0||!near(q,.55).length)continue;q.done=true;const b=L("huntChin"),r=(b?2.2:1)+.16*L("hunt");sfx(b?"cannon":"block",.45);A.fx(b?"fxFireH":"fxBandosH",q.x,q.z,b?1.4:.6);for(const e of near(q,r)){H(e,26+18*L("hunt"));stun(e,1.4);}}st.traps=st.traps.filter(q=>!q.done);
   // pickpocket
   on("pocket");   if(rdy("pocket",5.2-.3*L("pocket"),dt)){const c=near(G,4).sort((a,b)=>d2(a,G)-d2(b,G)).slice(0,(L("pocketGang")?3:1)+Math.floor(L("pocket")/2));if(c.length){for(const e of c){H(e,22+15*L("pocket"));stun(e,1.1+.15*L("pocket"));const n=Math.round((3+2*L("pocket"))*G.s.gold);G.gold+=n;G.txt.push({x:e.x,y:e.y+1.6,z:e.z,w:`+${n} coins`,t:0});}sfx("coins",.5);}else wait("pocket");}
   // cooking
   on("cook");   if(rdy("cook",9-.6*L("cook"),dt)){const e=Math.random()<.5&&crowd(9,2.5);if(e)st.food.push({x:G.x,z:G.z,tx:e.x,tz:e.z,sx:G.x,sz:G.z,t:0});else G.orbs.push(A.orb("snack",G.x+rnd(-2,2),G.z+rnd(-2,2),(7+2*L("cook"))*(L("cookGlove")?1.5:1)));sfx("pickup",.4,.7);}
   for(const q of st.food){q.t+=dt;const k=Math.min(1,q.t/.6);q.x=q.sx+(q.tx-q.sx)*k;q.z=q.sz+(q.tz-q.sz)*k;q.h=Math.sin(k*Math.PI)*2;if(q.t<1.05)continue;q.done=true;const r=(L("cookGlove")?3.3:2.3);A.fx("fxFireH",q.x,q.z,r/1.6);sfx("fireHit",.5);for(const e of near(q,r))H(e,34+22*L("cook"),{kb:5});}st.food=st.food.filter(q=>!q.done);
   // herblore
   on("herb");   if(rdy("herb",6.6-.35*L("herb"),dt)){const e=crowd(11,2.5);if(e)st.vials.push({sx:G.x,sz:G.z,tx:e.x,tz:e.z,x:G.x,z:G.z,t:0});else wait("herb");}
   for(const q of st.vials){q.t+=dt;const k=Math.min(1,q.t/.55);q.x=q.sx+(q.tx-q.sx)*k;q.z=q.sz+(q.tz-q.sz)*k;q.h=Math.sin(k*Math.PI)*1.9;if(k===1){q.done=true;sfx("iceHit",.35,1.6);st.clouds.push({x:q.x,z:q.z,t:4,n:0,r:1.9+.26*L("herb"),a:rnd(6.28)});}}st.vials=st.vials.filter(q=>!q.done);
   for(const q of st.clouds){q.t-=dt;q.n-=dt;if(q.n<=0){q.n=.5;for(const e of near(q,q.r)){H(e,3+2.5*L("herb"),{dot:1});if(L("herbWeak"))e.weak=Math.max(e.weak,1);}}}st.clouds=st.clouds.filter(q=>q.t>0);
   // smithing
   on("smith");   if(rdy("smith",6.6-.4*L("smith"),dt)){const c=near(G,12).sort((a,b)=>b.hp-a.hp).slice(0,L("smithTwin")?2:1);if(c.length)for(const e of c)st.anvils.push({e,x:e.x,z:e.z,t:0});else wait("smith");}
   for(const q of st.anvils){q.t+=dt;if(!q.e.dead&&q.t<.4){q.x=q.e.x;q.z=q.e.z;}if(q.t>=.55&&!q.hit){q.hit=true;A.fx("fxBandosH",q.x,q.z,.9);sfx("cannon",.4,.7);G.shake=Math.min(1,G.shake+.15);for(const e of near(q,1.1+.2*L("smith"))){H(e,36+26*L("smith"));e.weak=Math.max(e.weak,4);}}}st.anvils=st.anvils.filter(q=>q.t<1.2);
   // crafting: gems that circle you
   on("gems");   if(L("gems")){const n=2+L("gems");while(st.gems.length<n)st.gems.push({w:0});st.ga=(st.ga??0)+dt*2.6;st.gems.forEach((q,i)=>{const a=st.ga+i*6.2832/st.gems.length;q.x=G.x+Math.sin(a)*2;q.z=G.z+Math.cos(a)*2;if(q.w>0){q.w-=dt;return;}const c=near(q,.4);if(!c.length)return;q.w=2.7-.16*L("gems");A.fx("fxStrike",q.x,q.z,.35);sfx("iceHit",.2,2);for(const e of L("gemsWide")?near(q,1.6):[c[0]])H(e,13+7*L("gems"),{kb:2});});}
   // runecraft
   on("rune");   if(rdy("rune",2.7-.16*L("rune"),dt)){const c=near(G,13);if(c.length)for(let i=0;i<(L("runeTwin")?2:1);i++)st.runes.push({k:Math.random()*4|0,e:pick(c),x:G.x,z:G.z,t:0});else wait("rune");}
   for(const q of st.runes){q.t+=dt;const e=q.e;if(q.t>2||(e.dead&&!(q.e=near(q,6)[0]))){q.done=true;continue;}const l=d2(q,q.e)||.01,v=15*dt;q.a=Math.atan2(q.e.x-q.x,q.e.z-q.z);if(l>v+q.e.r){q.x+=(q.e.x-q.x)/l*v;q.z+=(q.e.z-q.z)/l*v;continue;}q.done=true;const d=13+8*L("rune"),R=1.5+.18*L("rune");if(q.k===1){A.fx("fxFireH",q.x,q.z,1);for(const o of near(q,R))H(o,d);}else if(q.k===2){for(const o of near(q,R))H(o,d*.8,{kb:15});G.waves.push({x:q.x,z:q.z,t:0,r:1.9,c:[.9,.95,1]});}else if(q.k===0){A.fx("fxIce",q.x,q.z,.7);for(const o of near(q,R*.75))H(o,d*1.1,{slow:3});}else{A.fx("fxBandosH",q.x,q.z,.6);for(const o of near(q,R*.75)){H(o,d*1.1);stun(o,1.2);};}sfx("fireHit",.2,1.3);}st.runes=st.runes.filter(q=>!q.done);
   // construction: a training dummy that draws the enemies
   on("dummy");   if(rdy("dummy",15-.6*L("dummy"),dt)){if(near(G,8).length){const p=W.near(G.x-Math.sin(G.mv)*2.5,G.z-Math.cos(G.mv)*2.5)??G;st.dummy={x:p.x,z:p.z,t:3.5+.5*L("dummy"),a:G.yaw};sfx("door",.6);}else wait("dummy");}
   if(st.dummy){const q=st.dummy;q.t-=dt;if(q.t<=0){st.dummy=null;const r=2.4+.1*L("dummy");A.fx(L("dummyFire")?"fxFireH":"fxBandosH",q.x,q.z,1.5);sfx("bSlam",.5);for(const e of near(q,L("dummyFire")?r*1.4:r))H(e,(30+22*L("dummy"))*(L("dummyFire")?1.5:1),{kb:4});}}
   // slayer's mark
   if(st.mark&&(st.mark.e.dead||(st.mark.t-=dt)<=0))st.mark=null;if(!st.mark&&rdy("mark",3.5,dt)){const c=near(G,13).sort((a,b)=>b.hp-a.hp)[0];if(c){st.mark={e:c,t:10};}else wait("mark");}
   // thralls
   on("thrall");   const n=L("thrall")?1+Math.floor(L("thrall")/2):0;while(st.thralls.length<n)st.thralls.push({x:G.x,z:G.z,yaw:0,cd:.5,ct:rnd(2),clip:"idle",at:0,k:st.thralls.length});
   for(const q of st.thralls){q.cd-=dt;q.ct+=dt;if(Math.hypot(q.x-G.x,q.z-G.z)>15){q.x=G.x;q.z=G.z;}let e=q.e&&!q.e.dead&&d2(q.e,G)<10?q.e:null;if(!e)e=q.e=near(G,8).sort((a,b)=>d2(a,q)-d2(b,q))[0];if(q.at>0){q.at-=dt;if(q.at<=0)q.clip="idle";continue;}const a=G.yaw+[-.9,.9,3.1][q.k%3],tx=e?e.x:G.x+Math.sin(a)*1.6,tz=e?e.z:G.z+Math.cos(a)*1.6,l=Math.hypot(tx-q.x,tz-q.z),re=e?e.r+.8:.3;if(l>re){A.W.dir(q.x,q.z,tx,tz,DIR);const far=l>9||!A.W.clear(q.x,q.z,tx,tz,Math.min(13,l)),dx=(tx-q.x)/l,dz=(tz-q.z)/l,v=Math.min(l,7.2*dt);q.x+=dx*v;q.z+=dz*v;if(!far)A.W.collide(q,.3);q.yaw+=angd(Math.atan2(dx,dz),q.yaw)*Math.min(1,dt*10);if(q.clip!=="walk"){q.clip="walk";q.ct=0;}}else if(e){q.yaw=Math.atan2(e.x-q.x,e.z-q.z);if(q.cd<=0){q.cd=1.4;q.clip="attack";q.ct=0;q.at=.6;H(e,10+7*L("thrall"));if(L("thrallHeal"))G.hp=Math.min(G.s.maxhp,G.hp+2);sfx("smack",.15);}else if(q.clip!=="idle"){q.clip="idle";q.ct=0;}}else if(q.clip!=="idle"){q.clip="idle";q.ct=0;}}
  },
  // enemies near the dummy go for it instead of you
  lure(e,dt){const q=st?.dummy;if(!q||e.boss||e.act)return null;const l=d2(q,e);return l<8.5?{dx:q.x-e.x,dz:q.z-e.z,l}:null;},
  draw(){if(!st)return;const G=A.G,y=(x,z)=>A.W.height(x,z),D=(m,x,h,z,yaw=0,scale=1,o={})=>models[m].draw({x,y:h,z,yaw,scale,clip:"idle",t:0,...o}),t=G.time;
   for(const q of st.axes)D("a_axe",q.x,y(q.x,q.z)+.8,q.z,t*22,1.1+.16*u("wood"));for(const q of st.harps)D("a_harp",q.x,y(q.x,q.z)+.9,q.z,q.yaw??0,1.2);for(const q of st.flames)D("a_flame",q.x,y(q.x,q.z),q.z,q.a+Math.floor(t*9)*.7,Math.min(1,q.t*2)*(.95+.15*Math.sin(t*13+q.a)));
   for(const q of st.rocks)if(q.t>0){D("a_rock",q.x,y(q.x,q.z)+.3+(1-q.t/.6)*9,q.z,q.a+t*4,.9+.1*u("mine"));A.spot(q.x,q.z,1.2*q.t/.6);}for(const q of st.vines){const k=Math.min(1,q.age*4,q.t*3);for(let i=0;i<7;i++){const a=q.a+i*.898*(i?1:0),r=i?q.r*.68:0;D("a_vine",q.x+Math.sin(i*1.047)*r,y(q.x,q.z)-.02,q.z+Math.cos(i*1.047)*r,a,k*(1+.05*Math.sin(t*4+i)));}}
   for(const q of st.traps)D("a_trap",q.x,y(q.x,q.z)+.02,q.z);for(const q of st.food)D("a_burnt",q.x,y(q.x,q.z)+.1+q.h,q.z,t*6,1.2+(q.t>.6?.25*Math.sin(t*40):0));for(const q of st.vials)D("a_vial",q.x,y(q.x,q.z)+.6+q.h,q.z,t*9,1.4);for(const q of st.clouds){for(let i=0;i<4;i++)D("a_puff",q.x+Math.sin(q.a+i*1.571+t*.3)*q.r*.5,y(q.x,q.z)+.05+.08*Math.sin(t*2+i),q.z+Math.cos(q.a+i*1.571+t*.3)*q.r*.5,t*.5+i,q.r*.42*Math.min(1,q.t*2),{alpha:.42});}
   for(const q of st.anvils)D("a_anvil",q.x,y(q.x,q.z)+Math.max(0,(1-q.t/.55)*8),q.z,.6,1+.16*u("smith"));st.gems.forEach((q,i)=>{if(q.w<=0&&q.x!==undefined&&u("gems"))D("a_gem"+i%4,q.x,G.y+.95+.08*Math.sin(t*4+i),q.z,t*3,1.1);});for(const q of st.runes)D("a_rune"+q.k,q.x,y(q.x,q.z)+.95,q.z,t*8,1.1);
   if(st.dummy){const q=st.dummy;D("a_dummy",q.x,y(q.x,q.z),q.z,q.a+.12*Math.sin(t*15),1.15);}
   if(st.mark&&!st.mark.e.dead){const e=st.mark.e;D("a_mark",e.x,e.y+e.top*e.sc+.55+.08*Math.sin(t*5),e.z,t*3,1.2);}
   for(const q of st.thralls){const m=models[q.k?"ankou":"skeleton"];if(m){const c=q.clip==="attack"?(q.k?"human_unarmedpunch":"skeleton_update_attack_sword"):q.clip;m.draw({x:q.x,y:y(q.x,q.z),z:q.z,yaw:q.yaw,scale:.92,clip:c,t:q.ct,loop:q.clip!=="attack",fl:[.35,.95,.75,.45],alpha:.8});}}
  }};return O;}
const DIR={x:0,z:0};
// ---------- pictures: small pixel drawings, one letter per colour
const PAL={k:"#17110b",w:"#f2efe4",g:"#9a9a9c",d:"#5a5a60",b:"#7a4d22",B:"#a87034",r:"#c8201a",R:"#ff5a40",o:"#ff8a18",y:"#ffd83c",n:"#2f7a22",N:"#62c234",c:"#3c9ae8",C:"#a8dcff",p:"#8a3cc0",s:"#d8b070",t:"#e8c890"};
const ART={
whirl:["....kkkkkk....","..kkwwwwwwkk..",".kwwkkkkkkwwk.",".kwk......kwk.","kwk..kkkk..kwk","kwk.kwwwwk.kk.","kwk.kwkkwwk...","kwk.kk.kkwk...",".kwk....kwk..k",".kwwkkkkwwk.kw","..kkwwwwkk.kwk","....kkkkkkkwwk","......kwwwwkk.",".......kkkk..."],
bleed:["......kk......",".....krrk.....",".....krrk.....","....krrrrk....","....krRrrk....","...krRrrrrk...","...krRrrrrk...","..krRrrrrrrk..","..krRrrrrrrk..","..krrRrrrrrk..","..krrrrrrrrk..","...krrrrrrk...","....kkrrkk....","......kk......"],
burst:["k.....kk.....k",".kk..kyyk..kk.",".kokkkyykkkok.","..koookyoook..","..kooyyyyook..",".kkoywwwwyokk.","kyyyywkkwyyyyk","kyyyywkkwyyyyk",".kkoywwwwyokk.","..kooyyyyook..","..kooookoook..",".kokkkyykkkok.",".kk..kyyk..kk.","k.....kk.....k"],
wood:["....kkkk......","...kggggkk....","..kgwwgggk.kk.","..kgwggggkkBk.","..kggggggkBbk.","...kkgggkBbk..",".....kgkBbk...","......kBbk....",".....kBbk.....","....kBbk......","...kBbk.......","..kBbk........",".kBbk.........",".kkk.........."],
fish:["..........kkkk",".........kgwgk","........kgwggk",".......kgwgkkk","...kk.kbgkgk..","..kggkbBkkgk..","..kgkbBk.kk...","...kbBkk......","..kbBkgk......",".kbBk.kk......","kbBk..........","kBk...........","kk............",".............."],
rush:["......kkk.....",".....kwwwk....","..k..kwwwk....",".kwk..kkkkk...",".kwkkkwwwwwk..","..kwwwwwkkwwk.","...kkkwwk.kwk.","..k..kwwwk.k..",".kk.kwwkwwk...","kwwkwwk.kwwk..",".kkwwk...kwwk.","..kwk.....kwk.","..kk......kwwk","...........kk."],
burn:["......kk......",".....koyk.....","....koook.....","...koooyk.k...","..koooyyokok..","..kooyyyooook.",".koooyywyyook.",".kooyywwwyook.",".kooyywwwyook.","..kooyywyook..","kkkkooyyookkkk","kbBBkkkkkkBBbk",".kkbBBBBBBbkk.","...kkkkkkkk..."],
mine:["....kkkkkk....","..kkggggggkk..",".kgwwgggggggk.",".kwwggkgggddk.","kgwggkkkgggddk","kgggggkggBBddk","kggBBggggBBgdk","kggBBggkggggdk","kgggggkkkgddk.",".kgggdgkgddk..",".kddddggddk...","..kkddddkk....","....kkkk......",".............."],
farm:["......kkk.....",".....kNNNk....","....kNNnNk....","kkk.kNnNk.....","kNNkkNnk..kkk.","kNnNknk.kkNNNk",".kNnNnkkNNnNk.","..kkNnkNnnNk..","....knnnkkk...",".....knk......",".....knk......","..kkkknkkkk...",".kbBbBbBbBbk..","..kkkkkkkkk..."],
hunt:["..............","k.k..k..k..k.k","gkgkkgkkgkkgkg",".kgggggggggk..","..kgkkkkkkgk..",".kgk.kkkk.kgk.",".kgkkrRrrkkgk.",".kgkkrrrrkkgk.",".kgk.kkkk.kgk.","..kgkkkkkkgk..",".kgggggggggk..","gkgkkgkkgkkgkg","k.k..k..k..k.k",".............."],
pocket:["....kkk.......","...kyyyk......","....kkk.......","...kbBbk......","..kbBBBbk.....",".kbBBBBBbk....","kbBByyyBBbk...","kbByBBBBBbk...","kbBByyyBBbkkkk","kbBBBBByBbkyyk","kbBByyyBBbkkkk",".kbBBBBBbkkyyk","..kkkkkkk.kkkk",".............."],
cook:["...k..k..k....","..k..k..k.....","...k..k..k....","..............","...kkkkkkkk...",".kkttsttsttkk.","kttsrrtrrtsttk","ksttrrtrrttstk","kkkkkkkkkkkkkk","ksBsBsBsBsBsBk",".kBsBsBsBsBsk.","..kBsBsBsBsk..","...kkkkkkkk...",".............."],
herb:["....kkkkkk....","....kbBBbk....",".....kCCk.....",".....kCCk.....","....kCwCCk....","...kCwCCCCk...","..kNNNNNNNNk..",".kNwNNNNNnNNk.",".kNNNNyNNNnNk.",".kNNNNNNNNnNk.",".kNNyNNNNnnNk.","..kNNNNnnnNk..","...kkkkkkkk...",".............."],
smith:["..............","..kkkkkkkkkkk.","kkgwwwwwwwwggk","kggggggggggggk",".kkggggggggkk.","...kkgggdkk...",".....kgdk.....",".....kgdk.....","....kggddk....","...kgggdddk...","..kggggddddk..","..kkkkkkkkkk..","..............",".............."],
gems:["..............","...kkkkkkkk...","..kCCccccCCk..",".kCwCccccCCCk.","kCwCCccccCCcck","kkkkkkkkkkkkkk","kccCcccccCccck",".kccCccccCcck.","..kccCccCcck..","...kccCCcck...","....kccck.....",".....kck......","......k.......",".............."],
rune:["....kkkkkk....","..kkggggggkk..",".kgwggggggggk.",".kwggkrrkgggk.","kgggkrooRkgggk","kggkroyyorkggk","kggkroywyokggk","kggkroyyorkgdk","kgggkrooRkggdk",".kgggkrrkggdk.",".kggggggggddk.","..kkggddddkk..","....kkkkkk....",".............."],
dummy:["....kkkkk.....","...ktttttk....","...ktrrrtk....","...ktttttk....","kkkkkktkkkkkkk","kbBBkssskBBBbk","kkkkkstskkkkkk","....kssstk....","....kstssk....",".....kkkk.....",".....kbBk.....",".....kbBk.....","..kkkkbBkkkk..","..kbBBBBBBbk.."],
voice:["..............","..kkkkkkkkkk..",".kwwwwwwwwwwk.","kwwwwwwwwwwwwk","kwwkwwkwwkwwwk","kwwkwwkwwkwwwk","kwwwwwwwwwwwwk","kwwwwwwwwwwwwk",".kwwwwwwwwwwk.","..kkwwwkkkkk..","...kwwk.......","...kwk........","...kk.........",".............."],
sound:["......k.......",".....kk....k..","....kyk..k..k.","kkkkyyk...k.k.","kyyyyyk.k.k..k","kyyyyyk..k.k.k","kyyyyyk..k.k.k","kyyyyyk..k.k.k","kyyyyyk.k.k..k","kkkkyyk...k.k.","....kyk..k..k.",".....kk....k..","......k.......",".............."],
mute:["......k.......",".....kk.......","....kgk.......","kkkkggk.rr..rr","kgggggk.rrrrrr","kgggggk..rrrr.","kgggggk...rr..","kgggggk..rrrr.","kgggggk.rrrrrr","kkkkggk.rr..rr","....kgk.......",".....kk.......","......k.......",".............."],
music:["......kkkkkk..",".....kyyyyyyk.",".....kyyyyyyk.",".....kykkkkyk.",".....kyk..kyk.",".....kyk..kyk.",".....kyk..kyk.",".....kyk..kyk.","..kkkkyk.kkyk.",".kyyyyykkyyyk.",".kyyyyykyyyyk.",".kyyyyykyyyyk.","..kkkkk.kkkk..",".............."],
mark:["......kk......",".....krrk.....","...kkkrrkkk...","..krrrrrrrrk..",".krrkkrrkkrrk.",".krk..kk..krk.","kkrk.kwwk.krkk","rrrrkwkkwkrrrr","kkrk.kwwk.krkk",".krk..kk..krk.",".krrkkrrkkrrk.","..krrrrrrrrk..","...kkkrrkkk...",".....krrk....."],
thrall:["....kkkkkk....","...kCCCCCCk...","..kCwCCCCCCk..",".kCCCCCCCCCCk.",".kCkkCCCCkkCk.",".kCkRkCCkRkCk.",".kCCkkCCkkCCk.",".kCCCCCCCCCCk.",".kCCkCkkCkCCk.",".kCCCkCCkCCCk.",".kCCCCCCCCCCk.",".kCCkCCCCkCCk.",".kCk.kCCk.kCk.","..k...kk...k.."]};
export const pictures=IC=>{for(const k in ART){const c=document.createElement("canvas");c.width=c.height=28;const x=c.getContext("2d");ART[k].forEach((r,j)=>[...r].forEach((q,i)=>{if(PAL[q]){x.fillStyle=PAL[q];x.fillRect(i*2,j*2,2,2);}}));IC["a_"+k]=c.toDataURL();}};
