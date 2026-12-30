// Touch and controller. Both feed the same list of codes as the keyboard, so the game itself doesn't know the difference.
import {$,set,down,hit,mouse,stick,dev,use} from "./core.js";
const TOP=[["#settings","#setclose"],["#help","#helpok"],["#clog","#clogx"],["#creator","#cno"],["#level"],["#gear","#gclose"],["#wmap","#wmapx"],["#pause","#resume"],["#end"],["#menu"]];
const P=new Map(),R=46;let mode="",since=0,ate=false,sid=null,rep=0,go=0,A=null;
const early=()=>performance.now()-since<350,code=a=>set.keys[a][0]??set.keys[a][1];
const free=id=>{const q=P.get(id);if(!q)return;P.delete(id);if(q.c)down.delete(q.c);if(q.b)q.b.classList.remove("dn");if(id===sid){sid=null;dev.x=dev.y=0;$("#ts").hidden=true;}};
export function input(a){A=a;
 addEventListener("pointerdown",e=>{if(e.pointerType!=="touch"){if(e.pointerType==="mouse")use("keys");return;}
  use("touch");ate=A.mode==="play";if(!ate)return;if(!$("#cine").hidden){hit.add(code("jump"));return;}
  const b=e.target.closest?.("[data-p],[data-a]"),q={x:e.clientX,y:e.clientY};
  if(b){const k=b.dataset.p??b.dataset.a;if(k==="pause")return A.pause();q.b=b;b.classList.add("dn");q.c=code(k);if(q.c){hit.add(q.c);down.add(q.c);}}
  else if(sid===null&&e.clientX<innerWidth*.42){sid=e.pointerId;q.s=true;const t=$("#ts");t.hidden=false;t.style.left=q.x+"px";t.style.top=q.y+"px";t.firstChild.style.transform="";}
  P.set(e.pointerId,q);},true);
 addEventListener("pointermove",e=>{const q=P.get(e.pointerId);if(!q)return;const x=e.clientX-q.x,y=e.clientY-q.y;
  if(q.s){const l=Math.hypot(x,y),k=l>R?R/l:1;dev.x=l<6?0:x*k/R;dev.y=l<6?0:y*k/R;$("#ts").firstChild.style.transform=`translate(${x*k}px,${y*k}px)`;}
  else{mouse.dx+=x*3;mouse.dy+=y*2.4;q.x=e.clientX;q.y=e.clientY;}},true);
 for(const t of ["pointerup","pointercancel"])addEventListener(t,e=>free(e.pointerId),true);
 // no mouse clicks, zoom or scrolling out of a touch that was meant for the game
 document.addEventListener("touchstart",e=>{if(ate&&e.cancelable)e.preventDefault();},{passive:false});
 // a thumb that was still playing must not pick a card that just opened
 addEventListener("click",e=>{if(dev.k==="touch"&&e.isTrusted&&early()&&A.mode!=="menu"){e.stopPropagation();e.preventDefault();}},true);
 if(matchMedia("(pointer:coarse)").matches&&navigator.maxTouchPoints>0)use("touch");}
// every frame: let go of everything when a screen opens
export function seen(m){if(m===mode)return;mode=m;since=performance.now();if(m!=="play")for(const id of [...P.keys()])free(id);}
// walk through any screen with a controller: stick or arrows to move, A to press, B to go back, right stick to scroll
export function nav(dt){if(dev.k!=="pad")return;const t=TOP.find(q=>!$(q[0]).hidden);if(!t)return;const el=$(t[0]),L=[...el.querySelectorAll("button,input")].filter(b=>!b.disabled&&b.offsetParent&&b.type!=="textarea");if(!L.length)return;
 if(stick.cy)((el.querySelector(".dlg")??el).scrollTop+=stick.cy*dt*900);
 let f=document.activeElement;if(!L.includes(f)){f=(t[0]==="#menu"?$("#play"):t[0]==="#pause"?$("#resume"):null)??L[0];f.focus();}
 if(!early()){if(hit.has("Pad0")&&f.type!=="range"){f.click();hit.clear();return;}if((hit.has("Pad1")||(hit.has("Pad9")&&t[0]==="#pause"))&&t[1]){$(t[1]).click();hit.clear();return;}}
 let x=(hit.has("Pad15")?1:0)-(hit.has("Pad14")?1:0),y=(hit.has("Pad13")?1:0)-(hit.has("Pad12")?1:0);const s=Math.abs(stick.x)>.5||Math.abs(stick.y)>.5;rep=s?rep-dt:0;
 if(!s)go=0;if(!x&&!y&&s&&rep<=0){rep=go++?.14:.36;if(Math.abs(stick.x)>Math.abs(stick.y))x=Math.sign(stick.x);else y=Math.sign(stick.y);}
 if(!x&&!y)return;if(x&&f.type==="range"){const n=Math.max(1,Math.round((f.max-f.min)/f.step/20));x>0?f.stepUp(n):f.stepDown(n);f.dispatchEvent(new Event("input"));return;}
 const a=f.getBoundingClientRect();let best=null,bd=1e9;for(const b of L){if(b===f)continue;const r=b.getBoundingClientRect(),along=x?(x>0?r.left-a.right:a.left-r.right):(y>0?r.top-a.bottom:a.top-r.bottom);if(along<-6)continue;
  const off=x?Math.max(0,r.top-a.bottom,a.top-r.bottom):Math.max(0,r.left-a.right,a.left-r.right),mid=x?Math.abs(r.top+r.height/2-a.top-a.height/2):Math.abs(r.left+r.width/2-a.left-a.width/2),d=Math.max(0,along)+off*(x?6:2)+mid*.15;if(d<bd){bd=d;best=b;}}
 best?.focus();best?.scrollIntoView({block:"nearest"});}
