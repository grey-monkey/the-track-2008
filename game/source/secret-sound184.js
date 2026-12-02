// Build 184 Secret Spliff sounds. The rest of the game is recordings; the bank
// has nothing for a smoke ring or a hit, so: the ring's whoosh is the evening
// wind recording swept through a filter (white noise until it has loaded), and
// the chime, ember crackle and breath are made here from tones and noise.
// A ring's chime climbs a pentatonic scale with each ring caught on a Trip.
// (Build 185: they also echo in The Canopy, through the room's reverb send.)
const PENTATONIC=[0,2,4,7,9],ROOT=523.25;
export class SecretSounds{
 constructor(sound){this.sound=sound;this.sim=null;this.rings=0;this.puffs=0;this.noiseBuffer=null;this.crackleBuffer=null;this.echo=null;}
 get ctx(){return this.sound.ctx;}
 get out(){if(!this.bus){this.bus=this.ctx.createGain();this.bus.connect(this.sound.master);if(this.sound.room)this.bus.connect(this.sound.room.send);}return this.bus;}
 update(sim){
  if(!this.ctx||!this.sound.on||!sim)return;
  const rings=Object.keys(sim.secretRingsTaken??{}).length,puffs=sim.secretPuffs?.length??0;
  if(sim!==this.sim){this.sim=sim;this.rings=rings;this.puffs=puffs;return;}
  for(let k=this.rings;k<rings;k++)this.ring(k);
  if(puffs>this.puffs)this.hit();
  this.rings=rings;this.puffs=puffs;
 }
 noise(){if(this.noiseBuffer)return this.noiseBuffer;const a=this.ctx,b=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=b.getChannelData(0);let seed=184;for(let i=0;i<d.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;d[i]=seed/2147483648-1;}return this.noiseBuffer=b;}
 crackle(){if(this.crackleBuffer)return this.crackleBuffer;const a=this.ctx,b=a.createBuffer(1,Math.round(a.sampleRate*.42),a.sampleRate),d=b.getChannelData(0);let seed=99;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  // Embers catching: sparse pops, densest at the start of the draw.
  for(let n=0;n<34;n++){const at=Math.floor(Math.pow(random(),1.6)*d.length*.92),size=.25+random()*.75,decay=a.sampleRate*(.0008+random()*.0025);for(let i=0;i<decay*6&&at+i<d.length;i++)d[at+i]+=(random()*2-1)*size*Math.exp(-i/decay);}
  return this.crackleBuffer=b;}
 // A short feedback echo shared by the chimes.
 echoBus(){if(this.echo)return this.echo;const a=this.ctx,input=a.createGain(),delay=a.createDelay(1),feedback=a.createGain(),tone=a.createBiquadFilter(),wet=a.createGain();
  delay.delayTime.value=.23;feedback.gain.value=.34;tone.type='lowpass';tone.frequency.value=2600;wet.gain.value=.42;
  input.connect(delay).connect(tone).connect(feedback).connect(delay);tone.connect(wet).connect(this.sound.master);return this.echo=input;}
 source(buffer,at,offset=0,rate=1){const s=this.ctx.createBufferSource();s.buffer=buffer;s.playbackRate.value=rate;s.start(at,Math.min(offset,Math.max(0,buffer.duration-1)));return s;}
 envelope(at,peak,attack,length){const g=this.ctx.createGain();g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(peak,at+attack);g.gain.exponentialRampToValueAtTime(.0001,at+length);return g;}
 ring(count=0){
  const a=this.ctx,at=a.currentTime+.005,out=this.out,wind=this.sound.buffers?.wind;
  // Through the smoke: air swelling past, brightening, then gone.
  const air=wind?this.source(wind,at,((count*7.3)%Math.max(1,wind.duration-2)),1.7):this.source(this.noise(),at,(count*.37)%1);
  const band=a.createBiquadFilter();band.type='bandpass';band.Q.value=1.1;band.frequency.setValueAtTime(320,at);band.frequency.exponentialRampToValueAtTime(1700,at+.22);band.frequency.exponentialRampToValueAtTime(480,at+.6);
  air.connect(band).connect(this.envelope(at,wind?.85:.16,.09,.62)).connect(out);air.stop(at+.7);
  // The chime: the next note up the scale for each ring caught on this Trip.
  const step=PENTATONIC[count%5]+12*(Math.floor(count/5)%3),hz=ROOT*Math.pow(2,step/12),bell=this.envelope(at,.075,.006,1.3),echo=this.echoBus();
  for(const [type,ratio,level] of [['sine',1,1],['sine',2.004,.32],['triangle',3.01,.10]]){const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=hz*ratio;g.gain.value=level;o.connect(g).connect(bell);o.start(at);o.stop(at+1.35);}
  bell.connect(out);bell.connect(echo);
 }
 hit(){
  const a=this.ctx,at=a.currentTime+.005,out=this.out,noise=this.noise();
  // The ember catching on the draw.
  const pops=this.source(this.crackle(),at),high=a.createBiquadFilter();high.type='highpass';high.frequency.value=1500;pops.connect(high).connect(this.envelope(at,.20,.004,.42)).connect(out);
  // A quick inhale...
  const draw=this.source(noise,at,.3),inhale=a.createBiquadFilter();inhale.type='bandpass';inhale.Q.value=.9;inhale.frequency.setValueAtTime(800,at);inhale.frequency.exponentialRampToValueAtTime(1900,at+.2);
  draw.connect(inhale).connect(this.envelope(at,.05,.12,.24)).connect(out);draw.stop(at+.3);
  // ...and the long exhale as the smoke leaves, under a low swell of lift.
  const exhaleAt=at+.16,breath=this.source(noise,exhaleAt,1.1),soft=a.createBiquadFilter();soft.type='lowpass';soft.Q.value=.7;soft.frequency.setValueAtTime(2300,exhaleAt);soft.frequency.exponentialRampToValueAtTime(420,exhaleAt+.8);
  breath.connect(soft).connect(this.envelope(exhaleAt,.12,.07,.85)).connect(out);breath.stop(exhaleAt+.9);
  const lift=a.createOscillator();lift.type='sine';lift.frequency.setValueAtTime(62,exhaleAt);lift.frequency.exponentialRampToValueAtTime(128,exhaleAt+.45);lift.connect(this.envelope(exhaleAt,.10,.08,.6)).connect(out);lift.start(exhaleAt);lift.stop(exhaleAt+.65);
 }
}
