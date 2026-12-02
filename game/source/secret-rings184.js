import * as T from './vendor/three.module.js';
import {placeSmokeRings,spliffActive} from './secret-trip184.mjs';
// Smoke rings above the footpath while Secret Spliff lasts, and the cloud of
// smoke a rider blows out with each extra hit (a cloud, so it never reads as a ring to catch). The same simulation positions that render
// here decide pickups (sim.hazards.secretRings).
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
function smokeTexture(){
 const c=document.createElement('canvas');c.width=256;c.height=32;const g=c.getContext('2d');
 let seed=184;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 g.fillStyle='rgba(255,255,255,.55)';g.fillRect(0,0,256,32);
 for(let i=0;i<420;i++){const x=random()*256,y=random()*32,w=10+random()*46;g.fillStyle=`rgba(255,255,255,${.08+random()*.35})`;g.fillRect(x,y,w,1+random()*3);g.fillRect(x-256,y,w,1+random()*3);}
 for(let i=0;i<120;i++){g.fillStyle=`rgba(0,0,0,${.15+random()*.35})`;g.clearRect(random()*256,random()*32,4+random()*20,1+random()*2);}
 const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;return map;
}
function cloudTexture(){
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),soft=g.createRadialGradient(32,32,0,32,32,30);
 soft.addColorStop(0,'rgba(255,255,255,.75)');soft.addColorStop(.45,'rgba(255,255,255,.32)');soft.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=soft;g.fillRect(0,0,64,64);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map;
}
export function installSecretRings(view){
 const spot=view.hazards.secretSpliff,rows=view.pathRows149;if(!spot||!rows?.length)return;
 const rings=placeSmokeRings(rows,spot.station,(x,z)=>view.hazards.skateHeight(x,z));view.hazards.secretRings=rings;
 const root=new T.Group();root.name='Secret smoke rings';view.scene.add(root);
 const map=smokeTexture(),core=new T.TorusGeometry(1,.1,10,48),halo=new T.TorusGeometry(1,.24,8,40);
 const material=(opacity,color)=>new T.MeshBasicMaterial({map,color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide});
 const meshes=rings.map(ring=>{
  const group=new T.Group();group.position.set(ring.x,ring.y,ring.z);group.rotation.y=Math.atan2(ring.dx,ring.dz);
  const a=new T.Mesh(core,material(0,0xf6ecda)),b=new T.Mesh(halo,material(0,0xffe1ad));a.renderOrder=b.renderOrder=3;group.add(b,a);root.add(group);
  return {ring,group,core:a,halo:b};
 });
 const cloud=cloudTexture(),BITS=7,puffs=[0,1,2].map(()=>{const group=new T.Group();group.visible=false;for(let k=0;k<BITS;k++){const s=new T.Sprite(new T.SpriteMaterial({map:cloud,color:0xeeeae4,transparent:true,opacity:0,depthWrite:false}));s.renderOrder=3;group.add(s);}root.add(group);return group;});
 const draw=view.draw;view.draw=function(sim,...args){
  const menu=args[2],on=!menu&&sim.secretEffect==='spliff'&&(spliffActive(sim)||Object.values(sim.secretRingsTaken??{}).some(t=>sim.time-t<.7));
  root.visible=on;
  if(on){
   const t=sim.time,age=t-sim.secretSpliffAt,left=sim.secretSpliffUntil-t,shown=smooth(0,1.4,age)*smooth(0,2.5,left),taken=sim.secretRingsTaken??{};
   for(const {ring,group,core:a,halo:b} of meshes){
    const at=taken[ring.id],burst=at==null?0:(t-at)/.6;
    group.visible=burst<1&&(at!=null||shown>0);if(!group.visible)continue;
    const breathe=1+.045*Math.sin(t*1.3+ring.id*1.9),scale=at==null?breathe:breathe*(1+burst*.9);
    group.scale.setScalar(scale);group.position.y=ring.y+Math.sin(t*.9+ring.id*2.3)*.12;
    a.rotation.z=t*.35+ring.id;b.rotation.z=-t*.22+ring.id;map.offset.x=(t*.03)%1;
    const fade=at==null?shown:1-burst;a.material.opacity=.72*fade;b.material.opacity=.22*fade;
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
