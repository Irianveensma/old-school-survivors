import {open,npc,player,sequence,pose,deform,render,tween,rgb,app} from "./lib.js";import {createCanvas} from "canvas";import fs from "fs";
const c=await open("./work/cache.zip");const FPS=50;
const at=(s,t,smooth,loop=true)=>{let i=0;const n=s.frames.length;while(i<n-1&&t>=s.lengths[i]){t-=s.lengths[i];i++;}const nx=i+1<n?s.frames[i+1]:(loop?s.frames[0]:s.frames[i]);return smooth?tween(s.frames[i],nx,Math.min(1,t/s.lengths[i])):s.frames[i];};
const dur=s=>s.lengths.reduce((a,b)=>a+b,0);
// 1. skeleton check: split each group matrix into move/rotate/scale and measure the error
function trs(M){const col=j=>[M[j],M[4+j],M[8+j]];let q=[0,1,2].map(col);const s=q.map(v=>Math.hypot(...v));q=q.map((v,i)=>v.map(x=>x/(s[i]||1)));const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];const shear=Math.max(Math.abs(dot(q[0],q[1])),Math.abs(dot(q[0],q[2])),Math.abs(dot(q[1],q[2])));
  // Gram-Schmidt
  const y=q[1].map((v,i)=>v-dot(q[0],q[1])*q[0][i]);const ny=Math.hypot(...y)||1;const Y=y.map(v=>v/ny);const X=q[0],Z=[X[1]*Y[2]-X[2]*Y[1],X[2]*Y[0]-X[0]*Y[2],X[0]*Y[1]-X[1]*Y[0]];
  return{t:[M[3],M[7],M[11]],s,R:[X[0],Y[0],Z[0],X[1],Y[1],Z[1],X[2],Y[2],Z[2]],shear};}
const err=(m,M)=>{let e=0,sh=0;const D=M.map(trs);m.verts.forEach((v,i)=>{const g=m.groups[i];if(g<0)return;const d=D[g],a=app(M[g],v),w=v.map((x,j)=>x*d.s[j]);const b=[0,1,2].map(r=>d.R[r*3]*w[0]+d.R[r*3+1]*w[1]+d.R[r*3+2]*w[2]+d.t[r]);e=Math.max(e,Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]));sh=Math.max(sh,d.shear);});return[e,sh];};
const dh=await player(c,[4716,4718,4720,4722]),bd=await player(c,[4716,4718,11832,4722]);
const N={idle:2065,walk:2064,attack:2067};const S={};
for(const [k,i] of Object.entries(N)){S[k]=await sequence(c,i);let e=0,sh=0;for(const f of S[k].frames){const r=err(dh,pose(dh,f));e=Math.max(e,r[0]);sh=Math.max(sh,r[1]);}
  // gear check: do shared groups move the same when the chestplate changes?
  let g=0;for(const f of S[k].frames){const A=pose(dh,f),B=pose(bd,f);for(let q=0;q<Math.min(A.length,B.length);q++)if(dh.cent[q]?.[3]&&bd.cent[q]?.[3]){const p=dh.cent[q].slice(0,3).map(v=>v/dh.cent[q][3]);const a=app(A[q],p),b=app(B[q],p);g=Math.max(g,Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]));}}
  console.log("Dharok",k,"frames",S[k].frames.length,"ticks",dur(S[k]),"loop maps",new Set(S[k].frames.map(f=>f.map.id)).size,"skel err",e.toFixed(2),"shear",sh.toFixed(3),"gear drift",g.toFixed(2));}
const h=dh.verts.map(v=>v[1]);console.log("height",Math.max(...h)-Math.min(...h));
const G=await npc(c,2215),A=await npc(c,415);const GS=await sequence(c,7016),AS=await sequence(c,1534);
for(const [n,m,s] of [["Graardor walk",G,GS],["Abyssal walk",A,AS]]){let e=0;for(const f of s.frames)e=Math.max(e,err(m,pose(m,f))[0]);console.log(n,"err",e.toFixed(2),"dur",dur(s));}
// 2. comparison video
const rows=[["Dharok-set, lopen",dh,S.walk],["Dharok-set, aanval",dh,S.attack],["General Graardor",G,GS],["Abyssal demon",A,AS]];
const w=300,H=320;fs.rmSync("work/f",{recursive:true,force:true});fs.mkdirSync("work/f",{recursive:true});
const fits=rows.map(([,m,s])=>{let F=null;for(const f of s.frames){const r=render(m,deform(m,pose(m,f)),{w:20,h:20,yaw:.7}).fit;F=F?{x0:Math.min(F.x0,r.x0),x1:Math.max(F.x1,r.x1),y0:Math.min(F.y0,r.y0),y1:Math.max(F.y1,r.y1)}:r;}return F;});
for(let i=0;i<150;i++){const t=i*2;const cv=createCanvas(w*4,H*2+80),g=cv.getContext("2d");g.fillStyle="#3e3529";g.fillRect(0,0,9999,9999);g.font="bold 18px sans-serif";g.textAlign="center";
  rows.forEach(([n,m,s],x)=>{for(const sm of [0,1]){const f=at(s,t%dur(s),!!sm);g.drawImage(render(m,deform(m,pose(m,f)),{w,h:H,yaw:.7,fit:fits[x]}),x*w,40+sm*(H+20));}g.fillStyle="#ff981f";g.fillText(n,x*w+w/2,26);});
  g.textAlign="left";g.fillStyle="#ffff00";g.fillText("Origineel",10,58);g.fillText("Smooth",10,58+H+20);fs.writeFileSync(`work/f/${String(i).padStart(4,"0")}.png`,cv.toBuffer());}
process.exit(0);
