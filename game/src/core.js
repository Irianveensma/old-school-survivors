import {unlzma} from "./lzma.js";import * as T from "three";import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
export {T};export const $=q=>document.querySelector(q);
const el=id=>document.getElementById(id).textContent;
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export const gunzip=async s=>new Uint8Array(await new Response(new Blob([bytes(s)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
export const json=id=>JSON.parse(el(id));export const blob=async id=>{const t=el(id);if(!t.startsWith("lzma:"))return gunzip(t);const [,n,d]=t.split(":");return unlzma(bytes(d),+n);};
// floors lie side by side in the simulation; vx() gives the real place of something for drawing
export const lay={off:1e9};export const vx=x=>x<lay.off?x:x-lay.off*Math.floor(x/lay.off),floorOf=x=>x<lay.off?0:Math.floor(x/lay.off);
export const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
export const angd=(a,b)=>{let d=(a-b)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d;};
// ---------- settings
export const DEF={smooth:true,sens:1,invert:false,fov:70,aim:true,hitboxes:false,splats:true,bars:2,shake:60,vol:100,sfx:70,music:50,voice:90,mute:false,cues:2,diff:1,quality:1,
 // random events, all adjustable under Settings > Admin
 evGap:50,evFind:38,evDist:28,evFood:3,evFoodDmg:22,evFishN:5,evFish:22,evFishR:15,evLamp:2,evDrillN:6,evDrill:1.9,evDrillMiss:0,evGift:1,evDrunk:100,evDrunkT:18,evDrunkP:80,ev_sandwich:5,ev_bob:5,ev_genie:5,ev_damien:5,ev_oldman:5,ev_dwarf:5,
 keys:{fwd:["KeyW","Pad12"],back:["KeyS","Pad13"],left:["KeyA","Pad14"],right:["KeyD","Pad15"],jump:["Space","Pad0"],dash:["ShiftLeft","Pad1"],use:["KeyE","Pad2"],special:["KeyQ","Pad3"],map:["KeyM","Pad8"],tele:["KeyT","Pad6"],gear:["KeyI","Pad11"],music:["KeyN","Pad10"],melee:["Digit1","Pad4"],missiles:["Digit2","Pad7"],magic:["Digit3","Pad5"]}};
export const set=structuredClone(DEF);try{const s=JSON.parse(localStorage.getItem("osrs-game-settings"));if(s){const k={...DEF.keys,...s.keys};Object.assign(set,s);set.keys=k;if(k.gear[1]==="Pad9")k.gear[1]="Pad11";/* Start pauses now */}}catch{}
export const save=()=>{try{localStorage.setItem("osrs-game-settings",JSON.stringify(set));}catch{}};
export const DIFF=[{n:"Easy",win:.5,hurt:.6,hp:.8,wind:1.9,icon:true},{n:"Medium",win:.34,hurt:1,hp:1,wind:1.5,icon:true},{n:"Master",win:.24,hurt:1.35,hp:1.25,wind:1.25,icon:false}];
export const diff=()=>DIFF[set.diff];
// ---------- renderer, everything in display space so colours match the original
export const R=new T.WebGLRenderer({canvas:$("#view"),antialias:true,powerPreference:"high-performance"});R.outputColorSpace=T.LinearSRGBColorSpace;R.info.autoReset=true;
export const scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.1,260);
export const FOG={c:new T.Color(.5,.62,.72),n:{value:45},f:{value:95}};export const U={fogC:{value:FOG.c},fogN:FOG.n,fogF:FOG.f,time:{value:0},smooth:{value:1},light:{value:1}};
const FOGF=`uniform vec3 fogC;uniform float fogN,fogF,light;varying float vD;vec3 fin(vec3 c){return mix(c*light,fogC,smoothstep(fogN,fogF,vD));}`;
const LIT=`float lit(vec3 p){vec3 n=normalize(cross(dFdx(p),dFdy(p)));return .66+.42*max(dot(n,normalize(vec3(-.55,.62,.55))),-.35);}`;
// ---------- instanced creatures: all poses live in a texture, so hundreds can animate at once
export const models={};
export class Baked{constructor(g,meta){this.meta=meta;this.clips={};this.list=[];this.n=0;const root=g.scene;let bones=null,inv=null;const prims=[];root.updateMatrixWorld(true);root.traverse(o=>{if(o.isMesh){prims.push(o);if(o.isSkinnedMesh){bones=o.skeleton.bones;inv=o.skeleton.boneInverses;}}});
  const nb=bones?bones.length:1;this.nb=nb;const rows=[];let F=0;const push=()=>{if(bones){root.updateMatrixWorld(true);for(let b=0;b<nb;b++){M.multiplyMatrices(bones[b].matrixWorld,inv[b]);const e=M.elements;rows.push(e[0],e[4],e[8],e[12],e[1],e[5],e[9],e[13],e[2],e[6],e[10],e[14]);}}else rows.push(1,0,0,0,0,1,0,0,0,0,1,0);F++;};const M=new T.Matrix4();
  if(bones&&g.animations.length){const mx=new T.AnimationMixer(root);for(const c of g.animations){mx.stopAllAction();const a=mx.clipAction(c);a.setLoop(T.LoopOnce);a.clampWhenFinished=true;a.play();const n=Math.max(1,Math.min(150,Math.ceil(c.duration*30)));const s=F;for(let i=0;i<=n;i++){a.time=Math.min(c.duration,i*c.duration/n);a.paused=false;mx.update(0);push();}this.clips[c.name]={s,n,d:c.duration,ft:meta.f?.[c.name]};}}else{push();this.clips.idle={s:0,n:0,d:1};}
  const W=1536;const H=Math.ceil(rows.length/4/W);const data=new Float32Array(W*H*4);data.set(rows);this.tex=new T.DataTexture(data,W,H,T.RGBAFormat,T.FloatType);this.tex.needsUpdate=true;
  // bounds in the first pose
  const v=new T.Vector3(),m2=new T.Matrix4();let top=0,rad=0,cnt=0;const box=new T.Box3();for(const o of prims){const p=o.geometry.attributes.position,j=o.geometry.attributes.skinIndex;for(let i=0;i<p.count;i+=2){v.fromBufferAttribute(p,i);if(j){const b=j.getX(i)*12;const x=v.x,y=v.y,z=v.z;v.set(rows[b]*x+rows[b+1]*y+rows[b+2]*z+rows[b+3],rows[b+4]*x+rows[b+5]*y+rows[b+6]*z+rows[b+7],rows[b+8]*x+rows[b+9]*y+rows[b+10]*z+rows[b+11]);}box.expandByPoint(v);top=Math.max(top,v.y);if(v.y>.05){rad+=Math.hypot(v.x,v.z);cnt++;}}}this.top=top;this.rad=clamp(rad/Math.max(1,cnt)*1.15,.22,2.6);this.box=box;
  this.cap=0;this.meshes=[];this.prims=prims;this.parent=null;}
 grow(sc,n){const cap=Math.max(16,this.cap*2,n);for(const m of this.meshes){m.removeFromParent();m.geometry.dispose();}this.meshes=[];this.cap=cap;this.aP=new T.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(T.DynamicDrawUsage);this.aA=new T.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(T.DynamicDrawUsage);this.aB=new T.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(T.DynamicDrawUsage);this.aC=new T.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(T.DynamicDrawUsage);
  for(const o of this.prims){const s=o.geometry,g=new T.InstancedBufferGeometry();g.setAttribute("position",s.attributes.position);g.setAttribute("color",s.attributes.color);if(s.attributes.skinIndex){g.setAttribute("bi",s.attributes.skinIndex);g.setAttribute("bw",s.attributes.skinWeight);}g.index=s.index;g.setAttribute("aP",this.aP);g.setAttribute("aA",this.aA);g.setAttribute("aB",this.aB);g.setAttribute("aC",this.aC);const tr=o.material.transparent;const skin=!!s.attributes.skinIndex;
   const mt=new T.ShaderMaterial({uniforms:{...U,tex:{value:this.tex},nb:{value:this.nb}},transparent:true,depthWrite:!tr,side:o.material.side,vertexShader:`precision highp float;precision highp sampler2D;uniform sampler2D tex;uniform float nb;attribute vec4 color,aP,aA,aB,aC;${skin?"attribute vec4 bi,bw;":""}varying vec4 vC;varying vec3 vP;varying vec4 vF;varying float vD;
    vec4 tx(int i){return texelFetch(tex,ivec2(i%1536,i/1536),0);}mat4 bone(float f,float b){int i=int((floor(f+.5)*nb+b)*3.+.5);vec4 a=tx(i),c=tx(i+1),d=tx(i+2);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
    vec3 sk(float f){${skin?"vec4 p=vec4(position,1.);vec3 r=vec3(0.);for(int k=0;k<4;k++){if(bw[k]>0.)r+=bw[k]*(bone(f,bi[k])*p).xyz;}return r;":"return position;"}}
    void main(){vec3 p=mix(sk(aA.x),sk(aA.y),aA.z);if(aB.y>0.)p=mix(p,sk(aB.x),aB.y);p*=aA.w;float s=sin(aP.w),c=cos(aP.w);p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+aP.xyz;vC=vec4(pow(color.rgb,vec3(1./2.2)),color.a*aB.z);vF=aC;vP=p;vec4 mv=viewMatrix*vec4(p,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`precision highp float;varying vec4 vC;varying vec3 vP;varying vec4 vF;${FOGF}${LIT}void main(){if(vC.a<.02)discard;vec3 c=vC.rgb*lit(vP);c=mix(c,vF.rgb,vF.a);gl_FragColor=vec4(fin(c),vC.a);}`});
   const m=new T.Mesh(g,mt);m.frustumCulled=false;m.renderOrder=tr?3:1;sc.add(m);this.meshes.push(m);}}
 // o: x,y,z,yaw,scale,clip,t,loop,prev,prevW,flash[r,g,b,a],alpha
 draw(o){this.list.push(o);}
 flush(sc){const L=this.list;if(L.length>this.cap||(L.length&&this.parent!==sc)){this.parent=sc;this.grow(sc,L.length);}for(let i=0;i<L.length;i++){const o=L[i],k=i*4;const f=this.frame(o.clip,o.t,o.loop);this.aP.array[k]=vx(o.x);this.aP.array[k+1]=o.y;this.aP.array[k+2]=o.z;this.aP.array[k+3]=o.yaw||0;this.aA.array[k]=f[0];this.aA.array[k+1]=f[1];this.aA.array[k+2]=f[2];this.aA.array[k+3]=o.scale??1;this.aB.array[k]=o.pf||0;this.aB.array[k+1]=set.smooth?(o.pw||0):0;this.aB.array[k+2]=o.alpha??1;const c=o.fl;this.aC.array[k]=c?c[0]:0;this.aC.array[k+1]=c?c[1]:0;this.aC.array[k+2]=c?c[2]:0;this.aC.array[k+3]=c?c[3]:0;}
  for(const m of this.meshes){m.geometry.instanceCount=L.length;m.visible=L.length>0;}if(L.length)for(const a of [this.aP,this.aA,this.aB,this.aC]){a.clearUpdateRanges();a.addUpdateRange(0,L.length*4);a.needsUpdate=true;}this.list=[];}
 frame(name,t,loop){const c=this.clips[name]??this.clips.idle??Object.values(this.clips)[0];if(!c.n)return[c.s,c.s,0];t=loop?((t%c.d)+c.d)%c.d:clamp(t,0,c.d);if(!set.smooth&&c.ft){let q=0;for(const v of c.ft)if(v<=t+1e-4)q=v;t=q;const f=Math.round(t/c.d*c.n);return[c.s+f,c.s+f,0];}const f=t/c.d*c.n,a=Math.min(c.n,Math.floor(f));return[c.s+a,c.s+Math.min(c.n,a+1),f-a];}
 dur(n){return(this.clips[n]??{d:1}).d;}}
const L=new GLTFLoader();let MJ=null;export const rawMeta=()=>MJ??=json("models");
// The capes have a front and a back in the same place, so only the side that faces you may be drawn.
// The Infernal cape also holds one big black face that only carried texture directions: that one goes out.
const CAPED=new Set(["g6570","g21295","pk_maxed_pker_melee","pk_maxed_pker_magic"]);
function cape(o){o.material.side=T.FrontSide;let g=o.geometry;const P=g.attributes.position,C=g.attributes.color,I=g.index,n=I?I.count:P.count,at=i=>I?I.getX(i):i,a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),keep=[];for(let i=0;i<n;i+=3){const x=at(i),y=at(i+1),z=at(i+2);if(C.getX(x)+C.getY(x)+C.getZ(x)===0){a.fromBufferAttribute(P,x);b.fromBufferAttribute(P,y).sub(a);c.fromBufferAttribute(P,z).sub(a);if(b.cross(c).length()>.14)continue;}keep.push(x,y,z);}if(keep.length<n)g.setIndex(keep);}
export async function gltf(k){const m=rawMeta()[k];const b=await gunzip(m.d);const g=await L.parseAsync(b.buffer,"");if(CAPED.has(k))g.scene.traverse(o=>{if(o.isMesh)cape(o);});return g;}
export async function need(keys,tick){for(const k of keys){if(!models[k])models[k]=new Baked(await gltf(k),rawMeta()[k]);tick?.();}}
export const flushAll=sc=>{for(const k in models)models[k].flush(sc);};
// ---------- sound
let AC=null,SB=null,SI=null,gain=null;const cacheS={};export async function initSound(){if(AC)return;AC=new (window.AudioContext||window.webkitAudioContext)();gain=AC.createGain();gain.connect(AC.destination);SI=json("sounds-i");SB=new Int8Array((await blob("sounds-b")).buffer);}
const last={};export function sfx(k,v=1,rate=1){if(!AC||!SB||!SI[k]||!set.sfx||set.mute||!set.vol)return;const n=AC.currentTime;if(n-(last[k]??-1)<.045)return;last[k]=n;let b=cacheS[k];if(!b){const [o,l]=SI[k];b=cacheS[k]=AC.createBuffer(1,l,22050);const d=b.getChannelData(0);for(let i=0;i<l;i++)d[i]=SB[o+i]/128;}const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v*set.sfx/100*set.vol/100;s.connect(g).connect(gain);s.start();}
export function jingle(notes,vol=.12){if(!AC||!set.sfx||set.mute||!set.vol)return;let t=AC.currentTime+.02;for(const [f,d] of notes){for(const [m,ty,g0] of [[1,"triangle",1],[2,"sine",.35],[.5,"triangle",.4]]){const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(vol*g0*set.sfx/100*set.vol/100,t);g.gain.exponentialRampToValueAtTime(.0008,t+d*2.4);o.connect(g).connect(gain);o.start(t);o.stop(t+d*2.5);}t+=d;}}
// ---------- input: keyboard, mouse and controller share one list of codes
// what you play with right now: keys, pad or touch. x and y are the stick on the screen
export const dev={k:"keys",x:0,y:0,on:null},use=k=>{if(dev.k===k)return;dev.k=k;for(const q of ["pad","touch"])document.body.classList.toggle(q,q===k);dev.on?.();};
export const down=new Set(),hit=new Set();const PD=new Set();export const mouse={dx:0,dy:0,locked:false,drag:false,free:false};export let capture=null;export const setCapture=f=>capture=f;
const press=c=>{if(capture){const f=capture;capture=null;f(c);return true;}if(!down.has(c))hit.add(c);down.add(c);};
addEventListener("keydown",e=>{use("keys");if(e.repeat){if(document.body.dataset.mode==="play")e.preventDefault();return;}if(press(e.code)||(document.body.dataset.mode==="play"&&!e.metaKey&&!/^F\d/.test(e.code)))e.preventDefault();});addEventListener("keyup",e=>down.delete(e.code));addEventListener("blur",()=>down.clear());
addEventListener("mousedown",e=>{if(press("Mouse"+e.button))e.preventDefault();mouse.drag=true;});addEventListener("mouseup",e=>{down.delete("Mouse"+e.button);mouse.drag=false;});addEventListener("mousemove",e=>{if(mouse.locked||((mouse.drag||mouse.free)&&document.body.dataset.mode==="play")){mouse.dx+=clamp(e.movementX,-200,200);mouse.dy+=clamp(e.movementY,-200,200);}});addEventListener("contextmenu",e=>e.preventDefault());
document.addEventListener("pointerlockchange",()=>{mouse.locked=document.pointerLockElement===R.domElement;});
export const stick={x:0,y:0,cx:0,cy:0};export function pads(){stick.x=stick.y=stick.cx=stick.cy=0;for(const p of navigator.getGamepads?.()??[]){if(!p)continue;const d=v=>Math.abs(v)<.16?0:v;stick.x+=d(p.axes[0]??0);stick.y+=d(p.axes[1]??0);stick.cx+=d(p.axes[2]??0);stick.cy+=d(p.axes[3]??0);p.buttons.forEach((b,i)=>{const c="Pad"+i;if(b.pressed){if(!PD.has(c)){PD.add(c);use("pad");press(c);}}else if(PD.delete(c))down.delete(c);});}if(Math.hypot(stick.x,stick.y)>.4||Math.hypot(stick.cx,stick.cy)>.4)use("pad");stick.x+=dev.x;stick.y+=dev.y;}
export const held=a=>set.keys[a].some(c=>down.has(c)),pressed=a=>set.keys[a].some(c=>hit.has(c));
const NM={Mouse0:"LMB",Mouse1:"MMB",Mouse2:"RMB",Mouse3:"M4",Mouse4:"M5",Space:"Space",ShiftLeft:"Shift",ShiftRight:"RShift",ControlLeft:"Ctrl",AltLeft:"Alt",Escape:"Esc",Pad0:"A",Pad1:"B",Pad2:"X",Pad3:"Y",Pad4:"LB",Pad5:"RB",Pad6:"LT",Pad7:"RT",Pad8:"View",Pad9:"Start",Pad10:"L3",Pad11:"R3",Pad12:"D-Up",Pad13:"D-Down",Pad14:"D-Left",Pad15:"D-Right"};
const TN={use:"Use",special:"Special",dash:"Dash",jump:"Jump",map:"Map",tele:"Teleport",gear:"Gear",music:"Sound",melee:"Melee",missiles:"Missiles",magic:"Magic"};
// the name of the key, button or touch button that does the same as this key
export const kn=c=>{if(c&&dev.k!=="keys")for(const a in set.keys)if(set.keys[a].includes(c)){if(dev.k==="touch"&&TN[a])return TN[a];if(dev.k==="pad"&&set.keys[a][1])return kn0(set.keys[a][1]);}return kn0(c);};
export const kn0=c=>c?NM[c]??c.replace(/^Key|^Digit|^Arrow/,"").replace("Numpad","Num ").replace("Pad","Pad "):"none";
