// Shader preparation in small batches (Build 183).
// three.js compileAsync hands the GPU every new program of a scene at once: about
// 130 when the game loads. Chrome compiles them one after another in its GPU
// process, which on a phone also draws the browser itself, so the whole browser
// froze until they were done, and the page then blocked on its first readiness
// check (12 s on a desktop test machine). Here a scene's programs are prepared a
// few at a time; each batch is finished before the next is queued, and the batch
// size follows the measured compile time, so no single wait is long on any device.
// The programs, and the order the objects are visited in, are exactly those
// compileAsync would prepare.
const nextTask=()=>new Promise(resolve=>setTimeout(resolve,0));
let perProgram=60;// running estimate of one program's compile time, ms
export const compileStats={programs:0,ms:0,batches:0,longestMs:0};
export async function compileGradually(renderer,scene,camera,targetScene=null,{renderTarget,budgetMs=250,onProgress}={}){
 const lightScene=targetScene??scene,lights=[];
 const gather=o=>{if(o.isLight&&o.layers.test(camera.layers))lights.push(o);};
 lightScene.traverseVisible(gather);if(lightScene!==scene)scene.traverseVisible(gather);
 // Stand-in for the target scene: its fog and environment (through the
 // prototype), with the lights gathered once instead of walking the whole scene
 // for every batch.
 const stage=Object.create(lightScene);stage.traverseVisible=visit=>{for(const l of lights)visit(l);};
 const objects=[];scene.traverse(o=>{if((o.isMesh||o.isPoints||o.isLine||o.isSprite)&&o.material)objects.push(o);});
 let batch=null;const pack={traverse:visit=>visit(batch),traverseVisible:()=>{}};
 const programs=renderer.info.programs;
 for(let i=0;i<objects.length;){
  const want=Math.max(2,Math.min(12,Math.floor(budgetMs/perProgram))),before=programs.length,previous=renderer.getRenderTarget();
  if(renderTarget!==undefined)renderer.setRenderTarget(renderTarget);
  try{while(i<objects.length&&programs.length-before<want){batch=objects[i++];renderer.compile(pack,camera,stage);}}
  finally{batch=null;if(renderTarget!==undefined)renderer.setRenderTarget(previous);}
  onProgress?.(i/objects.length);
  const fresh=programs.slice(before);if(!fresh.length)continue;
  const start=performance.now();
  await nextTask();
  for(const p of fresh)while(!p.isReady())await nextTask();
  // Finish what three.js would otherwise do at the first draw (link check,
  // uniform and attribute lookup), while the loading screen is still up.
  for(const p of fresh)p.getUniforms();
  const ms=performance.now()-start;perProgram=Math.max(4,perProgram*.5+ms/fresh.length*.5);
  compileStats.programs+=fresh.length;compileStats.ms+=ms;compileStats.batches++;compileStats.longestMs=Math.max(compileStats.longestMs,ms);
 }
}
