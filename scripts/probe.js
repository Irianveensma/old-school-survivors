import {RSCache,IndexType,ConfigType} from "osrscachereader";
const c=new RSCache(process.argv[2]); await c.onload; console.log("loaded");
for(const id of [1673,2215,415,753,8058]){const n=await c.getNPC(id);console.log(id,JSON.stringify(n,(k,v)=>typeof v==='bigint'?String(v):v).slice(0,900));}
for(const id of [4716,4718,4720,4722,11832]){const n=await c.getItem(id);const o={};for(const k of ['name','maleModel0','maleModel1','maleModel2','maleOffset','colorFind','colorReplace','wearPos1','wearPos2','wearPos3'])o[k]=n[k];console.log(id,JSON.stringify(o));}
const kits=await c.getAllDefs(IndexType.CONFIGS,ConfigType.IDENTKIT);console.log(kits.length,JSON.stringify(kits.slice(0,3)));
const m=await c.getDef(IndexType.MODELS,(await c.getNPC(1673)).models[0]);console.log(m.vertexCount,m.faceCount,m.vertexGroups?.length,!!m.animayaGroups);
process.exit(0)
