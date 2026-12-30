// compares the shared-skeleton result with the exact OSRS result for real outfits
import {open,part,player,merge,sequence,pose,app} from "./lib.js";import fs from "fs";
const c=await open("./work/cache.zip");const cat=JSON.parse(fs.readFileSync("work/catalog.json")).filter(x=>x.kind==="item");const seqs=JSON.parse(fs.readFileSync("work/seqs.json"));
const items={};for(const x of cat){const d=await c.getItem(x.id);items[x.id]={n:x.name,cat:x.cat,s:[d.wearPos1,d.wearPos2,d.wearPos3].filter(v=>v>=0)};}
const cent=m=>{const r={};m.groups.forEach((g,i)=>{if(g<0)return;const q=r[g]??=[0,0,0,0],v=m.verts[i];for(let j=0;j<3;j++)q[j]+=v[j];q[3]++;});return r;};
const wear=x=>x.s[0]===3?0:1;
// pieces
const P={};for(const id in items)P[id]=await player(c,[+id],{kits:{}});
const naked=await player(c,[]),dh=await player(c,[4716,4720,4722]);
const toModel=C=>{const n=Math.max(...Object.keys(C).map(Number))+1;return{groups:[0],cent:Array.from({length:n},(_,g)=>C[g]??[0,0,0,0])};};
const avg=(ms)=>{const t={};for(const m of ms){const q=cent(m);for(const g in q)(t[g]??=[]).push(q[g]);}const r={};for(const g in t){const l=t[g],n=l.reduce((a,b)=>a+b[3],0)/l.length;const p=[0,1,2].map(j=>l.reduce((a,b)=>a+b[j]/b[3],0)/l.length);r[g]=[...p.map(v=>v*n),n];}return r;};
const gear=Object.keys(P).filter(i=>items[i].s[0]!==3);
const byslot={};for(const i of gear)(byslot[items[i].s[0]]??=[]).push(P[i]);
const D=cent(dh);const U={};for(const s in byslot){const a=avg(byslot[s]);for(const g in a)if(!D[g]&&!U[g])U[g]=a[g];}
const W={sword:4587,whip:4151,none:0,bow:861,staff:1387};

const nk=await player(c,[]);const N=cent(nk);
const slotRef=(use)=>{const t={};const ad=q=>{for(const g in q){const r=t[g]??=[0,0,0,0];for(let j=0;j<4;j++)r[j]+=q[g][j];}};for(const s of use)ad(avg(byslot[s]));const KIT={8:0,9:33,10:42};ad(kit);return t;};
const kit=cent(await player(c,[],{kits:{8:0,11:10,9:33,10:42}}));
const A1=slotRef([0,4,7]);const fill=A=>{const r={...A};for(const g in U)r[g]??=U[g].map(v=>v/U[g][3]*.001);return r;};
const legs=(ids)=>{const t={};const ad=q=>{for(const g in q){const r=t[g]??=[0,0,0,0];for(let j=0;j<4;j++)r[j]+=q[g][j];}};ad(avg(ids.map(i=>P[i])));return t;};
const mix=k=>{const r={};for(const g of new Set([...Object.keys(D),...Object.keys(A1)])){const a=D[g]??[0,0,0,0],b=A1[g]??[0,0,0,0];r[g]=a.map((v,j)=>v*(1-k)+b[j]*k);}return r;};
const mk=B=>w=>toModel({...fill(B),...(w?cent(P[w]):{})});
const refs={dharok:mk(D),half:mk(mix(.5)),avg:mk(A1)};
const outfits=[[27226,27229,27232,22109,6746],[4745,4749,4751,4747],[4753,4757,4759,4755],[4724,4728,4730,4726],[4732,4736,4738,4734],[4708,4712,4714,4710],[10828,11832,11834,11836,4151,12954,6570],[26382,26384,26386,11802,21295],[21018,21021,21024,27275],[11665,8839,8840,4587,11283],[4089,4091,4093,1387],[22326,22327,22328,12817,1333],[11826,11828,11830,11785,22109]];
const SUM={};const anims={human_ready:808,human_walk_f:819,human_running:824,sword_slash:390,castwave:1167,whip:1658,bow:426,death:836};
const by=Object.fromEntries(Object.entries(seqs).map(([k,v])=>[v.n?.toLowerCase(),+k]));
for(const [an,id] of Object.entries(anims)){const s=await sequence(c,id);const w=an==="whip"?4151:an==="bow"?861:an==="castwave"?1387:an==="sword_slash"?4587:0;
 for(const o of outfits){const m=await player(c,o);const res={};for(const [k,f] of Object.entries(refs)){const ref=f(w);const bad={};let tot=0,n=0;for(const fr of s.frames){const A=pose(m,fr),B=pose(ref,fr);m.verts.forEach((v,i)=>{const g=m.groups[i];if(g<0)return;const a=app(A[g],v),b=B[g]?app(B[g],v):v;const e=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);tot+=e;n++;if(e>(bad[g]??0))bad[g]=e;});}const mx=Math.max(...Object.values(bad));(SUM[k]??=[]).push([tot/n,mx,o[0]+an]);res[k]=(tot/n).toFixed(2)+" max "+Object.entries(bad).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([g,e])=>g+":"+e.toFixed(0)).join(" ");}
  if(0)console.log(an.padEnd(12),items[o[0]].n.slice(0,16).padEnd(17),Object.entries(res).map(([k,v])=>k+" "+v).join(" | "));}}
for(const k in SUM){const l=SUM[k];console.log(k,'mean',(l.reduce((a,b)=>a+b[0],0)/l.length).toFixed(2),'mean max',(l.reduce((a,b)=>a+b[1],0)/l.length).toFixed(1),'worst',l.sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[2]+':'+x[1].toFixed(0)).join(' '));}
// lowest / unassigned faces
for(const [n,m] of []){const no=m.faces.filter(f=>f.v.some(i=>m.groups[i]<0));console.log(n,"no-group faces",no.length,no.slice(0,4).map(f=>JSON.stringify([f.p,f.a,f.c,f.v.map(i=>m.verts[i])])));const g=await c.getDef;const low=m.faces.filter(f=>f.v.every(i=>m.verts[i][1]>-4)&&Math.abs(m.verts[f.v[0]][2])>0);console.log("low",low.slice(0,6).map(f=>JSON.stringify([f.p,f.a,f.c,f.v.map(i=>m.groups[i]),f.v.map(i=>m.verts[i])])));}
process.exit()
