import * as T from './vendor/three.module.js';
// Build 183: the main view skips still scenery it would not draw anyway, before
// three.js walks it object by object, and phones also skip pieces too small to see.
// - A frozen part (still-scenery.js) entirely outside the view is hidden as a
//   whole. Its bounds enclose every piece's own bounds, so this leaves out exactly
//   what three.js would cull piece by piece; it only saves the walk (every
//   preset).
// - On phones (`minPixels` > 0) about a third of the main view's draws were
//   still-scenery pieces less than two pixels across (distant lantern parts, lot
//   details, framing). Each draw costs the same CPU time however small it is,
//   and phones are CPU-bound here. `minPixels` is the bounding radius, in
//   drawing-buffer pixels, below which a piece is skipped.
// Only frozen parts are considered (their bounds are fixed; a part is measured
// again each time it is frozen), only while the main view is drawn, and
// everything is put back as soon as that draw ends, so nothing else ever sees
// anything hidden.
export class SmallDetail{
 constructor(still,minPixels=0){
  this.still=still;this.minPixels=minPixels;this.parts=new Map();this.hidden=[];
  this.skipped=0;this.culledParts=0;this.frustum=new T.Frustum();this.screen=new T.Matrix4();
 }
 // Bounds of one frozen part, and of each piece in it.
 measure(root){
  const items=[],spheres=[];let whole=true;
  root.traverse(o=>{
   if(o.isSprite||o.isLOD){whole=false;return;}
   if(!(o.isMesh||o.isLine||o.isPoints))return;
   if(!o.frustumCulled||o.isSkinnedMesh||o.isBatchedMesh){whole=false;return;}
   let s;
   if(o.isInstancedMesh){if(!o.boundingSphere)o.computeBoundingSphere();s=o.boundingSphere.clone().applyMatrix4(o.matrixWorld);}
   else{const g=o.geometry;if(!g?.attributes?.position){whole=false;return;}if(!g.boundingSphere)g.computeBoundingSphere();s=g.boundingSphere.clone().applyMatrix4(o.matrixWorld);}
   if(!(s.radius>=0&&s.radius<Infinity)){whole=false;return;}
   spheres.push(s);
   if(!o.isInstancedMesh)items.push({o,x:s.center.x,y:s.center.y,z:s.center.z,r2:s.radius*s.radius});
  });
  let sphere=null;
  if(whole&&spheres.length){
   const box=new T.Box3(),v=new T.Vector3();
   for(const s of spheres){box.expandByPoint(v.copy(s.center).addScalar(-s.radius));box.expandByPoint(v.copy(s.center).addScalar(s.radius));}
   sphere=new T.Sphere(box.getCenter(new T.Vector3()),0);
   for(const s of spheres)sphere.radius=Math.max(sphere.radius,sphere.center.distanceTo(s.center)+s.radius);
  }
  return {generation:this.still.generation.get(root),items,sphere};
 }
 part(root){let p=this.parts.get(root);if(!p||p.generation!==this.still.generation.get(root)){p=this.measure(root);this.parts.set(root,p);}return p;}
 // Before the main view's draw (camera matrices current).
 hide(camera,bufferHeight){
  if(!this.still)return;
  this.frustum.setFromProjectionMatrix(this.screen.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),T.WebGLCoordinateSystem,camera.reversedDepth);
  const tiny=this.minPixels>0&&camera.isPerspectiveCamera,e=camera.matrixWorld.elements,cx=e[12],cy=e[13],cz=e[14];
  const k=tiny?bufferHeight/2/Math.tan(camera.fov*Math.PI/360)*camera.zoom/this.minPixels:0,k2=k*k;
  let culled=0;
  for(const root of this.still.still){
   if(!root.visible)continue;
   const p=this.part(root);
   if(p.sphere&&!this.frustum.intersectsSphere(p.sphere)){root.visible=false;this.hidden.push(root);culled++;continue;}
   if(tiny)for(const it of p.items){
    if(!it.o.visible)continue;
    const dx=it.x-cx,dy=it.y-cy,dz=it.z-cz;
    // radius*k/distance < 1, squared.
    if(it.r2*k2<dx*dx+dy*dy+dz*dz){it.o.visible=false;this.hidden.push(it.o);}
   }
  }
  this.culledParts=culled;this.skipped=this.hidden.length-culled;
 }
 // Right after that draw: put everything back, and count the frame for still scenery.
 restore(){for(const o of this.hidden)o.visible=true;this.hidden.length=0;this.still?.tick?.();}
}
