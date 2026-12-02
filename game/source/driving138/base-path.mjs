import {LENGTH,clamp,bulb} from '../world.js';
import {carPath} from '../road-details.js';
// The shared reference every driving line is offset from (Build 138-182 geometry).
export const N=Math.ceil(LENGTH/.5),DS=LENGTH/N;
export const wrap=s=>(s%LENGTH+LENGTH)%LENGTH;
export const smooth=t=>{t=clamp(t,0,1);return t*t*t*(10+t*(-15+6*t));};
// Gaussian convolution removes tangent discontinuities at the old Bezier joins.
// The original road, cul-de-sac loop, gate and divot avoidance remain the reference.
function smoothPoint(s){let x=0,z=0,total=0;for(let d=-12;d<=12;d+=.5){const w=Math.exp(-.5*(d/3.5)**2),p=carPath(wrap(s+d));x+=p.x*w;z+=p.z*w;total+=w;}return{x:x/total,z:z/total};}
const reference=Array.from({length:N},(_,i)=>smoothPoint(i*DS));
const displacement=reference.map(p=>{const dx=p.x-bulb.x,dz=p.z-bulb.z,r=Math.hypot(dx,dz),extra=r<13&&r>1?2.4*(1-smooth((r-5)/8)):0;return{x:dx/Math.max(1,r)*extra,z:dz/Math.max(1,r)*extra};});
// Smooth the avoidance displacement along travelled distance, so entering the
// island clearance line never adds a sudden steering flick.
export const base=reference.map((p,i)=>{let x=0,z=0,total=0;for(let j=-36;j<=36;j++){const w=Math.exp(-.5*(j*DS/6)**2),d=displacement[(i+j+N)%N];x+=d.x*w;z+=d.z*w;total+=w;}return{x:p.x+x/total,z:p.z+z/total};});
export const point=(a,i)=>a[(i%N+N)%N];
// Heading of the reference at station i (central difference).
export function baseHeading(i){const before=point(base,i-1),after=point(base,i+1);return Math.atan2(after.z-before.z,after.x-before.x);}
export function curve(points,s){
 const f=wrap(s)/DS,i=Math.floor(f),t=f-i,p0=point(points,i-1),p1=point(points,i),p2=point(points,i+1),p3=point(points,i+2),out={};
 // Uniform cubic B-spline: continuous position, tangent AND curvature at every cell.
 for(const axis of ['x','z']){const a=(p0[axis]+4*p1[axis]+p2[axis])/6,b=(-p0[axis]+p2[axis])/2,c=(p0[axis]-2*p1[axis]+p2[axis])/2,d=(-p0[axis]+3*p1[axis]-3*p2[axis]+p3[axis])/6;out[axis]=a+t*(b+t*(c+t*d));out['d'+axis]=(b+t*(2*c+3*t*d))/DS;out['dd'+axis]=(2*c+6*t*d)/(DS*DS);}
 out.metric=Math.hypot(out.dx,out.dz);out.heading=Math.atan2(out.dz,out.dx);out.curvature=(out.dx*out.ddz-out.dz*out.ddx)/out.metric**3;return out;
}
