import sys;sys.path.insert(0,'scripts')
from gt import G
g=G()
for st in('lumbridge','falador','wilderness','godwars'):
    g.start(st,'dharok');g.g.wait_for_timeout(200)
    print(st,g.ev("""()=>{const W=__g.W,G=__g.G;let n=0,bad=0,on=0;const P={x:0,z:0};
     // walking straight at 60 trunks must slide past, never pass through and never throw you into a wall
     const T=[...W.tr.values()].flat();for(const t of T.slice(0,200)){const x0=t[0]-3,z=-t[1]+.05;if(W.solid(W.at(x0,z)))continue;P.x=x0;P.z=z;W.collide(P,.32);let inside=false;for(let i=0;i<160;i++){P.x+=.05;W.collide(P,.32);if(Math.hypot(P.x-t[0],-P.z-t[1])<t[2]+.25)inside=true;if(W.solid(W.at(P.x,P.z)))bad++;}n++;if(P.x>t[0]+.5)on++;if(inside)bad++;}
     const R=G.obj.filter(o=>o.k==='boss').map(o=>[o.b,W.dist[W.at(o.x,o.z)]<1e8,!!G.obj.find(q=>q.k==='portal'&&q.boss===o.b)]);return {trunks:T.length,tested:n,slidPast:on,bad,boss:R,chests:G.obj.filter(o=>o.k==='chest').length};}"""))
print(g.er[:3])
