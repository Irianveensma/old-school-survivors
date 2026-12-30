globalThis.RAWMAP=1;import fs from "fs";import zlib from "zlib";import {createCanvas} from "canvas";import {IndexType} from "osrscachereader";import {open} from "./lib.js";import {draw} from "./sprite.mjs";import {sfx} from "./synth.mjs";
const c=await open("./work/cache.zip");const A="game/assets/";
// fonts -> glyph json for the ttf builder
const fonts={};for(const [n,id] of [["p12",495],["b12",496],["q8",645]]){const s=(await c.getAllFiles(8,id))[0].def.sprites;const m=new Uint8Array((await c.getAllFiles(13,id))[0].content);fonts[n]={adv:[...m.subarray(0,256)],asc:m[256],g:s.map(q=>({x:q.offsetX,y:q.offsetY,w:q.width,h:q.height,p:q.pixelIdx.map(v=>(v&255)?1:0).join("")}))};}
fs.writeFileSync("work/fonts.json",JSON.stringify(fonts));
// icons
const IC={melee:129,missiles:128,magic:127,redemption:0,attack:197,strength:198,defence:199,ranged:200,prayer:201,magicsk:202,hitpoints:203,agility:204,mining:209,smithing:210,slayer:216,thieving:206,ice:328,blood:336,firewave:52,vengeance:564,sarastrike:61,hit0:1358,hit1:1359,hit2:1360,hit3:1361,compass:169,run:1070,settings:1057,skull:561,home:356,crown:1068,spec:558,heart:1067,special:564};
const out={};for(const [k,id] of Object.entries(IC)){if(!id)continue;const s=(await c.getAllFiles(8,id))[0].def.sprites[0];out[k]=draw(s,false).toDataURL();}
const hp=(await c.getAllFiles(8,440))[0].def.sprites;["ohMelee","ohMissiles","ohMagic"].forEach((k,i)=>out[k]=draw(hp[i],false).toDataURL());
fs.writeFileSync(A+"icons.json",JSON.stringify(out));
// sounds
const SN={prayMagic:2675,prayMelee:2676,prayMissiles:2677,prayOff:2663,prayEmpty:2672,bones:2738,pickup:2582,hit:510,block:511,smack:2498,tele:200,iceHit:168,iceCast:171,blood:102,cannon:1667,venge:2908,fireCast:162,fireHit:163,door:62,chest:52,coins:3924,click:2266,gobAtt:469,gobHit:472,gobDie:471,chickDie:357,cowDie:372,ratDie:704,bAtt:3843,bStep:3834,bDie:3859,bSlam:3889,axe:1320,axe2:1321,swing:2503};
const sn={},bufs=[];let off=0;for(const [k,id] of Object.entries(SN)){try{const s=sfx(new Uint8Array((await c.getAllFiles(4,id))[0].content));let e=s.length;while(e>1&&Math.abs(s[e-1])<2)e--;const b=Buffer.from(s.buffer,0,e);sn[k]=[off,e];off+=e;bufs.push(b);}catch(e){console.log("snd",k,String(e));}}
fs.writeFileSync(A+"sounds.json",JSON.stringify(sn));fs.writeFileSync(A+"sounds.bin.gz",zlib.gzipSync(Buffer.concat(bufs),{level:9}));console.log("sound",off,Object.keys(sn).map(k=>k+":"+(sn[k][1]/22050).toFixed(2)).join(" "));
// prayer sheet preview and bone sets
const cv=createCanvas(24*27,30),g=cv.getContext("2d");g.fillStyle="#666";g.fillRect(0,0,999,99);hp.forEach((s,i)=>g.drawImage(draw(s,false),i*27,2));fs.writeFileSync("work/hp.png",cv.toBuffer());
const {sequence}=await import("./lib.js");for(const id of [824,2066]){const s=await sequence(c,id);const m=s.frames[0].map;console.log(id,"map",m.id);m.types.forEach((t,i)=>{if(t===2||t===1)console.log(i,t,m.frameMaps[i].filter(v=>v<70||[161,166,167].includes(v)).join(","));});break;}
process.exit()
