// Every item, what it does, and the little pictures of the items that were made for this game.
// Damage bonuses (mel, ran, mag) only count for a weapon of that kind. Defence (dm, dr, dg) is the share of a hit that is taken away.
import {GEAR} from "./data.js";import {METAL} from "./tiers.js";
export const SLOT=["head","cape","neck","ammo","weapon","body","shield","legs","hands","feet","ring"];
export const SLOTN={head:"Head",cape:"Cape",neck:"Neck",ammo:"Ammo",weapon:"Weapon",body:"Body",shield:"Off hand",legs:"Legs",hands:"Hands",feet:"Feet",ring:"Ring"};
const HANDS={idle:"human_ready",walk:"human_walk_f",run:"human_running"},GREAT={idle:"dh_sword_update_ready",walk:"dh_sword_update_walk",run:"dh_sword_update_run"},STAFF={idle:"human_staffready",walk:"walk_walkingstick",run:"human_halberdrunning"},REPEAT={idle:"barrows_repeating_crossbow_ready",walk:"barrows_repeating_crossbow_walk",run:"barrows_repeating_crossbow_run",atk:["barrows_repeating_crossbow_fire"]};
const M=(dmg,cd,o)=>({type:"melee",dmg,cd,reach:2.6,arc:2.4,...HANDS,...o}),B=(dmg,cd,o)=>({type:"bolt",dmg,cd,reach:15,arc:0,...HANDS,...o}),W=(dmg,cd,o)=>({type:"wave",dmg,cd,reach:15,arc:0,...STAFF,atk:["human_castwave_staff"],...o});
export const ITEMS={};const I=(id,slot,n,t,s,x={})=>{ITEMS[id]={id,slot,n,t,s,...x};};
// weapons. `two`: needs both hands, so no off hand item
I("sword","weapon","Bronze sword",0,{},{use:M(11,.85,{atk:["human_sword_slash","human_sword_stab"]})});
I("maul","weapon","Bronze 2h sword",0,{speed:-.03},{two:1,use:M(17,1.2,{reach:2.9,arc:2.7,...GREAT,atk:["dh_sword_update_slash","dh_sword_update_smash"]})});
I("bow","weapon","Shortbow",0,{},{two:1,use:B(10,.65,{atk:["human_bow"]})});
I("staff","weapon","Staff",0,{},{use:W(14,1.15)});
// ---------- the steps before Barrows. No set effects here, a little better each time
const seq=[],step=(id,slot,n,s,x={})=>{I(id,slot,n,0,s,{pre:1,...x});return id;},part=(s,f)=>{const o={};for(const k in s)o[k]=k==="hp"||k==="pray"?Math.round(s[k]*f):Math.round(s[k]*f*1000)/1000;return o;},run=(...a)=>seq.push(a);
const PF_={head:.6,body:1.2,legs:1},MF=[.28,.38,.48,.58,.68,.78,.88];
METAL.forEach(([k,N,c],i)=>{const f=MF[i],L=(p,r="metal")=>r==="metal"&&!c?{p}:{p,r,c:c??[.33,.50,.55]},A={dm:.07,dr:.055,mel:.03,mag:-.07};
 if(i){step(k+"_sword","weapon",N+" sword",{},{use:M(11+i,.85,{atk:["human_sword_slash","human_sword_stab"]})});step(k+"_2h","weapon",N+" 2h sword",{speed:-.03},{two:1,use:M(17+i,1.2,{reach:2.9,arc:2.7,...GREAT,atk:["dh_sword_update_slash","dh_sword_update_smash"]})});}
 for(const [q,n,p] of [["head","full helm","helm"],["body","platebody","plate"],["legs","platelegs","plegs"]])step(k+"_"+q,q,`${N} ${n}`,part(A,f*PF_[q]),{look:L(p),st:"melee"});
 step(i?k+"_kite":"bshield","shield",N+" kiteshield",{dm:.08+i*.004,dr:.08+i*.004,hp:8+i},{look:L("kite")});
 step(k+"_gloves","hands",N+" gloves",part({cd:.08,dm:.02,dr:.02,dg:.02},f),{look:L(7462,"pale")});step(k+"_boots","feet",N+" boots",part({mel:.05,dm:.03,speed:.03},f),{look:L(11840,"red"),st:"melee"});});
const mt=(f)=>METAL.map(([k],i)=>f(k,i));run(...mt((k,i)=>i?k+"_sword":"sword"));run(...mt((k,i)=>i?k+"_2h":"maul"));for(const q of ["head","body","legs","gloves","boots"])run(...mt(k=>k+"_"+q));run(...mt((k,i)=>i?k+"_kite":"bshield"));
[["leather",["Leather cowl","Leather body","Leather chaps"],[.46,.30,.15]],["studded",["Coif","Studded body","Studded chaps"],[.34,.23,.14]],["green",["Guthix coif","Green d'hide body","Green d'hide chaps"],[.20,.36,.16]],["blue",["Saradomin coif","Blue d'hide body","Blue d'hide chaps"],[.17,.29,.44]],["red",["Zamorak coif","Red d'hide body","Red d'hide chaps"],[.45,.13,.10]],["black",["Ancient coif","Black d'hide body","Black d'hide chaps"],[.20,.18,.18]]].forEach(([k,N,c],i)=>["head","body","legs"].forEach((q,j)=>step("hide_"+k+"_"+q,q,N[j],part({dr:.05,dg:.05,dm:.02,ran:.05,mel:-.03},[.3,.42,.54,.66,.78,.88][i]*PF_[q]),{st:"bolt",look:[{p:4732,r:"skinless",c},k==="black"?{p:"hide"}:{p:"hide",r:"black",c},{p:"chaps",r:"legs",c}][j]})));
for(const q of ["head","body","legs"])run(...["leather","studded","green","blue","red","black"].map(k=>"hide_"+k+"_"+q));
// robes: cloth colour, then how much of the white trim is left
const ROBE=[["wizard",["Blue wizard hat","Blue wizard robe","Blue skirt"],[.20,.28,.62,.62,.62,.66]],["dark",["Black wizard hat","Black robe","Black skirt"],[.21,.20,.23,.50,.50,.52]],["xeric",["Xerician hat","Xerician top","Xerician robe"],[.20,.42,.36,.70,.55,.36]],0,["infinity",["Infinity hat","Infinity top","Infinity bottoms"],[.38,.36,.62,1,.86,.42]]];
["head","body","legs"].forEach((q,j)=>{const o=[];ROBE.forEach((R,i)=>{const s=part({dg:.07,mag:.06,dr:-.015,mel:-.03,pray:3},[.32,.46,.6,.74,.88][i]*PF_[q]),b=[4089,4091,4093][j];o.push(R?step("robe_"+R[0]+"_"+q,q,R[1][j],s,{st:"wave",look:{p:b,r:"cloth",c:R[2]}}):step(b,q,["Mystic hat","Mystic robe top","Mystic robe bottom"][j],s,{st:"wave"}));});run(...o);});
[["oak_bow","Oak shortbow",11],["willow_bow","Willow shortbow",12],["maple_bow","Maple shortbow",13],["yew_bow","Yew shortbow",14],["magic_bow","Magic shortbow",15]].forEach(([k,n,d])=>step(k,"weapon",n,{},{two:1,look:k==="magic_bow"?{p:"mbow"}:undefined,use:B(d,.65,{atk:["human_bow"]})}));run("bow","oak_bow","willow_bow","maple_bow","yew_bow","magic_bow");
[["magic_staff","Magic staff",15],["fire_staff","Staff of fire",16],["fire_battlestaff","Fire battlestaff",17],["mystic_fire_staff","Mystic fire staff",18]].forEach(([k,n,d])=>step(k,"weapon",n,{},{use:W(d,1.15)}));run("staff","magic_staff","fire_staff","fire_battlestaff","mystic_fire_staff");
step("leather_boots","feet","Leather boots",{ran:.03,speed:.02},{st:"bolt",look:{p:2577,r:"green",c:[.42,.28,.15]}});step("snake_boots","feet","Snakeskin boots",{ran:.05,speed:.035},{st:"bolt",look:{p:2577,r:"green",c:[.42,.44,.26]}});run("leather_boots","snake_boots",2577);
step("wizard_boots","feet","Wizard boots",{mag:.03,speed:.015},{st:"wave",look:{p:6920,r:"all",c:[.22,.26,.62]}});step("mystic_boots","feet","Mystic boots",{mag:.05,speed:.025},{st:"wave",look:{p:6920,r:"all",c:[.42,.52,.86]}});run("wizard_boots","mystic_boots",6920);
step("accuracy","neck","Amulet of accuracy",{crit:.015},{look:{p:"glory",r:"gem",c:[.22,.66,.26]}});step("power","neck","Amulet of power",{mel:.03,ran:.03,mag:.03},{look:{p:"glory",r:"gem",c:[.84,.86,.92]}});run("accuracy","power","glory");
step("obby_cape","cape","Obsidian cape",{mel:.05,dm:.02,dr:.02},{look:{p:6570,r:"all",c:[.26,.22,.24]}});run("obby_cape",6570);step("attractor","cape","Ava's attractor",{ran:.07},{st:"bolt",look:{p:22109,r:"all",c:[.56,.46,.32]}});step("accumulator","cape","Ava's accumulator",{ran:.13},{st:"bolt",look:{p:22109,r:"all",c:[.62,.60,.64]}});run("attractor","accumulator",22109);
[["bronze","Bronze",[.66,.42,.21]],["iron","Iron",[.50,.46,.44]],["steel","Steel",[.72,.71,.71]],["mithril","Mithril",[.38,.38,.62]],["adamant","Adamant",[.34,.50,.34]]].forEach(([k,n,c],i)=>step(k+"_arrows","ammo",n+" arrows",{ran:.03+i*.017},{st:"bolt",look:{p:"barbs",r:"metal",c}}));run("bronze_arrows","iron_arrows","steel_arrows","mithril_arrows","adamant_arrows","barbs");
for(const i of [1,2,3])step("rada"+i,"ammo","Rada's blessing "+i,{pray:3*i,gold:.03*i},{look:{p:"lead"}});run("rada1","rada2","rada3","lead");
// ---------- Barrows and up
I(4151,"weapon","Abyssal whip",1,{},{look:{p:"whip"},use:M(18,.75,{reach:3.1,idle:"slayer_abyssal_whip_ready",walk:"slayer_abyssal_whip_walk",run:"slayer_abyssal_whip_run",atk:["slayer_abyssal_whip_attack"]})});
I(4718,"weapon","Dharok's greataxe",1,{rage:1.3,dm:-.05},{two:1,use:M(24,1.15,{reach:2.9,arc:2.7,idle:"barrow_dharok_ready",walk:"barrow_dharok_walk",run:"barrow_dharok_run",atk:["barrow_dharok_crush","barrow_dharok_slash"]})});
I(4747,"weapon","Torag's hammers",1,{slow:1.2,dm:.06},{two:1,use:M(18,.85,{atk:["barrow_torag_crush"]})});
I(4734,"weapon","Karil's crossbow",1,{},{two:1,use:B(16,.6,REPEAT)});
I(4710,"weapon","Ahrim's staff",1,{weak:1},{use:W(21,1.15)});
I(13576,"weapon","Dragon warhammer",2,{slow:2.4,cd:-.05},{use:M(23,.95,{atk:["human_axe_chop"]})});
I(11802,"weapon","Armadyl godsword",2,{special:.5},{two:1,use:M(27,1.15,{reach:2.9,arc:2.7,...GREAT,atk:["dh_sword_update_slash","dh_sword_update_smash"]})});
I(11785,"weapon","Armadyl crossbow",2,{pierce:1},{use:B(18,.62,{atk:["xbows_human_fire_and_reload"]})});
I(4675,"weapon","Ancient staff",2,{freeze:.18},{use:W(23,1.1)});
I(24417,"weapon","Inquisitor's mace",3,{crit:.06},{use:M(23,.8,{reach:2.8,atk:["human_axe_chop"]})});
I(22325,"weapon","Scythe of vitur",3,{speed:-.04},{two:1,use:M(32,1.15,{idle:"scythe_of_vitur_ready",walk:"human_halberdwalk_f",run:"human_halberdrunning",atk:["scythe_of_vitur_attack"],arc:3.9,reach:3.5})});
I(20997,"weapon","Twisted bow",3,{pierce:1,boss:.25},{two:1,use:B(24,.72,{atk:["human_bow"]})});
I(27275,"weapon","Tumeken's shadow",3,{splash:.9,freeze:.1},{two:1,use:W(31,1.25,{idle:"toa_sot_ready",atk:["toa_sot_cast_b"]})});
// armour in sets: plate stops blades and slows spells down, hides stop arrows, robes stop magic and nothing else
const S=(set,t,ids,names,s)=>["head","body","legs"].forEach((k,i)=>{const f=[.6,1.2,1][i],o={};for(const q in s)o[q]=q==="hp"?Math.round(s[q]*f):Math.round(s[q]*f*1000)/1000;I(ids[i],k,names[i],t,o,{set});});
S("Dharok",1,[4716,4720,4722],["Dharok's helm","Dharok's platebody","Dharok's platelegs"],{dm:.07,dr:.05,dg:-.03,mag:-.08,mel:.03});
S("Torag",1,[4745,4749,4751],["Torag's helm","Torag's platebody","Torag's platelegs"],{dm:.08,dr:.07,dg:-.03,mag:-.1,hp:6});
S("Karil",1,[4732,4736,4738],["Karil's coif","Karil's leathertop","Karil's leatherskirt"],{dm:.02,dr:.05,dg:.06,ran:.05,mel:-.05});
S("Ahrim",1,[4708,4712,4714],["Ahrim's hood","Ahrim's robetop","Ahrim's robeskirt"],{dr:-.02,dg:.07,mag:.06,mel:-.05});
S("Bandos",2,[10828,11832,11834],["Helm of neitiznot","Bandos chestplate","Bandos tassets"],{dm:.09,dr:.07,dg:-.02,mel:.06,mag:-.1});
S("Armadyl",2,[11826,11828,11830],["Armadyl helmet","Armadyl chestplate","Armadyl chainskirt"],{dm:.04,dr:.07,dg:.08,ran:.09,mel:-.06});
S("Torva",3,[26382,26384,26386],["Torva full helm","Torva platebody","Torva platelegs"],{dm:.12,dr:.09,dg:-.03,mel:.1,mag:-.15,hp:10});
S("Justiciar",3,[22326,22327,22328],["Justiciar faceguard","Justiciar chestguard","Justiciar legguards"],{dm:.15,dr:.14,dg:.04,speed:-.025,hp:12});
S("Masori",3,[27226,27229,27232],["Masori mask","Masori body","Masori chaps"],{dm:.06,dr:.1,dg:.1,ran:.14,mel:-.08});
S("Ancestral",3,[21018,21021,21024],["Ancestral hat","Ancestral robe top","Ancestral robe bottom"],{dm:-.03,dg:.13,mag:.17});
I(1038,"head","Red partyhat",4,{},{note:"Does nothing. Priceless."});I(1042,"head","Blue partyhat",4,{},{note:"Does nothing. Taken from the Wise Old Man.",look:{p:1038,r:"any",c:[.13,.38,1.08]}});
I(6570,"cape","Fire cape",2,{mel:.12,dm:.04});I(21295,"cape","Infernal cape",3,{mel:.24,dg:-.04});I(22109,"cape","Ava's assembler",2,{ran:.2,pierce:1,mel:-.05});
// level 99: the cape of each trade
for(const [k,n,st,c] of [["m","Attack cape",{mel:.3,speed:.04,dm:.03},[.62,.10,.08]],["r","Ranging cape",{ran:.28,pierce:1,speed:.04},[.16,.46,.14]],["w","Magic cape",{mag:.28,spell:.08,speed:.04},[.16,.20,.62]]])I("cape99"+k,"cape",n,3,st,{note:"For reaching level 99.",look:{p:6570,r:"all",c}});
I(6585,"neck","Amulet of fury",1,{mel:.06,ran:.06,mag:.06,crit:.06,hp:8,pray:4});I(19553,"neck","Amulet of torture",3,{mel:.1,crit:.12,critx:.2});I(19547,"neck","Necklace of anguish",3,{ran:.1,crit:.12,critx:.2});I(12002,"neck","Occult necklace",3,{mag:.2,crit:.06,spell:.2});I("tooth","neck","Berserker necklace",1,{mel:.12,dm:-.03});I("glory","neck","Amulet of glory",1,{mel:.05,ran:.05,mag:.05,pray:4});
I("whet","ammo","War blessing",2,{mel:.1,pray:14});I("barbs","ammo","Rune arrows",1,{ran:.12});I("split","ammo","Diamond bolts (e)",2,{pierce:2,ran:.08});I("dragon_arrows","ammo","Dragon arrows",2,{ran:.2},{look:{p:"barbs",r:"metal",c:[.66,.10,.08]}});I("dust","ammo","Ancient blessing",2,{mag:.1,pray:14});I("lead","ammo","Rada's blessing 4",1,{pray:14,gold:.15});
I(11283,"shield","Dragonfire shield",2,{dm:.07,dr:.07,dg:.05,dfs:1});I(12817,"shield","Elysian spirit shield",3,{dm:.08,dr:.08,dg:.08,ely:.3});
I(7462,"hands","Barrows gloves",1,{cd:.08,dm:.02,dr:.02,dg:.02});I(22981,"hands","Ferocious gloves",3,{mel:.1,cd:.14,ran:-.1,mag:-.1});I(26235,"hands","Zaryte vambraces",3,{ran:.12,cd:.12,mel:-.08});I(19544,"hands","Tormented bracelet",3,{mag:.14,cd:.1,dm:-.02});I("mitts","hands","Regen bracelet",1,{hp:20});
I(11840,"feet","Dragon boots",1,{mel:.05,dm:.03,speed:.03});I(2577,"feet","Ranger boots",1,{ran:.07,speed:.05});I(6920,"feet","Infinity boots",1,{mag:.07,speed:.04});I(13239,"feet","Primordial boots",3,{mel:.13,dm:.05,speed:.05});I(13237,"feet","Pegasian boots",3,{ran:.13,dr:.05,speed:.08});I(13235,"feet","Eternal boots",3,{mag:.13,dg:.05,speed:.06});
I("bark","ring","Ring of suffering",2,{dm:.05,dr:.05,dg:.05,hp:10});I("wealth","ring","Ring of wealth",1,{gold:.4});I("venator","ring","Venator ring",3,{ran:.18,cd:.05});I("magus","ring","Magus ring",3,{mag:.18,spell:.08});I("quick","ring","Archers ring",1,{ran:.1,cd:.03});I("dice","ring","Berserker ring",1,{mel:.12});I("candle","ring","Seers ring",1,{mag:.1,pray:6});I("warden","ring","Ultor ring",3,{mel:.18,crit:.05});
const RI=(id,slot,n,s,c)=>I(id,slot,n,2,s,{look:{p:c}});RI("bring_i","ring","Berserker ring (i)",{mel:.15,crit:.02},"dice");RI("aring_i","ring","Archers ring (i)",{ran:.14,cd:.04},"quick");RI("sring_i","ring","Seers ring (i)",{mag:.14,pray:8},"candle");RI("suffering_i","ring","Ring of suffering (i)",{dm:.08,dr:.08,dg:.08,hp:16},"bark");RI("wealth_i","ring","Ring of wealth (i)",{gold:.7,crit:.03},"wealth");I("recoil","ring","Ring of recoil",1,{dm:.03,dr:.03,dg:.03,hp:5},{look:{p:"quick",r:"greenish",c:[.30,.42,.80]}});
// ---------- what becomes what. More than one next step: you pick
for(const r of seq)r.forEach((id,i)=>{ITEMS[id].rk=i/r.length;if(r[i+1]!==undefined)(ITEMS[id].next??=[]).push(r[i+1]);});
const then=(a,...b)=>{for(const id of [].concat(a))ITEMS[id].next=[...(ITEMS[id].next??[]),...b];};
then("rune_sword",4151);then(4151,13576);then(13576,24417);then("rune_2h",4718,4747);then([4718,4747],11802);then(11802,22325);then("magic_bow",4734);then(4734,11785);then(11785,20997);then("mystic_fire_staff",4710);then(4710,4675);then(4675,27275);
[["head",4716,4745,10828,26382,22326,4732,11826,27226,4708,21018],["body",4720,4749,11832,26384,22327,4736,11828,27229,4712,21021],["legs",4722,4751,11834,26386,22328,4738,11830,27232,4714,21024]].forEach(([q,d,t,b,v,j,k,a,m,h,n])=>{then("rune_"+q,d,t);then([d,t],b);then(b,v,j);then("hide_black_"+q,k);then(k,a);then(a,m);then("robe_infinity_"+q,h);then(h,n);});
then("rune_kite",11283);then(11283,12817);then("rune_gloves",7462,"mitts");then([7462,"mitts"],22981,26235,19544);then("rune_boots",11840);then(11840,13239);then(2577,13237);then(6920,13235);then(6570,21295);then("glory",6585,"tooth");then("tooth",19553);then(6585,19553,19547,12002);then("barbs","split","dragon_arrows");then("lead","whet","dust");
then("dice","bring_i");then("bring_i","warden");then("quick","aring_i");then("aring_i","venator");then("candle","sring_i");then("sring_i","magus");then("recoil","bark");then("bark","suffering_i");then("wealth","wealth_i");
// where an empty slot starts
export const FIRST={head:["bronze_head","hide_leather_head","robe_wizard_head"],body:["bronze_body","hide_leather_body","robe_wizard_body"],legs:["bronze_legs","hide_leather_legs","robe_wizard_legs"],shield:["bshield"],hands:["bronze_gloves"],feet:["bronze_boots","leather_boots","wizard_boots"],neck:["accuracy"],cape:["obby_cape","attractor"],ammo:["bronze_arrows","rada1"],ring:["dice","quick","candle","recoil","wealth"],weapon:START_()};function START_(){return["sword"];}
// the kind of weapon an item is for, or null when it helps everyone
export const kindOf=it=>{if(it.use)return it.use.type;if(it.st)return it.st;const s=it.s,m={melee:s.mel||0,bolt:s.ran||0,wave:s.mag||0},k=Object.keys(m).sort((a,b)=>m[b]-m[a]);return m[k[0]]>m[k[1]]&&m[k[0]]>0?k[0]:null;};
// the steps you can take from what you wear, each with how well it fits your weapon
export const steps=eq=>{const w=ITEMS[eq.weapon],o=[];for(const k of SLOT){if(k==="shield"&&w.two)continue;for(const id of eq[k]?ITEMS[eq[k]].next??[]:FIRST[k]){const q=kindOf(ITEMS[id]);o.push({id,from:eq[k],fit:!q||k==="weapon"||q===w.use.type});}}return o;};
// items that were taken out: a save that has one gets the item behind it
export const GONE={scim:13576,whip:13576,msb:4734,trident:4675,door:11283,dirk:11283,book:11283,moth:22109,vigil:6570};
export const START=["maul","sword","bow","staff"];
// what you wear on a new run: the short sword comes with its shield
export const kit=w=>w==="sword"?{weapon:w,shield:"bshield"}:{weapon:w};
export const KIND={melee:"Melee",bolt:"Ranged",wave:"Magic"};
// [stat, name, is it a share?]. The order is the order on screen
export const STATS=[["mel","Melee damage",1],["ran","Ranged damage",1],["mag","Magic damage",1],["cd","Attack speed",1],["crit","Critical chance",1],["critx","Critical damage",1],["dm","Against melee",1],["dr","Against ranged",1],["dg","Against magic",1],["hp","Health",0],["pray","Prayer bonus",0],["speed","Move speed",1],["dash","Dash recharge",1],["spell","Spell power",1],["boss","Against strong enemies",1],["gold","Coins",1],["pierce","Extra enemies pierced",0]];
const EXTRA={slow:v=>`Slows enemies for ${v} s`,rage:()=>"Hits harder the lower your health is",special:v=>`Special attack ${v*100}% stronger`,freeze:v=>`${Math.round(v*100)}% chance to freeze`,splash:()=>"Bigger explosions",weak:()=>"Longer weakening",dfs:()=>"Breathes fire after 6 hits taken",ely:v=>`${v*100}% chance to take a quarter`,win:()=>"More time for a perfect flick"};
export const fmt=(v,p)=>(v>0?"+":"")+(p?Math.round(v*1000)/10+"%":v);
export const lines=it=>{const o=[];if(it.use)o.push([`${KIND[it.use.type]}, ${it.use.dmg} damage, every ${it.use.cd} s${it.two?", two hands":""}`,0]);for(const [k,n,p] of STATS)if(it.s[k])o.push([`${fmt(it.s[k],p)} ${n.toLowerCase().replace(/^against (melee|ranged|magic)/,"defence against $1").replace(/^against strong/,"damage to strong")}`,it.s[k]>0?1:-1]);for(const k in EXTRA)if(it.s[k])o.push([EXTRA[k](it.s[k]),1]);if(it.note)o.push([it.note,0]);if(it.set)o.push([`${it.set} set: all three pieces add 12% damage`,0]);return o;};
// items of the earlier game, where gear was a level per slot, for old saves
export const convert=(char,items)=>{const own=[],eq={},w0={dharok:4718,torag:4747,karil:4734,ahrim:4710}[char];const add=(k,id)=>{if(!ITEMS[id])return;own.push(id);eq[k]=id;};add("weapon",w0);const b={dharok:[4716,4720,4722],torag:[4745,4749,4751],karil:[4732,4736,4738],ahrim:[4708,4712,4714]}[char];["head","body","legs"].forEach((k,i)=>add(k,b[i]));for(const k in GEAR[char])for(let i=0;i<(items[k]||0);i++)add(k,GEAR[char][k][i]?.id);if(items.phat)own.push(1038);if(ITEMS[eq.weapon]?.two)delete eq.shield;return{own,eq};};
// ---------- pictures of empty slots. Item pictures are in assets/thumbs.json, made by scripts/build_icons.py
const SLOTART={head:"M8 26V13l8-8 8 8v13h-5v-9h-6v9z",cape:"M11 4h10l5 24H6z",neck:"M6 4c1 10 5 14 10 14S25 14 26 4l-3 0c-1 7-3 11-7 11S10 11 9 4zM13 19h6l-3 9z",ammo:"M9 3l3 9H10v16H8V12H6zM22 3l3 9h-2v16h-2V12h-2z",weapon:"M26 3l3 3L15 21l3 3-2 2-4-4-6 7-3-3 7-6-4-4 2-2 3 3z",body:"M5 7l7-3h8l7 3-2 8-3-1v14H10V14l-3 1z",shield:"M6 5l10-2 10 2v12l-10 12L6 17z",legs:"M9 4h14l1 25h-6l-2-15-2 15H8z",hands:"M9 28V13l3-9h3l1 6 6-1 1 12-3 7z",feet:"M8 5h7v15l9 4v5H8z",ring:"M16 8a10 10 0 100 20 10 10 0 100-20zm0 4a6 6 0 110 12 6 6 0 010-12z"};
const uri=s=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${s}</svg>`);
export const PIC={};for(const k in SLOTART)PIC["slot_"+k]=uri(`<path fill="#2a231a" fill-rule="evenodd" d="${SLOTART[k]}"/>`);
