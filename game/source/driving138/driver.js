import {LENGTH,clamp} from '../world.js';
import {carPath} from '../road-details.js';
import {N,DS,wrap,smooth,base,point,baseHeading,curve} from './base-path.mjs';
import {ROOM} from './room183-data.js';

// Build 183: ten authored lines. Each is a smooth lateral offset from the shared
// reference: a lean to one side, slow sweeps across the road, and how it takes
// the bends (cut the apex or swing wide, early or late). Seed shuffles their
// order; geometry never jitters per frame.
//  lean   metres left (+) or right (-) of the reference
//  sweeps [cycles per lap, metres, phase]
//  apex   metres per unit curvature: + cuts the inside of bends, - swings wide
//  early  metres the apex comes before (+) or after (-) the bend itself
export const DRIVING_LINES=Object.freeze([
 {name:'Easy sweep',lean:-.35,sweeps:[[3,.55,0]],apex:0,early:0,cruise:.96,corner:.96,throttle:.65,exit:3},
 {name:'Early roll-on',lean:.25,sweeps:[[5,.6,1],[2,.35,2.4]],apex:14,early:9,cruise:1.02,corner:1.02,throttle:.80,exit:-2},
 {name:'Wide and patient',lean:-.7,sweeps:[[2,.45,2]],apex:-16,early:-3,cruise:.98,corner:.98,throttle:.69,exit:5},
 {name:'Tidy line',lean:0,sweeps:[[4,.3,3]],apex:6,early:0,cruise:1,corner:1,throttle:.74,exit:0},
 {name:'Inside sweep',lean:.8,sweeps:[[3,.45,4],[7,.2,1]],apex:22,early:3,cruise:.97,corner:.97,throttle:.72,exit:2},
 {name:'Brisk exit',lean:-.15,sweeps:[[6,.55,5]],apex:18,early:-9,cruise:1.04,corner:1.03,throttle:.86,exit:-1},
 {name:'Lazy weave',lean:.1,sweeps:[[9,.85,.5],[4,.35,3.3]],apex:0,early:0,cruise:.97,corner:.97,throttle:.70,exit:2},
 {name:'Late apex',lean:-.3,sweeps:[[2,.5,5.5]],apex:28,early:-13,cruise:1.01,corner:1.02,throttle:.82,exit:-1},
 {name:'Left lean',lean:1.5,sweeps:[[3,.5,2.2]],apex:9,early:4,cruise:.99,corner:.99,throttle:.75,exit:1},
 {name:'Right lean',lean:-1.5,sweeps:[[5,.45,4.4]],apex:-9,early:2,cruise:1,corner:1,throttle:.77,exit:0}
]);
const LINES=DRIVING_LINES.length;

// Offsets live on one-metre stations, inside the measured room (sedan footprint
// on pavement, island and Canopy descent cleared), then are smoothed until no
// bend in them is tighter than the road itself asks for.
const M=ROOM.stations,MS=LENGTH/M;
function gauss(values,sigma){const r=Math.ceil(3*sigma/MS),w=Array.from({length:2*r+1},(_,k)=>Math.exp(-.5*((k-r)*MS/sigma)**2)),total=w.reduce((a,b)=>a+b,0);
 return values.map((_,i)=>{let v=0;for(let k=-r;k<=r;k++)v+=values[(i+k+M)%M]*w[k+r];return v/total;});}
const bend=gauss(Array.from({length:M},(_,j)=>curve(base,j*MS).curvature),10);
// The cul-de-sac keeps its authored maneuver (one braking event, steady circle).
const calm=s=>1-.65*smooth((s-215)/20)*(1-smooth((s-430)/20));
const seam=s=>smooth(Math.min(s,LENGTH-s)/28);
function offsets(profile){
 const shift=Math.round(profile.early/MS);
 let o=Array.from({length:M},(_,j)=>{const s=j*MS;let v=profile.lean+profile.apex*bend[(j+shift+M)%M];for(const [cycles,size,phase] of profile.sweeps)v+=size*Math.sin(s/LENGTH*Math.PI*2*cycles+phase);return v*calm(s);});
 const hi=ROOM.left.map(c=>Math.max(0,c/100-.08)),lo=ROOM.right.map(c=>Math.min(0,.08-c/100));
 for(let pass=0;pass<12;pass++)o=gauss(o.map((v,j)=>clamp(v,lo[j],hi[j])),3);
 // All lines meet with zero lateral velocity and acceleration at the lap seam.
 return o.map((v,j)=>v*seam(j*MS));
}
function at(o,s){const f=wrap(s)/MS,j=Math.floor(f),t=f-j,p0=o[(j-1+M)%M],p1=o[j%M],p2=o[(j+1)%M],p3=o[(j+2)%M];
 return p1+.5*t*(p2-p0+t*(2*p0-5*p1+4*p2-p3+t*(3*(p1-p2)+p3-p0)));}
const paths=DRIVING_LINES.map(profile=>{const o=offsets(profile);return base.map((p,i)=>{const h=baseHeading(i),d=at(o,i*DS);return{x:p.x-Math.sin(h)*d,z:p.z+Math.cos(h)*d};});});
export function lineSample(s,index=0){
 if(s>=0)return curve(paths[index],s);
 // Blend the one-time entrance into the shared lap seam, with continuous derivatives.
 const position=q=>{const p=carPath(q),b=curve(paths[index],q),t=smooth((q+24)/20);return{x:p.x+(b.x-p.x)*t,z:p.z+(b.z-p.z)*t};};
 const p=position(s),a=position(s-.05),b=position(s+.05),dx=(b.x-a.x)/.1,dz=(b.z-a.z)/.1,ddx=(b.x-2*p.x+a.x)/.0025,ddz=(b.z-2*p.z+a.z)/.0025,metric=Math.hypot(dx,dz);
 return{...p,heading:Math.atan2(dz,dx),metric,curvature:(dx*ddz-dz*ddx)/metric**3};
}
function shuffled(seed,cycle){let state=((seed|0)^Math.imul(cycle+1,0x9e3779b9))>>>0;const a=Array.from({length:LINES},(_,i)=>i);for(let i=LINES-1;i>0;i--){state=(Math.imul(state,1664525)+1013904223)>>>0;const j=state%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
// Every line once per cycle of laps, never the same line twice in a row.
export function lineForLap(seed,lap){lap=Math.max(0,lap);const cycle=Math.floor(lap/LINES),a=shuffled(seed,cycle);if(cycle){const previous=shuffled(seed,cycle-1);if(a[0]===previous[LINES-1])[a[0],a[1]]=[a[1],a[0]];}return a[lap%LINES];}
// When Dog rides, Sally drives. Leaving the cul-de-sac on the first lap Sally
// starts pushing, and keeps pushing harder for three laps: the straights climb
// to 12.5 m/s, corners are taken faster, acceleration and braking get harder.
// It then holds there. 12.5 m/s is the Normal pace; the Speed setting scales it
// like every other speed, so the push is the same climb at every pace (Build 183).
// The Speed slider's Normal is speedFactor 1.05. Pedals stay as smooth as before (1.05 m/s per second).
// Dog's driving never pushes.
export const SALLY_PUSH=Object.freeze({start:425,laps:3,top:12.5,corner:.5,throttle:.5,brake:.6,steps:12});
export function sallyPush(sally,s){return sally?clamp((s-SALLY_PUSH.start)/(SALLY_PUSH.laps*LENGTH),0,1):0;}
const geometries=new Map();
const geometry=index=>{if(!geometries.has(index))geometries.set(index,Array.from({length:N},(_,i)=>curve(paths[index],i*DS)));return geometries.get(index);};
export class Driver {
 constructor(seed,sally,speedFactor,turnFactor){this.seed=seed;this.sally=sally;this.speedFactor=speedFactor;this.turnFactor=turnFactor;this.plans=new Map();}
 index(s){return lineForLap(this.seed,Math.floor(s/LENGTH));}
 push(s){return sallyPush(this.sally,s);}
 sample(s){return lineSample(s,this.index(s));}
 // A plan per line and push step (0 = unpushed, SALLY_PUSH.steps = full push).
 plan(index,step=0){const key=index*64+step;if(this.plans.has(key))return this.plans.get(key);
  const P=SALLY_PUSH,push=step/P.steps,base=(this.sally?7.4:6.6)*this.speedFactor;
  const profile=DRIVING_LINES[index],corner=(this.sally?2.15:1.75)*this.turnFactor**2*profile.corner*(1+P.corner*push),throttle=profile.throttle*(1+P.throttle*push),braking=1.05*(1+P.brake*push);
  const g=geometry(index);
  // The cul-de-sac carries momentum: 15% higher tight-bend speed than Build146.
  // Keep curvature limits, continuous pedals and one progressive exit.
  const speeds=g.map((p,i)=>{const s=i*DS,line=base*(1+(profile.cruise-1)*seam(s)),top=P.top*this.speedFactor/1.05,cruise=line+(Math.max(line,top)-line)*push;return Math.min(cruise,Math.sqrt(corner*(1+1.9095*smooth((s-225)/30)*(1-smooth((s-410)/35)))/Math.max(.0001,Math.abs(p.curvature))));});
  // Treat the entry, circle and diagonal exit as one maneuver. No throttle burst
  // between its bends and therefore no second brake tap in the circle or at exit.
  const first=Math.floor(275/DS),last=Math.ceil((395+profile.exit)/DS);let maneuver=Infinity;
  // Only roll on as the remaining bends open up. This allows a progressive exit,
  // without speeding up into a bend that would immediately demand the brakes.
  for(let i=last;i>=first;i--){maneuver=Math.min(maneuver,speeds[i]);speeds[i]=maneuver;}
  if(profile.exit>0){const copy=speeds.slice();for(let i=first;i<=last;i++)speeds[i]=copy[Math.max(first,i-Math.round(profile.exit/DS))];}
  // Distance-based braking and acceleration envelopes; anticipate the corner.
  // Two passes cover the periodic boundary, independent of render frame rate.
  for(let pass=0;pass<2;pass++){
   for(let j=N-1;j>=0;j--){const next=(j+1)%N,d=DS*(g[j].metric+g[next].metric)/2;speeds[j]=Math.min(speeds[j],Math.sqrt(speeds[next]**2+2*braking*d));}
   for(let j=0;j<N;j++){const prev=(j+N-1)%N,d=DS*(g[j].metric+g[prev].metric)/2;speeds[j]=Math.min(speeds[j],Math.sqrt(speeds[prev]**2+2*throttle*.85*d));}
  }
  this.plans.set(key,speeds);return speeds;
 }
 // Blend the two neighbouring push steps, so the pace climbs continuously.
 target(s){const f=this.push(s)*SALLY_PUSH.steps,k=Math.min(Math.floor(f),SALLY_PUSH.steps),w=f-k,index=this.index(s),a=this.plan(index,k),b=w>0?this.plan(index,k+1):a,q=wrap(s)/DS,i=Math.floor(q),t=q-i,j=(i+1)%N;
  const va=a[i]+(a[j]-a[i])*t,vb=b[i]+(b[j]-b[i])*t;return va+(vb-va)*w;}
 advance(c,dt){const index=this.index(c.s),profile=DRIVING_LINES[index],p=this.sample(c.s);
  // Preview by reaction distance, then ease both pedal pressure and steering.
  const push=this.push(c.s),P=SALLY_PUSH,target=this.target(c.s+Math.max(1,c.speed*.65)),desired=clamp((target-c.speed)*1.4,-1.5*(1+P.brake*push),profile.throttle*(1+P.throttle*push));
  c.accel+=clamp(desired-c.accel,-1.05*dt,1.05*dt);c.speed=Math.max(0,c.speed+c.accel*dt);
  c.brake=c.brake?c.accel<-.08:c.accel<-.24;
  c.s+=c.speed*dt/Math.max(.5,p.metric);c.distance=(c.distance??0)+c.speed*dt;
  c.line=index;
 }
}
