import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Ride,STEP} from '../source/physics.js';

// Replay baseline (Build 183): the ?replay ride (Sally on the longboard, seed 52)
// and Black's trick-review ride, stepped with no input for two minutes, must
// follow the recorded path. Anything that changes how the car drives or how the
// rider is towed shows up here. After an intended change, record it again:
//   UPDATE_REPLAY=1 node --test tests/replay183.test.mjs
const file=new URL('./replay183-baseline.json',import.meta.url);
const RIDES={
 replay:{rider:'SALLY',board:'LONGBOARD',rope:.26,pace:1.2,seed:52},
 trickReview:{rider:'BLACK',board:'STREET',rope:.45,pace:.8,seed:52},
};
const round=v=>Math.round(v*1e4)/1e4;
function record(options){
 const sim=new Ride(options),marks=[];
 sim.start?.();
 for(let i=1;i<=Math.round(120/STEP);i++){
  sim.step();
  if(i%Math.round(5/STEP)===0)marks.push({t:round(i*STEP),phase:sim.phase,car:[round(sim.car.s),round(sim.car.speed)],rider:[round(sim.rider.x),round(sim.rider.z)],laps:sim.laps??0});
 }
 return marks;
}

test('the replay rides follow the recorded Build 183 path', () => {
 const now=Object.fromEntries(Object.entries(RIDES).map(([name,o])=>[name,record(o)]));
 if(process.env.UPDATE_REPLAY||!fs.existsSync(file)){fs.writeFileSync(file,JSON.stringify(now,null,1)+'\n');return;}
 const saved=JSON.parse(fs.readFileSync(file,'utf8'));
 for(const name of Object.keys(RIDES)){
  assert.equal(now[name].length,saved[name].length,name);
  for(let i=0;i<saved[name].length;i++)assert.deepEqual(now[name][i],saved[name][i],`${name} at ${saved[name][i].t}s`);
 }
});
