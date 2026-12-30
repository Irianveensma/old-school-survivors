# every portal: goes where it says and back; every door, person and stone in every village can be walked to
import sys,os;sys.path.insert(0,os.path.expanduser('~/w'))
from gt import G
g=G(400,300);g.start('open','hero')
print(g.ev("""()=>{const W=__g.W,G=__g.G,out=[],RM=__g.RM;__g.R.render=()=>{};
 const reach=(i)=>{const w=__g.ways[i],K=(x,y)=>x*1000+y,free=(x,y)=>{const q=W.idx(x,y);return q>=0&&!(W.fl[q]&3)&&!W.fb[q]&&!W.solid(q)};const S=new Set(),Q=[[w.x,w.y-2]];S.add(K(w.x,w.y-2));while(Q.length){const [x,y]=Q.pop();for(const [a,b,bit,ob] of [[-1,0,1,4],[1,0,4,1],[0,1,2,8],[0,-1,8,2]]){const X=x+a,Y=y+b;if(Math.abs(X-w.x)>32||Math.abs(Y-w.y)>32||S.has(K(X,Y))||!free(X,Y))continue;if((W.ed[W.idx(x,y)]&bit)||(W.ed[W.idx(X,Y)]&ob))continue;S.add(K(X,Y));Q.push([X,Y]);}}
  const miss=[];const near=(x,y,r)=>{for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++)if(S.has(K(Math.floor(x)+u,Math.floor(y)+v)))return true;return false;};for(const h of W.houses){if(Math.hypot(h.x0-w.x,h.y0-w.y)>30)continue;let ok=false;for(let x=h.x0;x<h.x0+h.w;x++)for(let y=h.y0;y<h.y0+h.d;y++)if(S.has(K(x,y)))ok=true;if(!ok)miss.push('house '+(h.x0-w.x)+','+(h.y0-w.y));}
  for(const o of G.obj)if(Math.hypot(o.x-w.x,-o.z-w.y)<28&&!near(o.x,-o.z,1))miss.push(o.k);const p=__g.QU.giver(w.r);if(Math.hypot(p.x-w.x,-p.z-w.y)<20&&!near(p.x,-p.z,1))miss.push('giver');return [w.n,S.size,miss.join(' ')]};
 __g.ways.forEach((w,i)=>{if(w.R===17||w.R>20||w.port)out.push(reach(i))});
 for(const o of G.obj.filter(o=>o.k==='hop'&&o.i)){G.campUp=G.bossUp=null;const t=RM.prompt(o);RM.use(o);for(let k=0;k<40;k++){G.inv=9;G.pend=0;__g.step(1/60);}const b=G.obj.find(q=>q.k==='hop'&&!q.i&&Math.hypot(q.x-G.x,q.z-G.z)<14);const at=[Math.round(G.x),Math.round(-G.z)],lv=RM.level().n;if(!b){out.push([t,at,lv,'NO WAY BACK']);continue;}RM.use(b);out.push([t,at.join(),lv,RM.prompt(b),Math.hypot(G.x-288,G.z+288)<5]);}
 return out.map(r=>JSON.stringify(r)).join('\\n')}"""));print(g.er[:3]);g.b.close()
