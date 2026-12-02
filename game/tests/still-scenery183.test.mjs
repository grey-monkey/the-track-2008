import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../source/vendor/three.module.js';
import {freezeStillScenery} from '../source/still-scenery.js';

function world(){
 const scene=new T.Scene(),props=new T.Group(),car=new T.Group(),manual=new T.Group();
 props.name='props';car.name='car';
 for(let i=0;i<4;i++){const m=new T.Mesh();m.position.set(i,0,0);props.add(m);}
 props.position.set(10,0,0);scene.add(props,car,manual);
 const fixed=new T.Mesh();fixed.matrixAutoUpdate=false;manual.add(fixed);
 scene.updateMatrixWorld(true);
 return {scene,props,car,manual,fixed};
}
const x=o=>new T.Vector3().setFromMatrixPosition(o.matrixWorld).x;

test('still parts skip the per-frame update until something in them changes', () => {
 const {scene,props,car}=world();
 const report=freezeStillScenery(scene,[car]);
 assert.equal(report.parts,1);// props only: the car is a mover, the manual group keeps its own matrices
 assert.deepEqual([...report.still],[props]);
 const leaf=props.children[2];
 assert.equal(x(leaf),12);
 // While frozen, a stray matrix change is not recomputed (proves the subtree is skipped)...
 leaf.matrix.makeTranslation(99,0,0);scene.updateMatrixWorld();assert.equal(x(leaf),12);
 // ...but moving anything inside thaws the part, and it updates from then on.
 leaf.position.x=5;scene.updateMatrixWorld();assert.equal(x(leaf),15);
 assert.deepEqual(report.thawed,['props']);assert.equal(report.still.has(props),false);
 leaf.position.set(6,1,0);scene.updateMatrixWorld();assert.equal(x(leaf),16);
});

test('rotation, quaternion, scale and new children all thaw a frozen part', () => {
 for(const change of [
  p=>{p.rotation.y=Math.PI;},
  p=>{p.children[1].quaternion.setFromAxisAngle(new T.Vector3(0,1,0),1);},
  p=>{p.scale.set(2,2,2);},
  p=>{const m=new T.Mesh();m.position.x=3;p.children[0].add(m);},
  p=>{p.children[3].lookAt(0,5,0);},
  p=>{p.applyMatrix4(new T.Matrix4().makeTranslation(1,0,0));},
 ]){
  const {scene,props,car}=world();freezeStillScenery(scene,[car]);
  const before=props.children.map(o=>o.matrixWorld.clone());
  change(props);scene.updateMatrixWorld();
  const after=props.children.map(o=>o.matrixWorld);
  assert.ok(after.some((m,i)=>!m.equals(before[i]))||props.children[0].children.length===1,'part thawed');
  // Thawed parts match a scene that was never frozen.
  const fresh=new T.Matrix4();for(const o of props.children){fresh.multiplyMatrices(props.matrixWorld,o.matrix);assert.ok(o.matrixWorld.equals(fresh));}
 }
});

test('a part that goes quiet again is frozen again, and still follows later moves', () => {
 const {scene,props,car}=world();
 const report=freezeStillScenery(scene,[car],{settleFrames:3});
 const leaf=props.children[1],frame=()=>{scene.updateMatrixWorld();report.tick();};
 leaf.position.x=4;frame();assert.equal(x(leaf),14);assert.equal(report.still.has(props),false);
 frame();frame();assert.equal(report.still.has(props),true);assert.equal(report.refrozen,1);
 // Frozen again: skipped...
 leaf.matrix.makeTranslation(99,0,0);frame();assert.equal(x(leaf),14);
 // ...and the next move still thaws it, with the right matrices.
 leaf.position.x=7;frame();assert.equal(x(leaf),17);
 // A child added later is watched too.
 const late=new T.Mesh();props.children[0].add(late);frame();frame();frame();frame();assert.equal(report.still.has(props),true);
 late.position.z=2;frame();assert.equal(new T.Vector3().setFromMatrixPosition(late.matrixWorld).z,2);assert.equal(report.still.has(props),false);
 // A part that gains hand-set matrices is never frozen again.
 const manual=new T.Mesh();manual.matrixAutoUpdate=false;props.add(manual);for(let i=0;i<6;i++)frame();assert.equal(report.still.has(props),false);
});
