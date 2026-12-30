import {open} from "./lib.js";import {IndexType,ConfigType} from "osrscachereader";import fs from "fs";
const c=await open("./work/cache.zip");
const names={};for(const m of fs.readFileSync("ref/AnimationID.java","utf8").matchAll(/int (\w+) = (\d+);/g))names[m[2]]=m[1];
const seq=(await c.getAllDefs(IndexType.CONFIGS,ConfigType.SEQUENCE)).filter(Boolean);console.log("seqs",seq.length);
const arch={};const out={};let bad=0;
for(const s of seq){if(s.animMayaID>0){out[s.id]={sk:"maya"+(s.animMayaID>>>16),n:names[s.id],maya:1};continue;}if(!s.frameIDs?.length)continue;const a=s.frameIDs[0]>>>16;if(!(a in arch)){try{const d=await c.getDef(IndexType.FRAMES,a,s.frameIDs[0]&65535);arch[a]=d.framemap.id;}catch(e){arch[a]=null;bad++;}}out[s.id]={sk:arch[a],n:names[s.id],len:s.frameLengths.reduce((x,y)=>x+y,0)/50,k:s.frameIDs.length};}
fs.writeFileSync("work/seqs.json",JSON.stringify(out));console.log("bad",bad);
const npcs=(await c.getAllDefs(IndexType.CONFIGS,ConfigType.NPC)).filter(Boolean).map(n=>({id:n.id,name:n.name,models:n.models,st:n.standingAnimation,wk:n.walkingAnimation,lvl:n.combatLevel,size:n.size}));fs.writeFileSync("work/npcs.json",JSON.stringify(npcs));
const items=(await c.getAllDefs(IndexType.CONFIGS,ConfigType.ITEM)).filter(Boolean).map(n=>({id:n.id,name:n.name,m0:n.maleModel0,inv:n.inventoryModel,note:n.notedTemplate}));fs.writeFileSync("work/items.json",JSON.stringify(items));
console.log(npcs.length,items.length);
try{const o=(await c.getAllDefs(IndexType.CONFIGS,ConfigType.OBJECT)).filter(Boolean);fs.writeFileSync("work/objs.json",JSON.stringify(o.map(n=>({id:n.id,name:n.name,models:n.objectModels??n.models,types:n.objectTypes,an:n.animationID}))));console.log("objs",o.length,Object.keys(o[50]).join());}catch(e){console.log("OBJ",e);}
process.exit(0)
