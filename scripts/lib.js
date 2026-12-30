import {RSCache,IndexType,ConfigType,ModelDefinition} from "osrscachereader";
import {createCanvas} from "canvas";
export async function open(p){const c=new RSCache(p);await c.onload;return c;}
const tex={};
export async function part(c,id,find=[],rep=[]){
  const m=await c.getDef(IndexType.MODELS,id,0,{cacheResults:false}); if(!m) throw new Error("model "+id);
  const map=new Map((find||[]).map((f,i)=>[f&65535,rep[i]&65535]));
  const groups=new Int32Array(m.vertexCount).fill(-1); (m.vertexGroups||[]).forEach((g,i)=>g.forEach(v=>groups[v]=i));
  const faces=[];for(let i=0;i<m.faceVertexIndices1.length;i++){const a=m.faceAlphas?.[i]??0;if((m.faceRenderTypes?.[i]&2)===2&&(m.faceTextures?.[i]??-1)<0&&(m.faceColors[i]&65535)===127)continue;const c0=m.faceColors[i]&65535;
    faces.push({v:[m.faceVertexIndices1[i],m.faceVertexIndices2[i],m.faceVertexIndices3[i]],c:map.get(c0)??c0,a:a&255,t:m.faceTextures?.[i]??-1,p:id});}
  const helper=[[6,6,-2],[-6,6,-2],[0,6,6]].map(String);for(let i=faces.length;i--;)if(faces[i].v.every((v,k)=>[m.vertexPositionsX[v],m.vertexPositionsY[v],m.vertexPositionsZ[v]].join()===helper[k]))faces.splice(i,1);
  for(const f of faces)if(f.t>=0){tex[f.t]??=(await c.getDef(IndexType.TEXTURES,0,f.t).catch(()=>null))?.field1777??-1;f.tc=f.t;if(tex[f.t]>=0){f.c=tex[f.t];f.t=-1;}}
  const verts=[];for(let i=0;i<m.vertexCount;i++)verts.push([m.vertexPositionsX[i],m.vertexPositionsY[i],m.vertexPositionsZ[i]]);
  const mg=m.animayaGroups;const wts=mg?verts.map((_,i)=>{const g=mg[i]||[],w=m.animayaScales[i]||[];return g.map((x,k)=>[x,w[k]/255]).filter(x=>x[1]>0);}):null;
  return {verts,groups:[...groups],faces,maya:!!mg,wts:wts??verts.map(()=>[])};
}
export function merge(ps){const r={verts:[],groups:[],faces:[],wts:[],maya:false};for(const p of ps){const o=r.verts.length;r.wts.push(...p.wts);r.verts.push(...p.verts);r.groups.push(...p.groups);r.faces.push(...p.faces.map(f=>({...f,v:f.v.map(x=>x+o)})));r.maya||=p.maya;}return r;}
// Christmas event extras in this cache (santa hats and party hats)
const EVENT=new Set([189,41444,41449,41450,41454,41455,41456,41457,41458,41464,41466,41468,41469,46916,50069,63135]);
export async function npc(c,id){const n=await c.getNPC(id);const ps=[];for(const m of n.models)if(!EVENT.has(m))ps.push(await part(c,m,n.recolorToFind,n.recolorToReplace));const r=merge(ps);r.def=n;r.scale=[(n.widthScale>0?n.widthScale:128)/128,(n.heightScale>0?n.heightScale:128)/128];return r;}
const KITS={8:0,11:10,4:18,6:26,9:33,7:36,10:42}; // equipment slot -> default male body part
export async function player(c,items,{kits=KITS,skipHidden=true}={}){
  const hidden=new Set(),ps=[];
  for(const id of items){const d=await c.getItem(id);for(const k of ['wearPos1','wearPos2','wearPos3'])if(d[k]>=0)hidden.add(d[k]);
    for(const k of ['maleModel0','maleModel1','maleModel2'])if(d[k]>0){const p=await part(c,d[k],d.recolorToFind,d.recolorToReplace);if(k==='maleModel0'&&d.maleOffset)p.verts.forEach(v=>v[1]+=d.maleOffset);ps.push(p);}}
  for(const [slot,kid] of Object.entries(kits)){if(hidden.has(+slot))continue;const k=await c.getDef(IndexType.CONFIGS,ConfigType.IDENTKIT,kid);for(const m of k.models)ps.push(await part(c,m,k.recolorToFind,k.recolorToReplace));}
  const r=merge(ps);r.scale=[1,1];return r;
}
// ---- animation: every vertex group gets one affine matrix (3x4) per pose
export async function sequence(c,id){const s=await c.getDef(IndexType.CONFIGS,ConfigType.SEQUENCE,id);if(s.animMayaID>0)return{maya:true,def:s};
  const fr=[];for(const f of s.frameIDs){const d=await c.getDef(IndexType.FRAMES,f>>>16,f&65535);const ops=new Map();d.indexFrameIds.forEach((t,j)=>ops.set(t,[d.translator_x[j],d.translator_y[j],d.translator_z[j]]));fr.push({map:d.framemap,ops});}
  return{id,frames:fr,lengths:s.frameLengths,def:s};}
const def=t=>t===3?[128,128,128]:[0,0,0];
// tween raw transform values, not vertices; rotations take the short way round (256 = full turn)
export function tween(a,b,t){if(t===0||a.map.id!==b.map.id)return a;const ops=new Map();const ks=[...new Set([...a.ops.keys(),...b.ops.keys()])].sort((x,y)=>x-y);
  for(const k of ks){const ty=a.map.types[k],p=a.ops.get(k)??def(ty),q=b.ops.get(k)??def(ty);ops.set(k,p.map((v,i)=>{let d=q[i]-v;if(ty===2){d=((d%256)+384)%256-128;}return v+d*t;}));}
  return{map:a.map,ops};}
const mul=(A,m)=>{ // A(3x4) * m(3x4)
  const r=new Array(12);for(let i=0;i<3;i++)for(let j=0;j<4;j++){r[i*4+j]=A[i*4]*m[j]+A[i*4+1]*m[4+j]+A[i*4+2]*m[8+j]+(j===3?A[i*4+3]:0);}return r;};
export const app=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2]+m[3],m[4]*v[0]+m[5]*v[1]+m[6]*v[2]+m[7],m[8]*v[0]+m[9]*v[1]+m[10]*v[2]+m[11]];
const T=(x,y,z)=>[1,0,0,x,0,1,0,y,0,0,1,z],I=T(0,0,0);
export function pose(model,frame){
  if(!model.cent){const n=Math.max(...model.groups)+1;model.cent=Array.from({length:n},()=>[0,0,0,0]);model.groups.forEach((g,i)=>{if(g>=0){const q=model.cent[g],v=model.verts[i];q[0]+=v[0];q[1]+=v[1];q[2]+=v[2];q[3]++;}});}
  const M=model.cent.map(()=>I);let o=[0,0,0];
  for(const [k,[dx,dy,dz]] of frame.ops){const ty=frame.map.types[k],gs=frame.map.frameMaps[k];
    if(ty===0){let s=[0,0,0],n=0;for(const g of gs){const q=model.cent[g];if(!q||!q[3])continue;const p=app(M[g],[q[0]/q[3],q[1]/q[3],q[2]/q[3]]);for(let i=0;i<3;i++)s[i]+=p[i]*q[3];n+=q[3];}o=n?[dx+s[0]/n,dy+s[1]/n,dz+s[2]/n]:[dx,dy,dz];continue;}
    let X=null;
    if(ty===1)X=T(dx,dy,dz);
    else if(ty===2){const r=a=>a*Math.PI/128,[sx,cx,sy,cy,sz,cz]=[Math.sin(r(dx)),Math.cos(r(dx)),Math.sin(r(dy)),Math.cos(r(dy)),Math.sin(r(dz)),Math.cos(r(dz))];
      const Rz=[cz,sz,0,0,-sz,cz,0,0,0,0,1,0],Rx=[1,0,0,0,0,cx,-sx,0,0,sx,cx,0],Ry=[cy,0,sy,0,0,1,0,0,-sy,0,cy,0];X=mul(T(...o),mul(mul(Ry,mul(Rx,Rz)),T(-o[0],-o[1],-o[2])));}
    else if(ty===3)X=mul(T(...o),mul([dx/128,0,0,0,0,dy/128,0,0,0,0,dz/128,0],T(-o[0],-o[1],-o[2])));
    if(X)for(const g of gs)if(M[g])M[g]=mul(X,M[g]);
  }
  return M;}
export const deform=(model,M)=>model.verts.map((v,i)=>{const g=model.groups[i];return g>=0?app(M[g],v):v;});
// ---- colour + software renderer (preview only)
export function rgb(hsl){const h=(hsl>>10&63)/64+.0078125,s=(hsl>>7&7)/8+.0625,l=(hsl&127)/128;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h*6)%2-1)),m=l-c/2;const t=[[c,x,0],[x,c,0],[0,c,x],[0,x,c],[x,0,c],[c,0,x]][Math.floor(h*6)%6];return t.map(v=>Math.pow(Math.max(0,v+m),.8));}
export function render(model,verts,{w=360,h=360,yaw=.5,pitch=.18,fit=null,bg=[62,53,41]}={}){
  const S=2,W=w*S,H=h*S,img=new Float32Array(W*H*3),z=new Float32Array(W*H).fill(-1e9);for(let i=0;i<W*H;i++){img[i*3]=bg[0];img[i*3+1]=bg[1];img[i*3+2]=bg[2];}
  const [ws,hs]=model.scale,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const P=verts.map(([x,y,zz])=>{x*=ws;y*=-hs;zz*=-ws;const X=x*cy+zz*sy,Z=-x*sy+zz*cy;return[X,y*cp-Z*sp,y*sp+Z*cp];});
  const used=[...new Set(model.faces.filter(f=>f.a<250).flatMap(f=>f.v))].map(i=>P[i]);
  fit??={x0:Math.min(...used.map(p=>p[0])),x1:Math.max(...used.map(p=>p[0])),y0:Math.min(...used.map(p=>p[1])),y1:Math.max(...used.map(p=>p[1]))};
  const k=Math.min(W*.86/(fit.x1-fit.x0),H*.86/(fit.y1-fit.y0)),ox=W/2-k*(fit.x0+fit.x1)/2,oy=H/2+k*(fit.y0+fit.y1)/2,L=[-.45,.7,.56];
  const fs=[...model.faces].sort((a,b)=>(a.a>0)-(b.a>0));
  for(const f of fs){if(f.a>=250)continue;const [A,B,C]=f.v.map(i=>P[i]);const n=[(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2]),(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])];const nl=Math.hypot(...n)||1;let d=(n[0]*L[0]+n[1]*L[1]+n[2]*L[2])/nl;if(n[2]<0)d=-d;
    const col=(f.t>=0?[.42,.38,.33]:rgb(f.c)).map(v=>Math.min(255,255*v*(.72+.5*d)*1.15));const al=1-f.a/255;
    const [a,b,c]=[A,B,C].map(p=>[ox+k*p[0],oy-k*p[1],p[2]]);const den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(den)<1e-9)continue;
    for(let y=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1])));y<=Math.min(H-1,Math.max(a[1],b[1],c[1]));y++)for(let x=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0])));x<=Math.min(W-1,Math.max(a[0],b[0],c[0]));x++){
      const u=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/den,v=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/den,q=1-u-v;if(u<0||v<0||q<0)continue;const zz=u*a[2]+v*b[2]+q*c[2],i=y*W+x;if(zz<=z[i])continue;if(al>.95)z[i]=zz;for(let j=0;j<3;j++)img[i*3+j]=img[i*3+j]*(1-al)+col[j]*al;}}
  const cv=createCanvas(w,h),g=cv.getContext("2d"),D=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let j=0;j<4;j++){let s=0;if(j<3)for(let e=0;e<S;e++)for(let q=0;q<S;q++)s+=img[((y*S+e)*W+x*S+q)*3+j];D.data[(y*w+x)*4+j]=j<3?s/(S*S):255;}g.putImageData(D,0,0);cv.fit=fit;return cv;}
