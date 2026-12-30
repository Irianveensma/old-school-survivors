// Surface pictures for the open world, painted by code when the land loads: stone, plaster, timber, leaves, ground.
// Each picture only holds how much lighter or darker (and warmer or greener) a spot is than the colour of its shape,
// around a middle of 1, so the colours of a region stay what they are.
import {T} from "./core.js";
const S=128,ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);};
const h=(x,y,s)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1442695041);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296;};
const md=(a,n)=>((a%n)+n)%n;
// noise and cells that repeat without a seam: a, b = how many steps fit in the picture
const vn=(x,y,a,b,s)=>{const X=x/S*a,Y=y/S*b,i=Math.floor(X),j=Math.floor(Y);let u=X-i,v=Y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const q=(c,d)=>h(md(i+c,a),md(j+d,b),s);return(q(0,0)*(1-u)+q(1,0)*u)*(1-v)+(q(0,1)*(1-u)+q(1,1)*u)*v;};
const cell=(x,y,a,b,s)=>{const X=x/S*a,Y=y/S*b,i=Math.floor(X),j=Math.floor(Y);let d=9,e=9,k=0,ox=0,oy=0;for(let p=-1;p<2;p++)for(let q=-1;q<2;q++){const c=md(i+p,a),f=md(j+q,b),dx=i+p+.15+.7*h(c,f,s)-X,dy=j+q+.15+.7*h(c,f,s+1)-Y,l=dx*dx+dy*dy;if(l<d){e=d;d=l;k=h(c,f,s+2);ox=dx;oy=dy;}else if(l<e)e=l;}return{d:Math.sqrt(d),e:Math.sqrt(e)-Math.sqrt(d),k,ox,oy};};
export const STONE=1,PLASTER_=2,TIMBER=3,TILE=4,LEAF=5,BARK=6,CRAG=7,NEEDLE=8,BOARD=9;
const grit=(x,y,s,a=.1)=>(h(x,y,s)-.5)*a;
const F=[
 ()=>[1,1,1],
 // blocks of stone in courses
 (x,y)=>{const r=y>>4,v=y&15,W=[0,22,50,70,98],o=Math.floor(h(r,1,3)*128),X=md(x+o,S);let k=4;while(W[k]>X)k--;const a=X-W[k],b=(W[k+1]??S)-X,t=h(r,k,4),e=Math.min(a,b-1,v,15-v);let c=.84+.34*t+(vn(x,y,24,24,5)-.5)*.2+grit(x,y,6,.09);if(e<1)c=.56;else if(v>=14||a===1)c*=1.14;else if(v<=1||b===2)c*=.82;return[c*(1+.05*(t-.5)),c,c*(1-.07*(t-.5))];},
 // plaster: trowel marks, stains and hairline cracks
 (x,y)=>{const k=cell(x,y,5,5,11),m=vn(x,y,6,6,12);let c=.93+.14*vn(x,y,9,22,13)+grit(x,y,14,.06)-.1*ss(.6,.9,m);if(k.e<.035&&m>.5)c*=.78;return[c*1.01,c,c*.975];},
 // timber, grain along the length
 (x,y)=>{const g=vn(x+vn(x,y,8,4,21)*6,y,42,5,22),l=vn(x,y,26,3,23);let c=.78+.4*g+grit(x,y,24,.08);if(l<.2)c*=.68;const k=cell(x,y,4,3,25);if(k.k<.4){const d=Math.hypot(k.ox*2.2,k.oy);if(d<.2)c*=.72+.35*(Math.floor(d*22)&1);}return[c*1.02,c,c*.95];},
 // roof tiles: rounded lower edge, each with its own shade
 (x,y)=>{const f=(y>>4),q=md(x+(f&1)*8,S),n=q>>4,u=(q&15)-7.5,v=y&15,b=u*u*.075;const t=h(n,f,31),under=v<b;const T0=under?h(md(n+(u<0?-1:0)+(f&1?0:1)-(f&1?0:0),8),f-1,31):t;let c=.82+.32*T0+(vn(x,y,30,12,32)-.5)*.16+grit(x,y,33,.07);if(under)c*=.6;else if(v<b+1.6)c*=1.2;else if(Math.abs(u)>6.8)c*=.74;else c*=1.08-.016*v;return[c*(1+.08*(T0-.5)),c,c*(1-.1*(T0-.5))];},
 // leaves with gaps between the clusters
 (x,y)=>{const a=cell(x,y,17,15,41),b=cell(x+3,y+5,9,9,44),big=cell(x,y,5,5,47);const l=Math.max(0,1-a.d*1.5);let c=.52+.62*l+.3*(a.oy<0?.5:-.2)*l+.34*(a.k-.5)+.2*(b.k-.5);if(a.e<.12)c*=.68;const y1=a.k>.8?.14:0;const hole=big.d>.6&&a.e<.34&&b.d>.42;return[c*(1.02+y1),c*(1.05+y1*.4),c*.86,hole?0:1];},
 // bark
 (x,y)=>{const w=x+vn(x,y,6,7,51)*12,g=vn(w,y,26,6,52),c0=.68+.6*g,k=vn(x,y,12,34,53);let c=c0+grit(x,y,54,.1);if(g<.3)c*=.7;if(k>.78)c*=.8;return[c*1.02,c,c*.95];},
 // bare rock: facets, cracks, bands and pale spots
 (x,y)=>{const a=cell(x+vn(x,y,8,8,61)*9,y+vn(x,y,8,8,62)*9,5,6,63),b=cell(x,y,15,17,66),m=vn(x,y,4,14,69);let c=.86+.22*a.k+.13*(m-.5)+.14*(b.k-.5)+grit(x,y,70,.1);if(a.e<.05)c*=.6;else if(a.e<.1)c*=1.12;if(b.e<.06&&b.k>.5)c*=.86;const p=vn(x,y,18,18,71);if(p>.82)c*=1.13;return[c,c,c*.985];},
 // needles hanging down
 (x,y)=>{const o=vn(x,y,9,9,81)*7,a=cell(x+o,y,30,9,82),r=(y+vn(x,0,16,1,84)*12)%21/21;let c=.62+.5*(1-a.d)+.3*(a.k-.5)+.24*r;if(a.e<.1)c*=.72;return[c*.98,c*1.03,c*.93,r<.13&&a.k>.45?0:1];},
 // floor boards
 (x,y)=>{const n=y>>4,v=y&15,o=Math.floor(h(n,1,91)*S),X=md(x+o,S),k=X>>6,t=h(n,k,92);let c=.84+.3*t+(vn(x,y,6,50,93)-.5)*.3+grit(x,y,94,.06);if(v===0||(X&63)===0)c*=.55;else if(v===15)c*=1.1;else if(((X&63)===4||(X&63)===60)&&(v===4||v===11))c*=.55;return[c*1.02,c,c*.95];},
 // grass: blades leaning both ways over darker ground
 (x,y)=>{const l=(vn(x,y,7,7,101)-.5)*10,a=cell(x+l,y,38,13,102),b=cell(x-l+7,y+3,30,10,105),c=vn(x,y,7,7,108);let v=.76+.2*c;if(a.d<.52)v=.84+.42*a.k*(.6+.6*(a.oy+.5))+.1*c;if(b.d<.4&&b.k>.5)v=1.02+.36*(b.k-.5)+.16*b.oy;v+=grit(x,y,109,.07);return[v*(.98+.1*(a.k-.5)),v*1.02,v*.88];},
 // sand: wind ripples and grains
 (x,y)=>{const w=y+vn(x,y,4,4,111)*26,r=Math.sin(w/S*Math.PI*2*11),k=cell(x,y,14,14,113);let c=.99+.055*r*vn(x,y,3,3,112)*1.8+grit(x,y,114,.1);if(k.k>.9&&k.d<.2)c*=k.oy>0?.74:1.12;return[c,c*.995,c*.975];},
 // snow: soft dents, blue in the shade
 (x,y)=>{const m=vn(x,y,7,7,121)*.6+vn(x,y,17,17,122)*.4,k=h(x,y,123);const c=.93+.13*m+(k>.985?.12:0)+grit(x,y,124,.025),s=ss(.45,.2,m)*.07;return[c-s,c-s*.5,c+s*.1];},
 // trodden earth with stones pressed in
 (x,y)=>{const a=cell(x,y,13,13,131),b=cell(x+5,y+9,27,27,134),m=vn(x,y,8,8,137);let c=.84+.2*m+grit(x,y,138,.13),w=0;const stone=(q,r)=>{const e=q.d/r;if(e<1){c=.9+.24*q.k+(q.oy<0?.1:-.06)*e*2;if(e>.8&&q.oy>0)c*=.72;w=1;}else if(e<1.28&&q.oy>0)c*=.68;};if(b.k>.8)stone(b,.28);if(a.k>.74)stone(a,.2+.5*(a.k-.74));return w?[c*.99,c,c*1.05]:[c*1.02,c,c*.95];},
 // burnt ground, split open
 (x,y)=>{const o=vn(x,y,9,9,141)*10,a=cell(x+o,y+o,6,6,142),b=cell(x,y,18,18,145);let c=.88+.24*a.k+.16*(b.k-.5)+grit(x,y,148,.12);if(a.e<.045)return a.k>.55?[1.9,1.15,.75]:[.5,.48,.48];if(a.e<.09)c*=.78;return[c,c*.98,c*.97];}];
let tex=null;
export function surfaces(){if(tex)return tex;const D=new Uint8Array(S*S*4*F.length);let o=0;
 for(const f of F){const at=o;let sum=0,n=0;for(let y=0;y<S;y++)for(let x=0;x<S;x++){const q=f(x,y);for(let i=0;i<3;i++)D[o+i]=Math.min(255,Math.max(0,q[i]*128));D[o+3]=q[3]===0?0:255;if(q[3]!==0){sum+=q[1];n++;}o+=4;}const k=n/sum;for(let i=at;i<o;i+=4)for(let j=0;j<3;j++)D[i+j]=Math.min(255,D[i+j]*k);}
 tex=new T.DataArrayTexture(D,S,S,F.length);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.NearestFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.anisotropy=4;tex.generateMipmaps=true;tex.needsUpdate=true;return tex;}
const FG=`precision highp sampler2DArray;uniform vec3 fogC;uniform float fogN,fogF,light;uniform sampler2DArray surf;varying float vD;vec4 S(vec2 p,float l){vec4 t=texture(surf,vec3(p,l));return vec4(t.rgb*2.,t.a);}`,END=`gl_FragColor=vec4(mix(c*light,fogC,smoothstep(fogN,fogF,vD)),1.);`;
// `land`: shapes, with the picture number in the alpha of the colour. `ground`: the terrain, mixed from how much grass, sand, snow, rock and road there is
export function landMats(U){const u={...U,surf:{value:surfaces()}};
 const land=new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,vertexShader:`attribute vec4 color;attribute vec2 st;varying vec4 vC;varying vec2 vT;varying float vD;void main(){vC=color;vT=st;vec4 mv=modelViewMatrix*vec4(position,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`varying vec4 vC;varying vec2 vT;${FG}void main(){float k=floor(vC.a*25.5+.5);vec4 t=S(vT,k>24.?0.:k);if(t.a<.35)discard;vec3 c=vC.rgb*t.rgb;${END}}`});
 const ground=new T.ShaderMaterial({uniforms:u,vertexShader:`attribute vec4 color;attribute vec4 mix4;varying vec4 vC,vM;varying vec2 vT;varying float vD;void main(){vC=color;vM=mix4;vT=vec2(position.x,-position.z)*.25;vec4 mv=modelViewMatrix*vec4(position,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`varying vec4 vC,vM;varying vec2 vT;${FG}void main(){vec3 e=S(vT,13.).rgb,g=mix(vec3(1.),S(vT*1.5,10.).rgb,.8),r=S(vT*.7,7.).rgb;float ash=max(0.,1.-vM.x-vM.y-vM.z);vec3 b=g*vM.x+S(vT,11.).rgb*vM.y+S(vT,12.).rgb*vM.z+S(vT*.6,14.).rgb*ash;float w=smoothstep(.3,.7,vC.a+(e.g-1.)*.35);b=mix(b,e,w*(1.-.6*vM.z-.55*vM.y));b=mix(b,r,smoothstep(.3,.7,vM.w));vec2 q=vT*4.;b*=1.+.07*sin(q.x*.61+2.*sin(q.y*.37))*sin(q.y*.53+1.7*sin(q.x*.29));vec3 c=vC.rgb*b;${END}}`});
 return{land,ground};}
