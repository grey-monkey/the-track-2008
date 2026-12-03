import test from 'node:test';
import assert from 'node:assert/strict';
import {Ride} from '../source/physics.js';
import {riderGravity,flightTimeRemaining,SECRET_SPLIFF_SECONDS,SECRET_LOW_UNTIL} from '../source/secret-spliff149.mjs';
import {flyRoute,spliffLaunch,RING_ROUTES,collectSmokeRings,secretHit,spliffActive,SECRET_HITS,HIT_LIFT,RING_SECONDS,RING_POINTS,BACKFLIP_POINTS,TRIP_MAX_MULTIPLIER} from '../source/secret-trip184.mjs';

// A flat, fully paved world with the spliff at the origin and no smoke rings.
function ride(rider='DOG',board='LONGBOARD',rings=[]){
 const s=new Ride({rider,board,start:500});s.release();
 s.hazards={skateHeight:()=>0,rideable:()=>true,tick(){},riding(){},crashed(){},secretSpliff:{x:0,y:0,z:0},secretRings:rings};
 Object.assign(s.rider,{x:0,z:0,vx:2,vz:0,heading:0});return s;
}
const stepUntil=(s,done,limit=60,input={})=>{for(let i=0;i<limit*120&&!done(s);i++)s.step(input);};
const grounded=s=>s.rider.height===0&&s.rider.up<=0;

test('Dog on a longboard can ollie and flip only while the spliff lasts', () => {
 const before=ride();Object.assign(before.rider,{x:40});
 assert.equal(before.ollie(),false);assert.equal(before.performTrick('kickflip'),false);
 const s=ride();s.step();assert(spliffActive(s));
 assert.equal(s.performTrick('kickflip'),false,'not during the pickup backflip');
 stepUntil(s,x=>x.time-x.rider.trickStart>x.rider.trickDuration);
 assert.equal(s.performTrick('kickflip'),true,'a flip in the launch float');
 assert.equal(s.performTrick('shoveit'),false,'the first flip finishes before the next');
 stepUntil(s,x=>x.time-x.rider.trickStart>x.rider.trickDuration);
 assert.equal(s.performTrick('shoveit'),true);assert(s.rider.trickDuration<=.55);
 stepUntil(s,grounded);stepUntil(s,x=>x.rider.trick==null,2);
 assert.equal(s.ollie(),true,'Dog ollies a longboard');
 assert(flightTimeRemaining(s)>2.5,'a 15% gravity ollie floats');
 s.time=s.secretSpliffUntil+1;stepUntil(s,grounded);stepUntil(s,x=>x.rider.trick==null,2);
 assert.equal(s.ollie(),false,'back to normal once it wears off');
});

test('one Trip combo holds across landings and pays once gravity is back', () => {
 const s=ride();s.step();
 assert.equal(s.combo.trip,true);assert.equal(s.combo.base,BACKFLIP_POINTS);assert.equal(s.combo.multiplier,1);
 stepUntil(s,grounded);stepUntil(s,()=>false,2);
 assert.equal(s.score,0,'no payout while the effect lasts');assert(s.combo?.trip);
 s.ollie();const base=s.combo.base,multiplier=s.combo.multiplier;assert.equal(multiplier,2);
 stepUntil(s,x=>!spliffActive(x)&&grounded(x)&&x.combo==null,60);
 assert.equal(s.score,base*multiplier);assert.equal(s.lastCombo.trip,true);assert.equal(s.lastCombo.value,base*multiplier);
});

test('a wipeout loses the Trip', () => {
 const s=ride();s.step();stepUntil(s,grounded);
 s.crash('CURB',3);assert.equal(s.combo,null);assert.equal(s.lastCombo.failed,true);assert.equal(s.score,0);
});

test('the Trip multiplier stops at ten', () => {
 const s=ride();s.step();
 for(let i=0;i<20;i++)s.addTrick('ollie');
 assert.equal(s.combo.multiplier,TRIP_MAX_MULTIPLIER);
 const plain=ride();Object.assign(plain.rider,{x:40});for(let i=0;i<12;i++)plain.addTrick('ollie');assert.equal(plain.combo.multiplier,12);
});

test('another hit: one lift per tap in mid-air, three per spliff', () => {
 const s=ride();s.step();stepUntil(s,x=>x.rider.height>1);
 assert.equal(s.secretHits,SECRET_HITS);
 const up=s.rider.up;assert(secretHit(s,{push:true}));assert(Math.abs(s.rider.up-(Math.max(up,0)+HIT_LIFT))<1e-9);
 assert(!secretHit(s,{push:true}),'holding W is one hit');
 secretHit(s,{});assert(secretHit(s,{push:true}));secretHit(s,{});assert(secretHit(s,{push:true}));secretHit(s,{});
 assert.equal(s.secretHits,0);assert(!secretHit(s,{push:true}),'three per spliff');assert.equal(s.secretPuffs.length,3);
 const ground=ride();ground.step();stepUntil(ground,grounded);ground.step({});assert(!secretHit(ground,{push:true}),'a tap on the ground is a push');
 const plain=ride();Object.assign(plain.rider,{x:40,height:3,airY:3,up:1});plain.step({});assert(!secretHit(plain,{push:true}),'no hits without the spliff');
 // Tap input reaches the hit through the ride step.
 const tap=ride();tap.step();stepUntil(tap,x=>x.rider.height>1);tap.step({});const before=tap.rider.up;tap.step({push:true});assert(tap.rider.up>before+2.5);
});

// A straight footpath along x with the spliff at station 200.
const PATH=[];for(let i=0;i<=400;i++)PATH.push({s:i,x:i,z:0});
const launchAt=(route,entry)=>{const l=spliffLaunch(entry);return {x:200,z:0,y:0,vx:route.side*l.speed,vz:0,up:l.up};};

test('both smoke-ring routes are flown flights that come home to the path', () => {
 for(const route of RING_ROUTES)for(const entry of [3,6,10]){
  const {rings,landed,top}=flyRoute(PATH,200,()=>0,route,launchAt(route,entry)),label=route.name+' at '+entry;
  assert(landed,label+' lands');assert(Math.abs(landed.z)<1,label+' lands on the path');
  assert(rings.length>=10,label+' has a run of rings');
  for(const r of rings){assert(Math.abs(Math.hypot(r.dx,r.dy,r.dz)-1)<1e-9);assert(Math.sign(r.x-200)===route.side,label+' heads its own way');assert(r.y>1);assert(r.time<landed.t-.5,'clear of the touchdown');}
  assert.equal(rings.filter(r=>r.hit).length,route.hits.length,label+': one glowing ring per hit');
  const ys=rings.map(r=>r.y),zs=rings.map(r=>r.z);assert(Math.max(...ys)-Math.min(...ys)>3,label+' climbs and falls');
  if(route.name==='slalom'){assert(Math.max(...zs)>.8&&Math.min(...zs)<-.8,label+' weaves both sides of the path');}
  else{assert(Math.max(...zs.map(Math.abs))>5,label+' sweeps out over the field');assert(top>9,label+' goes high');}
 }
});

// A rider on the straight path with the renderer's plan on the hazards.
function approach(entry,side=1){
 const s=new Ride({rider:'DOG',board:'LONGBOARD',start:500});s.release();
 s.hazards={skateHeight:()=>0,rideable:()=>true,tick(){},riding(){},crashed(){},secretSpliff:{x:200,y:0,z:0},secretRings:[],secretRingPlan:{rows:PATH,station:200,groundAt:()=>0}};
 Object.assign(s.rider,{x:200-side*.5,z:0,vx:side*entry,vz:0,heading:side>0?0:Math.PI});return s;
}
test('the rings are laid again at each pickup for that rider and launch', () => {
 const slow=approach(4);slow.step();const fast=approach(9);fast.step();
 const first=s=>s.hazards.secretRings.find(r=>r.route==='slalom');
 assert(first(slow)&&first(fast));assert(fast.hazards.secretRings!==slow.hazards.secretRings);
 assert(first(fast).x-200>first(slow).x-200+3,'a faster launch spreads the rings out');
 const back=approach(6,-1);back.step();assert(back.hazards.secretRings.find(r=>r.route==='big air').x<200);
});

test('a rider can catch the rings: steer at the next one, tap after a glowing one', () => {
 const turn=v=>Math.atan2(Math.sin(v),Math.cos(v));
 for(const [route,side] of [['slalom',1],['big air',-1]])for(const entry of [4,8]){
  const s=approach(entry,side);let mine=null;const tapped=new Set();
  for(let n=0;n<120*45;n++){
   const r=s.rider,taken=s.secretRingsTaken??{},speed=Math.hypot(r.vx,r.vz)||1,input={};
   mine??=s.hazards.secretRings.length?s.hazards.secretRings.filter(g=>g.route===route):null;
   const next=mine?.find(g=>taken[g.id]==null&&((g.x-r.x)*r.vx+(g.z-r.z)*r.vz)/speed>.3);
   if(next&&r.height>.05)input.steer=Math.max(-.7,Math.min(.7,2*turn(Math.atan2(next.z-r.z,next.x-r.x)-Math.atan2(r.vz,r.vx))));
   const ember=mine?.find(g=>g.hit&&taken[g.id]!=null&&!tapped.has(g.id));if(ember){tapped.add(ember.id);input.push=true;}
   s.step(input);if(n>200&&r.height===0&&r.up<=0)break;
  }
  const caught=mine.filter(g=>s.secretRingsTaken[g.id]!=null).length;
  assert(caught>=mine.length-3,route+' at '+entry+': caught '+caught+' of '+mine.length);
  assert.notEqual(s.phase,'crashed');
 }
});

test('flying through a ring adds three seconds of low gravity and 100 to the Trip', () => {
 const ring={id:0,x:3,y:1.95+1,z:0};
 const s=ride('SALLY','STREET',[ring]);s.step();
 const until=s.secretSpliffUntil,base=s.combo.base;
 Object.assign(s.rider,{x:2.9,z:0,height:1,groundY:0});s.secretLastBody=null;
 assert.equal(collectSmokeRings(s),1);
 assert(Math.abs(s.secretSpliffUntil-(until+RING_SECONDS))<1e-9);assert.equal(s.combo.base,base+RING_POINTS);assert.equal(s.secretBonus,RING_SECONDS);
 assert.equal(collectSmokeRings(s),0,'each ring once');
 // The hold is longer: at 41s gravity is still 15% with one ring, rising without it.
 assert(Math.abs(riderGravity(s,s.secretSpliffAt+SECRET_LOW_UNTIL+1)-9.81*.15)<1e-9);
 assert(riderGravity({time:SECRET_LOW_UNTIL+1,secretSpliffAt:0,secretSpliffUntil:SECRET_SPLIFF_SECONDS},SECRET_LOW_UNTIL+1)>9.81*.15);
 const off=ride('SALLY','STREET',[ring]);Object.assign(off.rider,{x:40});off.step();Object.assign(off.rider,{x:2.9,height:1,groundY:0});
 assert.equal(collectSmokeRings(off),0,'rings only exist during the effect');
});
