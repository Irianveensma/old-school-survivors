// The final boss: the Wise Old Man. No checkpoints, and he does not stay dead the first time. Or the second.
import {T,$,U,FOG,scene,cam,models,set,diff,sfx,jingle,clamp,lerp,rnd,pick,angd} from "./core.js";import {Figure} from "./player.js";import {MID,RAD} from "./arena.js";import {speak,again} from "./music.js";import {Sh} from "./look.js";import {still} from "./player.js";
const CX=MID,CZ=-MID,TAU=Math.PI*2;
// how much of your healing works in here: all on Easy, half on Medium, nothing on Master
const HEAL=[1,.5,0];
// share of your health a mistake costs on Medium. Easy takes .7 of it, Master 1.3
const COST={pray:.8,zone:.55,line:.6,wave:.5,bullet:.4,safe:1.2},HARD=[.7,1,1.3];
// per phase: name, health, fewest seconds it lasts whatever you wear, seconds between prayer attacks, their wind-up, the speed of the patterns
export const PH=[
 {n:"The Wise Old Man",hp:15000,min:38,pray:5.2,k:.95,sp:1,look:"old",em:0x5aa8ff,tint:[1,1,1],fog:[.13,.14,.19]},
 {n:"Dionysius, Bank Robber",hp:18000,min:42,pray:4.6,k:.85,sp:1.12,look:"old",em:0xffc040,tint:[1.05,.98,.85],fog:[.17,.13,.09]},
 {n:"Dionysius, Zamorak's Debtor",hp:20000,min:46,pray:4.1,k:.75,sp:1.25,look:"zam",em:0xff4020,tint:[1,.62,.58],fog:[.14,.02,.02]},
 {n:"Dionysius, Life of the Party",hp:26000,min:60,pray:3.5,k:.68,sp:1.42,look:"party",em:0x50a8ff,tint:[.78,.82,1.12],fog:[.03,.03,.10]}];
const SAY={start:"You took your time.",harm:"Everyone thinks I am a harmless old man.",ask:"Ask the Draynor bank.",p1:"Not bad. That was my warm-up.",die0:"You... win...",up:"Dead? I learned that trick in a coffin.",p2:"Zamorak owes me a favour.",die1:"Well fought, adventurer.",stop:"Stop the credits.",hat:"I robbed a bank for this hat.",party:"Now we party.",end:"Keep the hat. You earned it.",kill:"Back to Lumbridge with you.",slow:"Too slow!",wrong:"Wrong prayer!",sit:"Sit down, youngster."};
export const LINES=Object.values(SAY);
// the three attacks that need a prayer. Each has its own pose, tune, colour on his robe, and a big sign over his head: a sword, a bow or a flame
export const CAST={melee:{clip:"human_zamorakspear_slash",c:[1,.42,.08],tune:[[196,.09],[147,.16]]},missiles:{clip:"human_bow",c:[.25,1,.2],tune:[[523,.07],[784,.07],[1047,.12]]},magic:{clip:"human_castteleport",c:[.25,.5,1],tune:[[1568,.05],[1319,.05],[1568,.05],[1319,.12]]}};
const LEAST=1.1,AFTER=.85;// seconds you always get to read a cast, and what is left after he changes his mind
export function signs(){const m=still(),R={},O=[1,.42,.08],L=[1,.78,.42],G=[.25,.9,.2],W=[.93,.95,.9],B=[.2,.42,1],C=[.62,.85,1],D=[.1,.09,.08],mk=(k,f)=>{const s=new Sh();f(s);const g=new T.Group();g.add(new T.Mesh(s.geo(0),m));g.children[0].frustumCulled=false;g.visible=false;scene.add(g);R[k]=g;};
 mk("melee",s=>{for(const [d,z,b,c] of [[.07,-.05,D,D],[0,0,O,L]]){s.box(0,.2,z,.2+d,.86+d,.05,b).box(0,.68,z,.142+d,.142+d,.05,b,0,0,.785).box(0,-.27,z,.6+d,.12+d,.07,c).box(0,-.47,z,.11+d,.34+d,.06,c);}s.box(0,.2,.03,.05,.8,.02,W);});
 mk("missiles",s=>{for(const [d,z,b,c] of [[.07,-.05,D,D],[0,0,G,W]]){for(let i=-4;i<=4;i++){const a=i*.29;s.box(Math.cos(a)*.62-.28,Math.sin(a)*.62,z,.11+d,.21+d,.06,b,0,0,a);}s.box(-.03,0,z,1.02+d,.07+d,.05,c).box(.52,0,z,.2+d,.2+d,.05,c,0,0,.785);if(!d)s.box(-.02,0,z,.025,1.12,.03,c);}});
 mk("magic",s=>{for(const [d,z,b,c] of [[.07,-.12,D,D],[0,0,B,C]]){s.ball(0,-.16,z,.4+d,.4+d,.1,b).cone(0,.36,z,.0,.31+d,.72+d,b).cone(-.27,.17,z,.0,.15+d,.5+d,b,0,.25).cone(.27,.17,z,.0,.15+d,.5+d,b,0,-.25);if(!d)s.ball(0,-.2,.1,.22,.24,.1,c).cone(0,.08,.2,0,.13,.36,c);}});return R;}
const OPEN=18.4,SLAM=14.2;// the scene before the fight, and the moment his staff hits the floor
const CINE=17,FAKE=6.2,ROLL=13.5;
const CREDITS=[["Old School Survivors",1],["",0],["Final boss",2],["The Wise Old Man",0],["Defeated by",2],["You",0],["Times he said ow",2],["None",0],["Banks robbed",2],["One",0],["Healing received",2],["None. Sorry.",0],["Cabbages harmed",2],["None",0],["Special thanks",2],["Bob the cat",0],["Party hat",2],["",0]];
export function finale(A){const g=()=>A.G;let F=null,e=null,SG=null;const wom=()=>models.wom;
 const talk=(k,d=3)=>{e.say=SAY[k];e.sayU=g().time+d;speak("wom",SAY[k]);},mult=()=>HARD[set.diff],P=()=>PH[F.ph];
 const at=(s,f)=>F.q.push({t:F.t+s,f});
 const pose=(c,rate=1,hold=false)=>{e.clip=c;e.ct=0;e.rate=rate;e.hold=hold;};
 const cast=(c="human_castwave_staff",d=.8)=>g().flicks.length||pose(c,wom().dur(c)/d);
 const free=(x,z)=>{const d=Math.hypot(x-CX,z-CZ),m=RAD-1;return d>m?[CX+(x-CX)/d*m,CZ+(z-CZ)/d*m]:[x,z];};
 // where you will be in a moment
 const ahead=s=>free(g().x+F.vx*s,g().z+F.vz*s);
 // ---------- the pieces every pattern is made of. Each one shows itself first
 const zone=(x,z,r,w,m="fxStrike")=>{if(F.Z.filter(q=>q).length>27)return;[x,z]=free(x,z);const i=F.Z.findIndex(q=>!q),o={x,z,r,w,t:0,m};i<0?F.Z.push(o):F.Z[i]=o;};
 // a line through x,z; `from` is where along the line it begins (negative: behind the point)
 const line=(x,z,a,hw,w,live=.35,o={})=>{const i=F.L.findIndex(q=>!q),l={x,z,a,hw,w,live,t:0,from:-RAD*2,...o};if(i<0){if(F.L.length<14)F.L.push(l);}else F.L[i]=l;};
 const wave=(sp=8.5)=>{const i=F.R.findIndex(q=>!q),o={x:e.x,z:e.z,r:.9,sp,d:.4};if(i<0){if(F.R.length<6)F.R.push(o);}else F.R[i]=o;sfx("bSlam",.8);cast("toa_sot_cast_b",.55);A.fx("fxBandosH",e.x,e.z,1);};
 const bullet=(a,sp,x=e.x,z=e.z,m=F.ph===2?"fxFireP":F.ph===1?"coins":"fxLight",hold=0)=>{const o=hold?.9:.3;F.B.push({x:x+Math.sin(a)*o,z:z+Math.cos(a)*o,a,sp,t:0,m,hold});};
 const safe=(n,w)=>{const L=[],G=g();for(let i=0;i<n;i++){for(let k=0;k<30;k++){const a=rnd(TAU),d=i?rnd(5,11):rnd(3.5,Math.min(9,w*4)),[x,z]=free(G.x+Math.sin(a)*d,G.z+Math.cos(a)*d);if(L.every(q=>Math.hypot(q.x-x,q.z-z)>5)&&Math.hypot(x-e.x,z-e.z)>1){L.push({x,z,r:2.1});break;}}}F.S={L,w,t:0};cast("zaros_vertical_casting",w);sfx("bDie",.6,1.6);};
 const go=(x,z)=>{[x,z]=free(x,z);A.fx("fxIceP",e.x,e.z);e.x=x;e.z=z;A.fx("fxIceP",x,z);sfx("tele",.45,1.3);};
 // from the first moment of the cast to the hit: pose, tune and sign
 const tell=q=>{const c=CAST[q.style];pose(c.clip,wom().dur(c.clip)/Math.max(.3,q.w-q.t));if(set.cues!==0)jingle(c.tune,.2);};
 const sign=()=>{const G=g(),q=F.st==="fight"&&!G.over&&!G.won&&!(diff().icon&&set.cues!==1)?G.flicks.find(q=>!q.done):null;SG??=signs();for(const k in SG)SG[k].visible=!!q&&k===q.style;if(!q)return;const o=SG[q.style],k=clamp(q.t/q.w,0,1),s=(1.15+.6*k)*(1+.35*Math.max(0,1-q.t*7));o.position.set(e.x,3.6+.08*Math.sin(G.time*9),e.z);o.quaternion.copy(cam.quaternion);o.scale.setScalar(s*Math.max(1,cam.position.distanceTo(o.position)/11));};
 const near=(a=4,b=6)=>{const G=g(),q=Math.atan2(CX-G.x,CZ-G.z)+rnd(-.9,.9),d=rnd(a,b);go(G.x+Math.sin(q)*d,G.z+Math.cos(q)*d);};
 const aim=()=>Math.atan2(g().x-e.x,g().z-e.z);
 // ---------- patterns: each returns how many seconds it takes. s is the speed of the phase
 const PAT={
  steps(s){const n=4+F.ph*2;for(let i=0;i<n;i++)at(i*.52/s,()=>{const [x,z]=ahead(.55);zone(x,z,2.1,1.05/Math.sqrt(s));if(F.ph>1)zone(x+rnd(-4,4),z+rnd(-4,4),1.7,1.15/Math.sqrt(s));if(i%2===0)cast("human_caststrike_staff",.6);});return n*.52/s+.6;},
  fan(s){const n=F.ph>1?3:2;for(let i=0;i<n;i++)at(i*1.05/s,()=>{const a=aim(),k=3+F.ph;for(let j=0;j<k;j++)line(e.x,e.z,a+(j-(k-1)/2)*(.62-.05*F.ph)*(i%2?1:1.0)+(i%2?.31:0),.55,.95/Math.sqrt(s),.3,{from:0});cast("human_caststrike_staff",.9);sfx("fireCast",.6,.7);});return n*1.05/s+.7;},
  waves(s){const n=3+(F.ph>1?1:0);for(let i=0;i<n;i++)at(.35+i*1.15/s,()=>wave(7.5+F.ph));return n*1.15/s+1.1;},
  rain(s){const n=9+F.ph*4;for(let i=0;i<n;i++)at(i*.16,()=>{const a=rnd(TAU),d=Math.sqrt(Math.random())*(RAD-1);if(i%4===0)zone(...ahead(.4),2,1.15/Math.sqrt(s),"fxFireH");else zone(CX+Math.sin(a)*d,CZ+Math.cos(a)*d,1.9,1.3/Math.sqrt(s),"fxFireH");});cast("zaros_vertical_casting",1.4);return n*.16+1.1;},
  spiral(s){go(CX,CZ);const T_=4.4,n=Math.round(T_*8),arms=F.ph>2?4:3,o=rnd(TAU),d=Math.random()<.5?1:-1;at(.7,()=>cast("nightmare_staff_special",T_));for(let i=0;i<n;i++)at(.7+i*T_/n,()=>{for(let k=0;k<arms;k++)bullet(o+k*TAU/arms+d*i*.21,4.6+.5*F.ph);if(i%4===0)sfx("coins",.25);});return T_+1.4;},
  burst(s){const n=3;for(let i=0;i<n;i++)at(.35+i*.95/s,()=>{const k=14+F.ph*2,o=aim()+(i%2?Math.PI/k:0);for(let j=0;j<k;j++)bullet(o+j*TAU/k,5.6+.5*F.ph,e.x,e.z,undefined,.4);cast("human_castwave_staff",.6);sfx("fireCast",.5,1.3);});return n*.95/s+.9;},
  comb(s){const a=rnd(TAU),n=F.ph>2?3:2;for(let i=0;i<n;i++)at(i*1.15/s,()=>{const sx=Math.cos(a),sz=-Math.sin(a),o=i%2?2.25:0;for(let j=-3;j<=3;j++){const q=j*4.5+o;if(Math.abs(q)<RAD)line(CX+sx*q,CZ+sz*q,a,1.12,1.1/Math.sqrt(s),.3);}cast("human_caststrike_staff",.9);sfx("fireCast",.6,.7);});return n*1.15/s+.7;},
  beams(s){go(CX,CZ);const n=F.ph>2?3:2,w=1.1,T_=5+F.ph*.5,o=aim()+Math.PI/n,d=Math.random()<.5?1:-1;for(let i=0;i<n;i++)line(CX,CZ,o+i*TAU/n,.5,w,T_,{from:.6,rot:d*(.52+.06*F.ph)});cast("nightmare_staff_special",T_+w);for(let i=1;i<T_-1;i+=F.ph>2?1.7:2.4)at(w+i,()=>{wave(8);g().flicks.length||pose("nightmare_staff_special",.4);});return T_+w+.4;},
  safe(s){const w=2.35/Math.sqrt(s);safe(F.ph>2?2:3,w);if(F.ph>2)at(w*.4,()=>{for(let k=0;k<10;k++)bullet(aim()+.31+k*TAU/10,5);});return w+.7;},
  half(s){const n=3;for(let i=0;i<n;i++)at(i*1.5/s,()=>{const G=g(),w=1.45/Math.sqrt(s),h=RAD/2;let q=0;// half the vault, but never more than you can run out of
   for(let k=0;k<60;k++){q=rnd(TAU);const d=(G.x-CX)*Math.cos(q)-(G.z-CZ)*Math.sin(q);if(d>.6&&d<G.s.speed*w*.62)break;}line(CX+Math.cos(q)*h,CZ-Math.sin(q)*h,q,h+.2,w,.3);cast("zaros_vertical_casting",1.1);sfx("door",.8,.6);});return n*1.5/s+.6;},
  chase(s){const n=5+F.ph;for(let i=0;i<n;i++)at(i*.62/s,()=>{near(4.5,7);const a=aim();line(e.x,e.z,a,.7,.62,.22,{from:0});cast("human_caststrike_staff",.6);});return n*.62/s+.9;}};
 const LIST=[["steps","waves","fan","rain","burst"],["chase","spiral","fan","comb","burst","steps","half"],["safe","beams","rain","burst","comb","chase","waves"],["beams","safe","spiral","comb","chase","half","burst","steps","fan"]];
 function next(){const L=LIST[F.ph].filter(k=>!F.past.includes(k)),k=F.first??pick(L);F.first=null;F.past.push(k);if(F.past.length>(F.ph?3:2))F.past.shift();if(Math.hypot(e.x-g().x,e.z-g().z)>9&&!["spiral","beams"].includes(k))near();const s=P().sp*(e.hp<e.max*.35?1.1:1);F.pt=PAT[k](s)+[.9,.6,.4,.15][F.ph];F.pat=k;
  // in the last phase a second, lighter attack runs along
  if(F.ph===3&&["comb","half","steps"].includes(k)&&Math.random()<.65)at(.8,()=>{for(let j=0;j<12;j++)bullet(aim()+.26+j*TAU/12,5.2);});if(F.ph>=2&&["rain","burst"].includes(k)&&Math.random()<.6)at(1,()=>wave(8));}
 function clear(){F.Z=[];F.L=[];F.R=[];F.B=[];F.S=null;F.q=[];g().flicks=[];g().P=[];}
 // ---------- being hit. There is a short moment of mercy between two hits
 function hit(k){const G=g();if(F.st!=="fight"||G.over||G.won)return false;if(k!=="pray"&&(G.inv>0||F.mercy>0))return false;const d=Math.round(G.s.maxhp*COST[k]*mult());F.mercy=.9;G.stat.taken+=d;F.hits.push([F.ph,F.pat,k,+F.t.toFixed(1)]);A.splat(G.x,G.y+1.1,G.z,d,1);sfx("hit",1);G.pf=.25;G.shake=Math.min(1,G.shake+.5);if(F.god){F.saved=(F.saved||0)+1;return true;}G.hp-=d;F.hp=G.hp;if(G.hp<=0){G.last=e;clear();A.over(e);talk("kill",4);pose("emote_cheer");}else if(Math.random()<.4)talk(pick(["slow","sit"]),2);return true;}
 // ---------- his health goes down no faster than the phase allows
 function take(d){if(F.st!=="fight")return 0;d=Math.min(d,F.bud);F.bud-=d;if(e.hp-d<=1){d=Math.max(0,e.hp-1);F.st="turn";F.tt=0;F.fall=true;}return d;}
 function phase(i){F.ph=i;const p=PH[i];e.hp=e.max=p.hp*(set.diff===0?.8:set.diff===2?1.2:1);F.bud=0;F.t=0;F.q=[];F.past=[];F.first=["steps","chase","safe","beams"][i];F.pt=1.6;F.fl=3.4;F.st="fight";e.d={...e.d,n:p.n};wom().set(p.look);A.W.u.em.value.setHex(p.em,T.LinearSRGBColorSpace);const G=g();F.mercy=1.2;F.hp=G.hp;A.banner(p.n,"",2400);if(i===3)A.W.paper.visible=true;}
 function fell(){const G=g();clear();F.fall=false;F.st="turn";F.tt=0;F.next=F.ph;G.shake=.8;if(F.ph===0){F.act="warm";pose("emote_cheer");talk("p1",3);}else{F.act="die";pose("human_death",1,true);talk(F.ph===3?"end":"die"+(F.ph-1),4);jingle([[523,.12],[659,.12],[784,.12],[1047,.18],[784,.12],[1047,.5]],.14);if(F.ph===3)return won();A.banner(PH[F.ph-1].n==="The Wise Old Man"?"The Wise Old Man is dead":"Dionysius is dead","The bank is safe again",4200);}}
 function won(){const G=g();F.st="won";G.won=true;G.wonT=4.6;A.banner("The Wise Old Man is dead","For real this time",4600);for(let i=0;i<8;i++)setTimeout(()=>{if(g()===G)A.fx("fxLevel",CX+rnd(-8,8),CZ+rnd(-8,8),1.2);},i*350);}
 // ---------- one step of the fight
 const O={get F(){return F;},get e(){return e;},PH,LINES,hit,
  async load(){models.wom??=await Figure.make();},
  begin(o={}){const G=g();O.end();F={ph:0,t:0,q:[],Z:[],L:[],R:[],B:[],S:null,past:[],hits:[],st:"intro",tt:0,vx:0,vz:0,mercy:0,hp:G.s.maxhp,bud:0,god:!!o.god,test:!!o.test,o};G.x=CX;G.z=CZ+8;G.yaw=0;G.pitch=.36;G.y=0;G.hp=G.s.maxhp;G.bossUp=null;
   e={k:"wiseman",d:A.BOSS.wiseman,boss:true,m:"wom",x:CX,z:CZ,y:0,yaw:0,hp:PH[0].hp,max:PH[0].hp,sp:0,r:.55,top:1.75,clip:"human_staffready",ct:0,pf:0,pw:0,atk:0,cd:0,fr:0,slow:0,weak:0,hf:0,kx:0,kz:0,sc:1.25,fl:9,rate:1,hurt:0};e.d.n=PH[0].n;G.E=[e];G.bossUp=e;F.G=G;const W=A.W;W.sink=0;W.paper.visible=false;W.u.dark.value=0;W.u.spot.value.w=0;W.u.tint.value.setRGB(...PH[0].tint,T.LinearSRGBColorSpace);W.u.em.value.setHex(PH[0].em,T.LinearSRGBColorSpace);FOG.c.setRGB(...PH[0].fog,T.LinearSRGBColorSpace);FOG.n.value=26;FOG.f.value=80;U.light.value=1;wom().set("old");wom().loose.visible=false;again("final");
   if(o.phase){W.sink=o.phase>1?12:0;phase(o.phase);}else{F.st="open";F.ct=0;O.openStage();}},
  end(){F=null;e=null;for(const k in SG)SG[k].visible=false;if(models.wom)models.wom.loose.visible=false;O.dom(false);$("#view").style.filter="";},
  // false: the game runs on. true: a scene plays, you have no control
  busy(){return!!F&&F.G===g()&&(F.st==="open"||F.st==="cine"||F.st==="roll"||F.st==="dark");},
  mood(){if(!F)return"final";return F.st==="fakeend"||F.st==="roll"||F.act==="die"&&F.st==="turn"?"village":F.st==="open"&&F.ct<SLAM||F.st==="cine"&&F.ct<HATON||F.st==="dark"?null:"final";},
  goal(){return!F||F.st==="won"?"Victory":F.st==="turn"&&F.act==="die"?"Victory":"Defeat "+PH[F.ph].n;},
  take,
  // a prayer attack lands
  impact(q,ok){const G=g();if(q.f.h)A.fx(q.f.h,G.x,G.z,1);if(ok){const dt=G.time-G.prayAt;G.stat.flicks++;G.hp=Math.min(G.s.maxhp,G.hp+(G.s.block||0)+(dt<=G.s.win?G.s.maxhp*.06:0));if(dt<=G.s.win){G.stat.perfect++;G.spec=Math.min(100,G.spec+20);G.txt.push({x:G.x,y:G.y+2,z:G.z,w:"Perfect flick!",t:0,big:1});A.fx("fxVenge",G.x,G.z,1);sfx("block",1);}else{G.txt.push({x:G.x,y:G.y+1.7,z:G.z,w:"Blocked",t:0});sfx("block",.9);}return;}G.stat.miss++;if(hit("pray")&&!G.over)talk("wrong",2);},
  step(dt){const G=g();if(!F)return;const W=A.W;
   if(!G.over)G.hp=F.hp=Math.min(G.s.maxhp,G.hp>F.hp?F.hp+(G.hp-F.hp)*HEAL[set.diff]:G.hp);F.mercy-=dt;F.vx=lerp(F.vx,(G.x-(F.px??G.x))/dt,Math.min(1,dt*7));F.vz=lerp(F.vz,(G.z-(F.pz??G.z))/dt,Math.min(1,dt*7));const d=Math.hypot(G.x-CX,G.z-CZ);if(d>RAD-.4){G.x=CX+(G.x-CX)/d*(RAD-.4);G.z=CZ+(G.z-CZ)/d*(RAD-.4);}F.px=G.x;F.pz=G.z;
   e.fr=e.slow=e.expo=e.weak=0;e.stn=0;e.kx=e.kz=0;e.hf-=dt;const p=P(),k=Math.min(1,dt*1.2);FOG.c.r=lerp(FOG.c.r,p.fog[0],k);FOG.c.g=lerp(FOG.c.g,p.fog[1],k);FOG.c.b=lerp(FOG.c.b,p.fog[2],k);const c=W.u.tint.value;c.setRGB(lerp(c.r,p.tint[0],k),lerp(c.g,p.tint[1],k),lerp(c.b,p.tint[2],k),T.LinearSRGBColorSpace);if(F.ph>1&&W.sink<12)W.sink+=dt*(1+W.sink*1.5);
   // he looks at you, and stands still between two spells
   if(!G.won&&F.act!=="die"||F.st==="fight")e.yaw+=angd(aim(),e.yaw)*Math.min(1,dt*8);e.ct+=dt*(e.rate||1);if(!e.hold&&e.clip!=="human_staffready"&&e.ct>=wom().dur(e.clip))pose("human_staffready");
   if(F.fall)return fell();
   if(F.st==="intro"){F.tt+=dt;if(F.tt>2.6)phase(0);return;}
   if(F.st==="turn"){F.tt+=dt;if(F.act==="warm"&&F.tt>2.6){F.act=null;phase(1);}else if(F.act==="die"&&F.tt>3.6){if(F.ph===1)A.fake();else{F.st="roll";F.ct=0;O.dom(true);}}return;}
   if(F.st!=="fight"||G.over||G.won)return;
   F.t+=dt;F.bud=Math.min(F.bud+e.max/p.min*dt,e.max/p.min*1.2);for(const q of F.q)if(q.t<=F.t){q.done=true;q.f();}F.q=F.q.filter(q=>!q.done);F.pt-=dt;if(F.pt<=0)next();
   // prayer attacks run on a clock of their own, never less than three seconds apart
   F.fl-=dt;if(F.fl<=0&&!G.flicks.length){const s=pick(["melee","missiles","magic"]),f={style:s,clip:CAST[s].clip,k:Math.max(p.k,LEAST/diff().wind),h:"fxStrike"};f.p={melee:"fxKril",missiles:"arrow",magic:"fxFireP"}[f.style];f.h={melee:"fxBandosH",missiles:undefined,magic:"fxFireH"}[f.style];if(A.flickOk(f)){F.fl=p.pray*rnd(.9,1.15);A.flick(e,f);e.act=null;const q=G.flicks.at(-1);tell(q);if(F.ph===3&&set.diff>0&&Math.random()<.3)q.feint=pick(["melee","missiles","magic"].filter(s=>s!==q.style));}}
   for(const q of G.flicks)if(q.feint&&q.t>q.w*.4){const w=Math.max(q.w,q.t+AFTER);G.flickAt+=w-q.w;q.w=w;q.style=q.feint;q.feint=null;q.f={...q.f,p:{melee:"fxKril",missiles:"arrow",magic:"fxFireP"}[q.style]};A.fx("fxIceP",e.x,e.z);tell(q);}
   const air=G.y>.42;
   for(let i=0;i<F.Z.length;i++){const z=F.Z[i];if(!z)continue;z.t+=dt;if(z.t>=z.w){F.Z[i]=null;A.fx(z.m,z.x,z.z,z.r/1.9);sfx("fireHit",.35);if(Math.hypot(G.x-z.x,G.z-z.z)<z.r)hit("zone");}}
   for(let i=0;i<F.L.length;i++){const l=F.L[i];if(!l)continue;const was=l.t<l.w;l.t+=dt;if(l.t>=l.w){if(was){sfx("fireHit",.8,.7);G.shake=Math.min(1,G.shake+.15);}if(l.rot)l.a+=l.rot*dt*clamp((l.t-l.w)*1.5,0,1);const x=G.x-l.x,z=G.z-l.z,y=x*Math.sin(l.a)+z*Math.cos(l.a),o=Math.abs(x*Math.cos(l.a)-z*Math.sin(l.a));if(y>l.from&&o<l.hw+.12)hit("line");if(l.t>=l.w+l.live)F.L[i]=null;}}
   for(let i=0;i<F.R.length;i++){const r=F.R[i];if(!r)continue;if(r.d>0){r.d-=dt;continue;}r.r+=r.sp*dt;if(!air&&Math.abs(Math.hypot(G.x-r.x,G.z-r.z)-r.r)<.42)hit("wave");if(r.r>RAD*2)F.R[i]=null;}
   for(const b of F.B){if(b.hold>0){b.hold-=dt;continue;}b.t+=dt;b.x+=Math.sin(b.a)*b.sp*dt;b.z+=Math.cos(b.a)*b.sp*dt;if(Math.hypot(b.x-G.x,b.z-G.z)<.5&&G.y<1.1){b.t=99;hit("bullet");}if(Math.hypot(b.x-CX,b.z-CZ)>RAD+.5)b.t=99;}F.B=F.B.filter(b=>b.t<20);
   if(F.S){F.S.t+=dt;if(F.S.t>=F.S.w){const s=F.S;F.S=null;sfx("cannon",1);sfx("bDie",.5,1.5);G.shake=.9;for(let i=0;i<10;i++){const a=i*2.4,d=3+i;A.fx("fxFireH",CX+Math.sin(a)*d,CZ+Math.cos(a)*d,1.5);}if(!s.L.some(q=>Math.hypot(G.x-q.x,G.z-q.z)<q.r+.1)){F.mercy=0;hit("safe");}}}},
  draw(dt){if(!F)return;const G=g();A.W.show(F,dt);sign();if(F.st==="open"&&F.ct<SLAM+3)for(let i=0;i<11;i++){const a=i*2.39996,r=.9+(i%4)*.42;models.coins.draw({x:CX+Math.sin(a)*r,y:.02,z:CZ-.5+Math.cos(a)*r*.8,yaw:a*3,scale:1.5+(i%3)*.4,clip:"idle",t:0,loop:true});}for(const b of F.B)models[b.m].draw({x:b.x,y:b.m==="coins"?.65:.45,z:b.z,yaw:b.m==="coins"?G.time*6:b.a,scale:b.m==="coins"?1.1:1,clip:b.m==="coins"?"idle":"play",t:b.t,loop:true});for(const b of F.B)A.spot(b.x,b.z,.34);
   if(F.ph===2&&F.st==="fight")models.kril.draw({x:CX,y:-5.5,z:CZ-RAD-9,yaw:0,scale:3.2,clip:F.pat==="safe"||F.pat==="beams"?"godwars_zamorak_magic_attack":"idle",t:G.time,loop:true,fl:[.5,.05,.02,.45]});},
  // ---------- the fake victory screen. It is the real one, until he gets up
  fake(dt){F.ct=(F.ct??0)+dt;const t=F.ct,up=t>FAKE-2.6;if(up&&!F.up){F.up=true;F.st="fakeend";speak("wom",SAY.up);sfx("bDie",.7,1.3);const d=$("#end");d.classList.add("glitch");$("#endt").textContent="Sit?";$("#ends").textContent=SAY.up;$("#endstats").innerHTML="";}
   const k=wom(),D=k.dur("human_death");k.draw({x:0,y:0,z:-1.6,yaw:.5,scale:up?1.6:1.9,clip:"human_death",t:up?Math.max(0,D-(t-FAKE+2.6)*1.1):Math.min(D,t*1.2+.6),loop:false});if(t>=FAKE){$("#end").classList.remove("glitch");$("#end").hidden=true;F.ct=0;F.up=false;return true;}return false;},
  startFake(){F.st="fakeend";F.ct=0;F.up=false;},
  // pressing a button on the fake screen only wakes him up sooner
  poke(){if(F?.st==="fakeend"&&!F.up)F.ct=FAKE-2.6;},
  rise(){const G=g();e.x=CX;e.z=CZ-3;G.x=CX;G.z=CZ+6;G.yaw=0;F.act=null;pose("human_staffready");phase(2);talk("p2",3);sfx("bDie",1,.7);G.shake=1;},
  // ---------- credits, and the scene with the hat
  dom(on){const d=$("#cine");d.hidden=!on;$("#hud").style.visibility=on?"hidden":"";if(!on){$("#roll").hidden=true;$("#sub").textContent="";$("#skp").hidden=true;$("#ttl").hidden=true;$("#cfade").style.opacity=0;d.className="";}},
  // ---------- the scene before the fight. The first time you see all of it, after that you may skip it
  openStage(){const G=g(),W=A.W;O.dom(true);$("#cine").className="bars";$("#cfade").style.opacity=1;$("#ttl").innerHTML="<b>The Wise<br>Old Man</b><i>Draynor Village</i>";$("#skp").textContent=A.jumpKey()+" to skip";$("#skp").hidden=!set.womSeen;e.yaw=Math.PI;G.x=CX;G.z=CZ+15;G.y=0;G.vy=0;G.yaw=0;G.pl.g.visible=false;W.u.dark.value=.92;W.u.spot.value.set(0,0,4.6,1);},
  openEnd(){const G=g(),W=A.W;O.dom(false);$("#ttl").innerHTML="<b>Dionysius</b><i>The Wise Old Man</i>";$("#view").style.filter="";W.u.dark.value=0;W.u.spot.value.w=0;U.light.value=1;if(F.ct<SLAM)again("final");G.x=CX;G.z=CZ+8.5;G.yaw=0;G.pitch=.3;G.mv=G.aim=Math.PI;G.fx=[];G.shake=0;e.yaw=0;e.hold=false;pose("human_staffready");if(!set.womSeen){set.womSeen=1;A.save();}phase(0);},
  open(dt){const G=g(),W=A.W,K=wom(),was=F.ct,t=F.ct+=dt,cue=(s,f)=>{if(t>=s&&was<s)f();},line=(s,k,d)=>{cue(s,()=>{$("#sub").textContent=SAY[k];speak("wom",SAY[k]);});cue(s+d,()=>{$("#sub").textContent="";});};
   if(set.womSeen&&A.skip()||t>=OPEN)return O.openEnd();
   $("#cfade").style.opacity=t<1.6?1-t/1.6:0;let clip="human_staffready",ct=t,fl=null,yaw=Math.PI;
   for(const s of [.9,1.5,2.0,2.7,3.3])cue(s,()=>sfx("coins",.45,rnd(.85,1.1)));
   // you come in. He does not even look up
   const z=lerp(15,8.5,clamp((t-3.9)/2.9,0,1)),walk=t>3.9&&t<6.8;G.x=CX;G.z=CZ+z;G.pl.g.visible=t>3.9;G.pl.g.position.set(G.x,0,G.z);G.pl.update(dt,walk,Math.PI,Math.PI,2.3);for(let s=4.1;s<6.7;s+=.48)cue(s,()=>sfx("bStep",.3,1.5));
   line(7.1,"start",1.7);line(9.1,"harm",2.7);line(12.4,"ask",1.7);
   if(t>11.9)yaw=lerp(Math.PI,0,(k=>k*k*(3-2*k))(clamp((t-11.9)/.7,0,1)));cue(11.9,()=>sfx("swing",.6,.6));
   // the staff comes down, and the lights go on
   if(t>SLAM-.95&&t<SLAM+.7){clip="toa_sot_cast_b";ct=Math.min(K.dur(clip)-.05,(t-SLAM+.95)*1.25);}
   cue(SLAM,()=>{again("final");G.shake=1.2;sfx("cannon",1,.7);sfx("bDie",.8,.6);A.fx("fxBandosH",CX,CZ,2.6);$("#ttl").hidden=false;$("#cine").className="bars hit";for(let i=0;i<10;i++){const a=i/10*TAU;A.fx("fxStrike",CX+Math.sin(a)*4,CZ+Math.cos(a)*4,1.4);}});cue(SLAM+.55,()=>{$("#cine").className="bars";});cue(SLAM+2.1,()=>{$("#ttl").hidden=true;});
   const im=t>=SLAM&&t<SLAM+.34,ph=Math.floor((t-SLAM)/.085);$("#view").style.filter=im?(ph%2?"invert(1) grayscale(1) contrast(4)":"grayscale(1) contrast(4)"):"";
   if(t>SLAM){W.u.dark.value=Math.max(0,.92-(t-SLAM)*1.6);W.u.spot.value.w=W.u.dark.value;fl=[.35,.65,1,Math.max(0,.7-(t-SLAM)*.7)];}U.light.value=t<SLAM?.5:lerp(.5,1,clamp((t-SLAM)*1.6,0,1));
   e.clip=clip;e.ct=ct;e.hold=true;e.yaw=yaw;F.fl_=fl;for(const f of G.fx)f.t+=dt;G.fx=G.fx.filter(f=>f.t<f.d);G.shake=Math.max(0,G.shake-dt*1.8);G.time+=dt;},
  openShot(){const t=F.ct,h=1.42*e.sc,sm=(a,b)=>{const k=clamp((t-a)/(b-a),0,1);return k*k*(3-2*k);};let p,l,f=45,r=0;
   if(t<3.9){const k=sm(0,3.9);p=[CX+lerp(8,3.4,k),lerp(9,2.2,k),CZ+lerp(9,5.2,k)];l=[CX,lerp(.4,1,k),CZ];f=44;}// down from the ceiling, to a man alone with his gold
   else if(t<6.9){const z=g().z;p=[CX+1.05,.34,z+1.7];l=[CX-.15,1.15,CZ];f=48;}// at your heels
   else if(t<9){const k=sm(6.9,9);p=[CX-1.25+.2*k,h-.12,CZ-1.75];l=[CX+.42,h-.1,CZ];f=42;}// his face, you behind him
   else if(t<11.9){const k=sm(9,11.9);p=[CX-.5+.4*k,h-.18,CZ-1.75+.62*k];l=[CX,h+.0,CZ];f=lerp(40,34,k);r=.05*k;}
   else if(t<SLAM-.75){const k=sm(11.9,SLAM-.75);p=[CX+1.1-.7*k,.55+.2*k,CZ+2.7-.7*k];l=[CX,h-.12,CZ];f=44;r=-.09;}
   else if(t<SLAM){p=[CX-1.5,.3,CZ+1.7];l=[CX,h-.3,CZ];f=56;r=.12;}
   else if(t<SLAM+2.1){const k=1-(1-clamp((t-SLAM-.3)/1.6,0,1))**3;p=[CX+.05+1.4*k,h-.3-.75*k,CZ+1.5+4.2*k];l=[CX-1.25*k,h+.05-.15*k,CZ];f=38+16*k;r=.1*k;}
   else if(t<SLAM+3){const k=sm(SLAM+2.1,SLAM+3);p=[CX+8.4-.8*k,1.15,CZ+4.3];l=[CX,1.05,CZ+4.3];f=50;}// the two of you
   else{const k=sm(SLAM+3,OPEN-.1);p=[CX+.55,lerp(.8,3.4,k),CZ+lerp(10.5,13.6,k)];l=[CX,lerp(1.4,.9,k),CZ];f=lerp(44,set.fov,k);}
   return[p,l,f,r];},
  scene(dt){const G=g();if(F.st==="open")return O.open(dt);if(F.st==="roll"){F.ct+=dt;const R=$("#roll");if(R.hidden){R.hidden=false;R.innerHTML=CREDITS.map(([t,k])=>`<p class="r${k}">${t||"&nbsp;"}</p>`).join("");}$("#cfade").style.opacity=Math.min(1,F.ct/1.2);const stop=ROLL-2.4,q=Math.min(F.ct,stop);R.style.transform=`translateY(${(innerHeight-(q-1)*(innerHeight*.5+R.offsetHeight)/(stop-1)).toFixed(0)}px)`;if(F.ct>=stop&&!F.up){F.up=true;sfx("prayOff",1,.5);sfx("smack",1,.5);speak("wom",SAY.stop);R.classList.add("stop");$("#sub").textContent=SAY.stop;}if(F.ct>=ROLL){F.up=false;R.hidden=true;R.classList.remove("stop");$("#sub").textContent="";F.st="cine";F.ct=0;F.cue={};O.stage();}return;}
   const was=F.ct;F.ct+=dt;O.play(F.ct,was,dt);if(F.ct>=CINE){O.dom(false);F.act=null;F.st="fight";$("#view").style.filter="";G.yaw=0;G.pitch=.3;G.fovK=null;wom().loose.visible=false;pose("human_staffready");phase(3);}},
  stage(){const G=g(),W=A.W;clear();G.fx=[];e.x=CX;e.z=CZ;e.yaw=0;G.x=CX;G.z=CZ+8.5;G.y=0;G.vy=0;G.air=false;G.yaw=0;W.sink=12;W.paper.visible=true;W.u.dark.value=1;W.u.spot.value.set(0,0,4.2,1);FOG.c.setRGB(...PH[3].fog,T.LinearSRGBColorSpace);W.u.tint.value.setRGB(...PH[3].tint,T.LinearSRGBColorSpace);W.u.em.value.setHex(PH[3].em,T.LinearSRGBColorSpace);wom().set("zam");$("#cine").className="bars";},
  play(t,was,dt){const G=g(),W=A.W,H=wom().loose,K=wom(),cue=(s,f)=>{if(t>=s&&was<s)f();},sub=x=>{$("#sub").textContent=x;},D=K.dur("human_death")-.05,head=1.461*e.sc;let clip="human_death",ct=D,fl=null;
   $("#cfade").style.opacity=t<1.4?1-t/1.4:t>CINE-.5?0:0;cue(2.2,()=>{sfx("bones",.8,.6);});
   // the hat: falls slowly, turns, stops above him, and comes down
   const y=t<4.4?14:t<7.6?lerp(12,5.2,(t-4.4)/3.2):t<10?lerp(5.2,head+1.15,(t-7.6)/2.4):lerp(head+1.15,head,clamp((t-10)/(HATON-10),0,1)**2);H.visible=t>4.2&&t<HATON;H.position.set(CX,y,CZ+.06);H.scale.setScalar(e.sc);H.rotation.y=t<HATON-1?t*2.2:lerp((HATON-1)*2.2,Math.PI*8,clamp((t-HATON+1),0,1));
   cue(4.4,()=>jingle([[1047,.3],[1319,.3],[1568,.3],[2093,.8]],.08));
   // he gets up
   if(t>7.2){const u=(t-7.2)*1.15;if(u<D)ct=D-u;else{clip="human_staffready";ct=t;}}if(t>8.6&&t<HATON+.5){clip="human_castteleport";ct=Math.min(K.dur(clip)*.62,(t-8.6)*.42);}if(t>=HATON+.5&&t<HATON+2.4){clip="emote_cheer";ct=(t-HATON-.5)*1.1;}if(t>HATON+2.4){clip="human_staffready";ct=t;}
   cue(7.2,()=>sfx("bStep",.9,.6));cue(8.7,()=>{K.set("party");K.hat.visible=false;sfx("swing",.9,.8);});cue(8.9,()=>{sub(SAY.hat);speak("wom",SAY.hat);});cue(HATON-.2,()=>sub(""));
   cue(HATON,()=>{K.set("party");again("final");G.shake=1.2;sfx("cannon",1,.7);sfx("bDie",.8,.6);A.fx("fxBandosH",CX,CZ,2.6);$("#ttl").hidden=false;$("#cine").className="bars hit";for(let i=0;i<10;i++){const a=i/10*TAU;A.fx("fxStrike",CX+Math.sin(a)*4,CZ+Math.cos(a)*4,1.4);}});cue(HATON+.55,()=>{$("#cine").className="bars";});cue(HATON+2.2,()=>{$("#ttl").hidden=true;});cue(HATON+2.5,()=>{sub(SAY.party);speak("wom",SAY.party);});
   for(const s of [HATON+2.4,HATON+2.8,HATON+3.2])cue(s,()=>sfx("smack",.9,.7));
   // flashes: the picture turns inside out for a few frames
   const im=t>=HATON&&t<HATON+.34,ph=Math.floor((t-HATON)/.085);$("#view").style.filter=im?(ph%2?"invert(1) grayscale(1) contrast(4)":"grayscale(1) contrast(4)"):"";
   if(t>HATON){W.u.dark.value=Math.max(0,1-(t-HATON)*1.2);W.u.spot.value.w=W.u.dark.value;fl=[.35,.65,1,Math.max(0,.75-(t-HATON)*.6)];}
   e.clip=clip;e.ct=ct;e.hold=true;e.yaw=0;F.fl_=fl;U.light.value=t<HATON?.82:1;for(const f of G.fx)f.t+=dt;G.fx=G.fx.filter(f=>f.t<f.d);G.shake=Math.max(0,G.shake-dt*1.8);G.time+=dt;},
  flash(){if(F?.st==="cine"||F?.st==="open")return F.fl_;const q=F?.st==="fight"&&g().flicks[0];return q?[...CAST[q.style].c,.45+.2*Math.sin(g().time*18)]:null;},
  // the camera of the scene: a list of shots
  shoot(){if(F?.st!=="cine"&&F?.st!=="open")return false;const t=F.ct,s=g().shake*.12*set.shake/60,h=1.42*e.sc,sm=(a,b)=>{const k=clamp((t-a)/(b-a),0,1);return k*k*(3-2*k);};let p,l,f=45,r=0;
   if(F.st==="open")[p,l,f,r]=O.openShot();
   else if(t<4.4){const k=sm(0,4.4);p=[CX+2.8-1.2*k,.32,CZ+1.9];l=[CX-.1,.25,CZ-.4];f=40;}
   else if(t<7.2){const y=lerp(12,5.6,(t-4.4)/2.8),a=.7+(t-4.4)*.5;p=[CX+Math.sin(a)*1.5,y-.25,CZ+Math.cos(a)*1.5];l=[CX,y+.12,CZ];f=38;}
   else if(t<8.7){const k=sm(7.2,8.7);p=[CX+.9,.35+.7*k,CZ+2.3];l=[CX,.45+.95*k,CZ];f=42;}
   else if(t<10.3){const a=-1.9+sm(8.7,10.3)*2.3;p=[CX+Math.sin(a)*2.6,.5,CZ+Math.cos(a)*2.6];l=[CX,h+.25,CZ];f=50;r=.12;}
   else if(t<HATON){const k=sm(10.3,HATON);p=[CX+.25-.2*k,h-.35,CZ+1.55-.45*k];l=[CX,h+.12,CZ];f=44-8*k;r=-.08+.08*k;}
   else if(t<HATON+2.4){const k=1-(1-clamp((t-HATON-.3)/1.6,0,1))**3;p=[CX+.05+1.4*k,h-.3-.75*k,CZ+1.1+4.6*k];l=[CX-1.15*k,h+.12-.2*k,CZ];f=36+18*k;r=.1*k;}
   else if(t<HATON+2.8){p=[CX+.35,h+.02,CZ+.62];l=[CX,h+.02,CZ+.1];f=34;}
   else if(t<HATON+3.2){p=[CX-1.2,h+.35,CZ+1.1];l=[CX-.45,h+.25,CZ+.2];f=36;r=.2;}
   else if(t<HATON+3.6){p=[CX-1.1,.35,CZ+1.5];l=[CX+.1,h+.1,CZ];f=50;r=-.2;}
   else{const k=sm(HATON+3.6,CINE-.1);p=[CX+.55,lerp(.8,3.4,k),CZ+lerp(10.5,13.6,k)];l=[CX,lerp(1.4,.9,k),CZ];f=lerp(44,set.fov,k);}
   cam.position.set(p[0]+rnd(-s,s),p[1]+rnd(-s,s),p[2]+rnd(-s,s));cam.up.set(0,1,0);cam.lookAt(...l);cam.rotateZ(r);if(cam.fov!==f){cam.fov=f;cam.updateProjectionMatrix();}g().pl.g.visible=F.st==="open"?t>3.9&&(t<11.9||t>SLAM+2.1):t>HATON+3.6;return true;},
  // speed lines and the glint on his spectacles
  ink(q,w,h){const op=F?.st==="open";if(!op&&F?.st!=="cine")return;const t=F.ct,H0=op?SLAM:HATON,on=op?t>SLAM-.75&&t<SLAM||t>SLAM+.3&&t<SLAM+2.1:t>9.6&&t<HATON||t>HATON+.3&&t<HATON+3.6;if(on){const n=Math.floor(t*14);let s=n*7919%9973;const R=()=>(s=(s*7307+11)%9973)/9973,cx=w/2,cy=h*.48,m=Math.hypot(w,h)/2;q.fillStyle=t<H0?"rgba(255,255,255,.75)":"rgba(210,230,255,.6)";for(let i=0;i<46;i++){const a=R()*TAU,r=m*(.52+.3*R()),v=.006+.014*R();q.beginPath();q.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);q.lineTo(cx+Math.cos(a-v)*m*1.2,cy+Math.sin(a-v)*m*1.2);q.lineTo(cx+Math.cos(a+v)*m*1.2,cy+Math.sin(a+v)*m*1.2);q.fill();}}
   const k=op?9:t-HATON-2.45;if(k>0&&k<.35){const x=w*.56,y=h*.47,r=h*.55*Math.sin(k/.35*Math.PI);q.fillStyle="#fff";for(const [a,b] of [[r,h*.012],[h*.012,r]]){q.beginPath();q.moveTo(x-a,y);q.lineTo(x,y-b);q.lineTo(x+a,y);q.lineTo(x,y+b);q.fill();}}}};
 return O;}
const HATON=11.4;
