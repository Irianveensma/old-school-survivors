import json,re
S=json.load(open('work/seqs.json'));N=json.load(open('work/npcs.json'));I=json.load(open('work/items.json'))
B={}
for i,s in S.items(): B.setdefault(str(s['sk']),[]).append((int(i),s.get('n') or ''))
def anims(n):
    s=S.get(str(n.get('st')));
    return B.get(str(s['sk']),[]) if s else []
want="""Dharok the Wretched|Torag the Corrupted|Guthan the Infested|Verac the Defiled|Karil the Tainted|Ahrim the Blighted|Wise Old Man|Vannaka|Hans|Gnome child|Bob|Evil Bob|Party Pete|Nieve|Steve|Duradel|Kuradal|Turael|Chaeldar|Mazchna|Konar quo Maten|Krystilia|Sir Amik Varze|Zanik|Hazelmere|Wizard Mizgog|Veldaban|King Roald|Lumbridge Guide|Bloodhound|Bob Barter (herbs)|Cow|Chicken|Goblin|Giant rat|Imp|Man|Guard|Skeleton|Zombie|Ghost|Hill Giant|Moss giant|Fire giant|Ice giant|Lesser demon|Greater demon|Black demon|Green dragon|Blue dragon|Red dragon|Black dragon|Hellhound|Crawling Hand|Cave crawler|Banshee|Rockslug|Cockatrice|Pyrefiend|Basilisk|Infernal Mage|Bloodveld|Jelly|Turoth|Cave horror|Aberrant spectre|Dust devil|Kurask|Skeletal Wyvern|Gargoyle|Nechryael|Abyssal demon|Cave kraken|Dark beast|Smoke devil|Wyrm|Drake|Hydra|TzHaar-Ket|Tz-Kih|Tz-Kek|Tok-Xil|Yt-MejKot|Ket-Zek|Rock Crab|Ankou|Dagannoth|Kalphite Worker|Kalphite Soldier|Bandit|Dark wizard|Black Knight|White Knight|Abyssal walker|Ice warrior|Werewolf|Troll|Mummy|Crushing hand|Screaming banshee|Vitreous jelly|Cave abomination|Abhorrent spectre|Choke devil|King kurask|Marble gargoyle|Nechryarch|Greater abyssal demon|Night beast|Nuclear smoke devil|Insatiable bloodveld|Flaming pyrelord|Infernal pyrelord|Malevolent Mage|Shadow Wyrm|Guardian Drake|Colossal Hydra|Giant rockslug|Cockathrice|Monstrous basilisk|Spiked turoth|Chasm crawler|Count Draynor|Elvarg|Evil Chicken|Barrelchest|General Graardor|Kree'arra|Commander Zilyana|K'ril Tsutsaroth|Nex|Abyssal Sire|Vorkath|Vardorvis|Glough|Cerberus|Fragment of Seren|Alchemical Hydra|Galvek|Zulrah|TzTok-Jad|TzKal-Zuk|King Black Dragon|Kalphite Queen|Araxxor|Corporeal Beast|Kraken|Sarachnis|Scurrius|Obor|Bryophyta|Giant Mole|Dagannoth Rex|Dagannoth Prime|Dagannoth Supreme|Chaos Elemental|Callisto|Venenatis|Vet'ion|Scorpia|Thermonuclear smoke devil|Dusk|Dawn|Phantom Muspah|Duke Sucellus|The Leviathan|The Whisperer|Verzik Vitur|The Maiden of Sugadinti|Great Olm|Tekton|Skotizo|Demonic gorilla|Sergeant Strongstack|Sergeant Steelwill|Sergeant Grimspike|Wingman Skree|Flockleader Geerin|Flight Kilisa|Starlight|Growler|Bree|Tstanon Karlak|Zakl'n Gritch|Balfrug Kreeyath|Fumus|Umbra|Cruor|Glacies|Spawn|Scion|Zombified Spawn|Summoned Soul|Hespori|The Nightmare|Phosani's Nightmare|Black Knight Titan|Jungle Demon|Delrith|Culinaromancer|The Mimic|Mimic|Adventurer|Sandwich lady|Mysterious Old Man|Death|Bouncer|Khazard Ogre|Dad|Ice Troll King|Penguin|Sheep|Undead cow|Undead chicken|Duck""".split('|')
out={}
for w in want:
    r=[n for n in N if (n.get('name') or '').lower()==w.lower() and n.get('models')]
    if not r: print('GEEN',w); continue
    # prefer the variant with most named combat anims, then highest level
    def sc(n):
        a=[x for _,x in anims(n)]; return (bool(a),n.get('lvl') or 0)
    r.sort(key=sc,reverse=True); n=r[0]; a=anims(n)
    out[w]=[{**x,'na':len(anims(x))} for x in r[:12]]
    A=[f"{i}:{x}" for i,x in a if re.search('ATTACK|DEATH|SPECIAL|SLAM|MAGIC|RANGE|MELEE|CAST',x)][:9]
    print(w,'|',n['id'],'lvl',n.get('lvl'),'x',len(r),'m',len(n['models']),'st',n.get('st'),n.get('wk'),'sk',len(a),'|',' '.join(A)[:330])
json.dump(out,open('work/want.json','w'))
