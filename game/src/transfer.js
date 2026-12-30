// Moving a save to another address: everything the game keeps in the browser, as one line of text.
import {$,sfx} from "./core.js";
const OURS=/^osrs-game-[a-z]+$/,HEAD="OSS1";
const keys=()=>Object.keys(localStorage).filter(k=>OURS.test(k));
const sum=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),0x01000193);return(h>>>0).toString(36);};
export function pack(){const o={};for(const k of keys())o[k]=localStorage.getItem(k);const b=btoa(Array.from(new TextEncoder().encode(JSON.stringify(o)),c=>String.fromCharCode(c)).join(""));return[HEAD,sum(b),b].join(".");}
// gives the entries, or throws with a sentence for the player
export function unpack(t){const [h,c,b,x]=t.replace(/\s+/g,"").split(".");if(h!==HEAD||!b||x!==undefined)throw Error("This is not a save code. It should start with "+HEAD+".");if(sum(b)!==c)throw Error("The code is incomplete or changed. Copy all of it and try again.");
 let o;try{o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b),q=>q.charCodeAt(0))));for(const k in o){if(!OURS.test(k)||typeof o[k]!=="string")throw 0;JSON.parse(o[k]);}}catch{throw Error("This code can't be read.");}
 if(!Object.keys(o).length)throw Error("There is no save in this code.");return o;}
const about=o=>{try{const a=Object.values(JSON.parse(o["osrs-game-world"]??"{}")).filter(q=>q?.lvl);if(a.length)return"level "+Math.max(...a.map(q=>+q.lvl||1));}catch{}return"";};
// `free` says if no run is going on; loading only happens from the menu, so a run can't write over it
export function transferUI(free){const box=$("#svt"),msg=$("#svm"),ask=$("#svask"),go=$("#svload");let o=null;const say=(t,bad)=>{msg.textContent=t;msg.className=bad?"bad":"";};
 const rest=()=>{o=null;ask.hidden=true;};box.value="";box.readOnly=false;rest();say("");go.disabled=!free();if(!free())say("To load a save, go to the main menu first.");
 $("#svcopy").onclick=()=>{rest();try{box.value=pack();}catch{say("The browser blocks saves here.",1);return;}box.focus();box.select();let ok=false;try{ok=document.execCommand("copy");}catch{}say(ok?"Copied. Paste it in the game at the other address.":"Copy the selected text, then paste it in the game at the other address.");sfx("click",1);};
 go.onclick=()=>{rest();sfx("click",1);if(!box.value.trim()){say("Paste a save code in the box first.",1);box.focus();return;}try{o=unpack(box.value);}catch(e){say(e.message,1);return;}const was={};for(const k of keys())was[k]=localStorage.getItem(k);const a=about(o),b=about(was);say(`Load this save${a?` (${a})`:""}? ${b?`It replaces the save in this browser (${b}).`:"It replaces your settings in this browser."}`);ask.hidden=false;$("#svno").focus();};
 $("#svno").onclick=()=>{rest();say("Nothing changed.");};
 $("#svyes").onclick=()=>{if(!o||!free())return;const was={};for(const k of keys())was[k]=localStorage.getItem(k);const put=q=>{for(const k of keys())localStorage.removeItem(k);for(const k in q)localStorage.setItem(k,q[k]);};try{put(o);}catch{try{put(was);}catch{}rest();say("The browser could not store this save. Nothing changed.",1);return;}location.reload();};}
