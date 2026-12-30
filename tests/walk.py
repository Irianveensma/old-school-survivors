import sys;sys.path.insert(0,'scripts')
from gt import G
g=G()
for st in('lumbridge','falador','wilderness','godwars'):
    g.start(st,'dharok');g.g.wait_for_timeout(200)
    print(st,g.ev("""()=>{const G=__g.G,W=__g.W,s={x:G.x,z:G.z};const go=(from,to)=>{W.flow(to.x,to.z);const P={x:from.x,z:from.z},D={};let t=0,l=0;while(Math.hypot(P.x-to.x,P.z-to.z)>1.6&&t<5000){W.dir(P.x,P.z,to.x,to.z,D);const a=P.x,b=P.z;P.x+=D.x*.1;P.z+=D.z*.1;W.collide(P,.32);l+=Math.hypot(P.x-a,P.z-b);t++;}return t<5000?null:[+(P.x+W.x0).toFixed(1),+(W.y0-P.z).toFixed(1)]};
    const boss=G.obj.filter(o=>o.k==='boss').map(b=>[b.b,go(s,b)??'ok']);W.flow(s.x,s.z);const S=[];for(let i=0;i<120;i++){const p=W.spot(s.x,s.z,5,90);if(p)S.push(p);}let bad=[];for(const p of S){const r=go(p,s);if(r)bad.push(r);}const t0=performance.now();for(let i=0;i<50;i++)W.flow(s.x,s.z);return {boss,walks:S.length,stuck:bad.slice(0,5),n:bad.length,flowms:((performance.now()-t0)/50).toFixed(2)}}"""))
print(g.er[:3])
