import {open,part,player,merge} from "./lib.js";import fs from "fs";
const c=await open("./work/cache.zip");const cat=JSON.parse(fs.readFileSync("work/catalog.json")).filter(x=>x.kind==="item");
const g=m=>new Set(m.groups);const base=g(await player(c,[4716,4720,4722]));console.log("ref",[...base].sort((a,b)=>a-b).join());
const n=await player(c,[]);console.log("naked extra",[...g(n)].filter(x=>!base.has(x)));
const by={};for(const x of cat){try{const d=await c.getItem(x.id);const ps=[];for(const k of ['maleModel0','maleModel1','maleModel2'])if(d[k]>0)ps.push(await part(c,d[k]));if(!ps.length)continue;const m=merge(ps);const cnt={};m.groups.forEach(q=>{if(!base.has(q))cnt[q]=(cnt[q]??0)+1});if(Object.keys(cnt).length)console.log(x.cat,x.name,d.wearPos1,JSON.stringify(cnt),m.maya?"MAYA":"");}catch(e){console.log(x.name,String(e))}}
process.exit()
