import * as T from './vendor/three.module.js';
import {casterGeometry} from './caster-geometry.js';
export const sunDirection=new T.Vector3(-.68,.42,-.60).normalize();
export const memoryLight={shadowImage:{value:null},shadowDepth:{value:null},shadowMatrix:{value:new T.Matrix4()},shadowReady:{value:0},shadowSelection:{value:0},lampPositions:{value:new Float32Array([0,-1000,0,0,-1000,0,0,-1000,0,0,-1000,0])}};
// lampPositions is a flat Float32Array (Build 183): three.js re-packs an array of
// Vector3s into a new buffer on every draw that uses it, about 300 times a frame.
// A small moving silhouette pass: real car/pose contours, soft painted edges.
// Only foreground actors are drawn again, rather than the entire neighborhood.
const cutout=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=vec3(1.);\n#include <opaque_fragment>');};
// Materials made for warm-up are never disposed. They keep the shared shadow
// programs alive when a rebuild disposes its own copies (Build 183).
const kept=new Map(),keptArms=new WeakMap();
export class MemoryShadows{
 constructor(){this.target=new T.WebGLRenderTarget(512,512,{depthBuffer:true});this.target.depthTexture=new T.DepthTexture(512,512,T.UnsignedIntType);this.target.depthTexture.minFilter=this.target.depthTexture.magFilter=T.NearestFilter;this.scene=new T.Scene();this.scene.background=new T.Color(0);this.camera=new T.OrthographicCamera(-12,12,12,-12,.1,80);this.links=[];this.material=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide});this.center=new T.Vector3();this.clear=new T.Color();memoryLight.shadowImage.value=this.target.texture;memoryLight.shadowDepth.value=this.target.depthTexture;}
 rebuild(view){for(const m of this.cutoutMaterials??[])m.dispose();this.cutoutMaterials=[];this.scene.clear();this.links=[];const selection=!!view.staging?.visible,roots=selection?[view.car,...Object.values(view.people),view.displayBoard]:[view.car,view.human,view.board];for(const root of roots.filter(Boolean))root.traverseVisible(src=>{if(!src.isMesh||!src.visible||src.material.transparent||src.userData.memoryCaster===false)return;
  // While riding (24 m capture, 4.7 cm texels) casters under a texel are left out
  // (brows, glasses, eyes: all inside a head's silhouette) and the rest are drawn
  // with lighter stand-ins on a 2 cm grid (Build 183). The gathering screen fits
  // its capture tightly around the crew, so it keeps everything at full detail.
  src.updateWorldMatrix(true,false);const scale=Math.max(src.matrixWorld.getMaxScaleOnAxis(),1e-6);
  if(!selection){if(!src.geometry.boundingSphere)src.geometry.computeBoundingSphere();if(src.geometry.boundingSphere.radius*scale<.05)return;}
  const cell=selection?0:.02/scale;
  const mat=this.casterMaterial(src);const copy=new T.Mesh(casterGeometry(src.geometry,cell),mat);copy.userData.source=src.geometry;copy.userData.cell=cell;copy.matrixAutoUpdate=false;copy.frustumCulled=false;this.scene.add(copy);this.links.push([src,copy]);});this.rider=view.human.name;this.selection=!!view.staging?.visible;this.selectionBoard=view.displayBoard;this.menuRider=view.chosen?.rider;
  // Cache the stationary gathering bounds; idle poses must not make the capture breathe.
  this.menuBounds=new T.Box3();if(this.selection)for(const [src] of this.links){src.updateWorldMatrix(true,false);if(!src.geometry.boundingBox)src.geometry.computeBoundingBox();this.menuBounds.union(src.geometry.boundingBox.clone().applyMatrix4(src.matrixWorld));}
 }
 // One white caster material per morph layout (Build 183). three.js re-resolves
 // a material's program whenever consecutive draws of it differ in morph
 // targets, so a single white shared by the car (none), the crew and the rider
 // cost about 24 program lookups every frame.
 white(geometry){const m=geometry?.morphAttributes??{},key=(m.position?.length??0)+'|'+!!m.normal+'|'+!!m.color;this.material.userData.memoryWhite=true;this.whites??=new Map([['0|false|false',this.material]]);let mat=this.whites.get(key);if(!mat){mat=this.material.clone();this.whites.set(key,mat);}return mat;}
 casterMaterial(src,keep=false,geometry=src.geometry){let mat=this.white(geometry);const own=m=>{if(!keep)this.cutoutMaterials.push(m);return m;};
  if(src.material.alphaTest&&src.material.map){const key=src.material.map.uuid+'|'+src.material.alphaTest;mat=keep?kept.get(key):null;if(!mat){mat=own(new T.MeshBasicMaterial({color:0xffffff,map:src.material.map,alphaTest:src.material.alphaTest,side:T.DoubleSide}));mat.onBeforeCompile=cutout;if(keep)kept.set(key,mat);}}
  if(src.userData.installReachShadow){const arms=keep?(keptArms.get(src)??keptArms.set(src,new Map()).get(src)):null;const base=mat;mat=arms?.get(base)??null;if(!mat){mat=own(base.clone());delete mat.userData.memoryWhite;src.userData.installReachShadow(mat);arms?.set(base,mat);}}return mat;}
 // Compile the shadow programs of every caster under roots, shown or hidden, with
 // materials that are never disposed (Build 183). The crew in the car only joins
 // the shadow pass when a ride starts, so its arm shaders compiled on that frame.
 warmCasters(roots,compile){const scene=new T.Scene();for(const root of roots)root?.traverse(src=>{if(!src.isMesh||Array.isArray(src.material)||src.material.transparent||src.userData.memoryCaster===false)return;const copy=new T.Mesh(src.geometry,this.casterMaterial(src,true));copy.frustumCulled=false;scene.add(copy);});
  return compile(this.target,scene,this.camera,this.scene).then(()=>scene.clear());}
 render(view){const changed=this.rider!==view.human.name||this.selection!==!!view.staging?.visible||this.selectionBoard!==view.displayBoard||this.menuRider!==view.chosen?.rider;if(!changed&&view.staging?.visible&&view.menuTime-(this.lastMenuShadow??-1)<.10)return;if(view.staging?.visible)this.lastMenuShadow=view.menuTime;if(changed)this.rebuild(view);for(const root of [view.car,view.rider,view.board,...(view.staging?.visible?[view.staging]:[])])root.updateWorldMatrix(true,true);for(const [src,copy] of this.links){copy.visible=true;for(let node=src;node;node=node.parent)if(!node.visible){copy.visible=false;break;}if(copy.userData.source!==src.geometry||copy.geometry.attributes.position!==src.geometry.attributes.position){copy.userData.source=src.geometry;copy.geometry=casterGeometry(src.geometry,copy.userData.cell);copy.updateMorphTargets();if(copy.material.userData.memoryWhite)copy.material=this.white(src.geometry);}copy.matrix.copy(src.matrixWorld);if(src.morphTargetInfluences)copy.morphTargetInfluences=src.morphTargetInfluences;}
  this.center.copy(view.car.position).lerp(view.staging?.visible?view.people[view.chosen.rider].position:view.rider.position,.5);this.camera.position.copy(this.center).addScaledVector(sunDirection,35);this.camera.lookAt(this.center);this.camera.updateMatrixWorld(true);
  memoryLight.shadowSelection.value=this.selection?1:0;
  if(this.selection&&!this.menuBounds.isEmpty()){
   // Low sun compresses the casters into a narrow strip. Spend the existing
   // 512px capture on that strip instead of blurring it across a 24m square.
   const b=this.menuBounds,fit=new T.Box3();
   for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])fit.expandByPoint(new T.Vector3(x,y,z).applyMatrix4(this.camera.matrixWorldInverse));
   this.camera.left=fit.min.x-.7;this.camera.right=fit.max.x+.7;
   this.camera.bottom=fit.min.y-.35;this.camera.top=fit.max.y+.35;
  }else{this.camera.left=this.camera.bottom=-12;this.camera.right=this.camera.top=12;}
  this.camera.updateProjectionMatrix();memoryLight.shadowMatrix.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse);
  const renderer=view.renderer,target=renderer.getRenderTarget();renderer.getClearColor(this.clear);const alpha=renderer.getClearAlpha();renderer.setRenderTarget(this.target);renderer.setClearColor(0,1);renderer.clear();renderer.render(this.scene,this.camera);renderer.setRenderTarget(target);renderer.setClearColor(this.clear,alpha);memoryLight.shadowReady.value=1;
 }
}
