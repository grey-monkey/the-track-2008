// Build 182 outro trigger: two full laps on the rope in total darkness.
// "Total darkness" is the evening's night level (evening-light.js) at its end
// state; it is reached in the last ~20 seconds of the ten-minute evening.
// A lap counts when it starts and finishes in total darkness, on the rope the
// whole way round. Letting go, wiping out or a new run starts the count again.
export const FULL_NIGHT=.99,DARK_LAPS=2;
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export const nightLevel=evening=>smooth(2,17,-evening.sun.altitude);
export class DarkLaps{
 constructor(){this.reset(null);}
 reset(sim){this.sim=sim;this.lap=sim?.laps??0;this.clean=false;this.count=0;}
 // Call once per frame while riding. Returns true once two dark laps are done.
 update(sim,dark){
  if(sim!==this.sim)this.reset(sim);
  const towing=sim.phase==='riding'&&sim.rider.holding;
  if(sim.laps!==this.lap){if(this.clean&&dark&&towing)this.count++;this.lap=sim.laps;this.clean=dark&&towing;}
  else if(!dark||!towing)this.clean=false;
  return this.count>=DARK_LAPS;
 }
}
