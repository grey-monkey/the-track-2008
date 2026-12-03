// Build 184 float: the first 4.5 s climb from zero gravity exactly as before
// (the pickup launch is unchanged), then gravity holds at 15% until 40 s and
// eases back to normal by 60 s (Build 187; it was 15 s and 35 s). Smoke rings add seconds to the hold
// (sim.secretBonus), which pushes the whole comedown later.
export const SECRET_SPLIFF_SECONDS=60,SECRET_LOW=.15,SECRET_LOW_FROM=4.5,SECRET_LOW_UNTIL=40;
const curve=(bonus=0)=>[[0,0,1/30],[SECRET_LOW_FROM,SECRET_LOW,0],[SECRET_LOW_UNTIL+bonus,SECRET_LOW,(1-SECRET_LOW)/(SECRET_SPLIFF_SECONDS-SECRET_LOW_UNTIL)],[SECRET_SPLIFF_SECONDS+bonus,1,0]];
// Gravity and its rate of change at a moment (right-continuous at each joint).
function gravityPiece(sim,time){
 if(!(sim.secretSpliffUntil>time))return {g:9.81,k:0};
 const age=Math.max(0,time-sim.secretSpliffAt),c=curve(sim.secretBonus??0);let i=0;while(i+1<c.length&&age>=c[i+1][0])i++;
 const [start,value,slope]=c[i],share=value+slope*(age-start);
 return share>=1?{g:9.81,k:0}:{g:9.81*share,k:9.81*slope};
}
export function riderGravity(sim,time=sim.time){return gravityPiece(sim,time).g;}
export function gravityShare(sim,time=sim.time){return riderGravity(sim,time)/9.81;}
export function secretGlow(sim,menu=false){
 if(menu||sim.secretEffect==='second-hand'||!(sim.secretSpliffUntil>sim.time))return 0;
 const age=Math.max(0,sim.time-sim.secretSpliffAt),fadeIn=Math.min(1,age/1.1);
 return fadeIn*fadeIn*(3-2*fadeIn)*Math.pow(Math.max(0,1-gravityShare(sim)),.75);
}
// Each smoke ring adds seconds to the low-gravity hold and to the clock.
export function addSecretSeconds(sim,seconds){
 if(!(sim.secretSpliffUntil>sim.time))return false;
 sim.secretBonus=(sim.secretBonus??0)+seconds;sim.secretSpliffUntil+=seconds;return true;
}
// Gravity is piecewise linear in time, so integrate each piece exactly,
// including a flight that crosses the end of the effect.
export function flightTimeRemaining(sim,height=sim.rider.height??0,up=sim.rider.up??0){
 if(height<=0&&up<=0)return 0;
 const now=sim.time,until=sim.secretSpliffUntil??0,cuts=[];
 if(until>now){for(const [start] of curve(sim.secretBonus??0))cuts.push(sim.secretSpliffAt+start);cuts.push(until);}
 const joints=cuts.filter(t=>t>now).sort((a,b)=>a-b);joints.push(Infinity);
 const altitude=tau=>{const end=now+tau;let y=height,v=up,t=now;
  for(const joint of joints){const t1=Math.min(joint,end),d=t1-t;if(d>0){const {g,k}=gravityPiece(sim,t);y+=v*d-g*d*d/2-k*d*d*d/6;v-=g*d+k*d*d/2;t=t1;}if(t>=end)break;}
  return y;
 };
 let lo=0,hi=1;while(altitude(hi)>0&&hi<64)hi*=2;
 for(let i=0;i<32;i++){const mid=(lo+hi)/2;if(altitude(mid)>0)lo=mid;else hi=mid;}
 return (lo+hi)/2;
}
export function collectSecretSpliff(sim,target=sim.hazards?.secretSpliff){
 if(sim.options?.rider==='BOSS'||!target||sim.secretSpliffCollected||!['riding','coasting'].includes(sim.phase))return false;
 const r=sim.rider,ground=sim.hazards?.skateHeight?.(r.x,r.z)??target.y;
 if(Math.hypot(r.x-target.x,r.z-target.z)>.95||Math.abs(ground+(r.height??0)+1.45-(target.y+1.45))>1)return false;
 sim.secretSpliffCollected=true;launchSecret(sim,ground,'spliff');return true;
}
export function launchSecret(sim,ground,kind='spliff'){
 const r=sim.rider;sim.secretEffect=kind;sim.secretSpliffAt=sim.time;sim.secretBonus=0;sim.secretSpliffUntil=sim.time+SECRET_SPLIFF_SECONDS;
 // A pickup launch is an explicit exception for eligible characters on every board; it does
 // not schedule a novice landing bail. Build 184 opens every trick for the effect.
 // Preserve approach direction, adding a gentle forward lift like a ramp exit.
 const speed=Math.hypot(r.vx,r.vz),launchSpeed=Math.max(4.5,speed+1.2),travel=speed>.2?Math.atan2(r.vz,r.vx):r.heading;
 r.vx=Math.cos(travel)*launchSpeed;r.vz=Math.sin(travel)*launchSpeed;
 r.airY=ground+Math.max(0,r.height??0);r.up=Math.max(2.8,Math.min(4.2,launchSpeed*.32),r.up??0);r.trick='secret-backflip';r.trickStart=sim.time;r.trickDuration=1.85;r.manual=false;r.pushStart=null;r.airStarted=sim.time;r.airSource='secret-spliff';r.ollieMustBail=false;r.bufferedTrick=null;r.grind=null;r.grindExit=null;
 return true;
}
