// Build 183: long loading loops give the browser a turn every `budgetMs` of
// work, so a phone's browser keeps responding (taps, the intro, the progress
// line) while the world is built. The work and its order are unchanged; only
// short waits between slices are new.
//   const slice=slicer();for(...){if(slice.due)await slice.turn();...}
const nextTurn=()=>globalThis.scheduler?.yield?globalThis.scheduler.yield():new Promise(resolve=>setTimeout(resolve,0));
export function slicer(budgetMs=50){
 let start=performance.now();
 return {get due(){return performance.now()-start>=budgetMs;},async turn(){await nextTurn();start=performance.now();}};
}
// Upload every texture the scene's materials hold, a few at a time, before the
// first full draw: that draw uploaded them all at once (0.9 s of a 4.3 s task
// at phone speed). Textures added in shader hooks are still uploaded on first use.
export async function uploadTextures(renderer,scene,slice=slicer()){
 const seen=new Set(),take=v=>{if(v?.isTexture&&!v.isRenderTargetTexture)seen.add(v);};
 scene.traverse(o=>{for(const m of [o.material].flat()){if(!m)continue;for(const v of Object.values(m))take(v);if(m.uniforms)for(const u of Object.values(m.uniforms))take(u?.value);}});
 for(const t of seen){if(slice.due)await slice.turn();renderer.initTexture(t);}
 return seen.size;
}
