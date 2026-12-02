import * as T from './vendor/three.module.js';
import {placeSmokeRings,spliffActive} from './secret-trip184.mjs';
// Smoke rings along two routes while Secret Spliff lasts, and the cloud of
// smoke a rider blows out with each extra hit (a cloud, so it never reads as a
// ring to catch). The same simulation positions that render here decide
// pickups (sim.hazards.secretRings); the sim lays them again at each pickup for
// that rider's launch, and the meshes follow.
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
export function installSecretRings(view){
 const spot=view.hazards.secretSpliff,rows=view.pathRows149;if(!spot||!rows?.length)return;
 const plan={rows,station:spot.station,groundAt:(x,z)=>view.hazards.skateHeight(x,z)};view.hazards.secretRingPlan=plan;
 view.hazards.secretRings=placeSmokeRings(rows,plan.station,plan.groundAt);
 const root=new T.Group();root.name='Secret smoke rings';view.scene.add(root);
 const tube=new T.TorusGeometry(1,.24,14,56),axis=new T.Vector3(0,0,1),direction=new T.Vector3(),meshes=[];let laid=null;
 const makeMesh=i=>{
  const material=new T.ShaderMaterial({vertexShader:VERTEX,fragmentShader:FRAGMENT,transparent:true,depthWrite:false,side:T.DoubleSide,fog:true,
   uniforms:T.UniformsUtils.merge([T.UniformsLib.fog,{uTime:{value:0},uSeed:{value:i*7.31%11},uBurst:{value:0},uOpacity:{value:0},uEmber:{value:0},
    uLit:{value:new T.Color(0xfff0dc)},uShade:{value:new T.Color(0xb9b3b4)},uGlow:{value:new T.Color(0xff7a24)}}])});
  const mesh=new T.Mesh(tube,material);mesh.renderOrder=3;mesh.visible=false;root.add(mesh);return {ring:null,mesh,material};
 };
 const lay=rings=>{
  while(meshes.length<rings.length)meshes.push(makeMesh(meshes.length));
  meshes.forEach((m,i)=>{const ring=m.ring=rings[i]??null;if(!ring){m.mesh.visible=false;return;}
   m.mesh.position.set(ring.x,ring.y,ring.z);m.mesh.quaternion.setFromUnitVectors(axis,direction.set(ring.dx,ring.dy,ring.dz).normalize());m.material.uniforms.uEmber.value=ring.hit?1:0;});
  laid=rings;
 };
 lay(view.hazards.secretRings);
 const cloud=cloudTexture(),BITS=7,puffs=[0,1,2].map(()=>{const group=new T.Group();group.visible=false;for(let k=0;k<BITS;k++){const s=new T.Sprite(new T.SpriteMaterial({map:cloud,color:0xeeeae4,transparent:true,opacity:0,depthWrite:false}));s.renderOrder=3;group.add(s);}root.add(group);return group;});
 const draw=view.draw;view.draw=function(sim,...args){
  const menu=args[2],on=!menu&&sim.secretEffect==='spliff'&&(spliffActive(sim)||Object.values(sim.secretRingsTaken??{}).some(t=>sim.time-t<.9));
  root.visible=on;
  if(on){
   if(view.hazards.secretRings!==laid)lay(view.hazards.secretRings??[]);
   const t=sim.time,age=t-sim.secretSpliffAt,left=sim.secretSpliffUntil-t,shown=smooth(0,1.4,age)*smooth(0,2.5,left),taken=sim.secretRingsTaken??{};
   for(const {ring,mesh,material} of meshes){if(!ring){mesh.visible=false;continue;}
    const at=taken[ring.id],burst=at==null?0:Math.min(1,(t-at)/.85);
    mesh.visible=burst<1&&(at!=null||shown>0);if(!mesh.visible)continue;
    const u=material.uniforms;u.uTime.value=t+ring.id*3.7;u.uBurst.value=burst;u.uOpacity.value=.95*(at==null?shown:1);
    mesh.position.y=ring.y+Math.sin(t*.8+ring.id*2.3)*.10;mesh.scale.setScalar(1+.035*Math.sin(t*1.2+ring.id*1.9));
   }
   const recent=(sim.secretPuffs??[]).slice(-3);
   puffs.forEach((group,i)=>{const p=recent[i],life=p?(t-p.time)/1.8:1;group.visible=!!p&&life>=0&&life<1;if(!group.visible)return;
    // Leaves the mouth at the rider's speed, then slows, spreads and hangs behind.
    const age=life*1.8,carry=(1-Math.exp(-2.5*age))/2.5;group.position.set(p.x+(p.vx??0)*carry,p.y+.2*age,p.z+(p.vz??0)*carry);
    group.children.forEach((s,k)=>{const a=k*2.4+p.time*7,spread=.15+.75*Math.sqrt(life);s.position.set(Math.cos(a)*spread,Math.sin(a*1.3)*spread*.6-.25*life,Math.sin(a)*spread);s.scale.setScalar((.35+1.1*Math.sqrt(life))*(.8+.4*((k*37)%10)/10));s.material.opacity=.55*Math.pow(1-life,1.6)*Math.min(1,life*12);});});
  }
  return draw.call(this,sim,...args);
 };
 view.secretSmokeRings=root;
}
