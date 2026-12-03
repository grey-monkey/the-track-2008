import test from 'node:test';
import assert from 'node:assert/strict';
import {tryGrind,stepGrind} from '../source/spot142/grind.mjs';
import {Ride,STEP} from '../source/physics.js';
import {HazardWorld} from '../source/hazards.js';
import {Gestures} from '../source/input.js';

// The lumber ledge as authored, on flat ground along x, with the street at -z.
const LEDGE=()=>({id:'lumber',length:6.4,streetSide:-1,reach:.24,arc:true,glide:.16,endReach:.65,entryAssist:{radius:1,auto:.85,angle:55},points:[{x:0,y:.262,z:0,s:0},{x:6.4,y:.262,z:0,s:6.4}]});
function ride({rider='SALLY',board='STREET',x=0,lateral=.5,speed=5,deg=0}={}){
 const h=new HazardWorld({solids:[],drains:[],covers:[]});h.skateHeight=()=>0;h.rideable=h.asphalt=()=>true;h.grindRails=[LEDGE()];
 const sim=h.attach(new Ride({rider,board,start:200}));sim.release();const a=deg*Math.PI/180;
 Object.assign(sim.rider,{x,z:-lateral,vx:speed*Math.cos(a),vz:speed*Math.sin(a),heading:a,height:0,up:0,airY:null});return sim;
}
function run(sim,input=()=>({}),seconds=3){const seen={caught:null,off:null,biggest:0};let last={...sim.rider};
 for(let n=0;n<120*seconds&&sim.phase==='coasting';n++){sim.step(input(sim,seen),STEP);const r=sim.rider;seen.biggest=Math.max(seen.biggest,Math.hypot(r.x-last.x,r.z-last.z));last={...r};
  if(r.grind&&seen.caught==null){seen.caught=sim.time;seen.kind=r.grind.kind;}if(seen.caught!=null&&!r.grind&&seen.off==null){seen.off=sim.time;break;}}
 return seen;
}

test('Build 187: an ollie near the ledge catches by itself and stays on to the end with nothing held',()=>{
 for(const board of ['STREET','CRUISER'])for(const speed of [3,5,7])for(const lateral of [.35,.6,.8])for(const x of [-1,0,2]){
  const sim=ride({board,speed,lateral,x});assert.equal(sim.ollie(),true);const seen=run(sim),label=`${board} ${speed} m/s, ${lateral} m off, from ${x}`;
  assert(seen.caught!=null,label+': caught');assert.equal(sim.phase,'coasting',label+': no fall');assert(seen.off!=null&&sim.rider.x>5.6,label+': rode to the end');
 }
});
test('Build 187: no ollie, no grind; riders who cannot grind still cannot; too far away is a miss',()=>{
 const rolling=ride();assert.equal(run(rolling,()=>({}),1).caught,null);
 const far=ride({lateral:1.2});far.ollie();assert.equal(run(far,()=>({}),1).caught,null);
 const black=ride({rider:'BLACK'});assert.equal(black.ollie(),true);assert.equal(run(black,()=>({}),1).caught,null);
 // Dropping in from the plywood or a kerb is not an ollie.
 const dropped=ride();Object.assign(dropped.rider,{height:.4,airY:.4,up:0,airSource:'surface'});assert.equal(run(dropped,()=>({}),1).caught,null);
});
test('Build 187: the catch glides across; it never jumps the rider onto the rail in one frame',()=>{
 for(const lateral of [.5,.8]){const sim=ride({lateral});sim.ollie();const seen=run(sim);assert(seen.caught!=null);assert(seen.biggest<.13,`largest step ${seen.biggest.toFixed(3)} m`);}
});
test('Build 187: straight in is a 50-50, angled in is a boardslide',()=>{
 const straight=ride({deg:5});straight.ollie();assert.equal(run(straight).kind,'fiftyfifty');
 const angled=ride({deg:32,lateral:.8,x:.5,speed:4});angled.ollie();assert.equal(run(angled).kind,'boardslide');
});
test('Build 187: an ollie pops off, the brake steps off; a held grind still ends on release',()=>{
 const pop=ride();pop.ollie();let seen=run(pop,(s)=>{if(s.rider.grind&&s.time-s.rider.grind.started>.4)s.ollie();return {};});assert(seen.off!=null&&pop.rider.x<5);assert(pop.rider.up>2);
 const brake=ride();brake.ollie();seen=run(brake,s=>({brake:!!s.rider.grind&&s.time-s.rider.grind.started>.4}));assert(seen.off!=null&&brake.rider.x<5);assert.equal(brake.phase,'coasting');
 const held=ride();held.ollie();seen=run(held,s=>({grind:!s.rider.grind||s.time-s.rider.grind.started<.4}));assert(seen.off!=null&&held.rider.x<5);
});
test('Build 187: with no steering a grind lasts about five seconds before the fall',()=>{
 const sim={time:1,phase:'coasting',options:{rider:'SALLY',board:'STREET'},score:0,combo:null,rider:{x:4,z:.1,vx:5,vz:0,heading:0,height:.21,airY:.21,up:-1,holding:false},hazards:{skateHeight:()=>0,grindRails:[{id:'r',length:500,streetSide:-1,points:[{x:0,y:.18,z:0,s:0},{x:500,y:.18,z:0,s:500}]}]},addTrick(){},crash(){this.phase='crashed';}};
 assert(tryGrind(sim,{...sim.rider},{grind:true}));for(let n=0;n<1200&&sim.phase==='coasting';n++){sim.time+=STEP;stepGrind(sim,{grind:true});}
 assert.equal(sim.phase,'crashed');assert(sim.time>5&&sim.time<8,`fell at ${(sim.time-1).toFixed(1)} s`);
});
test('Build 187: a light brush along the ledge slides; a hard hit still wipes out',()=>{
 for(const [into,outcome] of [[.8,'coasting'],[3,'crashed']]){
  const h=new HazardWorld({solids:[{kind:'TIMBER',graze:1.3,x:3,z:.215,hx:3.2,hz:.235,yaw:0,bottom:.058,top:.262}],drains:[],covers:[]});h.skateHeight=()=>0;h.rideable=h.asphalt=()=>true;
  const sim=h.attach(new Ride({rider:'SALLY',board:'STREET',start:200}));sim.release();Object.assign(sim.rider,{x:1,z:-.32,vx:4,vz:into,heading:Math.atan2(into,4),height:0,up:0,airY:null});
  for(let n=0;n<24&&sim.phase==='coasting';n++)sim.step({},STEP);assert.equal(sim.phase,outcome,`${into} m/s into it`);
 }
});
test('Build 187: one thumb can steer and then flick; on a rail the same finger balances',()=>{
 let holding=false,grinding=false,events=[];const g=new Gestures({isHolding:()=>holding,isGrinding:()=>grinding,release:()=>events.push('release'),ollie:()=>events.push('ollie'),trick:k=>events.push(k)});
 // A long steering drag, then a quick flick up from where the finger is.
 g.down(1,100,400,0);for(let k=1;k<=10;k++)g.move(1,100+k*6,400,k*60);assert(g.state.steer>.5);
 g.move(1,160,380,640);g.move(1,160,345,680);assert.deepEqual(events,['ollie']);
 // Caught a rail: the same finger, still down, steers from where it is.
 grinding=true;g.move(1,165,330,700);g.regrip(710);assert.equal(g.state.steer,0);g.move(1,213,330,800);assert(Math.abs(g.state.steer-48/95)<.02);
 g.tick(1500);g.up(1,1500);assert.deepEqual(events,['ollie'],'lifting does not jump off');
 // A thumb that has been resting still can flick too.
 grinding=false;events=[];g.down(4,100,400,1600);g.tick(1900);g.move(4,100,375,2000);g.move(4,100,330,2030);assert.deepEqual(events,['ollie'],'flick after a rest');g.up(4,2050);
 // Coming back up from a brake is not a jump.
 grinding=false;events=[];g.down(2,100,400,2100);g.move(2,100,470,2400);assert(g.state.brake);g.move(2,100,410,2460);assert.deepEqual(events,[]);g.up(2,2500);
 // On the rope, a drag that drifts upward still never lets go.
 holding=true;g.down(3,100,400,3000);for(let k=1;k<=10;k++)g.move(3,100+k*6,400,3000+k*60);g.move(3,160,345,3680);assert.deepEqual(events,[]);g.up(3,3700);
});
