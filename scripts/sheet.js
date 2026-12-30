import {open,npc,player,sequence,pose,deform,render} from "./lib.js";import {createCanvas} from "canvas";import fs from "fs";
const c=await open("./work/cache.zip");
const L=[];const add=async(t,m,seq)=>{let v=m.verts;let s=null;if(seq){s=await sequence(c,seq);if(!s.maya)v=deform(m,pose(m,s.frames[0]));}console.log(t,"verts",m.verts.length,"faces",m.faces.length,"groups",new Set(m.groups).size,"maya model",m.maya,"maya anim",!!s?.maya,"frames",s?.frames?.length);L.push([t,render(m,v)]);};
await add("Dharok (NPC 1673)",await npc(c,1673),2065);
await add("Speler + Dharok's set",await player(c,[4716,4718,4720,4722]),2065);
await add("Speler + Bandos chestplate",await player(c,[4716,4718,11832,4722]),2065);
await add("Speler zonder gear",await player(c,[]),808);
await add("Torag's set",await player(c,[4745,4747,4749,4751]),808);
await add("Karil's set",await player(c,[4732,4734,4736,4738]),2074);
await add("Ahrim's set",await player(c,[4708,4710,4712,4714]),808);
for(const [t,i] of [["General Graardor (2215)",2215],["Abyssal demon (415)",415],["Soep-pot (753)",753],["Vorkath (8058)",8058],["Nex (11278)",11278]]){const n=await npc(c,i);await add(t,n,n.def.standingAnimation);}
const cv=createCanvas(4*360,3*400),g=cv.getContext("2d");g.fillStyle="#3e3529";g.fillRect(0,0,9999,9999);g.font="bold 20px sans-serif";g.textAlign="center";
L.forEach(([t,im],i)=>{const x=i%4*360,y=(i/4|0)*400;g.drawImage(im,x,y);g.fillStyle="#000";g.fillText(t,x+181,y+386);g.fillStyle="#ff981f";g.fillText(t,x+180,y+385);});
fs.writeFileSync("out/models.png",cv.toBuffer());process.exit(0);
