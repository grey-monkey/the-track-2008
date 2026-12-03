// Build 185 Canopy session. Down in The Canopy every rider can do every trick
// on any board, the knee-high wall is a ledge to grind, and everything done
// there goes into one "Sesh" combo: each full lap around the table adds to it
// and bumps the multiplier. The Sesh pays out when the rider rolls back up the
// tunnel; a wipeout loses it. Arrive with the Secret Spliff still lit and it is
// a Hotbox: the room fills with smoke, each jump blows smoke rings out ahead
// around the umbrella, and the smoke keeps a floating rider inside the room.
import {CANOPY} from '../canopy179/layout.mjs';
import {spliffActive,HIT_LIFT,RING_SECONDS} from '../secret-trip184.mjs';
import {riderGravity,addSecretSeconds} from '../secret-spliff149.mjs';
export const LAP_POINTS=150,MIXTAPE_POINTS=500,SESH_MAX_MULTIPLIER=10;
export const WALL_RAIL_ID='canopy-wall',WALL_REACH=.45;
// Twelve Hotbox rings in all; each ollie lays the ones still to catch.
export const HOTBOX_RINGS=12,HOTBOX_EVERY=.7,HOTBOX_FIRST=.55;
// The smoke's ceiling (feet height) and how close to the wall a floating rider may drift.
export const HOTBOX_CEILING=4.6,HOTBOX_CAP=5.4;
// The tunnel mouth (metres out from the middle, on the tunnel side) and the
// height a jump inside the passage tops out at, under its low roof.
export const MOUTH=9.55,TUNNEL_ROOF=.8;
const TAU=Math.PI*2,turn=a=>Math.atan2(Math.sin(a),Math.cos(a)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),BODY=.95,DT=1/120;
export const OLLIE_UP=Object.freeze({LONGBOARD:2.15,HANDMEDOWN:2.25,CRUISER:2.55,STREET:2.75});

export function inCanopy(sim){return sim?.area==='canopy';}
export function hotbox(sim){return inCanopy(sim)&&spliffActive(sim);}
// The Sesh keeps going across landings until the rider leaves the room.
export function seshHolds(sim){return !!sim.combo?.sesh&&inCanopy(sim);}

export function addSeshPoints(sim,name,points,counts=true){
 const r=sim.rider,c=sim.combo??={names:[],base:0,multiplier:0,trip:spliffActive(sim)};
 c.sesh=true;c.names.push(name);c.base+=points;
 c.multiplier=counts?Math.min(SESH_MAX_MULTIPLIER,c.multiplier+1):Math.max(1,c.multiplier);
 // On the ground the Sesh is ready to bank as soon as the rider leaves; in the
 // air or on the ledge, the landing marks it.
 c.landedAt=!(r.height>0)&&!(r.up>0)&&!r.grind?sim.time:null;
}

// The wall cap as a grind line: the top of the knee-high wall, all the way round
// except a few metres either side of the tunnel mouth. Points run anticlockwise
// seen from above, so the inside of the room is the rail's "street side" and
// every exit drops back into the room. Running off either end kicks the rider
// out about 30 degrees into the room (endKick), clear of the passage walls; letting
// go anywhere else turns the rider about 20 degrees into the room (exitKick).
export function wallRail(){
 const R=CANOPY.radius,from=Math.PI/2+.5,to=Math.PI/2-.5+TAU,count=Math.ceil((to-from)*R/.25),points=[];let length=0;
 for(let i=0;i<=count;i++){const a=from+(to-from)*i/count,x=CANOPY.x+Math.cos(a)*R,z=CANOPY.z+Math.sin(a)*R,last=points.at(-1);if(last)length+=Math.hypot(x-last.x,z-last.z);points.push({x,y:CANOPY.wallHeight,z,s:length});}
 // A THPS-style snap: an ollie beside the wall catches the ledge even though it
 // is taller than the ollie, rising or falling, within reach below its cap.
 return {id:WALL_RAIL_ID,points,length,streetSide:1,reach:WALL_REACH,glide:.16,entryAssist:{radius:.9,auto:.75,angle:40},exitClearance:.3,exitUp:.8,endKick:.5,exitKick:.35};
}

// The smoke's ceiling, shared by the rider (stepCanopy) and the ghost below.
function smokeCeiling(feet,up,dt){
 if(feet>HOTBOX_CEILING&&up>0)up=Math.max(0,up-(feet-HOTBOX_CEILING)*9*dt-up*2.5*dt);
 return feet>HOTBOX_CAP?Math.min(0,up):up;
}
// A ghost flies a launch around the umbrella, the way the footpath routes are
// flown: the real gravity of this spliff, air drag, keyboard air steering that
// holds the circle it started on (4.5 to 8.5 m out), the smoke ceiling, and a
// hit just after a glowing ring while the rider has hits left. A ring is left
// wherever it is every HOTBOX_EVERY seconds, tilted along the flight.
export function flyHotbox(sim,launch,count,hitsLeft=0){
 const clock={time:sim.time,secretEffect:'spliff',secretSpliffAt:sim.secretSpliffAt,secretSpliffUntil:sim.secretSpliffUntil,secretBonus:sim.secretBonus??0};
 let {x,z,y,vx,vz,up}=launch;
 const R=clamp(Math.hypot(x-CANOPY.x,z-CANOPY.z),4.5,8.5),dir=Math.sign((x-CANOPY.x)*vz-(z-CANOPY.z)*vx)||-1;
 const hits=[1.5,4.2].slice(0,Math.max(0,Math.min(2,hitsLeft))),rings=[];let next=HOTBOX_FIRST,hitAt=null,t=0,landed=null;
 while(t<20&&rings.length<count){
  t+=DT;clock.time=sim.time+t;
  const a=Math.atan2(z-CANOPY.z,x-CANOPY.x),rad=Math.hypot(x-CANOPY.x,z-CANOPY.z),want=a+dir*Math.PI/2+dir*clamp((rad-R)*.35,-.6,.6);
  const steer=clamp(2.5*turn(want-Math.atan2(vz,vx)),-.7,.7),c=Math.cos(steer*1.3*DT),n=Math.sin(steer*1.3*DT),ox=vx;vx=ox*c-vz*n;vz=ox*n+vz*c;
  const sp=Math.hypot(vx,vz),loss=Math.min(sp,.007*sp*sp*DT);if(sp>0){vx-=vx/sp*loss;vz-=vz/sp*loss;}
  x+=vx*DT;z+=vz*DT;
  if(hitAt!=null&&t>=hitAt){hitAt=null;up=Math.max(up,0)+HIT_LIFT;}
  up=smokeCeiling(y,up,DT);up-=riderGravity(clock)*DT;y=Math.min(HOTBOX_CAP,y+up*DT);
  if(y<=0&&t>.3){landed=t;break;}
  if(t>=next){const l=Math.hypot(vx,up,vz),hit=hits.length>0&&t>=hits[0];if(hit){hits.shift();hitAt=t+.15;}
   rings.push({x,y:y+BODY,z,dx:vx/l,dy:up/l,dz:vz/l,hit,route:'hotbox',time:t});addSecretSeconds(clock,RING_SECONDS);next+=HOTBOX_EVERY;}
 }
 return rings.filter(r=>landed==null||r.time<landed-.4);
}
// Lay the Hotbox rings still to catch, ahead of this launch (by default the
// rider's own, called as they ollie). Rings left from the last jump fade away;
// caught ones stay a moment for their burst.
export function layHotboxRings(sim,launch=null){
 const h=sim.hazards;if(!h)return null;
 if(!hotbox(sim)){h.secretRings=[];return h.secretRings;}
 const r=sim.rider,taken=sim.secretRingsTaken??={},caught=Object.keys(taken).filter(k=>k[0]==='h').length,left=HOTBOX_RINGS-caught;
 const from=launch??{x:r.x,z:r.z,y:Number.isFinite(r.airY)?r.airY:(r.groundY??0)+(r.height??0),vx:r.vx,vz:r.vz,up:r.up};
 const serial=sim.hotboxSerial=(sim.hotboxSerial??0)+1,old=(h.secretRings??[]).filter(g=>g.route==='hotbox'&&(taken[g.id]!=null?sim.time-taken[g.id]<1:g.goneAt==null||sim.time-g.goneAt<.5));
 for(const g of old)if(taken[g.id]==null)g.goneAt??=sim.time;
 const fresh=left>0?flyHotbox(sim,from,left,sim.secretHits??0).map((g,k)=>({...g,id:'h'+serial+'.'+k,k,laidAt:sim.time})):[];
 return h.secretRings=[...old,...fresh];
}
// Coming out of the tunnel lit: the first rings are laid for an ollie right
// where the arrival hands back control (route.mjs: radius 7.8, tangent heading).
export function arrivalLaunch(speed,board){
 const s=clamp(speed,2.5,3.4),a=Math.PI/2-1.2*s/7.8,h=a-Math.PI/2;
 return {x:CANOPY.x+Math.cos(a)*7.8,z:CANOPY.z+Math.sin(a)*7.8,y:0,vx:Math.cos(h)*s,vz:Math.sin(h)*s,up:OLLIE_UP[board]??2.15};
}

// Once per physics step in the Canopy: count laps for the Sesh and, for a
// floating rider, keep them in the room.
export function stepCanopy(sim,dt){
 if(!inCanopy(sim))return 0;
 const r=sim.rider,lap=sim.seshLap??={last:null,progress:0,center:0};
 if(!['riding','coasting'].includes(sim.phase)){lap.last=null;return 0;}
 const x=r.x-CANOPY.x,z=r.z-CANOPY.z,rad=Math.hypot(x,z);let laps=0;
 if(rad<1.9){lap.center+=dt;lap.last=null;if(lap.center>.2)lap.progress=0;}
 else{
  lap.center=0;const a=Math.atan2(z,x);
  if(lap.last!=null){const d=turn(a-lap.last);if(Math.abs(d)<.2)lap.progress+=d;}
  lap.last=a;
  // A lap is a full turn around the table either way; rocking back undoes it.
  if(Math.abs(lap.progress)>=TAU){lap.progress-=Math.sign(lap.progress)*TAU;sim.seshLaps=(sim.seshLaps??0)+1;addSeshPoints(sim,'lap',LAP_POINTS);laps=1;}
 }
 const feet=Number.isFinite(r.airY)?r.airY:(r.groundY??0)+(r.height??0);
 if(!r.grind&&r.height>0){
  if(Math.abs(x)<CANOPY.gap&&z>MOUTH){
   // In the passage: a jump stops under the tunnel roof.
   if(feet>TUNNEL_ROOF){r.up=Math.min(0,r.up);if(Number.isFinite(r.airY)){r.airY=TUNNEL_ROOF;r.height=TUNNEL_ROOF-(r.groundY??0);}}
  }else{
  // Above the wall cap, the dark beyond the wall turns a drifting rider back,
  // and a floating rider is kept out of the tunnel mouth (its low side walls).
  const limit=z>8.5&&Math.abs(x)<2.6?MOUTH:CANOPY.radius-.3;
  if(feet>CANOPY.wallHeight+.12&&rad>limit){const nx=x/rad,nz=z/rad,out=r.vx*nx+r.vz*nz;if(out>0){r.vx-=1.7*out*nx;r.vz-=1.7*out*nz;}r.x=CANOPY.x+nx*limit;r.z=CANOPY.z+nz*limit;}
  }
  // The smoke hangs under the roof of the dark: a float slows and stops there.
  r.up=smokeCeiling(feet,r.up,dt);
  if(feet>HOTBOX_CAP&&Number.isFinite(r.airY)){r.airY=HOTBOX_CAP;r.height=HOTBOX_CAP-(r.groundY??0);}
 }
 return laps;
}
export {BODY};
