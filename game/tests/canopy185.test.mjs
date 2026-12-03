import test from 'node:test';
import assert from 'node:assert/strict';
import {CanopyRoute} from '../source/canopy179/route.mjs';
import {CANOPY} from '../source/canopy179/layout.mjs';
import {Ride,STEP} from '../source/physics.js';
import {HazardWorld} from '../source/hazards.js';
import {SECRET_SPLIFF_SECONDS} from '../source/secret-spliff149.mjs';
import {canTrickNow,collectSmokeRings} from '../source/secret-trip184.mjs';
import {stepCanopy,hotbox,layHotboxRings,arrivalLaunch,LAP_POINTS,MIXTAPE_POINTS,HOTBOX_RINGS,HOTBOX_CAP,TUNNEL_ROOF,WALL_RAIL_ID} from '../source/canopy185/session.mjs';
import {roomImpulse,humLevel,LAMPS} from '../source/canopy185/room-sound.js';

const track=()=>{const h=new HazardWorld({solids:[],drains:[],covers:[]});h.skateHeight=()=>0;h.rideable=h.asphalt=()=>true;return h;};
function below(rider='DOG',board='LONGBOARD',speed=3){const h=track(),route=new CanopyRoute(h),sim=route.attach(h.attach(new Ride({rider,board})));sim.release();route.advance(1,sim);route.place(sim,'canopy',speed);return {route,sim};}
// Lit: the Secret Spliff, `age` seconds in, still in its 15% hold.
function light(sim,age=6,hits=0){Object.assign(sim,{secretEffect:'spliff',secretSpliffAt:sim.time-age,secretBonus:12,secretSpliffUntil:sim.time-age+SECRET_SPLIFF_SECONDS+12,secretHits:hits,secretRingsTaken:{},secretPuffs:[]});return sim;}
const place=(sim,a,rad,speed,turn=1,out=0)=>{const h=a+turn*Math.PI/2-turn*out;Object.assign(sim.rider,{x:600+Math.cos(a)*rad,z:600+Math.sin(a)*rad,heading:h,vx:Math.cos(h)*speed,vz:Math.sin(h)*speed});};
const radius=r=>Math.hypot(r.x-CANOPY.x,r.z-CANOPY.z);
const BOARDS=[['DOG','LONGBOARD'],['BLACK','HANDMEDOWN'],['BOSS','CRUISER'],['SALLY','STREET']];

test('Build 185: every rider can do every trick on any board in The Canopy, and only there',()=>{
 for(const [rider,board] of [['BOSS','LONGBOARD'],['DOG','LONGBOARD'],['BOSS','CRUISER']]){
  const {route,sim}=below(rider,board);
  for(const kind of ['ollie','kickflip','shoveit','manual','grind'])assert.equal(canTrickNow(sim,kind),true,`${rider} ${kind} below`);
  route.place(sim,'track',2);
  assert.equal(canTrickNow(sim,'kickflip'),false,`${rider} on ${board} back on the track`);
 }
});

// Approach the wall rolling at `from` metres out, `deg` degrees outward from
// the tangent, ollie and hold grind (for `hold` seconds once on the ledge),
// and keep the balance; once off it, steer round the room like a player would.
function wallRun(rider,board,speed,from,deg,{a0=-2.4,turn=1,seconds=12,hold=2}={}){
 const {sim}=below(rider,board,0);place(sim,a0,from,speed,turn,deg*Math.PI/180);
 assert.equal(sim.ollie(),true);let caught=null,left=null,s0=null,metres=0;
 for(let n=0;n<120*seconds&&sim.phase==='coasting';n++){
  const r=sim.rider,input={grind:caught==null||left==null&&sim.time-caught<hold};
  if(left!=null&&!r.grind){const a=Math.atan2(r.z-600,r.x-600),dir=Math.sign((r.x-600)*r.vz-(r.z-600)*r.vx)||1,want=a+dir*Math.PI/2+dir*Math.max(-.6,Math.min(.6,(radius(r)-8)*.35)),miss=want-Math.atan2(r.vz,r.vx);input.steer=Math.max(-1,Math.min(1,2.5*Math.atan2(Math.sin(miss),Math.cos(miss))));}
  if(r.grind){input.steer=Math.max(-1,Math.min(1,-r.grind.balance*3));s0??=r.grind.s;metres=Math.abs(r.grind.s-s0);}
  sim.step(input);if(sim.rider.grind&&caught==null)caught=sim.time;if(caught!=null&&!sim.rider.grind&&left==null)left=sim.time;if(left!=null&&sim.rider.height===0&&sim.time-left>1)break;
 }
 return {sim,caught,left,metres};
}
test('Build 185: the round wall is a grind ledge an ollie snaps onto, from straight along it or angled in, at any speed',()=>{
 for(const [rider,board] of BOARDS)for(const speed of [3,5,7])for(const [from,deg] of [[9.9,0],[9.6,15],[speed<4?9.9:9.0,30]]){
  const {sim,caught,metres}=wallRun(rider,board,speed,from,deg),label=`${rider} ${board} ${speed} m/s from ${from} m at ${deg} degrees`;
  assert.ok(caught!=null,label+': caught the ledge');assert.ok(metres>3,label+': ground along it');
  assert.equal(sim.phase,'coasting',label+': rode away');assert.ok(radius(sim.rider)<CANOPY.radius-.2,label+': back in the room');
  assert.ok(sim.combo?.sesh&&sim.combo.names.some(n=>n==='fiftyfifty'||n==='boardslide'),label+': the grind is in the Sesh');
 }
 // A slow, steep jump from the middle of the room is not a grind.
 const {caught}=wallRun('DOG','LONGBOARD',3,6,30);assert.equal(caught,null);
});
test('Build 185: grinding off either end of the ledge drops the rider into the room, clear of the tunnel walls',()=>{
 const end=Math.PI/2-.5,start=Math.PI/2+.5;
 for(const [rider,board] of [['DOG','LONGBOARD'],['SALLY','STREET']]){
  // Anticlockwise up to the end beside the tunnel mouth, and clockwise to the other.
  for(const [a0,turn] of [[end-1.1,1],[start+1.1,-1]]){
   const {sim,caught,left}=wallRun(rider,board,5.5,9.9,0,{a0,turn,seconds:8,hold:Infinity});
   assert.ok(caught!=null&&left!=null,`${rider} grinds to the end`);
   assert.equal(sim.phase,'coasting',`${rider}: no crash at the rail end (${sim.stats.crashReason??''})`);
   assert.ok(radius(sim.rider)<CANOPY.radius-.3,`${rider}: inside the room`);assert.ok(sim.rider.z<609.5||Math.abs(sim.rider.x-600)>2,`${rider}: not in the tunnel walls`);
   assert.equal(sim.hazards.grindRails[0].id,WALL_RAIL_ID);
  }
 }
});

const lapAround=(sim,from=0,to=Math.PI*2+.05,rad=6)=>{for(let a=from;a<=to;a+=.05){Object.assign(sim.rider,{x:600+Math.cos(a)*rad,z:600+Math.sin(a)*rad});stepCanopy(sim,STEP);}};
test('Build 185: each full lap of the table adds 150 to one Sesh and bumps its multiplier; cutting across the middle does not count',()=>{
 const {sim}=below();lapAround(sim);
 assert.equal(sim.seshLaps,1);assert.deepEqual([sim.combo.names,sim.combo.base,sim.combo.multiplier,sim.combo.sesh],[['lap'],LAP_POINTS,1,true]);
 lapAround(sim,Math.PI*2+.05,Math.PI*4+.1);assert.equal(sim.seshLaps,2);assert.equal(sim.combo.base,2*LAP_POINTS);assert.equal(sim.combo.multiplier,2);
 // Most of a lap, then straight through the middle: no lap, and the count starts again.
 const other=below().sim;lapAround(other,0,5);for(let k=0;k<40;k++){Object.assign(other.rider,{x:600.3,z:600.2});stepCanopy(other,STEP);}lapAround(other,5,6.3);
 assert.equal(other.seshLaps??0,0);assert.equal(other.combo,null);
 // Either way round counts.
 const back=below().sim;lapAround(back,0,0);for(let a=0;a>=-Math.PI*2-.05;a-=.05){Object.assign(back.rider,{x:600+Math.cos(a)*6,z:600+Math.sin(a)*6});stepCanopy(back,STEP);}assert.equal(back.seshLaps,1);
});
test('Build 185: the Sesh holds across landings in the room, pays when the rider rolls back up the tunnel, and a wipeout loses it',()=>{
 const {route,sim}=below('SALLY','STREET',4);place(sim,0,6,4);
 assert.equal(sim.ollie(),true);for(let n=0;n<120*2;n++)sim.step({});
 assert.ok(sim.combo?.sesh,'still held after landing');assert.equal(sim.score,0);
 lapAround(sim);const value=Math.round(sim.combo.base)*sim.combo.multiplier;assert.ok(value>=(50+LAP_POINTS)*2);
 route.place(sim,'track',2);for(let n=0;n<120;n++)sim.step({});
 assert.equal(sim.combo,null);assert.equal(sim.score,value);assert.equal(sim.lastCombo.value,value);
 const lost=below('DOG','LONGBOARD',3).sim;lapAround(lost);lost.crash('TEST');
 assert.equal(lost.combo,null);assert.equal(lost.lastCombo.failed,true);assert.equal(lost.score,0);
});
test('Build 185: finding the Secret Mixtape adds 500 to the Sesh',()=>{
 const {route,sim}=below();let found=0;route.callbacks.onReward=()=>found++;
 for(let a=0;a<Math.PI*2+.2;a+=.04){const old={x:sim.rider.x,z:sim.rider.z};Object.assign(sim.rider,{x:600+Math.cos(a)*5,z:600+Math.sin(a)*5,vx:0,vz:.1});route.afterStep(sim,old,STEP);}
 assert.equal(found,1);assert.ok(sim.combo.names.includes('mixtape'));assert.ok(sim.combo.base>=MIXTAPE_POINTS);
});

test('Build 185 Hotbox: only with the spliff lit; rings wait past the arrival, and each jump lays the ones still to catch',()=>{
 const plain=below().sim;assert.equal(hotbox(plain),false);assert.deepEqual(plain.hazards.secretRings,[]);
 for(const [rider,board] of BOARDS){
  const h=track(),route=new CanopyRoute(h),sim=light(route.attach(h.attach(new Ride({rider,board}))));sim.release();route.advance(1,sim);route.place(sim,'canopy',3);
  assert.equal(hotbox(sim),true);const first=sim.hazards.secretRings;assert.ok(first.length>=3,`${board}: rings after the arrival`);
  for(const g of first)assert.ok(radius(g)>4&&radius(g)<CANOPY.radius-.8&&g.y>1&&g.y<HOTBOX_CAP+1,`${board}: ring inside the room`);
  const s=3,a=Math.PI/2-1.2*s/7.8;assert.ok(Math.hypot(first[0].x-arrivalLaunch(s,board).x,first[0].z-arrivalLaunch(s,board).z)<3);void a;
  // A jump elsewhere: the old rings fade (and can't be caught), new ones are laid ahead.
  place(sim,-1,6,3.5);assert.equal(sim.ollie(),true);
  const laid=sim.hazards.secretRings,old=laid.filter(g=>first.includes(g)),fresh=laid.filter(g=>!first.includes(g));
  assert.ok(old.every(g=>g.goneAt===sim.time));assert.ok(fresh.length>=3&&fresh.every(g=>g.laidAt===sim.time&&g.goneAt==null));
  sim.secretLastBody=null;Object.assign(sim.rider,{x:old[0].x,z:old[0].z,height:old[0].y-.95});assert.equal(collectSmokeRings(sim),0);
 }
});
// A player stand-in: ollie whenever on the ground, steer at keyboard strength
// at the next ring, tap just after a glowing one.
function flyHotbox(rider,board,{hits=0,steerMax=.7}={}){
 const h=track(),route=new CanopyRoute(h),sim=light(route.attach(h.attach(new Ride({rider,board}))),6,hits);sim.release();route.advance(1,sim);route.place(sim,'canopy',3);
 const s=3,a0=Math.PI/2-1.2*s/7.8;place(sim,a0,7.8,s,-1);
 const turn=v=>Math.atan2(Math.sin(v),Math.cos(v)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));let tapAt=null,ember=null,near=99,top=0,maxRadius=0;
 for(let n=0;n<120*40&&sim.phase==='coasting'&&Object.keys(sim.secretRingsTaken).length<HOTBOX_RINGS;n++){
  const r=sim.rider,taken=sim.secretRingsTaken,rings=sim.hazards.secretRings.filter(g=>g.goneAt==null&&taken[g.id]==null).sort((p,q)=>p.time-q.time),air=r.height>0||r.up>0,input={};
  if(!air){tapAt=null;sim.ollie();}
  const vel=Math.atan2(r.vz,r.vx),next=rings.find(g=>(g.x-r.x)*r.vx+(g.z-r.z)*r.vz>-.3);
  if(next)input.steer=clamp(2.5*turn(Math.atan2(next.z-r.z,next.x-r.x)-vel),-steerMax,steerMax);
  else{const a=Math.atan2(r.z-600,r.x-600);input.steer=clamp(2.5*turn(a-Math.PI/2+clamp((radius(r)-7)*.35,-.6,.6)*-1-vel),-steerMax,steerMax);}
  if(air){
   if(tapAt==null&&sim.hazards.secretRings.some(g=>g.hit&&taken[g.id]!=null&&sim.time-taken[g.id]<.01))tapAt=sim.time+.12;
   const e=rings.find(g=>g.hit);if(e!==ember){ember=e;near=99;}
   if(ember){const d=Math.hypot(ember.x-r.x,ember.y-(r.airY??r.height)-.95,ember.z-r.z);if(d>near+.02&&d<3&&tapAt==null)tapAt=sim.time+.12;near=Math.min(near,d);}
   if(tapAt!=null&&sim.time>=tapAt){input.push=true;tapAt=null;ember=null;}
  }
  sim.step(input);top=Math.max(top,Number.isFinite(sim.rider.airY)?sim.rider.airY:0);maxRadius=Math.max(maxRadius,radius(sim.rider));
 }
 return {sim,caught:Object.keys(sim.secretRingsTaken).length,top,maxRadius};
}
test('Build 185 Hotbox: twelve rings a player can fly on every board, with or without hits left; the smoke keeps the float in the room',()=>{
 for(const [rider,board] of BOARDS)for(const options of [{hits:0},{hits:3},{hits:0,steerMax:.5}]){
  const {sim,caught,top,maxRadius}=flyHotbox(rider,board,options),label=`${rider} ${board} ${JSON.stringify(options)}`;
  assert.ok(caught>=HOTBOX_RINGS-2,`${label}: caught ${caught} of ${HOTBOX_RINGS}`);
  assert.equal(sim.phase,'coasting',label);assert.ok(top<=HOTBOX_CAP+.05,`${label}: under the smoke (${top.toFixed(2)})`);assert.ok(maxRadius<CANOPY.radius,label);
  assert.ok(sim.combo?.trip&&sim.combo?.sesh,`${label}: one Hotbox combo`);
 }
 // No more than twelve, however many jumps.
 const {sim}=flyHotbox('SALLY','STREET',{hits:3});for(let k=0;k<6;k++){place(sim,k,6,3.5);sim.rider.height=0;sim.rider.up=0;sim.ollie();}
 assert.equal(sim.hazards.secretRings.filter(g=>g.goneAt==null&&sim.secretRingsTaken[g.id]==null).length,0);
});
test('Build 185 Hotbox: a rider floating at the wall is turned back into the room and stopped under the smoke',()=>{
 for(const [rider,board] of BOARDS){
  const {sim}=below(rider,board,0);light(sim,6,3);place(sim,-.7,8,6,1,.5);assert.equal(sim.ollie(),true);
  // Two hits on the way up; the check runs until just after touchdown.
  let top=0,far=0,down=null;for(let n=0;n<120*8&&sim.phase==='coasting'&&(down==null||sim.time-down<.3);n++){sim.step(n===60||n===180?{push:true}:{});top=Math.max(top,sim.rider.airY??0);far=Math.max(far,radius(sim.rider));if(n>120&&sim.rider.height===0)down??=sim.time;}
  assert.ok(down!=null,`${rider}: came down`);
  assert.equal(sim.phase,'coasting',`${rider}: ${sim.stats.crashReason??''}`);assert.ok(far<CANOPY.radius-.25,`${rider}: stayed in (${far.toFixed(2)})`);assert.ok(top<=HOTBOX_CAP+.05);
 }
 // A jump inside the tunnel tops out under its roof and carries on up the passage.
 for(const [rider,board] of [['DOG','LONGBOARD'],['SALLY','STREET']]){
  const {sim}=below(rider,board,0);light(sim,6,3);Object.assign(sim.rider,{x:600,z:610.6,heading:Math.PI/2,vx:0,vz:2.2});assert.equal(sim.ollie(),true);
  let top=0,lastZ=sim.rider.z,forward=true;for(let n=0;n<120;n++){sim.step({});top=Math.max(top,sim.rider.airY??0);forward&&=sim.rider.z>=lastZ;lastZ=sim.rider.z;}
  assert.equal(sim.phase,'coasting');assert.ok(forward,`${rider}: never pulled back into the room`);assert.ok(top<=TUNNEL_ROOF+.05);
 }
});
test('Build 185 room sound: a second of concrete reverb at unit energy, and a lamp hum heard only near the lamps',()=>{
 for(const channel of roomImpulse(48000)){assert.equal(channel.length,Math.round(48000*1.15));const e=channel.reduce((s,v)=>s+v*v,0);assert.ok(Math.abs(e-1)<1e-3);assert.ok(channel.every(Number.isFinite));}
 assert.equal(LAMPS.length,11);assert.ok(LAMPS.every(p=>Math.abs(Math.hypot(p.x-600,p.z-600)-10.62)<1e-9&&!(p.z>609&&Math.abs(p.x-600)<2)));
 assert.ok(humLevel(LAMPS[0].x-.3,LAMPS[0].z)>.015);assert.ok(humLevel(600,600)<.001);
});
