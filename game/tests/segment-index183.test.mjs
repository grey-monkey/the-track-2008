import test from 'node:test';
import assert from 'node:assert/strict';
import {SegmentIndex} from '../source/segment-index.js';
import {roadPoints,throatPolygon,entrancePoints,route,FOOTPATH} from '../source/world.js';

// Build 182's recursive walk, kept here as the reference the flat walk must match bit for bit.
class Reference {
 constructor(points,closed=true){const edges=[];for(let i=closed?0:1;i<points.length;i++){const a=points[closed?i:i-1],b=points[closed?(i+1)%points.length:i];edges.push({a,b,xa:Math.min(a.x,b.x),xb:Math.max(a.x,b.x),za:Math.min(a.z,b.z),zb:Math.max(a.z,b.z)});}this.root=build(edges);}
 distance(x,z){let best=Infinity;const visit=n=>{const dx=Math.max(n.xa-x,0,x-n.xb),dz=Math.max(n.za-z,0,z-n.zb);if(dx*dx+dz*dz>best*best+1e-9)return;if(n.edges){for(const {a,b}of n.edges){const dx=b.x-a.x,dz=b.z-a.z,t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz)));best=Math.min(best,Math.hypot(x-a.x-t*dx,z-a.z-t*dz));}return;}const ca=n.left,cb=n.right,da=(x-ca.cx)**2+(z-ca.cz)**2,db=(x-cb.cx)**2+(z-cb.cz)**2;if(da<db){visit(ca);visit(cb);}else{visit(cb);visit(ca);}};visit(this.root);return best;}
 contains(x,z){let inside=false;const visit=n=>{if(z<n.za||z>=n.zb||x>=n.xb)return;if(n.edges){for(const {a,b}of n.edges)if((a.z>z)!==(b.z>z)&&x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x)inside=!inside;return;}visit(n.left);visit(n.right);};visit(this.root);return inside;}
}
function build(edges){const n={xa:Infinity,xb:-Infinity,za:Infinity,zb:-Infinity};for(const e of edges){n.xa=Math.min(n.xa,e.xa);n.xb=Math.max(n.xb,e.xb);n.za=Math.min(n.za,e.za);n.zb=Math.max(n.zb,e.zb);}n.cx=(n.xa+n.xb)/2;n.cz=(n.za+n.zb)/2;if(edges.length<=8)n.edges=edges;else{const axis=n.xb-n.xa>=n.zb-n.za?'x':'z';edges.sort((a,b)=>a[axis+'a']+a[axis+'b']-b[axis+'a']-b[axis+'b']);const mid=edges.length>>1;n.left=build(edges.slice(0,mid));n.right=build(edges.slice(mid));}return n;}

test('flat segment index answers exactly as the Build 182 recursive walk', () => {
 let seed=183;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/2**32;};
 const lines=[[roadPoints,true],[throatPolygon,true],[entrancePoints,false],[route,true],[FOOTPATH,false]];
 let checked=0;
 for(const [points,closed] of lines){
  const fast=new SegmentIndex(points,closed),slow=new Reference(points,closed);
  let xa=Infinity,xb=-Infinity,za=Infinity,zb=-Infinity;for(const p of points){xa=Math.min(xa,p.x);xb=Math.max(xb,p.x);za=Math.min(za,p.z);zb=Math.max(zb,p.z);}
  const probes=[];
  for(let i=0;i<20000;i++)probes.push([xa-60+(xb-xa+120)*rand(),za-60+(zb-za+120)*rand()]);
  // Points on and right beside the polyline, where ties and parity flips happen.
  for(const p of points)for(const d of [0,1e-9,.01,.5])probes.push([p.x+d,p.z],[p.x,p.z-d]);
  for(const [x,z] of probes){
   assert.equal(Object.is(fast.distance(x,z),slow.distance(x,z)),true,`distance at ${x},${z}`);
   if(closed)assert.equal(fast.contains(x,z),slow.contains(x,z),`contains at ${x},${z}`);
   checked++;
  }
 }
 assert.ok(checked>100000);
});
