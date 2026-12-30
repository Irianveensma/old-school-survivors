import sys;sys.path.insert(0,'scripts')
from gt import G
from PIL import Image
g=G();o=Image.new('RGB',(1920,2160));n=0
def snap(js,w=250):
    global n;r=g.ev("()=>{const G=__g.G,W=__g.W;const st=(n,d=1/30)=>{for(let i=0;i<n;i++){G.hp=99;G.champT=99;G.spawnT=9;G.evT=99;__g.step(d)}};document.querySelector('#hint').classList.remove('on');document.querySelector('#banner').classList.remove('on');"+js+"}");g.g.wait_for_timeout(w);g.shot('work/c.png');o.paste(Image.open('work/c.png').convert('RGB').resize((960,540)),(n%2*960,n//2*540));n+=1;return r
g.shot('work/c.png');o.paste(Image.open('work/c.png').convert('RGB').resize((960,540)),(0,0));n=1
g.start('fightcave','torag');g.g.wait_for_timeout(300)
place="G.E=[];G.obj=[];G.yaw=Math.PI;G.pitch=.3;for(let i=0;i<4;i++){const c=__g.spawn(i<2?'chin':'tzkek',G.x+(i-1.5)*1.3,G.z+5+i%2);c.fr=99;}"
snap(place+"G.E[0].hp=0.1;G.atkT=99;st(2);G.P=[];const c=G.E[0];c.fr=0;c.hp=0;__k(c);st(34);" .replace("__k(c)","G.ups={cannon:1};G.spell={};G.can={x:c.x-1,z:c.z,t:1.2,s:0,a:0}"))
snap("for(let i=0;i<90&&!G.fx.some(f=>f.m==='fxFireH');i++)st(1);st(6);")
print(snap("G.E=[];G.slams=[];G.can=null;G.ups={};const e=__g.spawnBoss('jad',G.x,G.z+9);const p=W.near(G.x,G.z+9);G.E.length;e.fl=0;G.atkT=99;for(let i=0;i<900;i++){G.hp=99;G.inv=9;G.spawnT=9;e.fl=Math.min(e.fl,.1);__g.step(1/60);const q=G.flicks[0];if(!q)continue;if(q.style!=='missiles'){G.flicks=[];e.act=null;e.queue=null;continue;}if(q.t>=q.w-.3)break;}G.pitch=.15;"))
snap("for(let i=0;i<60&&G.flicks.length;i++){G.hp=99;__g.step(1/60)}")
g.start('lumbridge','dharok');g.g.wait_for_timeout(200)
snap("G.E=[];G.obj=[];for(let i=0;i<60;i++)G.orbs.push({k:i%2?'xp':'coin',x:G.x+Math.sin(i)*(6+i%14),z:G.z+Math.cos(i)*(6+i%14),v:1,t:0,a:i});G.orbs.push({k:'magnet',x:G.x-Math.sin(G.yaw)*4,z:G.z-Math.cos(G.yaw)*4,v:1,t:0,a:0});st(3);")
print(g.ev("()=>{const G=__g.G;const m=G.orbs.find(o=>o.k==='magnet');const a=G.orbs.length;G.x=m.x;G.z=m.z;for(let i=0;i<60;i++){G.pend=0;__g.step(1/30)}return ['orbs before',a,'after 2s',G.orbs.length,'gold',G.gold]}"))
print(g.ev("()=>{const G=__g.G,W=__g.W;const c={k:'chest',m:'chest',x:G.x+1,z:G.z,yaw:0,sc:1};G.obj=[c];G.gold=999;__g.hit.add('KeyE');__g.step(1/30);const open=c.open;let t=0;while(!G.obj.some(o=>o.k==='chest'&&!o.open)&&t<90){G.hp=99;G.pend=0;G.evT=99;G.E=[];__g.step(1/30);t+=1/30}return ['opened',open,'new chest after s',t.toFixed(0)]}"))
o.save('work/t3.png');print(g.er[:4])
