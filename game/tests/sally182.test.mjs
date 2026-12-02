import test from 'node:test';
import assert from 'node:assert/strict';
import {Ride,STEP} from '../source/physics.js';
import {LENGTH} from '../source/world.js';
import {Driver,SALLY_PUSH,sallyPush} from '../source/driving138/driver.js';
// Car-only laps, as in driving138: the rider is out of the picture. Lap 1
// starts from a standstill, so comparisons use full laps 2 and 6.
function laps(rider,count,pace=1,seed=7){
 const sim=new Ride({rider,seed,pace});sim.phase='regroup';
 const out=[];let lap=0,distance=0,time=0,max=0,pedal=0;
 while(sim.car.s<LENGTH*count){const c=sim.car,old={...c};sim.step();pedal=Math.max(pedal,Math.abs(c.accel-old.accel)/STEP);
  const now=Math.floor(Math.max(0,c.s)/LENGTH);if(now!==lap){out.push({average:distance/time,max});lap=now;distance=time=max=0;}
  distance+=c.speed*STEP;time+=STEP;max=Math.max(max,c.speed);}
 return {laps:out,pedal,driver:sim.driver};
}
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;

test('Sally starts pushing only after the first full lap, and tops out after five more',()=>{
 for(const [s,level] of [[-10,0],[0,0],[LENGTH-.01,0],[LENGTH,1],[2.5*LENGTH,2],[5*LENGTH,5],[9*LENGTH,5]])assert.equal(sallyPush(true,s),level,'at '+s);
 for(const s of [0,LENGTH*2,LENGTH*8])assert.equal(sallyPush(false,s),0,'Dog driving never escalates');
});

test('every push level plans a faster lap than the last, on all six lines',()=>{
 const sally=new Driver(3,true,1.05,1.05);
 for(let line=0;line<6;line++){let previous=0;for(let level=0;level<=SALLY_PUSH.laps;level++){const v=mean(sally.plan(line,level));assert(v>previous,`line ${line} level ${level}`);previous=v;}}
});

test('with Dog riding, Sally drives faster every lap, with the same smooth pedals',()=>{
 const run=laps('DOG',7);assert.equal(run.driver,'SALLY');
 const [,second,,,,sixth]=run.laps;
 assert(sixth.average>second.average*1.15,`lap 6 average ${sixth.average.toFixed(2)} vs lap 2 ${second.average.toFixed(2)}`);
 assert(sixth.max>second.max*1.15,'faster straights with each pushed lap');
 assert(run.pedal<1.051,'no abrupt pedal changes');
});

test('with anyone else riding, Dog drives every lap as before',()=>{
 const run=laps('SALLY',7);assert.equal(run.driver,'DOG');
 const [,second,,,,sixth]=run.laps;
 assert(sixth.average<second.average*1.08&&sixth.average>second.average*.92,'only the racing line varies lap to lap');
 assert(run.pedal<1.051);
});

test('on the Fast pace setting the straights stop climbing for Sally (already above 12.5 m/s)',()=>{
 // The ceiling at this pace is the unpushed cruise of the brisker line (cruise 1.04).
 const run=laps('DOG',7,1.82),ceiling=7.4*1.05*1.82*1.04;
 for(const [i,lap] of run.laps.entries())assert(lap.max<=ceiling+.05,`lap ${i+1} max ${lap.max.toFixed(2)} over ${ceiling.toFixed(2)}`);
 assert(run.pedal<1.051);
});
