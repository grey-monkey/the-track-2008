import test from 'node:test';
import assert from 'node:assert/strict';
import {AdaptiveResolution} from '../source/adaptive-resolution.js';

const fakeView=()=>{const v={ratio:null,resized:0,renderer:{setPixelRatio:r=>{v.ratio=r;}},resize:()=>{v.resized++;}};return v;};
const run=(a,frames,interval,busy)=>{for(let i=0;i<frames;i++)a.frame(interval,busy);};

test('a GPU-bound phone steps its resolution down, no lower than the floor', () => {
 const view=fakeView(),a=new AdaptiveResolution(view,{max:1.15,min:.8,devicePixelRatio:3});
 run(a,45,50,12);assert.equal(a.ratio,1.05);assert.equal(view.ratio,1.05);assert.equal(view.resized,1);
 run(a,45*10,50,12);assert.equal(a.ratio,.8);
});

test('a CPU-bound phone keeps its resolution', () => {
 const a=new AdaptiveResolution(fakeView(),{max:1.15});
 run(a,45*10,60,55);assert.equal(a.ratio,1.15);assert.equal(a.changes.length,0);
});

test('headroom brings resolution back up slowly, never past the preset', () => {
 const a=new AdaptiveResolution(fakeView(),{max:1.15});
 run(a,45*3,50,10);assert.equal(a.ratio,.85);
 run(a,45*2,16,8);assert.equal(a.ratio,.85,'needs three calm windows');
 run(a,45,16,8);assert.equal(a.ratio,.9);
 run(a,45*30,16,8);assert.equal(a.ratio,1.15);
 // Between the two thresholds nothing changes.
 run(a,45*10,33,10);assert.equal(a.ratio,1.15);
});

test('pauses and hidden-tab gaps are ignored', () => {
 const a=new AdaptiveResolution(fakeView(),{max:1.15});
 run(a,45*4,900,1);run(a,45*4,0,0);assert.equal(a.ratio,1.15);
});
