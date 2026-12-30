// What keeps paying off when you go on killing: levels up to 99, rare finds from certain monsters, pets from bosses and
// long slayer tasks. All of it is kept in G.log and travels along in the save.
import {models,need} from "./core.js";
import {BOSS} from "./data.js";
export const MAXLVL=99;
// what a level gives once every skill, ability and power-up is yours: [name, icon, text, how often you can take it]
export const MASTER={m_might:{n:"Might",i:"strength",t:"+2% damage",max:20},m_haste:{n:"Haste",i:"attack",t:"Attack 1.5% faster",max:20},m_vital:{n:"Vitality",i:"hitpoints",t:"+6 health",max:20},m_ward:{n:"Toughness",i:"defence",t:"1.5% less damage taken",max:12},m_fortune:{n:"Fortune",i:"thieving",t:"+4% coins and +4% experience",max:12}};
// monster: one in `per` kills. Real rare drops, or as close as the monster has
export const RARE={goblin:{id:"gobscroll",n:"Goblin champion scroll",from:"Goblins",t:"+3% damage",per:2500,s:{dmg:.03}},imp:{id:"impscroll",n:"Imp champion scroll",from:"Imps",t:"Move 3% faster",per:1500,s:{speed:.03}},skeleton:{id:"skelscroll",n:"Skeleton champion scroll",from:"Skeletons",t:"+15 health",per:2500,s:{hp:15}},ankou:{id:"totem",n:"Dark totem",from:"Ankou",t:"Abilities hit 5% harder",per:2000,s:{spell:.05}},hellhound:{id:"stone",n:"Smouldering stone",from:"Hellhounds",t:"Attack 4% faster",per:1500,s:{haste:.04}},runepk:{id:"pouch",n:"Rune pouch",from:"Rune PKers",t:"Abilities hit 5% harder",per:1500,s:{spell:.05}},bloodveld:{id:"heart",n:"Imbued heart",from:"Bloodvelds",t:"+3% damage",per:2000,s:{dmg:.03}}};
// one in PETP kills of the boss. They follow you around and do nothing else
const PETP=20;
export const PET={graardor:"General Graardor Jr.",kree:"Kree'arra Jr.",zilyana:"Zilyana Jr.",kril:"K'ril Tsutsaroth Jr.",jad:"TzRek-Jad",clucker:"Clucklet",cowlossus:"Calflossus",bigcheese:"The Little Cheese",coatgoblins:"One Small Man"};
const LONGMAX=25;
export function farm(A){const g=()=>A.G,log=()=>g().log_??={r:[],p:[],pet:null,long:0,k:{}};let at=null,busy=null;
 const real=()=>{const G=g();return !G.practice&&!G.carry?.test&&!G.won&&!G.over;};
 const F={
  blank:()=>({r:[],p:[],pet:null,long:0,k:{}}),
  clean(q){const o=F.blank();if(!q)return o;const ids=Object.values(RARE).map(r=>r.id);o.r=(q.r??[]).filter(k=>ids.includes(k));o.p=(q.p??[]).filter(k=>PET[k]);o.pet=o.p.includes(q.pet)?q.pet:null;o.long=Math.min(LONGMAX,q.long|0);for(const k in RARE)if(q.k?.[k])o.k[k]=q.k[k]|0;return o;},
  // the sum of everything found, for the stats
  sum(){const L=log(),o={dmg:0,speed:0,hp:0,spell:0,haste:0};for(const k in RARE)if(L.r.includes(RARE[k].id))for(const q in RARE[k].s)o[q]+=RARE[k].s[q];o.dmg+=L.long*.01;return o;},
  died(e){if(!real())return;const L=log();if(e.boss){if(e.d.champ||!PET[e.k]||L.p.includes(e.k)||Math.random()*PETP>=1)return;L.p.push(e.k);if(!L.pet)L.pet=e.k;A.tell("a_hunt",PET[e.k],"It follows you from now on. Change pets in the collection log, in the pause menu");A.fanfare();A.save();return;}
   const q=RARE[e.k];if(!q||L.r.includes(q.id))return;L.k[e.k]=(L.k[e.k]||0)+1;if(Math.random()*q.per>=(g().task?.k===e.k?3:1))return;F.give(e.k);},
  give(k){const L=log(),q=RARE[k];L.r.push(q.id);A.stats();A.tell("crown","Rare drop: "+q.n,q.t+", for good");A.banner("Rare drop",q.n);A.fanfare();A.save();},
  long(){const L=log();if(L.long>=LONGMAX)return false;L.long++;A.stats();return true;},
  get streak(){return log().long;},
  // the pet walks behind you
  draw(dt,shadow){const L=log(),k=L.pet;if(!k||g().final)return;const m=models[BOSS[k].m];if(!m){if(busy!==k){busy=k;need([BOSS[k].m]).catch(()=>{});}return;}const G=g();
   if(!at||Math.hypot(at.x-G.x,at.z-G.z)>14)at={x:G.x-Math.sin(G.yaw)*1.2,z:G.z-Math.cos(G.yaw)*1.2,yaw:G.yaw,t:0,run:false};const dx=G.x-at.x,dz=G.z-at.z,d=Math.hypot(dx,dz);at.t+=dt;if(d>2.1)at.run=true;if(d<1.4)at.run=false;
   if(at.run){const s=Math.min(d,Math.max(3,(d-1)*3.2)*dt);at.x+=dx/d*s;at.z+=dz/d*s;const w=Math.atan2(dx,dz)-at.yaw;at.yaw+=Math.atan2(Math.sin(w),Math.cos(w))*Math.min(1,dt*10);}
   const run=BOSS[k].run??"walk",clip=at.run?(m.clips[run]?run:m.clips.run?"run":"walk"):"idle";m.draw({x:at.x,y:A.W.height(at.x,at.z),z:at.z,yaw:at.yaw,scale:.8/m.top,clip,t:at.t,loop:true});shadow(at.x,at.z);},
  // the list in the pause menu
  show(box,again){const L=log(),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e;};box.innerHTML="";const row=(on,n,t,b)=>{const d=el("div",on?"on":""),s=el("span");s.append(el("b","",n),el("i","",t));d.append(s);if(b)d.append(b);box.append(d);};
   box.append(el("h3","",`Rare drops, ${L.r.length} of ${Object.keys(RARE).length}`));for(const k in RARE){const q=RARE[k],on=L.r.includes(q.id);row(on,q.n,on?q.t:`${q.t}. ${q.from}, 1 in ${q.per}. ${L.k[k]||0} killed`);}
   box.append(el("h3","",`Pets, ${L.p.length} of ${Object.keys(PET).length}`));for(const k in PET){const on=L.p.includes(k);let b;if(on){b=el("button","",L.pet===k?"Send home":"Follow me");b.onclick=()=>{L.pet=L.pet===k?null:k;at=null;A.save();again();};}row(on,on?PET[k]:"Not found yet",on?"Boss pet":`${BOSS[k].n}, 1 in ${PETP}`,b);}
   box.append(el("h3","","Long slayer tasks"));row(L.long>0,`${L.long} of ${LONGMAX} finished`,`Every fifth task is a long one. Each adds 1% damage for good, now +${L.long}%`);}
 };return F;}
