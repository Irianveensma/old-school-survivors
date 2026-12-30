import sys;sys.path.insert(0,'scripts')
from gt import G
from PIL import Image
g=G();o=Image.new('RGB',(1920,1080));g.start('fightcave','torag');g.g.wait_for_timeout(300)
for n,t in enumerate((.6,.9,1.2,1.48)):
    g.ev("t=>{const G=__g.G,R=__g.R,rr=R.render;R.render=()=>{};let e=G.E.find(e=>e.d.jad)||__g.spawnBoss('jad',G.x,G.z-9);G.yaw=0;G.pitch=.05;G.flicks=[];G.fx=[];e.act=null;e.queue=null;e.fl=0;document.querySelector('#hint').classList.remove('on');document.querySelector('#banner').classList.remove('on');for(let i=0;i<900;i++){G.hp=130;G.inv=9;G.spawnT=9;G.evT=9;G.atkT=9;G.x=e.x;G.z=e.z+10;e.fl=Math.min(e.fl,.1);__g.step(1/60);const q=G.flicks[0];if(!q)continue;if(q.style!=='missiles'){G.flicks=[];e.act=null;e.queue=null;continue;}if(q.t>=t)break;}R.render=rr;}",t);g.g.wait_for_timeout(200);g.shot('work/c.png');o.paste(Image.open('work/c.png').convert('RGB').resize((960,540)),(n%2*960,n//2*540))
o.save('work/rock.png');print(g.er[:3])
