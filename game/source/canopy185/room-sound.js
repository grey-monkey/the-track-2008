// Build 185 sound in The Canopy, a round concrete room under the cul-de-sac.
// Wheels, pops, landings, grinds and the Secret Spliff sounds ring off the
// walls (a short reverb made here, heard only down there), the wall lamps hum
// faintly as the rider passes them, and picking up the Secret Mixtape snaps a
// jewel case shut and spins the disc. Like the ring and hit sounds, all of it
// is made in the browser from tones and noise; no new recordings.
import {CANOPY} from '../canopy179/layout.mjs';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
// The wall lamps: every 30 degrees round the wall except over the tunnel mouth.
export const LAMPS=Object.freeze([...Array(12).keys()].filter(i=>i!==3).map(i=>Object.freeze({x:CANOPY.x+Math.cos(i*Math.PI/6)*10.62,z:CANOPY.z+Math.sin(i*Math.PI/6)*10.62})));
export const ROOM_WET=.5,HUM_LEVEL=.02;
// Quiet beside a lamp, gone a few metres away.
export function humLevel(x,z){let d=Infinity;for(const p of LAMPS)d=Math.min(d,Math.hypot(x-p.x,z-p.z));return HUM_LEVEL/(1+(d/1.2)**2);}
// A concrete room about 21 m across: a fast flutter between facing walls on a
// dense tail of about a second, its highs dying first. Unit energy per channel.
export function roomImpulse(rate,seconds=1.15){
 const length=Math.round(rate*seconds),channels=[new Float32Array(length),new Float32Array(length)];
 channels.forEach((d,c)=>{
  let seed=185+c*77,low=0;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1;};
  for(let i=0;i<length;i++){const t=i/rate,dull=.18+.74*clamp(t/.9);low+=(random()-low)*(1-dull);d[i]=low*Math.exp(-6.9*t/1.0)*clamp(t/.006);}
  for(let k=0;k<14;k++){const at=Math.round(rate*(.019+k*.063+c*.0021));if(at<length)d[at]+=.55*Math.exp(-k*.42)*(k%2?-1:1);}
  let energy=0;for(const v of d)energy+=v*v;const scale=1/Math.sqrt(energy||1);for(let i=0;i<length;i++)d[i]*=scale;
 });
 return channels;
}
export class RoomSound{
 constructor(sound){
  const a=this.ctx=sound.ctx;this.sound=sound;this.below=false;this.leftAt=-Infinity;this.attached=false;this.hum=null;
  // Everything that should echo is sent here as well as to the master bus.
  this.send=a.createGain();this.wet=a.createGain();this.wet.gain.value=0;this.verb=a.createConvolver();this.verb.normalize=false;
  const ir=roomImpulse(a.sampleRate),buffer=a.createBuffer(2,ir[0].length,a.sampleRate);ir.forEach((d,c)=>buffer.getChannelData(c).set(d));this.verb.buffer=buffer;
  this.verb.connect(this.wet).connect(sound.master);
 }
 set(p,v,lag){p.setTargetAtTime(v,this.ctx.currentTime,lag);}
 update(sim,view,on){
  const a=this.ctx,below=on&&sim?.area==='canopy';
  // The reverb only runs while it can be heard (and for its tail after).
  if(below&&!this.attached){this.send.connect(this.verb);this.attached=true;}
  if(!below&&this.below)this.leftAt=a.currentTime;
  if(!below&&this.attached&&a.currentTime-this.leftAt>2){this.send.disconnect();this.attached=false;}
  this.below=below;this.set(this.wet.gain,below?ROOM_WET:0,.25);
  if(!below){if(this.hum)this.set(this.hum.level.gain,0,.3);return;}
  const r=sim.rider,h=this.hum??=this.makeHum(),m=view?.camera?.matrixWorld?.elements;
  let near=LAMPS[0],d=Infinity;for(const p of LAMPS){const e=Math.hypot(r.x-p.x,r.z-p.z);if(e<d){d=e;near=p;}}
  this.set(h.level.gain,humLevel(r.x,r.z),.15);
  this.set(h.pan.pan,m?clamp(((near.x-r.x)*m[0]+(near.z-r.z)*m[2])/Math.max(1,d),-.8,.8):0,.15);
 }
 // A lamp ballast: 120 Hz with a little of its harmonics, a faint high fizz, a slow flutter.
 makeHum(){
  const a=this.ctx,level=a.createGain(),pan=a.createStereoPanner(),tone=a.createBiquadFilter(),flutter=a.createOscillator(),depth=a.createGain(),body=a.createGain();
  level.gain.value=0;tone.type='lowpass';tone.frequency.value=900;body.gain.value=.8;
  for(const [type,hz,g] of [['sine',120,1],['sine',240,.35],['triangle',360,.12]]){const o=a.createOscillator(),v=a.createGain();o.type=type;o.frequency.value=hz;v.gain.value=g;o.connect(v).connect(tone);o.start();}
  const n=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=n.getChannelData(0);let seed=12;for(let i=0;i<d.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;d[i]=seed/2147483648-1;}
  const fizz=a.createBufferSource(),band=a.createBiquadFilter(),fg=a.createGain();fizz.buffer=n;fizz.loop=true;band.type='bandpass';band.frequency.value=3300;band.Q.value=5;fg.gain.value=.06;fizz.connect(band).connect(fg).connect(body);fizz.start();
  tone.connect(body);flutter.frequency.value=7.3;depth.gain.value=.18;flutter.connect(depth).connect(body.gain);flutter.start();
  body.connect(level).connect(pan).connect(this.sound.master);
  return {level,pan};
 }
 // The Secret Mixtape: the jewel case snaps shut, then the disc spins up as it flies to the rider.
 cd(){
  const a=this.ctx,at=a.currentTime+.01,out=a.createGain();out.connect(this.sound.master);out.connect(this.send);
  const n=a.createBuffer(1,Math.round(a.sampleRate*1.2),a.sampleRate),d=n.getChannelData(0);let seed=7;for(let i=0;i<d.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;d[i]=seed/2147483648-1;}
  const env=(t,peak,attack,length)=>{const g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+length);return g;};
  // Two plastic clicks: the lid, then the latch.
  [[0,.24,3600],[.07,.17,2600]].forEach(([dt,peak,hz],k)=>{const s=a.createBufferSource(),f=a.createBiquadFilter();s.buffer=n;f.type='highpass';f.frequency.value=hz;s.connect(f).connect(env(at+dt,peak,.0008,.035)).connect(out);s.start(at+dt,.1+k*.2);s.stop(at+dt+.05);});
  // The disc whirring up, its spin rising like the CD on screen.
  const whirr=a.createBufferSource(),band=a.createBiquadFilter(),spin=a.createGain(),wobble=a.createOscillator(),depth=a.createGain(),w0=at+.12;
  whirr.buffer=n;band.type='bandpass';band.Q.value=3.5;band.frequency.setValueAtTime(520,w0);band.frequency.exponentialRampToValueAtTime(1700,w0+.75);
  wobble.frequency.setValueAtTime(8,w0);wobble.frequency.exponentialRampToValueAtTime(26,w0+.75);depth.gain.value=.5;spin.gain.value=.5;wobble.connect(depth).connect(spin.gain);
  whirr.connect(band).connect(spin).connect(env(w0,.10,.18,1.0)).connect(out);whirr.start(w0,.4);whirr.stop(w0+1.05);wobble.start(w0);wobble.stop(w0+1.05);
  const hum=a.createOscillator();hum.type='sine';hum.frequency.setValueAtTime(190,w0);hum.frequency.exponentialRampToValueAtTime(430,w0+.8);hum.connect(env(w0,.022,.2,.95)).connect(out);hum.start(w0);hum.stop(w0+1);
  setTimeout(()=>out.disconnect(),2500);
 }
}
