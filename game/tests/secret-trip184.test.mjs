import test from 'node:test';
import assert from 'node:assert/strict';
import {Ride} from '../source/physics.js';
import {riderGravity,flightTimeRemaining,SECRET_SPLIFF_SECONDS} from '../source/secret-spliff149.mjs';
import {placeSmokeRings,collectSmokeRings,secretHit,spliffActive,SECRET_HITS,HIT_LIFT,RING_LAYOUT,RING_SECONDS,RING_POINTS,BACKFLIP_POINTS,TRIP_MAX_MULTIPLIER} from '../source/secret-trip184.mjs';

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

test('smoke rings sit along the path both ways from the spliff', () => {
 const rows=[];for(let i=0;i<=300;i++)rows.push({s:i,x:i,z:0});
 const rings=placeSmokeRings(rows,150,(x,z)=>1+x*.01);
 assert.equal(rings.length,RING_LAYOUT.length*2);
 const [distance,lift]=RING_LAYOUT[0];assert.equal(rings[0].x,150+distance);assert(Math.abs(rings[0].y-(1+(150+distance)*.01+lift))<1e-9);
 assert.equal(rings[RING_LAYOUT.length].x,150-distance);assert.equal(rings[0].dx,1);assert.equal(rings[RING_LAYOUT.length].dx,-1);
 const short=placeSmokeRings(rows.slice(0,170),150,()=>0);assert(short.length<rings.length,'no rings past the end of the path');
});

test('flying through a ring adds three seconds of low gravity and 100 to the Trip', () => {
 const ring={id:0,x:3,y:1.95+1,z:0};
 const s=ride('SALLY','STREET',[ring]);s.step();
 const until=s.secretSpliffUntil,base=s.combo.base;
 Object.assign(s.rider,{x:2.9,z:0,height:1,groundY:0});s.secretLastBody=null;
 assert.equal(collectSmokeRings(s),1);
 assert(Math.abs(s.secretSpliffUntil-(until+RING_SECONDS))<1e-9);assert.equal(s.combo.base,base+RING_POINTS);assert.equal(s.secretBonus,RING_SECONDS);
 assert.equal(collectSmokeRings(s),0,'each ring once');
 // The hold is longer: at 16s gravity is still 15% with one ring, rising without it.
 assert(Math.abs(riderGravity(s,s.secretSpliffAt+16)-9.81*.15)<1e-9);
 assert(riderGravity({time:16,secretSpliffAt:0,secretSpliffUntil:SECRET_SPLIFF_SECONDS},16)>9.81*.15);
 const off=ride('SALLY','STREET',[ring]);Object.assign(off.rider,{x:40});off.step();Object.assign(off.rider,{x:2.9,height:1,groundY:0});
 assert.equal(collectSmokeRings(off),0,'rings only exist during the effect');
});
