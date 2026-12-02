import test from 'node:test';
import assert from 'node:assert/strict';
import {Ride,STEP} from '../source/physics.js';
import {LENGTH} from '../source/world.js';
import {Driver,SALLY_PUSH,sallyPush,DRIVING_LINES} from '../source/driving138/driver.js';
// Car-only laps, as in driving138: the rider is out of the picture.
function drive(rider,until,pace=1,seed=7){
 const sim=new Ride({rider,seed,pace});sim.phase='regroup';
 const laps=[];let lap=0,distance=0,time=0,max=0,pedal=0,firstPush=null;
 while(sim.car.s<until){const c=sim.car,old={...c};sim.step();pedal=Math.max(pedal,Math.abs(c.accel-old.accel)/STEP);
  const now=Math.floor(Math.max(0,c.s)/LENGTH);if(now!==lap){laps.push({average:distance/time,max});lap=now;distance=time=max=0;}
  distance+=c.speed*STEP;time+=STEP;max=Math.max(max,c.speed);}
 return {laps,pedal,driver:sim.driver,sim};
}
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;

test('Sally starts pushing leaving the cul-de-sac on lap 1 and reaches full push three laps later',()=>{
 const start=SALLY_PUSH.start,end=start+3*LENGTH;
 for(const s of [-10,0,300,start])assert.equal(sallyPush(true,s),0,'no push before the cul-de-sac exit, at '+s);
 let previous=0;for(let s=start+1;s<end;s+=37){const p=sallyPush(true,s);assert(p>previous&&p<1,'climbs all the way, at '+s);previous=p;}
 for(const s of [end,end+500,9*LENGTH])assert.equal(sallyPush(true,s),1,'holds at the top');
 for(const s of [0,LENGTH*2,LENGTH*8])assert.equal(sallyPush(false,s),0,'Dog driving never pushes');
 assert(start>400&&start<450,'the cul-de-sac maneuver ends near 400 m');
});

test('every push step plans a faster lap than the last, on every line',()=>{
 const sally=new Driver(3,true,1.05,1.05);
 for(let line=0;line<DRIVING_LINES.length;line++){let previous=0;for(let step=0;step<=SALLY_PUSH.steps;step++){const v=mean(sally.plan(line,step));assert(v>previous,`line ${line} step ${step}`);previous=v;}}
});

test('with Dog riding, Sally climbs to 12.5 m/s on the straights, with the same smooth pedals',()=>{
 const run=drive('DOG',6*LENGTH);assert.equal(run.driver,'SALLY');
 const [first,second,third,fourth,fifth]=run.laps;
 assert(second.average>first.average&&third.average>second.average&&fourth.average>third.average,'faster every lap while the push builds: '+run.laps.map(l=>l.average.toFixed(2)).join(' '));
 assert(fifth.max>12.3&&fifth.max<=12.5+.02,`tops out at 12.5 m/s, got ${fifth.max.toFixed(2)}`);
 for(const lap of run.laps)assert(lap.max<=12.5+.02,'never above 12.5 m/s');
 assert(run.pedal<1.051,'no abrupt pedal changes');
});

test('until the cul-de-sac exit on lap 1, Sally drives exactly as an unpushed driver',()=>{
 const pushed=new Ride({rider:'DOG',seed:7}),plain=new Ride({rider:'DOG',seed:7});pushed.phase=plain.phase='regroup';
 plain.driving.push=()=>0;
 while(pushed.car.s<SALLY_PUSH.start-30){pushed.step();plain.step();assert.deepEqual(pushed.car,plain.car);}
});

test('with anyone else riding, Dog never pushes',()=>{
 const run=drive('SALLY',7*LENGTH);assert.equal(run.driver,'DOG');
 const [,second,,,,sixth]=run.laps;
 assert(sixth.average<second.average*1.12&&sixth.average>second.average*.88,'only the racing line varies lap to lap');
 assert(Math.max(...run.laps.map(l=>l.max))<9,'no push');assert(run.pedal<1.051);
});

test("the Speed setting scales Sally's top speed with everything else (Build 183)",()=>{
 for(const pace of [.6,1.4]){
  const run=drive('DOG',6*LENGTH,pace),top=12.5*pace,[first,,third,,fifth]=run.laps;
  assert(third.average>first.average*1.05,`pace ${pace}: the push still builds`);
  assert(fifth.max>top*.97&&fifth.max<=top+.02,`pace ${pace}: tops out at ${top.toFixed(2)} m/s, got ${fifth.max.toFixed(2)}`);
  for(const lap of run.laps)assert(lap.max<=top+.02,`pace ${pace}: never above ${top.toFixed(2)} m/s`);
  assert(run.pedal<1.051);
 }
});
