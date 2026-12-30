// Skeletal GLB: one bone per vertex group, smooth keys baked at 30 fps. All gear uses the pose of the reference body.
import {open,npc,player,sequence,pose,tween,rgb} from "./lib.js";import fs from "fs";
export function glb(model,anims,file,ref=model){
  const SC=1/128,used=[...new Set(model.groups)].filter(g=>g>=0).sort((a,b)=>a-b);const refc=(pose(ref,{map:{types:[],frameMaps:[]},ops:new Map()}),ref.cent);pose(model,{map:{types:[],frameMaps:[]},ops:new Map()});
  const J=new Map(used.map((g,i)=>[g,i+1]));const piv=g=>{const q=refc[g]?.[3]?refc[g]:model.cent[g];return[q[0]/q[3],q[1]/q[3],q[2]/q[3]];};
  const [ws,hs]=model.scale,K=[ws*SC,-hs*SC,-ws*SC];// RS space -> metres, Y up
  const bufs=[],views=[],acc=[];let off=0;const push=(ta,comp,type,extra={},target)=>{const b=Buffer.from(ta.buffer);bufs.push(b);views.push({buffer:0,byteOffset:off,byteLength:b.length,...(target?{target}:{})});off+=b.length;const pad=(4-off%4)%4;if(pad){bufs.push(Buffer.alloc(pad));off+=pad;}const n={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[type];acc.push({bufferView:views.length-1,componentType:comp,count:ta.length/n,type,...extra});return acc.length-1;};
  const pos=[],nor=[],col=[],jn=[],wt=[];for(const f of model.faces){if(f.a>=250)continue;const p=f.v.map(i=>model.verts[i].map((v,j)=>v*K[j]));const u=p[1].map((v,j)=>v-p[0][j]),w=p[2].map((v,j)=>v-p[0][j]);let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n)||1;const c=(f.t>=0?[.42,.38,.33]:rgb(f.c)).map(v=>Math.pow(Math.min(1,v),2.2));
    f.v.forEach((i,k)=>{pos.push(...p[k]);nor.push(...n.map(v=>v/l));col.push(...c,1);jn.push(J.get(model.groups[i])??0,0,0,0);wt.push(1,0,0,0);});}
  const mm=[0,1,2].map(j=>{let a=1e9,b=-1e9;for(let i=j;i<pos.length;i+=3){a=Math.min(a,pos[i]);b=Math.max(b,pos[i]);}return[a,b];});
  const attributes={POSITION:push(new Float32Array(pos),5126,"VEC3",{min:mm.map(x=>Math.fround(x[0])),max:mm.map(x=>Math.fround(x[1]))},34962),NORMAL:push(new Float32Array(nor),5126,"VEC3",{},34962),COLOR_0:push(new Float32Array(col),5126,"VEC4",{},34962),JOINTS_0:push(new Uint8Array(jn),5121,"VEC4",{},34962),WEIGHTS_0:push(new Float32Array(wt),5126,"VEC4",{},34962)};
  const P=used.map(g=>piv(g).map((v,j)=>v*K[j]));const nodes=[{name:"root",children:used.map((_,i)=>i+1)},...used.map((g,i)=>({name:"group_"+g,translation:P[i]})),{name:"mesh",mesh:0,skin:0}];
  const ib=new Float32Array(16*(used.length+1));for(let i=0;i<=used.length;i++){[0,5,10,15].forEach(k=>ib[i*16+k]=1);if(i)for(let j=0;j<3;j++)ib[i*16+12+j]=-P[i-1][j];}
  const ibm=push(ib,5126,"MAT4");const animations=[];
  for(const [name,s,loop] of anims){const D=s.lengths.reduce((a,b)=>a+b,0),step=50/30,ts=[];for(let t=0;t<D-1e-6;t+=step)ts.push(t);ts.push(D);
    const tr=used.map(()=>[]),ro=used.map(()=>[]),sc=used.map(()=>[]);
    for(const t0 of ts){let t=t0,i=0;while(i<s.frames.length-1&&t>=s.lengths[i]){t-=s.lengths[i];i++;}const nx=s.frames[i+1]??(loop?s.frames[0]:s.frames[i]);const M=pose(ref,tween(s.frames[i],nx,Math.min(1,t/s.lengths[i])));
      used.forEach((g,b)=>{const m=M[g]??[1,0,0,0,0,1,0,0,0,0,1,0],q=piv(g);const cS=[0,1,2].map(j=>Math.hypot(m[j],m[4+j],m[8+j])||1e-6);const R=[0,1,2].map(r=>[0,1,2].map(j=>m[r*4+j]/cS[j]*Math.sign(K[r])*Math.sign(K[j])));
        for(let r=0;r<3;r++)tr[b].push((m[r*4]*q[0]+m[r*4+1]*q[1]+m[r*4+2]*q[2]+m[r*4+3])*K[r]);sc[b].push(...cS);
        const T=R[0][0]+R[1][1]+R[2][2];let Q;if(T>0){const S=Math.sqrt(T+1)*2;Q=[(R[2][1]-R[1][2])/S,(R[0][2]-R[2][0])/S,(R[1][0]-R[0][1])/S,S/4];}else if(R[0][0]>R[1][1]&&R[0][0]>R[2][2]){const S=Math.sqrt(1+R[0][0]-R[1][1]-R[2][2])*2;Q=[S/4,(R[0][1]+R[1][0])/S,(R[0][2]+R[2][0])/S,(R[2][1]-R[1][2])/S];}else if(R[1][1]>R[2][2]){const S=Math.sqrt(1+R[1][1]-R[0][0]-R[2][2])*2;Q=[(R[0][1]+R[1][0])/S,S/4,(R[1][2]+R[2][1])/S,(R[0][2]-R[2][0])/S];}else{const S=Math.sqrt(1+R[2][2]-R[0][0]-R[1][1])*2;Q=[(R[0][2]+R[2][0])/S,(R[1][2]+R[2][1])/S,S/4,(R[1][0]-R[0][1])/S];}
        const L=Math.hypot(...Q);Q=Q.map(v=>v/L);const pr=ro[b].slice(-4);if(pr.length&&pr.reduce((a,v,k)=>a+v*Q[k],0)<0)Q=Q.map(v=>-v);ro[b].push(...Q);});}
    const inp=push(new Float32Array(ts.map(t=>t/50)),5126,"SCALAR",{min:[0],max:[Math.fround(D/50)]});const samplers=[],channels=[];
    used.forEach((g,b)=>{for(const [path,d,ty] of [["translation",tr[b],"VEC3"],["rotation",ro[b],"VEC4"],["scale",sc[b],"VEC3"]]){samplers.push({input:inp,output:push(new Float32Array(d),5126,ty),interpolation:"LINEAR"});channels.push({sampler:samplers.length-1,target:{node:b+1,path}});}});
    animations.push({name,samplers,channels});}
  const js={asset:{version:"2.0"},scene:0,scenes:[{nodes:[0,nodes.length-1]}],nodes,meshes:[{primitives:[{attributes,material:0}]}],materials:[{name:"osrs",pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:1},doubleSided:true}],skins:[{joints:[0,...used.map((_,i)=>i+1)],skeleton:0,inverseBindMatrices:ibm}],animations,buffers:[{byteLength:off}],bufferViews:views,accessors:acc};
  let j=Buffer.from(JSON.stringify(js));j=Buffer.concat([j,Buffer.alloc((4-j.length%4)%4,32)]);const b=Buffer.concat(bufs);const h=Buffer.alloc(20);h.writeUInt32LE(0x46546c67,0);h.writeUInt32LE(2,4);h.writeUInt32LE(28+j.length+b.length,8);h.writeUInt32LE(j.length,12);h.writeUInt32LE(0x4e4f534a,16);const h2=Buffer.alloc(8);h2.writeUInt32LE(b.length,0);h2.writeUInt32LE(0x004e4942,4);fs.writeFileSync(file,Buffer.concat([h,j,h2,b]));console.log(file,used.length+1,"bones",anims.map(a=>a[0]).join());}
const c=await open("./work/cache.zip");const sq=async l=>{const r=[];for(const [n,i,lo] of l)r.push([n,await sequence(c,i),lo]);return r;};
const dA=await sq([["idle",2065,true],["walk",2064,true],["attack",2067,false]]);const dh=await player(c,[4716,4718,4720,4722]);
glb(dh,dA,"out/speler-dharok.glb");glb(await player(c,[4716,4718,11832,4722]),dA,"out/speler-bandos.glb",dh);
glb(await npc(c,2215),await sq([["idle",7017,true],["walk",7016,true]]),"out/graardor.glb");glb(await npc(c,415),await sq([["idle",1536,true],["walk",1534,true]]),"out/abyssal-demon.glb");glb(await npc(c,753),await sq([["idle",479,true]]),"out/soep-pot.glb");
process.exit(0);
