// Build 184 Secret Spliff "trip": while the effect lasts every rider can do
// every trick on any board, a tap in mid-air takes another hit (three per
// spliff), smoke rings float above the footpath, and everything done goes
// into one Trip combo that pays out once gravity is back and the rider is on
// their wheels. A wipeout loses the Trip, like any combo.
import {canTrick} from './trick-rules.js';
import {addSecretSeconds,riderGravity,SECRET_SPLIFF_SECONDS} from './secret-spliff149.mjs';
export const SECRET_HITS=3,HIT_LIFT=3,HIT_MIN_HEIGHT=.5,SPLIFF_FLIP_SECONDS=.55;
export const RING_SECONDS=3,RING_POINTS=100,RING_REACH=1.25,BACKFLIP_POINTS=250,TRIP_MAX_MULTIPLIER=10;
// Two ring routes, one each way along the footpath from the spliff. Each is
// flown by a ghost rider with the real launch, gravity curve, air drag, the
// keyboard's air-steering strength and hits, and a ring is left wherever the
// ghost is every `every` seconds, tilted along its flight. So every ring is on
// a flight a player can fly. offset(d) is where the ghost aims, metres to the
// side of the path, d metres along it at the reference launch speed (the shape
// stretches with speed, so every flight comes home to the path); hits are
// seconds after pickup. The ghost takes each hit just after a ring, and that
// ring glows like an ember: fly through it, then tap. The rings are flown again from each pickup at that
// rider's own launch, so they suit a slow roll and a flat-out bomb alike.
export const RING_ROUTES=Object.freeze([
 // Forward, with the bend: a slalom either side of the path, then a hit for a hump.
 Object.freeze({side:1,name:'slalom',hits:[6.2],every:.85,offset:d=>d<10?0:d<52?2.6*Math.sin(2*Math.PI*(d-10)/21):0}),
 // The other way: big air. Two hits, high over the field in a wide sweep, then a long glide home.
 Object.freeze({side:-1,name:'big air',hits:[4,8.6],every:1,offset:d=>d<10?0:d<60?8*Math.sin(Math.PI*(d-10)/50):0}),
]);
export const GHOST_LAUNCH=7.2,GHOST_STEER=.7;
const GHOST_LOOK=6,DT=1/120,EMBER_TAP=.15;
// Height of the rider's middle above the board, used for ring contact.
const BODY=.95;

export function spliffActive(sim){return sim.secretEffect==='spliff'&&sim.secretSpliffUntil>sim.time;}
// Every trick is open to everyone while the spliff lasts, and down in The Canopy.
export function canTrickNow(sim,kind){return spliffActive(sim)||sim.area==='canopy'||canTrick(sim.options.rider,sim.options.board,kind);}

export function addTripPoints(sim,name,points,counts=false){
 const c=sim.combo??={names:[],base:0,multiplier:0};
 c.trip=true;c.names.push(name);c.base+=points;c.landedAt=null;
 c.multiplier=counts?Math.min(TRIP_MAX_MULTIPLIER,c.multiplier+1):Math.max(1,c.multiplier);
}
export function startTrip(sim){
 sim.secretHits=SECRET_HITS;sim.secretRingsTaken={};sim.secretPuffs=[];sim.secretLastBody=null;placeTripRings(sim);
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

// Position and direction of travel d metres along the path (clamped to its ends).
function along(rows,s){
 s=Math.max(rows[0].s,Math.min(rows.at(-1).s,s));let lo=1,hi=rows.length-1;while(lo<hi){const m=(lo+hi)>>1;if(rows[m].s<s)lo=m+1;else hi=m;}
 const a=rows[lo-1],b=rows[lo],t=(s-a.s)/Math.max(1e-6,b.s-a.s),dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1;
 return {s,x:a.x+dx*t,z:a.z+dz*t,tx:dx/l,tz:dz/l};
}
// The pickup launch (launchSecret) for a rider arriving at `entry` m/s.
export function spliffLaunch(entry){const speed=Math.max(4.5,entry+1.2);return {speed,up:Math.max(2.8,Math.min(4.2,speed*.32))};}
// launch: {x,z,y,vx,vz,up} where the flight starts; by default the reference
// launch straight along the path from the spliff.
export function flyRoute(rows,station,groundAt,route,launch=null){
 const side=route.side,start=along(rows,station),sim={time:0,secretSpliffAt:0,secretSpliffUntil:SECRET_SPLIFF_SECONDS,secretBonus:0,secretEffect:'spliff'};
 let {x,z,y,vx,vz,up}=launch??{x:start.x,z:start.z,y:groundAt(start.x,start.z),vx:start.tx*side*GHOST_LAUNCH,vz:start.tz*side*GHOST_LAUNCH,up:spliffLaunch(GHOST_LAUNCH-1.2).up},s=station;
 const scale=GHOST_LAUNCH/Math.max(2,Math.hypot(vx,vz)),look=GHOST_LOOK/scale;
 const rings=[],hits=[...route.hits];let next=1.1,hitAt=null,landed=null,t=0,top=0;
 while(t<45){
  t+=DT;sim.time=t;
  for(let k=0;k<2;k++){const p=along(rows,s);s+=(x-p.x)*p.tx+(z-p.z)*p.tz;}
  const d=(s-station)*side,aim=along(rows,s+side*look),off=route.offset((d+look)*scale);
  const tx=aim.x-aim.tz*side*off,tz=aim.z+aim.tx*side*off,want=Math.atan2(tz-z,tx-x),have=Math.atan2(vz,vx);
  const steer=Math.max(-GHOST_STEER,Math.min(GHOST_STEER,2*Math.atan2(Math.sin(want-have),Math.cos(want-have))));
  if(y-groundAt(x,z)>.05){const turn=steer*1.3*DT,c=Math.cos(turn),n=Math.sin(turn),ox=vx;vx=ox*c-vz*n;vz=ox*n+vz*c;}
  const sp=Math.hypot(vx,vz),loss=Math.min(sp,.007*sp*sp*DT);if(sp>0){vx-=vx/sp*loss;vz-=vz/sp*loss;}
  x+=vx*DT;z+=vz*DT;
  if(hitAt!=null&&t>=hitAt){hitAt=null;up=Math.max(up,0)+HIT_LIFT;}
  up-=riderGravity(sim)*DT;y+=up*DT;top=Math.max(top,y-groundAt(x,z));
  if(y<=groundAt(x,z)&&t>.3){landed={x,z,t,station:s,offset:0};break;}
  if(t>=next){const l=Math.hypot(vx,up,vz),hit=hits.length>0&&t>=hits[0];if(hit){hits.shift();hitAt=t+EMBER_TAP;}
   rings.push({x,y:y+BODY,z,dx:vx/l,dy:up/l,dz:vz/l,hit,route:route.name,time:t});addSecretSeconds(sim,RING_SECONDS);next+=route.every;}
 }
 if(landed){const p=along(rows,landed.station);landed.offset=Math.hypot(landed.x-p.x,landed.z-p.z);}
 // Keep the touchdown clear of rings.
 return {rings:rings.filter(r=>!landed||r.time<landed.t-.5),landed,top};
}
// launch: the rider's state just after pickup. The route the rider is heading
// along starts from it; the other starts at the spliff at the same speed.
export function placeSmokeRings(rows,station,groundAt,launch=null){
 const rings=[],start=along(rows,station),heading=launch?Math.sign((launch.vx*start.tx+launch.vz*start.tz)||1):0;
 for(const route of RING_ROUTES){
  let from=null;
  if(launch&&route.side===heading)from=launch;
  else if(launch){const speed=Math.hypot(launch.vx,launch.vz);from={x:start.x,z:start.z,y:groundAt(start.x,start.z),vx:start.tx*route.side*speed,vz:start.tz*route.side*speed,up:launch.up};}
  for(const ring of flyRoute(rows,station,groundAt,route,from).rings)rings.push({...ring,id:rings.length});
 }
 return rings;
}
// At pickup: lay this Trip's rings for this rider's launch (needs the plan the
// renderer leaves on the shared hazards: {rows,station,groundAt}).
export function placeTripRings(sim){
 const plan=sim.hazards?.secretRingPlan,r=sim.rider;if(!plan)return null;
 return sim.hazards.secretRings=placeSmokeRings(plan.rows,plan.station,plan.groundAt,{x:r.x,z:r.z,y:r.airY??plan.groundAt(r.x,r.z),vx:r.vx,vz:r.vz,up:r.up});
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
  // (A Hotbox ring left from an earlier jump is fading out and can't be caught.)
  if(taken[ring.id]!=null||ring.goneAt!=null||distanceToSegment(ring,previous,body)>RING_REACH)continue;
  taken[ring.id]=sim.time;count++;addSecretSeconds(sim,RING_SECONDS);addTripPoints(sim,'ring',RING_POINTS);
 }
 return count;
}
