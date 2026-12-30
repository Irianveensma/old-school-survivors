import {T,U,gltf,rawMeta,set,clamp,lerp,angd} from "./core.js";import {ITEMS} from "./gear.js";import {HAIR,SKIN,OWN,shape,tinted,hairShape,beardShape} from "./look.js";import {PIECE,cut,dyed} from "./tiers.js";
const made=new Map(),whole={},LK=id=>{const l=ITEMS[id]?.look;return l&&(PIECE[l.p]||rawMeta()["g"+l.p])?l:null;};// recoloured models, made once
const model=id=>{let m=made.get(id);if(m)return m;const l=LK(id),src=typeof l.p==="string"&&PIECE[l.p]?cut(whole[PIECE[l.p][0]].scene,l.p):(()=>{const o=[];parts["g"+l.p].scene.traverse(q=>{if(q.isSkinnedMesh)o.push({g:q.geometry,o:q});});return o;})();// every outfit was stored with its own hinge points; the player's skeleton has others, so the parts take those
 const ref={};parts.body_torso.scene.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.bones.forEach((b,i)=>{ref[b.name]??=o.skeleton.boneInverses[i];});});
 m=src.map(q=>({g:l.r?dyed(q.g,l.r,l.c):q.g,o:q.o,inv:q.o.skeleton.bones.map((b,i)=>ref[b.name]??q.o.skeleton.boneInverses[i])}));made.set(id,m);return m;};
const mat=(tr,side=T.DoubleSide,near=0)=>new T.ShaderMaterial({uniforms:{...U,fl:PF,near:{value:near}},side,transparent:tr,depthWrite:!tr,vertexShader:`uniform float near;
#include <common>
#include <skinning_pars_vertex>
attribute vec4 color;varying vec4 vC;varying vec3 vP;varying float vD;void main(){#include <beginnormal_vertex>
#include <skinbase_vertex>
vec3 transformed=position;
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);vP=w.xyz;vC=vec4(pow(color.rgb,vec3(1./2.2)),color.a);vec4 mv=viewMatrix*w;vD=-mv.z;gl_Position=projectionMatrix*mv;if(near>0.){vec4 q=projectionMatrix*(mv+vec4(0.,0.,near,0.));gl_Position.z=q.z/q.w*gl_Position.w;}}`.replace("#include <beginnormal_vertex>",""),fragmentShader:`uniform vec3 fogC;uniform float fogN,fogF,light;uniform vec4 fl;varying vec4 vC;varying vec3 vP;varying float vD;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float l=.7+.42*max(dot(n,normalize(vec3(-.55,.62,.55))),-.3);vec3 c=mix(vC.rgb*l,fl.rgb,fl.a);gl_FragColor=vec4(mix(c*light,fogC,smoothstep(fogN,fogF,vD)),vC.a);}`});
const PF={value:new T.Vector4(1,0,0,0)};
const LEGS=new Set([35,47,43,36,39,38,40,37,57,167,46,48,33,166,42,44,34,45,32,31,76,77,79,80,81,82,83,89,90,168].map(g=>"bone_"+g));
let base=null;const parts={};
class Rig{constructor(root,clips,ft){this.root=root.clone(true);this.mx=new T.AnimationMixer(this.root);this.clips=clips;this.ft=ft;this.act=null;this.b={};this.root.traverse(o=>{if(o!==this.root)this.b[o.name]=o;});}
 play(n,{loop=true,fade=.14,rate=1,restart=false}={}){if(this.name===n&&!restart){this.act.timeScale=rate;return;}const c=this.clips.find(c=>c.name===n);if(!c)return;const a=this.mx.clipAction(c),old=this.act;a.reset();a.setLoop(loop?T.LoopRepeat:T.LoopOnce,Infinity);a.clampWhenFinished=true;a.timeScale=rate;a.play();if(old&&old!==a){if(set.smooth&&fade)a.crossFadeFrom(old,fade,false);else old.stop();}this.act=a;this.name=n;}
 update(dt){this.mx.update(dt);if(!set.smooth&&this.act){const f=this.ft[this.name];if(f){const t=this.act.time;let q=0;for(const v of f)if(v<=t+1e-4)q=v;this.act.time=q;this.mx.update(0);this.act.time=t;}}}}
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
  const c=this.c;if(moving)this.A.play(speed>3?c.run:c.walk,{rate:(back?-1:1)*clamp(speed/4.6,.8,2.2)});else this.A.play(c.idle);this.A.update(dt);if(this.w>0)this.B.update(dt);this.g.rotation.y=this.yaw+(this.spin||0);const tw=angd(aimYaw,this.yaw);this.twist=acting?tw:this.twist;this.apply(this.w,this.twist,!moving);}
 apply(w,tw,full){const A=this.A.b,B=this.B.b,h=A[this.hip].position,hb=B[this.hip].position,q=this.q.setFromAxisAngle(this.Y,tw*w),v=this.v;for(const n of this.names){const o=this.bones[n],a=A[n];const leg=LEGS.has(n);if(w<=0||(leg&&!full)){o.position.copy(a.position);o.quaternion.copy(a.quaternion);o.scale.copy(a.scale);continue;}const b=B[n];v.copy(b.position);if(!full)v.sub(hb).add(h);o.position.copy(a.position).lerp(v,w);o.quaternion.copy(a.quaternion).slerp(b.quaternion,w);o.scale.copy(a.scale).lerp(b.scale,w);if(full)continue;v.copy(o.position).sub(h).applyQuaternion(q);o.position.copy(h).add(v);o.quaternion.premultiply(q);}}
 die(){this.dead=true;this.A.play("human_death",{loop:false,fade:.1,restart:true});}
 flash(r,g,b,a){PF.value.set(r,g,b,a);}
 dispose(){for(const m of this.meshes)if(m.mine)m.geometry.dispose();this.g.removeFromParent();}}
