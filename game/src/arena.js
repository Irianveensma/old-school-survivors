// The hall of the final boss: a round vault with a floor that shows every attack before it lands.
import {T,U,scene,lay,clamp,rnd} from "./core.js";import {World} from "./world.js";import {Sh} from "./look.js";import {still} from "./player.js";
export const MID=30,RAD=15,NZ=28,NL=14,NR=6,NS=4;const D=MID*2;
export class Arena extends World{constructor(){super("final");}
 async load(){const n=D*D;this.W=this.D=D;this.x0=this.y0=0;this.h={NP:1,OFF:1e9};lay.off=1e9;this.cave=false;this.st=[];this.lim=95;this.hh=new Int16Array(n*4);this.fl=new Uint8Array(n);this.ed=new Uint8Array(n);this.oh=new Uint8Array(n);this.fb=new Uint8Array(n);this.dist=new Int32Array(n);this.next=new Int32Array(n);this.queue=new Int32Array(n*2);this.rev=new Map();this.lnk=new Map();this.tr=new Map();
  for(let x=0;x<D;x++)for(let y=0;y<D;y++)if(Math.hypot(x+.5-MID,y+.5-MID)>RAD+2)this.fl[x*D+y]=2;
  this.g=new T.Group();this.ups=[null,1,2,3].map(k=>{if(!k)return null;const q=new T.Group();this.g.add(q);return q;});
  const vec=(k,m)=>Array.from({length:k},()=>new T.Vector4(0,0,0,m??0));const u=this.u={...U,Z:{value:vec(NZ)},L:{value:vec(NL)},K:{value:vec(NL)},Q:{value:vec(NR)},S:{value:vec(NS)},sp:{value:0},rad:{value:RAD},tint:{value:new T.Color(1,1,1)},em:{value:new T.Color(.3,.5,1)},dark:{value:0},spot:{value:new T.Vector4(0,0,0,0)}};
  // everything that happens on the floor, drawn on a grid of small squares so that it fits the rest of the game
  const fm=new T.ShaderMaterial({uniforms:u,vertexShader:`varying vec2 vP;varying float vD;void main(){vP=position.xz;vec4 mv=modelViewMatrix*vec4(position,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}`,fragmentShader:`precision highp float;uniform vec4 Z[${NZ}],L[${NL}],K[${NL}],Q[${NR}],S[${NS}],spot;uniform float sp,rad,time,light,fogN,fogF,dark;uniform vec3 fogC,tint,em;varying vec2 vP;varying float vD;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
void main(){vec2 p=(floor(vP*10.)+.5)/10.;float d=length(p);if(d>rad+2.)discard;
 // marble slabs, a star in the middle, a gold rim
 vec2 t=floor(p/1.5);float n=h(t);vec3 c=mix(vec3(.36,.35,.37),vec3(.47,.46,.47),n);vec2 f=fract(p/1.5);if(min(f.x,f.y)<.05)c*=.62;c*=.94+.1*h(floor(p*10.));
 float a=atan(p.x,p.y),st=cos(a*2.)*.5+.5,s2=cos(a*2.+3.14159)*.5+.5,sr=1.1+4.4*pow(st,9.)+2.4*pow(s2,14.);if(d<sr)c=mix(vec3(.62,.50,.20),vec3(.78,.66,.32),step(.5,fract(a*1.2732+.25)));if(abs(d-6.2)<.12||abs(d-rad+.35)<.18)c=vec3(.66,.52,.2);
 c*=tint;if(d>rad)c*=.45;c*=1.-dark*.8;if(spot.w>0.)c*=mix(1.,.25+1.35*(1.-smoothstep(spot.z*.6,spot.z,length(p-spot.xy))),spot.w);c*=light;
 float w=0.;vec3 e=vec3(0.);
 for(int i=0;i<${NZ};i++){vec4 z=Z[i];if(z.z<=0.)continue;float q=length(p-z.xy);if(q<z.z){float r=z.z*z.w;c=mix(c,vec3(.80,.09,.06),q<r?.72:.36);if(q>z.z-.16)c=vec3(1.,.26,.16);}}
 for(int i=0;i<${NL};i++){vec4 l=L[i],k=K[i];if(l.w<=0.)continue;vec2 o=p-l.xy,g=vec2(sin(l.z),cos(l.z));float y=dot(o,g),x=abs(o.x*g.y-o.y*g.x);if(y<k.z||x>l.w)continue;if(k.y>.5)c=mix(em*1.2,vec3(1.),(1.-smoothstep(0.,l.w,x))*.8);else{c=mix(c,vec3(.80,.09,.06),x<l.w*k.x?.72:.34);if(x>l.w-.13)c=vec3(1.,.26,.16);}}
 for(int i=0;i<${NR};i++){vec4 q=Q[i];if(q.w<=0.)continue;float x=abs(length(p-q.xy)-q.z);if(x<.5)c=mix(c,mix(em,vec3(1.),.35),1.-x*1.5);}
 if(sp>0.){float in_=0.;for(int i=0;i<${NS};i++)if(S[i].z>0.){float q=length(p-S[i].xy);if(q<S[i].z){in_=1.;if(q>S[i].z-.2)c=vec3(.45,1.,.45);else c=mix(c,vec3(.2,.75,.25),.4);}}if(in_<.5)c=mix(c,vec3(.80,.09,.06),d<rad*sp?.72:.38);}
 gl_FragColor=vec4(mix(c,fogC,smoothstep(fogN,fogF,vD)),1.);}`});
  const fg=new T.CircleGeometry(RAD+2,64).rotateX(-Math.PI/2),floor=new T.Mesh(fg,fm);floor.position.set(MID,.01,-MID);this.floor=floor;this.g.add(floor);
  // the hall around it: pillars, a wall of deposit boxes, heaps of gold
  const s=new Sh(),st=[.42,.41,.43],dk=[.27,.26,.29],gold=[.80,.62,.20],wood=[.34,.23,.14];for(let i=0;i<16;i++){const a=(i+.5)/16*6.2832,x=Math.sin(a)*(RAD+2.6),z=Math.cos(a)*(RAD+2.6);s.box(x,.25,z,1.7,.5,1.7,dk,0,a).cone(x,3.7,z,.52,.6,6.6,st,0,0,8).box(x,7.1,z,1.6,.5,1.6,dk,0,a).box(x,.62,z,1.35,.22,1.35,gold,0,a);}
  for(let i=0;i<32;i++){const a=(i+.5)/32*6.2832,R0=RAD+7.4,x=Math.sin(a)*R0,z=Math.cos(a)*R0;s.box(x,4,z,4.5,9,.5,i%2?dk:[.31,.30,.33],0,a);if(i%4===0)continue;for(let r=0;r<4;r++)for(let q=-1;q<=1;q++){const X=x+Math.cos(a)*q*1.35-Math.sin(a)*.3,Z=z-Math.sin(a)*q*1.35-Math.cos(a)*.3,c=((i*7+r*5+q*3)%5+5)%5;s.box(X,1.1+r*1.5,Z,1.15,1.25,.14,c===0?wood:[.36,.37,.41],0,a).box(X-Math.sin(a)*.1,1.1+r*1.5,Z-Math.cos(a)*.1,.2,.2,.1,gold,0,a);}}
  for(let i=0;i<14;i++){const a=i*2.39996,r=RAD+4.7,x=Math.sin(a)*r,z=Math.cos(a)*r;s.cone(x,.45,z,.12,1.25,.9,gold,0,0,7).cone(x+.8,.25,z+.4,.08,.7,.5,[.70,.52,.14],0,0,6);}
  s.add(new T.RingGeometry(RAD+1.9,RAD+8,48).rotateX(-Math.PI/2),[.22,.21,.23]);
  const hm=still();this.hall=new T.Mesh(s.geo(0),hm);this.hall.position.set(MID,0,-MID);this.hall.frustumCulled=false;this.g.add(this.hall);
  // standing beams for the lines, and low walls of light for the shockwaves
  const glow=(o)=>new T.ShaderMaterial({uniforms:{...U,em:u.em},transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:`varying vec3 vQ;void main(){vQ=position;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vQ;uniform vec3 em;uniform float time;void main(){${o}}`});
  const bg=new T.BoxGeometry(1,1,1).translate(0,.5,.5),bp=bg.attributes.position;for(let i=0;i<bp.count;i++)if(bp.getY(i)>.5)bp.setX(i,bp.getX(i)*.4);// as wide on the floor as what it hits, narrower at the top
  this.beams=new T.InstancedMesh(bg,glow(`gl_FragColor=vec4(mix(em,vec3(1.),.45+.2*step(.5,fract(vQ.z*30.-time*6.))),.8);`),NL);
  this.walls=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,64,1,true).translate(0,.5,0),glow(`gl_FragColor=vec4(mix(em,vec3(1.),.55*(1.-vQ.y)),.85*(1.-vQ.y*.75));`),NR);for(const m of [this.beams,this.walls]){m.frustumCulled=false;m.renderOrder=4;m.count=0;this.g.add(m);}
  // paper snippets for the party
  const N=420,pg=new T.BufferGeometry(),p=this.cp=new Float32Array(N*3),c=new Float32Array(N*3),C=[[1,.25,.2],[1,.85,.2],[.25,.75,.3],[.25,.5,1],[.85,.35,.9],[1,1,1]];for(let i=0;i<N;i++){p[i*3]=rnd(-22,22);p[i*3+1]=rnd(0,14);p[i*3+2]=rnd(-22,22);c.set(C[i%6],i*3);}pg.setAttribute("position",new T.BufferAttribute(p,3));pg.setAttribute("color",new T.BufferAttribute(c,3));this.paper=new T.Points(pg,new T.PointsMaterial({size:.13,vertexColors:true,fog:false}));this.paper.position.set(MID,0,-MID);this.paper.frustumCulled=false;this.paper.visible=false;this.g.add(this.paper);
  const t=document.createElement("canvas");t.width=t.height=D*4;const q=t.getContext("2d");q.fillStyle="#000";q.fillRect(0,0,D*4,D*4);q.fillStyle="#6d6b70";q.beginPath();q.arc(D*2,D*2,RAD*4,0,7);q.fill();q.strokeStyle="#a98634";q.lineWidth=3;q.stroke();this.mini=t.toDataURL();
  scene.add(this.g);this.sink=0;return this;}
 height(){return 0;}camera(x,y,z,dx,dy,dz,max){return dy<0?Math.min(max,(y-.25)/-dy):max;}sight(){return true;}clear(){return true;}
 // copy the attacks into the floor and the beams
 show(F,dt){const u=this.u,M=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0),v=new T.Vector3(),s=new T.Vector3();for(let i=0;i<NZ;i++){const z=F.Z[i];if(z&&z.t>=0)u.Z.value[i].set(z.x-MID,z.z+MID,z.r,clamp(z.t/z.w,0,1));else u.Z.value[i].z=0;}
  let n=0;for(let i=0;i<NL;i++){const l=F.L[i];if(!l||l.t<0){u.L.value[i].w=0;continue;}const live=l.t>=l.w;u.L.value[i].set(l.x-MID,l.z+MID,l.a,l.hw);u.K.value[i].set(clamp(l.t/l.w,0,1),live?1:0,l.from,0);if(live){q.setFromAxisAngle(Y,l.a);// the light covers exactly the stretch of floor that hurts: from where the line begins to the far wall
   const h=clamp(.6/l.hw,.3,1.2),sx=Math.sin(l.a),cz=Math.cos(l.a),ox=MID-l.x,oz=-MID-l.z,mid=ox*sx+oz*cz,off=Math.max(0,Math.abs(ox*cz-oz*sx)-l.hw),half=Math.sqrt(Math.max(0,(RAD+1)**2-off*off)),a0=Math.max(l.from,mid-half),a1=mid+half;if(a1<=a0)continue;M.compose(v.set(l.x+sx*a0,0,l.z+cz*a0),q,s.set(l.hw*2,h,a1-a0));this.beams.setMatrixAt(n++,M);}}this.beams.count=n;this.beams.instanceMatrix.needsUpdate=true;
  n=0;for(let i=0;i<NR;i++){const r=F.R[i];if(!r||r.r>RAD+1){u.Q.value[i].w=0;continue;}u.Q.value[i].set(r.x-MID,r.z+MID,r.r,1);M.makeScale(r.r,.55,r.r).setPosition(r.x,0,r.z);this.walls.setMatrixAt(n++,M);}this.walls.count=n;this.walls.instanceMatrix.needsUpdate=true;
  u.sp.value=F.S?clamp(F.S.t/F.S.w,.001,1):0;for(let i=0;i<NS;i++){const z=F.S?.L[i];u.S.value[i].set(z?z.x-MID:0,z?z.z+MID:0,z?z.r:0,0);}
  this.hall.position.y=-this.sink;this.hall.visible=this.sink<11;if(this.paper.visible){const p=this.cp;for(let i=0;i<p.length;i+=3){p[i+1]-=dt*(.7+(i%7)*.12);p[i]+=Math.sin(U.time.value*2+i)*dt*.6;if(p[i+1]<0)p[i+1]+=14;}this.paper.geometry.attributes.position.needsUpdate=true;}}}
