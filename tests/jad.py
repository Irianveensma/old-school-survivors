import sys;sys.path.insert(0,'scripts')
from gt import G
from PIL import Image
g=G();o=Image.new('RGB',(1920,1620));g.shot('work/c.png');o.paste(Image.open('work/c.png').convert('RGB').resize((960,540)),(0,0))
g.start('fightcave','dharok','true');g.g.wait_for_timeout(300);g.ev("()=>{document.querySelector('#help').hidden=true;__g.back()}")
def snap(i,js):
    g.ev(js);g.g.wait_for_timeout(200);g.shot('work/c.png');o.paste(Image.open('work/c.png').convert('RGB').resize((960,540)),(i%2*960,i//2*540))
step="const G=__g.G,W=__g.W,e=G.E.find(e=>e.d.jad),S=n=>{for(let i=0;i<n;i++){e.fl=9;__g.step(1/30)}};G.hp=99;G.pitch=.22;e.x=G.x+7;e.z=G.z+1;G.yaw=Math.atan2(G.x-e.x,G.z-e.z);"
print(g.ev("()=>{const G=__g.G,e=G.E.find(e=>e.d.jad);return [e.r,e.top,__g.models.jad.rad,__g.models.fxJadR.dur('play'),['fire','stomp','bite','death'].map(c=>__g.models.jad.dur(c))]}"))
snap(1,"()=>{"+step+"S(40)}")
for i,(k,t) in enumerate(((0,1.1),(0,1.42),(1,1.1),(1,1.4))):
    snap(2+i,"()=>{"+step+f"S(20);e.act=null;e.queue=null;G.flicks=[];e.fl=0;for(let i=0;i<400;i++){{e.fl=0;__g.step(1/60);const q=G.flicks[0];if(!q)continue;if(q.style!=='{['magic','missiles'][k]}'){{G.flicks=[];e.act=null;continue;}}if(q.t>={t})break;}}G.yaw=Math.atan2(G.x-e.x,G.z-e.z);}}")
o.save('work/jad.png');print(g.er[:4])
