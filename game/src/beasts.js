// The four bosses of the islands. Made here from simple shapes, and moved by code: a boss is a tree of parts, and each
// clip says how the parts are turned at a time. Facing +z, feet at 0.
import {T,clamp} from "./core.js";import {mat} from "./player.js";import {Sh} from "./look.js";
const sin=Math.sin,cos=Math.cos,PI=Math.PI;
class Beast{
 constructor(n,top,rad,dur){this.meta={n};this.top=top;this.rad=rad;this.g=new T.Group();this.fl={value:new T.Vector4()};this.acc={value:new T.Vector4()};this.mt=mat(false);this.mt.uniforms.fl=this.fl;this.P={};this.R0={};this.clips={idle:{d:4},walk:{d:1},cast:{d:1.4},slam:{d:1.2},die:{d:2.2},attack:{d:1},...dur};this.want=null;this.k={};this.tint=null;}
 // a part that turns around (x,y,z) of its parent
 part(n,up,x,y,z,f){const o=new T.Group();o.position.set(x,y,z);const s=new Sh();f?.(s);if(s.p.length){const m=new T.Mesh(s.geo(0),this.mt);m.frustumCulled=false;m.renderOrder=1;o.add(m);}(up?this.P[up]:this.g).add(o);this.P[n]=o;this.R0[n]=[x,y,z];return o;}
 dur(n){return this.clips[n]?.d??1;}
 frame(){return[0,0,0];}
 draw(o){this.want=o;}
 turn(n,x=0,y=0,z=0){const o=this.P[n];o.rotation.set(x,y,z);}
 move(n,x=0,y=0,z=0){const q=this.R0[n];this.P[n].position.set(q[0]+x,q[1]+y,q[2]+z);}
 flush(sc){const o=this.want;this.want=null;if(!o){if(this.g.parent===sc)this.g.visible=false;return;}if(this.g.parent!==sc)sc.add(this.g);this.g.visible=true;const now=performance.now()/1000,dt=Math.min(.05,now-(this.at??now));this.at=now;
  // each clip has a weight that slides to 0 or 1, so that moves run into each other
  const c=this.clips[o.clip]?o.clip:"idle";for(const n in this.clips)this.k[n]=clamp((this.k[n]??0)+(n===c?1:-1)*(o.snap?1:dt*7),0,1);const w=n=>this.k[n]*this.k[n]*(3-2*this.k[n]),d=this.dur(c),p=o.loop?((o.t/d)%1+1)%1:clamp(o.t/d,0,1);
  this.pose({t:now,p,c,w});this.g.position.set(o.x,o.y,o.z);this.g.rotation.y=o.yaw||0;this.g.scale.setScalar(o.scale??1);this.fl.value.set(...(o.fl??[0,0,0,0]));}}
// a swing: up, a short wait, and hard down
const blow=p=>p<.45?-sin(p/.45*PI/2):p<.55?-1:p<.7?-1+2*(p-.55)/.15:1-(p-.7)/.3;
const RGB=(a,k)=>a.map(v=>v*k);
// ---------- Lantern Isle: the Dagannoth Mother, a wall of teal scales with weed and shells of the shore on her back
const mother=()=>{const B=new Beast("Dagannoth Mother",2.75,1.15,{}),S=[.20,.36,.36],D=[.13,.25,.27],L=[.62,.62,.46],C=[.86,.82,.66],W=[.20,.38,.14],M=[.46,.12,.14],E=[1,.85,.25],F=[.55,.28,.22];
 B.part("body",null,0,.95,-.1,s=>{s.ball(0,.25,-.25,.86,.86,.98,S).ball(0,.05,.22,.70,.72,.62,L).ball(0,.72,-.05,.66,.60,.62,S);
  for(let i=0;i<6;i++){const z=.12-i*.24,y=[1.22,1.20,1.08,.90,.66,.38][i];s.cone(0,y,z,0,.13,.52,F,-.45-i*.12,0,4).box(0,y-.14,z,.05,.3,.22,D);}
  for(const e of [-1,1]){s.ball(e*.56,.62,.05,.34,.32,.36,D);for(let i=0;i<3;i++)s.cone(e*(.72-i*.06),.72-i*.32,-.28-i*.1,0,.09,.3,C,0,e*-1.1,5);s.cone(e*.42,1.02,-.32,.02,.09,.62,W,-.5,e*-.5,4).cone(e*.6,.6,-.6,.02,.08,.7,W,-1.1,e*-.4,4);}
  for(let i=0;i<4;i++)s.box(0,.42-i*.2,.80-Math.abs(i-1.5)*.05,.74-i*.08,.035,.06,RGB(L,.72));});
 B.part("neck","body",0,.92,.32,s=>{s.ball(0,.10,.04,.36,.40,.38,S);});
 B.part("head","neck",0,.32,.18,s=>{s.ball(0,.16,.10,.38,.30,.44,S).box(0,.10,.52,.48,.20,.42,S,.12).box(0,.225,.50,.30,.07,.40,D,.12).box(0,-.01,.52,.44,.06,.40,M);
  for(const e of [-1,1]){s.box(e*.20,.28,.36,.16,.09,.2,D,.2,0,e*-.35).ball(e*.235,.235,.42,.065,.06,.07,E).box(e*.265,.235,.475,.02,.08,.02,[.08,.05,.03]).cone(e*.40,.22,-.06,0,.12,.5,F,-.6,e*-1.2,4).cone(e*.36,.40,-.06,0,.09,.42,F,-.7,e*-.75,4).box(e*.10,.22,.72,.05,.04,.03,[.06,.10,.10]);
   for(let i=0;i<4;i++)s.cone(e*(.20-(i>2?.08:0)),-.03,.70-i*.12,.035,0,.13,C,0,0,4);}
  for(const x of [-.07,.07])s.cone(x,-.03,.72,.035,0,.12,C,0,0,4);});
 B.part("jaw","head",0,.0,.22,s=>{s.box(0,-.10,.26,.40,.10,.50,L,-.1).box(0,-.045,.26,.32,.03,.42,M,-.1);for(const e of [-1,1])for(let i=0;i<3;i++)s.cone(e*.165,-.02,.46-i*.14,0,.03,.11,C,0,0,4);});
 for(const [n,e] of [["L",1],["R",-1]]){
  B.part("arm"+n,"body",e*.70,.58,.14,s=>{s.ball(e*.06,-.10,.02,.21,.28,.22,S).cone(e*.13,-.40,.08,.17,.13,.52,S,.25,e*.2,7);});
  B.part("fore"+n,"arm"+n,e*.19,-.62,.14,s=>{s.cone(0,-.06,.18,.12,.17,.52,D,1.25,0,7).cone(0,.14,.05,0,.10,.4,F,-.7,0,4).box(0,-.17,.44,.30,.14,.26,S,.2);for(let i=-1;i<2;i++)s.cone(i*.11,-.23,.66,.05,0,.34,C,-1.15,0,5);});
  B.part("leg"+n,null,e*.46,.86,-.12,s=>{s.ball(e*.04,-.14,.02,.32,.42,.40,S).cone(e*.05,-.52,.10,.17,.15,.44,D,.1,0,7).box(e*.06,-.77,.24,.38,.16,.56,S);for(let i=-1;i<2;i++)s.cone(e*.06+i*.13,-.79,.58,.065,0,.24,C,-1.45,0,5);});}
 B.part("t1","body",0,-.16,-.85,s=>{s.cone(0,0,-.32,.30,.50,.86,S,1.65,0,8).cone(0,.40,-.18,0,.10,.38,F,-.6,0,4);});
 B.part("t2","t1",0,-.02,-.70,s=>{s.cone(0,0,-.32,.13,.31,.80,S,1.6,0,8).cone(0,.26,-.2,0,.08,.32,F,-.6,0,4);});
 B.part("t3","t2",0,.0,-.68,s=>{s.cone(0,0,-.26,.03,.14,.62,D,1.6,0,6).box(0,.05,-.44,.03,.5,.42,F,.4);});
 B.pose=({t,p,w})=>{const br=sin(t*1.7),a=p*PI*2,wk=w("walk"),ca=w("cast"),sl=w("slam")+w("attack"),di=w("die"),s=blow(p)*sl,cr=ca*sin(Math.min(1,p*1.6)*PI);
  B.move("body",0,.03*br+wk*.06*Math.abs(sin(a))+ca*.08-di*p*.62,-di*p*.2);B.turn("body",.02*br+(s>0?s*.35:s*.28)-cr*.22+di*p*.55,sin(a)*.06*wk,wk*sin(a)*.05+di*p*.5);B.turn("neck",-.05+s*.1-cr*.35,sin(t*.8)*.10,0);B.turn("head",-cr*.25+.04*sin(t*1.7+1)-s*.2,sin(t*.8+.6)*.12,0);B.turn("jaw",.12+.06*br+ca*.55+(sl?.35*Math.abs(s):0)+di*.3);
  for(const [n,e] of [["L",1],["R",-1]]){const g=sin(a+(e>0?0:PI));B.turn("arm"+n,-.15+g*.35*wk+(s<0?s*1.9:s*.35)-cr*1.1,0,e*(.12+.04*br+cr*.7+(s<0?-s*.25:0)));B.turn("fore"+n,-.25-cr*.3+(s<0?s*.5:0),0,0);B.turn("leg"+n,g*-.45*wk,0,0);B.move("leg"+n,0,Math.max(0,cos(a+(e>0?0:PI)))*.12*wk,0);}
  for(const [i,n] of ["t1","t2","t3"].entries())B.turn(n,.05*i+(i?-.06:.0)+di*.2,sin(t*1.5-i*.8)*(.16+.06*i),0);};return B;};
// ---------- Tidewane: the Kalphite Queen on six legs, sand-gold shell with green, two scythes and still-folded wings
const queen=()=>{const B=new Beast("Kalphite Queen",2.55,1.2,{}),S=[.70,.52,.20],D=[.42,.29,.11],G=[.30,.42,.16],K=[.20,.15,.09],L=[.84,.70,.38],E=[.90,.14,.06],W=[.78,.66,.42];
 B.part("body",null,0,1.05,-.15,s=>{s.ball(0,0,.10,.50,.38,.58,S).ball(0,.20,.06,.40,.28,.46,G);for(let i=0;i<3;i++)s.box(0,.34-i*.03,.32-i*.26,.62-i*.05,.09,.14,D,-.1);});
 B.part("ab","body",0,.05,-.45,s=>{const R=[[.52,.46],[.60,.52],[.54,.46],[.38,.34],[.2,.2]];R.forEach(([x,y],i)=>s.ball(0,.02+i*.06,-.22-i*.32,x,y,.27,i&1?G:S).ball(0,-.08+i*.06,-.22-i*.32,x*.86,y*.86,.29,L));for(const e of [-1,1])for(let i=0;i<3;i++)s.cone(e*(.34-.05*i),.42-.02*i,-.3-i*.32,0,.07,.32,K,-.6,e*-.4,4);s.cone(0,.34,-1.74,0,.10,.5,K,-1.9,0,5);});
 B.part("chest","body",0,.18,.42,s=>{s.ball(0,.28,.04,.36,.52,.32,S).ball(0,.26,.20,.27,.42,.22,L);for(let i=0;i<4;i++)s.box(0,.02+i*.16,.395-Math.abs(i-1.5)*.02,.40-Math.abs(i-1.5)*.05,.03,.05,D);for(const e of [-1,1])s.ball(e*.34,.60,.02,.20,.17,.20,G).cone(e*.44,.76,-.04,0,.08,.32,K,-.2,e*-.6,4);});
 B.part("head","chest",0,.86,.10,s=>{s.ball(0,.10,.12,.27,.22,.32,S).ball(0,.18,.04,.24,.18,.26,G).box(0,.02,.38,.24,.14,.18,D,.2);for(const e of [-1,1]){s.ball(e*.20,.14,.27,.09,.10,.11,E).cone(e*.13,.38,.0,0,.05,.52,K,-.5,e*-.35,4).cone(e*.26,.30,-.10,0,.07,.44,D,-.9,e*-.8,4);}});
 for(const [n,e] of [["L",1],["R",-1]]){
  B.part("man"+n,"head",e*.10,-.02,.40,s=>{s.cone(e*.04,-.02,.10,.02,.055,.28,K,1.4,e*.3,5).cone(-e*.01,-.03,.24,0,.035,.16,K,1.4,e*-.7,4);});
  B.part("arm"+n,"chest",e*.38,.52,.10,s=>{s.cone(e*.16,-.02,.16,.07,.11,.52,D,1.0,e*-.8,6);});
  B.part("sc"+n,"arm"+n,e*.34,.08,.36,s=>{s.ball(0,0,0,.10,.10,.10,G).box(0,-.10,.34,.055,.17,.74,S,.32).cone(0,-.36,.86,0,.09,.50,K,2.2,0,4);for(let i=0;i<4;i++)s.cone(0,-.10-i*.075,.18+i*.17,.035,0,.13,K,0,0,4);});
  B.part("wing"+n,"chest",e*.20,.54,-.22,s=>{s.box(e*.14,-.02,-.62,.34,.025,1.25,W,.12,e*.12,e*.1).box(e*.05,-.01,-.55,.03,.05,1.15,D,.12,e*.10).box(e*.25,-.03,-.55,.02,.04,1.0,D,.12,e*.17).box(e*.14,-.03,-.4,.32,.035,.025,D,.12).box(e*.17,-.03,-.8,.30,.035,.025,D,.12);});
  for(let i=0;i<3;i++){const a=(1.05-i*.85)*1;B.part("l"+i+n,"body",e*.40,-.04,.34-i*.34,s=>{s.cone(e*.32,.18,0,.075,.12,.74,S,0,e*-1.05,6);});B.P["l"+i+n].userData.a=a;
   B.part("k"+i+n,"l"+i+n,e*.64,.36,0,s=>{s.ball(0,0,0,.11,.11,.11,G).cone(e*.17,-.42,0,.10,.055,.88,D,0,e*.38,6).cone(e*.37,-1.06,0,.06,0,.58,K,0,e*.12,5);});}}
 B.pose=({t,p,w})=>{const br=sin(t*2),a=p*PI*2,wk=w("walk"),ca=w("cast"),sl=w("slam")+w("attack"),di=w("die"),s=blow(p)*sl,cr=ca*sin(Math.min(1,p*1.6)*PI);
  B.move("body",0,.03*br-di*p*.62,0);B.turn("body",-cr*.16+(s<0?s*.18:s*.1),0,di*p*.35+wk*sin(a)*.03);B.turn("ab",.05*br+cr*.25,sin(t*1.1)*.07,0);B.turn("chest",.10-cr*.3+(s<0?s*.2:s*.4)+di*p*.5,sin(t*.9)*.06,0);B.turn("head",-cr*.2+.06*sin(t*2.3),sin(t*.9+.7)*.16,0);
  for(const [n,e] of [["L",1],["R",-1]]){B.turn("man"+n,0,e*(.12+.14*sin(t*6)*(.4+ca)),0);B.turn("arm"+n,(s<0?s*1.25:s*.55)-cr*.75-.1+.05*sin(t*2+e),e*(cr*.5-.1),0);B.turn("sc"+n,-.45+(s<0?s*.4:s*.6)-cr*.3,0,0);const fl=ca*(.55+.35*sin(t*42));B.turn("wing"+n,.32+cr*.3,e*(.22+.75*ca),-e*fl);
   for(let i=0;i<3;i++){const g=a+((i+(e>0?0:1))%2)*PI,y=B.P["l"+i+n].userData.a*-e;B.turn("l"+i+n,0,y*.62+sin(g)*.30*wk*e,e*(-.02*br+Math.max(0,cos(g))*.28*wk+di*p*.45));B.turn("k"+i+n,0,0,e*(-di*p*.9));}}};return B;};
// ---------- Palimpsest: Vet'ion, a skeleton lord in dark plate with a horned helm, a greatsword and a shield
const vetion=()=>{const B=new Beast("Vet'ion",3.0,.72,{}),N=[.80,.76,.62],NS=[.56,.52,.42],P=[.23,.22,.27],PL=[.34,.33,.40],PU=[.40,.20,.54],K=[.07,.06,.08],E=[.72,.35,1],ST=[.62,.64,.70],R=[.28,.13,.36];
 B.part("hip",null,0,1.34,0,s=>{s.box(0,0,0,.44,.16,.26,P).box(0,.0,.14,.16,.20,.05,PU).box(0,.14,0,.10,.22,.10,N);for(let i=0;i<5;i++){const x=-.24+i*.12,l=.56+((i*7)%3)*.12;s.box(x,-.08-l/2,.12-Math.abs(i-2)*.02,.12,l,.025,i&1?R:PU,-.06).box(x,-.08-l*.55,-.14,.12,l*1.1,.025,i&1?PU:R,.08);}});
 B.part("chest","hip",0,.26,0,s=>{s.box(0,.02,0,.11,.24,.10,N);for(let i=0;i<4;i++)s.box(0,.14+i*.10,.03,.40+i*.05,.045,.27,i>2?N:NS).box(0,.14+i*.10,.03,.32+i*.05,.05,.21,K);s.box(0,.56,0,.60,.16,.34,P).box(0,.60,.14,.36,.18,.10,PL,-.2).box(0,.60,.20,.12,.14,.04,E).box(0,.70,0,.10,.12,.10,N);
  for(let i=0;i<6;i++){const x=-.3+i*.12;s.box(x,.04-((i*5)%3)*.08,-.24,.125,1.1+((i*5)%3)*.16,.03,i&1?R:RGB(R,.75),.10);}});
 B.part("head","chest",0,.78,.02,s=>{s.ball(0,.15,.02,.17,.18,.19,N).box(0,.05,.13,.20,.10,.13,N).box(0,.09,.205,.05,.06,.02,K);for(const e of [-1,1])s.box(e*.07,.155,.185,.075,.07,.04,K).ball(e*.07,.155,.205,.026,.026,.02,E);s.ball(0,.21,-.01,.20,.18,.21,P).box(0,.24,.19,.36,.06,.05,PL).box(0,.17,.205,.05,.15,.04,PL);
  for(const e of [-1,1]){s.cone(e*.26,.30,-.02,.06,.085,.26,N,0,e*-1.25,6).cone(e*.40,.46,-.02,.035,.065,.30,N,0,e*-.35,6).cone(e*.41,.68,.02,0,.038,.24,NS,.3,e*.2,5).box(e*.17,.08,.04,.05,.2,.18,P);}
  for(let i=0;i<4;i++)s.cone(0,.42-i*.03,.10-i*.10,0,.04,.22,PL,-.3-i*.2,0,4);});
 B.part("jaw","head",0,.02,.04,s=>{s.box(0,-.05,.11,.17,.06,.13,N).box(0,-.012,.165,.15,.03,.02,NS);});
 for(const [n,e] of [["L",1],["R",-1]]){
  B.part("arm"+n,"chest",e*.40,.56,0,s=>{s.ball(e*.04,.04,0,.22,.17,.21,P).ball(e*.06,.10,0,.16,.12,.16,PL).cone(e*.10,.26,0,0,.07,.26,N,0,e*-.35,5).cone(e*.20,.18,0,0,.06,.24,N,0,e*-.95,5).box(e*.05,-.24,0,.09,.36,.09,N);});
  B.part("fore"+n,"arm"+n,e*.05,-.44,0,s=>{s.ball(0,0,0,.075,.075,.075,NS).box(-.028,-.2,0,.045,.36,.06,N).box(.032,-.2,0,.04,.36,.05,NS).box(0,-.22,0,.17,.22,.17,P).box(0,-.12,0,.19,.04,.19,PL).box(0,-.42,.02,.11,.12,.12,N);});
  B.part("leg"+n,"hip",e*.15,-.06,0,s=>{s.box(e*.01,-.28,0,.11,.52,.11,N).box(e*.03,-.18,.02,.19,.28,.20,P);});
  B.part("shin"+n,"leg"+n,e*.01,-.58,0,s=>{s.ball(0,0,.03,.10,.10,.10,PL).box(0,-.30,0,.085,.52,.09,N).box(0,-.30,.03,.16,.40,.13,P).box(0,-.30,.10,.05,.38,.03,PL).box(0,-.63,.09,.19,.12,.36,P);});}
 B.part("sword","foreR",0,-.43,.04,s=>{s.box(0,0,.02,.05,.05,.40,[.24,.15,.10]).ball(0,0,-.20,.06,.06,.06,E).box(0,0,.24,.42,.08,.07,PL).box(0,0,.95,.15,.03,1.36,ST).box(0,0,.92,.04,.045,1.2,E).cone(0,0,1.75,0,.075,.26,ST,PI/2,0,4);for(const e of [-1,1])s.cone(e*.23,0,.30,0,.04,.16,N,1.2,e*-.4,4);});
 B.part("shield","foreL",.12,-.24,.06,s=>{s.box(0,0,0,.06,.86,.62,P).box(.035,0,0,.03,.70,.48,PL).box(.035,-.48,0,.05,.18,.40,P).ball(.06,.02,0,.05,.17,.15,N).box(.10,.05,-.06,.03,.05,.05,E).box(.10,.05,.06,.03,.05,.05,E).box(.08,-.12,0,.05,.10,.14,NS);for(const e of [-1,1])s.cone(.03,.48,e*.22,0,.06,.22,N,0,0,4);});
 B.pose=({t,p,w})=>{const br=sin(t*1.6),a=p*PI*2,wk=w("walk"),ca=w("cast"),sl=w("slam")+w("attack"),di=w("die"),s=blow(p)*sl,cr=ca*sin(Math.min(1,p*1.6)*PI);
  B.move("hip",0,.015*br-wk*.04*Math.abs(cos(a))-Math.max(0,s)*.18-di*p*1.05,0);B.turn("hip",di*p*.4,.15*(1-wk),0);B.turn("chest",.05+.02*br+(s<0?s*.2:s*.55)-cr*.2+di*p*.7,(s<0?s*-.45:s*.1)*1,0);B.turn("head",-.02-cr*.25-Math.max(0,s)*.3,sin(t*.7)*.15*(1-sl),0);B.turn("jaw",.08+ca*.4+.05*br+di*.3);
  B.turn("armR",-.35+.03*br+(s<0?s*2.3:s*.75)-cr*1.9+sin(a)*.2*wk,0,-.22-cr*.2);B.turn("foreR",-.55+(s<0?s*.6:s*.35)+cr*.3);B.turn("sword",.55+(s<0?-s*.9:0)+cr*.35,0,0);B.turn("armL",-.25-.03*br-cr*.5-sin(a)*.2*wk,.1,.28+cr*.8);B.turn("foreL",-.85+cr*.5,0,0);
  for(const [n,e] of [["L",1],["R",-1]]){const g=sin(a+(e>0?0:PI));B.turn("leg"+n,g*-.5*wk-(e>0?.14:-.10)*(1-wk)-Math.max(0,s)*.5*(e>0?1:-.4)-di*p*1.1,0,e*.10);B.turn("shin"+n,(Math.max(0,-g)*.6+.05)*wk+.06+Math.max(0,s)*.6+di*p*1.6,0,-e*.08);}};return B;};
// ---------- Kettle Rock: TzKal-Zuk, dark rock with fire in the cracks, two great horns and a glowing maw
const zuk=()=>{const B=new Beast("TzKal-Zuk",3.6,1.3,{}),R=[.26,.17,.15],D=[.15,.10,.10],L=[.38,.25,.21],F=[1,.42,.06],Y=[1,.78,.22],H=[.13,.10,.10],T_=[.88,.80,.62];
 B.part("hip",null,0,1.12,0,s=>{s.box(0,.02,0,.92,.42,.62,D).box(0,-.12,.30,.40,.30,.12,L).box(0,.10,.32,.80,.07,.05,F);});
 B.part("chest","hip",0,.22,0,s=>{s.box(0,.22,0,.86,.42,.62,R).ball(0,.78,-.02,.92,.60,.62,R).box(0,.72,.42,.96,.52,.30,L,-.12).box(-.26,.78,.53,.42,.36,.14,R,-.12).box(.26,.78,.53,.42,.36,.14,R,-.12).box(0,.72,.585,.055,.52,.05,Y,-.12);for(let i=0;i<3;i++)s.box(0,.10+i*.14,.32,.50-i*.03,.035,.05,F);
  for(const e of [-1,1]){s.box(e*.28,.55,.585,.34,.045,.05,F,-.12,0,e*.25).box(e*.46,.98,.44,.30,.045,.06,F,-.2,0,e*-.3).box(e*.38,.22,.30,.05,.34,.05,F,0,0,e*.2);for(let i=0;i<3;i++)s.cone(e*(.30+i*.18),1.22-i*.10,-.34,0,.14,.62-i*.08,H,-.6,e*(-.2-i*.25),5).cone(e*(.30+i*.18),1.05-i*.10,-.28,.12,.16,.12,F,-.6,e*(-.2-i*.25),5);}
  s.box(0,.72,-.52,.10,.9,.12,H).box(0,.72,-.57,.04,.8,.04,F);});
 B.part("head","chest",0,1.12,.26,s=>{s.box(0,.16,.06,.56,.40,.52,R).box(0,.30,.20,.60,.14,.36,L,.15).box(0,.06,.34,.44,.18,.20,L).box(0,-.03,.30,.40,.08,.24,Y);for(const e of [-1,1]){s.box(e*.15,.19,.36,.15,.075,.06,Y,0,0,e*.35).box(e*.15,.25,.37,.20,.06,.08,D,.1,0,e*.35).box(e*.07,.09,.455,.05,.05,.02,D);
   s.cone(e*.42,.28,.0,.13,.17,.34,H,0,e*-1.3,7).cone(e*.66,.42,.06,.10,.135,.34,H,.15,e*-.65,7).cone(e*.76,.70,.14,.055,.10,.36,[.24,.15,.12],.3,e*.0,7).cone(e*.71,.98,.24,0,.055,.32,F,.4,e*.35,6);
   for(let i=0;i<3;i++)s.cone(e*(.05+i*.065),-.04,.42-i*.03,.03,0,.13,T_,0,0,4);}for(let i=0;i<3;i++)s.cone(0,.46-i*.03,.12-i*.17,0,.07,.26,H,-.4-i*.3,0,4);});
 B.part("jaw","head",0,-.06,.02,s=>{s.box(0,-.08,.24,.48,.15,.42,R,-.08).box(0,.005,.26,.38,.03,.34,F,-.08).box(0,-.15,.40,.24,.10,.14,L);for(const e of [-1,1]){s.cone(e*.19,.06,.40,0,.045,.20,T_,0,0,4);for(let i=0;i<2;i++)s.cone(e*(.05+i*.07),.04,.43,0,.03,.12,T_,0,0,4);s.cone(e*.26,-.12,.10,0,.07,.24,H,0,e*-2.0,4);}});
 for(const [n,e] of [["L",1],["R",-1]]){
  B.part("arm"+n,"chest",e*.94,.88,0,s=>{s.ball(e*.06,0,0,.38,.34,.38,R).ball(e*.08,.12,0,.32,.26,.32,L).cone(e*.16,.40,0,0,.13,.42,H,0,e*-.35,5).cone(e*.34,.26,0,0,.11,.36,H,0,e*-.95,5).cone(e*.10,-.42,.02,.19,.25,.54,R,0,e*.08,7).box(e*.10,-.32,.21,.05,.36,.05,F,0,0,e*.2);});
  B.part("fore"+n,"arm"+n,e*.13,-.68,.02,s=>{s.ball(0,0,0,.20,.20,.20,D).cone(0,-.30,.02,.29,.20,.54,L,0,0,7).box(e*.06,-.30,.24,.05,.40,.06,F,-.18,0,e*-.2).box(0,-.10,.0,.42,.06,.42,H).cone(e*.24,-.18,-.06,0,.09,.32,H,-.3,e*-1.4,4).box(0,-.66,.04,.44,.32,.40,R).box(0,-.60,.245,.36,.04,.04,F);for(let i=0;i<3;i++)s.box(-.15+i*.15,-.84,.12,.12,.18,.18,D,.2).cone(-.15+i*.15,-.96,.18,.05,0,.16,H,-.3,0,4);s.box(-e*.24,-.70,.14,.12,.24,.14,D);});
  B.part("leg"+n,"hip",e*.34,-.10,0,s=>{s.cone(e*.03,-.22,.02,.24,.31,.56,R,0,0,7).box(e*.04,-.20,.29,.05,.34,.05,F,.08,0,e*.2);});
  B.part("shin"+n,"leg"+n,e*.04,-.50,.02,s=>{s.box(0,0,.12,.34,.24,.26,H).cone(0,.10,.22,0,.09,.26,H,.5,0,4).cone(0,-.24,0,.28,.22,.42,L,0,0,7).box(0,-.44,.10,.52,.18,.66,R).box(0,-.37,.12,.40,.04,.58,F);for(let i=-1;i<2;i++)s.cone(i*.16,-.47,.48,.08,0,.24,H,-1.45,0,5);});}
 B.part("t1","hip",0,-.02,-.30,s=>{s.cone(0,-.10,-.34,.18,.30,.78,R,1.9,0,7).cone(0,.20,-.24,0,.09,.30,H,-.6,0,4).box(0,.08,-.30,.05,.05,.5,F,-.3);});B.part("t2","t1",0,-.22,-.66,s=>{s.cone(0,-.06,-.32,.04,.18,.76,D,1.75,0,6).cone(0,.12,-.22,0,.07,.24,H,-.6,0,4);});
 B.pose=({t,p,w})=>{const br=sin(t*1.3),a=p*PI*2,wk=w("walk"),ca=w("cast"),sl=w("slam")+w("attack"),di=w("die"),s=blow(p)*sl,cr=ca*sin(Math.min(1,p*1.6)*PI);
  B.move("hip",0,.02*br+wk*.05*Math.abs(cos(a))-Math.max(0,s)*.12-di*p*.55,0);B.turn("hip",di*p*.35,0,wk*sin(a)*.05);B.turn("chest",.10+.03*br+(s<0?s*.30:s*.45)-cr*.35+di*p*.6,wk*sin(a)*.08,0);B.turn("head",-.10-cr*.30-Math.max(0,s)*.3,sin(t*.7)*.12,0);B.turn("jaw",.12+.06*br+ca*.45+sl*.25*Math.abs(s)+di*.35);
  for(const [n,e] of [["L",1],["R",-1]]){const g=sin(a+(e>0?0:PI));B.turn("arm"+n,-.12+g*.4*wk+(s<0?s*2.5:s*.1)-cr*.9,0,e*(.16+.03*br+cr*1.0));B.turn("fore"+n,-.35+(s<0?s*.4:0)-cr*.5,0,-e*.10);B.turn("leg"+n,g*-.45*wk-di*p*.6,0,e*.08);B.turn("shin"+n,Math.max(0,-g)*.5*wk+di*p*1.0,0,-e*.06);}
  B.turn("t1",.1,sin(t*1.2)*.2,0);B.turn("t2",.15,sin(t*1.2-.8)*.3,0);};return B;};
export const BEAST={mother,queen,vetion,zuk};
