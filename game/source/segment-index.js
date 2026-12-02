// Exact segment queries over immutable map polylines. No resampling or grading.
// Build 183: the same tree, visited in the same order with the same pruning, so
// every answer is bit-identical to Build 182. The tree is walked with one reusable
// stack over flat arrays instead of a new recursive closure per query, and an
// edge's exact distance is only computed when it can beat the best so far.
// Loading asks a few million of these questions; phones spent seconds here.
export class SegmentIndex {
 constructor(points,closed=true){const edges=[];for(let i=closed?0:1;i<points.length;i++){const a=points[closed?i:i-1],b=points[closed?(i+1)%points.length:i];edges.push({a,b,xa:Math.min(a.x,b.x),xb:Math.max(a.x,b.x),za:Math.min(a.z,b.z),zb:Math.max(a.z,b.z)});}this.root=build(edges);
  // Flatten: per node its box, centre, children (or leaf edge range); per edge its ends.
  const nodes=[],flat=[];const walk=n=>{const id=nodes.length;nodes.push(n);if(n.edges){n.e0=flat.length/4;for(const {a,b}of n.edges)flat.push(a.x,a.z,b.x,b.z);n.e1=flat.length/4;}else{walk(n.left);walk(n.right);}return id;};walk(this.root);
  const count=nodes.length,index=new Map(nodes.map((n,i)=>[n,i]));
  this.box=new Float64Array(count*6);this.kids=new Int32Array(count*2);this.range=new Int32Array(count*2);this.edges=new Float64Array(flat);
  nodes.forEach((n,i)=>{this.box.set([n.xa,n.xb,n.za,n.zb,n.cx,n.cz],i*6);if(n.edges){this.kids[i*2]=-1;this.range[i*2]=n.e0;this.range[i*2+1]=n.e1;}else{this.kids[i*2]=index.get(n.left);this.kids[i*2+1]=index.get(n.right);}});
  this.stack=new Int32Array(Math.max(64,count));}
 distance(x,z){const box=this.box,kids=this.kids,range=this.range,e=this.edges,stack=this.stack;let best=Infinity,top=0;stack[top++]=0;
  while(top>0){const n=stack[--top],o=n*6;const dx=Math.max(box[o]-x,0,x-box[o+1]),dz=Math.max(box[o+2]-z,0,z-box[o+3]);if(dx*dx+dz*dz>best*best+1e-9)continue;
   const left=kids[n*2];
   if(left<0){for(let k=range[n*2],end=range[n*2+1];k<end;k++){const ax=e[k*4],az=e[k*4+1],ex=e[k*4+2]-ax,ez=e[k*4+3]-az,t=Math.max(0,Math.min(1,((x-ax)*ex+(z-az)*ez)/(ex*ex+ez*ez))),px=x-ax-t*ex,pz=z-az-t*ez;
     // hypot >= best whenever this holds, so Math.min would keep best anyway.
     if(px*px+pz*pz>best*best+1e-9)continue;best=Math.min(best,Math.hypot(px,pz));}continue;}
   const right=kids[n*2+1],la=left*6,ra=right*6,da=(x-box[la+4])**2+(z-box[la+5])**2,db=(x-box[ra+4])**2+(z-box[ra+5])**2;
   // Recursion visited the nearer child first: push it last.
   if(da<db){stack[top++]=right;stack[top++]=left;}else{stack[top++]=left;stack[top++]=right;}}
  return best;}
 contains(x,z){const box=this.box,kids=this.kids,range=this.range,e=this.edges,stack=this.stack;let inside=false,top=0;stack[top++]=0;
  while(top>0){const n=stack[--top],o=n*6;if(z<box[o+2]||z>=box[o+3]||x>=box[o+1])continue;const left=kids[n*2];
   if(left<0){for(let k=range[n*2],end=range[n*2+1];k<end;k++){const ax=e[k*4],az=e[k*4+1],bx=e[k*4+2],bz=e[k*4+3];if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside;}continue;}
   stack[top++]=kids[n*2+1];stack[top++]=left;}
  return inside;}
}
function build(edges){const n={xa:Infinity,xb:-Infinity,za:Infinity,zb:-Infinity};for(const e of edges){n.xa=Math.min(n.xa,e.xa);n.xb=Math.max(n.xb,e.xb);n.za=Math.min(n.za,e.za);n.zb=Math.max(n.zb,e.zb);}n.cx=(n.xa+n.xb)/2;n.cz=(n.za+n.zb)/2;if(edges.length<=8)n.edges=edges;else{const axis=n.xb-n.xa>=n.zb-n.za?'x':'z';edges.sort((a,b)=>a[axis+'a']+a[axis+'b']-b[axis+'a']-b[axis+'b']);const mid=edges.length>>1;n.left=build(edges.slice(0,mid));n.right=build(edges.slice(mid));}return n;}
