// Mod Ash: a friendly visitor in every portal stage. Nobody can hit him and nothing goes after him. He has one small job per stage, next to the main quest.
import {T,scene,vx,floorOf,jingle,sfx,angd} from "./core.js";import {Player,still,limbTo} from "./player.js";import {OWN,Sh} from "./look.js";
const RIM=[.10,.09,.09],LENS=[.88,.80,.72],SHIRT=[.13,.18,.31],DARK=[.09,.13,.23],BTN=[.86,.86,.82];
OWN.ashglasses=["bone_1",s=>{for(const e of [-1,1]){s.box(e*.036,1.437,.158,.052,.034,.008,RIM).box(e*.036,1.437,.163,.042,.024,.008,LENS).box(e*.073,1.443,.1,.007,.009,.12,RIM);}s.box(0,1.441,.16,.02,.008,.008,RIM);}];
OWN.ashshirt=["bone_3",s=>{for(const e of [-1,1])s.box(e*.045,1.285,.095,.07,.035,.03,SHIRT,.3,0,e*-.5);for(let i=0;i<4;i++)s.box(0,1.235-i*.07,.126-i*.006,.014,.014,.012,BTN);for(const e of [-1,1])s.box(e*.075,1.15,.118,.07,.075,.01,DARK);}];
// his red travel mug: black foot, lid and handle. He holds it at his chest and takes a sip now and then
const mug=()=>{const s=new Sh(),R=[.78,.13,.08],L=[.95,.36,.24],K=[.10,.10,.11];s.cone(0,-.085,0,.046,.042,.035,K,0,0,10).cone(0,.01,0,.058,.046,.165,R,0,0,10).cone(0,.108,0,.055,.062,.035,K,0,0,10).cone(0,.13,0,.04,.052,.014,K,0,0,10).box(.032,.01,.036,.018,.15,.012,L,0,.72,0);s.box(-.082,.075,0,.06,.02,.024,K).box(-.108,.02,0,.02,.12,.024,K).box(-.078,-.045,0,.05,.02,.024,K);const m=new T.Mesh(s.geo(0),still());m.frustumCulled=false;return m;};
const v=()=>new T.Vector3(),FORE=["bone_19","bone_27","bone_50","bone_51","bone_67","bone_70"],HOLD=[-.13,1.05,.27],SIP=[-.075,1.335,.225];
function reach(pl,k,m){const h=limbTo(pl.bones,"bone_18","bone_17","bone_27",["bone_17"],FORE,v().fromArray(HOLD).lerp(v().fromArray(SIP),k),new T.Vector3(-.75,-1,-.1));m.position.copy(h).add(new T.Vector3(.075,.03,.035));m.rotation.set(-k,0,0);}
const LOOK={build:0,hair:2,beard:0,torso:0,arms:0,hands:0,legs:0,feet:0,skinC:0,hairC:1,torsoC:8,legsC:11,feetC:11};
// what: what is counted. need: how much. in: seconds you have for it, after that the count starts again
const JOBS={lumbridge:{n:"Jumps",what:"jump",need:10,ask:"\"Don't mind me, I'm only visiting. I still brought a notebook. Could you jump ten times? I want to see if you come down again every time.\"",end:"Ten up, ten down. I'll write 'gravity: fine'."},
 falador:{n:"Defeated in 45 seconds",what:"kill",need:20,in:45,ask:"\"I'm counting how many of these fit on one street, and there are too many to count. Twenty fewer in forty-five seconds would help. No pressure. Some pressure.\"",end:"Lovely. Now I can see the street."},
 wilderness:{n:"Seconds without a scratch",what:"safe",need:20,ask:"\"Everyone here tells me it is impossible not to get hit. Go twenty seconds without a scratch, and I can cross that out.\"",end:"Not a scratch. I'll tell the others."},
 godwars:{n:"Attacks blocked by prayer",what:"pray",need:3,ask:"\"It's a cold place for a day out. Would you block three attacks with the right prayer? I want to know if anyone up there is listening.\"",end:"Three out of three. Somebody is listening."},
 fightcave:{n:"Steps",what:"walk",need:400,ask:"\"Hot, isn't it? I'm mapping this cave and I forgot to count my steps. Run four hundred for me, would you? Straight lines are optional.\"",end:"Four hundred. It's round, then."}};
const CHAT=["I was only going to stay five minutes.","Somebody moved a rock. I'm not saying who.","Have you tried eating something?","Two chickens is a coincidence. Three is a note.","Ooh. That's going in the notebook.","Mind the red circles. They mean it."];
export function ash(A){let npc=null,q=null;const g=()=>A.G;
 const O={clear(){npc?.dispose();npc=null;q=null;},get q(){return q;},
  place(stage,avoid){O.clear();const G=g(),J=JOBS[stage];if(!J||G.practice)return;let p=null;for(let i=0;i<40&&!p;i++){const s=A.W.spot(G.x,G.z,7,15+i*.4,20);if(s&&floorOf(s.x)===floorOf(G.x)&&avoid.every(o=>Math.hypot(o.x-s.x,o.z-s.z)>7))p=s;}if(!p)return;
   G.obj=G.obj.filter(o=>o.k!=="chest"||Math.hypot(o.x-p.x,o.z-p.z)>4);npc=new Player(scene,LOOK,{idle:"human_ready",walk:"human_walk_f",run:"human_running"},["ashglasses","ashshirt"]);npc.mug=mug();npc.root.add(npc.mug);q={J,st:"offer",x:p.x,z:p.z,yaw:0,num:0,t:0,left:0,say:"",ct:0,ci:0};},
  slain(){if(q?.st==="go"&&q.J.what==="kill")q.num++;},
  row(){if(!q||q.st==="offer"||q.st==="done")return null;return[q.J.n,q.st==="back",q.st==="back"?"":`${Math.floor(q.num)} of ${q.J.need}`,"Tell Mod Ash"];},
  dot(){return q&&q.st!=="done"?q:null;},
  near(){const G=g();return !!q&&q.st!=="done"&&Math.hypot(q.x-G.x,q.z-G.z)<2.6;},
  talk(){const G=g(),J=q.J;sfx("click",.8);q.t=0;
   if(q.st==="offer")A.ask("Mod Ash",J.ask,[["I'll do it","compass"],["Not now","run"]],i=>{if(i)return;q.st="go";q.num=0;q.left=J.in||0;q.hp=G.hp;q.fl=G.stat.flicks;q.px=G.x;q.pz=G.z;jingle([[523,.12],[784,.2]],.12);});
   else if(q.st==="go")q.say="Take your time. I have a sandwich.";
   else{q.st="done";q.say=J.end;G.stat.ash=(G.stat.ash||0)+1;for(let i=0;i<4;i++)G.orbs.push(A.orb("coin",q.x,q.z,Math.ceil(A.cost()*.15)));G.pp=G.s.maxpp;G.hp=Math.min(G.s.maxhp,G.hp+G.s.maxhp*.25);jingle([[659,.12],[784,.12],[988,.3]],.13);}},
  tick(dt,use){const G=g();if(!q)return;q.t+=dt;const d=Math.hypot(q.x-G.x,q.z-G.z);if(d<10)q.yaw+=angd(Math.atan2(G.x-q.x,G.z-q.z),q.yaw)*Math.min(1,dt*5);if(use&&O.near()&&!G.over)return O.talk();
   if(q.st!=="go"){if(d<12&&(q.ct-=dt)<=0&&q.t>6){q.ct=9;q.say=CHAT[q.ci++%CHAT.length];q.t=0;}return;}
   const J=q.J,w=J.what;if(w==="jump"){if(G.air&&!q.up)q.num++;q.up=G.air;}else if(w==="safe"){if(G.hp<q.hp-.4)q.num=0;else q.num+=dt;q.hp=G.hp;}else if(w==="pray")q.num=G.stat.flicks-q.fl;else if(w==="walk"){const s=Math.hypot(G.x-q.px,G.z-q.pz);if(s<2)q.num+=s;q.px=G.x;q.pz=G.z;}
   if(q.num>=J.need){q.num=J.need;q.st="back";sfx("pickup",1,1.1);A.banner("Mod Ash will like that","Go and tell him");}else if(J.in&&q.num>0&&(q.left-=dt)<=0){q.num=0;q.left=J.in;A.banner("Too slow","The count starts again");}},
  draw(dt,put,beam){const G=g();if(!q)return;const h=A.W.height(q.x,q.z),v=floorOf(q.x)===floorOf(G.x)&&Math.hypot(q.x-G.x,q.z-G.z)<80;npc.g.visible=v;if(!v)return;npc.g.position.set(vx(q.x),h,q.z);npc.update(dt,false,q.yaw,q.yaw,0);npc.yaw=q.yaw;{const c=G.time%7.5,k=c<.6?c/.6:c<2?1:c<2.6?(2.6-c)/.6:0;reach(npc,k*k*(3-2*k),npc.mug);}put(q.x,q.z);if(q.st==="back"&&!O.near())beam(q.x,q.z,.25,9,0x7fe0a0);},
  labels(proj,label,key){const G=g();if(!q||floorOf(q.x)!==floorOf(G.x)||Math.hypot(q.x-G.x,q.z-G.z)>24)return;const p=proj(q.x,A.W.height(q.x,q.z)+2.2,q.z);if(p.b)return;label("Mod Ash",p.x|0,(p.y|0)-18,"#8fe0a8");const s=q.t<5&&q.say||(q.st==="offer"?"Have you got a minute?":q.st==="back"?"Well? How did it go?":"");if(s)label(s,p.x|0,p.y|0);if(O.near()&&!G.near)label(`[${key}] Talk`,p.x|0,(p.y|0)+20,"#fff");}};return O;}
