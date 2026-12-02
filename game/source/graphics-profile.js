// roadOcclusion: which lights' rays the road, curb and ground shaders trace past
// street props and houses. 'all' traces the sun, the four street lamps, the
// headlights and the tail lights (up to seven traces per pixel). Phones trace the
// sun only: the full set made those six shaders take 2.5 s each to compile and
// was the costliest thing on screen (Build 183).
// minPixels: still scenery whose bounding radius is under this many pixels is
// left out of the main view (small-detail.js); 0 keeps every piece.
export const GRAPHICS_PRESETS=Object.freeze({reference:{pixelRatio:1.5,paintSamples:8,roadOcclusion:'all',minPixels:0},resolution:{pixelRatio:1.25,paintSamples:8,roadOcclusion:'all',minPixels:0},paint:{pixelRatio:1.5,paintSamples:4,roadOcclusion:'all',minPixels:0},balanced:{pixelRatio:1.25,paintSamples:4,roadOcclusion:'all',minPixels:0},mobile:{pixelRatio:1.15,paintSamples:4,roadOcclusion:'sun',minPixels:1.5}});
export function graphicsProfile(search=globalThis.location?.search??'',mobile=globalThis.matchMedia?.('(pointer: coarse)').matches??globalThis.innerWidth<=700){const p=new URLSearchParams(search),name=p.get('quality')??(mobile?'mobile':'reference'),key=Object.hasOwn(GRAPHICS_PRESETS,name)?name:'balanced';return {...GRAPHICS_PRESETS[key],name:key,mobile,powerPreference:p.get('power')==='default'?'default':'low-power'};}
export const graphics=graphicsProfile();
