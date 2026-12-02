// Build 182 edits of the already credited board and rider clips; nothing
// generated. node authoring/audio182.mjs  ->  source/assets/recorded182/
// Spiky ticks are levelled (look-ahead de-click), ringing tones notched out,
// hiss softened and metal rings shortened. Rolling and powerslide loops have
// their own recipes: authoring/audio182-roll.html, audio182-slide.html.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),assets=path.join(here,'../source/assets');
function readWav(file){const b=fs.readFileSync(file);let p=12,fmt,data;while(p<b.length){const id=b.toString('ascii',p,p+4),size=b.readUInt32LE(p+4);if(id==='fmt ')fmt={channels:b.readUInt16LE(p+10),rate:b.readUInt32LE(p+12),bits:b.readUInt16LE(p+22)};if(id==='data')data={offset:p+8,size};p+=8+size+(size&1);}
 if(fmt.bits!==16)throw Error('16-bit PCM expected');const n=data.size/2/fmt.channels,x=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let c=0;c<fmt.channels;c++)s+=b.readInt16LE(data.offset+(i*fmt.channels+c)*2)/32768;x[i]=s/fmt.channels;}return{rate:fmt.rate,x};}
function writeWav(file,x,rate,seed=7){const dither=random(seed);const b=Buffer.alloc(44+x.length*2);b.write('RIFF',0);b.writeUInt32LE(36+x.length*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(x.length*2,40);
 for(let i=0;i<x.length;i++){const d=(dither()-dither())/32768;b.writeInt16LE(Math.max(-32768,Math.min(32767,Math.round((x[i]+d)*32767))),44+i*2);}fs.writeFileSync(file,b);}
const rms=(x,a=0,b=x.length)=>{let s=0;for(let i=a;i<b;i++)s+=x[i]*x[i];return Math.sqrt(s/Math.max(1,b-a));};
// Level short spikes above 3x the local loudness (20 ms RMS), 1 ms attack, 30 ms release.
function declick(x,rate,ratio=3){
 const w=Math.round(rate*.02),env=new Float32Array(x.length);let acc=0;const sq=x.map(v=>v*v);
 for(let i=0;i<x.length;i++){acc+=sq[i];if(i>=w)acc-=sq[i-w];env[i]=Math.sqrt(Math.max(0,acc)/Math.min(i+1,w));}
 // Local loudness is the median over ±150 ms, so a click cannot raise its own threshold.
 const local=new Float32Array(x.length),L=Math.round(rate*.15),step=Math.round(rate*.005),hop=Math.round(rate*.01);
 for(let i=0;i<x.length;i+=hop){const v=[];for(let j=Math.max(0,i-L);j<Math.min(x.length,i+L);j+=step)v.push(env[j]);v.sort((p,q)=>p-q);local.fill(v[v.length>>1],i,Math.min(x.length,i+hop));}
 // Look-ahead: the gain each spike needs, held ±1.5 ms, then smoothed both ways
 // (about 4 ms), so even a click a few samples long is levelled, not chopped.
 const need=new Float32Array(x.length);for(let i=0;i<x.length;i++)need[i]=Math.min(1,ratio*local[i]/Math.max(1e-6,Math.abs(x[i])));
 const h=Math.round(rate*.0015),held=new Float32Array(x.length);for(let i=0;i<x.length;i++){let m=1;for(let j=Math.max(0,i-h);j<=Math.min(x.length-1,i+h);j++)m=Math.min(m,need[j]);held[i]=m;}
 const k=Math.exp(-1/(rate*.004));let g=1;for(let i=0;i<x.length;i++){g=k*g+(1-k)*held[i];held[i]=Math.min(held[i],g);}g=1;for(let i=x.length-1;i>=0;i--){g=k*g+(1-k)*held[i];held[i]=Math.min(held[i],g);}
 return x.map((v,i)=>v*held[i]);
}
// Gentle tone: 2-pole low-pass and a 50 Hz high-pass (RBJ biquads).
function biquad(x,rate,type,hz,q=.707){const w=2*Math.PI*hz/rate,c=Math.cos(w),a=Math.sin(w)/(2*q);let b0,b1,b2;if(type==='low'){b0=(1-c)/2;b1=1-c;b2=b0;}else{b0=(1+c)/2;b1=-(1+c);b2=b0;}const a0=1+a,a1=-2*c,a2=1-a;const y=new Float32Array(x.length);let x1=0,x2=0,y1=0,y2=0;
 for(let i=0;i<x.length;i++){const v=(b0*x[i]+b1*x1+b2*x2-a1*y1-a2*y2)/a0;x2=x1;x1=x[i];y2=y1;y1=v;y[i]=v;}return y;}
// Narrow cut of a ringing tone (RBJ peaking EQ).
function notch(x,rate,hz,db=-9,q=4){const A=10**(db/40),w=2*Math.PI*hz/rate,c=Math.cos(w),al=Math.sin(w)/(2*q),b0=1+al*A,b1=-2*c,b2=1-al*A,a0=1+al/A,a1=-2*c,a2=1-al/A,y=new Float32Array(x.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const v=(b0*x[i]+b1*x1+b2*x2-a1*y1-a2*y2)/a0;x2=x1;x1=x[i];y2=y1;y1=v;y[i]=v;}return y;}
// Shorten a ring: fade out from `from` seconds over `over` seconds.
function fadeTail(x,rate,from,over){const a=Math.round(from*rate),n=Math.round(over*rate);return x.slice(0,a+n).map((v,i)=>i<a?v:v*Math.cos(Math.PI/2*(i-a)/n));}
function soften(x,rate,lowHz){return biquad(biquad(declick(x,rate),rate,'low',lowHz),rate,'high',50);}
// Seeded random dither, so rebuilding gives the same file.
function random(seed){let t=seed>>>0;return()=>{t+=0x6D2B79F5;let r=Math.imul(t^t>>>15,t|1);r^=r+Math.imul(r^r>>>7,r|61);return((r^r>>>14)>>>0)/4294967296;};}
function normalise(x,targetRms){const g=targetRms/rms(x);return x.map(v=>v*g);}
const outDir=path.join(assets,'recorded182');fs.mkdirSync(outDir,{recursive:true});
const clip=file=>readWav(path.join(assets,file)),save=(name,x,ref,rate,gain=1)=>writeWav(path.join(outDir,name),normalise(x,rms(ref)*gain),rate);
// Chatter: de-click, soften, notch the 5.4 kHz whistle.
const chatter=clip('recorded104/chatter.wav');save('chatter-soft.wav',notch(soften(chatter.x,chatter.rate,3400),chatter.rate,5400),chatter.x,chatter.rate,.85);
// Deck hits (seams, landings, pops): impact-3 was the harshest (25.6 dB crest,
// brightest); impact-2 rang at 1.2 kHz; impact-1 whistled at 5.4 kHz.
const i1=clip('recorded104/impact-1.wav'),i2=clip('recorded104/impact-2.wav'),i3=clip('recorded104/impact-3.wav');
save('impact-1-soft.wav',notch(soften(i1.x,i1.rate,4800),i1.rate,5400),i1.x,i1.rate);
save('impact-2-soft.wav',notch(soften(i2.x,i2.rate,4800),i2.rate,1227,-8,5),i2.x,i2.rate);
save('impact-3-soft.wav',fadeTail(soften(i3.x,i3.rate,3800),i3.rate,.18,.1),i3.x,i3.rate,.9);
// Metal (manholes, grates, grind start): ring at 5.8 kHz, tail shortened.
const metal=clip('recorded106/metal-contact.wav');save('metal-soft.wav',fadeTail(notch(soften(metal.x,metal.rate,4200),metal.rate,5836),metal.rate,.2,.12),metal.x,metal.rate,.9);
// Cloth swish on landings and jumps: less hiss.
const cloth=clip('recorded106/cloth-shift.wav');save('cloth-shift-soft.wav',soften(cloth.x,cloth.rate,4500),cloth.x,cloth.rate,.9);
console.log('wrote',fs.readdirSync(outDir).join(', '));
