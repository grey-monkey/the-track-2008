// Build 184 Secret Spliff "trip": while the effect lasts every rider can do
// every trick on any board, a tap in mid-air takes another hit (three per
// spliff), smoke rings float above the footpath, and everything done goes
// into one Trip combo that pays out once gravity is back and the rider is on
// their wheels. A wipeout loses the Trip, like any combo.
import {canTrick} from './trick-rules.js';
import {addSecretSeconds} from './secret-spliff149.mjs';
export const SECRET_HITS=3,HIT_LIFT=3,HIT_MIN_HEIGHT=.5,SPLIFF_FLIP_SECONDS=.55;
export const RING_SECONDS=3,RING_POINTS=100,RING_REACH=1.25,BACKFLIP_POINTS=250,TRIP_MAX_MULTIPLIER=10;
// Distance along the footpath from the spliff, and ring centre height above the
// path. The first five trace the pickup launch (entries of 3-9 m/s); the last
// three sit where a low-gravity ollie, or an ollie and a hit, reaches.
export const RING_LAYOUT=Object.freeze([[9,4.8],[16,7.1],[23,8.0],[30,8.6],[37,7.4],[44,3.4],[51,4.4],[58,3.0]]);
// Height of the rider's middle above the board, used for ring contact.
const BODY=.95;

export function spliffActive(sim){return sim.secretEffect==='spliff'&&sim.secretSpliffUntil>sim.time;}
export function canTrickNow(sim,kind){return spliffActive(sim)||canTrick(sim.options.rider,sim.options.board,kind);}

export function addTripPoints(sim,name,points,counts=false){
 const c=sim.combo??={names:[],base:0,multiplier:0};
 c.trip=true;c.names.push(name);c.base+=points;c.landedAt=null;
 c.multiplier=counts?Math.min(TRIP_MAX_MULTIPLIER,c.multiplier+1):Math.max(1,c.multiplier);
}
export function startTrip(sim){
 sim.secretHits=SECRET_HITS;sim.secretRingsTaken={};sim.secretPuffs=[];sim.secretLastBody=null;
 addTripPoints(sim,'secret-backflip',BACKFLIP_POINTS,true);
}
// The Trip keeps going across landings until the effect is over.
export function tripHolds(sim){return !!sim.combo?.trip&&spliffActive(sim);}

// Tap (W on a keyboard) in mid-air: one more lift, three per spliff.
export function secretHit(sim,input={}){
 const r=sim.rider,pressed=!!input.push&&!r.hitHeld;r.hitHeld=!!input.push;
 if(!pressed||!spliffActive(sim)||!['riding','coasting'].includes(sim.phase)||r.holding||r.grind||(sim.secretHits??0)<=0||!((r.height??0)>HIT_MIN_HEIGHT))return false;
 r.up=Math.max(r.up??0,0)+HIT_LIFT;sim.secretHits--;
 (sim.secretPuffs??=[]).push({x:r.x,y:(r.groundY??sim.hazards?.skateHeight?.(r.x,r.z)??0)+r.height+1.45,z:r.z,heading:Math.atan2(r.vz,r.vx),vx:r.vx,vz:r.vz,time:sim.time});
 return true;
}

export function placeSmokeRings(rows,station,groundAt){
 const rings=[],first=rows[0].s,last=rows.at(-1).s;
 for(const side of [1,-1])for(const [distance,lift] of RING_LAYOUT){
  const s=station+side*distance;if(s<first||s>last)continue;
  const i=Math.max(1,rows.findIndex(p=>p.s>=s)),a=rows[i-1],b=rows[i],t=(s-a.s)/Math.max(1e-6,b.s-a.s);
  const x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t,dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1;
  rings.push({id:rings.length,x,y:groundAt(x,z)+lift,z,dx:dx/l*side,dz:dz/l*side,station:s});
 }
 return rings;
}
function distanceToSegment(p,a,b){
 const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,length=dx*dx+dy*dy+dz*dz;
 const t=length?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy+(p.z-a.z)*dz)/length)):0;
 return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy,p.z-a.z-t*dz);
}
// Each ring: +3 seconds of low gravity and +100 to the Trip.
export function collectSmokeRings(sim,rings=sim.hazards?.secretRings){
 const r=sim.rider,ground=r.groundY??sim.hazards?.skateHeight?.(r.x,r.z)??0;
 const body={x:r.x,y:ground+(r.height??0)+BODY,z:r.z},previous=sim.secretLastBody??body;sim.secretLastBody=body;
 if(!rings?.length||!spliffActive(sim)||!['riding','coasting'].includes(sim.phase))return 0;
 const taken=sim.secretRingsTaken??={};let count=0;
 for(const ring of rings){
  if(taken[ring.id]!=null||distanceToSegment(ring,previous,body)>RING_REACH)continue;
  taken[ring.id]=sim.time;count++;addSecretSeconds(sim,RING_SECONDS);addTripPoints(sim,'ring',RING_POINTS);
 }
 return count;
}
