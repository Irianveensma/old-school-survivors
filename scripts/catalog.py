import json,re
S=json.load(open('work/seqs.json'));N={n['id']:n for n in json.load(open('work/npcs.json'))};W=json.load(open('work/want.json'))
hum=S['808']['sk'];KEY='ATTACK|DEATH|SPECIAL|SLAM|MAGIC|RANGE|MELEE|CAST|FIREBREATH|SPAWN|WALK|RUN|READY|IDLE|SMASH|DASH|STUN|ENRAGE|ROOSTER|SPRAY|SPIT|360|SCREAM|EXPLOSION|SUMMON|ENTANGLE|TELEPORT|JAD|CHARGE|WAKE'
BAD='PET|NO_?SOUND|TRANSPARENT|_PVN|THRALL|CHAMPION|HEADLESS|FEYAL|SEA_|PITFALL|WALKMERGE|FASTER|SINGLEFRAME|LEAGUE|MYQ6'
def pick(n,extra=[]):
    st,wk=n.get('st',-1),n.get('wk',-1);out=[]
    for i,l in((st,'idle'),(wk,'walk')):
        if str(i) in S and i not in [x[1] for x in out]: out.append([l,i])
    s=S.get(str(st))
    if not s: return out+[[S[str(i)].get('n','anim').lower(),i] for i in extra]
    if extra: return out+[[S[str(i)]['n'].lower(),i] for i in extra if i not in(st,wk)]
    nm=s.get('n') or '';ref=[t for t in nm.split('_') if t]
    while len(ref)>1 and (ref[-1] in('READY','IDLE','STANDING','WALK','SITTING','LARGE','NORMAL','GRIZZLY','SILENT','FLY','FLIGHT','GROUNDED') or ref[-1].isdigit()): ref.pop()
    if s['sk']==hum: return out+[['attack',422],['death',836]]
    c=[]
    for i,x in S.items():
        a=x.get('n')
        if not a or int(i) in(st,wk) or not re.search(KEY,a) or re.search(BAD,a): continue
        if not s.get('maya') and x['sk']!=s['sk']: continue
        k=0
        for p,q in zip(ref,a.split('_')):
            if p!=q: break
            k+=1
        c.append((k,int(i),a))
    if not c: return out
    m=max(k for k,_,_ in c)
    if s.get('maya') and m<2: return out
    need=m if len({k for k,_,_ in c})>1 else 0
    c=[x for x in c if x[0]>=need]
    c.sort(key=lambda x:(not re.search('ATTACK|DEATH|SPECIAL|MELEE|MAGIC|RANGE',x[2]),x[1]))
    return out+[[a.lower(),i] for _,i,a in c[:12]]
def npc(cat,name,id=None,extra=[],label=None):
    n=N[id] if id else N[W[name][0]['id']]
    return dict(cat=cat,name=label or name,id=n['id'],kind='npc',anims=pick(n,extra))
C=[]
def add(cat,l):
    for x in l.split('|'):
        x=x.strip();m=re.match(r'(.+?)@(\d+)(?::([\d,]+))?(?:=(.+))?$',x)
        C.append(npc(cat,m[1],int(m[2]),[int(i) for i in m[3].split(',')] if m and m[3] else [],m[4]) if m else npc(cat,x))
G='390,836';MG='1162,1167,1979,836'
add('characters',f'Wise Old Man@8154:{MG}|Vannaka@403:7045,7054,836|Hans@3105:866,862,836|Gnome child@6077|Bob@2635=Bob the Cat|Evil Bob@390|Party Pete@5792:866,784,836|Nieve@7108:1162,390,836|Duradel@13441:390,836|Turael@13433:{G}|Mazchna@13438:{G}|King Roald@4163:390,836|Zanik@4511|Lumbridge Guide@306:862,836|Black Knight@516:{G}|White Knight@1829:{G}|Dark wizard@2056:711,1979,836|Guard@3361:{G}|Man@1118:422,836')
add('enemies','Cow@2790|Chicken@3316|Goblin@2488:6184,6185,6182|Giant rat@7223|Imp@5728|Rock Crab@100|Skeleton@70|Zombie@6741|Ghost@12254|Ankou@7864:422,836|Mummy@720:5549,5554,5555|Werewolf|Troll|Dagannoth@140|Kalphite Worker@955|Kalphite Soldier@138|Hill Giant@2098:4652,4653|Moss giant@8736:4658,4659|Fire giant@7251:4666,4667,4668|Ice giant@7878:4672,4673|Green dragon@7868:80,81,91,92|Blue dragon@265:80,81,91,92|Red dragon@247:80,81,91,92|Black dragon@7861:80,81,91,92|Lesser demon@7248:64,69,67|Greater demon@7246:64,69,67|Black demon@7874:64,69,67|Hellhound@7877:6562,6564|TzHaar-Ket@7679|Tz-Kih|Tz-Kek|Tok-Xil|Yt-MejKot|Ket-Zek')
add('slayer','Crawling Hand@453|Cave crawler|Banshee|Rockslug|Cockatrice|Pyrefiend|Basilisk|Infernal Mage@443:1162,1979,836|Bloodveld|Jelly|Turoth|Cave horror|Aberrant spectre|Dust devil|Kurask|Skeletal Wyvern@465:2985,2986,2987,2988|Gargoyle|Nechryael|Abyssal demon@415|Cave kraken|Dark beast|Smoke devil|Wyrm@8611|Drake|Hydra')
add('superiors','Crushing hand|Chasm crawler|Screaming banshee|Giant rockslug|Cockathrice|Flaming pyrelord@12453|Monstrous basilisk|Malevolent Mage@12456:1162,1979,836|Insatiable bloodveld|Vitreous jelly|Spiked turoth|Cave abomination|Abhorrent spectre|Choke devil|King kurask|Marble gargoyle|Nechryarch|Greater abyssal demon|Night beast|Nuclear smoke devil|Shadow Wyrm@10399|Guardian Drake|Colossal Hydra')
add('bosses-godwars',"General Graardor@2215|Sergeant Strongstack|Sergeant Steelwill|Sergeant Grimspike|Kree'arra@3162|Wingman Skree@3163:6952,6953,6955,6959,6975|Flockleader Geerin@3164:6955,6956,6959|Flight Kilisa@3165:6957,6956,6959|Commander Zilyana@2205:6967,6970,6968|Starlight@2206:6376,6377|Growler@2207:7034,7036,7037|Bree@2208:7026,7028|K'ril Tsutsaroth@3129:6947,6948,6949,6950|Tstanon Karlak@3130:64,67|Zakl'n Gritch@3131:64,69,67|Balfrug Kreeyath@3132:64,69,67|Nex@11278|Fumus|Umbra|Cruor|Glacies")
add('bosses-quest','Count Draynor@3481:422,836|Elvarg@817:80,81,82,83,91,92|Evil Chicken|Barrelchest|Delrith@5079:64,69,67|Jungle Demon@1443:64,69,67|Black Knight Titan|Dad@4130:284,1158,287|Ice Troll King@5822:284,1158,287|Vorkath@8061|Zombified Spawn|Glough@7101:4652,4653,4666|Demonic gorilla|Fragment of Seren|Galvek@8094|Vardorvis@12223|Duke Sucellus@12191|The Leviathan@12214|The Whisperer@12204|Phantom Muspah')
add('bosses-slayer','Abyssal Sire@5886|Spawn@5916=Abyssal Sire Spawn|Scion|Cerberus@5862|Summoned Soul|Alchemical Hydra@8615=Alchemical Hydra Green|Alchemical Hydra@8619=Alchemical Hydra Blue|Alchemical Hydra@8620=Alchemical Hydra Red|Alchemical Hydra@8621=Alchemical Hydra Grey|Kraken@494|Thermonuclear smoke devil@499|Dusk@7887|Dawn@7852|Araxxor@13668')
add('bosses-iconic',"King Black Dragon@239:80,81,82,83,84,91,92|Kalphite Queen@963|Kalphite Queen@965=Kalphite Queen Airborne|Zulrah@2042=Zulrah Green|Zulrah@2043=Zulrah Red|Zulrah@2044=Zulrah Blue|TzTok-Jad@3127|TzKal-Zuk@7706|Corporeal Beast|Giant Mole|Dagannoth Rex@2267|Dagannoth Prime@2266|Dagannoth Supreme@2265|Chaos Elemental|Callisto@6503:4925,4929|Venenatis@6504:5319,5322,5321|Vet'ion@6611|Scorpia|Obor@7416:4652,4653|Bryophyta@8195:4658,4659|Sarachnis|Scurrius@7222|Skotizo@7286:64,69,67|Tekton|The Nightmare@9425|Verzik Vitur@8374|The Maiden of Sugadinti|Hespori|The Mimic@7979")
add('extras','Adventurer@753=Soup Pot Game Over|Penguin|Sheep@5726|Undead cow|Undead chicken|Duck')
EQ=json.load(open('data/equipment.json'))
def eid(n):
    r=[x for x in EQ if x['name'].lower()==n.lower()]
    r.sort(key=lambda x:x['version'] in('','Undamaged','Charged','Normal','Unpoisoned','Active','Standard'),reverse=True);return r[0]['id'],r[0]
def items(cat,l):
    for x in l.split('|'):
        n,_,i=x.partition('@');d=None
        if i: i=int(i)
        else: i,d=eid(n)
        C.append(dict(cat=cat,name=n,id=i,kind='item',anims=[]))
items('weapons-melee',"Rune scimitar|Dragon scimitar|Dragon dagger|Dragon longsword|Dragon mace|Dragon battleaxe|Dragon halberd|Dragon 2h sword|Rune 2h sword|Abyssal whip|Abyssal tentacle|Abyssal dagger|Abyssal bludgeon|Granite maul|Elder maul|Dragon warhammer|Dragon claws|Armadyl godsword|Bandos godsword|Saradomin godsword|Zamorak godsword|Ancient godsword|Saradomin sword|Scythe of vitur|Ghrazi rapier|Inquisitor's mace|Osmumten's fang|Voidwaker|Soulreaper axe|Noxious halberd|Dragon hunter lance|Zamorakian spear|Dharok's greataxe|Torag's hammers|Guthan's warspear|Verac's flail|Tzhaar-ket-om|Barrelchest anchor|Excalibur|Silverlight|Darklight|Arclight|Emberlight|Dinh's bulwark|Rubber chicken|Frying pan")
items('weapons-ranged',"Magic shortbow|Dark bow|Twisted bow|Crystal bow|Bow of faerdhinen (c)|Craw's bow|3rd age bow|Rune crossbow|Armadyl crossbow|Zaryte crossbow|Dragon hunter crossbow|Karil's crossbow|Toxic blowpipe|Heavy ballista|Dragon knife|Toktz-xil-ul|Black chinchompa")
items('weapons-magic',"Staff of fire|Mystic fire staff|Ancient staff|Iban's staff|Saradomin staff|Guthix staff|Zamorak staff|Ahrim's staff|Slayer's staff|Trident of the seas|Trident of the swamp|Sanguinesti staff|Tumeken's shadow|Kodai wand|Master wand|Nightmare staff|Staff of the dead|Toxic staff of the dead|3rd age wand|Tome of fire")
items('gear',"Dharok's helm|Dharok's platebody|Dharok's platelegs|Torag's helm|Torag's platebody|Torag's platelegs|Guthan's helm|Guthan's platebody|Guthan's chainskirt|Verac's helm|Verac's brassard|Verac's plateskirt|Karil's coif|Karil's leathertop|Karil's leatherskirt|Ahrim's hood|Ahrim's robetop|Ahrim's robeskirt|Rune full helm|Rune platebody|Rune platelegs|Dragon full helm|Dragon med helm|Dragon chainbody|Dragon platebody|Dragon platelegs|Dragon boots|Bandos chestplate|Bandos tassets|Bandos boots|Torva full helm|Torva platebody|Torva platelegs|Justiciar faceguard|Justiciar chestguard|Justiciar legguards|Obsidian platebody|Fighter torso|Armadyl helmet|Armadyl chestplate|Armadyl chainskirt|Masori mask|Masori body|Masori chaps|Black d'hide body|Ancestral hat|Ancestral robe top|Ancestral robe bottom|Mystic hat|Mystic robe top|Mystic robe bottom|Void melee helm|Void knight top|Void knight robe|Slayer helmet|Black mask|Serpentine helm|Helm of neitiznot|Red partyhat|Blue partyhat|Santa hat|Fire cape|Infernal cape|Ava's assembler|Dragon defender|Avernic defender|Dragonfire shield|Elysian spirit shield|Spectral spirit shield|Arcane spirit shield|Rune kiteshield|Crystal shield|Primordial boots|Pegasian boots|Eternal boots|Barrows gloves|Tormented bracelet|Zaryte vambraces|Ferocious gloves|Ranger boots|Infinity boots|Amulet of fury|Amulet of torture|Necklace of anguish|Occult necklace")
def objs(l):
    for x in l.split('|'):
        n,i=x.split('@');C.append(dict(cat='objects',name=n,id=int(i),kind='object',anims=[]))
objs("Wooden chest@375|Treasure chest@18804|Grand Gold Chest@20946|Brimstone chest@34660|Larrans chest@34829|Elven Crystal Chest@36581|Reward Chest@35988|Altar@409|Chaos altar@61|Bandos altar@26366|Armadyl altar@26365|Saradomin altar@26364|Zamorak altar@26363|Portal@4150|Barrows Portal@37591|Teleport Platform@35965|Obelisk@6483|Pool of Refreshment@39651|Ornate pool of Rejuvenation@29241|Dwarf multicannon@6|Fairy ring@12003|Spirit tree@26259|Tree@1276|Oak tree@4533|Willow tree@4534|Yew tree@4536|Magic tree@4537|Dead tree@1282|Bush@1118|Fern@1298|Mushroom@1163|Rock@1996|Boulder@2919|Runite rocks@11376|Stalagmite@3825|Stalagmites@3232|Crystal@9751|Pillar@2440|Statue@574|Statue 2@576|Gravestone@404|Gravestone 2@9359|Sarcophagus@6512|Totem Pole@870|Throne@1097|Ibans Throne@3348|Standing torch@724|Fire@3769|Bonfire@29300|Cauldron@692|Barrel@362|Crate@63|Tent@3983|Fountain@879|Well@878|Anvil@2031|Furnace@2030|Bank booth@10083|Fence@2068|Gate@37|Large door@71|Cave entrance@2804|Banner@10564|Skeleton@5358|Bones@10725|Coins@24875|Lamp@200|Small gravestone@400")
def fx(l):
    for x in l.split('|'):
        n,i=x.split('@');C.append(dict(cat='effects',name=n,id=int(i),kind='fx',anims=[]))
fx("Level-up@199|Level 99@1388|Ice Barrage projectile@368|Ice Barrage impact@369|Blood Barrage impact@377|Shadow Barrage impact@383|Smoke Barrage impact@391|Fire Wave cast@155|Fire Wave projectile@156|Fire Wave impact@157|Vengeance@725|Cannonball@53|Chinchompa@908|Black chinchompa blast@1272|Abyssal whip special@341|Armadyl godsword special@1211|Bandos godsword special@1212|Saradomin godsword special@1209|Zamorak godsword special@1210|Saradomin Strike@76|Flames of Zamorak@78|Graardor projectile@1202|Graardor impact@1203|Kreearra magic@1200|Kreearra tornado@1199|Zilyana lightning@1221|Kril projectile@1225|Vorkath firebomb@1481|Vorkath acid@1483|Vorkath spawn@1484|Vorkath ranged@1477|Vorkath magic@1479")
json.dump(C,open('work/catalog.json','w'))
import collections;print(len(C),collections.Counter(x['cat'] for x in C))
for x in C:
    if x['kind']=='npc' and 'boss' in x['cat']: print(x['name'],x['id'],[a for a,_ in x['anims']][:9])
