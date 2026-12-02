import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../source/vendor/three.module.js';
import {freezeStillScenery} from '../source/still-scenery.js';
import {SmallDetail} from '../source/small-detail.js';

// What three.js would draw: its own walk, visibility and per-object frustum test.
function drawn(scene,camera){
 const f=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)),out=new Set();
 const walk=o=>{if(!o.visible)return;if((o.isMesh||o.isLine||o.isPoints)&&(!o.frustumCulled||f.intersectsObject(o)))out.add(o);for(const c of o.children)walk(c);};
 walk(scene);return out;
}
function world(){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,.46,.1,500);
 let seed=7;const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
 for(let p=0;p<40;p++){
  const part=new T.Group(),a=rand()*Math.PI*2,d=5+rand()*150;part.position.set(Math.cos(a)*d,0,Math.sin(a)*d);
  for(let i=0;i<8;i++){const size=rand()<.5?.03+rand()*.1:.5+rand()*3,m=new T.Mesh(new T.BoxGeometry(size,size,size));m.position.set(rand()*6-3,rand()*2,rand()*6-3);part.add(m);}
  if(p===3){const big=new T.Mesh(new T.PlaneGeometry(400,400));big.frustumCulled=false;part.add(big);}
  scene.add(part);
 }
 const car=new T.Mesh(new T.BoxGeometry(2,1,4));scene.add(car);
 camera.position.set(0,1.6,0);camera.lookAt(30,0,20);scene.updateMatrixWorld(true);camera.updateMatrixWorld();
 return {scene,camera,car};
}

test('whole off-screen parts are skipped, drawing exactly what three.js would draw', () => {
 const {scene,camera,car}=world(),before=drawn(scene,camera);
 const still=freezeStillScenery(scene,[car]),detail=new SmallDetail(still,0);
 detail.hide(camera,1025);
 assert.ok(detail.culledParts>10,`${detail.culledParts} parts skipped`);
 assert.deepEqual([...drawn(scene,camera)].map(o=>o.id).sort(),[...before].map(o=>o.id).sort());
 detail.restore();scene.traverse(o=>assert.equal(o.visible,true));
});

test('phones also skip pieces under the pixel threshold, and only those', () => {
 const {scene,camera,car}=world(),before=drawn(scene,camera);
 const still=freezeStillScenery(scene,[car]),detail=new SmallDetail(still,1.5);
 detail.hide(camera,1025);const after=drawn(scene,camera);
 assert.ok(detail.skipped>0);
 const k=1025/2/Math.tan(camera.fov*Math.PI/360),v=new T.Vector3();
 for(const o of before){
  if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();
  const s=o.geometry.boundingSphere.clone().applyMatrix4(o.matrixWorld),px=s.radius*k/s.center.distanceTo(camera.position);
  assert.equal(after.has(o),px>=1.5||o===car,`radius ${px.toFixed(2)} px`);
 }
 detail.restore();scene.traverse(o=>assert.equal(o.visible,true));
});

test('a part that moved is measured again once it settles', () => {
 const {scene,camera,car}=world();
 const still=freezeStillScenery(scene,[car],{settleFrames:2}),detail=new SmallDetail(still,0);
 detail.hide(camera,1025);detail.restore();
 // Bring a far, off-screen part right in front of the camera.
 const part=[...still.still].find(p=>{const q=new T.Vector3();p.getWorldPosition(q);return q.distanceTo(new T.Vector3(30,0,20))>100;});
 part.position.set(30,0,20);
 for(let i=0;i<3;i++){scene.updateMatrixWorld();detail.hide(camera,1025);detail.restore();}
 assert.ok(still.still.has(part),'frozen again');
 const before=drawn(scene,camera);detail.hide(camera,1025);
 assert.deepEqual([...drawn(scene,camera)].map(o=>o.id).sort(),[...before].map(o=>o.id).sort());
 assert.ok([...before].some(o=>o.parent===part),'the moved part is drawn');
 detail.restore();
});
