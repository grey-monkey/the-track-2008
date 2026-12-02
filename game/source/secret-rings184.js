import * as T from './vendor/three.module.js';
import {placeSmokeRings,spliffActive} from './secret-trip184.mjs';
// Smoke rings along two routes while Secret Spliff lasts, and the cloud of
// smoke a rider blows out with each extra hit (a cloud, so it never reads as a
// ring to catch). The same simulation positions that render here decide
// pickups (sim.hazards.secretRings); the sim lays them again at each pickup for
// that rider's launch, and the meshes follow. Build 185: the same rings, hit
// puffs and a haze of smoke in The Canopy during a Hotbox, drawn in the room's
// own scene from the room's rings (sim.hazards.secretRings there).
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
// A real smoke ring is a rolling vortex: a soft, uneven tube of smoke that is
// densest in its core, frays at the edges and turns inside-out as it drifts.
// One translucent torus per ring: noise rolling around the tube, silhouettes
// that fade instead of ending, light from the evening sky on top. A ring to
// take a hit after (fly through, then tap) glows like an ember inside.
const VERTEX=`
uniform float uTime,uSeed,uBurst;
varying vec3 vNormal,vView;varying vec2 vUv;
#include <fog_pars_vertex>
void main(){
 float U=uv.x*6.2831853;
 float swell=.16*sin(3.*U+uTime*.6+uSeed)+.09*sin(7.*U-uTime*.9+uSeed*2.3)+.05*sin(13.*U+uTime*1.7);
 vec3 p=position+normal*(.17*swell+uBurst*.28);
 p.xy*=1.+.03*sin(2.*U+uTime*.45+uSeed)+uBurst*.55;
 vUv=uv;
 vec4 mvPosition=modelViewMatrix*vec4(p,1.);
 vNormal=normalize(normalMatrix*normal);vView=normalize(-mvPosition.xyz);
 gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
}`;
const FRAGMENT=`
uniform float uTime,uSeed,uOpacity,uBurst,uEmber;uniform vec3 uLit,uShade,uGlow;
varying vec3 vNormal,vView;varying vec2 vUv;
#include <fog_pars_fragment>
float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int k=0;k<3;k++){s+=a*noise(p);p=p*2.07+vec3(1.7,9.2,3.1);a*=.5;}return s;}
void main(){
 float U=vUv.x*6.2831853,roll=vUv.y*6.2831853+uTime*.85;
 // Sample smoke on the rolling tube: the pattern turns over around the core.
 vec3 q=vec3(cos(U),sin(U),0.)*2.6+vec3(cos(U)*cos(roll),sin(U)*cos(roll),sin(roll))*.9+uSeed;
 float body=fbm(q*1.25+vec3(0.,0.,uTime*.12)),wisp=fbm(q*2.9-vec3(uTime*.18));
 vec3 n=normalize(vNormal);float facing=abs(dot(n,normalize(vView)));
 float core=smoothstep(.05,.75,facing);
 float density=smoothstep(.24+uBurst*.48,.70,body)*core+smoothstep(.52,.86,wisp)*.35*smoothstep(0.,.5,facing);
 float alpha=uOpacity*density*(1.-uBurst);
 if(alpha<.004)discard;
 float sky=.5+.5*n.y;
 vec3 color=mix(uShade,uLit,sky);
 color=mix(color,uGlow,uEmber*(.35+.45*core)*(1.-.5*sky));
 gl_FragColor=vec4(color,alpha);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
}`;
function cloudTexture(){
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),soft=g.createRadialGradient(32,32,0,32,32,30);
 soft.addColorStop(0,'rgba(255,255,255,.75)');soft.addColorStop(.45,'rgba(255,255,255,.32)');soft.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=soft;g.fillRect(0,0,64,64);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map;
}
// One set of ring meshes and hit puffs in a scene. A ring keeps its mesh while
// it stays laid (a Hotbox re-lay keeps the fading rings of the last jump).
function ringSet(parent,name,cloud,{lit,shade,puff,opacity=1}){
 const root=new T.Group();root.name=name;parent.add(root);
 const tube=new T.TorusGeometry(1,.24,14,56),axis=new T.Vector3(0,0,1),direction=new T.Vector3(),meshes=[];let laid=null;
 const makeMesh=i=>{
  const material=new T.ShaderMaterial({vertexShader:VERTEX,fragmentShader:FRAGMENT,transparent:true,depthWrite:false,side:T.DoubleSide,fog:true,
   uniforms:T.UniformsUtils.merge([T.UniformsLib.fog,{uTime:{value:0},uSeed:{value:i*7.31%11},uBurst:{value:0},uOpacity:{value:0},uEmber:{value:0},
    uLit:{value:new T.Color(lit)},uShade:{value:new T.Color(shade)},uGlow:{value:new T.Color(0xff7a24)}}])});
  const mesh=new T.Mesh(tube,material);mesh.renderOrder=3;mesh.visible=false;root.add(mesh);return {ring:null,mesh,material,i};
 };
 const lay=rings=>{
  const kept=new Set();for(const m of meshes){if(m.ring&&rings.includes(m.ring))kept.add(m.ring);else m.ring=null;}
  for(const ring of rings){if(kept.has(ring))continue;let m=meshes.find(x=>!x.ring);if(!m)meshes.push(m=makeMesh(meshes.length));m.ring=ring;}
  for(const m of meshes){const ring=m.ring;if(!ring){m.mesh.visible=false;continue;}
   m.mesh.position.set(ring.x,ring.y,ring.z);m.mesh.quaternion.setFromUnitVectors(axis,direction.set(ring.dx,ring.dy,ring.dz).normalize());m.material.uniforms.uEmber.value=ring.hit?1:0;}
  laid=rings;
 };
 const BITS=7,puffs=[0,1,2].map(()=>{const group=new T.Group();group.visible=false;for(let k=0;k<BITS;k++){const s=new T.Sprite(new T.SpriteMaterial({map:cloud,color:puff,transparent:true,opacity:0,depthWrite:false}));s.renderOrder=3;group.add(s);}root.add(group);return group;});
 return {root,draw(sim,rings,on){
  root.visible=on;if(!on)return;
  if(rings!==laid)lay(rings??[]);
  const t=sim.time,age=t-sim.secretSpliffAt,left=sim.secretSpliffUntil-t,shown=smooth(0,1.4,age)*smooth(0,2.5,left),taken=sim.secretRingsTaken??{};
  for(const {ring,mesh,material,i} of meshes){if(!ring){mesh.visible=false;continue;}
   const at=taken[ring.id],burst=at==null?0:Math.min(1,(t-at)/.85);
   // A Hotbox ring unfurls out of the smoke when laid and fades if the next jump replaces it.
   const unfurl=ring.laidAt==null?1:smooth(0,.45,t-ring.laidAt-(ring.k??0)*.07),gone=ring.goneAt==null||at!=null?1:1-smooth(0,.5,t-ring.goneAt);
   mesh.visible=burst<1&&unfurl>0&&gone>0&&(at!=null||shown>0);if(!mesh.visible)continue;
   const u=material.uniforms;u.uTime.value=t+i*3.7;u.uBurst.value=burst;u.uOpacity.value=.95*opacity*(at==null?shown*unfurl*gone:1);
   mesh.position.y=ring.y+Math.sin(t*.8+i*2.3)*.10+(1-gone)*.4;mesh.scale.setScalar((1+.035*Math.sin(t*1.2+i*1.9))*(.45+.55*unfurl)*(1+.25*(1-gone)));
  }
  const recent=(sim.secretPuffs??[]).slice(-3);
  puffs.forEach((group,i)=>{const p=recent[i],life=p?(t-p.time)/1.8:1;group.visible=!!p&&life>=0&&life<1;if(!group.visible)return;
   // Leaves the mouth at the rider's speed, then slows, spreads and hangs behind.
   const age=life*1.8,carry=(1-Math.exp(-2.5*age))/2.5;group.position.set(p.x+(p.vx??0)*carry,p.y+.2*age,p.z+(p.vz??0)*carry);
   group.children.forEach((s,k)=>{const a=k*2.4+p.time*7,spread=.15+.75*Math.sqrt(life);s.position.set(Math.cos(a)*spread,Math.sin(a*1.3)*spread*.6-.25*life,Math.sin(a)*spread);s.scale.setScalar((.35+1.1*Math.sqrt(life))*(.8+.4*((k*37)%10)/10));s.material.opacity=.55*opacity*Math.pow(1-life,1.6)*Math.min(1,life*12);});});
 }};
}
const ringsOn=(sim,menu)=>!menu&&sim.secretEffect==='spliff'&&(spliffActive(sim)||Object.values(sim.secretRingsTaken??{}).some(t=>sim.time-t<.9));
// Torn smoke for the haze: overlapping soft puffs, not one round blob, so the
// painted finish turns it into layers of smoke rather than a halo.
function wispTexture(){
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');let seed=185;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let k=0;k<22;k++){const a=random()*Math.PI*2,d=Math.sqrt(random())*34,x=64+Math.cos(a)*d*1.25,y=64+Math.sin(a)*d*.7,r=12+random()*24,soft=g.createRadialGradient(x,y,0,x,y,r);
  soft.addColorStop(0,`rgba(255,255,255,${.10+random()*.16})`);soft.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=soft;g.fillRect(0,0,128,128);}
 g.globalCompositeOperation='destination-in';const edge=g.createRadialGradient(64,64,30,64,64,63);edge.addColorStop(0,'rgba(0,0,0,1)');edge.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=edge;g.fillRect(0,0,128,128);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map;
}
// The Hotbox: smoke hanging in the room, slowly turning around the umbrella,
// and the room's dark closing in grey. Strength eases in and out.
function hotboxHaze(room){
 const scene=room.scene,root=new T.Group();root.name='Hotbox smoke';scene.add(root);
 const baseFog=scene.fog.color.clone(),baseBack=scene.background.clone(),near=scene.fog.near,far=scene.fog.far,smokeFog=new T.Color(0x34312f),smokeBack=new T.Color(0x171615),wisp=wispTexture();
 const banks=Array.from({length:26},(_,i)=>{const s=new T.Sprite(new T.SpriteMaterial({map:wisp,color:0xc9c3bb,transparent:true,opacity:0,depthWrite:false,fog:true}));s.renderOrder=2;s.material.rotation=i*1.7;root.add(s);
  return {s,a:i*2.399963,r:1.6+(i*3.7)%8,y:.45+(i*1.3)%4.2,size:2.2+(i*1.7)%2.6,spin:(.03+.02*((i*5)%3))*(i%4?1:-.6)};});
 let level=0,last=null;
 return function draw(sim,on){
  const dt=last==null?0:Math.max(0,Math.min(.1,sim.time-last));last=sim.time;
  const target=on?smooth(0,4,sim.secretSpliffUntil-sim.time):0;level+=(target-level)*(1-Math.exp(-dt/1.1));if(!on&&level<.01)level=0;
  root.visible=level>0;
  scene.fog.color.lerpColors(baseFog,smokeFog,level);scene.background.lerpColors(baseBack,smokeBack,level);scene.fog.near=near-6*level;scene.fog.far=far-7*level;
  if(!level)return;
  for(const b of banks){const a=b.a-sim.time*b.spin;b.s.position.set(600+Math.cos(a)*b.r,b.y+.25*Math.sin(sim.time*.21+b.a),600+Math.sin(a)*b.r);b.s.scale.setScalar(b.size*(1+.08*Math.sin(sim.time*.17+b.a)));b.s.material.opacity=.21*level;b.s.material.rotation+=.0015*(b.spin>0?1:-1);}
 };
}
export function installSecretRings(view){
 const spot=view.hazards.secretSpliff,rows=view.pathRows149;if(!spot||!rows?.length)return;
 const plan={rows,station:spot.station,groundAt:(x,z)=>view.hazards.skateHeight(x,z)};view.hazards.secretRingPlan=plan;
 view.hazards.secretRings=placeSmokeRings(rows,plan.station,plan.groundAt);
 const cloud=cloudTexture(),track=ringSet(view.scene,'Secret smoke rings',cloud,{lit:0xfff0dc,shade:0xb9b3b4,puff:0xeeeae4});let room=null,haze=null;
 const draw=view.draw;view.draw=function(sim,...args){
  const menu=args[2],below=sim.area==='canopy';
  track.draw(sim,view.hazards.secretRings,!below&&ringsOn(sim,menu));
  // The Canopy is built after this; its rings are dimmer and thinner, lit only by the moon.
  if(!room&&view.canopy?.room?.scene){room=ringSet(view.canopy.room.scene,'Hotbox smoke rings',cloud,{lit:0xaeb0b6,shade:0x4c4d52,puff:0xb4b5ba,opacity:.62});haze=hotboxHaze(view.canopy.room);}
  if(room){room.draw(sim,sim.hazards?.secretRings,below&&ringsOn(sim,menu));haze(sim,below&&!menu&&spliffActive(sim));}
  return draw.call(this,sim,...args);
 };
 view.secretSmokeRings=track.root;
}
