import * as T from './vendor/three.module.js';
import {fallMotion} from './motion131/fall-motion.mjs';
import {MemoryShadows} from './memory-light.js';
export function useCrashGeometry(h,active){for(const m of Object.values(h.surfaces)){const g=active?m.userData.crashGeometry:m.userData.rideGeometry;if(g&&m.geometry!==g){m.geometry=g;m.updateMorphTargets();if(!active)h.weights.forEach((w,i)=>{if(i<m.morphTargetInfluences.length)m.morphTargetInfluences[i]=w;});}}}
export function crashPose(sim){return fallMotion(sim).weights;}
const warmed=new WeakSet();
// A morph-free stand-in for the geometry the articulated fall poses on the CPU
// (motion135/body.mjs clones the riding geometry and drops its morphs). It
// shares the riding attributes, so it costs no memory and is never drawn; it
// only gives the shader key the fall will ask for.
function posedStandIn(base){const g=new T.BufferGeometry();for(const [name,a] of Object.entries(base.attributes))g.setAttribute(name,a);g.setIndex(base.index);return g;}
// Build 183: compile the wipeout programs as a wipeout draws them. A fall shows
// the rider first with the crash geometry (4 morphs) and then with the
// articulated pose (no morphs), into the finish target with the scene's lights
// and fog, and their shadow casters do the same. Build 182 compiled one variant
// for a different target without the scene's lights, so the first wipeout of a
// ride compiled up to a dozen programs mid-fall (0.6-1.2 s frames).
// compile(target,objects,camera,lightScene) is the app's compileFor. It prepares
// programs a few at a time across several tasks (Build 183), so each fall shape
// stays in place until its compile has finished; nothing draws meanwhile, as the
// loading screen is up and the frame loop is idle.
export async function warmCrash(view,compile){
 const h=view.human;if(warmed.has(h.surfaces))return;
 const surfaces=Object.values(h.surfaces).filter(m=>m.userData.rideGeometry),posed=new Map(surfaces.map(m=>[m,posedStandIn(m.userData.rideGeometry)]));
 const shadows=view.memoryShadows??=new MemoryShadows(),casters=new T.Scene();
 for(const m of surfaces){if(m.material.transparent||m.userData.memoryCaster===false)continue;for(const g of [m.userData.rideGeometry,m.userData.crashGeometry,posed.get(m)]){if(!g)continue;const copy=new T.Mesh(g,shadows.casterMaterial(m,true,g));copy.frustumCulled=false;casters.add(copy);}}
 await compile(shadows.target,casters,shadows.camera,shadows.scene);const held=surfaces.map(m=>m.geometry);
 for(const pick of [m=>m.userData.crashGeometry,m=>posed.get(m)]){
  try{for(const m of surfaces){const g=pick(m);if(g)m.geometry=g;}await compile(view.finish.target,h,view.camera,view.scene);}
  finally{surfaces.forEach((m,i)=>{m.geometry=held[i];});}
 }
 casters.clear();warmed.add(h.surfaces);
}

