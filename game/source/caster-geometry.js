import * as T from './vendor/three.module.js';
// Lighter shapes for the moving-shadow pass (Build 183).
// The shadow capture is 512 px across 24 m, so one texel is about 4.7 cm, yet it
// drew every caster at full detail: 175k triangles a frame, most of them the
// crew's hair, faces and the car body. Here a caster is drawn with a reduced
// triangle list: vertices are snapped to a grid finer than a texel and only the
// triangles that still span three different cells are kept, each drawn with the
// first vertex of its cells. The stand-in shares every attribute with the source
// geometry and costs no extra memory but its index. Geometry the CPU rewrites
// every frame (the fallen rider), morphing geometry (three.js would build a second
// morph texture for a stand-in) and small geometry are drawn as they are.
// A stand-in is only ever disposed with its source: its attributes are the
// source's own buffers.
const cache=new WeakMap();
export function casterGeometry(geometry,cell=.02,minTriangles=1500){
 const pos=geometry?.attributes?.position;
 if(!pos||pos.usage===T.DynamicDrawUsage||Object.values(geometry.morphAttributes).some(a=>a?.length)||!(cell>0))return geometry;
 // One stand-in per geometry and cell size (within 9%); all go when the source is disposed.
 let sizes=cache.get(geometry);
 if(!sizes){sizes=new Map();cache.set(geometry,sizes);geometry.addEventListener('dispose',function gone(){geometry.removeEventListener('dispose',gone);cache.delete(geometry);for(const s of sizes.values())if(s.result!==geometry)s.result.dispose();});}
 const size=Math.round(Math.log2(cell)*8),hit=sizes.get(size);
 if(hit&&hit.position===pos&&hit.index===geometry.index)return hit.result;
 const index=geometry.index,total=index?index.count:pos.count,start=Math.max(0,geometry.drawRange.start),end=Math.min(total,start+geometry.drawRange.count);
 let result=geometry;
 if((end-start)/3>=minTriangles){
  const n=pos.count,inv=1/cell;let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity;
  for(let i=0;i<n;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);if(x<x0)x0=x;if(y<y0)y0=y;if(z<z0)z0=z;if(x>x1)x1=x;if(y>y1)y1=y;}
  const nx=Math.floor((x1-x0)*inv)+2,ny=Math.floor((y1-y0)*inv)+2,rep=new Uint32Array(n),cells=new Map();
  for(let i=0;i<n;i++){
   const key=Math.floor((pos.getX(i)-x0)*inv)+nx*(Math.floor((pos.getY(i)-y0)*inv)+ny*Math.floor((pos.getZ(i)-z0)*inv));
   let r=cells.get(key);if(r===undefined){r=i;cells.set(key,r);}rep[i]=r;
  }
  const out=[];
  for(let t=start;t+2<end;t+=3){
   const a=rep[index?index.getX(t):t],b=rep[index?index.getX(t+1):t+1],c=rep[index?index.getX(t+2):t+2];
   if(a!==b&&b!==c&&a!==c)out.push(a,b,c);
  }
  // Keep the source when the grid barely simplifies it.
  if(out.length<=(end-start)*.7){
   result=new T.BufferGeometry();result.name=(geometry.name||'')+' (shadow stand-in)';
   for(const [name,a] of Object.entries(geometry.attributes))result.setAttribute(name,a);
   result.setIndex(n>65535?new T.Uint32BufferAttribute(out,1):new T.Uint16BufferAttribute(out,1));
   if(geometry.boundingBox)result.boundingBox=geometry.boundingBox.clone();
   if(geometry.boundingSphere)result.boundingSphere=geometry.boundingSphere.clone();
  }
 }
 sizes.set(size,{position:pos,index,result});
 return result;
}
