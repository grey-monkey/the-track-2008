// Build 183: phones draw at a lower resolution while their GPU can't keep up.
// A frame that arrives late while the page's own work for it was short means
// the GPU, not the CPU, set the pace: drawing fewer pixels helps then, and only
// then. Every `window` riding frames the median frame interval and the median
// time the page spent on a frame are compared:
//  - slower than ~25 fps, with the page busy for under 60% of the interval:
//    one step down (0.1 of pixel ratio), never below `min`;
//  - faster than ~42 fps three windows in a row: half a step back up, never
//    above the preset's own ratio.
// A CPU-bound phone is busy for nearly the whole interval, so it keeps its
// resolution: blurring it would cost clarity and win nothing.
export class AdaptiveResolution{
 constructor(view,{max,min=.8,window=45,devicePixelRatio=globalThis.devicePixelRatio??1}={}){
  this.view=view;this.max=max;this.min=Math.min(min,max);this.window=window;this.dpr=devicePixelRatio;
  this.ratio=max;this.samples=[];this.calm=0;this.changes=[];
 }
 // Once per riding frame: time since the previous frame, and the page's own time on this one.
 frame(intervalMs,busyMs){
  if(!(intervalMs>0&&intervalMs<500&&busyMs>=0))return;// skip pauses and hidden tabs
  this.samples.push(intervalMs,busyMs);
  if(this.samples.length<this.window*2)return;
  const pick=k=>{const a=[];for(let i=k;i<this.samples.length;i+=2)a.push(this.samples[i]);a.sort((x,y)=>x-y);return a[a.length>>1];};
  const interval=pick(0),busy=pick(1);this.samples.length=0;
  if(interval>40&&busy<interval*.6&&this.ratio>this.min){this.calm=0;this.set(Math.max(this.min,this.ratio-.1),interval,busy);}
  else if(interval<24&&this.ratio<this.max){if(++this.calm>=3){this.calm=0;this.set(Math.min(this.max,this.ratio+.05),interval,busy);}}
  else this.calm=0;
 }
 set(ratio,interval,busy){
  this.ratio=Math.round(ratio*100)/100;
  this.changes.push({ratio:this.ratio,intervalMs:Math.round(interval),busyMs:Math.round(busy)});
  this.view.renderer.setPixelRatio(Math.min(this.dpr,this.ratio));this.view.resize();
 }
}
