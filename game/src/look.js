// The character you make yourself. The body comes from the base model and is coloured per triangle;
// hair, beards and the first weapons are small shapes built here and hung on a bone.
import {T} from "./core.js";
const C=h=>[h>>16&255,h>>8&255,h&255].map(v=>v/255);
export const SKIN=[0xf0c8a0,0xdca67c,0xc99669,0xa8744a,0x865636,0x633d27,0x452a1d,0x9db07e].map(C),HAIR=[0x2a1d14,0x51331d,0x7d4a22,0xb5702c,0xd9ae52,0xe9dfc4,0x8b8b88,0x9c2f1c,0x2f6a72,0x4d7034].map(C),CLOTH=[0x7a6a3a,0x5a3a26,0x8f3324,0xb8692a,0xcaa748,0x4d6a34,0x2c5a50,0x2f527a,0x243048,0x5b5a58,0xcfc6b0,0x2a2522].map(C);
export const PARTS={hair:["Bald","Cropped","Bowl cut","Swept back","Topknot","Long","Two braids","Crest"],beard:["Clean","Full beard","Moustache","Chin braid","Mutton chops"],torso:["Tunic","Open vest","Striped","Sash","Apron"],arms:["Long sleeves","Rolled sleeves","Short sleeves","Bare arms"],hands:["Bare","Gloves","Wraps"],legs:["Trousers","Breeches","Patched","Two-tone"],feet:["Boots","Sandals","Tall boots"]};
export const PARTN={hair:"Hair",beard:"Beard",torso:"Top",arms:"Sleeves",hands:"Hands",legs:"Legs",feet:"Shoes"},TINTS={skinC:["Skin",SKIN],hairC:["Hair",HAIR],torsoC:["Top",CLOTH],legsC:["Legs",CLOTH],feetC:["Shoes",CLOTH]};
export const DEFLOOK={build:0,hair:3,beard:0,torso:1,arms:1,hands:0,legs:0,feet:0,skinC:1,hairC:2,torsoC:6,legsC:1,feetC:11};
export const randomLook=()=>{const o={build:Math.random()*2|0};for(const k in PARTS)o[k]=Math.random()*PARTS[k].length|0;for(const k in TINTS)o[k]=Math.random()*(TINTS[k][1].length-(k==="skinC"?1:0))|0;if(o.build&&Math.random()<.85)o.beard=0;return o;};
export const cleanLook=l=>{const o={...DEFLOOK};for(const k in o){const n=k==="build"?2:(PARTS[k]?.length??TINTS[k][1].length),v=l?.[k];if(Number.isInteger(v)&&v>=0&&v<n)o[k]=v;}return o;};
const mul=(c,k)=>c.map(v=>Math.min(1,v*k)),near=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])<.09,BASESKIN=[.79,.59,.43];
// colour of one triangle: part, its middle, whether it was skin, and the look
function paint(part,p,skin,old,L){const s=SKIN[L.skinC],t=CLOTH[L.torsoC],l=CLOTH[L.legsC],f=CLOTH[L.feetC],h=HAIR[L.hairC],x=p[0],y=p[1],z=p[2],linen=[.80,.75,.63];
 if(part==="hair")return skin?(L.hair&&y>1.475?mul(h,.8):s):old;
 if(part==="beard")return skin?s:h;
 if(part==="torso"){if(skin)return s;const k=L.torso;if(k===1)return z>.03&&Math.abs(x)<.055?linen:t;if(k===2)return Math.floor(y*17)%2?t:mul(t,.55);if(k===3)return Math.abs(x*1.1+(y-1.09))<.055?mul(l,1.25):y<.95?mul(l,1.25):t;if(k===4)return z>.02&&Math.abs(x)<.095&&y<1.17?linen:t;return y<.94?mul(t,.5):t;}
 if(part==="arms"){const q=[.86,1,1.12,9][L.arms];return y>q?(L.torso===1||L.torso===4?linen:t):s;}
 if(part==="hands")return L.hands===0?s:L.hands===1?mul(f,1.1):Math.floor(y*40)%2?linen:s;
 if(part==="legs"){const k=L.legs;if(y>.82)return mul(l,.5);if(k===1&&y<.42)return s;if(k===2&&((x>0&&y>.42&&y<.58)||(x<0&&y>.24&&y<.36)))return mul(l,1.55);if(k===3&&x>0)return mul(t,.9);return l;}
 if(part==="feet"){if(L.feet===1)return y>.055?s:f;return L.feet===2&&y>.12?mul(f,1.3):f;}
 return old;}
export function tinted(geo,part,L){const g=(geo.index?geo.toNonIndexed():geo.clone()),P=g.attributes.position,A=g.attributes.color,n=P.count,out=new Float32Array(n*4),pos=new Float32Array(n*3);for(let i=0;i<n;i+=3){const m=[0,0,0],c=[0,0,0];for(let k=0;k<3;k++){m[0]+=P.getX(i+k)/3;m[1]+=P.getY(i+k)/3;m[2]+=P.getZ(i+k)/3;c[0]+=A.getX(i+k)/3;c[1]+=A.getY(i+k)/3;c[2]+=A.getZ(i+k)/3;}const old=c.map(v=>v**(1/2.2)),q=paint(part,m,near(old,BASESKIN),old,L);for(let k=0;k<3;k++){for(let j=0;j<3;j++)out[(i+k)*4+j]=q[j]**2.2;out[(i+k)*4+3]=A.itemSize>3?A.getW(i+k):1;let x=P.getX(i+k),y=P.getY(i+k),z=P.getZ(i+k);if(L.build){// the slighter build: narrower shoulders and waist, a little more hip
  if(part==="torso"){const w=y>1.12?.88:y>.98?.84:1.0;x*=w;if(z>0&&y>1.08&&y<1.2)z*=1.22;}else if(part==="arms")x*=.93;else if(part==="legs"&&y>.7)x*=1.06;}pos.set([x,y,z],(i+k)*3);}}g.setAttribute("position",new T.BufferAttribute(pos,3));g.setAttribute("color",new T.BufferAttribute(out,4));return g;}
// ---------- own shapes, in the pose the models are stored in: y up, facing +z
export class Sh{constructor(){this.p=[];this.c=[];}
 add(g,col,m){g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);const a=g.attributes.position;for(let i=0;i<a.count;i++){this.p.push(a.getX(i),a.getY(i),a.getZ(i));this.c.push(...col.map(v=>v**2.2),1);}return this;}
 box(x,y,z,w,h,d,col,rx=0,ry=0,rz=0){return this.add(new T.BoxGeometry(w,h,d),col,new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(1,1,1)));}
 ball(x,y,z,a,b,c,col,from=0,to=Math.PI){return this.add(new T.SphereGeometry(1,8,5,0,Math.PI*2,from,to),col,new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion(),new T.Vector3(a,b,c)));}
 cone(x,y,z,r1,r2,h,col,rx=0,rz=0,n=6){return this.add(new T.CylinderGeometry(r1,r2,h,n),col,new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,0,rz)),new T.Vector3(1,1,1)));}
 geo(bone){const g=new T.BufferGeometry(),n=this.p.length/3;g.setAttribute("position",new T.BufferAttribute(new Float32Array(this.p),3));g.setAttribute("color",new T.BufferAttribute(new Float32Array(this.c),4));const j=new Uint16Array(n*4),w=new Float32Array(n*4);for(let i=0;i<n;i++){j[i*4]=bone;w[i*4]=1;}g.setAttribute("skinIndex",new T.BufferAttribute(j,4));g.setAttribute("skinWeight",new T.BufferAttribute(w,4));return g;}}
const HY=1.43,HZ=.055;
export function hairShape(k,c){if(!k)return null;const s=new Sh(),d=mul(c,.78),cap=(a,b,q,to)=>s.ball(0,HY,HZ-.012,a,b,q,c,0,to);
 if(k===1)cap(.092,.112,.104,1.15);
 else if(k===2){cap(.104,.118,.116,1.5);s.box(0,HY-.012,HZ-.088,.17,.07,.05,d);}
 else if(k===3){cap(.096,.12,.106,1.3);s.box(0,HY+.075,HZ-.055,.13,.05,.13,c,.35);s.box(0,HY+.0,HZ-.108,.14,.12,.04,d,.12);}
 else if(k===4){cap(.094,.114,.106,1.25);s.ball(0,HY+.135,HZ-.04,.042,.045,.042,c);s.cone(0,HY+.1,HZ-.035,.022,.03,.03,d);}
 else if(k===5){cap(.102,.12,.11,1.4);s.box(0,HY-.1,HZ-.092,.17,.24,.045,c,.05);for(const e of [-1,1])s.box(e*.088,HY-.06,HZ-.03,.03,.17,.08,d);}
 else if(k===6){cap(.096,.116,.108,1.35);for(const e of [-1,1])for(let i=0;i<4;i++)s.ball(e*(.092+i*.004),HY-.045-i*.05,HZ-.02+i*.008,.021-i*.002,.03,.021,i&1?d:c);}
 else{cap(.09,.108,.1,.9);for(let i=0;i<5;i++)s.cone(0,HY+.115-Math.abs(i-1.5)*.017,HZ+.06-i*.042,0,.03,.1,i&1?d:c,-.25-i*.24,0,4);}
 return s;}
// The face model stops under the nose: mouth, chin and jaw belong to the full beard. Every other choice gets this jaw, which
// joins the edges of the face
function jaw(s,c){const t=(q,k=1)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(new Float32Array(q.flat()),3));s.add(g,mul(c,k));},L=e=>[e*.016,1.383,.133],U=e=>[e*.025,1.366,.133],D=e=>[e*.025,1.360,.131],C=e=>[e*.024,1.324,.124],J=e=>[e*.047,1.344,.102],N=e=>[e*.023,1.32,.07],K=e=>[e*.078,1.383,.055],S=e=>[e*.078,1.391,.07],band=(A,B,k)=>{t([A(1),A(-1),B(-1)],k);t([A(1),B(-1),B(1)],k);};
 band(L,U);band(U,D,.66);band(D,C);band(C,N,.9);for(const e of [-1,1]){t([L(e),U(e),J(e)]);t([U(e),D(e),J(e)]);t([D(e),C(e),J(e)]);t([C(e),N(e),J(e)],.95);t([J(e),N(e),K(e)],.95);t([J(e),K(e),S(e)]);t([[e*.063,1.398,.117],L(e),J(e)]);}}
export function beardShape(k,c,skin){const s=new Sh(),d=mul(c,.78);if(k!==1)jaw(s,skin);if(k===2){for(const e of [-1,1])s.box(e*.028,1.376,.151,.055,.018,.022,c,0,0,e*-.35);return s;}if(k===3){s.box(0,1.325,.135,.05,.04,.04,c);for(let i=0;i<3;i++)s.ball(0,1.29-i*.036,.14-i*.004,.02-i*.003,.024,.02-i*.003,i&1?c:d);return s;}if(k===4){for(const e of [-1,1])s.box(e*.075,1.365,.075,.02,.085,.06,c);return s;}return k===1?null:s;}
const WOOD=[.42,.29,.17],IRON=[.36,.38,.40],BRASS=[.80,.62,.20],BRONZE=[.66,.42,.21],BRD=[.50,.30,.14],RUNE=[.33,.50,.55],RUD=[.22,.36,.41],DRAG=[.66,.10,.08],DRD=[.42,.05,.05];
// the hand holds things at x .241, y .752; weapons point forward (+z), a blade is flat in x
const X=-.235,Y=.755;
// a blade along a line of points [z,y,width]
const blade=(s,L,t,c,d)=>{for(let i=0;i<L.length-1;i++){const [z,y,w]=L[i],[a,b,q]=L[i+1],g=new T.BufferGeometry(),h=t/2,v=[[X-h,Y+y,z],[X,Y+y+w/2,z],[X+h,Y+y,z],[X,Y+y-w/2,z],[X-h,Y+b,a],[X,Y+b+q/2,a],[X+h,Y+b,a],[X,Y+b-q/2,a]],f=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];f.forEach(([m,n,o,p],k)=>{const e=new T.BufferGeometry();e.setAttribute("position",new T.BufferAttribute(new Float32Array([m,n,o,m,o,p].flatMap(u=>v[u])),3));s.add(e,k===1||k===0?c:d);});}return s;};
// a flat convex plate: corners [z,y] at depth x, thickness t
const plate=(s,x,t,P,c,ed)=>{const n=P.length,v=(i,q)=>[x+q*t/2,P[i%n][1],P[i%n][0]],f=(a,c)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(new Float32Array(a.flat()),3));s.add(g,c);};for(let i=1;i<n-1;i++)for(const q of [-1,1])f([v(0,q),v(i,q),v(i+1,q)],c);for(let i=0;i<n;i++)f([v(i,-1),v(i+1,-1),v(i+1,1),v(i,-1),v(i+1,1),v(i,1)],ed??c);return s;};
const bow=(s,k,c,grip,tip,cord=true)=>{const P=[[-.47,.055],[-.42,.03],[-.33,.085],[-.17,.15],[0,.135],[.17,.15],[.33,.085],[.42,.03],[.47,.055]].map(([z,a])=>[z*k,.135-a]),W=[.012,.03,.045,.05,.03,.05,.045,.03,.012];for(let i=0;i<8;i++){const [z,a]=P[i],[w,b]=P[i+1],g=W[i],h=W[i+1];plate(s,X,.034,[[z,Y+a-g/2],[w,Y+b-h/2],[w,Y+b+h/2],[z,Y+a+g/2]],i===3||i===4?grip:tip&&i%2?tip:c);}if(cord)s.box(X,Y+.11,0,.006,.006,.84*k,[.88,.84,.72]);return s;};
// kite shield on the left arm: a rim with four panels
const kite=(s,rim,p1,p2)=>{const c=.86,m=(z,y)=>[z,c+y];plate(s,.335,.05,[m(0,-.36),m(.17,-.16),m(.22,.12),m(.19,.24),m(0,.29),m(-.19,.24),m(-.22,.12),m(-.17,-.16)],rim);for(const e of [-1,1]){plate(s,.363,.014,[m(e*.025,.05),m(e*.185,.03),m(e*.165,.205),m(e*.025,.245)],e>0?p1:p2);plate(s,.363,.014,[m(e*.025,0),m(e*.18,-.02),m(e*.145,-.14),m(e*.025,-.29)],e>0?p2:p1);}return s;};
// a cape in one piece that widens and swings out a little
const capeOf=(s,c,d)=>{const R=[[1.29,-.1,.13],[1.1,-.135,.165],[.88,-.16,.195],[.66,-.18,.215],[.53,-.2,.225]],f=(a,c)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(new Float32Array(a.flat()),3));s.add(g,c);};for(let i=0;i<4;i++){const [y,z,w]=R[i],[b,q,u]=R[i+1];for(const [l,r,c0] of [[-1,-.35,d],[-.35,.35,c],[.35,1,d]]){const k=v=>Math.abs(v)<.5?-.02:0,A=[l*w,y,z+k(l)],B=[r*w,y,z+k(r)],C=[r*u,b,q+k(r)],D=[l*u,b,q+k(l)];f([A,B,C,A,C,D],c0);}}return s;};
const SWORD=(c,d)=>["bone_50",s=>{blade(s,[[.06,0,.07],[.52,0,.058],[.64,0,0]],.022,c,d);s.box(X,Y,.07,.034,.16,.03,BRASS).box(X,Y,-.01,.028,.032,.14,WOOD).box(X,Y,-.095,.034,.05,.035,BRASS);}];
const GREATS=(c,d)=>["bone_50",s=>{blade(s,[[.1,0,.105],[.84,0,.09],[.99,0,0]],.028,c,d);s.box(X,Y,.1,.045,.2,.045,BRASS).box(X,Y,-.05,.03,.034,.28,WOOD).box(X,Y,-.21,.036,.06,.05,BRASS);}];
const STAVE=(w,E,k)=>["bone_50",s=>{s.box(X,Y,.05,.03,.03,1.5,w).box(X,Y,.8,.05,.05,.1,k??E).ball(X,Y,.88,.05,.05,.055,E).box(X,Y,.2,.036,.036,.09,k??[.80,.68,.46]).box(X,Y,-.68,.04,.04,.05,k??E);if(k)for(const e of [-1,1])s.box(X,Y+e*.06,.86,.025,.025,.13,k);}];
const BOW=(c,g)=>["bone_50",s=>{bow(s,1,c,g);}];
export const OWN={sword:SWORD(BRONZE,BRD),maul:GREATS(BRONZE,BRD),
 staff:STAVE(WOOD,[.58,.38,.20]),magic_staff:STAVE([.34,.24,.16],[.36,.40,.74]),fire_staff:STAVE(WOOD,[.80,.20,.08]),fire_battlestaff:STAVE([.30,.20,.13],[.90,.30,.08],[.60,.46,.18]),mystic_fire_staff:STAVE([.24,.24,.36],[.96,.40,.10],[.72,.72,.80]),
 bow:BOW([.62,.45,.24],[.30,.20,.12]),oak_bow:BOW([.50,.36,.20],[.25,.17,.10]),willow_bow:BOW([.42,.44,.24],[.24,.18,.11]),maple_bow:BOW([.60,.30,.13],[.28,.15,.08]),yew_bow:BOW([.38,.20,.10],[.60,.42,.20])};
for(const [k,c,d] of [["iron",[.50,.46,.44],[.36,.33,.31]],["steel",[.72,.71,.71],[.52,.51,.51]],["black",[.24,.23,.23],[.14,.13,.13]],["mithril",[.38,.38,.62],[.26,.26,.45]],["adamant",[.34,.50,.34],[.22,.35,.22]],["rune",RUNE,RUD]]){OWN[k+"_sword"]=SWORD(c,d);OWN[k+"_2h"]=GREATS(c,d);}
OWN.chefhat=["bone_1",s=>{const w=[.94,.92,.87],d=[.78,.76,.70];s.cone(0,HY+.10,HZ-.012,.112,.104,.1,w,0,0,10);s.cone(0,HY+.065,HZ-.012,.115,.113,.03,d,0,0,10);s.ball(0,HY+.19,HZ-.015,.155,.085,.15,w);for(let i=0;i<5;i++){const a=i*1.257;s.ball(Math.cos(a)*.085,HY+.215,HZ-.015+Math.sin(a)*.085,.075,.07,.075,i%2?w:d);}}];
export const shape=(f)=>{const s=new Sh();f(s);return s;};
