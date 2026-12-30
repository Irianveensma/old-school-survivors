import {T,U,gltf,rawMeta,set,clamp,lerp,angd} from "./core.js";import {ITEMS} from "./gear.js";import {HAIR,SKIN,OWN,Sh,shape,tinted,hairShape,beardShape} from "./look.js";import {PIECE,cut,dyed} from "./tiers.js";
const made=new Map(),whole={},LK=id=>{const l=ITEMS[id]?.look;return l&&(PIECE[l.p]||rawMeta()["g"+l.p])?l:null;};// recoloured models, made once
const model=id=>{let m=made.get(id);if(m)return m;const l=LK(id),src=typeof l.p==="string"&&PIECE[l.p]?cut(whole[PIECE[l.p][0]].scene,l.p):(()=>{const o=[];parts["g"+l.p].scene.traverse(q=>{if(q.isSkinnedMesh)o.push({g:q.geometry,o:q});});return o;})();// every outfit was stored with its own hinge points; the player's skeleton has others, so the parts take those
 const ref={};parts.body_torso.scene.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.bones.forEach((b,i)=>{ref[b.name]??=o.skeleton.boneInverses[i];});});
 m=src.map(q=>({g:l.r?dyed(q.g,l.r,l.c):q.g,o:q.o,inv:q.o.skeleton.bones.map((b,i)=>ref[b.name]??q.o.skeleton.boneInverses[i])}));made.set(id,m);return m;};
export const mat=(tr,side=T.DoubleSide,near=0)=>new T.ShaderMaterial({uniforms:{...U,fl:PF,near:{value:near}},side,transparent:tr,depthWrite:!tr,vertexShader:`uniform float near;
#include <common>
#include <skinning_pars_vertex>
attribute vec4 color;varying vec4 vC;varying vec3 vP;varying float vD;void main(){#include <beginnormal_vertex>
#include <skinbase_vertex>
vec3 transformed=position;
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);vP=w.xyz;vC=vec4(pow(color.rgb,vec3(1./2.2)),color.a);vec4 mv=viewMatrix*w;vD=-mv.z;gl_Position=projectionMatrix*mv;if(near>0.){vec4 q=projectionMatrix*(mv+vec4(0.,0.,near,0.));gl_Position.z=q.z/q.w*gl_Position.w;}}`.replace("#include <beginnormal_vertex>",""),fragmentShader:`uniform vec3 fogC;uniform float fogN,fogF,light;uniform vec4 fl;varying vec4 vC;varying vec3 vP;varying float vD;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float l=.7+.42*max(dot(n,normalize(vec3(-.55,.62,.55))),-.3);vec3 c=mix(vC.rgb*l,fl.rgb,fl.a);gl_FragColor=vec4(mix(c*light,fogC,smoothstep(fogN,fogF,vD)),vC.a);}`});
const PF={value:new T.Vector4(1,0,0,0)};
const LEGS=new Set([35,47,43,36,39,38,40,37,57,167,46,48,33,166,42,44,34,45,32,31,76,77,79,80,81,82,83,89,90,168].map(g=>"bone_"+g));
// the jump is worked out on top of the pose of the moment, so it fits every weapon: which bones hang from the hip and which from the knee
const bn=l=>l.map(g=>"bone_"+g),LEG=[{hip:"bone_42",knee:"bone_34",up:bn([34,33,44,80]),lo:bn([31,32,45,48,77,83,166])},{hip:"bone_40",knee:"bone_35",up:bn([35,36,43,81]),lo:bn([37,38,46,47,76,82,167])}],TAIL={bone_14:.5,bone_15:.75,bone_13:.85,bone_12:1},SKIRT=bn([57,79,168]);
export let base=null;export const parts={};
export class Rig{constructor(root,clips,ft){this.root=root.clone(true);this.mx=new T.AnimationMixer(this.root);this.clips=clips;this.ft=ft;this.act=null;this.b={};this.root.traverse(o=>{if(o!==this.root)this.b[o.name]=o;});}
 play(n,{loop=true,fade=.14,rate=1,restart=false}={}){if(this.name===n&&!restart){this.act.timeScale=rate;return;}const c=this.clips.find(c=>c.name===n);if(!c)return;const a=this.mx.clipAction(c),old=this.act;a.reset();a.setLoop(loop?T.LoopRepeat:T.LoopOnce,Infinity);a.clampWhenFinished=true;a.timeScale=rate;a.play();if(old&&old!==a){if(set.smooth&&fade)a.crossFadeFrom(old,fade,false);else old.stop();}this.act=a;this.name=n;}
 update(dt){this.mx.update(dt);if(!set.smooth&&this.act){const f=this.ft[this.name];if(f){const t=this.act.time;let q=0;for(const v of f)if(v<=t+1e-4)q=v;this.act.time=q;this.mx.update(0);this.act.time=t;}}}}
// turn a limb so that its end reaches a point. S, E: the bones of its two hinges, H: the bone at the end, up and lo: the bones that move with each half, pole: which way the middle hinge points
export function limbTo(B,S,E,H,up,lo,P,pole,k=1){const s=B[S].position.clone(),e=B[E].position.clone(),h=B[H].position.clone();P=h.clone().lerp(P,k);const a=s.distanceTo(e),b=e.distanceTo(h),D=P.clone().sub(s),d=clamp(D.length(),Math.abs(a-b)+.01,(a+b)*.99);D.normalize();const m=(a*a-b*b+d*d)/(2*d),o=Math.sqrt(Math.max(0,a*a-m*m)),mid=s.clone().addScaledVector(D,m),was=e.clone().sub(s);was.addScaledVector(D,-was.dot(D)).normalize();const out=pole.clone().addScaledVector(D,-pole.dot(D)).normalize();if(k<1&&was.lengthSq()>.5)out.lerp(was,1-k).normalize();const e2=mid.addScaledVector(out,o),h2=s.clone().addScaledVector(D,d),Q=(x,y,z,w)=>new T.Quaternion().setFromUnitVectors(x.clone().sub(y).normalize(),z.clone().sub(w).normalize()),q1=Q(e,s,e2,s),q2=Q(h,e,h2,e2);for(const [L,c,c2,q] of [[up,s,s,q1],[lo,e,e2,q2]])for(const n of L){const w=B[n];if(!w)continue;w.position.sub(c).applyQuaternion(q).add(c2);w.quaternion.premultiply(q);}return h2;}
// the same shading for things that stand still
export const still=()=>{const m=mat(false);m.uniforms.fl={value:new T.Vector4(1,0,0,0)};return m;};
export class Player{
 static async prep(){if(!base)base=await gltf("base");for(const k of Object.keys(rawMeta()))if(/^body_|^g\d/.test(k)&&!parts[k])parts[k]=await gltf(k);for(const k in PIECE){const m=PIECE[k][0];whole[m]??=parts[m]??await gltf(m);}}
 constructor(scene,look,c,worn){this.scene=scene;this.g=new T.Group();scene.add(this.g);this.c=c;this.look=look;const sc=base.scene.clone(true);let root=null;sc.traverse(o=>{if(o.name==="root"&&!root)root=o;});this.root=root;root.removeFromParent();this.g.add(root);this.bones={};root.traverse(o=>{if(o!==root)this.bones[o.name]=o;});this.names=Object.keys(this.bones);const ft=rawMeta().base.f;this.A=new Rig(root,base.animations,ft);this.B=new Rig(root,base.animations,ft);this.meshes=[];this.dress(worn);this.w=0;this.twist=0;this.A.play(this.c.idle);
  // lowest torso bone that sits on the middle of the body: the hinge between legs and upper body
  let best=null;for(const n of ["bone_1","bone_2","bone_3","bone_4","bone_5","bone_6","bone_8"]){const b=this.bones[n];if(b&&(!best||b.position.y<best.position.y))best=b;}this.hip=best.name;this.v=new T.Vector3();this.q=new T.Quaternion();this.Y=new T.Vector3(0,1,0);}
 // `worn` is a list of item ids; pieces hide the parts of the body they cover
 dress(worn){this.wear=worn.filter(id=>rawMeta()["g"+id]||LK(id)).map(id=>({id,s:LK(id)?(PIECE[LK(id).p]?.[2]??rawMeta()["g"+LK(id).p].s):rawMeta()["g"+id].s}));this.own=worn.filter(id=>OWN[id]);this.build();}
 build(){for(const m of this.meshes){m.removeFromParent();if(m.mine)m.geometry.dispose();}this.meshes=[];const L=this.look,hide=new Set(this.wear.flatMap(w=>w.s));
  const add=(geo,bones,inv,tr,mine,side,near)=>{const m=new T.SkinnedMesh(geo,mat(tr,side,near));m.mine=mine;m.frustumCulled=false;m.renderOrder=tr?3:1;this.g.add(m);m.bind(new T.Skeleton(bones.map(b=>this.bones[b.name]??this.root),inv),new T.Matrix4());this.meshes.push(m);};
  for(const k of Object.keys(parts)){if(!k.startsWith("body_")||rawMeta()[k].s.some(s=>hide.has(s)))continue;const part=k.slice(5);if(part==="beard"&&L.beard!==1)continue;parts[k].scene.traverse(o=>{if(o.isSkinnedMesh)add(tinted(o.geometry,part,L),o.skeleton.bones,o.skeleton.boneInverses,o.material.transparent,true);});}
  // a cape wins from the robe it touches
  const lift=w=>ITEMS[w.id]?.slot==="cape"&&(LK(w.id)?.p??w.id)!==22109?.075:0;for(const w of this.wear)if(LK(w.id))for(const {g,o,inv} of model(w.id))add(g,o.skeleton.bones,inv,o.material.transparent,false,o.material.side,lift(w));else parts["g"+w.id]?.scene.traverse(o=>{if(o.isSkinnedMesh)add(o.geometry,o.skeleton.bones,o.skeleton.boneInverses,o.material.transparent,false,o.material.side,lift(w));});
  let ref=null;parts.body_torso.scene.traverse(o=>{if(o.isSkinnedMesh)ref??=o.skeleton;});const put=(sh,bone)=>{const i=ref.bones.findIndex(b=>b.name===bone);if(sh&&i>=0)add(sh.geo(i),ref.bones,ref.boneInverses,false,true);};
  if(!hide.has(8))put(hairShape(L.hair,HAIR[L.hairC]),"bone_1");if(!hide.has(11))put(beardShape(L.beard,HAIR[L.hairC],SKIN[L.skinC]),"bone_1");for(const id of this.own)put(shape(OWN[id][1]),OWN[id][0]);}
 attack(name,dur){this.B.play(name,{loop:false,fade:.05,restart:true,rate:1});const d=this.B.act.getClip().duration;this.B.act.timeScale=d/dur;this.at=dur;this.act=dur;}
 // legs follow the way you run, the upper body follows what you hit
 update(dt,moving,moveYaw,aimYaw,speed){let back=false,leg=moveYaw;const acting=this.act>0;if(acting)this.act-=dt;const want=acting?1:0;this.w=set.smooth?clamp(this.w+(want-this.w)*Math.min(1,dt*(want?28:12)),0,1):want;if(this.w<.004)this.w=0;
  if(this.dead){this.A.update(dt);this.apply(0,0);return;}
  if(moving){let d=angd(aimYaw,moveYaw);if(acting&&Math.abs(d)>1.9){back=true;leg=moveYaw+Math.PI;}}else leg=acting?aimYaw:this.yaw??0;this.yaw??=leg;this.yaw+=angd(leg,this.yaw)*Math.min(1,dt*(acting?20:14));
  const c=this.c,up=this.jp?.on;if(moving&&!up)this.A.play(speed>3?c.run:c.walk,{rate:(back?-1:1)*clamp(speed/4.6,.8,2.2)});else this.A.play(c.idle,{fade:up?.08:.14});this.A.update(dt);if(this.w>0)this.B.update(dt);this.g.rotation.y=this.yaw+(this.spin||0);const tw=angd(aimYaw,this.yaw);this.twist=acting?tw:this.twist;this.apply(this.w,this.twist,!moving&&!up);this.bend(dt);}
 apply(w,tw,full){const A=this.A.b,B=this.B.b,h=A[this.hip].position,hb=B[this.hip].position,q=this.q.setFromAxisAngle(this.Y,tw*w),v=this.v;for(const n of this.names){const o=this.bones[n],a=A[n];const leg=LEGS.has(n);if(w<=0||(leg&&!full)){o.position.copy(a.position);o.quaternion.copy(a.quaternion);o.scale.copy(a.scale);continue;}const b=B[n];v.copy(b.position);if(!full)v.sub(hb).add(h);o.position.copy(a.position).lerp(v,w);o.quaternion.copy(a.quaternion).slerp(b.quaternion,w);o.scale.copy(a.scale).lerp(b.scale,w);if(full)continue;v.copy(o.position).sub(h).applyQuaternion(q);o.position.copy(h).add(v);o.quaternion.premultiply(q);}}
 // told every frame whether he is off the ground, how fast he rises or falls and whether he is running
 hop(air,vy,run){const j=this.jp??={on:false,t:0,k:0,land:0,v:0,run:0,l:0,r:0,kl:0,kr:0,tip:0,tail:0};if(air&&!j.on){j.t=0;j.run=run?1:0;j.side=!j.side;}if(!air&&j.on){j.land=1;j.hard=clamp(-j.v/7,.6,1.5)*(run?.55:1);}j.on=air;if(air)j.v=vy;}
 bend(dt){const j=this.jp;if(!j)return;j.t+=dt;j.land=Math.max(0,j.land-dt/.26);const e=(k,to,f)=>j[k]+=(to-j[k])*Math.min(1,dt*f);
  // angles in radians: hips forward, knees folded. Push off with straight legs, tuck at the top, reach for the ground on the way down
  let a=[0,0],b=[0,0],tip=0,tail=0;if(j.on){const push=j.t<.09,f=clamp(-j.v/6,0,1);if(push){a=j.run?[.7,-.55]:[-.12,-.2];b=j.run?[.9,.15]:[.05,.1];tip=-.1;}else{a=j.run?[1.15-.35*f,-.35+.5*f]:[1.0-.55*f,.62-.3*f];b=j.run?[1.25-.85*f,1.15-.45*f]:[1.5-.95*f,1.3-.75*f];tip=j.run?.2:.12;}tail=clamp(-j.v*.16,-.1,.95);if(j.side){a.reverse();b.reverse();}}
  const F=j.on?22:26;e("l",a[0],F);e("r",a[1],F);e("kl",b[0],F);e("kr",b[1],F);e("tip",tip,16);e("tail",tail,9);
  // the landing: down through the knees and up again
  const q=j.land>0?Math.sin(Math.PI*Math.pow(j.land,1.6))*.78*j.hard:0;if(!q&&!j.on&&Math.abs(j.l)+Math.abs(j.r)+Math.abs(j.kl)+Math.abs(j.kr)+Math.abs(j.tail)+Math.abs(j.tip)<.02)return;
  const B=this.bones,X=this.X??=new T.Vector3(1,0,0),Q=this.Q??=new T.Quaternion(),p=this.pv??=new T.Vector3(),turn=(n,c,ang)=>{const o=B[n];if(!o)return;Q.setFromAxisAngle(X,ang);o.position.sub(c).applyQuaternion(Q).add(c);o.quaternion.premultiply(Q);};
  LEG.forEach((L,i)=>{const h=B[L.hip].position.clone(),th=(i?j.r:j.l)+q,kn=(i?j.kr:j.kl)+q*2;for(const n of L.up)turn(n,h,-th);for(const n of L.lo)turn(n,h,-th);const k=B[L.knee].position.clone();for(const n of L.lo)turn(n,k,kn);});for(const n of SKIRT)turn(n,B.bone_40.position.clone().setX(0),-(j.l+j.r)*.4-q*.7);
  const low=.62*(1-Math.cos(q)),tp=j.tip+q*.42;p.copy(B[this.hip].position);for(const n of this.names){const o=B[n];if(!LEGS.has(n))turn(n,p,tp);o.position.y-=low;}
  if(Math.abs(j.tail)>.01){const c=(B.bone_9??B[this.hip]).position.clone();for(const n in TAIL)turn(n,c,j.tail*TAIL[n]);}}
 die(){this.dead=true;this.A.play("human_death",{loop:false,fade:.1,restart:true});}
 flash(r,g,b,a){PF.value.set(r,g,b,a);}
 dispose(){for(const m of this.meshes)if(m.mine)m.geometry.dispose();this.g.removeFromParent();}}
// ---------- the Wise Old Man: the hooded old man the game already has, in other colours, on the player's skeleton so that he can use every move.
// He behaves like one of the baked models (clips, dur, draw, flush), so the rest of the game can treat him as one.
const RGB=h=>[h>>16&255,h>>8&255,h&255].map(v=>v/255);
// colours per look: robe, cape and hood, trim; without a hood you see his head
const WLOOK={old:{robe:RGB(0x8a6f4c),cape:RGB(0x2b4f9c),trim:RGB(0xc9a94a),hood:1,eye:0},zam:{robe:RGB(0x5a1410),cape:RGB(0x1c1416),trim:RGB(0xe04018),hood:1,eye:1},party:{robe:RGB(0x9a7c54),cape:RGB(0x2450c8),trim:RGB(0xffd23a),hood:0,eye:0}};
const BLUE=(r,g,b)=>{const q=Math.max(r,g,b);return[q*.13,q*.38,Math.min(1,q*1.08)];};
export class Figure{
 static async make(){const f=new Figure(),old=await gltf("oldman");f.build(old);return f;}
 constructor(){this.g=new T.Group();this.meta={n:"The Wise Old Man"};this.top=1.62;this.rad=.4;this.clips={};this.want=null;this.look="";this.sets={};this.fl={value:new T.Vector4()};this.blend=0;}
 build(old){const sc=base.scene.clone(true);let root=null;sc.traverse(o=>{if(o.name==="root"&&!root)root=o;});root.removeFromParent();this.g.add(root);this.root=root;this.bones={};root.traverse(o=>{if(o!==root)this.bones[o.name]=o;});this.R=new Rig(root,base.animations,{});for(const c of base.animations)this.clips[c.name]={d:c.duration};
  const ref={};let rs=null;parts.body_torso.scene.traverse(o=>{if(o.isSkinnedMesh){rs??=o.skeleton;o.skeleton.bones.forEach((b,i)=>{ref[b.name]??=o.skeleton.boneInverses[i];});}});
  const add=(geo,bones,inv,group)=>{const m=mat(false);m.uniforms.fl=this.fl;const q=new T.SkinnedMesh(geo,m);q.frustumCulled=false;q.renderOrder=1;q.bind(new T.Skeleton(bones.map(b=>this.bones[b.name]??root),inv),new T.Matrix4());group.add(q);return q;};
  let om=null;old.scene.traverse(o=>{if(o.isSkinnedMesh)om=o;});const src=om.geometry.index?om.geometry.toNonIndexed():om.geometry,inv=om.skeleton.bones.map((b,i)=>ref[b.name]??om.skeleton.boneInverses[i]);
  const own=(sh,bone,g)=>{const i=rs.bones.findIndex(b=>b.name===bone);add(sh.geo(i),rs.bones,rs.boneInverses,g);};
  for(const k in WLOOK){const L=WLOOK[k],G=this.sets[k]=new T.Group();this.g.add(G);
   // triangles 0 to 78 and 113 to 119 are the hood, 79 to 147 face and beard, 220 to 381 the cape, the rest robe, hands and belt
   const keep=[];for(let t=0;t<src.attributes.position.count/3;t++){const hood=t<79||(t>112&&t<120);if(!L.hood&&hood)continue;keep.push(t);}
   const geo=new T.BufferGeometry();for(const n in src.attributes){const a=src.attributes[n],s=a.itemSize,o=n==="color"?new Float32Array(keep.length*12):new a.array.constructor(keep.length*3*s);keep.forEach((t,j)=>{for(let v=0;v<3;v++){if(n==="color"){const c=[a.getX(t*3+v),a.getY(t*3+v),a.getZ(t*3+v)].map(x=>x**(1/2.2)),hood=t<79||(t>112&&t<120),cape=t>=220&&t<382,teal=c[2]>c[0]*1.3&&c[2]>.05;let q=c;if(teal){const k_=Math.max(c[1],c[2]),w=k_/(cape?.11:.15);q=(cape||hood?L.cape:L.robe).map(x=>Math.min(1,x*(.72+.28*Math.min(1.6,w))));}else if(c[0]>c[1]*3&&c[0]<.4)q=L.trim;else if(L.eye&&t>78&&t<105&&Math.max(...c)<.08)q=[1,.25,.05];o.set([...q.map(x=>x**2.2),1],(j*3+v)*4);}else for(let i=0;i<s;i++)o[(j*3+v)*s+i]=a.array[(t*3+v)*s+i];}});geo.setAttribute(n,new T.BufferAttribute(o,n==="color"?4:s,n!=="color"&&a.normalized));}
   add(geo,om.skeleton.bones,inv,G);
   // the staff he leans on, in his right hand
   const s=new Sh(),X=-.235,Y=.755,W=[.36,.25,.15],E=k==="zam"?[1,.2,.08]:k==="party"?[.35,.75,1]:[.55,.8,.95];s.box(X,Y,.06,.032,.032,1.25,W).box(X,Y,.2,.042,.042,.1,[.8,.62,.2]).box(X,Y,.68,.05,.05,.08,[.8,.62,.2]);for(const e of [-1,1])s.box(X,Y+e*.055,.76,.026,.026,.16,W,e*.25);s.ball(X,Y,.8,.05,.05,.055,E);own(s,"bone_50",G);
   if(!L.hood){// bald head with a fringe of white hair, and the spectacles
    const h=new Sh(),skin=RGB(0xc99669),wh=[.86,.86,.84],d=[.7,.7,.7];h.ball(0,1.44,.045,.086,.1,.1,skin,0,1.75);h.box(0,1.41,.0,.13,.12,.08,skin);for(const e of [-1,1])h.box(e*.082,1.42,.025,.028,.085,.1,e>0?wh:d);h.box(0,1.41,-.058,.15,.1,.035,wh);h.box(0,1.365,-.05,.12,.05,.03,d);
    for(const e of [-1,1]){h.box(e*.036,1.432,.166,.05,.036,.008,[.12,.1,.08]).box(e*.036,1.432,.171,.036,.024,.008,[.75,.92,1]).box(e*.066,1.436,.11,.006,.01,.11,[.12,.1,.08]);}h.box(0,1.436,.168,.022,.008,.008,[.12,.1,.08]);own(h,"bone_1",G);}}
  // his party hat: worn, and the same one loose for the scene where it comes down
  let hm=null;parts.g1038.scene.traverse(o=>{if(o.isSkinnedMesh)hm??=o;});const hg=(hm.geometry.index?hm.geometry.toNonIndexed():hm.geometry.clone()),A=hg.attributes.color,c=new Float32Array(A.count*4);for(let i=0;i<A.count;i++)c.set([...BLUE(...[A.getX(i),A.getY(i),A.getZ(i)].map(x=>x**(1/2.2))).map(x=>x**2.2),1],i*4);hg.setAttribute("color",new T.BufferAttribute(c,4));
  const H=new T.Group();this.g.add(H);this.hat=H;add(hg,hm.skeleton.bones,hm.skeleton.boneInverses,H);const lg=hg.clone().translate(0,-1.461,-.05);this.loose=new T.Mesh(lg,still());this.loose.visible=false;this.loose.frustumCulled=false;this.set("old");}
 set(k){this.look=k;for(const q in this.sets)this.sets[q].visible=q===k;this.hat.visible=k==="party";}
 dur(n){return this.clips[n]?.d??1;}
 frame(){return[0,0,0];}
 draw(o){this.want=o;}
 // take the pose of a clip at a time; a change of clip is smoothed over a few frames
 flush(sc){const o=this.want;this.want=null;if(this.loose.parent!==sc)sc.add(this.loose);if(!o){if(this.g.parent===sc)this.g.visible=false;return;}if(this.g.parent!==sc)sc.add(this.g);this.g.visible=true;const R=this.R,c=this.clips[o.clip]?o.clip:"human_staffready";if(R.name!==c){this.blend=1;this.old={};for(const n in this.bones){const b=this.bones[n];this.old[n]=[b.position.clone(),b.quaternion.clone()];}R.mx.stopAllAction();const a=R.mx.clipAction(base.animations.find(q=>q.name===c));a.reset();a.setLoop(T.LoopOnce);a.clampWhenFinished=true;a.play();R.act=a;R.name=c;}
  const d=this.dur(c);R.act.time=o.loop?((o.t%d)+d)%d:clamp(o.t,0,d-1e-3);R.act.paused=false;R.mx.update(0);for(const n in this.bones){const a=R.b[n],b=this.bones[n];b.position.copy(a.position);b.quaternion.copy(a.quaternion);b.scale.copy(a.scale);}if(this.blend>0&&this.old){this.blend=Math.max(0,this.blend-.14);const k=this.blend;for(const n in this.bones){const b=this.bones[n],q=this.old[n];b.position.lerp(q[0],k);b.quaternion.slerp(q[1],k);}}
  this.g.position.set(o.x,o.y,o.z);this.g.rotation.y=o.yaw||0;this.g.scale.setScalar(o.scale??1);const f=o.fl;this.fl.value.set(...(f??[0,0,0,0]));}}
