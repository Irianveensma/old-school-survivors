// One main quest per zone, next to the fighting: talk to somebody, find or do a few things in any order while the monsters keep coming, bring word back.
import {T,scene,vx,floorOf,lay,jingle,sfx,rnd,angd} from "./core.js";import {Player,still} from "./player.js";import {Sh} from "./look.js";import {WAY,MARK,REG} from "./open.js";
// at: place in the game's own map coordinates; in the open world the number of a landmark, or [x, y] from the middle of the region's first town. kill: monsters to defeat instead. stay: it is left standing there. hold: seconds to stay inside the ring. mob: who comes running, and how many
export const QUESTS={
 lumbridge:{n:"Cook's Assistant",who:"Cook",at:[3209,3214],look:{build:0,hair:0,beard:2,torso:4,arms:0,hands:0,legs:0,feet:0,skinC:1,hairC:1,torsoC:10,legsC:9,feetC:11},wear:["chefhat"],
  call:"The cake! The cake is ruined!",ask:"\"The Duke's birthday is today and my shelves are bare. An egg, a bucket of milk, a pot of flour. I would go myself, but have you seen what is out there?\"",yes:"I'll get them",no:"Not now",
  wait:"No cake without all three!",back:"You have everything!",end:"The Duke gets his cake. You get the first slice.",
  parts:[{n:"Egg",sh:"egg",at:[3230,3298],hold:1.5,mob:["chicken",9],do:"Reaching under the hen",ok:"Still warm"},{n:"Bucket of milk",sh:"milk",at:[3257,3270],hold:4,mob:["cow",5],do:"Milking the cow",ok:"One full bucket"},{n:"Pot of flour",sh:"flour",at:[3176,3303],hold:4,mob:["goblin",8],do:"Filling the pot",ok:"Fine white flour"}]},
 falador:{n:"The Knight's Sword",who:"Squire",at:[2970,3343],look:{build:0,hair:2,beard:0,torso:0,arms:0,hands:1,legs:0,feet:2,skinC:0,hairC:4,torsoC:9,legsC:8,feetC:11},wear:["steel_legs"],
  call:"I am in so much trouble!",ask:"\"I lost Sir Vyvin's sword in all this shouting. A smith can copy it, if I bring him a picture of it, some blurite ore, and a redberry pie. He does nothing without pie.\"",yes:"I'll help you",no:"Not now",
  wait:"Please hurry, he keeps asking!",back:"You found it all!",end:"He will never know. Thank you!",
  parts:[{n:"Redberry pie",sh:"pie",at:[2956,3371],hold:2,mob:["guest2",8],do:"Taking it off the bar",ok:"Smells good"},{n:"Picture of the sword",sh:"picture",at:[2997,3375],hold:3,mob:["blackknight",5],do:"Digging it out of the mud",ok:"A bit wet"},{n:"Blurite ore",sh:"ore",at:[2945,3335],hold:5,mob:["blackknight",6],do:"Mining",ok:"Cold and blue"}]},
 wilderness:{n:"Enter the Abyss",who:"Mage of Zamorak",at:[3200,3668],look:{build:0,hair:0,beard:3,torso:0,arms:0,hands:1,legs:0,feet:2,skinC:0,hairC:6,torsoC:2,legsC:2,feetC:11},wear:["robe_dark_legs"],
  call:"You there. You look expendable.",ask:"\"The runes come from somewhere, and I mean to know where. Take this orb to three rifts and hold it there until it hums. You will not be alone at any of them.\"",yes:"Give me the orb",no:"Not now",
  wait:"The orb is not full yet.",back:"It hums. Bring it here!",end:"So that is where they come from.",
  parts:[{n:"Rift in the graves",sh:"rift",at:[3165,3670],hold:6,mob:["skeleton",9],do:"The orb is filling",ok:"It hums",stay:1},{n:"Rift by the temple",sh:"rift",at:[3236,3636],hold:6,mob:["ankou",7],do:"The orb is filling",ok:"It hums louder",stay:1},{n:"Rift in the north",sh:"rift",at:[3200,3700],hold:6,mob:["hellhound",6],do:"The orb is filling",ok:"It is almost warm",stay:1}]},
 godwars:{n:"The Frozen Door",who:"Wounded knight",at:[2888,5303],look:{build:0,hair:1,beard:4,torso:0,arms:0,hands:1,legs:0,feet:2,skinC:1,hairC:6,torsoC:10,legsC:9,feetC:9},wear:["steel_body","steel_legs","steel_boots"],
  call:"Don't... don't let them open it.",ask:"\"There is a fifth door down here, frozen shut. Each of the four armies holds a piece of its key. Take all four pieces, and nobody gets in. Or out.\"",yes:"I'll take the key",no:"Not now",
  wait:"Four pieces. They have to have four.",back:"All four? Give them here.",end:"Then it stays shut. Good. ...Did you hear that?",
  parts:[{n:"Armadyl's piece",sh:"key",at:[2850,5310],hold:3,mob:["imp",9],do:"Prying it loose",ok:"One edge is sharp"},{n:"Bandos' piece",sh:"key",at:[2874,5340],hold:3,mob:["goblin",10],do:"Prying it loose",ok:"Somebody chewed on it"},{n:"Saradomin's piece",sh:"key",at:[2880,5281],hold:3,mob:["hellhound",5],do:"Prying it loose",ok:"Polished"},{n:"Zamorak's piece",sh:"key",at:[2910,5300],hold:3,mob:["pyrefiend",6],do:"Prying it loose",ok:"Still hot"}]},
 fightcave:{n:"The Cooling Eggs",who:"TzHaar keeper",at:[2408,5079],model:["mejkot",.62],
  call:"JalYt! Eggs go cold!",ask:"\"TzHaar come from egg. Egg must stay hot. Fight makes everyone run, nobody turns the eggs. JalYt stands with egg, turns egg, egg lives. Three eggs. Be quick.\"",yes:"I'll warm the eggs",no:"Not now",
  wait:"Eggs still cold, JalYt.",back:"Eggs are hot again!",end:"One of them will have your name.",
  parts:[{n:"Western egg",sh:"tzegg",at:[2379,5081],hold:7,mob:["tzkih",9],do:"Turning the egg",ok:"It glows again",stay:1},{n:"Northern egg",sh:"tzegg",at:[2404,5108],hold:7,mob:["tzkek",5],do:"Turning the egg",ok:"Something moves inside",stay:1},{n:"Eastern egg",sh:"tzegg",at:[2424,5088],hold:7,mob:["tzkih",9],do:"Turning the egg",ok:"Too hot to touch",stay:1}]},
};
// the open world: one for each region, in the order of REG
export const LANDS=[
 {n:"A Bell for Harrowford",who:"Bellringer",look:{build:1,hair:4,beard:0,torso:3,arms:1,hands:0,legs:1,feet:0,skinC:2,hairC:3,torsoC:4,legsC:6,feetC:1},wear:[],
  call:"Nobody heard them coming.",ask:"\"The goblins took our bell apart so we could not warn the farms. The rope is at the old mill, the clapper in the stone ring. Teach a few of them what noise is while you are at it.\"",yes:"I'll bring it back",no:"Not now",
  wait:"Still quiet here. Too quiet.",back:"Is that our bell?",end:"Now they will hear it on every farm.",
  parts:[{n:"Bell rope",sh:"rope",at:0,hold:3,mob:["goblin",7],do:"Untangling the rope",ok:"Long enough"},{n:"Clapper",sh:"clapper",at:1,hold:4,mob:["goblin",9],do:"Digging it up",ok:"Heavier than it looks"},{n:"Goblins",kill:["goblin"],need:15}]},
 {n:"Three Small Lights",who:"Warden",look:{build:0,hair:5,beard:1,torso:1,arms:0,hands:2,legs:2,feet:2,skinC:3,hairC:0,torsoC:5,legsC:0,feetC:1},wear:[],
  call:"The road went dark last night.",ask:"\"I keep three lanterns burning so people find their way out of the wood. Something blows them out. Light them again, and stand by each one until the flame holds.\"",yes:"I'll light them",no:"Not now",
  wait:"I count fewer than three lights.",back:"I can see them from here!",end:"Tonight somebody gets home.",
  parts:[{n:"Lantern at the oak",sh:"lantern",at:2,hold:5,mob:["imp",8],do:"Lighting the lantern",ok:"It holds",stay:1},{n:"Lantern at the watch",sh:"lantern",at:3,hold:5,mob:["blackknight",5],do:"Lighting the lantern",ok:"It holds",stay:1},{n:"Lantern on the road",sh:"lantern",at:[-26,-22],hold:5,mob:["goblin",9],do:"Lighting the lantern",ok:"It holds",stay:1}]},
 {n:"Names on the Stones",who:"Gravekeeper",look:{build:0,hair:0,beard:4,torso:0,arms:0,hands:0,legs:0,feet:0,skinC:0,hairC:6,torsoC:11,legsC:11,feetC:11},wear:[],
  call:"They only want to be remembered.",ask:"\"The dead get up here because nobody says their names. Lay flowers at the graves and at the tower where the last ones fell. The ones already walking, put them back to bed.\"",yes:"I'll do it",no:"Not now",
  wait:"I still hear footsteps.",back:"Listen. Nothing.",end:"Sleep well, all of you.",
  parts:[{n:"Flowers for the graves",sh:"flowers",at:4,hold:4,mob:["skeleton",9],do:"Laying the flowers",ok:"A name comes back",stay:1},{n:"Flowers for the tower",sh:"flowers",at:5,hold:4,mob:["ankou",6],do:"Laying the flowers",ok:"The wind drops",stay:1},{n:"Skeletons",kill:["skeleton"],need:20}]},
 {n:"Fire on the Peaks",who:"Lookout",look:{build:1,hair:6,beard:0,torso:2,arms:0,hands:1,legs:0,feet:2,skinC:1,hairC:7,torsoC:7,legsC:9,feetC:1},wear:[],
  call:"No beacon, no help. Simple.",ask:"\"Two beacons on the high ground, both buried in snow. If they burn, the next valley sends its soldiers. Clear them, light them, and keep the knights away from my door.\"",yes:"I'll light the beacons",no:"Not now",
  wait:"I see snow. I see no fire.",back:"Fire on the peaks!",end:"Help is on its way. Finally.",
  parts:[{n:"Beacon at Glass Teeth",sh:"beacon",at:6,hold:7,mob:["blackknight",7],do:"Lighting the beacon",ok:"It catches",stay:1},{n:"Beacon at the hall",sh:"beacon",at:7,hold:7,mob:["bloodveld",6],do:"Lighting the beacon",ok:"It catches",stay:1},{n:"Black Knights",kill:["blackknight"],need:15}]},
 {n:"Cold Iron",who:"Old smith",look:{build:0,hair:0,beard:1,torso:4,arms:3,hands:1,legs:0,feet:2,skinC:4,hairC:6,torsoC:0,legsC:1,feetC:11},wear:[],
  call:"My best hammer. In two pieces.",ask:"\"I made the lock on that mountain, and I can make another. But not without my hammer. The head lies by the black anvil, the haft in what is left of the chapel. Mind the small hot ones.\"",yes:"I'll fetch it",no:"Not now",
  wait:"I can't hit iron with my hands.",back:"There she is!",end:"Hear that ring? That's a lock.",
  parts:[{n:"Hammer head",sh:"head",at:8,hold:4,mob:["tzkih",9],do:"Letting it cool",ok:"Still glowing"},{n:"Hammer haft",sh:"haft",at:9,hold:4,mob:["tzkek",6],do:"Pulling it from the ash",ok:"Not even scorched"},{n:"Tz-Kih",kill:["tzkih"],need:20}]},
 {n:"The Lost Caravan",who:"Trader",look:{build:1,hair:5,beard:0,torso:3,arms:2,hands:0,legs:1,feet:1,skinC:5,hairC:0,torsoC:3,legsC:4,feetC:1},wear:[],
  call:"Eleven camels. Eleven!",ask:"\"My caravan went out and only the dust came back. The camels can look after themselves, but I want my ledger and my strongbox. The PKers who did it owe me too.\"",yes:"I'll find them",no:"Not now",
  wait:"Without that ledger I own nothing.",back:"You found my things!",end:"Let me see who owes me what.",
  parts:[{n:"Ledger",sh:"book",at:10,hold:4,mob:["runepk",5],do:"Digging in the sand",ok:"Every page is there"},{n:"Strongbox",sh:"box",at:11,hold:5,mob:["rangepk",5],do:"Digging in the sand",ok:"Still locked"},{n:"Rune PKers",kill:["runepk"],need:12}]},
];
const WHITE=[.93,.91,.85],SHADE=[.74,.72,.66],WOOD=[.45,.31,.17],IRON=[.50,.48,.45],STRAW=[.78,.62,.26],CLAY=[.58,.33,.20];
const SHAPES={egg:s=>s.cone(0,.06,0,.30,.22,.12,STRAW,0,0,9).cone(0,.13,0,.24,.26,.05,[.62,.47,.18],0,0,9).ball(0,.26,0,.12,.16,.12,WHITE),
 milk:s=>{s.cone(0,.2,0,.24,.18,.4,WOOD,0,0,10).cone(0,.12,0,.205,.195,.05,IRON,0,0,10).cone(0,.33,0,.245,.235,.05,IRON,0,0,10).cone(0,.405,0,.2,.2,.02,WHITE,0,0,10);for(const e of [-1,1])s.box(e*.2,.5,0,.03,.22,.03,IRON,0,0,e*.45);s.box(0,.61,0,.3,.035,.035,IRON);},
 pie:s=>s.cone(0,.09,0,.27,.2,.16,[.76,.55,.28],0,0,12).cone(0,.18,0,.24,.26,.05,[.62,.12,.12],0,0,12).box(0,.21,0,.46,.03,.06,[.80,.60,.32]).box(0,.21,0,.06,.03,.46,[.80,.60,.32]),
 picture:s=>s.box(0,.34,0,.5,.64,.05,WOOD,-.25).box(0,.35,.03,.4,.54,.02,[.80,.75,.60],-.25).box(0,.38,.05,.05,.36,.02,[.55,.62,.75],-.25).box(0,.26,.075,.18,.04,.02,[.66,.50,.20],-.25),
 ore:s=>s.ball(0,.14,0,.32,.24,.28,[.36,.34,.33]).ball(.1,.26,.08,.13,.1,.12,[.30,.52,.80]).ball(-.14,.22,.12,.1,.09,.1,[.38,.62,.88]).ball(0,.3,-.1,.1,.08,.1,[.26,.46,.74]),
 rift:s=>{for(let i=0;i<5;i++){const a=i*1.257;s.cone(Math.cos(a)*.6,.3,Math.sin(a)*.6,.06,.15,.7,[.26,.24,.27],Math.sin(a)*-.25,Math.cos(a)*.25,5);}s.ball(0,.55,0,.24,.34,.24,[.60,.16,.62]).ball(0,.55,0,.32,.1,.32,[.82,.34,.80]);},
 key:s=>s.box(0,.32,0,.1,.5,.07,[.62,.74,.84],0,0,.4).box(-.13,.56,0,.24,.1,.08,[.72,.83,.92],0,0,.4).box(.14,.16,0,.16,.07,.07,[.50,.62,.74],0,0,.4).box(.05,.1,.02,.3,.08,.2,[.40,.40,.44]),
 tzegg:s=>{s.cone(0,.08,0,.42,.5,.18,[.17,.13,.12],0,0,9).ball(0,.46,0,.3,.42,.3,[.24,.17,.15]);for(let i=0;i<6;i++){const a=i*1.05;s.box(Math.cos(a)*.27,.42+(i%2)*.16,Math.sin(a)*.27,.08,.16,.08,[.95,.42,.08],0,-a,.3);}},
 rope:s=>{for(let i=0;i<4;i++)s.cone(0,.05+i*.075,0,.29-i*.025,.31-i*.025,.065,i%2?[.70,.58,.36]:[.58,.47,.28],0,0,11);s.cone(0,.33,0,.12,.12,.02,[.30,.24,.15],0,0,9);},
 clapper:s=>s.box(0,.42,0,.07,.6,.07,IRON,0,0,.35).ball(.13,.16,0,.17,.17,.17,[.42,.40,.38]).ball(-.12,.7,0,.09,.09,.05,IRON),
 lantern:s=>{s.box(0,.7,0,.09,1.4,.09,WOOD).box(.17,1.36,0,.4,.07,.07,WOOD).box(.32,1.05,0,.2,.28,.2,[.98,.78,.30]);for(const x of [-1,1])for(const z of [-1,1])s.box(.32+x*.1,1.05,z*.1,.03,.32,.03,IRON);s.cone(.32,1.25,0,.03,.17,.12,IRON,0,0,4).box(.32,.89,0,.26,.04,.26,IRON);},
 flowers:s=>{const c=[[.85,.25,.25],[.92,.86,.80],[.90,.72,.22],[.55,.36,.72]];for(let i=0;i<9;i++){const a=i*2.4,q=.05+i*.026,x=Math.cos(a)*q,z=Math.sin(a)*q;s.box(x,.16,z,.022,.32,.022,[.27,.44,.18],Math.sin(a)*.3,0,-Math.cos(a)*.3).ball(x*1.5,.34,z*1.5,.065,.05,.065,c[i%4]);}},
 beacon:s=>{s.cone(0,.2,0,.55,.7,.4,[.42,.42,.45],0,0,8);for(let i=0;i<6;i++){const a=i*1.047;s.box(Math.cos(a)*.2,.66,Math.sin(a)*.2,.1,.75,.1,i%2?WOOD:[.36,.24,.13],Math.sin(a)*-.45,0,Math.cos(a)*.45);}s.cone(0,1.05,0,.02,.24,.55,[.96,.52,.10],0,0,6).cone(0,.98,0,.02,.14,.42,[1,.84,.32],0,0,6);},
 head:s=>s.box(0,.2,0,.52,.24,.26,[.34,.33,.35]).box(.27,.2,0,.06,.29,.31,[.90,.36,.10]).box(-.27,.2,0,.05,.27,.29,[.46,.45,.46]),
 haft:s=>s.box(0,.3,0,.09,.95,.09,WOOD,0,0,1.05).box(-.12,.24,0,.11,.24,.11,[.30,.18,.11],0,0,1.05).box(.36,.5,0,.11,.08,.11,IRON,0,0,1.05),
 book:s=>s.box(0,.1,0,.44,.12,.56,[.80,.76,.62]).box(0,.17,0,.48,.03,.6,[.45,.16,.13]).box(0,.03,0,.48,.03,.6,[.45,.16,.13]).box(-.235,.1,0,.03,.17,.6,[.36,.12,.10]).box(.03,.19,0,.2,.015,.26,[.78,.62,.24]),
 box:s=>{s.box(0,.2,0,.62,.36,.42,WOOD).box(0,.4,0,.64,.06,.44,[.36,.24,.13]);for(const x of [-.22,.22])s.box(x,.22,0,.06,.42,.46,IRON);s.box(0,.3,.22,.12,.14,.04,[.78,.62,.24]);},
 flour:s=>s.cone(0,.17,0,.24,.17,.34,CLAY,0,0,10).cone(0,.36,0,.26,.24,.06,[.44,.24,.14],0,0,10).ball(0,.37,0,.2,.13,.2,WHITE,0,1.6)};
export function quests(A){// A: what game.js lends out
 let npc=null,meshes=[],Z=null;const g=()=>A.G,live=()=>g().quest;
 const clear=()=>{npc?.dispose();npc=null;for(const m of meshes)if(m){m.removeFromParent();m.geometry.dispose();}meshes=[];Z=null;};
 const put=(x,y)=>{const W=A.W;return W.near(x+.5-W.x0,-(y+.5-W.y0));};
 // open world: the nearest free tile around a place, without needing a route from where you are now
 const free=(x,y)=>{const W=A.W;for(let r=0;r<16;r++)for(let a=0;a<Math.max(1,r*5);a++){const q=a/Math.max(1,r*5)*6.283,X=Math.floor(x+Math.cos(q)*r),Y=Math.floor(y+Math.sin(q)*r),i=W.idx(X,Y);if(i<0||(W.fl[i]&7)||W.fb[i])continue;return{x:X+.5,z:-Y-.5};}return{x:x+.5,z:-y-.5};};
 const build=p=>{const G=g();if(Z.model)npc={g:null,dispose(){},baked:Z.model};else npc=new Player(scene,Z.look,{idle:"human_ready",walk:"human_walk_f",run:"human_running"},Z.wear);
  G.quest={st:"offer",n:Z.n,x:p.x,z:p.z,yaw:0,parts:Z.parts.map(q=>({...q,...(q.kill?{num:0}:q.pos),h:0,got:false,seen:false}))};for(const q of G.quest.parts){if(q.kill){meshes.push(null);continue;}const s=new Sh();SHAPES[q.sh](s);const m=new T.Mesh(s.geo(0),still());m.scale.setScalar(1.5);m.visible=false;scene.add(m);meshes.push(m);}};
 const found=(q,p)=>{const G=g();p.got=true;sfx("pickup",1,1.1);jingle([[784,.09],[1047,.18]],.12);G.txt.push({x:G.x,y:G.y+2.2,z:G.z,w:p.kill?p.n+" defeated":p.n+": "+p.ok,t:0,big:1});if(q.parts.every(k=>k.got)){q.st="back";q.say=Z.back;A.banner(q.n,`Go back to the ${Z.who}`);}keep();};
 let land=-1;const S=()=>A.S,town=r=>WAY.find(w=>w.r===r);
 // where the person with the quest of a region stands
 const giver=r=>{const w=town(r);return free(w.x-4,w.y+4);};
 const keep=()=>{const q=live();if(!A.G.open||land<0||!q)return;S().qa=q.st==="go"||q.st==="back"?{r:land,st:q.st,got:q.parts.map(p=>p.got),num:q.parts.map(p=>p.num||0)}:null;};
 const load=r=>{clear();const G=g(),w=town(r),b=LANDS[r],p=giver(r);land=r;Z={...b,parts:b.parts.map(q=>q.kill?q:{...q,pos:typeof q.at==="number"?free(MARK[q.at].x,MARK[q.at].y):free(w.x+q.at[0],w.y+q.at[1])})};build(p);const a=S().qa;if(a?.r===r){G.quest.st=a.st;G.quest.parts.forEach((q,i)=>{q.got=!!a.got[i];if(q.kill)q.num=a.num[i]||0;});}else if((S().qs??=[]).includes(r))G.quest.st="done";};
 const O={clear(){clear();land=-1;},giver,keep,
  place(stage){O.clear();const G=g();G.quest=null;Z=QUESTS[stage];if(!Z||G.practice)return;const p=put(...Z.at);if(!p){Z=null;return;}
   Z={...Z,parts:Z.parts.map(q=>({...q,pos:put(...q.at)??A.W.spot(G.x,G.z,25,60)??p}))};G.obj=G.obj.filter(o=>o.k!=="chest"||[p,...Z.parts.map(q=>q.pos)].every(q=>Math.hypot(q.x-o.x,q.z-o.z)>4));build(p);},
  // a dead monster counts for quests that ask for it
  slain(k){const q=live();if(q?.st!=="go")return;for(const p of q.parts)if(p.kill&&!p.got&&p.kill.includes(k)){p.num++;if(p.num>=p.need)found(q,p);}},
  // taken on and not finished yet: the stage does not end by itself while this is true
  open(){const q=live();return !!q&&(q.st==="go"||q.st==="back");},
  // where the blue arrow points
  target(){const G=g(),q=live();if(!q||q.st==="done")return null;if(q.st==="offer"&&G.open&&Math.hypot(q.x-G.x,q.z-G.z)>70)return null;if(q.st!=="go")return{x:q.x,z:q.z,n:q.st==="offer"?q.n:Z.who};const L=q.parts.filter(p=>!p.got&&!p.kill).sort((a,b)=>Math.hypot(a.x-G.x,a.z-G.z)-Math.hypot(b.x-G.x,b.z-G.z));return L[0]?{x:L[0].x,z:L[0].z,n:L[0].n}:null;},
  // title and rows for the corner of the screen
  rows(){const q=live();if(!q)return null;return{n:q.n,s:q.st==="offer"?`Talk to the ${Z.who}`:q.st==="back"?`Go back to the ${Z.who}`:q.st==="done"?"Complete":"",L:q.st==="go"?q.parts.map(p=>[p.n,p.got,p.kill?`${p.num} of ${p.need}`:p.stay?"To do":"Missing",p.kill||p.stay?"Done":"Found"]):[]};},
  dots(){const q=live();return!q||q.st==="done"?[]:q.st==="go"?q.parts.filter(p=>!p.got&&!p.kill):[q];},
  // how far the quest giver stands: the closest thing gets the key
  gap(){const G=g(),q=live();return O.near()?Math.hypot(q.x-G.x,q.z-G.z):1e9;},
  near(){const G=g(),q=live();return !!q&&q.st!=="done"&&Math.hypot(q.x-G.x,q.z-G.z)<2.8;},
  talk(){const G=g(),q=live();sfx("click",.8);
   if(q.st==="offer")A.ask(q.n,Z.ask,[[Z.yes,"compass"],[Z.no,"run"]],i=>{if(i)return;q.st="go";q.t=0;keep();jingle([[523,.12],[659,.12],[784,.22]],.12);A.hint("compass",q.n,"Follow the blue arrow. Any order is fine.");});
   else if(q.st==="go"){q.say=Z.wait;q.t=0;}
   else if(q.st==="back"){q.st="done";q.t=0;if(G.open&&land>=0){(S().qs??=[]).push(land);S().qa=null;}q.say=Z.end;G.stat.quest=(G.stat.quest||0)+1;G.hp=G.s.maxhp;for(let i=0;i<10;i++)G.orbs.push(A.orb("coin",q.x,q.z,Math.ceil(A.cost()*.15)));G.lootQ++;G.lvl++;G.pend=(G.pend??0)+1;A.fx("fxLevel",G.x,G.z,1.2);jingle([[523,.14],[659,.14],[784,.14],[1047,.2],[988,.14],[1047,.5]],.15);A.banner("Quest complete",q.n+": full health, coins, a level and an upgrade");A.done();}},
  tick(dt,use){const G=g();if(G.open){const r=S().qa?S().qa.r:Math.max(0,G.reg);if(r!==land||!npc){if(land<0||!live()||live().st!=="done"||live().t>6||r!==land)load(r);}}const q=live();if(!q||!npc)return;q.t=(q.t??0)+dt;const d=Math.hypot(q.x-G.x,q.z-G.z);if(d<9)q.yaw+=angd(Math.atan2(G.x-q.x,G.z-q.z),q.yaw)*Math.min(1,dt*5);if(use&&O.near()&&!G.over)return O.talk();if(q.st!=="go")return;
   for(const p of q.parts){if(p.got||p.kill)continue;const e=Math.hypot(p.x-G.x,p.z-G.z);if(e<15&&!p.seen){p.seen=true;for(let i=0;i<p.mob[1];i++){const s=A.W.spot(p.x,p.z,4,11,20);if(s)A.spawn(p.mob[0],s.x,s.z);}}
    if(e<2.6)p.h+=dt;else p.h=Math.max(0,p.h-dt*.5);if(p.h>=p.hold)found(q,p);}},
  draw(dt,put,beam,rings){const G=g(),q=live();if(!q||!npc)return;const f=floorOf(G.x),h=(x,z)=>A.W.height(x,z),far=(o,r)=>floorOf(o.x)!==f||Math.hypot(o.x-G.x,o.z-G.z)>r;if(npc.baked){if(!far(q,80)){A.models[npc.baked[0]].draw({x:q.x,y:h(q.x,q.z),z:q.z,yaw:q.yaw,scale:npc.baked[1],clip:"idle",t:G.time,loop:true});put(q.x,q.z);}}else if(npc.g.visible=!far(q,80)){npc.g.position.set(vx(q.x),h(q.x,q.z),q.z);npc.update(dt,false,q.yaw,q.yaw,0);npc.yaw=q.yaw;put(q.x,q.z);}if(q.st==="offer"||q.st==="back"){if(!far(q,110)&&!O.near())beam(q.x,q.z,.3,12,0x4aa0ff);}
   q.parts.forEach((p,i)=>{const m=meshes[i];if(!m)return;const v=q.st!=="offer"&&(p.stay||(q.st==="go"&&!p.got))&&!far(p,90);m.visible=v;if(!v)return;m.position.set(vx(p.x),h(p.x,p.z)+.05,p.z);if(p.got||q.st!=="go")return;beam(p.x,p.z,.3,12,0x4aa0ff);rings(p.x,p.z,2.6);});},
  labels(proj,label,bar,key){const G=g(),q=live();if(!q)return;const at=(o,y)=>floorOf(o.x)===floorOf(G.x)?proj(o.x,A.W.height(o.x,o.z)+y,o.z):{b:true},d=Math.hypot(q.x-G.x,q.z-G.z);if(d<24){const p=at(q,2.35);if(!p.b){const s=q.st==="offer"?Z.call:q.st==="back"?Z.back:(q.t<5&&q.say)||"";label(Z.who,p.x|0,(p.y|0)-18,"#7fc0ff");if(s)label(s,p.x|0,p.y|0);if(O.near()&&!G.near&&!(G.ev?.close))label(`[${key}] Talk`,p.x|0,(p.y|0)+20,"#fff");}}
   if(q.st==="go")for(const o of q.parts){if(o.got||o.kill)continue;const e=Math.hypot(o.x-G.x,o.z-G.z);if(e>30)continue;const p=at(o,1.7);if(p.b)continue;label(o.n,p.x|0,p.y|0,"#7fc0ff");if(o.h>0){label(o.do,p.x|0,(p.y|0)+18,"#fff");bar(p.x|0,(p.y|0)+26,o.h/o.hold);}else if(e<9)label("Stay in the ring",p.x|0,(p.y|0)+18,"#fff");}}
 };return O;}
