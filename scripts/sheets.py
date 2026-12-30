import json,math
from PIL import Image,ImageDraw,ImageFont
import glob
I=json.load(open('work/export/index.json'))
f=[x for x in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'DejaVuSans-Bold.' in x or 'LiberationSans-Bold.' in x][0]
F=ImageFont.truetype(f,15);T=ImageFont.truetype(f,34)
G=[('1-characters',['characters'],'Characters'),('2-enemies',['enemies'],'Enemies'),('3-slayer',['slayer','superiors'],'Slayer monsters and superiors'),('4-bosses-1',['bosses-godwars','bosses-quest'],'Bosses: God Wars and quests'),('5-bosses-2',['bosses-slayer','bosses-iconic','extras'],'Bosses: slayer and iconic, plus extras'),('6-weapons',['weapons-melee','weapons-ranged','weapons-magic'],'Weapons'),('7-gear',['gear'],'Gear'),('8-world',['objects','effects'],'Objecten en effects')]
for fn,cats,title in G:
    L=[x for c in cats for x in I if x['cat']==c];C=8;W=200;H=232;R=math.ceil(len(L)/C)
    im=Image.new('RGB',(C*W+40,R*H+100),(62,53,41));d=ImageDraw.Draw(im);d.text((22,24),f'{title} ({len(L)})',font=T,fill=(255,152,31))
    for k,x in enumerate(L):
        X=20+k%C*W;Y=84+k//C*H;t=Image.open('work/export/thumbs/'+x['file'].replace('/','__').replace('.glb','.png')).convert('RGB').resize((188,188),Image.LANCZOS)
        im.paste(t,(X+6,Y));n=x['name']
        while d.textlength(n,font=F)>190: n=n[:-2].rstrip()+'.' 
        d.text((X+100,Y+200),n,font=F,fill=(255,255,0),anchor='mm');d.text((X+100,Y+217),str(x['id']),font=F,fill=(190,175,150),anchor='mm')
    im.save(f'out/{fn}.png',optimize=True);print(fn,len(L),im.size)
