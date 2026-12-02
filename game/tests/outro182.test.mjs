import test from 'node:test';
import assert from 'node:assert/strict';
import {DarkLaps,nightLevel,FULL_NIGHT} from '../source/outro182/dark-laps.mjs';
import {EveningClock} from '../source/evening-clock.js';
const ride=()=>({phase:'riding',laps:3,rider:{holding:true}});
// Advance a ride through lap boundaries, calling update between boundaries too.
function lap(laps,sim,dark){laps.update(sim,dark);sim.laps++;return laps.update(sim,dark);}

test('total darkness only arrives at the end of the evening',()=>{
 const clock=new EveningClock();
 for(const s of [0,300,450,540])assert(nightLevel(Object.assign(clock,{seconds:s}))<FULL_NIGHT,s+'s should not be full night');
 clock.seconds=600;assert(nightLevel(clock)>=FULL_NIGHT);
});

test('two full towed laps in total darkness roll the outro',()=>{
 const laps=new DarkLaps(),sim=ride();
 assert.equal(lap(laps,sim,true),false,'the lap in progress when darkness fell is not a full dark lap');
 assert.equal(lap(laps,sim,true),false,'one full dark lap');
 assert.equal(lap(laps,sim,true),true,'second full dark lap');
});

test('letting go, wiping out, daylight or a new run start the count again',()=>{
 for(const interrupt of [s=>{s.rider.holding=false;},s=>{s.phase='crashed';},null]){
  const laps=new DarkLaps(),sim=ride();
  lap(laps,sim,true);lap(laps,sim,true);
  laps.update(sim,true);
  if(interrupt)interrupt(sim);
  laps.update(sim,!!interrupt);
  if(interrupt){sim.rider.holding=true;sim.phase='riding';}
  sim.laps++;assert.equal(laps.update(sim,true),false,'interrupted lap must not count');
 }
 const laps=new DarkLaps();let sim=ride();lap(laps,sim,true);lap(laps,sim,true);
 sim=ride();sim.laps=5;assert.equal(lap(laps,sim,true),false,'a new run starts from zero');
});
