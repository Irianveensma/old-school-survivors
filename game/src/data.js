export const CHARS={
 torag:{n:"Torag",role:"Melee tank",icon:4745,gear:[4745,4749,4751,4747],idle:"human_ready",walk:"human_walk_f",run:"human_running",atk:["barrow_torag_crush"],type:"melee",dmg:11,cd:.85,reach:2.5,arc:2.3,hp:130,armor:.2,speed:5.9,txt:"Hits slow enemies. Tough."},
 dharok:{n:"Dharok",role:"Melee damage",icon:4716,gear:[4716,4720,4722,4718],idle:"barrow_dharok_ready",walk:"barrow_dharok_walk",run:"barrow_dharok_run",atk:["barrow_dharok_crush","barrow_dharok_slash"],type:"melee",dmg:17,cd:1.15,reach:2.9,arc:2.7,hp:99,armor:.05,speed:6.1,txt:"The lower his health, the harder he hits."},
 karil:{n:"Karil",role:"Ranged",icon:4732,gear:[4732,4736,4738,4734],idle:"barrows_repeating_crossbow_ready",walk:"barrows_repeating_crossbow_walk",run:"barrows_repeating_crossbow_run",atk:["barrows_repeating_crossbow_fire"],type:"bolt",dmg:12,cd:.6,reach:15,hp:95,armor:0,speed:6.6,txt:"Fast bolts that pierce one enemy."},
 ahrim:{n:"Ahrim",role:"Magic",icon:4708,gear:[4708,4712,4714,4710],idle:"human_staffready",walk:"walk_walkingstick",run:"human_halberdrunning",atk:["human_castwave_staff"],type:"wave",dmg:17,cd:1.15,reach:15,hp:92,armor:0,speed:6.1,txt:"Exploding spells. Enemies hit take more damage."}};
// hp, damage, speed, reach, attack clip, moment of the hit (0..1), pause, xp, gold
export const MOBS={
 chicken:{m:"chicken",hp:5,dmg:2,sp:3,re:.7,a:"lore_chicken_attack",h:.45,cd:1.4,xp:1,g:1,die:"lore_chicken_death",s:"chickDie"},
 rat:{m:"rat",hp:9,dmg:4,sp:3.5,re:.8,a:"giant_rat_update_attack",h:.45,cd:1.3,xp:1,g:1,die:"giant_rat_update_death_fast",s:"ratDie"},
 goblin:{m:"goblin",hp:15,dmg:6,sp:3.2,re:1,a:"slice_surface_goblin_armed_attack",h:.5,cd:1.4,xp:2,g:3,die:"slice_surface_goblin_death",s:"gobDie",hs:"gobHit"},
 cow:{m:"cow",hp:34,dmg:9,sp:2.7,re:1,a:"cow_update_attack",h:.5,cd:1.9,xp:4,g:4,die:"cow_update_death",s:"cowDie"},
 wizard:{m:"wizard",hp:20,dmg:10,sp:2.6,re:12,a:"human_caststrike",h:.4,cd:3.2,xp:4,g:6,die:"human_death",proj:{m:"fxFireP",sp:8,sc:.6,s:"fireCast"}},
 skeleton:{m:"skeleton",hp:18,dmg:7,sp:3.2,re:1.1,a:"skeleton_update_attack_sword",h:.5,cd:1.4,xp:2,g:3,die:"skeleton_update_death"},
 ankou:{m:"ankou",hp:30,dmg:9,sp:3.6,re:1,a:"human_unarmedpunch",h:.5,cd:1.3,xp:4,g:5,die:"human_death"},
 hellhound:{m:"hellhound",hp:32,dmg:10,sp:4.7,re:1.1,a:"dog_update_small_dog_attack",h:.5,cd:1.3,xp:4,g:4,die:"dog_update_medium_dog_death"},
 pyrefiend:{m:"pyrefiend",hp:24,dmg:9,sp:2.7,re:11,a:"pyrefiend_casting",h:.5,cd:3.2,xp:4,g:5,die:"pyrefiend_death",proj:{m:"fxFireP",sp:8,sc:.6,s:"fireCast"}},
 bloodveld:{m:"bloodveld",hp:42,dmg:10,sp:3,re:1.4,a:"bloodveld_attack",h:.5,cd:1.6,xp:5,g:6,die:"bloodveld_death"},
 imp:{m:"imp",hp:8,dmg:4,sp:4.4,re:.8,a:"imp_attack",h:.5,cd:1.1,xp:1,g:2,die:"imp_death"},
 guest1:{m:"pk_party_guest_red",hp:12,dmg:4,sp:3.4,re:.9,a:"attack",h:.5,cd:1.2,xp:1,g:3,die:"death",run:1},
 guest2:{m:"pk_party_guest_blue",hp:12,dmg:4,sp:3.4,re:.9,a:"attack",h:.5,cd:1.2,xp:1,g:3,die:"death",run:1},
 guest3:{m:"pk_party_guest_yellow",hp:12,dmg:4,sp:3.4,re:.9,a:"attack",h:.5,cd:1.2,xp:1,g:3,die:"death",run:1},
 blackknight:{m:"blackknight",hp:30,dmg:9,sp:3.1,re:1.1,a:"human_sword_slash",h:.5,cd:1.4,xp:4,g:5,die:"human_death"},
 runepk:{m:"pk_rune_pker",hp:36,dmg:10,sp:4.2,re:1.1,a:"attack",h:.5,cd:1.2,xp:5,g:7,die:"death",run:1},
 rangepk:{m:"pk_ranger_pker",hp:22,dmg:9,sp:3.8,re:13,a:"attack",h:.55,cd:2.6,xp:5,g:7,die:"death",run:1,proj:{m:"arrow",sp:15,sc:1,s:"swing"}},
 magepk:{m:"pk_mage_pker",hp:20,dmg:12,sp:3.5,re:12,a:"attack",h:.5,cd:3.6,xp:5,g:7,die:"death",run:1,proj:{m:"fxIceP",sp:9,sc:.7,s:"iceCast",freeze:.6}}};
Object.assign(MOBS,{
 chin:{m:"chin",hp:10,dmg:4,sp:4.5,re:.7,a:"attack",h:.5,cd:1.4,xp:2,g:2,die:"death",boom:{r:3.1,w:2,p:22,e:45}},
 tzkih:{m:"tzkih",hp:16,dmg:5,sp:4.3,re:.9,a:"attack",h:.5,cd:1.3,xp:2,g:3,die:"death"},
 tzkek:{m:"tzkek",hp:38,dmg:10,sp:2.7,re:1.1,a:"attack",h:.5,cd:1.6,xp:4,g:4,die:"death",sc:.8,split:"kekling"},
 kekling:{m:"tzkek",hp:14,dmg:5,sp:3.6,re:.8,a:"attack",h:.5,cd:1.3,xp:1,g:2,die:"death",sc:.48},
 tokxil:{m:"tokxil",hp:40,dmg:11,sp:2.8,re:13,a:"ranged",h:.55,cd:3,xp:6,g:7,die:"death",sc:.62,proj:{m:"fxSpine",sp:13,sc:.8,s:"swing"}},
 hurkot:{m:"mejkot",hp:110,dmg:10,sp:4,re:1,a:"attack",h:.5,cd:1.5,xp:6,g:6,die:"death",sc:.5,heals:1}});
const F=(style,clip,o={})=>({style,clip,...o});
// strong enemies: `flicks` can only be blocked with the right prayer
export const BOSS={
 strongstack:{n:"Sergeant Strongstack",m:"strongstack",hp:330,sp:3.4,dmg:16,re:1.3,a:"slice_surface_goblin_sergent_attack",die:"slice_surface_goblin_sergent_death",flicks:[F("melee","slice_surface_goblin_sergent_attack")],every:4.6,fd:26,mini:1},
 steelwill:{n:"Sergeant Steelwill",m:"steelwill",hp:330,sp:3,dmg:14,re:1.3,a:"slice_surface_goblin_sergent_attack",die:"slice_surface_goblin_sergent_death",flicks:[F("magic","slice_surface_goblin_sergent_attack",{p:"fxKril"})],every:4.4,fd:26,mini:1},
 grimspike:{n:"Sergeant Grimspike",m:"grimspike",hp:330,sp:3,dmg:14,re:1.3,a:"slice_surface_goblin_sergent_attack",die:"slice_surface_goblin_sergent_death",flicks:[F("missiles","slice_surface_goblin_sergent_attack",{p:"arrow"})],every:4.2,fd:26,mini:1},
 barrowspk:{n:"Barrows PKer",m:"pk_barrows_pker",hp:380,sp:4.2,dmg:16,re:1.3,a:"attack",die:"death",run:1,flicks:[F("melee","attack")],every:4.4,fd:30,mini:1,say:["Sit"]},
 karilpk:{n:"Karil PKer",m:"pk_karil_pker",hp:340,sp:3.8,dmg:12,re:1.3,a:"attack",die:"death",run:1,flicks:[F("missiles","attack",{p:"arrow"})],every:3.6,fd:26,mini:1,say:["ez"]},
 ahrimpk:{n:"Ahrim PKer",m:"pk_ahrim_pker",hp:340,sp:3.6,dmg:12,re:1.3,a:"attack",die:"death",run:1,flicks:[F("magic","attack",{h:"fxIce"})],every:3.8,fd:26,mini:1,say:["Barraged"]},
 mejkot:{n:"Yt-MejKot",m:"mejkot",hp:420,sp:3.4,dmg:16,re:1.3,a:"attack",die:"death",flicks:[F("melee","attack")],every:4.2,fd:28,mini:1},
 tokxilb:{n:"Tok-Xil",m:"tokxil",hp:380,sp:3.2,dmg:13,re:1.3,a:"attack",die:"death",flicks:[F("missiles","ranged",{p:"fxSpine"})],every:3.8,fd:27,mini:1},
 ketzek:{n:"Ket-Zek",m:"ketzek",hp:480,sp:2.9,dmg:16,re:1.5,a:"attack",die:"death",flicks:[F("magic","magic",{p:"fxKetP",h:"fxKetH"})],every:3.8,fd:32,mini:1},
 // the silly ones: ordinary monsters, far too big, with one trick each (toys.js)
 clucker:{n:"Mother Clucker",m:"chicken",hp:2700,sp:3.9,dmg:22,re:1.7,a:"lore_chicken_attack",die:"lore_chicken_death",run:0,sc:5.2,big:1.15,toy:"chicken",tip:"Walk into her eggs to kick them back",flicks:[F("melee","lore_chicken_attack")],every:6,fd:34,say:["Bawk.","BAWK!","Bok bok bok","Have an egg"],sd:"chickDie",ss:"chickDie"},
 cowlossus:{n:"The Cowlossus",m:"cow",hp:2900,sp:3.1,dmg:25,re:2,a:"cow_boss_attack",die:"cow_boss_death",sc:2.3,big:1.4,toy:"cow",tip:"Let her charge past you, then hit her while she is dizzy",flicks:[F("melee","cow_boss_attack")],every:6,fd:38,say:["Moo.","Got milk?","This is my field"],sd:"cowDie",ss:"cowDie",step:"bStep"},
 coatgoblins:{n:"One Normal Man",m:"goblin",hp:2700,sp:2.9,dmg:22,re:1.5,a:"slice_surface_goblin_armed_attack",die:"slice_surface_goblin_death",sc:1.5,big:.75,toy:"goblins",tip:"Kill the goblins that fall off, or they climb back up",flicks:[F("missiles","slice_surface_goblin_armed_attack",{p:"arrow"})],every:5.4,fd:34,say:["Nothing to see here","I am very tall","Stop wobbling!","Which one of us talks?"],sd:"gobDie",ss:"gobHit"},
 bigcheese:{n:"The Big Cheese",m:"rat",hp:2700,sp:4.1,dmg:22,re:1.9,a:"giant_rat_update_attack",die:"giant_rat_update_death",sc:2.7,big:1.2,toy:"rat",tip:"Keep your eyes on the rat with the cheese",flicks:[F("melee","giant_rat_update_attack")],every:6,fd:36,say:["Squeak.","Hands off my cheese","It is a cold day for a rat"],sd:"ratDie",ss:"ratDie"},
 chompzilla:{n:"Chompzilla",m:"chin",hp:2900,sp:3.8,dmg:26,re:1.8,a:"attack",die:"death",sc:8,big:1.2,toy:"chin",tip:"When he swells up: run, or hit him hard enough to let the air out",flicks:[F("magic","attack",{p:"fxFireP",h:"fxFireH"})],every:5.6,fd:40,say:["Boom?","I am fine","Do not poke me"],sd:"bDie",ss:"smack",step:"bStep"},
 // almost everything he does has to be blocked, one miss takes most of your health, and he is hard to hurt until you block
 jad:{n:"TzTok-Jad",m:"jad",hp:24000,sp:2.7,dmg:30,re:-9,a:"bite",die:"death",jad:1,big:2.1,far:24,flicks:[F("magic","fire",{p:"fxJadM",h:"fxFireH"}),F("missiles","stomp",{fall:"fxJadR"}),F("melee","bite")],every:1.7,fd:90,pct:.8,step:"bStep"},
 graardor:{n:"General Graardor",m:"graardor",hp:3000,sp:3.4,dmg:26,re:2.2,a:"godwars_bandos_attack",die:"godwars_bandos_death",flicks:[F("missiles","godwars_bandos_ranged",{p:"fxBandosP",h:"fxBandosH"})],every:5.4,fd:42,slam:"fxBandosH",say:["Death to our enemies!","Brargh!","Break their bones!","For the glory of Bandos!","CHAAARGE!"],sd:"bDie",ss:"bAtt",step:"bStep"},
 zilyana:{n:"Commander Zilyana",m:"zilyana",hp:2400,sp:5,dmg:20,re:1.6,a:"godwars_saradomin_attack",die:"godwars_saradomin_death",flicks:[F("magic","godwars_saradomin_magic_attack",{h:"fxLight"}),F("melee","godwars_saradomin_attack")],every:4.6,fd:36,slam:"fxStrike",say:["Death to the enemies of the light!","Slay the evil ones!","May Saradomin be my sword!"]},
 kree:{n:"Kree'arra",m:"kree",hp:2500,sp:3.8,dmg:20,re:2.4,a:"godwars_armadyl_avatar_claw_attack",die:"godwars_armadyl_avatar_death",flicks:[F("missiles","godwars_armadyl_avatar_wind_attack",{p:"fxKreeR"}),F("magic","godwars_armadyl_avatar_wind_attack",{p:"fxKreeM"})],every:3.6,fd:32,slam:"fxKreeR",say:["Kraaaw!"]},
 wiseman:{n:"The Wise Old Man",m:"wom",hp:1,sp:0,dmg:0,re:0,a:"human_caststrike_staff",die:"human_death",flicks:[],every:9,fd:0,far:99,final:true},
 // Nex: her phases, attacks and lines are in nexfight.js. after: how many bosses must be dead first
 nex:{n:"Nex",m:"nex",nex:1,after:4,len:95,hp:5200,sp:4.4,dmg:24,re:2,far:15,a:"human_sword_slash",die:"human_death",run:"human_running",flicks:[F("magic","human_castteleport",{p:"fxKreeM",h:"fxIce"}),F("missiles","human_bow",{p:"fxKreeR",h:"fxBlood"})],every:5,fd:42,tip:"Five phases. Each one has its own trick"},
 kril:{n:"K'ril Tsutsaroth",m:"kril",hp:3000,sp:3.3,dmg:28,re:2.4,a:"godwars_zamorak_attack",die:"godwars_zamorak_death",flicks:[F("magic","godwars_zamorak_magic_attack",{p:"fxKril"}),F("melee","godwars_zamorak_attack")],every:4.8,fd:44,slam:"fxFireH",say:["Attack them, you dogs!","Forward!","YARRRRRRR!","Rend them limb from limb!"]},
 glitched:{n:"The 6-6-6 PKer",m:"pk_glitched_pker",hp:2600,sp:5,dmg:22,re:1.5,a:"attack",die:"death",run:1,blink:1,flicks:[F("melee","attack"),F("magic","attack",{h:"fxIce"})],every:3.6,fd:36,slam:"fxBlood",say:["Why can you not fight back?","I can hit everyone","Safe spot? No such thing","Sit"]},
 // Durial321: see durial.js
 // the islands, see isle.js. lvl of the zone does the rest of the balance
 mother:{n:"Dagannoth Mother",m:"mother",isle:1,mini:1,len:48,hp:1500,sp:3.3,dmg:125,re:2,far:15,a:"attack",die:"die",run:0,big:1.25,flicks:[F("magic","cast",{p:"e_pearth",h:"e_earth"}),F("melee","slam"),F("missiles","cast",{p:"e_searth"})],every:5.4,fd:40,sd:"bDie",tip:"Read her casts, and jump over the waves"},
 queen:{n:"Kalphite Queen",m:"queen",isle:1,mini:1,len:60,hp:1800,sp:4,dmg:104,re:2,far:15,a:"attack",die:"die",run:0,big:1.3,flicks:[F("magic","cast",{p:"e_pfire",h:"e_fire"}),F("missiles","cast",{p:"e_sfire"}),F("melee","slam")],every:5,fd:46,sd:"bDie",tip:"Stay ahead of the fire that turns"},
 vetion:{n:"Vet'ion",m:"vetion",isle:1,mini:1,len:75,hp:2100,sp:4.4,dmg:80,re:2.2,far:15,a:"attack",die:"die",run:0,big:.9,flicks:[F("magic","cast",{p:"e_pdeath",h:"e_death"}),F("melee","slam"),F("missiles","cast",{p:"e_sdeath"})],every:4.8,fd:50,sd:"bDie",tip:"What is safe now is not safe next"},
 zuk:{n:"TzKal-Zuk",m:"zuk",isle:1,mini:1,len:90,hp:2400,sp:3.6,dmg:68,re:2.4,far:16,a:"attack",die:"die",run:0,big:1.45,flicks:[F("magic","cast",{p:"e_pblood",h:"e_blood"}),F("missiles","cast",{p:"e_sblood"}),F("melee","slam")],every:4.5,fd:54,sd:"bDie",tip:"When he fires, stand in the moving circle"},
 durial:{n:"Durial321",m:"pk_glitched_pker",dur:1,after:1,wake:["Somebody is screaming","Then everybody is",10],len:90,hp:4200,sp:5,dmg:58,re:1.6,far:14,a:"attack",die:"death",run:1,flicks:[F("melee","attack"),F("magic","attack",{h:"fxIce"}),F("missiles","attack",{p:"arrow"})],every:5,fd:60,tip:"He hunts the crowd. Hit him hard and he lets go"},
 maxed:{n:"Maxed PKer",m:"pk_maxed_pker_melee",hp:3200,sp:4.8,dmg:24,re:1.5,a:"attack",die:"death",run:1,flicks:[F("melee","attack",{as:"pk_maxed_pker_melee"}),F("missiles","attack",{as:"pk_maxed_pker_ranged",p:"arrow"}),F("magic","attack",{as:"pk_maxed_pker_magic",h:"fxIce"})],every:3.1,fd:38,slam:"fxIce",say:["Skull up","Tribrid diff","Nice bank","Sit"]}};
// positions are real world tiles
export const STAGES={
 final:{n:"The Vault",sub:"No checkpoints. No mercy.",hidden:true,at:[30,21],fog:[.13,.14,.19],near:26,far:80,mobs:[],minis:[],bosses:[["wiseman",30,30]],also:["kril","fxKril","fxLight","fxLevel","portal"]},
 open:{n:"Open World",sub:"Six regions to free, one road at a time",at:[287,284],fog:[.6,.73,.8],near:48,far:124,mobs:[],minis:[],bosses:[]},
 lumbridge:{n:"Lumbridge",sub:"The Cowlossus is loose",at:[3222,3219],fog:[.56,.68,.78],near:40,far:88,mobs:[[0,"chicken",3],[0,"rat",3],[12,"goblin",7],[70,"cow",2],[100,"wizard",1.4]],minis:["strongstack","steelwill","grimspike"],bosses:[["cowlossus",3246,3245]]},
 falador:{n:"Falador",sub:"The Falador Massacre",at:[2965,3380],fog:[.62,.7,.76],near:42,far:90,mobs:[[0,"guest1",3],[0,"guest2",3],[0,"guest3",3],[60,"blackknight",3],[110,"runepk",3],[170,"rangepk",1.2]],minis:["barrowspk","karilpk","ahrimpk"],bosses:[["glitched",3046,3372],["durial",2965,3386]]},
 wilderness:{n:"Wilderness",sub:"PKers on the prowl",at:[3203,3655],fog:[.23,.2,.2],near:28,far:72,light:.86,mobs:[[0,"skeleton",6],[25,"runepk",3],[60,"ankou",4],[80,"rangepk",1.6],[110,"magepk",1.4],[160,"hellhound",3]],minis:["karilpk","ahrimpk","barrowspk"],bosses:[["maxed",3166,3676]]},
 godwars:{n:"God Wars Dungeon",sub:"Four generals, and what they guard",at:[2882,5310],fog:[.36,.42,.5],near:32,far:78,light:.94,mobs:[[0,"goblin",6],[0,"imp",3],[35,"hellhound",3],[70,"pyrefiend",1.4],[110,"bloodveld",4]],minis:["strongstack","steelwill","grimspike"],bosses:[["graardor",2870,5359],["kree",2833,5302],["kril",2927,5325],["zilyana",2858,5266],["nex",2921,5344]],
  // boss, god, colour, portal at the entrance, portal at the door of the room
  portals:[["graardor","Bandos",0xd8912a,2875,5304,2859,5354],["kree","Armadyl",0xe8f0f4,2879,5304,2839,5291],["kril","Zamorak",0xe03020,2884,5304,2925,5337],["zilyana","Saradomin",0x4a80f0,2888,5304,2852,5266]]},
 fightcave:{n:"TzHaar Fight Cave",sub:"TzTok-Jad. Flick or die.",at:[2400,5080],fog:[.13,.05,.035],near:26,far:66,light:.86,mobs:[[0,"tzkih",6],[20,"tzkek",4],[75,"tokxil",1.3]],minis:["mejkot","tokxilb","ketzek"],bosses:[["jad",2400,5092]],also:["fxHeal","mejkot"],drill:["jad"]}};
export const UPS={
 strength:{n:"Strength",i:"strength",max:8,t:"+18% damage"},attack:{n:"Attack",i:"attack",max:6,t:"Attack 12% faster"},hitpoints:{n:"Hitpoints",i:"hitpoints",max:6,t:"+18 health and faster healing"},defence:{n:"Defence",i:"defence",max:6,t:"Take 9% less damage"},agility:{n:"Agility",i:"agility",max:5,t:"Move 7% faster, dash more often"},prayer:{n:"Prayer",i:"prayer",max:5,t:"Blocked attacks heal 3 health, longer perfect flick"},slayer:{n:"Slayer",i:"slayer",max:5,t:"+6% critical hits"},thieving:{n:"Thieving",i:"thieving",max:4,t:"More coins, bigger pickup range"},magicsk:{n:"Magic",i:"magicsk",max:5,t:"Spells hit 20% harder"},
 ice:{n:"Ice Barrage",i:"ice",max:6,sp:1,t:"Freezes a group"},blood:{n:"Blood Barrage",i:"blood",max:6,sp:1,t:"Damages a group and heals you"},firewave:{n:"Fire Wave",i:"firewave",max:6,sp:1,t:"Burns through a line of enemies"},sara:{n:"Saradomin Strike",i:"sarastrike",max:6,sp:1,t:"Strikes the strongest enemy nearby"},cannon:{n:"Dwarf Multicannon",i:"cannon",max:6,sp:1,t:"Sets up a cannon that fires around it"},vengeance:{n:"Vengeance",i:"vengeance",max:5,sp:1,t:"The next hit you take is returned to everyone nearby"},
 // abilities from the skills, in abil.js
 whirl:{n:"Whirlwind",i:"a_whirl",max:5,sp:1,t:"Spin around and hit everything next to you"},
 bleed:{n:"Bleed",i:"a_bleed",max:5,sp:1,t:"Your weapon makes enemies bleed, up to three times over"},
 burst:{n:"Death burst",i:"a_burst",max:5,sp:1,t:"Enemies you kill can explode and hurt those around them"},
 wood:{n:"Woodcutting: thrown axe",i:"a_wood",max:5,sp:1,t:"An axe flies out, cuts through enemies and comes back"},
 fish:{n:"Fishing: harpoon",i:"a_fish",max:5,sp:1,t:"Pulls strong enemies towards you from far away"},
 rush:{n:"Agility: charge",i:"a_rush",max:5,sp:1,t:"Your dash hurts everything you go through"},
 burn:{n:"Firemaking: burning trail",i:"a_burn",max:5,sp:1,t:"You leave fire behind you as you run"},
 mine:{n:"Mining: rockfall",i:"a_mine",max:5,sp:1,t:"Rocks fall on enemies and stun them"},
 farm:{n:"Farming: grasping vines",i:"a_farm",max:5,sp:1,t:"Vines hold a group in place and hurt it"},
 hunt:{n:"Hunter: snares",i:"a_hunt",max:5,sp:1,t:"You leave traps that snap shut on enemies"},
 pocket:{n:"Thieving: pickpocket",i:"a_pocket",max:5,sp:1,t:"Stuns the closest enemy and takes its coins"},
 cook:{n:"Cooking: field kitchen",i:"a_cook",max:5,sp:1,t:"Makes food that heals. Burnt food is thrown and explodes"},
 herb:{n:"Herblore: poison flask",i:"a_herb",max:5,sp:1,t:"Throws a flask that leaves a poison cloud"},
 smith:{n:"Smithing: anvil",i:"a_smith",max:5,sp:1,t:"An anvil lands on the strongest enemy and breaks its armour"},
 gems:{n:"Crafting: circling gems",i:"a_gems",max:5,sp:1,t:"Gems circle you and shatter on enemies"},
 rune:{n:"Runecraft: wild runes",i:"a_rune",max:5,sp:1,t:"Fires a random rune: water slows, fire burns, air pushes, earth stuns"},
 dummy:{n:"Construction: training dummy",i:"a_dummy",max:5,sp:1,t:"Enemies attack the dummy instead of you, until it falls apart"},
 mark:{n:"Slayer: death mark",i:"a_mark",max:5,sp:1,t:"The strongest enemy nearby takes more damage until it dies"},
 thrall:{n:"Thralls",i:"a_thrall",max:5,sp:1,t:"A risen skeleton fights beside you, later an ankou too"},
 whirlPull:{n:"Tornado",of:"whirl",i:"a_whirl",max:1,t:"Pulls enemies in while you spin"},
 bleedSlow:{n:"Deep wounds",of:"bleed",i:"a_bleed",max:1,t:"Bleeding enemies are slowed"},
 burstChain:{n:"Chain reaction",of:"burst",i:"a_burst",max:1,t:"Explosions can set off more explosions"},
 woodTwin:{n:"Second axe",of:"wood",i:"a_wood",max:1,t:"Also throws one behind you"},
 fishFood:{n:"Fresh catch",of:"fish",i:"a_fish",max:1,t:"Heals you for every enemy you hook"},
 rushMark:{n:"Marks of grace",of:"rush",i:"a_rush",max:1,t:"Every enemy you hit makes the next dash come sooner"},
 burnLong:{n:"Magic logs",of:"burn",i:"a_burn",max:1,t:"The fire burns almost twice as long"},
 mineOre:{n:"Rich ore",of:"mine",i:"a_mine",max:1,t:"Rocks often leave coins"},
 farmCrop:{n:"Harvest",of:"farm",i:"a_farm",max:1,t:"Enemies that die in the vines can leave food"},
 huntChin:{n:"Chinchompa traps",of:"hunt",i:"a_hunt",max:1,t:"Traps explode and hit a whole group"},
 pocketGang:{n:"Rogues' den",of:"pocket",i:"a_pocket",max:1,t:"Robs three enemies at once"},
 cookGlove:{n:"Cooking gauntlets",of:"cook",i:"a_cook",max:1,t:"Food heals more, burnt food explodes wider"},
 herbWeak:{n:"Weakening mix",of:"herb",i:"a_herb",max:1,t:"Poisoned enemies take 25% more damage"},
 smithTwin:{n:"Second anvil",of:"smith",i:"a_smith",max:1,t:"Hits two enemies"},
 gemsWide:{n:"Dragonstone",of:"gems",i:"a_gems",max:1,t:"Gems hit everything around them when they shatter"},
 runeTwin:{n:"Double runes",of:"rune",i:"a_rune",max:1,t:"Fires two runes at a time"},
 dummyFire:{n:"Stuffed with gunpowder",of:"dummy",i:"a_dummy",max:1,t:"The dummy explodes wider and harder"},
 markReap:{n:"Bounty",of:"mark",i:"a_mark",max:1,t:"A marked enemy that dies gives health and special energy"},
 thrallHeal:{n:"Dark bond",of:"thrall",i:"a_thrall",max:1,t:"Every hit by a thrall heals you a little"},
 // power-ups that change how an ability works. `of`: the ability, which has to be level 2 first
 iceBrittle:{n:"Brittle ice",of:"ice",i:"ice",max:1,t:"Frozen enemies take 50% more damage"},iceTwin:{n:"Twin barrage",of:"ice",i:"ice",max:1,t:"Freezes a second group with every cast"},
 bloodFeast:{n:"Blood feast",of:"blood",i:"blood",max:1,t:"Heals twice as much"},bloodWide:{n:"Blood tide",of:"blood",i:"blood",max:1,t:"Hits a 60% wider area"},
 fireSurge:{n:"Fire Surge",of:"firewave",i:"firewave",max:1,t:"Casts two extra waves"},fireBack:{n:"Backdraft",of:"firewave",i:"firewave",max:1,t:"Also burns everything behind you"},
 saraStorm:{n:"Holy storm",of:"sara",i:"sarastrike",max:1,t:"Strikes two more enemies"},saraPray:{n:"Saradomin's favour",of:"sara",i:"sarastrike",max:1,t:"Every cast gives 5% special attack"},
 cannonGranite:{n:"Granite cannonballs",of:"cannon",i:"cannon",max:1,t:"Cannonballs explode"},cannonFast:{n:"Double loader",of:"cannon",i:"cannon",max:1,t:"The cannon fires 50% faster"},
 vengeHeal:{n:"Vengeful spirit",of:"vengeance",i:"vengeance",max:1,t:"Heals you for a quarter of your health when it goes off"},vengeFast:{n:"Short temper",of:"vengeance",i:"vengeance",max:1,t:"Ready again in half the time"}};
// what the slayer master sends you after: [names on the task, how many at the start]
export const SLAY={chicken:["chickens",12],rat:["giant rats",12],goblin:["goblins",15],cow:["cows",10],wizard:["wizards",8],skeleton:["skeletons",15],ankou:["ankou",12],hellhound:["hellhounds",10],pyrefiend:["pyrefiends",8],bloodveld:["bloodvelds",10],imp:["imps",12],blackknight:["black knights",12],runepk:["rune PKers",10],rangepk:["ranger PKers",8],magepk:["mage PKers",8],guest1:["red party guests",10],guest2:["blue party guests",10],guest3:["yellow party guests",10],tzkih:["TzKih",15],tzkek:["TzKek",10],tokxil:["TokXil",6]};
// gear: each slot has two upgrades above what you start with. The newest one is what you wear, and what counts.
const W=(id,n,t,o)=>({id,n,t,...o});const sword={idle:"dh_sword_update_ready",walk:"dh_sword_update_walk",run:"dh_sword_update_run",atk:["dh_sword_update_slash","dh_sword_update_smash"]},hands={idle:"human_ready",walk:"human_walk_f",run:"human_running"};
const NECK={melee:W(19553,"Amulet of torture","+16% critical hits, they hit 25% harder",{crit:.16,critx:.25}),bolt:W(19547,"Necklace of anguish","+16% critical hits, they hit 25% harder",{crit:.16,critx:.25}),wave:W(12002,"Occult necklace","+10% critical hits, spells hit 25% harder",{crit:.1,spell:.25})};
const GLOVE={melee:W(22981,"Ferocious gloves","Attack 22% faster",{cd:.22}),bolt:W(26235,"Zaryte vambraces","Attack 22% faster",{cd:.22}),wave:W(19544,"Tormented bracelet","Attack 22% faster",{cd:.22})};
const BOOT={melee:[W(11840,"Dragon boots","Move 5% faster",{speed:.05}),W(13239,"Primordial boots","+10% damage, move 9% faster",{dmg:.1,speed:.09})],bolt:[W(2577,"Ranger boots","Move 5% faster",{speed:.05}),W(13237,"Pegasian boots","+10% damage, move 9% faster",{dmg:.1,speed:.09})],wave:[W(6920,"Infinity boots","Move 5% faster",{speed:.05}),W(13235,"Eternal boots","+10% damage, move 9% faster",{dmg:.1,speed:.09})]};
const CAPE=k=>[W(6570,"Fire cape","+12% damage",{dmg:.12}),k==="bolt"?W(22109,"Ava's assembler","+25% damage, bolts pierce one more enemy",{dmg:.25,pierce:1}):W(21295,"Infernal cape","+28% damage",{dmg:.28})];
const set=(a,b)=>({head:[W(a[0],a[1],"+10 health, 4% less damage taken",{hp:10,arm:.04}),W(b[0],b[1],"+22 health, 7% less damage taken",{hp:22,arm:.07})],body:[W(a[2],a[3],"8% less damage taken",{arm:.08}),W(b[2],b[3],"+12 health, 14% less damage taken",{hp:12,arm:.14})],legs:[W(a[4],a[5],"6% less damage taken",{arm:.06}),W(b[4],b[5],"+8 health, 11% less damage taken",{hp:8,arm:.11})]});
const BANDOS=[10828,"Helm of neitiznot",11832,"Bandos chestplate",11834,"Bandos tassets"],TORVA=[26382,"Torva full helm",26384,"Torva platebody",26386,"Torva platelegs"],JUST=[22326,"Justiciar faceguard",22327,"Justiciar chestguard",22328,"Justiciar legguards"],ARMA=[11826,"Armadyl helmet",11828,"Armadyl chestplate",11830,"Armadyl chainskirt"],MASORI=[27226,"Masori mask",27229,"Masori body",27232,"Masori chaps"],MYSTIC=[4089,"Mystic hat",4091,"Mystic robe top",4093,"Mystic robe bottom"],ANC=[21018,"Ancestral hat",21021,"Ancestral robe top",21024,"Ancestral robe bottom"];
const rest=k=>({cape:CAPE(k),neck:[W(6585,"Amulet of fury","+8% critical hits",{crit:.08}),NECK[k]],hands:[W(7462,"Barrows gloves","Attack 10% faster",{cd:.1}),GLOVE[k]],feet:BOOT[k]});
export const GEAR={
 dharok:{weapon:[W(11802,"Armadyl godsword","+30% damage, special attack hits 50% harder",{dmg:.3,special:.5,use:sword}),W(22325,"Scythe of vitur","+65% damage, hits everything in front of you",{dmg:.65,use:{idle:"scythe_of_vitur_ready",walk:"human_halberdwalk_f",run:"human_halberdrunning",atk:["scythe_of_vitur_attack"],arc:3.9,reach:3.5}})],...set(BANDOS,TORVA),...rest("melee")},
 torag:{weapon:[W(13576,"Dragon warhammer","+30% damage, slows longer. Frees your off hand",{dmg:.3,slow:1.2,use:{...hands,atk:["human_axe_chop"]}}),W(24417,"Inquisitor's mace","+65% damage, slows longer",{dmg:.65,slow:1.2,use:{...hands,atk:["human_axe_chop"],reach:2.8}})],shield:[W(11283,"Dragonfire shield","6% less damage taken, breathes fire after 6 hits",{arm:.06,dfs:1}),W(12817,"Elysian spirit shield","12% less damage taken, 30% chance to take a quarter",{arm:.12,ely:.3})],...set(BANDOS,JUST),...rest("melee")},
 karil:{weapon:[W(11785,"Armadyl crossbow","+30% damage, bolts pierce one more enemy",{dmg:.3,pierce:1,use:{...hands,atk:["xbows_human_fire_and_reload"]}}),W(20997,"Twisted bow","+60% damage, 25% more against strong enemies",{dmg:.6,pierce:1,boss:.25,use:{...hands,atk:["human_bow"]}})],...set(ARMA,MASORI),...rest("bolt")},
 ahrim:{weapon:[W(4675,"Ancient staff","+30% damage, may freeze what it hits",{dmg:.3,freeze:.18}),W(27275,"Tumeken's shadow","+65% damage, bigger explosions",{dmg:.65,splash:.9,freeze:.18,use:{idle:"toa_sot_ready",atk:["toa_sot_cast_b"]}})],...set(MYSTIC,ANC),...rest("wave")}};
export const SLOTS=["head","cape","neck","weapon","body","shield","legs","hands","feet"];
export const SETS={dharok:["Bandos","Torva"],torag:["Bandos","Justiciar"],karil:["Armadyl","Masori"],ahrim:["Mystic","Ancestral"]};
export const PHAT={id:1038,n:"Red partyhat",t:"Does nothing. Priceless."};

// special events: someone shows up for a short while, be quick to find them
export const EVENTS={
 sandwich:{n:"Sandwich lady",m:"sandwich",say:"You look hungry to me!"},
 bob:{n:"Evil Bob",m:"evilbob",say:"Bring me fish, servant!"},
 genie:{n:"Genie",m:"genie",say:"Ah, so you found me, master!"},
 damien:{n:"Sergeant Damien",m:"damien",say:"Drill time, private!"},
 oldman:{n:"Mysterious Old Man",m:"oldman",say:"I have something for you"},
 dwarf:{n:"Drunken Dwarf",m:"dwarf",say:"I 'new it were you, matey!"}};
export const FOOD=[[6961,"Baguette"],[6962,"Triangle sandwich"],[6965,"Square sandwich"],[6963,"Roll"],[2327,"Meat pie"],[1971,"Kebab"],[1973,"Chocolate bar"]];
