import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../source/vendor/three.module.js';
import {casterGeometry} from '../source/caster-geometry.js';

const triangles=g=>(g.index?g.index.count:g.attributes.position.count)/3;
// Texels covered when the shape is seen along the sun direction, at the riding capture's 4.7 cm.
function coverage(g,texel=24/512){
 const sun=new T.Vector3(-.68,.42,-.60).normalize(),u=new T.Vector3(0,1,0).cross(sun).normalize(),v=sun.clone().cross(u);
 const p=g.attributes.position,idx=g.index,seen=new Set(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
 const count=idx?idx.count:p.count,start=g.drawRange.start,end=Math.min(count,start+g.drawRange.count);
 for(let t=start;t<end;t+=3){
  const at=k=>idx?idx.getX(k):k;a.fromBufferAttribute(p,at(t));b.fromBufferAttribute(p,at(t+1));c.fromBufferAttribute(p,at(t+2));
  const P=[a,b,c].map(q=>[q.dot(u)/texel,q.dot(v)/texel]);
  const [x0,x1]=[Math.floor(Math.min(...P.map(q=>q[0]))),Math.ceil(Math.max(...P.map(q=>q[0])))],[y0,y1]=[Math.floor(Math.min(...P.map(q=>q[1]))),Math.ceil(Math.max(...P.map(q=>q[1])))];
  const edge=(p0,p1,x,y)=>(p1[0]-p0[0])*(y-p0[1])-(p1[1]-p0[1])*(x-p0[0]);
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const X=x+.5,Y=y+.5,e0=edge(P[0],P[1],X,Y),e1=edge(P[1],P[2],X,Y),e2=edge(P[2],P[0],X,Y);if((e0>=0&&e1>=0&&e2>=0)||(e0<=0&&e1<=0&&e2<=0))seen.add(x+','+y);}
 }
 return seen;
}

test('a dense caster gets a much lighter stand-in that casts the same shadow', () => {
 for(const source of [new T.SphereGeometry(.13,120,80),new T.TorusKnotGeometry(.3,.05,600,64),new T.CylinderGeometry(.1,.14,1.2,128,160)]){
  const standIn=casterGeometry(source,.02);
  assert.notEqual(standIn,source);
  assert.ok(triangles(standIn)<triangles(source)*.5,`${triangles(standIn)} of ${triangles(source)} triangles`);
  // Same buffers: only the index is new.
  for(const [name,a] of Object.entries(source.attributes))assert.equal(standIn.attributes[name],a);
  const n=source.attributes.position.count;for(let i=0;i<standIn.index.count;i++)assert.ok(standIn.index.getX(i)<n);
  const full=coverage(source),lite=coverage(standIn);let differ=0;for(const k of full)if(!lite.has(k))differ++;for(const k of lite)if(!full.has(k))differ++;
  assert.ok(differ<=full.size*.12,`${differ} of ${full.size} shadow texels differ`);
  // Cached per geometry and cell size.
  assert.equal(casterGeometry(source,.0205),standIn);
 }
});

test('small, CPU-rewritten and morphing geometry is drawn as it is', () => {
 const small=new T.SphereGeometry(.1,16,12);assert.equal(casterGeometry(small,.02),small);
 const dynamic=new T.SphereGeometry(.1,120,80);dynamic.attributes.position.setUsage(T.DynamicDrawUsage);assert.equal(casterGeometry(dynamic,.02),dynamic);
 const morph=new T.SphereGeometry(.1,120,80);morph.morphAttributes.position=[morph.attributes.position.clone()];assert.equal(casterGeometry(morph,.02),morph);
 const flat=new T.PlaneGeometry(1,1,80,80);assert.equal(casterGeometry(flat,0),flat);
});

test('only the drawn range is kept, and the stand-in goes with its source', () => {
 const source=new T.SphereGeometry(.13,120,80);source.setDrawRange(0,source.index.count/2);
 const standIn=casterGeometry(source,.02);
 let maxY=-Infinity;for(let i=0;i<standIn.index.count;i++)maxY=Math.max(maxY,-source.attributes.position.getY(standIn.index.getX(i)));
 assert.ok(maxY<.02,'nothing from the undrawn lower half');
 let disposed=false;standIn.addEventListener('dispose',()=>{disposed=true;});source.dispose();assert.ok(disposed);
 // A replaced position buffer gets a fresh stand-in.
 const other=new T.SphereGeometry(.13,120,80),first=casterGeometry(other,.02);other.setAttribute('position',other.attributes.position.clone());
 const second=casterGeometry(other,.02);assert.notEqual(second,first);assert.equal(second.attributes.position,other.attributes.position);
});
