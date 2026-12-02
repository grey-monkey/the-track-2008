// Build 183: still scenery stops recomputing its matrices every frame.
// three.js recomposes and multiplies the matrix of every object in the scene on
// every frame (1,397 objects here), though almost all of the world never moves.
// Each top-level part of the scene that holds no moving actor is frozen: the
// per-frame update skips its whole subtree. The freeze releases itself: setting
// the position, rotation, quaternion or scale of anything inside it, or adding a
// child to anything inside it, thaws that part at once, and it is updated every
// frame as before. A thawed part that then stays untouched for `settleFrames`
// frames (report.tick() is called once a frame) is frozen again, so a part that
// is placed once when a ride starts does not stay thawed for good. Nothing that
// moves can be left behind: the watch stays on for as long as the part exists
// and covers children added later. A part that gains an object with hand-set
// matrices (matrixAutoUpdate false) is never frozen again.
// `movers` are roots known to move every frame (car, rider, board, sky...);
// they are left alone so their vectors stay plain fields.
export function freezeStillScenery(scene,movers=[],{settleFrames=90}={}){
 const parts=[];
 const report={parts:0,objects:0,thawed:[],refrozen:0,still:new Set(),generation:new Map(),tick};// still: the parts frozen right now; generation: counts each freeze, so others know to measure a part again
 const moving=new Set(movers.filter(Boolean));
 const handSet=o=>!o.matrixAutoUpdate||!o.matrixWorldAutoUpdate;
 for(const root of scene.children){
  if(moving.has(root)||root.isCamera||root.isLight)continue;
  let skip=false,count=0;root.traverse(o=>{count++;if(moving.has(o)||handSet(o))skip=true;});
  if(skip)continue;
  const part={root,frozen:false,quiet:0,stuck:false};
  const touch=()=>{part.quiet=0;if(!part.frozen)return;part.frozen=false;report.still.delete(root);delete root.updateMatrixWorld;report.thawed.push(root.name||root.type);};
  const watched=new WeakSet();
  const watch=o=>{
   if(watched.has(o))return;watched.add(o);
   if(handSet(o))part.stuck=true;
   for(const v of [o.position,o.scale]){let x=v.x,y=v.y,z=v.z;
    Object.defineProperties(v,{x:{configurable:true,enumerable:true,get:()=>x,set:n=>{x=n;touch();}},y:{configurable:true,enumerable:true,get:()=>y,set:n=>{y=n;touch();}},z:{configurable:true,enumerable:true,get:()=>z,set:n=>{z=n;touch();}}});}
   // Rotation and quaternion already report their changes; listen alongside three.js.
   for(const r of [o.rotation,o.quaternion]){const own=r._onChangeCallback;r._onChange(()=>{own();touch();});}
   o.addEventListener('childadded',({child})=>{touch();child.traverse(watch);});
  };
  root.traverse(watch);
  parts.push(part);freeze(part);
  report.parts++;report.objects+=count;
 }
 function freeze(part){
  const root=part.root;root.updateMatrixWorld(true);
  // Skip the subtree in the per-frame update while nothing in it has changed.
  root.updateMatrixWorld=function(){};part.frozen=true;part.quiet=0;report.still.add(root);report.generation.set(root,(report.generation.get(root)??0)+1);
 }
 function tick(){for(const p of parts)if(!p.frozen&&!p.stuck&&++p.quiet>=settleFrames){freeze(p);report.refrozen++;}}
 return report;
}
