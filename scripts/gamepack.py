# packs only the models the game uses
import json,gzip,base64,io,re
from PIL import Image
src=open('scripts/pack.py').read().split('L=[];parts=[]')[0];exec(src)
P=json.load(open('work/index-pkers.json'));I=json.load(open('work/index-tzhaar.json'))+json.load(open('work/index-events.json'))+I
W={ # key: (category or None, id/name)
'goblin':2488,'chicken':3316,'cow':2790,'rat':7223,'wizard':2056,'skeleton':70,'ankou':7864,'hellhound':7877,'pyrefiend':3139,'bloodveld':3138,'imp':5728,'blackknight':516,'mossgiant':8736,
'strongstack':2216,'steelwill':2217,'grimspike':2218,'graardor':2215,'kree':3162,'zilyana':2205,'kril':3129,'soup':753,'tzkih':3116,'tzkek':3118,'tokxil':3121,'mejkot':3123,'ketzek':3125,'jad':3127,'chin':2911,'sandwich':5510,'evilbob':390,'genie':326,'damien':6743,'oldman':6750,'dwarf':322}
T={'magnet':('events',2410),'chest':('objects',18804),'altar':('objects',409),'bossaltar':('objects',26366),'portal':('objects',4150),'cannon':('objects',6),'bones':('objects',10725),'coins':('objects',24875),
'fxLevel':('effects',199),'fxIce':('effects',369),'fxBlood':('effects',377),'fxFireP':('effects',156),'fxFireH':('effects',157),'fxVenge':('effects',725),'fxBall':('effects',53),'fxBandosP':('effects',1202),'fxBandosH':('effects',1203),'fxKreeM':('effects',1200),'fxKreeR':('effects',1199),'fxLight':('effects',1221),'fxKril':('effects',1225),'fxStrike':('effects',76),'fxIceP':('effects',368),'fxSpine':('tzhaar',443),'fxHeal':('tzhaar',444),'fxKetP':('tzhaar',445),'fxKetH':('tzhaar',446),'fxJadM':('tzhaar',448),'fxJadR':('tzhaar',451)}
G=[4716, 4720, 4722, 4718, 4745, 4749, 4751, 4747, 4732, 4736, 4738, 4734, 4708, 4712, 4714, 4710, 6570, 6585, 7462, 11802, 22325, 13576, 24417, 11785, 20997, 4675, 27275, 10828, 26382, 22326, 11826, 27226, 4089, 21018, 11832, 26384, 22327, 11828, 27229, 4091, 21021, 11834, 26386, 22328, 11830, 27232, 4093, 21024, 21295, 22109, 19553, 19547, 12002, 22981, 26235, 19544, 11840, 2577, 6920, 13239, 13237, 13235, 11283, 12817, 1038]
TH=[4716, 4720, 4722, 4718, 4745, 4749, 4751, 4747, 4732, 4736, 4738, 4734, 4708, 4712, 4714, 4710, 6570, 6585, 7462, 11802, 22325, 13576, 24417, 11785, 20997, 4675, 27275, 10828, 26382, 22326, 11826, 27226, 4089, 21018, 11832, 26384, 22327, 11828, 27229, 4091, 21021, 11834, 26386, 22328, 11830, 27232, 4093, 21024, 21295, 22109, 19553, 19547, 12002, 22981, 26235, 19544, 11840, 2577, 6920, 13239, 13237, 13235, 11283, 12817, 1038]
npc=lambda i:next(x for x in I if x['id']==i and not re.search('gear|weapon|object|effect|player',x['cat']))
L={}
def put(k,x):L[k]={'d':base64.b64encode(gzip.compress(conv(open(E+x['file'],'rb').read()),9)).decode(),'f':x.get('frameTimes',{}),'n':x['name'],'s':x.get('slots',[]),'z':x.get('size') or 1}
for k,i in W.items():put(k,npc(i))
for k,(c,i) in T.items():put(k,next(x for x in I if x['cat']==c and x['id']==i))
for x in P:put('pk_'+re.sub('[^a-z0-9]+','_',x['name'].lower()),x)
for x in I:
    if x['cat']=='player':put('base' if x['name'].startswith('Player') else 'body_'+x['name'].split(': ')[1],x)
gw=lambda i:next(x for x in I if x['id']==i and re.search('gear|weapon',x['cat']))
for i in G:put('g%d'%i,gw(i))
th={}
for i in TH:
    x=gw(i);im=Image.open(E+'thumbs/'+x['file'].replace('/','__').replace('.glb','.png')).convert('RGB').resize((72,72),Image.LANCZOS);o=io.BytesIO();im.save(o,'WEBP',quality=80);th[i]='data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
for i in(6961,6962,6965,6963,2327,1971,1973):
    x=next(x for x in I if x['cat']=='events' and x['id']==i);im=Image.open(E+'thumbs/'+x['file'].replace('/','__').replace('.glb','.png')).convert('RGB').resize((72,72),Image.LANCZOS);o=io.BytesIO();im.save(o,'WEBP',quality=80);th[i]='data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
for k,(c,i) in {'coin':('objects',24875),'cannon':('objects',6)}.items():
    x=next(x for x in I if x['cat']==c and x['id']==i);im=Image.open(E+'thumbs/'+x['file'].replace('/','__').replace('.glb','.png')).convert('RGBA');px=im.load();bg=px[0,0]
    for a in range(im.width):
        for b in range(im.height):
            if sum(abs(px[a,b][q]-bg[q]) for q in range(3))<14:px[a,b]=(0,0,0,0)
    im=im.crop(im.getbbox());im.thumbnail((56,56));o=io.BytesIO();im.save(o,'WEBP',quality=85);th[k]='data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
json.dump(L,open('game/assets/models.json','w'),separators=(',',':'));json.dump(th,open('game/assets/thumbs.json','w'));print(len(L),sum(len(x['d']) for x in L.values())/1e6,'MB')
