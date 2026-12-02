/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var zl=0,$o=1,Fl=2;var Jo=1,Ol=2,vn=3,In=0,Dt=1,Ut=2,Dn=0,hi=1,Ko=2,jo=3,Qo=4,Bl=5,qn=100,kl=101,Vl=102,Hl=103,Gl=104,Wl=200,Xl=201,ql=202,Yl=203,js=204,Qs=205,Zl=206,$l=207,Jl=208,Kl=209,jl=210,Ql=211,ec=212,tc=213,nc=214,L0=0,D0=1,U0=2,ui=3,N0=4,z0=5,F0=6,O0=7,e1=0,ic=1,rc=2,Un=0,sc=1,ac=2,oc=3,lc=4,cc=5,hc=6,uc=7;var t1=300,vi=301,yi=302,B0=303,k0=304,us=306,Yn=1e3,Xn=1001,e0=1002,Ot=1003,dc=1004;var ds=1005;var Yt=1006,V0=1007;var yn=1008;var fn=1009,n1=1010,i1=1011,hr=1012,H0=1013,Kn=1014,Jt=1015,ur=1016,G0=1017,W0=1018,dr=1020,r1=35902,s1=35899,a1=1021,o1=1022,kt=1023,Ki=1026,fr=1027,X0=1028,q0=1029,l1=1030,Y0=1031;var Z0=1033,fs=33776,ps=33777,ms=33778,gs=33779,$0=35840,J0=35841,K0=35842,j0=35843,Q0=36196,ea=37492,ta=37496,na=37808,ia=37809,ra=37810,sa=37811,aa=37812,oa=37813,la=37814,ca=37815,ha=37816,ua=37817,da=37818,fa=37819,pa=37820,ma=37821,ga=36492,xa=36494,_a=36495,va=36283,ya=36284,Ma=36285,Sa=36286;var Br=2300,t0=2301,Js=2302,yo=2400,Mo=2401,So=2402;var fc=3200,pc=3201;var c1=0,mc=1,Kt="",qt="srgb",di="srgb-linear",kr="linear",tt="srgb";var li=7680;var bo=519,gc=512,xc=513,_c=514,h1=515,vc=516,yc=517,Mc=518,Sc=519,n0=35044,H3=35048;var u1="300 es",cn=2e3,Vr=2001;var Pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rl=1234567,Nr=Math.PI/180,ji=180/Math.PI;function xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function d1(i,e){return(i%e+e)%e}function G3(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function W3(i,e,t){return i!==e?(t-i)/(e-i):0}function zr(i,e,t){return(1-t)*i+t*e}function X3(i,e,t,n){return zr(i,e,1-Math.exp(-t*n))}function q3(i,e=1){return e-Math.abs(d1(i,e*2)-e)}function Y3(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Z3(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $3(i,e){return i+Math.floor(Math.random()*(e-i+1))}function J3(i,e){return i+Math.random()*(e-i)}function K3(i){return i*(.5-Math.random())}function j3(i){i!==void 0&&(rl=i);let e=rl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Q3(i){return i*Nr}function eh(i){return i*ji}function th(i){return(i&i-1)===0&&i!==0}function nh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ih(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rh(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),f=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var f1={DEG2RAD:Nr,RAD2DEG:ji,generateUUID:xn,clamp:We,euclideanModulo:d1,mapLinear:G3,inverseLerp:W3,lerp:zr,damp:X3,pingpong:q3,smoothstep:Y3,smootherstep:Z3,randInt:$3,randFloat:J3,randFloatSpread:K3,seededRandom:j3,degToRad:Q3,radToDeg:eh,isPowerOfTwo:th,ceilPowerOfTwo:nh,floorPowerOfTwo:ih,setQuaternionFromProperEuler:rh,normalize:et,denormalize:ln},ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-o,d=l*f+c*p+h*g+u*x,S=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let C=Math.sqrt(v),w=Math.atan2(C,d*S);m=Math.sin(m*w)/C,o=Math.sin(o*w)/C}let _=o*S;if(l=l*m+f*_,c=c*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-o*p,e[t+2]=c*g+h*p+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),f=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qa.copy(this).projectOnVector(e),this.sub(qa)}reflect(e){return this.sub(qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new P,sl=new hn,Ve=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=r[0],m=r[3],d=r[6],S=r[1],v=r[4],_=r[7],C=r[2],w=r[5],E=r[8];return s[0]=a*x+o*S+l*C,s[3]=a*m+o*v+l*w,s[6]=a*d+o*_+l*E,s[1]=c*x+h*S+u*C,s[4]=c*m+h*v+u*w,s[7]=c*d+h*_+u*E,s[2]=f*x+p*S+g*C,s[5]=f*m+p*v+g*w,s[8]=f*d+p*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,p=c*s-a*l,g=t*u+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(o*n-r*a)*x,e[3]=f*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ya.makeScale(e,t)),this}rotate(e){return this.premultiply(Ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ya=new Ve;function p1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bc(){let i=Qi("canvas");return i.style.display="block",i}var al={};function er(i){i in al||(al[i]=!0,console.warn(i))}function Tc(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ol=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sh(){let i={enabled:!0,workingColorSpace:di,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===tt&&(r.r=Rn(r.r),r.g=Rn(r.g),r.b=Rn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Kt?kr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[di]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var $e=sh();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Li,i0=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Li===void 0&&(Li=Qi("canvas")),Li.width=e.width,Li.height=e.height;let r=Li.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Rn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ah=0,tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Za(r[a].image)):s.push(Za(r[a]))}else s=Za(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?i0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var oh=0,$a=new P,Ct=class i extends Pn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xn,r=Xn,s=Yt,a=yn,o=kt,l=fn,c=i.DEFAULT_ANISOTROPY,h=Kt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=xn(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($a).x}get height(){return this.source.getSize($a).y}get depth(){return this.source.getSize($a).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==t1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case e0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case e0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=t1;Ct.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,C=(d+1)/2,w=(h+f)/4,E=(u+x)/4,R=(g+m)/4;return v>_&&v>C?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=w/n,s=E/n):_>C?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=w/r,s=R/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=E/s,r=R/s),this.set(n,r,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},r0=class extends Pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Ct(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends r0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends Ct{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var s0=class extends Ct{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,sn):sn.fromBufferAttribute(s,a),sn.applyMatrix4(e.matrixWorld),this.expandByPoint(sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bs.copy(n.boundingBox)),bs.applyMatrix4(e.matrixWorld),this.union(bs)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sn),sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),Ts.subVectors(this.max,Tr),Di.subVectors(e.a,Tr),Ui.subVectors(e.b,Tr),Ni.subVectors(e.c,Tr),Bn.subVectors(Ui,Di),kn.subVectors(Ni,Ui),ri.subVectors(Di,Ni);let t=[0,-Bn.z,Bn.y,0,-kn.z,kn.y,0,-ri.z,ri.y,Bn.z,0,-Bn.x,kn.z,0,-kn.x,ri.z,0,-ri.x,-Bn.y,Bn.x,0,-kn.y,kn.x,0,-ri.y,ri.x,0];return!Ja(t,Di,Ui,Ni,Ts)||(t=[1,0,0,0,1,0,0,0,1],!Ja(t,Di,Ui,Ni,Ts))?!1:(ws.crossVectors(Bn,kn),t=[ws.x,ws.y,ws.z],Ja(t,Di,Ui,Ni,Ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bn=[new P,new P,new P,new P,new P,new P,new P,new P],sn=new P,bs=new mt,Di=new P,Ui=new P,Ni=new P,Bn=new P,kn=new P,ri=new P,Tr=new P,Ts=new P,ws=new P,si=new P;function Ja(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){si.fromArray(i,s);let o=r.x*Math.abs(si.x)+r.y*Math.abs(si.y)+r.z*Math.abs(si.z),l=e.dot(si),c=t.dot(si),h=n.dot(si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var lh=new mt,wr=new P,Ka=new P,Ln=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lh.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(wr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Ka)),this.expandByPoint(wr.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tn=new P,ja=new P,Es=new P,Vn=new P,Qa=new P,As=new P,eo=new P,nr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ja.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(ja);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Es),o=Vn.dot(this.direction),l=-Vn.dot(Es),c=Vn.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ja).addScaledVector(Es,f),p}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let n=Tn.dot(this.direction),r=Tn.dot(Tn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,r,s){Qa.subVectors(t,e),As.subVectors(n,e),eo.crossVectors(Qa,As);let a=this.direction.dot(eo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,e);let l=o*this.direction.dot(As.crossVectors(Vn,As));if(l<0)return null;let c=o*this.direction.dot(Qa.cross(Vn));if(c<0||l+c>a)return null;let h=-o*Vn.dot(eo);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,f,p,g,x,m)}set(e,t,n,r,s,a,o,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/zi.setFromMatrixColumn(e,0).length(),s=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ch,e,hh)}lookAt(e,t,n){let r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Hn.crossVectors(n,Wt),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Hn.crossVectors(n,Wt)),Hn.normalize(),Cs.crossVectors(Wt,Hn),r[0]=Hn.x,r[4]=Cs.x,r[8]=Wt.x,r[1]=Hn.y,r[5]=Cs.y,r[9]=Wt.y,r[2]=Hn.z,r[6]=Cs.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],S=n[3],v=n[7],_=n[11],C=n[15],w=r[0],E=r[4],R=r[8],M=r[12],b=r[1],I=r[5],U=r[9],O=r[13],V=r[2],H=r[6],G=r[10],j=r[14],X=r[3],ue=r[7],xe=r[11],ye=r[15];return s[0]=a*w+o*b+l*V+c*X,s[4]=a*E+o*I+l*H+c*ue,s[8]=a*R+o*U+l*G+c*xe,s[12]=a*M+o*O+l*j+c*ye,s[1]=h*w+u*b+f*V+p*X,s[5]=h*E+u*I+f*H+p*ue,s[9]=h*R+u*U+f*G+p*xe,s[13]=h*M+u*O+f*j+p*ye,s[2]=g*w+x*b+m*V+d*X,s[6]=g*E+x*I+m*H+d*ue,s[10]=g*R+x*U+m*G+d*xe,s[14]=g*M+x*O+m*j+d*ye,s[3]=S*w+v*b+_*V+C*X,s[7]=S*E+v*I+_*H+C*ue,s[11]=S*R+v*U+_*G+C*xe,s[15]=S*M+v*O+_*j+C*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*u-r*c*u-s*o*f+n*c*f+r*o*p-n*l*p)+x*(+t*l*p-t*c*f+s*a*f-r*a*p+r*c*h-s*l*h)+m*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+d*(-r*o*h-t*l*u+t*o*f+r*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],S=u*m*c-x*f*c+x*l*p-o*m*p-u*l*d+o*f*d,v=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,_=h*x*c-g*u*c+g*o*p-a*x*p-h*o*d+a*u*d,C=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,w=t*S+n*v+r*_+s*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=S*E,e[1]=(x*f*s-u*m*s-x*r*p+n*m*p+u*r*d-n*f*d)*E,e[2]=(o*m*s-x*l*s+x*r*c-n*m*c-o*r*d+n*l*d)*E,e[3]=(u*l*s-o*f*s-u*r*c+n*f*c+o*r*p-n*l*p)*E,e[4]=v*E,e[5]=(h*m*s-g*f*s+g*r*p-t*m*p-h*r*d+t*f*d)*E,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*d-t*l*d)*E,e[7]=(a*f*s-h*l*s+h*r*c-t*f*c-a*r*p+t*l*p)*E,e[8]=_*E,e[9]=(g*u*s-h*x*s-g*n*p+t*x*p+h*n*d-t*u*d)*E,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*d+t*o*d)*E,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*E,e[12]=C*E,e[13]=(h*x*r-g*u*r+g*n*f-t*x*f-h*n*m+t*u*m)*E,e[14]=(g*o*r-a*x*r-g*n*l+t*x*l+a*n*m-t*o*m)*E,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,p=s*h,g=s*u,x=a*h,m=a*u,d=o*u,S=l*c,v=l*h,_=l*u,C=n.x,w=n.y,E=n.z;return r[0]=(1-(x+d))*C,r[1]=(p+_)*C,r[2]=(g-v)*C,r[3]=0,r[4]=(p-_)*w,r[5]=(1-(f+d))*w,r[6]=(m+S)*w,r[7]=0,r[8]=(g+v)*E,r[9]=(m-S)*E,r[10]=(1-(f+x))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=zi.set(r[0],r[1],r[2]).length(),a=zi.set(r[4],r[5],r[6]).length(),o=zi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],an.copy(this);let c=1/s,h=1/a,u=1/o;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,t.setFromRotationMatrix(an),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=cn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===cn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Vr)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=cn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===cn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Vr)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zi=new P,an=new Ke,ch=new P(0,0,0),hh=new P(1,1,1),Hn=new P,Cs=new P,Wt=new P,cl=new Ke,hl=new hn,un=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hl.setFromEuler(this),this.setFromQuaternion(hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uh=0,ul=new P,Fi=new hn,wn=new Ke,Rs=new P,Er=new P,dh=new P,fh=new hn,dl=new P(1,0,0),fl=new P(0,1,0),pl=new P(0,0,1),ml={type:"added"},ph={type:"removed"},Oi={type:"childadded",child:null},to={type:"childremoved",child:null},bt=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new un,n=new hn,r=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ve}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(dl,e)}rotateY(e){return this.rotateOnAxis(fl,e)}rotateZ(e){return this.rotateOnAxis(pl,e)}translateOnAxis(e,t){return ul.copy(e).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dl,e)}translateY(e){return this.translateOnAxis(fl,e)}translateZ(e){return this.translateOnAxis(pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rs.copy(e):Rs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Er,Rs,this.up):wn.lookAt(Rs,Er,this.up),this.quaternion.setFromRotationMatrix(wn),r&&(wn.extractRotation(r.matrixWorld),Fi.setFromRotationMatrix(wn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ml),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ph),to.child=e,this.dispatchEvent(to),to.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ml),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,dh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,fh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};bt.DEFAULT_UP=new P(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new P,En=new P,no=new P,An=new P,Bi=new P,ki=new P,gl=new P,io=new P,ro=new P,so=new P,ao=new at,oo=new at,lo=new at,Cn=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),on.subVectors(e,t),r.cross(on);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){on.subVectors(r,t),En.subVectors(n,t),no.subVectors(e,t);let a=on.dot(on),o=on.dot(En),l=on.dot(no),c=En.dot(En),h=En.dot(no),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return ao.setScalar(0),oo.setScalar(0),lo.setScalar(0),ao.fromBufferAttribute(e,t),oo.fromBufferAttribute(e,n),lo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ao,s.x),a.addScaledVector(oo,s.y),a.addScaledVector(lo,s.z),a}static isFrontFacing(e,t,n,r){return on.subVectors(n,t),En.subVectors(e,t),on.cross(En).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),En.subVectors(this.a,this.b),on.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Bi.subVectors(r,n),ki.subVectors(s,n),io.subVectors(e,n);let l=Bi.dot(io),c=ki.dot(io);if(l<=0&&c<=0)return t.copy(n);ro.subVectors(e,r);let h=Bi.dot(ro),u=ki.dot(ro);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Bi,a);so.subVectors(e,s);let p=Bi.dot(so),g=ki.dot(so);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ki,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return gl.subVectors(s,r),o=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(gl,o);let d=1/(m+x+f);return a=x*d,o=f*d,t.copy(n).addScaledVector(Bi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function co(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=$e.workingColorSpace){if(e=d1(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=co(a,s,e+1/3),this.g=co(a,s,e),this.b=co(a,s,e-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(e,t=qt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=wc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return $e.workingToColorSpace(Et.copy(this),e),Math.round(We(Et.r*255,0,255))*65536+Math.round(We(Et.g*255,0,255))*256+Math.round(We(Et.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Et.copy(this),t);let n=Et.r,r=Et.g,s=Et.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=qt){$e.workingToColorSpace(Et.copy(this),e);let t=Et.r,n=Et.g,r=Et.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(Is);let n=zr(Gn.h,Is.h,t),r=zr(Gn.s,Is.s,t),s=zr(Gn.l,Is.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new ze;ze.NAMES=wc;var mh=0,_n=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=xn(),this.name="",this.type="Material",this.blending=hi,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=js,this.blendDst=Qs,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=li,this.stencilZFail=li,this.stencilZPass=li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==js&&(n.blendSrc=this.blendSrc),this.blendDst!==Qs&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=e1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xt=new P,Ps=new ae,gh=0,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=n0,this.updateRanges=[],this.gpuType=Jt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ps.fromBufferAttribute(this,t),Ps.applyMatrix3(e),this.setXY(t,Ps.x,Ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),r=et(r,this.array),s=et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==n0&&(e.usage=this.usage),e}};var Gr=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ke=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},xh=0,en=new Ke,ho=new bt,Vi=new P,Xt=new mt,Ar=new mt,St=new P,ct=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(p1(e)?Wr:Gr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Xt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Xt.min,Ar.min),Xt.expandByPoint(St),St.addVectors(Xt.max,Ar.max),Xt.expandByPoint(St)):(Xt.expandByPoint(Ar.min),Xt.expandByPoint(Ar.max))}Xt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)St.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(St));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)St.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(e,c),St.add(Vi)),r=Math.max(r,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new P,l[R]=new P;let c=new P,h=new P,u=new P,f=new ae,p=new ae,g=new ae,x=new P,m=new P;function d(R,M,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[R].add(x),o[M].add(x),o[b].add(x),l[R].add(m),l[M].add(m),l[b].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,M=S.length;R<M;++R){let b=S[R],I=b.start,U=b.count;for(let O=I,V=I+U;O<V;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new P,_=new P,C=new P,w=new P;function E(R){C.fromBufferAttribute(r,R),w.copy(C);let M=o[R];v.copy(M),v.sub(C.multiplyScalar(C.dot(M))).normalize(),_.crossVectors(w,M);let I=_.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,M=S.length;R<M;++R){let b=S[R],I=b.start,U=b.count;for(let O=I,V=I+U;O<V;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new P,s=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xl=new Ke,ai=new nr,Ls=new Ln,_l=new P,Ds=new P,Us=new P,Ns=new P,uo=new P,zs=new P,vl=new P,Fs=new P,ht=class extends bt{constructor(e=new ct,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){zs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(uo.fromBufferAttribute(u,e),a?zs.addScaledVector(uo,h):zs.addScaledVector(uo.sub(t),h))}t.add(zs)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(s),ai.copy(e.ray).recast(e.near),!(Ls.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Ls,_l)===null||ai.origin.distanceToSquared(_l)>(e.far-e.near)**2))&&(xl.copy(s).invert(),ai.copy(e.ray).applyMatrix4(xl),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ai)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,C=v;_<C;_+=3){let w=o.getX(_),E=o.getX(_+1),R=o.getX(_+2);r=Os(this,d,e,n,c,h,u,w,E,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let S=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);r=Os(this,a,e,n,c,h,u,S,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,C=v;_<C;_+=3){let w=_,E=_+1,R=_+2;r=Os(this,d,e,n,c,h,u,w,E,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let S=m,v=m+1,_=m+2;r=Os(this,a,e,n,c,h,u,S,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function _h(i,e,t,n,r,s,a,o){let l;if(e.side===Dt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===In,o),l===null)return null;Fs.copy(o),Fs.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fs);return c<t.near||c>t.far?null:{distance:c,point:Fs.clone(),object:i}}function Os(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ds),i.getVertexPosition(l,Us),i.getVertexPosition(c,Ns);let h=_h(i,e,t,n,Ds,Us,Ns,vl);if(h){let u=new P;Cn.getBarycoord(vl,Ds,Us,Ns,u),r&&(h.uv=Cn.getInterpolatedAttribute(r,o,l,c,u,new ae)),s&&(h.uv1=Cn.getInterpolatedAttribute(s,o,l,c,u,new ae)),a&&(h.normal=Cn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};Cn.getNormal(Ds,Us,Ns,f.normal),h.face=f,h.barycoord=u}return h}var Zn=class i extends ct{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2));function g(x,m,d,S,v,_,C,w,E,R,M){let b=_/E,I=C/R,U=_/2,O=C/2,V=w/2,H=E+1,G=R+1,j=0,X=0,ue=new P;for(let xe=0;xe<G;xe++){let ye=xe*I-O;for(let Be=0;Be<H;Be++){let Ye=Be*b-U;ue[x]=Ye*S,ue[m]=ye*v,ue[d]=V,c.push(ue.x,ue.y,ue.z),ue[x]=0,ue[m]=0,ue[d]=w>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(Be/E),u.push(1-xe/R),j+=1}}for(let xe=0;xe<R;xe++)for(let ye=0;ye<E;ye++){let Be=f+ye+H*xe,Ye=f+ye+H*(xe+1),Qe=f+(ye+1)+H*(xe+1),Ze=f+(ye+1)+H*xe;l.push(Be,Ye,Ze),l.push(Ye,Qe,Ze),X+=6}o.addGroup(p,X,M),p+=X,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Mi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Rt(i){let e={};for(let t=0;t<i.length;t++){let n=Mi(i[t]);for(let r in n)e[r]=n[r]}return e}function vh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function m1(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Ec={clone:Mi,merge:Rt},yh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yh,this.fragmentShader=Mh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mi(e.uniforms),this.uniformsGroups=vh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xr=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wn=new P,yl=new ae,Ml=new ae,At=class extends Xr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z)}getViewSize(e,t){return this.getViewBounds(e,yl,Ml),t.subVectors(Ml,yl)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hi=-90,Gi=1,a0=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new At(Hi,Gi,e,t);r.layers=this.layers,this.add(r);let s=new At(Hi,Gi,e,t);s.layers=this.layers,this.add(s);let a=new At(Hi,Gi,e,t);a.layers=this.layers,this.add(a);let o=new At(Hi,Gi,e,t);o.layers=this.layers,this.add(o);let l=new At(Hi,Gi,e,t);l.layers=this.layers,this.add(l);let c=new At(Hi,Gi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qr=class extends Ct{constructor(e=[],t=vi,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},o0=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new qr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Zn(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:Mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:Dn});s.uniforms.tEquirect.value=t;let a=new ht(r,s),o=t.minFilter;return t.minFilter===yn&&(t.minFilter=Yt),new a0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},ci=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sh={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sh)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},To=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fi=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},l0=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=n0,this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pt=new P,Yr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),r=et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),r=et(r,this.array),s=et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},c0=class extends _n{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wi,Cr=new P,Xi=new P,qi=new P,Yi=new ae,Rr=new ae,Ac=new Ke,Bs=new P,Ir=new P,ks=new P,Sl=new ae,fo=new ae,bl=new ae,wo=class extends bt{constructor(e=new c0){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new l0(t,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new Yr(n,3,0,!1)),Wi.setAttribute("uv",new Yr(n,2,3,!1))}this.geometry=Wi,this.material=e,this.center=new ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),Ac.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-qi.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;Vs(Bs.set(-.5,-.5,0),qi,a,Xi,r,s),Vs(Ir.set(.5,-.5,0),qi,a,Xi,r,s),Vs(ks.set(.5,.5,0),qi,a,Xi,r,s),Sl.set(0,0),fo.set(1,0),bl.set(1,1);let o=e.ray.intersectTriangle(Bs,Ir,ks,!1,Cr);if(o===null&&(Vs(Ir.set(-.5,.5,0),qi,a,Xi,r,s),fo.set(0,1),o=e.ray.intersectTriangle(Bs,ks,Ir,!1,Cr),o===null))return;let l=e.ray.origin.distanceTo(Cr);l<e.near||l>e.far||t.push({distance:l,point:Cr.clone(),uv:Cn.getInterpolation(Cr,Bs,Ir,ks,Sl,fo,bl,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Vs(i,e,t,n,r,s){Yi.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Rr.x=s*Yi.x-r*Yi.y,Rr.y=r*Yi.x+s*Yi.y):Rr.copy(Yi),i.copy(e),i.x+=Rr.x,i.y+=Rr.y,i.applyMatrix4(Ac)}var sr=class extends Ct{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Ot,h=Ot,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zr=class extends Lt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zi=new Ke,Tl=new Ke,Hs=[],wl=new mt,bh=new Ke,Pr=new ht,Lr=new Ln,Eo=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,bh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),wl.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(wl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),Lr.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),e.ray.intersectsSphere(Lr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Zi),Tl.multiplyMatrices(n,Zi),Pr.matrixWorld=Tl,Pr.raycast(e,Hs);for(let a=0,o=Hs.length;a<o;a++){let l=Hs[a];l.instanceId=s,l.object=this,t.push(l)}Hs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(r*this.count),r,this.count,X0,Jt));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},po=new P,Th=new P,wh=new Ve,mn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=po.subVectors(n,t).cross(Th.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(po),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wh.getNormalMatrix(e),r=this.coplanarPoint(po).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},oi=new Ln,Eh=new ae(.5,.5),Gs=new P,ar=class{constructor(e=new mn,t=new mn,n=new mn,r=new mn,s=new mn,a=new mn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],p=s[7],g=s[8],x=s[9],m=s[10],d=s[11],S=s[12],v=s[13],_=s[14],C=s[15];if(r[0].setComponents(c-a,p-h,d-g,C-S).normalize(),r[1].setComponents(c+a,p+h,d+g,C+S).normalize(),r[2].setComponents(c+o,p+u,d+x,C+v).normalize(),r[3].setComponents(c-o,p-u,d-x,C-v).normalize(),n)r[4].setComponents(l,f,m,_).normalize(),r[5].setComponents(c-l,p-f,d-m,C-_).normalize();else if(r[4].setComponents(c-l,p-f,d-m,C-_).normalize(),t===cn)r[5].setComponents(c+l,p+f,d+m,C+_).normalize();else if(t===Vr)r[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){oi.center.set(0,0,0);let t=Eh.distanceTo(e.center);return oi.radius=.7071067811865476+t,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Gs.x=r.normal.x>0?e.max.x:e.min.x,Gs.y=r.normal.y>0?e.max.y:e.min.y,Gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var h0=class extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},u0=new P,d0=new P,El=new Ke,Dr=new nr,Ws=new Ln,mo=new P,Al=new P,Ao=class extends bt{constructor(e=new ct,t=new h0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)u0.fromBufferAttribute(t,r-1),d0.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=u0.distanceTo(d0);e.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),Ws.radius+=s,e.ray.intersectsSphere(Ws)===!1)return;El.copy(r).invert(),Dr.copy(e.ray).applyMatrix4(El);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let d=h.getX(x),S=h.getX(x+1),v=Xs(this,e,Dr,l,d,S,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=Xs(this,e,Dr,l,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let d=Xs(this,e,Dr,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Xs(this,e,Dr,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Xs(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(u0.fromBufferAttribute(o,r),d0.fromBufferAttribute(o,s),t.distanceSqToSegment(u0,d0,mo,Al)>n)return;mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mo);if(!(c<e.near||c>e.far))return{distance:c,point:Al.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Co=class extends Ct{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$r=class extends Ct{constructor(e,t,n=Kn,r,s,a,o=Ot,l=Ot,c,h=Ki,u=1){if(h!==Ki&&h!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jr=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ro=class i extends ct{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new P,h=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},f0=class i extends ct{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;S(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(p,2));function S(){let _=new P,C=new P,w=0,E=(t-e)/n;for(let R=0;R<=s;R++){let M=[],b=R/s,I=b*(t-e)+e;for(let U=0;U<=r;U++){let O=U/r,V=O*l+o,H=Math.sin(V),G=Math.cos(V);C.x=I*H,C.y=-b*n+m,C.z=I*G,u.push(C.x,C.y,C.z),_.set(H,E,G).normalize(),f.push(_.x,_.y,_.z),p.push(O,1-b),M.push(g++)}x.push(M)}for(let R=0;R<r;R++)for(let M=0;M<s;M++){let b=x[M][R],I=x[M+1][R],U=x[M+1][R+1],O=x[M][R+1];(e>0||M!==0)&&(h.push(b,I,O),w+=3),(t>0||M!==s-1)&&(h.push(I,U,O),w+=3)}c.addGroup(d,w,0),d+=w}function v(_){let C=g,w=new ae,E=new P,R=0,M=_===!0?e:t,b=_===!0?1:-1;for(let U=1;U<=r;U++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),g++;let I=g;for(let U=0;U<=r;U++){let V=U/r*l+o,H=Math.cos(V),G=Math.sin(V);E.x=M*G,E.y=m*b,E.z=M*H,u.push(E.x,E.y,E.z),f.push(0,b,0),w.x=H*.5+.5,w.y=G*.5*b+.5,p.push(w.x,w.y),g++}for(let U=0;U<r;U++){let O=C+U,V=I+U;_===!0?h.push(V,V+1,O):h.push(V+1,V,O),R+=3}c.addGroup(d,R,_===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Io=class i extends f0{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kr=class i extends ct{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(s.slice(),3)),this.setAttribute("uv",new ke(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let v=new P,_=new P,C=new P;for(let w=0;w<t.length;w+=3)p(t[w+0],v),p(t[w+1],_),p(t[w+2],C),l(v,_,C,S)}function l(S,v,_,C){let w=C+1,E=[];for(let R=0;R<=w;R++){E[R]=[];let M=S.clone().lerp(_,R/w),b=v.clone().lerp(_,R/w),I=w-R;for(let U=0;U<=I;U++)U===0&&R===w?E[R][U]=M:E[R][U]=M.clone().lerp(b,U/I)}for(let R=0;R<w;R++)for(let M=0;M<2*(w-R)-1;M++){let b=Math.floor(M/2);M%2===0?(f(E[R][b+1]),f(E[R+1][b]),f(E[R][b])):(f(E[R][b+1]),f(E[R+1][b+1]),f(E[R+1][b]))}}function c(S){let v=new P;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(S),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){let S=new P;for(let v=0;v<s.length;v+=3){S.x=s[v+0],S.y=s[v+1],S.z=s[v+2];let _=m(S)/2/Math.PI+.5,C=d(S)/Math.PI+.5;a.push(_,1-C)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){let v=a[S+0],_=a[S+2],C=a[S+4],w=Math.max(v,_,C),E=Math.min(v,_,C);w>.9&&E<.1&&(v<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),C<.2&&(a[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function p(S,v){let _=S*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let S=new P,v=new P,_=new P,C=new P,w=new ae,E=new ae,R=new ae;for(let M=0,b=0;M<s.length;M+=9,b+=6){S.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),w.set(a[b+0],a[b+1]),E.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),C.copy(S).add(v).add(_).divideScalar(3);let I=m(C);x(w,b+0,S,I),x(E,b+2,v,I),x(R,b+4,_,I)}}function x(S,v,_,C){C<0&&S.x===1&&(a[v]=S.x-1),_.x===0&&_.z===0&&(a[v]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Zt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],f=n[r+1]-h,p=(a-h)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ae:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,r=[],s=[],a=[],o=new P,l=new Ke;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(We(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(We(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},or=class extends Zt{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},p0=class extends or{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function g1(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,r(a,o,f,p)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var qs=new P,go=new g1,xo=new g1,_o=new g1,m0=class extends Zt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new P){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(qs.subVectors(r[0],r[1]).add(r[0]),c=qs);let u=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(qs.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=qs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),go.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),xo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),_o.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(go.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),xo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_o.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(go.calc(l),xo.calc(l),_o.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cl(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Ah(i,e){let t=1-i;return t*t*e}function Ch(i,e){return 2*(1-i)*i*e}function Rh(i,e){return i*i*e}function Fr(i,e,t,n){return Ah(i,e)+Ch(i,t)+Rh(i,n)}function Ih(i,e){let t=1-i;return t*t*t*e}function Ph(i,e){let t=1-i;return 3*t*t*i*e}function Lh(i,e){return 3*(1-i)*i*i*e}function Dh(i,e){return i*i*i*e}function Or(i,e,t,n,r){return Ih(i,e)+Ph(i,t)+Lh(i,n)+Dh(i,r)}var jr=class extends Zt{constructor(e=new ae,t=new ae,n=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ae){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,r.x,s.x,a.x,o.x),Or(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},g0=class extends Zt{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,r.x,s.x,a.x,o.x),Or(e,r.y,s.y,a.y,o.y),Or(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qr=class extends Zt{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},x0=class extends Zt{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},es=class extends Zt{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Fr(e,r.x,s.x,a.x),Fr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ts=class extends Zt{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Fr(e,r.x,s.x,a.x),Fr(e,r.y,s.y,a.y),Fr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ns=class extends Zt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Cl(o,l.x,c.x,h.x,u.x),Cl(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},_0=Object.freeze({__proto__:null,ArcCurve:p0,CatmullRomCurve3:m0,CubicBezierCurve:jr,CubicBezierCurve3:g0,EllipseCurve:or,LineCurve:Qr,LineCurve3:x0,QuadraticBezierCurve:es,QuadraticBezierCurve3:ts,SplineCurve:ns}),v0=class extends Zt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _0[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new _0[r.type]().fromJSON(r))}return this}},is=class extends v0{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qr(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new es(this.currentPoint.clone(),new ae(e,t),new ae(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new jr(this.currentPoint.clone(),new ae(e,t),new ae(n,r),new ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ns(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new or(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rs=class extends is{constructor(e){super(e),this.uuid=xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new is().fromJSON(r))}return this}};function Uh(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Cc(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Bh(i,e,s,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){let p=i[f],g=i[f+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ss(s,a,t,o,l,c,0),a}function Cc(i,e,t,n,r){let s;if(r===Jh(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Rl(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Rl(a/n|0,i[a],i[a+1],s);return s&&lr(s,s.next)&&(os(s),s=s.next),s}function pi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lr(t,t.next)||ft(t.prev,t,t.next)===0)){if(os(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ss(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Wh(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?zh(i,n,r,s):Nh(i)){e.push(l.i,i.i,c.i),os(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Fh(pi(i),e),ss(i,e,t,n,r,s,2)):a===2&&Oh(i,e,t,n,r,s):ss(pi(i),e,t,n,r,s,1);break}}}function Nh(i){let e=i.prev,t=i,n=i.next;if(ft(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,s,a),u=Math.min(o,l,c),f=Math.max(r,s,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Ur(r,o,s,l,a,c,g.x,g.y)&&ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zh(i,e,t,n){let r=i.prev,s=i,a=i.next;if(ft(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,f=a.y,p=Math.min(o,l,c),g=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),d=Po(p,g,e,t,n),S=Po(x,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=d&&_&&_.z<=S;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&Ur(o,h,l,u,c,f,v.x,v.y)&&ft(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Ur(o,h,l,u,c,f,_.x,_.y)&&ft(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&Ur(o,h,l,u,c,f,v.x,v.y)&&ft(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=S;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Ur(o,h,l,u,c,f,_.x,_.y)&&ft(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fh(i,e){let t=i;do{let n=t.prev,r=t.next.next;!lr(n,r)&&Ic(n,t,t.next,r)&&as(n,r)&&as(r,n)&&(e.push(n.i,t.i,r.i),os(t),os(t.next),t=i=r),t=t.next}while(t!==i);return pi(t)}function Oh(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yh(a,o)){let l=Pc(a,o);a=pi(a,a.next),l=pi(l,l.next),ss(a,e,t,n,r,s,0),ss(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Bh(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=Cc(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(qh(c))}r.sort(kh);for(let s=0;s<r.length;s++)t=Vh(r[s],t);return t}function kh(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Vh(i,e){let t=Hh(i,e);if(!t)return e;let n=Pc(t,i);return pi(n,n.next),pi(t,t.next)}function Hh(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(lr(i,t))return t;do{if(lr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Rc(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);as(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Gh(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Gh(i,e){return ft(i.prev,i,e.prev)<0&&ft(e.next,i,i.next)<0}function Wh(i,e,t,n){let r=i;do r.z===0&&(r.z=Po(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Xh(r)}function Xh(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Po(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qh(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rc(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ur(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Rc(i,e,t,n,r,s,a,o)}function Yh(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zh(i,e)&&(as(i,e)&&as(e,i)&&$h(i,e)&&(ft(i.prev,i,e.prev)||ft(i,e.prev,e))||lr(i,e)&&ft(i.prev,i,i.next)>0&&ft(e.prev,e,e.next)>0)}function ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lr(i,e){return i.x===e.x&&i.y===e.y}function Ic(i,e,t,n){let r=Zs(ft(i,e,t)),s=Zs(ft(i,e,n)),a=Zs(ft(t,n,i)),o=Zs(ft(t,n,e));return!!(r!==s&&a!==o||r===0&&Ys(i,t,e)||s===0&&Ys(i,n,e)||a===0&&Ys(t,i,n)||o===0&&Ys(t,e,n))}function Ys(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Zs(i){return i>0?1:i<0?-1:0}function Zh(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ic(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function as(i,e){return ft(i.prev,i,i.next)<0?ft(i,e,i.next)>=0&&ft(i,i.prev,e)>=0:ft(i,e,i.prev)<0||ft(i,i.next,e)<0}function $h(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pc(i,e){let t=Lo(i.i,i.x,i.y),n=Lo(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Rl(i,e,t,n){let r=Lo(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function os(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jh(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Do=class{static triangulate(e,t,n=2){return Uh(e,t,n)}},gn=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Il(e),Pl(n,e);let a=e.length;t.forEach(Il);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Pl(n,t[l]);let o=Do.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Il(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Uo=class i extends ct{constructor(e=new rs([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ke(r,3)),this.setAttribute("uv",new ke(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Kh,v,_=!1,C,w,E,R;d&&(v=d.getSpacedPoints(h),_=!0,f=!1,C=d.computeFrenetFrames(h,!1),w=new P,E=new P,R=new P),f||(m=0,p=0,g=0,x=0);let M=o.extractPoints(c),b=M.shape,I=M.holes;if(!gn.isClockWise(b)){b=b.reverse();for(let ee=0,J=I.length;ee<J;ee++){let $=I[ee];gn.isClockWise($)&&(I[ee]=$.reverse())}}function O(ee){let $=10000000000000001e-36,Z=ee[0];for(let ce=1;ce<=ee.length;ce++){let ne=ce%ee.length,he=ee[ne],Fe=he.x-Z.x,Ne=he.y-Z.y,A=Fe*Fe+Ne*Ne,y=Math.max(Math.abs(he.x),Math.abs(he.y),Math.abs(Z.x),Math.abs(Z.y)),F=$*y*y;if(A<=F){ee.splice(ne,1),ce--;continue}Z=he}}O(b),I.forEach(O);let V=I.length,H=b;for(let ee=0;ee<V;ee++){let J=I[ee];b=b.concat(J)}function G(ee,J,$){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(J,$)}let j=b.length;function X(ee,J,$){let Z,ce,ne,he=ee.x-J.x,Fe=ee.y-J.y,Ne=$.x-ee.x,A=$.y-ee.y,y=he*he+Fe*Fe,F=he*A-Fe*Ne;if(Math.abs(F)>Number.EPSILON){let W=Math.sqrt(y),Q=Math.sqrt(Ne*Ne+A*A),q=J.x-Fe/W,Ae=J.y+he/W,le=$.x-A/Q,Te=$.y+Ne/Q,we=((le-q)*A-(Te-Ae)*Ne)/(he*A-Fe*Ne);Z=q+he*we-ee.x,ce=Ae+Fe*we-ee.y;let ie=Z*Z+ce*ce;if(ie<=2)return new ae(Z,ce);ne=Math.sqrt(ie/2)}else{let W=!1;he>Number.EPSILON?Ne>Number.EPSILON&&(W=!0):he<-Number.EPSILON?Ne<-Number.EPSILON&&(W=!0):Math.sign(Fe)===Math.sign(A)&&(W=!0),W?(Z=-Fe,ce=he,ne=Math.sqrt(y)):(Z=he,ce=Fe,ne=Math.sqrt(y/2))}return new ae(Z/ne,ce/ne)}let ue=[];for(let ee=0,J=H.length,$=J-1,Z=ee+1;ee<J;ee++,$++,Z++)$===J&&($=0),Z===J&&(Z=0),ue[ee]=X(H[ee],H[$],H[Z]);let xe=[],ye,Be=ue.concat();for(let ee=0,J=V;ee<J;ee++){let $=I[ee];ye=[];for(let Z=0,ce=$.length,ne=ce-1,he=Z+1;Z<ce;Z++,ne++,he++)ne===ce&&(ne=0),he===ce&&(he=0),ye[Z]=X($[Z],$[ne],$[he]);xe.push(ye),Be=Be.concat(ye)}let Ye;if(m===0)Ye=gn.triangulateShape(H,I);else{let ee=[],J=[];for(let $=0;$<m;$++){let Z=$/m,ce=p*Math.cos(Z*Math.PI/2),ne=g*Math.sin(Z*Math.PI/2)+x;for(let he=0,Fe=H.length;he<Fe;he++){let Ne=G(H[he],ue[he],ne);Re(Ne.x,Ne.y,-ce),Z===0&&ee.push(Ne)}for(let he=0,Fe=V;he<Fe;he++){let Ne=I[he];ye=xe[he];let A=[];for(let y=0,F=Ne.length;y<F;y++){let W=G(Ne[y],ye[y],ne);Re(W.x,W.y,-ce),Z===0&&A.push(W)}Z===0&&J.push(A)}}Ye=gn.triangulateShape(ee,J)}let Qe=Ye.length,Ze=g+x;for(let ee=0;ee<j;ee++){let J=f?G(b[ee],Be[ee],Ze):b[ee];_?(E.copy(C.normals[0]).multiplyScalar(J.x),w.copy(C.binormals[0]).multiplyScalar(J.y),R.copy(v[0]).add(E).add(w),Re(R.x,R.y,R.z)):Re(J.x,J.y,0)}for(let ee=1;ee<=h;ee++)for(let J=0;J<j;J++){let $=f?G(b[J],Be[J],Ze):b[J];_?(E.copy(C.normals[ee]).multiplyScalar($.x),w.copy(C.binormals[ee]).multiplyScalar($.y),R.copy(v[ee]).add(E).add(w),Re(R.x,R.y,R.z)):Re($.x,$.y,u/h*ee)}for(let ee=m-1;ee>=0;ee--){let J=ee/m,$=p*Math.cos(J*Math.PI/2),Z=g*Math.sin(J*Math.PI/2)+x;for(let ce=0,ne=H.length;ce<ne;ce++){let he=G(H[ce],ue[ce],Z);Re(he.x,he.y,u+$)}for(let ce=0,ne=I.length;ce<ne;ce++){let he=I[ce];ye=xe[ce];for(let Fe=0,Ne=he.length;Fe<Ne;Fe++){let A=G(he[Fe],ye[Fe],Z);_?Re(A.x,A.y+v[h-1].y,v[h-1].x+$):Re(A.x,A.y,u+$)}}}Y(),te();function Y(){let ee=r.length/3;if(f){let J=0,$=j*J;for(let Z=0;Z<Qe;Z++){let ce=Ye[Z];be(ce[2]+$,ce[1]+$,ce[0]+$)}J=h+m*2,$=j*J;for(let Z=0;Z<Qe;Z++){let ce=Ye[Z];be(ce[0]+$,ce[1]+$,ce[2]+$)}}else{for(let J=0;J<Qe;J++){let $=Ye[J];be($[2],$[1],$[0])}for(let J=0;J<Qe;J++){let $=Ye[J];be($[0]+j*h,$[1]+j*h,$[2]+j*h)}}n.addGroup(ee,r.length/3-ee,0)}function te(){let ee=r.length/3,J=0;ve(H,J),J+=H.length;for(let $=0,Z=I.length;$<Z;$++){let ce=I[$];ve(ce,J),J+=ce.length}n.addGroup(ee,r.length/3-ee,1)}function ve(ee,J){let $=ee.length;for(;--$>=0;){let Z=$,ce=$-1;ce<0&&(ce=ee.length-1);for(let ne=0,he=h+m*2;ne<he;ne++){let Fe=j*ne,Ne=j*(ne+1),A=J+Z+Fe,y=J+ce+Fe,F=J+ce+Ne,W=J+Z+Ne;Xe(A,y,F,W)}}}function Re(ee,J,$){l.push(ee),l.push(J),l.push($)}function be(ee,J,$){rt(ee),rt(J),rt($);let Z=r.length/3,ce=S.generateTopUV(n,r,Z-3,Z-2,Z-1);L(ce[0]),L(ce[1]),L(ce[2])}function Xe(ee,J,$,Z){rt(ee),rt(J),rt(Z),rt(J),rt($),rt(Z);let ce=r.length/3,ne=S.generateSideWallUV(n,r,ce-6,ce-3,ce-2,ce-1);L(ne[0]),L(ne[1]),L(ne[3]),L(ne[1]),L(ne[2]),L(ne[3])}function rt(ee){r.push(l[ee*3+0]),r.push(l[ee*3+1]),r.push(l[ee*3+2])}function L(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jh(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new _0[r.type]().fromJSON(r)),new i(n,e.options)}},Kh={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new ae(s,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-u),new ae(f,1-g),new ae(x,1-d)]:[new ae(o,1-l),new ae(h,1-u),new ae(p,1-g),new ae(m,1-d)]}};function jh(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ls=class i extends Kr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var No=class i extends Kr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mi=class i extends ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let S=d*f-a;for(let v=0;v<c;v++){let _=v*u-s;g.push(_,-S,0),x.push(0,0,1),m.push(v/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){let v=S+c*d,_=S+c*(d+1),C=S+1+c*(d+1),w=S+1+c*d;p.push(v,_,w),p.push(_,C,w)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},zo=class i extends ct{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/r,p=new P,g=new ae;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let d=s+m/n*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<r;x++){let m=x*(n+1);for(let d=0;d<n;d++){let S=d+m,v=S,_=S+n+1,C=S+n+2,w=S+1;o.push(v,_,w),o.push(_,C,w)}}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Fo=class i extends ct{constructor(e=new rs([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(s,3)),this.setAttribute("uv",new ke(a,2));function c(h){let u=r.length/3,f=h.extractPoints(t),p=f.shape,g=f.holes;gn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){let S=g[m];gn.isClockWise(S)===!0&&(g[m]=S.reverse())}let x=gn.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){let S=g[m];p=p.concat(S)}for(let m=0,d=p.length;m<d;m++){let S=p[m];r.push(S.x,S.y,0),s.push(0,0,1),a.push(S.x,S.y)}for(let m=0,d=x.length;m<d;m++){let S=x[m],v=S[0]+u,_=S[1]+u,C=S[2]+u;n.push(v,_,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Qh(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function Qh(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Oo=class i extends ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let S=[],v=d/n,_=0;d===0&&a===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){let w=C/t;u.x=-e*Math.cos(r+w*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(r+w*s)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-v),S.push(c++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<t;S++){let v=h[d][S+1],_=h[d][S],C=h[d+1][S],w=h[d+1][S+1];(d!==0||a>0)&&p.push(v,_,w),(d!==n-1||l<Math.PI)&&p.push(_,C,w)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bo=class i extends ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new P,u=new P,f=new P;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,S=(r+1)*p+g;a.push(x,m,S),a.push(m,d,S)}this.setIndex(a),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ko=class i extends ct{constructor(e=new ts(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ae,h=new P,u=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(p,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),S(),d()}function m(v){h=e.getPointAt(v/t,h);let _=a.normals[v],C=a.binormals[v];for(let w=0;w<=r;w++){let E=w/r*Math.PI*2,R=Math.sin(E),M=-Math.cos(E);l.x=M*_.x+R*C.x,l.y=M*_.y+R*C.y,l.z=M*_.z+R*C.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function d(){for(let v=1;v<=t;v++)for(let _=1;_<=r;_++){let C=(r+1)*(v-1)+(_-1),w=(r+1)*v+(_-1),E=(r+1)*v+_,R=(r+1)*(v-1)+_;g.push(C,w,R),g.push(w,E,R)}}function S(){for(let v=0;v<=t;v++)for(let _=0;_<=r;_++)c.x=v/t,c.y=_/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new _0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Vo=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=c1,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var y0=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},M0=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function e2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},S0=class extends gi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yo,endingEnd:yo}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mo:s=e,o=2*t-n;break;case So:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mo:a=e,l=2*n-t;break;case So:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let C=0;C!==o;++C)s[C]=d*a[h+C]+S*a[c+C]+v*a[l+C]+_*a[u+C];return s}},b0=class extends gi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},T0=class extends gi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},$t=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new T0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new b0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new S0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Br:t=this.InterpolantFactoryMethodDiscrete;break;case t0:t=this.InterpolantFactoryMethodLinear;break;case Js:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return t0;case this.InterpolantFactoryMethodSmooth:return Js}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&e2(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Js,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};$t.prototype.ValueTypeName="";$t.prototype.TimeBufferType=Float32Array;$t.prototype.ValueBufferType=Float32Array;$t.prototype.DefaultInterpolation=t0;var $n=class extends $t{constructor(e,t,n){super(e,t,n)}};$n.prototype.ValueTypeName="bool";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=Br;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var w0=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}};w0.prototype.ValueTypeName="color";var E0=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}};E0.prototype.ValueTypeName="number";var A0=class extends gi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)hn.slerpFlat(s,0,a,c-o,a,c,l);return s}},cs=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new A0(this.times,this.values,this.getValueSize(),e)}};cs.prototype.ValueTypeName="quaternion";cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends $t{constructor(e,t,n){super(e,t,n)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Br;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var C0=class extends $t{constructor(e,t,n,r){super(e,t,n,r)}};C0.prototype.ValueTypeName="vector";var Ks={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},R0=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Lc=new R0,cr=class{constructor(e){this.manager=e!==void 0?e:Lc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i=new WeakMap,I0=class extends cr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ks.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=$i.get(a);u===void 0&&(u=[],$i.set(a,u)),u.push({onLoad:t,onError:r})}return a}let o=Qi("img");function l(){h(),t&&t(this);let u=$i.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}$i.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),Ks.remove(`image:${e}`);let f=$i.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(u)}$i.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ks.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var xi=class extends cr{constructor(e){super(e)}load(e,t,n,r){let s=new Ct,a=new I0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},hs=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ho=class extends hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vo=new Ke,Ll=new P,Dl=new P,Go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ll.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ll),Dl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dl),t.updateMatrixWorld(),vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var _i=class extends Xr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wo=class extends Go{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xo=class extends hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Wo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var P0=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var x1="\\[\\]\\.:\\/",t2=new RegExp("["+x1+"]","g"),_1="[^"+x1+"]",n2="[^"+x1.replace("\\.","")+"]",i2=/((?:WC+[\/:])*)/.source.replace("WC",_1),r2=/(WCOD+)?/.source.replace("WCOD",n2),s2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_1),a2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_1),o2=new RegExp("^"+i2+r2+s2+a2+"$"),l2=["material","materials","bones","map"],qo=class{constructor(e,t,n){let r=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t2,"")}static parseTrackName(e){let t=o2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);l2.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=qo;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g7=new Float32Array(1);var Ul=new Ke,Yo=class{constructor(e,t,n=0,r=1/0){this.ray=new nr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ul.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ul),this}intersectObject(e,t=!0,n=[]){return Zo(e,this,n,t),n.sort(Nl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Zo(e[r],this,n,t);return n.sort(Nl),n}};function Nl(i,e){return i.distance-e.distance}function Zo(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Zo(s[a],e,t,!0)}}function v1(i,e,t,n){let r=c2(n);switch(t){case a1:return i*e;case X0:return i*e/r.components*r.byteLength;case q0:return i*e/r.components*r.byteLength;case l1:return i*e*2/r.components*r.byteLength;case Y0:return i*e*2/r.components*r.byteLength;case o1:return i*e*3/r.components*r.byteLength;case kt:return i*e*4/r.components*r.byteLength;case Z0:return i*e*4/r.components*r.byteLength;case fs:case ps:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ms:case gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case J0:case j0:return Math.max(i,16)*Math.max(e,8)/4;case $0:case K0:return Math.max(i,8)*Math.max(e,8)/2;case Q0:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case la:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ga:case xa:case _a:return Math.ceil(i/4)*Math.ceil(e/4)*16;case va:case ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case Sa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c2(i){switch(i){case fn:case n1:return{byteLength:1,components:1};case hr:case i1:case ur:return{byteLength:2,components:1};case G0:case W0:return{byteLength:2,components:4};case Kn:case H0:case Jt:return{byteLength:4,components:1};case r1:case s1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function i3(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function u2(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var d2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,p2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,v2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,M2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,w2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,E2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,A2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,C2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,N2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,z2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,F2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,O2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H2="gl_FragColor = linearToOutputTexel( gl_FragColor );",G2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,X2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Y2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,eu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ru=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,su=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,au=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ou=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,du=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_u=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Su=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Au=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Cu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ru=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Iu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uu=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Nu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ou=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ku=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Zu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$u=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ju=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ku=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ju=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ed=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,td=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,id=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ad=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ud=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_d=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bd=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Td=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ed=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ad=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Id=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ld=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ud=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Od=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,kd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ge={alphahash_fragment:d2,alphahash_pars_fragment:f2,alphamap_fragment:p2,alphamap_pars_fragment:m2,alphatest_fragment:g2,alphatest_pars_fragment:x2,aomap_fragment:_2,aomap_pars_fragment:v2,batching_pars_vertex:y2,batching_vertex:M2,begin_vertex:S2,beginnormal_vertex:b2,bsdfs:T2,iridescence_fragment:w2,bumpmap_pars_fragment:E2,clipping_planes_fragment:A2,clipping_planes_pars_fragment:C2,clipping_planes_pars_vertex:R2,clipping_planes_vertex:I2,color_fragment:P2,color_pars_fragment:L2,color_pars_vertex:D2,color_vertex:U2,common:N2,cube_uv_reflection_fragment:z2,defaultnormal_vertex:F2,displacementmap_pars_vertex:O2,displacementmap_vertex:B2,emissivemap_fragment:k2,emissivemap_pars_fragment:V2,colorspace_fragment:H2,colorspace_pars_fragment:G2,envmap_fragment:W2,envmap_common_pars_fragment:X2,envmap_pars_fragment:q2,envmap_pars_vertex:Y2,envmap_physical_pars_fragment:ru,envmap_vertex:Z2,fog_vertex:$2,fog_pars_vertex:J2,fog_fragment:K2,fog_pars_fragment:j2,gradientmap_pars_fragment:Q2,lightmap_pars_fragment:eu,lights_lambert_fragment:tu,lights_lambert_pars_fragment:nu,lights_pars_begin:iu,lights_toon_fragment:su,lights_toon_pars_fragment:au,lights_phong_fragment:ou,lights_phong_pars_fragment:lu,lights_physical_fragment:cu,lights_physical_pars_fragment:hu,lights_fragment_begin:uu,lights_fragment_maps:du,lights_fragment_end:fu,logdepthbuf_fragment:pu,logdepthbuf_pars_fragment:mu,logdepthbuf_pars_vertex:gu,logdepthbuf_vertex:xu,map_fragment:_u,map_pars_fragment:vu,map_particle_fragment:yu,map_particle_pars_fragment:Mu,metalnessmap_fragment:Su,metalnessmap_pars_fragment:bu,morphinstance_vertex:Tu,morphcolor_vertex:wu,morphnormal_vertex:Eu,morphtarget_pars_vertex:Au,morphtarget_vertex:Cu,normal_fragment_begin:Ru,normal_fragment_maps:Iu,normal_pars_fragment:Pu,normal_pars_vertex:Lu,normal_vertex:Du,normalmap_pars_fragment:Uu,clearcoat_normal_fragment_begin:Nu,clearcoat_normal_fragment_maps:zu,clearcoat_pars_fragment:Fu,iridescence_pars_fragment:Ou,opaque_fragment:Bu,packing:ku,premultiplied_alpha_fragment:Vu,project_vertex:Hu,dithering_fragment:Gu,dithering_pars_fragment:Wu,roughnessmap_fragment:Xu,roughnessmap_pars_fragment:qu,shadowmap_pars_fragment:Yu,shadowmap_pars_vertex:Zu,shadowmap_vertex:$u,shadowmask_pars_fragment:Ju,skinbase_vertex:Ku,skinning_pars_vertex:ju,skinning_vertex:Qu,skinnormal_vertex:ed,specularmap_fragment:td,specularmap_pars_fragment:nd,tonemapping_fragment:id,tonemapping_pars_fragment:rd,transmission_fragment:sd,transmission_pars_fragment:ad,uv_pars_fragment:od,uv_pars_vertex:ld,uv_vertex:cd,worldpos_vertex:hd,background_vert:ud,background_frag:dd,backgroundCube_vert:fd,backgroundCube_frag:pd,cube_vert:md,cube_frag:gd,depth_vert:xd,depth_frag:_d,distanceRGBA_vert:vd,distanceRGBA_frag:yd,equirect_vert:Md,equirect_frag:Sd,linedashed_vert:bd,linedashed_frag:Td,meshbasic_vert:wd,meshbasic_frag:Ed,meshlambert_vert:Ad,meshlambert_frag:Cd,meshmatcap_vert:Rd,meshmatcap_frag:Id,meshnormal_vert:Pd,meshnormal_frag:Ld,meshphong_vert:Dd,meshphong_frag:Ud,meshphysical_vert:Nd,meshphysical_frag:zd,meshtoon_vert:Fd,meshtoon_frag:Od,points_vert:Bd,points_frag:kd,shadow_vert:Vd,shadow_frag:Hd,sprite_vert:Gd,sprite_frag:Wd},fe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Mn={basic:{uniforms:Rt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Rt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Rt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Rt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Rt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Rt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Rt([fe.points,fe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Rt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Rt([fe.common,fe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Rt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Rt([fe.sprite,fe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Rt([fe.common,fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Rt([fe.lights,fe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Mn.physical={uniforms:Rt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var ba={r:0,b:0,g:0},Si=new un,Xd=new Ke;function qd(i,e,t,n,r,s,a){let o=new ze(0),l=s===!0?0:1,c,h,u=null,f=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,C=g(v);C===null?d(o,l):C&&C.isColor&&(d(C,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let C=g(_);C&&(C.isCubeTexture||C.mapping===us)?(h===void 0&&(h=new ht(new Zn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Mi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Si.copy(_.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xd.makeRotationFromEuler(Si)),h.material.toneMapped=$e.getTransfer(C.colorSpace)!==tt,(u!==C||f!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new ht(new mi(2,2),new dn({name:"BackgroundMaterial",uniforms:Mi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=$e.getTransfer(C.colorSpace)!==tt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,f=C.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,_){v.getRGB(ba,m1(i)),n.buffers.color.setClear(ba.r,ba.g,ba.b,_,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:x,addToRenderList:m,dispose:S}}function Yd(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(b,I,U,O,V){let H=!1,G=u(O,U,I);s!==G&&(s=G,c(s.object)),H=p(b,O,U,V),H&&g(b,O,U,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(b,I,U,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,I,U){let O=U.wireframe===!0,V=n[b.id];V===void 0&&(V={},n[b.id]=V);let H=V[I.id];H===void 0&&(H={},V[I.id]=H);let G=H[O];return G===void 0&&(G=f(l()),H[O]=G),G}function f(b){let I=[],U=[],O=[];for(let V=0;V<t;V++)I[V]=0,U[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:O,object:b,attributes:{},index:null}}function p(b,I,U,O){let V=s.attributes,H=I.attributes,G=0,j=U.getAttributes();for(let X in j)if(j[X].location>=0){let xe=V[X],ye=H[X];if(ye===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),xe===void 0||xe.attribute!==ye||ye&&xe.data!==ye.data)return!0;G++}return s.attributesNum!==G||s.index!==O}function g(b,I,U,O){let V={},H=I.attributes,G=0,j=U.getAttributes();for(let X in j)if(j[X].location>=0){let xe=H[X];xe===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(xe=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(xe=b.instanceColor));let ye={};ye.attribute=xe,xe&&xe.data&&(ye.data=xe.data),V[X]=ye,G++}s.attributes=V,s.attributesNum=G,s.index=O}function x(){let b=s.newAttributes;for(let I=0,U=b.length;I<U;I++)b[I]=0}function m(b){d(b,0)}function d(b,I){let U=s.newAttributes,O=s.enabledAttributes,V=s.attributeDivisors;U[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),V[b]!==I&&(i.vertexAttribDivisor(b,I),V[b]=I)}function S(){let b=s.newAttributes,I=s.enabledAttributes;for(let U=0,O=I.length;U<O;U++)I[U]!==b[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function v(b,I,U,O,V,H,G){G===!0?i.vertexAttribIPointer(b,I,U,V,H):i.vertexAttribPointer(b,I,U,O,V,H)}function _(b,I,U,O){x();let V=O.attributes,H=U.getAttributes(),G=I.defaultAttributeValues;for(let j in H){let X=H[j];if(X.location>=0){let ue=V[j];if(ue===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),ue!==void 0){let xe=ue.normalized,ye=ue.itemSize,Be=e.get(ue);if(Be===void 0)continue;let Ye=Be.buffer,Qe=Be.type,Ze=Be.bytesPerElement,Y=Qe===i.INT||Qe===i.UNSIGNED_INT||ue.gpuType===H0;if(ue.isInterleavedBufferAttribute){let te=ue.data,ve=te.stride,Re=ue.offset;if(te.isInstancedInterleavedBuffer){for(let be=0;be<X.locationSize;be++)d(X.location+be,te.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let be=0;be<X.locationSize;be++)m(X.location+be);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let be=0;be<X.locationSize;be++)v(X.location+be,ye/X.locationSize,Qe,xe,ve*Ze,(Re+ye/X.locationSize*be)*Ze,Y)}else{if(ue.isInstancedBufferAttribute){for(let te=0;te<X.locationSize;te++)d(X.location+te,ue.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let te=0;te<X.locationSize;te++)m(X.location+te);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let te=0;te<X.locationSize;te++)v(X.location+te,ye/X.locationSize,Qe,xe,ye*Ze,ye/X.locationSize*te*Ze,Y)}}else if(G!==void 0){let xe=G[j];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(X.location,xe);break;case 3:i.vertexAttrib3fv(X.location,xe);break;case 4:i.vertexAttrib4fv(X.location,xe);break;default:i.vertexAttrib1fv(X.location,xe)}}}}S()}function C(){R();for(let b in n){let I=n[b];for(let U in I){let O=I[U];for(let V in O)h(O[V].object),delete O[V];delete I[U]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let U in I){let O=I[U];for(let V in O)h(O[V].object),delete O[V];delete I[U]}delete n[b.id]}function E(b){for(let I in n){let U=n[I];if(U[b.id]===void 0)continue;let O=U[b.id];for(let V in O)h(O[V].object),delete O[V];delete U[b.id]}}function R(){M(),a=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Zd(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $d(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==kt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Jt&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:w}}function Jd(i){let e=this,t=null,n=0,r=!1,s=!1,a=new mn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let S=s?0:n,v=S*4,_=d.clippingState||null;l.value=_,_=h(g,f,v,p);for(let C=0;C!==v;++C)_[C]=t[C];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,_=p;v!==x;++v,_+=4)a.copy(u[v]).applyMatrix4(S,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Kd(i){let e=new WeakMap;function t(a,o){return o===B0?a.mapping=vi:o===k0&&(a.mapping=yi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===B0||o===k0)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new o0(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var mr=4,Dc=[.125,.215,.35,.446,.526,.582],wi=20,y1=new _i,Uc=new ze,M1=null,S1=0,b1=0,T1=!1,Ti=(1+Math.sqrt(5))/2,pr=1/Ti,Nc=[new P(-Ti,pr,0),new P(Ti,pr,0),new P(-pr,0,Ti),new P(pr,0,Ti),new P(0,Ti,-pr),new P(0,Ti,pr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],jd=new P,Ea=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=jd}=s;M1=this._renderer.getRenderTarget(),S1=this._renderer.getActiveCubeFace(),b1=this._renderer.getActiveMipmapLevel(),T1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(M1,S1,b1),this._renderer.xr.enabled=T1,e.scissorTest=!1,Ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vi||e.mapping===yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),M1=this._renderer.getRenderTarget(),S1=this._renderer.getActiveCubeFace(),b1=this._renderer.getActiveMipmapLevel(),T1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:ur,format:kt,colorSpace:di,depthBuffer:!1},r=zc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qd(s)),this._blurMaterial=ef(s,e,t)}return r}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,y1)}_sceneToCubeUV(e,t,n,r,s){let l=new At(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Uc),u.toneMapping=Un,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new tn({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),m=new ht(new Zn,x),d=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,d=!0):(x.color.copy(Uc),d=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));let C=this._cubeSize;Ta(r,_*C,v>2?C:0,C,C),u.setRenderTarget(r),d&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===vi||e.mapping===yi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fc());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Ta(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,y1)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Nc[(r-s-1)%Nc.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ht(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*wi-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):wi;m>wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);let d=[],S=0;for(let E=0;E<wi;++E){let R=E/x,M=Math.exp(-R*R/2);d.push(M),E===0?S+=M:E<m&&(S+=2*M)}for(let E=0;E<d.length;E++)d[E]=d[E]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let _=this._sizeLods[r],C=3*_*(r>v-mr?r-v+mr:0),w=4*(this._cubeSize-_);Ta(t,C,w,3*_,2*_),l.setRenderTarget(t),l.render(u,y1)}};function Qd(i){let e=[],t=[],n=[],r=i,s=i-mr+1+Dc.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-mr?l=Dc[a-i+mr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,S=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let w=0;w<p;w++){let E=w%3*2/3-1,R=w>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];S.set(M,x*g*w),v.set(f,m*g*w);let b=[w,w,w,w,w,w];_.set(b,d*g*w)}let C=new ct;C.setAttribute("position",new Lt(S,x)),C.setAttribute("uv",new Lt(v,m)),C.setAttribute("faceIndex",new Lt(_,d)),e.push(C),r>mr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zc(i,e,t){let n=new Bt(i,e,t);return n.texture.mapping=us,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ta(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ef(i,e,t){let n=new Float32Array(wi),r=new P(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:U1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Fc(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:U1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Oc(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:U1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function U1(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===B0||l===k0,h=l===vi||l===yi;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ea(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Ea(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function nf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function rf(i,e,t,n){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let S=p.array;x=p.version;for(let v=0,_=S.length;v<_;v+=3){let C=S[v+0],w=S[v+1],E=S[v+2];f.push(C,w,w,E,E,C)}}else if(g!==void 0){let S=g.array;x=g.version;for(let v=0,_=S.length/3-1;v<_;v+=3){let C=v+0,w=v+1,E=v+2;f.push(C,w,w,E,E,C)}}else return;let m=new(p1(f)?Wr:Gr)(f,1);m.version=x;let d=s.get(u);d&&e.remove(d),s.set(u,m)}function h(u){let f=s.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function sf(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,x,0,g);let d=0;for(let S=0;S<g;S++)d+=p[S]*x[S];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function af(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function of(i,e,t){let n=new WeakMap,r=new at;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*C*4*u),E=new Hr(w,_,C,u);E.type=Jt,E.needsUpdate=!0;let R=v*4;for(let b=0;b<u;b++){let I=m[b],U=d[b],O=S[b],V=_*C*4*b;for(let H=0;H<I.count;H++){let G=H*R;p===!0&&(r.fromBufferAttribute(I,H),w[V+G+0]=r.x,w[V+G+1]=r.y,w[V+G+2]=r.z,w[V+G+3]=0),g===!0&&(r.fromBufferAttribute(U,H),w[V+G+4]=r.x,w[V+G+5]=r.y,w[V+G+6]=r.z,w[V+G+7]=0),x===!0&&(r.fromBufferAttribute(O,H),w[V+G+8]=r.x,w[V+G+9]=r.y,w[V+G+10]=r.z,w[V+G+11]=O.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new ae(_,C)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function lf(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var r3=new Ct,Bc=new $r(1,1),s3=new Hr,a3=new s0,o3=new qr,kc=[],Vc=[],Hc=new Float32Array(16),Gc=new Float32Array(9),Wc=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=kc[r];if(s===void 0&&(s=new Float32Array(r),kc[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Aa(i,e){let t=Vc[e];t===void 0&&(t=new Int32Array(e),Vc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function uf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function df(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function ff(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;Wc.set(n),i.uniformMatrix2fv(this.addr,!1,Wc),yt(t,n)}}function pf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;Gc.set(n),i.uniformMatrix3fv(this.addr,!1,Gc),yt(t,n)}}function mf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;Hc.set(n),i.uniformMatrix4fv(this.addr,!1,Hc),yt(t,n)}}function gf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function _f(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function vf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function yf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function Sf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function bf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function Tf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Bc.compareFunction=h1,s=Bc):s=r3,t.setTexture2D(e||s,r)}function wf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||a3,r)}function Ef(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||o3,r)}function Af(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||s3,r)}function Cf(i){switch(i){case 5126:return cf;case 35664:return hf;case 35665:return uf;case 35666:return df;case 35674:return ff;case 35675:return pf;case 35676:return mf;case 5124:case 35670:return gf;case 35667:case 35671:return xf;case 35668:case 35672:return _f;case 35669:case 35673:return vf;case 5125:return yf;case 36294:return Mf;case 36295:return Sf;case 36296:return bf;case 35678:case 36198:case 36298:case 36306:case 35682:return Tf;case 35679:case 36299:case 36307:return wf;case 35680:case 36300:case 36308:case 36293:return Ef;case 36289:case 36303:case 36311:case 36292:return Af}}function Rf(i,e){i.uniform1fv(this.addr,e)}function If(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Pf(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Lf(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function Df(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Uf(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nf(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zf(i,e){i.uniform1iv(this.addr,e)}function Ff(i,e){i.uniform2iv(this.addr,e)}function Of(i,e){i.uniform3iv(this.addr,e)}function Bf(i,e){i.uniform4iv(this.addr,e)}function kf(i,e){i.uniform1uiv(this.addr,e)}function Vf(i,e){i.uniform2uiv(this.addr,e)}function Hf(i,e){i.uniform3uiv(this.addr,e)}function Gf(i,e){i.uniform4uiv(this.addr,e)}function Wf(i,e,t){let n=this.cache,r=e.length,s=Aa(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||r3,s[a])}function Xf(i,e,t){let n=this.cache,r=e.length,s=Aa(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||a3,s[a])}function qf(i,e,t){let n=this.cache,r=e.length,s=Aa(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o3,s[a])}function Yf(i,e,t){let n=this.cache,r=e.length,s=Aa(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||s3,s[a])}function Zf(i){switch(i){case 5126:return Rf;case 35664:return If;case 35665:return Pf;case 35666:return Lf;case 35674:return Df;case 35675:return Uf;case 35676:return Nf;case 5124:case 35670:return zf;case 35667:case 35671:return Ff;case 35668:case 35672:return Of;case 35669:case 35673:return Bf;case 5125:return kf;case 36294:return Vf;case 36295:return Hf;case 36296:return Gf;case 35678:case 36198:case 36298:case 36306:case 35682:return Wf;case 35679:case 36299:case 36307:return Xf;case 35680:case 36300:case 36308:case 36293:return qf;case 36289:case 36303:case 36311:case 36292:return Yf}}var E1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cf(t.type)}},A1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zf(t.type)}},C1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},w1=/(\w+)(\])?(\[|\.)?/g;function Xc(i,e){i.seq.push(e),i.map[e.id]=e}function $f(i,e,t){let n=i.name,r=n.length;for(w1.lastIndex=0;;){let s=w1.exec(n),a=w1.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Xc(t,c===void 0?new E1(o,i,e):new A1(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new C1(o),Xc(t,u)),t=u}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);$f(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function qc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jf=37297,Kf=0;function jf(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Yc=new Ve;function Qf(i){$e._getMatrix(Yc,$e.workingColorSpace,i);let e=`mat3( ${Yc.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+jf(i.getShaderSource(e),o)}else return s}function e5(i,e){let t=Qf(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t5(i,e){let t;switch(e){case sc:t="Linear";break;case ac:t="Reinhard";break;case oc:t="Cineon";break;case lc:t="ACESFilmic";break;case hc:t="AgX";break;case uc:t="Neutral";break;case cc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wa=new P;function n5(){$e.getLuminanceCoefficients(wa);let i=wa.x.toFixed(4),e=wa.y.toFixed(4),t=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function r5(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s5(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xs(i){return i!==""}function $c(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a5=/^[ \t]*#include +<([\w\d./]+)>/gm;function R1(i){return i.replace(a5,l5)}var o5=new Map;function l5(i,e){let t=Ge[e];if(t===void 0){let n=o5.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return R1(t)}var c5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(i){return i.replace(c5,h5)}function h5(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function u5(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ol?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vn&&(e="SHADOWMAP_TYPE_VSM"),e}function d5(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vi:case yi:e="ENVMAP_TYPE_CUBE";break;case us:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f5(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===yi&&(e="ENVMAP_MODE_REFRACTION"),e}function p5(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case e1:e="ENVMAP_BLENDING_MULTIPLY";break;case ic:e="ENVMAP_BLENDING_MIX";break;case rc:e="ENVMAP_BLENDING_ADD";break}return e}function m5(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function g5(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=u5(t),c=d5(t),h=f5(t),u=p5(t),f=m5(t),p=i5(t),g=r5(s),x=r.createProgram(),m,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),d.length>0&&(d+=`
`)):(m=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),d=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Un?t5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,e5("linearToOutputTexel",t.outputColorSpace),n5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),a=R1(a),a=$c(a,t),a=Jc(a,t),o=R1(o),o=$c(o,t),o=Jc(o,t),a=Kc(a),o=Kc(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===u1?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===u1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=S+m+a,_=S+d+o,C=qc(r,r.VERTEX_SHADER,v),w=qc(r,r.FRAGMENT_SHADER,_);r.attachShader(x,C),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(I){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(x)||"",O=r.getShaderInfoLog(C)||"",V=r.getShaderInfoLog(w)||"",H=U.trim(),G=O.trim(),j=V.trim(),X=!0,ue=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,C,w);else{let xe=Zc(r,C,"vertex"),ye=Zc(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+xe+`
`+ye)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||j==="")&&(ue=!1);ue&&(I.diagnostics={runnable:X,programLog:H,vertexShader:{log:G,prefix:m},fragmentShader:{log:j,prefix:d}})}r.deleteShader(C),r.deleteShader(w),R=new gr(r,x),M=s5(r,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,Jf)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kf++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=w,this}var x5=0,I1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new P1(e),t.set(e,n)),n}},P1=class{constructor(e){this.id=x5++,this.code=e,this.usedTimes=0}};function _5(i,e,t,n,r,s,a){let o=new ir,l=new I1,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,U,O){let V=U.fog,H=O.geometry,G=M.isMeshStandardMaterial?U.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),X=j&&j.mapping===us?j.image.height:null,ue=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let xe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ye=xe!==void 0?xe.length:0,Be=0;H.morphAttributes.position!==void 0&&(Be=1),H.morphAttributes.normal!==void 0&&(Be=2),H.morphAttributes.color!==void 0&&(Be=3);let Ye,Qe,Ze,Y;if(ue){let je=Mn[ue];Ye=je.vertexShader,Qe=je.fragmentShader}else Ye=M.vertexShader,Qe=M.fragmentShader,l.update(M),Ze=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let te=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Re=O.isInstancedMesh===!0,be=O.isBatchedMesh===!0,Xe=!!M.map,rt=!!M.matcap,L=!!j,ee=!!M.aoMap,J=!!M.lightMap,$=!!M.bumpMap,Z=!!M.normalMap,ce=!!M.displacementMap,ne=!!M.emissiveMap,he=!!M.metalnessMap,Fe=!!M.roughnessMap,Ne=M.anisotropy>0,A=M.clearcoat>0,y=M.dispersion>0,F=M.iridescence>0,W=M.sheen>0,Q=M.transmission>0,q=Ne&&!!M.anisotropyMap,Ae=A&&!!M.clearcoatMap,le=A&&!!M.clearcoatNormalMap,Te=A&&!!M.clearcoatRoughnessMap,we=F&&!!M.iridescenceMap,ie=F&&!!M.iridescenceThicknessMap,ge=W&&!!M.sheenColorMap,De=W&&!!M.sheenRoughnessMap,Ce=!!M.specularMap,pe=!!M.specularColorMap,He=!!M.specularIntensityMap,D=Q&&!!M.transmissionMap,oe=Q&&!!M.thicknessMap,de=!!M.gradientMap,Me=!!M.alphaMap,re=M.alphaTest>0,K=!!M.alphaHash,Ee=!!M.extensions,Oe=Un;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let st={shaderID:ue,shaderType:M.type,shaderName:M.name,vertexShader:Ye,fragmentShader:Qe,defines:M.defines,customVertexShaderID:Ze,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:be,batchingColor:be&&O._colorsTexture!==null,instancing:Re,instancingColor:Re&&O.instanceColor!==null,instancingMorph:Re&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:di,alphaToCoverage:!!M.alphaToCoverage,map:Xe,matcap:rt,envMap:L,envMapMode:L&&j.mapping,envMapCubeUVHeight:X,aoMap:ee,lightMap:J,bumpMap:$,normalMap:Z,displacementMap:f&&ce,emissiveMap:ne,normalMapObjectSpace:Z&&M.normalMapType===mc,normalMapTangentSpace:Z&&M.normalMapType===c1,metalnessMap:he,roughnessMap:Fe,anisotropy:Ne,anisotropyMap:q,clearcoat:A,clearcoatMap:Ae,clearcoatNormalMap:le,clearcoatRoughnessMap:Te,dispersion:y,iridescence:F,iridescenceMap:we,iridescenceThicknessMap:ie,sheen:W,sheenColorMap:ge,sheenRoughnessMap:De,specularMap:Ce,specularColorMap:pe,specularIntensityMap:He,transmission:Q,transmissionMap:D,thicknessMap:oe,gradientMap:de,opaque:M.transparent===!1&&M.blending===hi&&M.alphaToCoverage===!1,alphaMap:Me,alphaTest:re,alphaHash:K,combine:M.combine,mapUv:Xe&&x(M.map.channel),aoMapUv:ee&&x(M.aoMap.channel),lightMapUv:J&&x(M.lightMap.channel),bumpMapUv:$&&x(M.bumpMap.channel),normalMapUv:Z&&x(M.normalMap.channel),displacementMapUv:ce&&x(M.displacementMap.channel),emissiveMapUv:ne&&x(M.emissiveMap.channel),metalnessMapUv:he&&x(M.metalnessMap.channel),roughnessMapUv:Fe&&x(M.roughnessMap.channel),anisotropyMapUv:q&&x(M.anisotropyMap.channel),clearcoatMapUv:Ae&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(M.sheenRoughnessMap.channel),specularMapUv:Ce&&x(M.specularMap.channel),specularColorMapUv:pe&&x(M.specularColorMap.channel),specularIntensityMapUv:He&&x(M.specularIntensityMap.channel),transmissionMapUv:D&&x(M.transmissionMap.channel),thicknessMapUv:oe&&x(M.thicknessMap.channel),alphaMapUv:Me&&x(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Z||Ne),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(Xe||Me),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:O.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Be,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Xe&&M.map.isVideoTexture===!0&&$e.getTransfer(M.map.colorSpace)===tt,decodeVideoTextureEmissive:ne&&M.emissiveMap.isVideoTexture===!0&&$e.getTransfer(M.emissiveMap.colorSpace)===tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ut,flipSided:M.side===Dt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ee&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&M.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function d(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(S(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){let b=g[M.type],I;if(b){let U=Mn[b];I=Ec.clone(U.uniforms)}else I=M.uniforms;return I}function C(M,b){let I;for(let U=0,O=h.length;U<O;U++){let V=h[U];if(V.cacheKey===b){I=V,++I.usedTimes;break}}return I===void 0&&(I=new g5(i,b,M,s),h.push(I)),I}function w(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:C,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:R}}function v5(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function y5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Qc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function e3(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function o(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||y5),n.length>1&&n.sort(f||Qc),r.length>1&&r.sort(f||Qc)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function M5(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new e3,i.set(n,[a])):r>=s.length?(a=new e3,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function S5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ze};break;case"SpotLight":t={position:new P,direction:new P,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function b5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var T5=0;function w5(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function E5(i){let e=new S5,t=b5(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let r=new P,s=new Ke,a=new Ke;function o(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,S=0,v=0,_=0,C=0,w=0,E=0;c.sort(w5);for(let M=0,b=c.length;M<b;M++){let I=c[M],U=I.color,O=I.intensity,V=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*O,u+=U.g*O,f+=U.b*O;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],O);E++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,X=t.get(I);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=I.shadow.matrix,S++}n.directional[p]=G,p++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(U).multiplyScalar(O),G.distance=V,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[x]=G;let j=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,j.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[x]=j.matrix,I.castShadow){let X=t.get(I);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=H,_++}x++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(U).multiplyScalar(O),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let j=I.shadow,X=t.get(I);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(O),G.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[d]=G,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==S||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==C||R.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=S,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=C,R.numLightProbes=E,n.version=T5++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){let v=c[d];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function t3(i){let e=new E5(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function A5(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new t3(i),e.set(r,[o])):s>=a.length?(o=new t3(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var C5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R5=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function I5(i,e,t){let n=new ar,r=new ae,s=new ae,a=new at,o=new y0({depthPacking:pc}),l=new M0,c={},h=t.maxTextureSize,u={[In]:Dt,[Dt]:In,[Ut]:Ut},f=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:C5,fragmentShader:R5}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jo;let d=this.type;this.render=function(w,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Dn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=d!==vn&&this.type===vn,V=d===vn&&this.type!==vn;for(let H=0,G=w.length;H<G;H++){let j=w[H],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let ue=X.getFrameExtents();if(r.multiply(ue),s.copy(X.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ue.x),r.x=s.x*ue.x,X.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ue.y),r.y=s.y*ue.y,X.mapSize.y=s.y)),X.map===null||O===!0||V===!0){let ye=this.type!==vn?{minFilter:Ot,magFilter:Ot}:{};X.map!==null&&X.map.dispose(),X.map=new Bt(r.x,r.y,ye),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let xe=X.getViewportCount();for(let ye=0;ye<xe;ye++){let Be=X.getViewport(ye);a.set(s.x*Be.x,s.y*Be.y,s.x*Be.z,s.y*Be.w),U.viewport(a),X.updateMatrices(j,ye),n=X.getFrustum(),_(E,R,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===vn&&S(X,R),X.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,I)};function S(w,E){let R=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Bt(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,R,p,x,null)}function v(w,E,R,M){let b=null,I=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=R.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=b.uuid,O=E.uuid,V=c[U];V===void 0&&(V={},c[U]=V);let H=V[O];H===void 0&&(H=b.clone(),V[O]=H,E.addEventListener("dispose",C)),b=H}if(b.visible=E.visible,b.wireframe=E.wireframe,M===vn?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=R}return b}function _(w,E,R,M,b){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===vn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let O=e.update(w),V=w.material;if(Array.isArray(V)){let H=O.groups;for(let G=0,j=H.length;G<j;G++){let X=H[G],ue=V[X.materialIndex];if(ue&&ue.visible){let xe=v(w,ue,M,b);w.onBeforeShadow(i,w,E,R,O,xe,X),i.renderBufferDirect(R,null,O,xe,w,X),w.onAfterShadow(i,w,E,R,O,xe,X)}}}else if(V.visible){let H=v(w,V,M,b);w.onBeforeShadow(i,w,E,R,O,H,null),i.renderBufferDirect(R,null,O,H,w,null),w.onAfterShadow(i,w,E,R,O,H,null)}}let U=w.children;for(let O=0,V=U.length;O<V;O++)_(U[O],E,R,M,b)}function C(w){w.target.removeEventListener("dispose",C);for(let R in c){let M=c[R],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var P5={[L0]:D0,[U0]:F0,[N0]:O0,[ui]:z0,[D0]:L0,[F0]:U0,[O0]:N0,[z0]:ui};function L5(i,e){function t(){let D=!1,oe=new at,de=null,Me=new at(0,0,0,0);return{setMask:function(re){de!==re&&!D&&(i.colorMask(re,re,re,re),de=re)},setLocked:function(re){D=re},setClear:function(re,K,Ee,Oe,st){st===!0&&(re*=Oe,K*=Oe,Ee*=Oe),oe.set(re,K,Ee,Oe),Me.equals(oe)===!1&&(i.clearColor(re,K,Ee,Oe),Me.copy(oe))},reset:function(){D=!1,de=null,Me.set(-1,0,0,0)}}}function n(){let D=!1,oe=!1,de=null,Me=null,re=null;return{setReversed:function(K){if(oe!==K){let Ee=e.get("EXT_clip_control");K?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),oe=K;let Oe=re;re=null,this.setClear(Oe)}},getReversed:function(){return oe},setTest:function(K){K?te(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(K){de!==K&&!D&&(i.depthMask(K),de=K)},setFunc:function(K){if(oe&&(K=P5[K]),Me!==K){switch(K){case L0:i.depthFunc(i.NEVER);break;case D0:i.depthFunc(i.ALWAYS);break;case U0:i.depthFunc(i.LESS);break;case ui:i.depthFunc(i.LEQUAL);break;case N0:i.depthFunc(i.EQUAL);break;case z0:i.depthFunc(i.GEQUAL);break;case F0:i.depthFunc(i.GREATER);break;case O0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=K}},setLocked:function(K){D=K},setClear:function(K){re!==K&&(oe&&(K=1-K),i.clearDepth(K),re=K)},reset:function(){D=!1,de=null,Me=null,re=null,oe=!1}}}function r(){let D=!1,oe=null,de=null,Me=null,re=null,K=null,Ee=null,Oe=null,st=null;return{setTest:function(je){D||(je?te(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(je){oe!==je&&!D&&(i.stencilMask(je),oe=je)},setFunc:function(je,Sn,pn){(de!==je||Me!==Sn||re!==pn)&&(i.stencilFunc(je,Sn,pn),de=je,Me=Sn,re=pn)},setOp:function(je,Sn,pn){(K!==je||Ee!==Sn||Oe!==pn)&&(i.stencilOp(je,Sn,pn),K=je,Ee=Sn,Oe=pn)},setLocked:function(je){D=je},setClear:function(je){st!==je&&(i.clearStencil(je),st=je)},reset:function(){D=!1,oe=null,de=null,Me=null,re=null,K=null,Ee=null,Oe=null,st=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,S=null,v=null,_=null,C=null,w=null,E=new ze(0,0,0),R=0,M=!1,b=null,I=null,U=null,O=null,V=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=j>=2);let ue=null,xe={},ye=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),Ye=new at().fromArray(ye),Qe=new at().fromArray(Be);function Ze(D,oe,de,Me){let re=new Uint8Array(4),K=i.createTexture();i.bindTexture(D,K),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<de;Ee++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(oe+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return K}let Y={};Y[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(ui),$(!1),Z($o),te(i.CULL_FACE),ee(Dn);function te(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ve(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Re(D,oe){return u[D]!==oe?(i.bindFramebuffer(D,oe),u[D]=oe,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function be(D,oe){let de=p,Me=!1;if(D){de=f.get(oe),de===void 0&&(de=[],f.set(oe,de));let re=D.textures;if(de.length!==re.length||de[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Ee=re.length;K<Ee;K++)de[K]=i.COLOR_ATTACHMENT0+K;de.length=re.length,Me=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Me=!0);Me&&i.drawBuffers(de)}function Xe(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let rt={[qn]:i.FUNC_ADD,[kl]:i.FUNC_SUBTRACT,[Vl]:i.FUNC_REVERSE_SUBTRACT};rt[Hl]=i.MIN,rt[Gl]=i.MAX;let L={[Wl]:i.ZERO,[Xl]:i.ONE,[ql]:i.SRC_COLOR,[js]:i.SRC_ALPHA,[jl]:i.SRC_ALPHA_SATURATE,[Jl]:i.DST_COLOR,[Zl]:i.DST_ALPHA,[Yl]:i.ONE_MINUS_SRC_COLOR,[Qs]:i.ONE_MINUS_SRC_ALPHA,[Kl]:i.ONE_MINUS_DST_COLOR,[$l]:i.ONE_MINUS_DST_ALPHA,[Ql]:i.CONSTANT_COLOR,[ec]:i.ONE_MINUS_CONSTANT_COLOR,[tc]:i.CONSTANT_ALPHA,[nc]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(D,oe,de,Me,re,K,Ee,Oe,st,je){if(D===Dn){x===!0&&(ve(i.BLEND),x=!1);return}if(x===!1&&(te(i.BLEND),x=!0),D!==Bl){if(D!==m||je!==M){if((d!==qn||_!==qn)&&(i.blendEquation(i.FUNC_ADD),d=qn,_=qn),je)switch(D){case hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,v=null,C=null,w=null,E.set(0,0,0),R=0,m=D,M=je}return}re=re||oe,K=K||de,Ee=Ee||Me,(oe!==d||re!==_)&&(i.blendEquationSeparate(rt[oe],rt[re]),d=oe,_=re),(de!==S||Me!==v||K!==C||Ee!==w)&&(i.blendFuncSeparate(L[de],L[Me],L[K],L[Ee]),S=de,v=Me,C=K,w=Ee),(Oe.equals(E)===!1||st!==R)&&(i.blendColor(Oe.r,Oe.g,Oe.b,st),E.copy(Oe),R=st),m=D,M=!1}function J(D,oe){D.side===Ut?ve(i.CULL_FACE):te(i.CULL_FACE);let de=D.side===Dt;oe&&(de=!de),$(de),D.blending===hi&&D.transparent===!1?ee(Dn):ee(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let Me=D.stencilWrite;o.setTest(Me),Me&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function Z(D){D!==zl?(te(i.CULL_FACE),D!==I&&(D===$o?i.cullFace(i.BACK):D===Fl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),I=D}function ce(D){D!==U&&(G&&i.lineWidth(D),U=D)}function ne(D,oe,de){D?(te(i.POLYGON_OFFSET_FILL),(O!==oe||V!==de)&&(i.polygonOffset(oe,de),O=oe,V=de)):ve(i.POLYGON_OFFSET_FILL)}function he(D){D?te(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Fe(D){D===void 0&&(D=i.TEXTURE0+H-1),ue!==D&&(i.activeTexture(D),ue=D)}function Ne(D,oe,de){de===void 0&&(ue===null?de=i.TEXTURE0+H-1:de=ue);let Me=xe[de];Me===void 0&&(Me={type:void 0,texture:void 0},xe[de]=Me),(Me.type!==D||Me.texture!==oe)&&(ue!==de&&(i.activeTexture(de),ue=de),i.bindTexture(D,oe||Y[D]),Me.type=D,Me.texture=oe)}function A(){let D=xe[ue];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(D){Ye.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ye.copy(D))}function De(D){Qe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Qe.copy(D))}function Ce(D,oe){let de=c.get(oe);de===void 0&&(de=new WeakMap,c.set(oe,de));let Me=de.get(D);Me===void 0&&(Me=i.getUniformBlockIndex(oe,D.name),de.set(D,Me))}function pe(D,oe){let Me=c.get(oe).get(D);l.get(oe)!==Me&&(i.uniformBlockBinding(oe,Me,D.__bindingPointIndex),l.set(oe,Me))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ue=null,xe={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,S=null,v=null,_=null,C=null,w=null,E=new ze(0,0,0),R=0,M=!1,b=null,I=null,U=null,O=null,V=null,Ye.set(0,0,i.canvas.width,i.canvas.height),Qe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:te,disable:ve,bindFramebuffer:Re,drawBuffers:be,useProgram:Xe,setBlending:ee,setMaterial:J,setFlipSided:$,setCullFace:Z,setLineWidth:ce,setPolygonOffset:ne,setScissorTest:he,activeTexture:Fe,bindTexture:Ne,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:F,texImage2D:we,texImage3D:ie,updateUBOMapping:Ce,uniformBlockBinding:pe,texStorage2D:le,texStorage3D:Te,texSubImage2D:W,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Ae,scissor:ge,viewport:De,reset:He}}function D5(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return p?new OffscreenCanvas(A,y):Qi("canvas")}function x(A,y,F){let W=1,Q=Ne(A);if((Q.width>F||Q.height>F)&&(W=F/Math.max(Q.width,Q.height)),W<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(W*Q.width),Ae=Math.floor(W*Q.height);u===void 0&&(u=g(q,Ae));let le=y?g(q,Ae):u;return le.width=q,le.height=Ae,le.getContext("2d").drawImage(A,0,0,q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Ae+")."),le}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,y,F,W,Q=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=y;if(y===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),y===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),y===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),y===i.RGBA){let Ae=Q?kr:$e.getTransfer(W);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=Ae===tt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(A,y){let F;return A?y===null||y===Kn||y===dr?F=i.DEPTH24_STENCIL8:y===Jt?F=i.DEPTH32F_STENCIL8:y===hr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Kn||y===dr?F=i.DEPTH_COMPONENT24:y===Jt?F=i.DEPTH_COMPONENT32F:y===hr&&(F=i.DEPTH_COMPONENT16),F}function C(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ot&&A.minFilter!==Yt?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function w(A){let y=A.target;y.removeEventListener("dispose",w),R(y),y.isVideoTexture&&h.delete(y)}function E(A){let y=A.target;y.removeEventListener("dispose",E),b(y)}function R(A){let y=n.get(A);if(y.__webglInit===void 0)return;let F=A.source,W=f.get(F);if(W){let Q=W[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(A),Object.keys(W).length===0&&f.delete(F)}n.remove(A)}function M(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let F=A.source,W=f.get(F);delete W[y.__cacheKey],a.memory.textures--}function b(A){let y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let Q=0;Q<y.__webglFramebuffer[W].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[W][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)i.deleteFramebuffer(y.__webglFramebuffer[W]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=A.textures;for(let W=0,Q=F.length;W<Q;W++){let q=n.get(F[W]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(F[W])}n.remove(A)}let I=0;function U(){I=0}function O(){let A=I;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),I+=1,A}function V(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function H(A,y){let F=n.get(A);if(A.isVideoTexture&&he(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let W=A.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,A,y);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function G(A,y){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){Y(F,A,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function j(A,y){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){Y(F,A,y);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function X(A,y){let F=n.get(A);if(A.version>0&&F.__version!==A.version){te(F,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}let ue={[Yn]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[e0]:i.MIRRORED_REPEAT},xe={[Ot]:i.NEAREST,[dc]:i.NEAREST_MIPMAP_NEAREST,[ds]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[V0]:i.LINEAR_MIPMAP_NEAREST,[yn]:i.LINEAR_MIPMAP_LINEAR},ye={[gc]:i.NEVER,[Sc]:i.ALWAYS,[xc]:i.LESS,[h1]:i.LEQUAL,[_c]:i.EQUAL,[Mc]:i.GEQUAL,[vc]:i.GREATER,[yc]:i.NOTEQUAL};function Be(A,y){if(y.type===Jt&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Yt||y.magFilter===V0||y.magFilter===ds||y.magFilter===yn||y.minFilter===Yt||y.minFilter===V0||y.minFilter===ds||y.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ue[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ue[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ue[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,xe[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,xe[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ot||y.minFilter!==ds&&y.minFilter!==yn||y.type===Jt&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ye(A,y){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",w));let W=y.source,Q=f.get(W);Q===void 0&&(Q={},f.set(W,Q));let q=V(y);if(q!==A.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[q].usedTimes++;let Ae=Q[A.__cacheKey];Ae!==void 0&&(Q[A.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(y)),A.__cacheKey=q,A.__webglTexture=Q[q].texture}return F}function Qe(A,y,F){return Math.floor(Math.floor(A/F)/y)}function Ze(A,y,F,W){let q=A.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,F,W,y.data);else{q.sort((ie,ge)=>ie.start-ge.start);let Ae=0;for(let ie=1;ie<q.length;ie++){let ge=q[Ae],De=q[ie],Ce=ge.start+ge.count,pe=Qe(De.start,y.width,4),He=Qe(ge.start,y.width,4);De.start<=Ce+1&&pe===He&&Qe(De.start+De.count-1,y.width,4)===pe?ge.count=Math.max(ge.count,De.start+De.count-ge.start):(++Ae,q[Ae]=De)}q.length=Ae+1;let le=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ie=0,ge=q.length;ie<ge;ie++){let De=q[ie],Ce=Math.floor(De.start/4),pe=Math.ceil(De.count/4),He=Ce%y.width,D=Math.floor(Ce/y.width),oe=pe,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,He,D,oe,de,F,W,y.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function Y(A,y,F){let W=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=i.TEXTURE_3D);let Q=Ye(A,y),q=y.source;t.bindTexture(W,A.__webglTexture,i.TEXTURE0+F);let Ae=n.get(q);if(q.version!==Ae.__version||Q===!0){t.activeTexture(i.TEXTURE0+F);let le=$e.getPrimaries($e.workingColorSpace),Te=y.colorSpace===Kt?null:$e.getPrimaries(y.colorSpace),we=y.colorSpace===Kt||le===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ie=x(y.image,!1,r.maxTextureSize);ie=Fe(y,ie);let ge=s.convert(y.format,y.colorSpace),De=s.convert(y.type),Ce=v(y.internalFormat,ge,De,y.colorSpace,y.isVideoTexture);Be(W,y);let pe,He=y.mipmaps,D=y.isVideoTexture!==!0,oe=Ae.__version===void 0||Q===!0,de=q.dataReady,Me=C(y,ie);if(y.isDepthTexture)Ce=_(y.format===fr,y.type),oe&&(D?t.texStorage2D(i.TEXTURE_2D,1,Ce,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ie.width,ie.height,0,ge,De,null));else if(y.isDataTexture)if(He.length>0){D&&oe&&t.texStorage2D(i.TEXTURE_2D,Me,Ce,He[0].width,He[0].height);for(let re=0,K=He.length;re<K;re++)pe=He[re],D?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,pe.width,pe.height,ge,De,pe.data):t.texImage2D(i.TEXTURE_2D,re,Ce,pe.width,pe.height,0,ge,De,pe.data);y.generateMipmaps=!1}else D?(oe&&t.texStorage2D(i.TEXTURE_2D,Me,Ce,ie.width,ie.height),de&&Ze(y,ie,ge,De)):t.texImage2D(i.TEXTURE_2D,0,Ce,ie.width,ie.height,0,ge,De,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ce,He[0].width,He[0].height,ie.depth);for(let re=0,K=He.length;re<K;re++)if(pe=He[re],y.format!==kt)if(ge!==null)if(D){if(de)if(y.layerUpdates.size>0){let Ee=v1(pe.width,pe.height,y.format,y.type);for(let Oe of y.layerUpdates){let st=pe.data.subarray(Oe*Ee/pe.data.BYTES_PER_ELEMENT,(Oe+1)*Ee/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Oe,pe.width,pe.height,1,ge,st)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,pe.width,pe.height,ie.depth,ge,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Ce,pe.width,pe.height,ie.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,pe.width,pe.height,ie.depth,ge,De,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Ce,pe.width,pe.height,ie.depth,0,ge,De,pe.data)}else{D&&oe&&t.texStorage2D(i.TEXTURE_2D,Me,Ce,He[0].width,He[0].height);for(let re=0,K=He.length;re<K;re++)pe=He[re],y.format!==kt?ge!==null?D?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,pe.width,pe.height,ge,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Ce,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,pe.width,pe.height,ge,De,pe.data):t.texImage2D(i.TEXTURE_2D,re,Ce,pe.width,pe.height,0,ge,De,pe.data)}else if(y.isDataArrayTexture)if(D){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ce,ie.width,ie.height,ie.depth),de)if(y.layerUpdates.size>0){let re=v1(ie.width,ie.height,y.format,y.type);for(let K of y.layerUpdates){let Ee=ie.data.subarray(K*re/ie.data.BYTES_PER_ELEMENT,(K+1)*re/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,ge,De,Ee)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,De,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ie.width,ie.height,ie.depth,0,ge,De,ie.data);else if(y.isData3DTexture)D?(oe&&t.texStorage3D(i.TEXTURE_3D,Me,Ce,ie.width,ie.height,ie.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,De,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ie.width,ie.height,ie.depth,0,ge,De,ie.data);else if(y.isFramebufferTexture){if(oe)if(D)t.texStorage2D(i.TEXTURE_2D,Me,Ce,ie.width,ie.height);else{let re=ie.width,K=ie.height;for(let Ee=0;Ee<Me;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Ce,re,K,0,ge,De,null),re>>=1,K>>=1}}else if(He.length>0){if(D&&oe){let re=Ne(He[0]);t.texStorage2D(i.TEXTURE_2D,Me,Ce,re.width,re.height)}for(let re=0,K=He.length;re<K;re++)pe=He[re],D?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ge,De,pe):t.texImage2D(i.TEXTURE_2D,re,Ce,ge,De,pe);y.generateMipmaps=!1}else if(D){if(oe){let re=Ne(ie);t.texStorage2D(i.TEXTURE_2D,Me,Ce,re.width,re.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,De,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ce,ge,De,ie);m(y)&&d(W),Ae.__version=q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function te(A,y,F){if(y.image.length!==6)return;let W=Ye(A,y),Q=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+F);let q=n.get(Q);if(Q.version!==q.__version||W===!0){t.activeTexture(i.TEXTURE0+F);let Ae=$e.getPrimaries($e.workingColorSpace),le=y.colorSpace===Kt?null:$e.getPrimaries(y.colorSpace),Te=y.colorSpace===Kt||Ae===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let we=y.isCompressedTexture||y.image[0].isCompressedTexture,ie=y.image[0]&&y.image[0].isDataTexture,ge=[];for(let K=0;K<6;K++)!we&&!ie?ge[K]=x(y.image[K],!0,r.maxCubemapSize):ge[K]=ie?y.image[K].image:y.image[K],ge[K]=Fe(y,ge[K]);let De=ge[0],Ce=s.convert(y.format,y.colorSpace),pe=s.convert(y.type),He=v(y.internalFormat,Ce,pe,y.colorSpace),D=y.isVideoTexture!==!0,oe=q.__version===void 0||W===!0,de=Q.dataReady,Me=C(y,De);Be(i.TEXTURE_CUBE_MAP,y);let re;if(we){D&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,He,De.width,De.height);for(let K=0;K<6;K++){re=ge[K].mipmaps;for(let Ee=0;Ee<re.length;Ee++){let Oe=re[Ee];y.format!==kt?Ce!==null?D?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ee,0,0,Oe.width,Oe.height,Ce,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ee,He,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ee,0,0,Oe.width,Oe.height,Ce,pe,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ee,He,Oe.width,Oe.height,0,Ce,pe,Oe.data)}}}else{if(re=y.mipmaps,D&&oe){re.length>0&&Me++;let K=Ne(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,He,K.width,K.height)}for(let K=0;K<6;K++)if(ie){D?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ge[K].width,ge[K].height,Ce,pe,ge[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,He,ge[K].width,ge[K].height,0,Ce,pe,ge[K].data);for(let Ee=0;Ee<re.length;Ee++){let st=re[Ee].image[K].image;D?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ee+1,0,0,st.width,st.height,Ce,pe,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ee+1,He,st.width,st.height,0,Ce,pe,st.data)}}else{D?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ce,pe,ge[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,He,Ce,pe,ge[K]);for(let Ee=0;Ee<re.length;Ee++){let Oe=re[Ee];D?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ee+1,0,0,Ce,pe,Oe.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ee+1,He,Ce,pe,Oe.image[K])}}}m(y)&&d(i.TEXTURE_CUBE_MAP),q.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ve(A,y,F,W,Q,q){let Ae=s.convert(F.format,F.colorSpace),le=s.convert(F.type),Te=v(F.internalFormat,Ae,le,F.colorSpace),we=n.get(y),ie=n.get(F);if(ie.__renderTarget=y,!we.__hasExternalTextures){let ge=Math.max(1,y.width>>q),De=Math.max(1,y.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,Te,ge,De,y.depth,0,Ae,le,null):t.texImage2D(Q,q,Te,ge,De,0,Ae,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ne(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,Q,ie.__webglTexture,0,ce(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,Q,ie.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(A,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let W=y.depthTexture,Q=W&&W.isDepthTexture?W.type:null,q=_(y.stencilBuffer,Q),Ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=ce(y);ne(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,q,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,A)}else{let W=y.textures;for(let Q=0;Q<W.length;Q++){let q=W[Q],Ae=s.convert(q.format,q.colorSpace),le=s.convert(q.type),Te=v(q.internalFormat,Ae,le,q.colorSpace),we=ce(y);F&&ne(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,Te,y.width,y.height):ne(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,Te,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Te,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(y.depthTexture);W.__renderTarget=y,(!W.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);let Q=W.__webglTexture,q=ce(y);if(y.depthTexture.format===Ki)ne(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(y.depthTexture.format===fr)ne(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Xe(A){let y=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let W=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),W){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,W.removeEventListener("dispose",Q)};W.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=W}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let W=A.texture.mipmaps;W&&W.length>0?be(y.__webglFramebuffer[0],A):be(y.__webglFramebuffer,A)}else if(F){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]===void 0)y.__webglDepthbuffer[W]=i.createRenderbuffer(),Re(y.__webglDepthbuffer[W],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else{let W=A.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Re(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(A,y,F){let W=n.get(A);y!==void 0&&ve(W.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Xe(A)}function L(A){let y=A.texture,F=n.get(A),W=n.get(y);A.addEventListener("dispose",E);let Q=A.textures,q=A.isWebGLCubeRenderTarget===!0,Ae=Q.length>1;if(Ae||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=y.version,a.memory.textures++),q){F.__webglFramebuffer=[];for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[le]=[];for(let Te=0;Te<y.mipmaps.length;Te++)F.__webglFramebuffer[le][Te]=i.createFramebuffer()}else F.__webglFramebuffer[le]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let le=0;le<y.mipmaps.length;le++)F.__webglFramebuffer[le]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let le=0,Te=Q.length;le<Te;le++){let we=n.get(Q[le]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ne(A)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let le=0;le<Q.length;le++){let Te=Q[le];F.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[le]);let we=s.convert(Te.format,Te.colorSpace),ie=s.convert(Te.type),ge=v(Te.internalFormat,we,ie,Te.colorSpace,A.isXRRenderTarget===!0),De=ce(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ge,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,F.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Be(i.TEXTURE_CUBE_MAP,y);for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)ve(F.__webglFramebuffer[le][Te],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te);else ve(F.__webglFramebuffer[le],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(y)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let le=0,Te=Q.length;le<Te;le++){let we=Q[le],ie=n.get(we),ge=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ge=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ie.__webglTexture),Be(ge,we),ve(F.__webglFramebuffer,A,we,i.COLOR_ATTACHMENT0+le,ge,0),m(we)&&d(ge)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(le=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,W.__webglTexture),Be(le,y),y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)ve(F.__webglFramebuffer[Te],A,y,i.COLOR_ATTACHMENT0,le,Te);else ve(F.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,le,0);m(y)&&d(le),t.unbindTexture()}A.depthBuffer&&Xe(A)}function ee(A){let y=A.textures;for(let F=0,W=y.length;F<W;F++){let Q=y[F];if(m(Q)){let q=S(A),Ae=n.get(Q).__webglTexture;t.bindTexture(q,Ae),d(q),t.unbindTexture()}}}let J=[],$=[];function Z(A){if(A.samples>0){if(ne(A)===!1){let y=A.textures,F=A.width,W=A.height,Q=i.COLOR_BUFFER_BIT,q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(A),le=y.length>1;if(le)for(let we=0;we<y.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Te=A.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let we=0;we<y.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let ie=n.get(y[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,F,W,0,0,F,W,Q,i.NEAREST),l===!0&&(J.length=0,$.length=0,J.push(i.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.resolveDepthBuffer===!1&&(J.push(q),$.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let we=0;we<y.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let ie=n.get(y[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ce(A){return Math.min(r.maxSamples,A.samples)}function ne(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function he(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Fe(A,y){let F=A.colorSpace,W=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==di&&F!==Kt&&($e.getTransfer(F)===tt?(W!==kt||Q!==fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function Ne(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=rt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ne}function U5(i,e){function t(n,r=Kt){let s,a=$e.getTransfer(r);if(n===fn)return i.UNSIGNED_BYTE;if(n===G0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===W0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===r1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===s1)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===n1)return i.BYTE;if(n===i1)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===H0)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Jt)return i.FLOAT;if(n===ur)return i.HALF_FLOAT;if(n===a1)return i.ALPHA;if(n===o1)return i.RGB;if(n===kt)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===X0)return i.RED;if(n===q0)return i.RED_INTEGER;if(n===l1)return i.RG;if(n===Y0)return i.RG_INTEGER;if(n===Z0)return i.RGBA_INTEGER;if(n===fs||n===ps||n===ms||n===gs)if(a===tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===fs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ms)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===fs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ps)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ms)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$0||n===J0||n===K0||n===j0)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$0)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===J0)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===K0)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===j0)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Q0||n===ea||n===ta)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Q0||n===ea)return a===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ta)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===na||n===ia||n===ra||n===sa||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===na)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ia)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ra)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sa)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===la)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ua)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===da)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fa)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pa)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ma)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===xa||n===_a)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ga)return a===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_a)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===va||n===ya||n===Ma||n===Sa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===va)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var N5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,L1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:N5,fragmentShader:z5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},D1=class extends Pn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new L1,d={},S=t.getContextAttributes(),v=null,_=null,C=[],w=[],E=new ae,R=null,M=new At;M.viewport=new at;let b=new At;b.viewport=new at;let I=[M,b],U=new P0,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=C[Y];return te===void 0&&(te=new rr,C[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=C[Y];return te===void 0&&(te=new rr,C[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=C[Y];return te===void 0&&(te=new rr,C[Y]=te),te.getHandSpace()};function H(Y){let te=w.indexOf(Y.inputSource);if(te===-1)return;let ve=C[te];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||a),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",j);for(let Y=0;Y<C.length;Y++){let te=w[Y];te!==null&&(w[Y]=null,C[Y].disconnect(te))}O=null,V=null,m.reset();for(let Y in d)delete d[Y];e.setRenderTarget(v),p=null,f=null,u=null,r=null,_=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",G),r.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Re=null,be=null;S.depth&&(be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=S.stencil?fr:Ki,Re=S.stencil?dr:Kn);let Xe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Xe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Bt(f.textureWidth,f.textureHeight,{format:kt,type:fn,depthTexture:new $r(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Bt(p.framebufferWidth,p.framebufferHeight,{format:kt,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ze.setContext(r),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Y){for(let te=0;te<Y.removed.length;te++){let ve=Y.removed[te],Re=w.indexOf(ve);Re>=0&&(w[Re]=null,C[Re].disconnect(ve))}for(let te=0;te<Y.added.length;te++){let ve=Y.added[te],Re=w.indexOf(ve);if(Re===-1){for(let Xe=0;Xe<C.length;Xe++)if(Xe>=w.length){w.push(ve),Re=Xe;break}else if(w[Xe]===null){w[Xe]=ve,Re=Xe;break}if(Re===-1)break}let be=C[Re];be&&be.connect(ve)}}let X=new P,ue=new P;function xe(Y,te,ve){X.setFromMatrixPosition(te.matrixWorld),ue.setFromMatrixPosition(ve.matrixWorld);let Re=X.distanceTo(ue),be=te.projectionMatrix.elements,Xe=ve.projectionMatrix.elements,rt=be[14]/(be[10]-1),L=be[14]/(be[10]+1),ee=(be[9]+1)/be[5],J=(be[9]-1)/be[5],$=(be[8]-1)/be[0],Z=(Xe[8]+1)/Xe[0],ce=rt*$,ne=rt*Z,he=Re/(-$+Z),Fe=he*-$;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Fe),Y.translateZ(he),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),be[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ne=rt+he,A=L+he,y=ce-Fe,F=ne+(Re-Fe),W=ee*L/A*Ne,Q=J*L/A*Ne;Y.projectionMatrix.makePerspective(y,F,W,Q,Ne,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ye(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let te=Y.near,ve=Y.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),U.near=b.near=M.near=te,U.far=b.far=M.far=ve,(O!==U.near||V!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,V=U.far),U.layers.mask=Y.layers.mask|6,M.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let Re=Y.parent,be=U.cameras;ye(U,Re);for(let Xe=0;Xe<be.length;Xe++)ye(be[Xe],Re);be.length===2?xe(U,M,b):U.projectionMatrix.copy(M.projectionMatrix),Be(Y,U,Re)};function Be(Y,te,ve){ve===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ji*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return d[Y]};let Ye=null;function Qe(Y,te){if(h=te.getViewerPose(c||a),g=te,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Re=!1;ve.length!==U.cameras.length&&(U.cameras.length=0,Re=!0);for(let L=0;L<ve.length;L++){let ee=ve[L],J=null;if(p!==null)J=p.getViewport(ee);else{let Z=u.getViewSubImage(f,ee);J=Z.viewport,L===0&&(e.setRenderTargetTextures(_,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(_))}let $=I[L];$===void 0&&($=new At,$.layers.enable(L),$.viewport=new at,I[L]=$),$.matrix.fromArray(ee.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(ee.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(J.x,J.y,J.width,J.height),L===0&&(U.matrix.copy($.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Re===!0&&U.cameras.push($)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(ve[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ve.length;L++){let ee=ve[L].camera;if(ee){let J=d[ee];J||(J=new Jr,d[ee]=J);let $=u.getCameraImage(ee);J.sourceTexture=$}}}}for(let ve=0;ve<C.length;ve++){let Re=w[ve],be=C[ve];Re!==null&&be!==void 0&&be.update(Re,te,c||a)}Ye&&Ye(Y,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ze=new i3;Ze.setAnimationLoop(Qe),this.setAnimationLoop=function(Y){Ye=Y},this.dispose=function(){}}},bi=new un,F5=new Ke;function O5(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,m1(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,S,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,S,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Dt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Dt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let S=e.get(d),v=S.envMap,_=S.envMapRotation;v&&(m.envMap.value=v,bi.copy(_),bi.x*=-1,bi.y*=-1,bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),m.envMapRotation.value.setFromMatrix4(F5.makeRotationFromEuler(bi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let S=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function B5(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let _=v.program;n.uniformBlockBinding(S,_)}function c(S,v){let _=r[S.id];_===void 0&&(g(S),_=h(S),r[S.id]=_,S.addEventListener("dispose",m));let C=v.program;n.updateUBOMapping(S,C);let w=e.render.frame;s[S.id]!==w&&(f(S),s[S.id]=w)}function h(S){let v=u();S.__bindingPointIndex=v;let _=i.createBuffer(),C=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let v=r[S.id],_=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,E=_.length;w<E;w++){let R=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,b=R.length;M<b;M++){let I=R[M];if(p(I,w,M,C)===!0){let U=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],V=0;for(let H=0;H<O.length;H++){let G=O[H],j=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+V,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,v,_,C){let w=S.value,E=v+"_"+_;if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:C[E]=w.clone(),!0;{let R=C[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return C[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(S){let v=S.uniforms,_=0,C=16;for(let E=0,R=v.length;E<R;E++){let M=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,I=M.length;b<I;b++){let U=M[b],O=Array.isArray(U.value)?U.value:[U.value];for(let V=0,H=O.length;V<H;V++){let G=O[V],j=x(G),X=_%C,ue=X%j.boundary,xe=X+ue;_+=ue,xe!==0&&C-xe<j.storage&&(_+=C-xe),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=j.storage}}}let w=_%C;return w>0&&(_+=C-w),S.__size=_,S.__cache={},this}function x(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(let S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}var n3=class{constructor(e={}){let{canvas:t=bc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,C=!1;this._outputColorSpace=qt;let w=0,E=0,R=null,M=-1,b=null,I=new at,U=new at,O=null,V=new ze(0),H=0,G=t.width,j=t.height,X=1,ue=null,xe=null,ye=new at(0,0,G,j),Be=new at(0,0,G,j),Ye=!1,Qe=new ar,Ze=!1,Y=!1,te=new Ke,ve=new P,Re=new at,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function rt(){return R===null?X:1}let L=n;function ee(T,N){return t.getContext(T,N)}try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",re,!1),L===null){let N="webgl2";if(L=ee(N,T),L===null)throw ee(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let J,$,Z,ce,ne,he,Fe,Ne,A,y,F,W,Q,q,Ae,le,Te,we,ie,ge,De,Ce,pe,He;function D(){J=new nf(L),J.init(),Ce=new U5(L,J),$=new $d(L,J,e,Ce),Z=new L5(L,J),$.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),ce=new af(L),ne=new v5,he=new D5(L,J,Z,ne,$,Ce,ce),Fe=new Kd(_),Ne=new tf(_),A=new u2(L),pe=new Yd(L,A),y=new rf(L,A,ce,pe),F=new lf(L,y,A,ce),ie=new of(L,$,he),le=new Jd(ne),W=new _5(_,Fe,Ne,J,$,pe,le),Q=new O5(_,ne),q=new M5,Ae=new A5(J),we=new qd(_,Fe,Ne,Z,F,p,l),Te=new I5(_,F,$),He=new B5(L,ce,$,Z),ge=new Zd(L,J,ce),De=new sf(L,J,ce),ce.programs=W.programs,_.capabilities=$,_.extensions=J,_.properties=ne,_.renderLists=q,_.shadowMap=Te,_.state=Z,_.info=ce}D();let oe=new D1(_,L);this.xr=oe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=J.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=J.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(G,j,!1))},this.getSize=function(T){return T.set(G,j)},this.setSize=function(T,N,B=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,j=N,t.width=Math.floor(T*X),t.height=Math.floor(N*X),B===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(G*X,j*X).floor()},this.setDrawingBufferSize=function(T,N,B){G=T,j=N,X=B,t.width=Math.floor(T*B),t.height=Math.floor(N*B),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(ye)},this.setViewport=function(T,N,B,k){T.isVector4?ye.set(T.x,T.y,T.z,T.w):ye.set(T,N,B,k),Z.viewport(I.copy(ye).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(Be)},this.setScissor=function(T,N,B,k){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,N,B,k),Z.scissor(U.copy(Be).multiplyScalar(X).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(T){Z.setScissorTest(Ye=T)},this.setOpaqueSort=function(T){ue=T},this.setTransparentSort=function(T){xe=T},this.getClearColor=function(T){return T.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,B=!0){let k=0;if(T){let z=!1;if(R!==null){let se=R.texture.format;z=se===Z0||se===Y0||se===q0}if(z){let se=R.texture.type,me=se===fn||se===Kn||se===hr||se===dr||se===G0||se===W0,Se=we.getClearColor(),_e=we.getClearAlpha(),Le=Se.r,Ue=Se.g,Ie=Se.b;me?(g[0]=Le,g[1]=Ue,g[2]=Ie,g[3]=_e,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Le,x[1]=Ue,x[2]=Ie,x[3]=_e,L.clearBufferiv(L.COLOR,0,x))}else k|=L.COLOR_BUFFER_BIT}N&&(k|=L.DEPTH_BUFFER_BIT),B&&(k|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",re,!1),we.dispose(),q.dispose(),Ae.dispose(),ne.dispose(),Fe.dispose(),Ne.dispose(),F.dispose(),pe.dispose(),He.dispose(),W.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",pn),oe.removeEventListener("sessionend",j1),ni.stop()};function de(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=ce.autoReset,N=Te.enabled,B=Te.autoUpdate,k=Te.needsUpdate,z=Te.type;D(),ce.autoReset=T,Te.enabled=N,Te.autoUpdate=B,Te.needsUpdate=k,Te.type=z}function re(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function K(T){let N=T.target;N.removeEventListener("dispose",K),Ee(N)}function Ee(T){Oe(T),ne.remove(T)}function Oe(T){let N=ne.get(T).programs;N!==void 0&&(N.forEach(function(B){W.releaseProgram(B)}),T.isShaderMaterial&&W.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,B,k,z,se){N===null&&(N=be);let me=z.isMesh&&z.matrixWorld.determinant()<0,Se=z3(T,N,B,k,z);Z.setMaterial(k,me);let _e=B.index,Le=1;if(k.wireframe===!0){if(_e=y.getWireframeAttribute(B),_e===void 0)return;Le=2}let Ue=B.drawRange,Ie=B.attributes.position,qe=Ue.start*Le,nt=(Ue.start+Ue.count)*Le;se!==null&&(qe=Math.max(qe,se.start*Le),nt=Math.min(nt,(se.start+se.count)*Le)),_e!==null?(qe=Math.max(qe,0),nt=Math.min(nt,_e.count)):Ie!=null&&(qe=Math.max(qe,0),nt=Math.min(nt,Ie.count));let pt=nt-qe;if(pt<0||pt===1/0)return;pe.setup(z,k,Se,B,_e);let ot,it=ge;if(_e!==null&&(ot=A.get(_e),it=De,it.setIndex(ot)),z.isMesh)k.wireframe===!0?(Z.setLineWidth(k.wireframeLinewidth*rt()),it.setMode(L.LINES)):it.setMode(L.TRIANGLES);else if(z.isLine){let Pe=k.linewidth;Pe===void 0&&(Pe=1),Z.setLineWidth(Pe*rt()),z.isLineSegments?it.setMode(L.LINES):z.isLineLoop?it.setMode(L.LINE_LOOP):it.setMode(L.LINE_STRIP)}else z.isPoints?it.setMode(L.POINTS):z.isSprite&&it.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))it.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Pe=z._multiDrawStarts,ut=z._multiDrawCounts,Je=z._multiDrawCount,Ht=_e?A.get(_e).bytesPerElement:1,Pi=ne.get(k).currentProgram.getUniforms();for(let Gt=0;Gt<Je;Gt++)Pi.setValue(L,"_gl_DrawID",Gt),it.render(Pe[Gt]/Ht,ut[Gt])}else if(z.isInstancedMesh)it.renderInstances(qe,pt,z.count);else if(B.isInstancedBufferGeometry){let Pe=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ut=Math.min(B.instanceCount,Pe);it.renderInstances(qe,pt,ut)}else it.render(qe,pt)};function st(T,N,B){T.transparent===!0&&T.side===Ut&&T.forceSinglePass===!1?(T.side=Dt,T.needsUpdate=!0,Ss(T,N,B),T.side=In,T.needsUpdate=!0,Ss(T,N,B),T.side=Ut):Ss(T,N,B)}this.compile=function(T,N,B=null){B===null&&(B=T),d=Ae.get(B),d.init(N),v.push(d),B.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),T!==B&&T.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();let k=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let se=z.material;if(se)if(Array.isArray(se))for(let me=0;me<se.length;me++){let Se=se[me];st(Se,B,z),k.add(Se)}else st(se,B,z),k.add(se)}),d=v.pop(),k},this.compileAsync=function(T,N,B=null){let k=this.compile(T,N,B);return new Promise(z=>{function se(){if(k.forEach(function(me){ne.get(me).currentProgram.isReady()&&k.delete(me)}),k.size===0){z(T);return}setTimeout(se,10)}J.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let je=null;function Sn(T){je&&je(T)}function pn(){ni.stop()}function j1(){ni.start()}let ni=new i3;ni.setAnimationLoop(Sn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(T){je=T,oe.setAnimationLoop(T),T===null?ni.stop():ni.start()},oe.addEventListener("sessionstart",pn),oe.addEventListener("sessionend",j1),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,N,R),d=Ae.get(T,v.length),d.init(N),v.push(d),te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Qe.setFromProjectionMatrix(te,cn,N.reversedDepth),Y=this.localClippingEnabled,Ze=le.init(this.clippingPlanes,Y),m=q.get(T,S.length),m.init(),S.push(m),oe.enabled===!0&&oe.isPresenting===!0){let se=_.xr.getDepthSensingMesh();se!==null&&Wa(se,N,-1/0,_.sortObjects)}Wa(T,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ue,xe),Xe=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Xe&&we.addToRenderList(m,T),this.info.render.frame++,Ze===!0&&le.beginShadows();let B=d.state.shadowsArray;Te.render(B,T,N),Ze===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,z=m.transmissive;if(d.setupLights(),N.isArrayCamera){let se=N.cameras;if(z.length>0)for(let me=0,Se=se.length;me<Se;me++){let _e=se[me];el(k,z,T,_e)}Xe&&we.render(T);for(let me=0,Se=se.length;me<Se;me++){let _e=se[me];Q1(m,T,_e,_e.viewport)}}else z.length>0&&el(k,z,T,N),Xe&&we.render(T),Q1(m,T,N);R!==null&&E===0&&(he.updateMultisampleRenderTarget(R),he.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,N),pe.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(d=v[v.length-1],Ze===!0&&le.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Wa(T,N,B,k){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)B=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Qe.intersectsSprite(T)){k&&Re.setFromMatrixPosition(T.matrixWorld).applyMatrix4(te);let me=F.update(T),Se=T.material;Se.visible&&m.push(T,me,Se,B,Re.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Qe.intersectsObject(T))){let me=F.update(T),Se=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Re.copy(T.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Re.copy(me.boundingSphere.center)),Re.applyMatrix4(T.matrixWorld).applyMatrix4(te)),Array.isArray(Se)){let _e=me.groups;for(let Le=0,Ue=_e.length;Le<Ue;Le++){let Ie=_e[Le],qe=Se[Ie.materialIndex];qe&&qe.visible&&m.push(T,me,qe,B,Re.z,Ie)}}else Se.visible&&m.push(T,me,Se,B,Re.z,null)}}let se=T.children;for(let me=0,Se=se.length;me<Se;me++)Wa(se[me],N,B,k)}function Q1(T,N,B,k){let z=T.opaque,se=T.transmissive,me=T.transparent;d.setupLightsView(B),Ze===!0&&le.setGlobalState(_.clippingPlanes,B),k&&Z.viewport(I.copy(k)),z.length>0&&Ms(z,N,B),se.length>0&&Ms(se,N,B),me.length>0&&Ms(me,N,B),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function el(T,N,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[k.id]===void 0&&(d.state.transmissionRenderTarget[k.id]=new Bt(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?ur:fn,minFilter:yn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let se=d.state.transmissionRenderTarget[k.id],me=k.viewport||I;se.setSize(me.z*_.transmissionResolutionScale,me.w*_.transmissionResolutionScale);let Se=_.getRenderTarget(),_e=_.getActiveCubeFace(),Le=_.getActiveMipmapLevel();_.setRenderTarget(se),_.getClearColor(V),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Xe&&we.render(B);let Ue=_.toneMapping;_.toneMapping=Un;let Ie=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),d.setupLightsView(k),Ze===!0&&le.setGlobalState(_.clippingPlanes,k),Ms(T,B,k),he.updateMultisampleRenderTarget(se),he.updateRenderTargetMipmap(se),J.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let nt=0,pt=N.length;nt<pt;nt++){let ot=N[nt],it=ot.object,Pe=ot.geometry,ut=ot.material,Je=ot.group;if(ut.side===Ut&&it.layers.test(k.layers)){let Ht=ut.side;ut.side=Dt,ut.needsUpdate=!0,tl(it,B,k,Pe,ut,Je),ut.side=Ht,ut.needsUpdate=!0,qe=!0}}qe===!0&&(he.updateMultisampleRenderTarget(se),he.updateRenderTargetMipmap(se))}_.setRenderTarget(Se,_e,Le),_.setClearColor(V,H),Ie!==void 0&&(k.viewport=Ie),_.toneMapping=Ue}function Ms(T,N,B){let k=N.isScene===!0?N.overrideMaterial:null;for(let z=0,se=T.length;z<se;z++){let me=T[z],Se=me.object,_e=me.geometry,Le=me.group,Ue=me.material;Ue.allowOverride===!0&&k!==null&&(Ue=k),Se.layers.test(B.layers)&&tl(Se,N,B,_e,Ue,Le)}}function tl(T,N,B,k,z,se){T.onBeforeRender(_,N,B,k,z,se),T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(_,N,B,k,T,se),z.transparent===!0&&z.side===Ut&&z.forceSinglePass===!1?(z.side=Dt,z.needsUpdate=!0,_.renderBufferDirect(B,N,k,z,T,se),z.side=In,z.needsUpdate=!0,_.renderBufferDirect(B,N,k,z,T,se),z.side=Ut):_.renderBufferDirect(B,N,k,z,T,se),T.onAfterRender(_,N,B,k,z,se)}function Ss(T,N,B){N.isScene!==!0&&(N=be);let k=ne.get(T),z=d.state.lights,se=d.state.shadowsArray,me=z.state.version,Se=W.getParameters(T,z.state,se,N,B),_e=W.getProgramCacheKey(Se),Le=k.programs;k.environment=T.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(T.isMeshStandardMaterial?Ne:Fe).get(T.envMap||k.environment),k.envMapRotation=k.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Le===void 0&&(T.addEventListener("dispose",K),Le=new Map,k.programs=Le);let Ue=Le.get(_e);if(Ue!==void 0){if(k.currentProgram===Ue&&k.lightsStateVersion===me)return il(T,Se),Ue}else Se.uniforms=W.getUniforms(T),T.onBeforeCompile(Se,_),Ue=W.acquireProgram(Se,_e),Le.set(_e,Ue),k.uniforms=Se.uniforms;let Ie=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=le.uniform),il(T,Se),k.needsLights=O3(T),k.lightsStateVersion=me,k.needsLights&&(Ie.ambientLightColor.value=z.state.ambient,Ie.lightProbe.value=z.state.probe,Ie.directionalLights.value=z.state.directional,Ie.directionalLightShadows.value=z.state.directionalShadow,Ie.spotLights.value=z.state.spot,Ie.spotLightShadows.value=z.state.spotShadow,Ie.rectAreaLights.value=z.state.rectArea,Ie.ltc_1.value=z.state.rectAreaLTC1,Ie.ltc_2.value=z.state.rectAreaLTC2,Ie.pointLights.value=z.state.point,Ie.pointLightShadows.value=z.state.pointShadow,Ie.hemisphereLights.value=z.state.hemi,Ie.directionalShadowMap.value=z.state.directionalShadowMap,Ie.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ie.spotShadowMap.value=z.state.spotShadowMap,Ie.spotLightMatrix.value=z.state.spotLightMatrix,Ie.spotLightMap.value=z.state.spotLightMap,Ie.pointShadowMap.value=z.state.pointShadowMap,Ie.pointShadowMatrix.value=z.state.pointShadowMatrix),k.currentProgram=Ue,k.uniformsList=null,Ue}function nl(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=gr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function il(T,N){let B=ne.get(T);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function z3(T,N,B,k,z){N.isScene!==!0&&(N=be),he.resetTextureUnits();let se=N.fog,me=k.isMeshStandardMaterial?N.environment:null,Se=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:di,_e=(k.isMeshStandardMaterial?Ne:Fe).get(k.envMap||me),Le=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ue=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ie=!!B.morphAttributes.position,qe=!!B.morphAttributes.normal,nt=!!B.morphAttributes.color,pt=Un;k.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(pt=_.toneMapping);let ot=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,it=ot!==void 0?ot.length:0,Pe=ne.get(k),ut=d.state.lights;if(Ze===!0&&(Y===!0||T!==b)){let It=T===b&&k.id===M;le.setState(k,T,It)}let Je=!1;k.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==ut.state.version||Pe.outputColorSpace!==Se||z.isBatchedMesh&&Pe.batching===!1||!z.isBatchedMesh&&Pe.batching===!0||z.isBatchedMesh&&Pe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Pe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Pe.instancing===!1||!z.isInstancedMesh&&Pe.instancing===!0||z.isSkinnedMesh&&Pe.skinning===!1||!z.isSkinnedMesh&&Pe.skinning===!0||z.isInstancedMesh&&Pe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pe.instancingMorph===!1&&z.morphTexture!==null||Pe.envMap!==_e||k.fog===!0&&Pe.fog!==se||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==le.numPlanes||Pe.numIntersection!==le.numIntersection)||Pe.vertexAlphas!==Le||Pe.vertexTangents!==Ue||Pe.morphTargets!==Ie||Pe.morphNormals!==qe||Pe.morphColors!==nt||Pe.toneMapping!==pt||Pe.morphTargetsCount!==it)&&(Je=!0):(Je=!0,Pe.__version=k.version);let Ht=Pe.currentProgram;Je===!0&&(Ht=Ss(k,N,z));let Pi=!1,Gt=!1,br=!1,dt=Ht.getUniforms(),jt=Pe.uniforms;if(Z.useProgram(Ht.program)&&(Pi=!0,Gt=!0,br=!0),k.id!==M&&(M=k.id,Gt=!0),Pi||b!==T){Z.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),dt.setValue(L,"projectionMatrix",T.projectionMatrix),dt.setValue(L,"viewMatrix",T.matrixWorldInverse);let Ft=dt.map.cameraPosition;Ft!==void 0&&Ft.setValue(L,ve.setFromMatrixPosition(T.matrixWorld)),$.logarithmicDepthBuffer&&dt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&dt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Gt=!0,br=!0)}if(z.isSkinnedMesh){dt.setOptional(L,z,"bindMatrix"),dt.setOptional(L,z,"bindMatrixInverse");let It=z.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),dt.setValue(L,"boneTexture",It.boneTexture,he))}z.isBatchedMesh&&(dt.setOptional(L,z,"batchingTexture"),dt.setValue(L,"batchingTexture",z._matricesTexture,he),dt.setOptional(L,z,"batchingIdTexture"),dt.setValue(L,"batchingIdTexture",z._indirectTexture,he),dt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&dt.setValue(L,"batchingColorTexture",z._colorsTexture,he));let Qt=B.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&ie.update(z,B,Ht),(Gt||Pe.receiveShadow!==z.receiveShadow)&&(Pe.receiveShadow=z.receiveShadow,dt.setValue(L,"receiveShadow",z.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(jt.envMap.value=_e,jt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null&&(jt.envMapIntensity.value=N.environmentIntensity),Gt&&(dt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Pe.needsLights&&F3(jt,br),se&&k.fog===!0&&Q.refreshFogUniforms(jt,se),Q.refreshMaterialUniforms(jt,k,X,j,d.state.transmissionRenderTarget[T.id]),gr.upload(L,nl(Pe),jt,he)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(gr.upload(L,nl(Pe),jt,he),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&dt.setValue(L,"center",z.center),dt.setValue(L,"modelViewMatrix",z.modelViewMatrix),dt.setValue(L,"normalMatrix",z.normalMatrix),dt.setValue(L,"modelMatrix",z.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let It=k.uniformsGroups;for(let Ft=0,Xa=It.length;Ft<Xa;Ft++){let ii=It[Ft];He.update(ii,Ht),He.bind(ii,Ht)}}return Ht}function F3(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function O3(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,N,B){let k=ne.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ne.get(T.texture).__webglTexture=N,ne.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:B,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let B=ne.get(T);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0};let B3=L.createFramebuffer();this.setRenderTarget=function(T,N=0,B=0){R=T,w=N,E=B;let k=!0,z=null,se=!1,me=!1;if(T){let _e=ne.get(T);if(_e.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(L.FRAMEBUFFER,null),k=!1;else if(_e.__webglFramebuffer===void 0)he.setupRenderTarget(T);else if(_e.__hasExternalTextures)he.rebindTextures(T,ne.get(T.texture).__webglTexture,ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ie=T.depthTexture;if(_e.__boundDepthTexture!==Ie){if(Ie!==null&&ne.has(Ie)&&(T.width!==Ie.image.width||T.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(T)}}let Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(me=!0);let Ue=ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ue[N])?z=Ue[N][B]:z=Ue[N],se=!0):T.samples>0&&he.useMultisampledRTT(T)===!1?z=ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Ue)?z=Ue[B]:z=Ue,I.copy(T.viewport),U.copy(T.scissor),O=T.scissorTest}else I.copy(ye).multiplyScalar(X).floor(),U.copy(Be).multiplyScalar(X).floor(),O=Ye;if(B!==0&&(z=B3),Z.bindFramebuffer(L.FRAMEBUFFER,z)&&k&&Z.drawBuffers(T,z),Z.viewport(I),Z.scissor(U),Z.setScissorTest(O),se){let _e=ne.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,B)}else if(me){let _e=N;for(let Le=0;Le<T.textures.length;Le++){let Ue=ne.get(T.textures[Le]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Le,Ue.__webglTexture,B,_e)}}else if(T!==null&&B!==0){let _e=ne.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,B)}M=-1},this.readRenderTargetPixels=function(T,N,B,k,z,se,me,Se=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(_e=_e[me]),_e){Z.bindFramebuffer(L.FRAMEBUFFER,_e);try{let Le=T.textures[Se],Ue=Le.format,Ie=Le.type;if(!$.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-k&&B>=0&&B<=T.height-z&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),L.readPixels(N,B,k,z,Ce.convert(Ue),Ce.convert(Ie),se))}finally{let Le=R!==null?ne.get(R).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(T,N,B,k,z,se,me,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(_e=_e[me]),_e)if(N>=0&&N<=T.width-k&&B>=0&&B<=T.height-z){Z.bindFramebuffer(L.FRAMEBUFFER,_e);let Le=T.textures[Se],Ue=Le.format,Ie=Le.type;if(!$.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,qe),L.bufferData(L.PIXEL_PACK_BUFFER,se.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),L.readPixels(N,B,k,z,Ce.convert(Ue),Ce.convert(Ie),0);let nt=R!==null?ne.get(R).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,nt);let pt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Tc(L,pt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,qe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,se),L.deleteBuffer(qe),L.deleteSync(pt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,B=0){let k=Math.pow(2,-B),z=Math.floor(T.image.width*k),se=Math.floor(T.image.height*k),me=N!==null?N.x:0,Se=N!==null?N.y:0;he.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,B,0,0,me,Se,z,se),Z.unbindTexture()};let k3=L.createFramebuffer(),V3=L.createFramebuffer();this.copyTextureToTexture=function(T,N,B=null,k=null,z=0,se=null){se===null&&(z!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=z,z=0):se=0);let me,Se,_e,Le,Ue,Ie,qe,nt,pt,ot=T.isCompressedTexture?T.mipmaps[se]:T.image;if(B!==null)me=B.max.x-B.min.x,Se=B.max.y-B.min.y,_e=B.isBox3?B.max.z-B.min.z:1,Le=B.min.x,Ue=B.min.y,Ie=B.isBox3?B.min.z:0;else{let Qt=Math.pow(2,-z);me=Math.floor(ot.width*Qt),Se=Math.floor(ot.height*Qt),T.isDataArrayTexture?_e=ot.depth:T.isData3DTexture?_e=Math.floor(ot.depth*Qt):_e=1,Le=0,Ue=0,Ie=0}k!==null?(qe=k.x,nt=k.y,pt=k.z):(qe=0,nt=0,pt=0);let it=Ce.convert(N.format),Pe=Ce.convert(N.type),ut;N.isData3DTexture?(he.setTexture3D(N,0),ut=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(he.setTexture2DArray(N,0),ut=L.TEXTURE_2D_ARRAY):(he.setTexture2D(N,0),ut=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let Je=L.getParameter(L.UNPACK_ROW_LENGTH),Ht=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Pi=L.getParameter(L.UNPACK_SKIP_PIXELS),Gt=L.getParameter(L.UNPACK_SKIP_ROWS),br=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ot.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ot.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ue),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ie);let dt=T.isDataArrayTexture||T.isData3DTexture,jt=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let Qt=ne.get(T),It=ne.get(N),Ft=ne.get(Qt.__renderTarget),Xa=ne.get(It.__renderTarget);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Ft.__webglFramebuffer),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,Xa.__webglFramebuffer);for(let ii=0;ii<_e;ii++)dt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ne.get(T).__webglTexture,z,Ie+ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ne.get(N).__webglTexture,se,pt+ii)),L.blitFramebuffer(Le,Ue,me,Se,qe,nt,me,Se,L.DEPTH_BUFFER_BIT,L.NEAREST);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||ne.has(T)){let Qt=ne.get(T),It=ne.get(N);Z.bindFramebuffer(L.READ_FRAMEBUFFER,k3),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,V3);for(let Ft=0;Ft<_e;Ft++)dt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qt.__webglTexture,z,Ie+Ft):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qt.__webglTexture,z),jt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.__webglTexture,se,pt+Ft):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,It.__webglTexture,se),z!==0?L.blitFramebuffer(Le,Ue,me,Se,qe,nt,me,Se,L.COLOR_BUFFER_BIT,L.NEAREST):jt?L.copyTexSubImage3D(ut,se,qe,nt,pt+Ft,Le,Ue,me,Se):L.copyTexSubImage2D(ut,se,qe,nt,Le,Ue,me,Se);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else jt?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(ut,se,qe,nt,pt,me,Se,_e,it,Pe,ot.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(ut,se,qe,nt,pt,me,Se,_e,it,ot.data):L.texSubImage3D(ut,se,qe,nt,pt,me,Se,_e,it,Pe,ot):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,se,qe,nt,me,Se,it,Pe,ot.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,se,qe,nt,ot.width,ot.height,it,ot.data):L.texSubImage2D(L.TEXTURE_2D,se,qe,nt,me,Se,it,Pe,ot);L.pixelStorei(L.UNPACK_ROW_LENGTH,Je),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,br),se===0&&N.generateMipmaps&&L.generateMipmap(ut),Z.unbindTexture()},this.initRenderTarget=function(T){ne.get(T).__webglFramebuffer===void 0&&he.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?he.setTextureCube(T,0):T.isData3DTexture?he.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?he.setTexture2DArray(T,0):he.setTexture2D(T,0),Z.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,Z.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Ca=class{constructor(e,t=!0){let n=[];for(let r=t?0:1;r<e.length;r++){let s=e[t?r:r-1],a=e[t?(r+1)%e.length:r];n.push({a:s,b:a,xa:Math.min(s.x,a.x),xb:Math.max(s.x,a.x),za:Math.min(s.z,a.z),zb:Math.max(s.z,a.z)})}this.root=N1(n)}distance(e,t){let n=1/0,r=s=>{let a=Math.max(s.xa-e,0,e-s.xb),o=Math.max(s.za-t,0,t-s.zb);if(a*a+o*o>n*n+1e-9)return;if(s.edges){for(let{a:f,b:p}of s.edges){let g=p.x-f.x,x=p.z-f.z,m=Math.max(0,Math.min(1,((e-f.x)*g+(t-f.z)*x)/(g*g+x*x)));n=Math.min(n,Math.hypot(e-f.x-m*g,t-f.z-m*x))}return}let l=s.left,c=s.right,h=(e-l.cx)**2+(t-l.cz)**2,u=(e-c.cx)**2+(t-c.cz)**2;h<u?(r(l),r(c)):(r(c),r(l))};return r(this.root),n}contains(e,t){let n=!1,r=s=>{if(!(t<s.za||t>=s.zb||e>=s.xb)){if(s.edges){for(let{a,b:o}of s.edges)a.z>t!=o.z>t&&e<(o.x-a.x)*(t-a.z)/(o.z-a.z)+a.x&&(n=!n);return}r(s.left),r(s.right)}};return r(this.root),n}};function N1(i){let e={xa:1/0,xb:-1/0,za:1/0,zb:-1/0};for(let t of i)e.xa=Math.min(e.xa,t.xa),e.xb=Math.max(e.xb,t.xb),e.za=Math.min(e.za,t.za),e.zb=Math.max(e.zb,t.zb);if(e.cx=(e.xa+e.xb)/2,e.cz=(e.za+e.zb)/2,i.length<=8)e.edges=i;else{let t=e.xb-e.xa>=e.zb-e.za?"x":"z";i.sort((r,s)=>r[t+"a"]+r[t+"b"]-s[t+"a"]-s[t+"b"]);let n=i.length>>1;e.left=N1(i.slice(0,n)),e.right=N1(i.slice(n))}return e}var l3=[{x:50.348970854832494,z:-22.664532753527787},{x:50.31589237874412,z:-22.71326862993473},{x:49.476494239883216,z:-23.928257706326235},{x:49.44059277245642,z:-23.979569562476613},{x:48.59085595173556,z:-25.171631508812933},{x:48.551776447912594,z:-25.225726801379633},{x:47.692315628696825,z:-26.392299641023467},{x:47.649649804321996,z:-26.44939787070325},{x:46.78108192277592,z:-27.587919440274643},{x:46.73435899463243,z:-27.64825115289327},{x:45.85730362702553,z:-28.75615926617145},{x:45.80597942888268,z:-28.81996399936622},{x:44.91527375866418,z:-29.90172313618289},{x:44.895774484182425,z:-29.925147605182428},{x:44.85912692049574,z:-29.96871178044197},{x:44.83901427208886,z:-29.992370701902807},{x:43.966393562218165,z:-31.008151922601336},{x:43.944438026013856,z:-31.033422810109297},{x:43.90392917263727,z:-31.079526521313657},{x:43.88169301356041,z:-31.104550840582707},{x:43.004507237586246,z:-32.08070204217826},{x:42.980166381918536,z:-32.107462760181384},{x:42.93524756760099,z:-32.156252964173376},{x:42.910585796976235,z:-32.18271823107828},{x:42.02975935530677,z:-33.11660562642457},{x:42.00268910213651,z:-33.14493365989632},{x:41.95272360757474,z:-33.196541728774484},{x:41.925285678642915,z:-33.2245137888177},{x:41.041794581729214,z:-34.11351517474665},{x:41.01159602384745,z:-34.14347423914309},{x:40.95584583326977,z:-34.198003484255786},{x:40.925225515038285,z:-34.227531344813194},{x:40.040104781018776,z:-35.0690442341656},{x:40.00631664802395,z:-35.10067506869442},{x:39.943928693520796,z:-35.15818310765837},{x:39.90965659540747,z:-35.189288909610646},{x:39.02400764081832,z:-35.98074192540403},{x:38.98609904010322,z:-36.01404944729114},{x:38.9160920811638,z:-36.0745237324754},{x:38.87762859438342,z:-36.107188900579196},{x:37.99262576785736,z:-36.846057444976296},{x:37.949990260998305,z:-36.88099317474557},{x:37.87124442938656,z:-36.94431768582953},{x:37.827974239024144,z:-36.97846416859819},{x:36.94486904617197,z:-37.66229152172681},{x:36.89682182929654,z:-37.698730078025946},{x:36.8080742062686,z:-37.764641016803246},{x:36.75930427825069,z:-37.80010645851482},{x:35.879424965452955,z:-38.4265314628597},{x:35.82520593677986,z:-38.46424001028097},{x:35.72505743438566,z:-38.53226856800167},{x:35.64250178296661,z:-38.58702845711958},{x:35.643219728126816,z:-38.58811082655711},{x:35.354987613150776,z:-38.78874082494084},{x:35.04195435908704,z:-39.03925891921984},{x:34.7463509040428,z:-39.310123702971474},{x:34.46949719244361,z:-39.60012569621405},{x:34.212629446353496,z:-39.90796996647013},{x:33.97689464542973,z:-40.23228191096854},{x:33.763345405367694,z:-40.57161339459457},{x:33.57293527770476,z:-40.924449216180605},{x:33.40651449197067,z:-41.289213874263815},{x:33.26482615919706,z:-41.664278602099884},{x:33.14850295373809,z:-42.047968640519784},{x:33.058064288218986,z:-42.43857071615436},{x:32.99391399422688,z:-42.83434069163461},{x:32.95633851910027,z:-43.233511353607554},{x:32.94550564686904,z:-43.63430030379223},{x:32.961463749056136,z:-44.03491791784021},{x:33.004141568686514,z:-44.433575336462404},{x:33.07334853846755,z:-44.82849245313961},{x:33.16877563172038,z:-45.217905862749795},{x:33.28999674226242,z:-45.60007673561933},{x:33.43647058707959,z:-45.97329858183869},{x:33.60754312329229,z:-46.33590487117282},{x:33.80245046862279,z:-46.686276474541486},{x:34.26510076321214,z:-47.45621561609552},{x:34.28946818251782,z:-47.49641022772386},{x:34.88544670661598,z:-48.47085972842379},{x:34.91174201399386,z:-48.51345344481376},{x:35.5127116279875,z:-49.477893638223286},{x:35.54101891333746,z:-49.52287626338273},{x:36.14717919698047,z:-50.47671724547901},{x:36.17758830375037,z:-50.524076222846645},{x:36.789129062382656,z:-51.46673267740273},{x:36.82173551819805,z:-51.51645243170441},{x:37.43883693549553,z:-52.44734479885436},{x:37.47374184093485,z:-52.499406026542786},{x:38.09657471158859,z:-53.41796176036083},{x:38.13388457702889,z:-53.4723406674553},{x:38.76261063741132,z:-54.37799558381312},{x:38.80243715689857,z:-54.4346630709312},{x:39.43720953337922,z:-55.32686278493161},{x:39.479669283525595,z:-55.38578358055814},{x:40.12063307971745,z:-56.263985030503825},{x:40.165847130739586,z:-56.325116775101975},{x:40.81314017634052,z:-57.18878982694747},{x:40.86123360159716,z:-57.2520821124319},{x:41.514987386656145,z:-58.10071123512485},{x:41.56608865648163,z:-58.16610460649589},{x:42.226429475606096,z:-58.99919060432991},{x:42.28066972097364,z:-59.06661553295098},{x:42.947720052161856,z:-59.883677316178165},{x:43.005232183839524,z:-59.95305315725357},{x:43.67911232594382,z:-60.75362952656903},{x:43.74002999545796,z:-60.824863476844534},{x:44.42085998666006,z:-61.6085148911601},{x:44.485316376681745,z:-61.681500966673596},{x:45.17321821346688,z:-62.447811256825915},{x:45.241344647330706,z:-62.52242931460944},{x:45.93644481911687,z:-63.271007298557976},{x:46.00836918220657,z:-63.34712213041432},{x:46.710801530710135,z:-64.07760307822706},{x:46.78664650053698,z:-64.15506360891439},{x:47.496555404991796,z:-64.86711049881494},{x:47.576436492048856,z:-64.94574912494264},{x:47.597722210293526,z:-64.96631578947368},{x:36.12438324653378,z:-64.96631578947368},{x:35.66014122083058,z:-64.39782840513155},{x:35.62167005236183,z:-64.35015151281704},{x:34.87082500699893,z:-63.40312798095492},{x:34.83458085870276,z:-63.35688354018833},{x:34.09559324033437,z:-62.39784097279412},{x:34.061483143438586,z:-62.35307862372957},{x:33.33400448134675,z:-61.38262780949759},{x:33.30193734054247,z:-61.33939004814113},{x:32.585619029894794,z:-60.35814160005848},{x:32.555506146436514,z:-60.316464503059095},{x:31.849999470636426,z:-59.325028863819036},{x:31.821754973152178,z:-59.28494279369369},{x:31.126711123817138,z:-58.283930242596234},{x:31.100252317054853,z:-58.24546052661909},{x:30.41532241164628,z:-57.23548118751877},{x:30.390570053196587,z:-57.1986487653974},{x:29.715405150385102,z:-56.180312615334884},{x:29.692283665045057,z:-56.14513465243554},{x:29.026534777908367,z:-55.119051530617405},{x:29.004972418798012,z:-55.085541994829825},{x:28.348290525996926,z:-54.052321611711925},{x:28.328219490932344,z:-54.020491813177806},{x:27.680255546011434,z:-52.9807437594406},{x:27.661612056953487,z:-52.950602853242145},{x:27.029040220912698,z:-51.91641879425705},{x:26.37936377929279,z:-50.835821775960575},{x:25.7390401547445,z:-49.75280907658348},{x:25.107311474849915,z:-48.66740318270539},{x:24.483780081968323,z:-47.580218262043935},{x:23.868052364359535,z:-46.49186811440555},{x:23.2597387417453,z:-45.402966490730385},{x:22.658453648928695,z:-44.314127386421326},{x:22.062832436653533,z:-43.22416630933021},{x:22.016845155160887,z:-43.139354351904736},{x:21.818021346452312,z:-42.799748100424},{x:21.597363139385237,z:-42.47390570200395},{x:21.355819752320137,z:-42.1632288520146},{x:21.09443024662209,z:-41.869054007296164},{x:20.814319056869536,z:-41.592646637044226},{x:20.516691153808058,z:-41.33519577906661},{x:20.20282686085697,z:-41.09780892482969},{x:19.874076346466957,z:-40.88150725529733},{x:19.669566389758412,z:-40.756361739172405},{x:19.48063973616804,z:-40.634030798089405},{x:19.373694353217793,z:-40.561466306581394},{x:18.90076960911153,z:-40.22547516361829},{x:18.814353272992758,z:-40.16172244870729},{x:18.65807380416734,z:-40.04205066857062},{x:18.573994752202093,z:-39.97524569250367},{x:18.071616408084502,z:-39.56119792567561},{x:18.00328748780048,z:-39.50314662992853},{x:17.87964045017233,z:-39.39487504250674},{x:17.813076898735556,z:-39.334807681109915},{x:17.286667485882543,z:-38.845302988754774},{x:17.232124982984647,z:-38.79329148829718},{x:17.13334635762397,z:-38.696698554825616},{x:17.080127654275064,z:-38.643333300061066},{x:16.53399288761459,z:-38.08175955247382},{x:16.489980995209727,z:-38.0355294536103},{x:16.41020472323947,z:-37.94992704013694},{x:16.367186387962427,z:-37.9027710061227},{x:15.804705443068196,z:-37.272857313156585},{x:15.768796324738128,z:-37.23190082580792},{x:15.703650861592838,z:-37.15622347640335},{x:15.66849126998109,z:-37.1146217726773},{x:15.092332534262917,z:-36.42020603715802},{x:15.062720649563559,z:-36.38394419512932},{x:15.008954739759231,z:-36.31704525428162},{x:14.979912336477701,z:-36.28032572658409},{x:14.392217207560558,z:-35.52524280247799},{x:14.367554486401271,z:-35.49311040064595},{x:14.322739576816122,z:-35.43389886820554},{x:14.298512951181925,z:-35.401436402605064},{x:13.701037176590923,z:-34.58946975610714},{x:13.680309552605884,z:-34.560951489268014},{x:13.642617635468396,z:-34.50844680913129},{x:13.622226578524957,z:-34.47968692845888},{x:13.016444258708427,z:-33.614552128810786},{x:12.998881854192534,z:-33.58919429549552},{x:12.966924095908059,z:-33.54254083335757},{x:12.949623344791032,z:-33.51700376669733},{x:12.341224875194417,z:-32.608948279475385},{x:12.298599650277717,z:-32.54433198722033},{x:11.66447066360158,z:-31.560285601978848},{x:11.628217871711074,z:-31.50321408573924},{x:10.991340140240805,z:-30.47930635097025},{x:10.960025507264405,z:-30.4283108054977},{x:10.32094645449536,z:-29.367710939663116},{x:10.293783767520248,z:-29.322110317242498},{x:9.653063404101065,z:-28.22799394445435},{x:9.629426302364944,z:-28.18721121459891},{x:8.987633960970845,z:-27.062759283453172},{x:8.96701999231352,z:-27.02630621853269},{x:8.32473196373537,z:-25.874704049538725},{x:8.306735758608468,z:-25.842168211459736},{x:7.670959342948092,z:-24.678367194738883},{x:7.012667678293369,z:-23.451315166318413},{x:6.35805093761189,z:-22.210634126207896},{x:5.707142310005212,z:-20.958653487774452},{x:5.060349388652577,z:-19.698362101557837},{x:4.418116304938188,z:-18.432787306272434},{x:3.780918100219759,z:-17.164991073909658},{x:3.1492564533661462,z:-15.898067042313977},{x:2.5236565085197737,z:-14.635138355102612},{x:1.9046646226743922,z:-13.379356253365541},{x:1.2928469124013573,z:-12.13389938886945},{x:.7203377452477983,z:-10.966315789473683},{x:10.19198135177864,z:-10.966315789473683},{x:10.751998517039564,z:-12.096917051250117},{x:10.758864218169382,z:-12.110733313244884},{x:11.370403663509627,z:-13.337410841864036},{x:11.37900169679677,z:-13.354588582879924},{x:11.991718859918326,z:-14.573836806726888},{x:12.002138298818252,z:-14.594471320066022},{x:12.615252202258464,z:-15.802882640081538},{x:12.627614404185483,z:-15.827111545154118},{x:13.2402857836627,z:-17.021203778889383},{x:13.254748207641704,z:-17.04920958397976},{x:13.866071716739931,z:-18.22542048251609},{x:13.882833266916998,z:-18.25743441111867},{x:14.491826803826497,z:-19.412113897911066},{x:14.511135031256986,z:-19.44842110499892},{x:15.11672550194911,z:-20.577820967124985},{x:15.138886139943835,z:-20.618767328794625},{x:15.739890689326746,z:-21.719027988455665},{x:15.765280188311422,z:-21.76502870848921},{x:16.36038154796552,z:-22.83216259423869},{x:16.389463536865172,z:-22.883712933146438},{x:16.977177608460536,z:-23.913583860628417},{x:17.010524573443888,z:-23.9712723516785},{x:17.58915762359979,z:-24.959570225987513},{x:17.62747960872699,z:-25.024094786124728},{x:18.195071395695653,z:-25.96630488332537},{x:18.239254262495034,z:-26.038492227760802},{x:18.793501904128565,z:-26.92985836709508},{x:18.84465873893565,z:-27.01068703983121},{x:19.382813956448548,z:-27.846168252458618},{x:19.442354730554417,z:-27.936795282488003},{x:19.961083966727276,z:-28.711016377425214},{x:20.03081073871544,z:-28.812806849960683},{x:20.526003146603333,z:-29.520005080366452},{x:20.608241218318014,z:-29.634562364218315},{x:21.07474314245804,z:-30.26853619050123},{x:21.17252295020213,z:-30.39772739744221},{x:21.603768790277964,z:-30.951801021521813},{x:21.72107915189855,z:-31.0977659828037},{x:21.722245398562777,z:-31.099171602444486},{x:21.978252679283134,z:-31.388264078053943},{x:22.25232578287195,z:-31.660290034765858},{x:22.543329481882413,z:-31.91412272454017},{x:22.850058421312852,z:-32.14871075695384},{x:23.171242111260348,z:-32.36308245412384},{x:23.505550189367124,z:-32.55634987545602},{x:23.85159793126226,z:-32.72771249554895},{x:24.207951986174155,z:-32.87646052001881},{x:24.573136313956525,z:-33.00197782551082},{x:24.945638298936352,z:-33.10374451171965},{x:25.323915015259914,z:-33.18133905484801},{x:25.70639961778541,z:-33.2344400535839},{x:26.091507832050738,z:-33.262827560364315},{x:26.47764451643456,z:-33.26638399241145},{x:26.863210269329823,z:-33.24509461876769},{x:27.246608053962397,z:-33.19904762131212},{x:27.626249813414397,z:-33.12843372950588},{x:28.00056304845246,z:-33.03354543037907},{x:28.367997330915067,z:-32.91477575703177},{x:28.727030725680226,z:-32.77261666066702},{x:29.076176094613185,z:-32.60765697289905},{x:29.34014328887846,z:-32.472384747930874},{x:29.618416074390687,z:-32.32036660398909},{x:30.10507675239242,z:-32.037560008660996},{x:30.351764901039648,z:-31.886129929055404},{x:30.88808143894395,z:-31.538826226227854},{x:31.106598094673263,z:-31.390392923963347},{x:31.686214922523682,z:-30.977738064798558},{x:31.879854102603144,z:-30.833926436862512},{x:32.49673378248111,z:-30.356249256268242},{x:32.66854880239548,z:-30.218081915721207},{x:33.3171207623049,z:-29.676604074530452},{x:33.46986763861931,z:-29.544656361057655},{x:34.1450866256052,z:-28.94125238163463},{x:34.28120911290349,z:-28.815777241990105},{x:34.97855779964068,z:-28.15278530687022},{x:35.10019708045693,z:-28.03380996184931},{x:35.815657010425596,z:-27.313887744703415},{x:35.92467453698607,z:-27.2012863571057},{x:36.654681339084824,z:-26.427303971080875},{x:36.75268748234679,z:-26.32085103382355},{x:37.49408026617575,z:-25.49581319507704},{x:37.58246434459871,z:-25.39522199865895},{x:38.33243507649328,z:-24.522212480417142},{x:38.412394273451284,z:-24.427162329207338},{x:39.16844026210909,z:-23.509305049787756},{x:39.24100616934121,z:-23.41946015361816},{x:40.000887128531964,z:-22.45989247244805},{x:40.06694939925499,z:-22.374914768232106},{x:40.828649567471395,z:-21.37676962389664},{x:40.88897659422288,z:-21.296327224178278},{x:41.65067183611134,z:-20.262721604744655},{x:41.70592860142946,z:-20.18649412913978},{x:42.465958129297285,z:-19.12052203021377},{x:42.51672148944361,z:-19.0482037378013},{x:43.27356371761437,z:-17.95293226766863},{x:43.32033542060657,z:-17.88423365471669},{x:44.072587432524756,z:-16.76270132119022},{x:44.11580517305978,z:-16.69734966079681},{x:44.86216529846823,z:-15.552566150645486},{x:44.90221209299572,z:-15.490305313146978},{x:45.641465134616375,z:-14.32525227684608},{x:45.67867727123132,z:-14.265842069458017},{x:46.409681972307325,z:-13.083474570700693},{x:46.44435575878499,z:-13.026689761919535},{x:47.16603415607476,z:-11.829938157867083},{x:47.19843165881073,z:-11.77556729920114},{x:47.674867888063204,z:-10.966315789473683},{x:51.06315789473685,z:-10.966315789473683},{x:51.06315789473685,z:-21.599558752195865}],s8=[[[44.74099247211435,-61.96631578947368],[44.61315623605718,-61.82390789473684],[44.48532,-61.6815],[44.42086,-61.60851],[44.21043,-61.366305],[44,-61.1241],[43.870014999999995,-60.97448],[43.74003,-60.82486],[43.67911,-60.75363],[43.46765666666667,-60.50242],[43.25620333333333,-60.25121],[43.04475,-60],[43.01639643237487,-59.96631578947368],[43.01658963570951,-59.96631578947368],[43.00523,-59.95305],[42.818949999999994,-59.721507499999994],[42.63267,-59.489965],[42.446389999999994,-59.258422499999995],[42.26011,-59.02688],[42.07383,-58.7953375],[41.88755,-58.563795],[41.701269999999994,-58.332252499999996],[41.51499,-58.10071],[41.32996090909091,-57.85389818181818],[41.14493181818182,-57.60708636363636],[40.95990272727273,-57.360274545454544],[40.77487363636364,-57.113462727272726],[40.58984454545455,-56.86665090909091],[40.40481545454545,-56.61983909090909],[40.21978636363636,-56.37302727272727],[40.03475727272727,-56.12621545454545],[39.84972818181818,-55.879403636363634],[39.66469909090909,-55.632591818181815],[39.47967,-55.38578],[39.297312727272725,-55.12338272727273],[39.11495545454545,-54.86098545454545],[38.93259818181818,-54.59858818181818],[38.750240909090905,-54.33619090909091],[38.56788363636363,-54.07379363636363],[38.385526363636366,-53.81139636363636],[38.20316909090909,-53.548999090909085],[38.02081181818182,-53.286601818181815],[37.838454545454546,-53.024204545454545],[37.65609727272727,-52.76180727272727],[37.47374,-52.49941],[37.29803818181818,-52.22881636363636],[37.122336363636364,-51.95822272727273],[36.94663454545454,-51.68762909090909],[36.77093272727273,-51.417035454545456],[36.59523090909091,-51.14644181818182],[36.419529090909094,-50.87584818181818],[36.24382727272727,-50.60525454545454],[36.06812545454546,-50.33466090909091],[35.89242363636364,-50.06406727272727],[35.716721818181824,-49.793473636363636],[35.54102,-49.52288],[35.382968181818185,-49.265007272727274],[35.22491636363637,-49.00713454545455],[35.06686454545455,-48.749261818181814],[34.90881272727273,-48.49138909090909],[34.750760909090914,-48.23351636363636],[34.59270909090909,-47.975643636363635],[34.43465727272727,-47.71777090909091],[34.276605454545454,-47.45989818181818],[34.118553636363636,-47.20202545454545],[33.96050181818182,-46.94415272727272],[33.80245,-46.68628],[33.680456666666664,-46.44862],[33.558463333333336,-46.21096],[33.43647,-45.9733],[33.34724,-45.72150333333334],[33.25801,-45.46970666666667],[33.16878,-45.21791],[33.1139,-44.95646666666667],[33.05902,-44.69502333333333],[33.00414,-44.43358],[32.98459666666667,-44.16715333333333],[32.96505333333333,-43.90072666666667],[32.94551,-43.6343],[32.961643333333335,-43.367646666666666],[32.977776666666664,-43.100993333333335],[32.99391,-42.83434],[33.025985,-42.636455],[33.05806,-42.43857],[33.126983333333335,-42.18047333333333],[33.195906666666666,-41.922376666666665],[33.26483,-41.66428],[33.33567,-41.476744999999994],[33.40651,-41.28921],[33.52545666666666,-41.05001],[33.64440333333334,-40.81081],[33.76335,-40.57161],[33.91311,-40.35039666666667],[34.06287,-40.12918333333333],[34.21263,-39.90797],[34.39053666666666,-39.708686666666665],[34.568443333333335,-39.50940333333333],[34.74635,-39.31012],[34.894149999999996,-39.17469],[35.04195,-39.03926],[35.19847,-38.914],[35.35499,-38.78874],[35.593136666666666,-38.62105333333333],[35.83128333333333,-38.45336666666667],[36.06943,-38.28568],[36.30757666666667,-38.11799333333333],[36.545723333333335,-37.95030666666667],[36.78387,-37.78262],[36.99705,-37.618414],[37.21023,-37.454208],[37.42341,-37.290002],[37.63659,-37.125796],[37.84977,-36.96159],[38.059216,-36.787476],[38.268662,-36.613362],[38.478108,-36.439248],[38.687554,-36.265134],[38.897,-36.09102],[39.122265999999996,-35.889814],[39.347532,-35.688608],[39.572798,-35.487401999999996],[39.798064000000004,-35.286196],[40.02333,-35.08499],[40.224024,-34.893712],[40.424718,-34.702434],[40.625412000000004,-34.511156],[40.826106,-34.319877999999996],[41.0268,-34.1286],[41.224704,-33.929052],[41.422608000000004,-33.729504],[41.620512,-33.529956],[41.818416,-33.330408],[42.01632,-33.13086],[42.21154,-32.923519999999996],[42.40676,-32.71618],[42.601980000000005,-32.50884],[42.797200000000004,-32.301500000000004],[42.99242,-32.09416],[43.19872111111111,-31.85931888888889],[43.40502222222222,-31.62447777777778],[43.61132333333334,-31.389636666666668],[43.81762444444445,-31.154795555555555],[44.02392555555556,-30.919954444444446],[44.23022666666667,-30.685113333333334],[44.43652777777778,-30.45027222222222],[44.64282888888889,-30.215431111111112],[44.84913,-29.98059],[45.051467982456145,-29.73009729192084],[45.25380596491228,-29.47960458384168],[45.456143947368425,-29.22911187576252],[45.65848192982457,-28.97861916768336],[45.860819912280704,-28.7281264596042],[46.06315789473685,-28.47763375152504],[46.06315789473685,-28.496215000917363],[46.25963394736843,-28.24810750045868],[46.45611,-28],[46.588855,-27.832369999999997],[46.7216,-27.66474],[46.7684,-27.60455],[46.942316,-27.376646],[47.116232,-27.148742],[47.290148,-26.920838],[47.464064,-26.692933999999997],[47.63798,-26.46503],[47.68071,-26.40805],[47.831064999999995,-26.204025],[47.98142,-26],[48,-25.97478],[48.06315789473685,-25.889076136408065]],[[2.1939767954388096,-13.966315789473683],[2.21058,-14],[2.3128633333333335,-14.207513333333333],[2.4151466666666668,-14.415026666666668],[2.51743,-14.62254],[2.52111,-14.62999],[2.6450940000000003,-14.8803],[2.7690780000000004,-15.130609999999999],[2.893062,-15.38092],[3.017046,-15.631229999999999],[3.14103,-15.88154],[3.1459,-15.89133],[3.18327903943857,-15.966315789473683],[3.1838710272898685,-15.966315789473683],[3.3312868492139938,-16.25802897832817],[3.4787026711381195,-16.54974216718266],[3.6261184930622448,-16.84145535603715],[3.77353431498637,-17.13316854489164],[3.9209501369104953,-17.42488173374613],[4.068365958834621,-17.716594922600617],[4.215781780758746,-18.008308111455108],[4.363197602682872,-18.300021300309595],[4.510613424606997,-18.591734489164086],[4.658029246531123,-18.883447678018573],[4.805445068455247,-19.175160866873064],[4.952860890379373,-19.46687405572755],[5.100276712303499,-19.758587244582042],[5.247692534227624,-20.05030043343653],[5.395108356151749,-20.34201362229102],[5.542524178075874,-20.633726811145507],[5.68994,-20.92544],[5.841496153846154,-21.212606923076923],[5.993052307692308,-21.499773846153843],[6.1446084615384615,-21.786940769230768],[6.296164615384615,-22.07410769230769],[6.447720769230769,-22.361274615384612],[6.599276923076923,-22.648441538461537],[6.750833076923077,-22.93560846153846],[6.902389230769231,-23.222775384615385],[7.053945384615385,-23.509942307692306],[7.205501538461538,-23.79710923076923],[7.357057692307692,-24.084276153846155],[7.508613846153846,-24.371443076923075],[7.66017,-24.65861],[7.812966153846154,-24.93231923076923],[7.965762307692307,-25.206028461538462],[8.118558461538463,-25.479737692307694],[8.271354615384615,-25.753446923076922],[8.424150769230769,-26.027156153846153],[8.576946923076923,-26.300865384615385],[8.729743076923077,-26.574574615384616],[8.88253923076923,-26.848283846153848],[9.035335384615385,-27.12199307692308],[9.188131538461539,-27.395702307692307],[9.340927692307693,-27.66941153846154],[9.493723846153847,-27.94312076923077],[9.64652,-28.21683],[9.810834166666668,-28.489393333333336],[9.975148333333333,-28.76195666666667],[10.1394625,-29.03452],[10.303776666666668,-29.307083333333335],[10.468090833333333,-29.57964666666667],[10.632405,-29.85221],[10.796719166666668,-30.124773333333334],[10.961033333333333,-30.397336666666668],[11.1253475,-30.669900000000002],[11.289661666666667,-30.942463333333336],[11.453975833333333,-31.215026666666667],[11.61829,-31.48759],[11.785779999999999,-31.74286875],[11.95327,-31.9981475],[12.12076,-32.253426250000004],[12.28825,-32.508705],[12.455739999999999,-32.76398375],[12.62323,-33.0192625],[12.79072,-33.27454125],[12.95821,-33.52982],[13.12724875,-33.76581125],[13.2962875,-34.0018025],[13.46532625,-34.23779375],[13.634364999999999,-34.473785],[13.80340375,-34.70977625],[13.9724425,-34.9457675],[14.14148125,-35.18175875],[14.31052,-35.41775],[14.507,-35.663154285714285],[14.70348,-35.90855857142857],[14.89996,-36.15396285714286],[15.09644,-36.39936714285714],[15.292919999999999,-36.644771428571424],[15.4894,-36.89017571428571],[15.68588,-37.13558],[15.892344999999999,-37.366405],[16.09881,-37.597229999999996],[16.305274999999998,-37.828055],[16.51174,-38.05888],[16.70996,-38.262703333333334],[16.90818,-38.46652666666667],[17.1064,-38.67035],[17.2912775,-38.844097500000004],[17.476155,-39.017845],[17.6610325,-39.1915925],[17.84591,-39.36534],[18.09868,-39.5725975],[18.35145,-39.779855],[18.604219999999998,-39.9871125],[18.85699,-40.19437],[19.09409,-40.357345714285714],[19.33119,-40.52032142857143],[19.56829,-40.68329714285714],[19.80539,-40.84627285714286],[20.04249,-41.00924857142857],[20.27959,-41.172224285714286],[20.51669,-41.3352],[20.70927,-41.51315],[20.90185,-41.6911],[21.09443,-41.86905],[21.262073333333333,-42.07067],[21.429716666666664,-42.27229],[21.59736,-42.47391],[21.73719,-42.69572333333333],[21.87702,-42.91753666666666],[22.01685,-43.13935],[22.17048666666667,-43.417613333333335],[22.324123333333336,-43.69587666666667],[22.47776,-43.97414],[22.631396666666667,-44.25240333333333],[22.785033333333335,-44.53066666666667],[22.938670000000002,-44.808930000000004],[23.092306666666666,-45.08719333333333],[23.245943333333333,-45.36545666666667],[23.39958,-45.64372],[23.553216666666664,-45.92198333333333],[23.70685333333333,-46.200246666666665],[23.86049,-46.47851],[24.014992499999998,-46.747895],[24.169494999999998,-47.01728],[24.323997499999997,-47.286665],[24.4785,-47.55605],[24.6330025,-47.825435],[24.787505,-48.09482],[24.9420075,-48.364205],[25.09651,-48.63359],[25.2510125,-48.902975],[25.405515,-49.17236],[25.5600175,-49.441745],[25.71452,-49.71113],[25.8773575,-49.984375],[26.040195,-50.257619999999996],[26.2030325,-50.530865],[26.36587,-50.804109999999994],[26.5287075,-51.077355],[26.691544999999998,-51.3506],[26.8543825,-51.623844999999996],[27.01722,-51.89709],[27.1829075,-52.16539875],[27.348595,-52.4337075],[27.5142825,-52.70201625],[27.679969999999997,-52.970325],[27.845657499999998,-53.23863375],[28.011345,-53.5069425],[28.1770325,-53.77525125],[28.34272,-54.04356],[28.512805,-54.305638333333334],[28.68289,-54.56771666666667],[28.852975,-54.829795],[29.02306,-55.09187333333333],[29.193145,-55.35395166666667],[29.36323,-55.616029999999995],[29.533314999999998,-55.87810833333333],[29.7034,-56.140186666666665],[29.873485,-56.402265],[30.04357,-56.664343333333335],[30.213655,-56.92642166666666],[30.38374,-57.1885],[30.56252,-57.44917625],[30.7413,-57.7098525],[30.92008,-57.97052875],[31.098860000000002,-58.231205],[31.27764,-58.49188125],[31.45642,-58.7525575],[31.6352,-59.01323375],[31.81398,-59.27391],[31.980218169117165,-59.50471192982456],[32.14645633823433,-59.735513859649124],[32.312694507351495,-59.96631578947368],[32.30625481708105,-59.96631578947368],[32.33022,-60],[32.43872,-60.152505000000005],[32.54722,-60.30501],[32.5773,-60.34674],[32.756255,-60.591935],[32.93521,-60.83713],[33.114165,-61.082325],[33.29312,-61.32752],[33.32515,-61.37082],[33.473918258964744,-61.56931859649123],[33.622686517929495,-61.767817192982456],[33.77145477689424,-61.96631578947368]],[[45.86386508935013,-13.966315789473683],[45.84304,-14],[45.67868,-14.26584],[45.64147,-14.32525],[45.471445,-14.593205000000001],[45.30142,-14.86116],[45.131395,-15.129114999999999],[44.96137,-15.39707],[44.90221,-15.49031],[44.86217,-15.55257]],[[44.86217,-15.55257],[44.727290888513,-15.759442894736841],[44.59241177702599,-15.966315789473683],[44.588577078826155,-15.966315789473683],[44.40740035327956,-16.240303533834584],[44.22622362773297,-16.514291278195486],[44.04504690218638,-16.788279022556388],[43.86387017663978,-17.062266766917293],[43.682693451093186,-17.336254511278195],[43.501516725546594,-17.610242255639097],[43.32034,-17.88423],[43.149464,-18.131487999999997],[42.978588,-18.378746],[42.807712,-18.626004],[42.636836,-18.873262],[42.46596,-19.12052],[42.29074,-19.362276666666666],[42.115520000000004,-19.604033333333334],[41.9403,-19.84579],[41.76508,-20.087546666666668],[41.58986,-20.329303333333332],[41.41464,-20.57106],[41.239419999999996,-20.812816666666667],[41.0642,-21.054573333333334],[40.88898,-21.29633],[40.697808888888886,-21.54221666666667],[40.506637777777776,-21.788103333333336],[40.315466666666666,-22.03399],[40.124295555555555,-22.279876666666667],[39.93312444444444,-22.525763333333334],[39.74195333333333,-22.77165],[39.55078222222222,-23.017536666666665],[39.35961111111111,-23.263423333333332],[39.16844,-23.50931],[38.970192499999996,-23.74504875],[38.771944999999995,-23.980787499999998],[38.573697499999994,-24.216526249999998],[38.37545,-24.452264999999997],[38.1772025,-24.68800375],[37.978955,-24.9237425],[37.7807075,-25.15948125],[37.58246,-25.39522],[37.3750175,-25.626627499999998],[37.167575,-25.858035],[36.9601325,-26.0894425],[36.75269,-26.32085],[36.53092375,-26.5498425],[36.3091575,-26.778835],[36.08739125,-27.0078275],[35.865625,-27.23682],[35.64385875,-27.4658125],[35.422092500000005,-27.694805],[35.20032625,-27.9237975],[34.97856,-28.15279],[34.7701925,-28.349905],[34.561825,-28.54702],[34.353457500000005,-28.744135],[34.14509,-28.94125],[33.899,-29.154055],[33.652910000000006,-29.36686],[33.40682,-29.579665],[33.16073,-29.79247],[32.914640000000006,-30.005275],[32.66855,-30.21808],[32.422965000000005,-30.407995],[32.17738,-30.59791],[31.931795,-30.787825],[31.68621,-30.97774],[31.420166666666667,-31.16477],[31.15412333333333,-31.3518],[30.88808,-31.53883],[30.634148,-31.695138],[30.380216,-31.851446],[30.126284,-32.007754],[29.872352,-32.164062],[29.61842,-32.32037],[29.3955725,-32.433432499999995],[29.172725,-32.546495],[28.9498775,-32.659557500000005],[28.72703,-32.77262],[28.484873333333333,-32.85959666666667],[28.242716666666666,-32.94657333333333],[28.00056,-33.03355],[27.749243333333332,-33.08871666666666],[27.497926666666668,-33.143883333333335],[27.24661,-33.19905],[26.990286666666666,-33.221493333333335],[26.733963333333335,-33.24393666666666],[26.47764,-33.26638],[26.284575,-33.264605],[26.09151,-33.26283],[25.835646666666666,-33.23566666666667],[25.579783333333335,-33.20850333333333],[25.32392,-33.18134],[25.07366,-33.12155333333333],[24.8234,-33.06176666666667],[24.57314,-33.00198],[24.286569999999998,-32.89582],[24,-32.78966],[23.752775,-32.673005],[23.50555,-32.55635],[23.287053333333333,-32.42047],[23.068556666666666,-32.28459],[22.85006,-32.14871],[22.650816666666667,-31.985903333333333],[22.451573333333332,-31.823096666666668],[22.25233,-31.66029],[22.075636666666668,-31.47325],[21.89894333333333,-31.28621],[21.72225,-31.09917],[21.539006666666666,-30.865356666666667],[21.355763333333332,-30.631543333333333],[21.17252,-30.39773],[20.999457142857143,-30.156771428571428],[20.826394285714283,-29.915812857142857],[20.653331428571427,-29.674854285714286],[20.48026857142857,-29.433895714285715],[20.307205714285715,-29.192937142857144],[20.134142857142855,-28.951978571428572],[19.96108,-28.71102],[19.794282857142857,-28.456568571428573],[19.627485714285715,-28.202117142857144],[19.460688571428573,-27.947665714285716],[19.293891428571428,-27.693214285714287],[19.127094285714286,-27.43876285714286],[18.960297142857144,-27.18431142857143],[18.7935,-26.92986],[18.63141090909091,-26.660897272727276],[18.469321818181818,-26.391934545454546],[18.30723272727273,-26.12297181818182],[18.14514363636364,-25.85400909090909],[17.983054545454547,-25.585046363636366],[17.820965454545455,-25.316083636363636],[17.658876363636363,-25.04712090909091],[17.49678727272727,-24.77815818181818],[17.334698181818183,-24.509195454545456],[17.17260909090909,-24.240232727272726],[17.01052,-23.97127],[16.854550833333334,-23.691895000000002],[16.698581666666666,-23.41252],[16.5426125,-23.133145000000003],[16.386643333333332,-22.85377],[16.230674166666667,-22.574395000000003],[16.074705,-22.29502],[15.918735833333333,-22.015645],[15.762766666666666,-21.73627],[15.6067975,-21.456895000000003],[15.450828333333334,-21.17752],[15.294859166666667,-20.898145000000003],[15.13889,-20.61877],[14.992843846153846,-20.342033846153846],[14.846797692307693,-20.065297692307695],[14.700751538461539,-19.78856153846154],[14.554705384615385,-19.511825384615385],[14.408659230769231,-19.235089230769233],[14.262613076923078,-18.95835307692308],[14.116566923076922,-18.681616923076923],[13.970520769230768,-18.404880769230772],[13.824474615384615,-18.128144615384617],[13.678428461538461,-17.851408461538462],[13.532382307692307,-17.574672307692307],[13.386336153846154,-17.297936153846155],[13.24029,-17.0212],[13.107022648477319,-16.75747894736842],[12.973755296954637,-16.49375789473684],[12.840487945431956,-16.230036842105264],[12.707220593909275,-15.966315789473683],[12.699036604107874,-15.966315789473683],[12.62761,-15.82711],[12.61525,-15.80288],[12.47049,-15.51757],[12.32573,-15.23226],[12.217866666666668,-15.019663333333334],[12.110003333333333,-14.807066666666666],[12.00214,-14.59447],[12,-14.59024],[11.99172,-14.57384],[11.84753,-14.28692],[11.70334,-14],[11.686412563421538,-13.966315789473683]]],a8=[2.063157894736843,-59.96631578947368,46.06315789473685,-15.966315789473683],o8=[[[-89.51789473684212,261.92679328518574],[-89.69612,262],[-90,262.12481],[-90.2653375,262.233795],[-90.530675,262.34278],[-90.7960125,262.451765],[-91.06135,262.56075]],[[-91.06135,262.56075],[-91.13774,262.59127],[-91.32781736842105,262.66507581694736],[-91.51789473684212,262.7388816338948],[-91.51789473684212,262.7379580601293],[-91.7692157894737,262.83550844810344],[-92.02053684210527,262.9330588360776],[-92.27185789473685,263.0306092240517],[-92.52317894736842,263.12815961202585],[-92.7745,263.22571],[-93.03471333333334,263.31995666666666],[-93.29492666666667,263.4142033333333],[-93.55514,263.50845],[-93.81535333333333,263.60269666666665],[-94.07556666666666,263.6969433333333],[-94.33578,263.79119],[-94.633952,263.890646],[-94.932124,263.990102],[-95.230296,264.089558],[-95.528468,264.189014],[-95.82664,264.28847],[-96.084614,264.366616],[-96.342588,264.444762],[-96.600562,264.522908],[-96.858536,264.601054],[-97.11651,264.6792],[-97.385462,264.751474],[-97.654414,264.82374799999997],[-97.923366,264.896022],[-98.192318,264.968296],[-98.46127,265.04057],[-98.71899,265.099494],[-98.97671,265.158418],[-99.23443,265.21734200000003],[-99.49215,265.276266],[-99.74987,265.33519],[-100.0596525,265.3919625],[-100.36943500000001,265.448735],[-100.67921750000001,265.5055075],[-100.989,265.56228],[-101.28823,265.6017175],[-101.58746,265.641155],[-101.88669,265.6805925],[-102.18592,265.72003],[-102.47649,265.74131],[-102.76706,265.76259000000005],[-103.05763,265.78387000000004],[-103.3482,265.80515],[-103.63194250000001,265.80695000000003],[-103.915685,265.80875000000003],[-104.1994275,265.81055],[-104.48317,265.81235],[-104.76455141339403,265.7889396337386],[-105.04593282678806,265.7655292674773],[-105.32731424018208,265.7421189012159],[-105.6086956535761,265.71870853495454],[-105.7598837503316,265.7099053474079],[-105.91132248886994,265.7086227011416],[-106.06263800645644,265.7148637626746],[-106.2134567445568,265.7286131244542],[-106.53940770993894,265.7665144152862],[-106.86535867532108,265.8044157061182],[-107.19130964070322,265.8423169969502],[-107.51726060608537,265.88021828778227],[-107.8432115714675,265.91811957861427],[-108.16916253684965,265.95602086944626],[-108.4951135022318,265.99392216027826],[-108.82106446761394,266.03182345111026],[-109.14701543299608,266.06972474194225],[-109.47296639837823,266.1076260327743],[-109.79891736376038,266.1455273236063],[-110.12486832914252,266.1834286144383],[-110.45081929452466,266.2213299052703],[-110.77677025990681,266.2592311961023],[-111.10272122528895,266.2971324869343],[-111.4286721906711,266.33503377776634],[-111.75462315605324,266.37293506859834],[-112.08057412143538,266.41083635943033],[-112.40652508681752,266.44873765026233],[-112.73247605219967,266.4866389410943],[-113.0584270175818,266.5245402319263],[-113.38437798296395,266.5624415227584],[-113.7103289483461,266.6003428135904],[-114.03627991372825,266.63824410442237],[-114.36223087911038,266.67614539525437],[-114.68818184449253,266.71404668608636],[-115.01413280987468,266.75194797691836],[-115.34008377525682,266.7898492677504],[-115.66603474063896,266.8277505585824],[-115.99198570602111,266.8656518494144],[-116.31793667140325,266.9035531402464],[-116.6438876367854,266.9414544310784],[-116.96983860216754,266.97935572191045],[-117.29578956754968,267.01725701274245],[-117.62174053293182,267.05515830357444],[-117.94769149831397,267.09305959440644],[-118.27364246369612,267.13096088523844],[-118.59959342907825,267.16886217607043],[-118.9255443944604,267.20676346690243],[-119.25149535984255,267.2446647577345],[-119.57744632522468,267.2825660485665],[-119.90339729060683,267.3204673393985],[-120.10898217350298,267.3373455492561],[-120.31523785850966,267.3402799053781],[-120.52121968513796,267.329256968279],[-120.72598424718294,267.3043272235159],[-121.04866009363052,267.25390918122196],[-121.3713359400781,267.20349113892803],[-121.69401178652568,267.1530730966341],[-122.01668763297326,267.1026550543402],[-122.33936347942085,267.0522370120462],[-122.66203932586843,267.00181896975226],[-122.98471517231602,266.95140092745834],[-123.3073910187636,266.9009828851644],[-123.63006686521118,266.8505648428705],[-123.95274271165876,266.80014680057656],[-124.27541855810634,266.74972875828263],[-124.59809440455392,266.6993107159887],[-124.9207702510015,266.6488926736948],[-125.2434460974491,266.5984746314008],[-125.56612194389668,266.54805658910686],[-125.88879779034426,266.49763854681294],[-126.21147363679184,266.447220504519],[-126.53414948323942,266.3968024622251],[-126.856825329687,266.34638441993116],[-127.17950117613458,266.2959663776372],[-127.50217702258216,266.2455483353433],[-127.82485286902974,266.1951302930494],[-128.14752871547734,266.1447122507554],[-128.4702045619249,266.09429420846146],[-128.7928804083725,266.04387616616754],[-129.11555625482006,265.9934581238736],[-129.43823210126766,265.9430400815797],[-129.76090794771525,265.89262203928575],[-130.08358379416282,265.8422039969918],[-130.40625964061041,265.7917859546979],[-130.72893548705798,265.741367912404],[-131.05161133350558,265.69094987011],[-131.37428717995314,265.64053182781606],[-131.69696302640074,265.59011378552214],[-132.0196388728483,265.5396957432282],[-132.3423147192959,265.4892777009343],[-132.6649905657435,265.43885965864035],[-132.98766641219106,265.3884416163464],[-133.31034225863866,265.3380235740525],[-133.63301810508622,265.2876055317586],[-133.95569395153382,265.2371874894646],[-134.27836979798138,265.18676944717066],[-134.60104564442898,265.13635140487673],[-134.92372149087655,265.0859333625828],[-135.24639733732414,265.0355153202889],[-135.3165021363918,265.0269103299946],[-135.387020729875,265.0229282848632],[-135.45764859704025,265.0235863805766],[-135.528080745277,265.0288817752774],[-135.59801302714857,265.0387916018407],[-135.66714345379327,265.0532730666216],[-135.7351734990042,265.0722636342509],[-135.80180938835605,265.0956812976819],[-135.86676336781258,265.12342493232194],[-135.929754946336,265.15537473271894],[-135.99051210713256,265.1913927299178],[-136.04877248230383,265.2313233872526],[-136.10428448583102,265.27499427200064],[-136.1568084,265.3222168],[-136.3197889333333,265.47873119999997],[-136.48276946666667,265.6352456],[-136.64575,265.79176],[-136.89821,265.99894666666665],[-137.15067,266.20613333333336],[-137.40313,266.41332],[-137.66860333333332,266.6035566666667],[-137.93407666666667,266.7937933333333],[-138.19955,266.98403],[-138.47689333333332,267.15649333333334],[-138.75423666666666,267.32895666666667],[-139.03158,267.50142],[-139.26786249999998,267.626065],[-139.504145,267.75071],[-139.7404275,267.875355],[-139.97671,268],[-140.24718,268.12254666666666],[-140.51765,268.24509333333333],[-140.78812,268.36764],[-141.09377999999998,268.48268333333334],[-141.39944,268.59772666666663],[-141.7051,268.71277],[-142.01763,268.80757666666665],[-142.33015999999998,268.9023833333333],[-142.64269,268.99719],[-142.96075333333332,269.07135],[-143.27881666666667,269.14551],[-143.59688,269.21967],[-143.91911,269.27287333333334],[-144.24134,269.32607666666667],[-144.56357,269.37928],[-144.88859333333332,269.41129],[-145.21361666666667,269.44329999999997],[-145.53864,269.47531],[-145.86505666666665,269.48599666666667],[-146.19147333333333,269.4966833333333],[-146.51789,269.50737],[-146.84431,269.4966833333333],[-147.17073,269.48599666666667],[-147.49715,269.47531],[-147.82217333333332,269.44329999999997],[-148.14719666666667,269.41129],[-148.47222,269.37928],[-148.79444999999998,269.32607666666667],[-149.11668,269.27287333333334],[-149.43891,269.21967],[-149.75697333333332,269.14551],[-150.07503666666668,269.07135],[-150.3931,268.99719],[-150.70563,268.9023833333333],[-151.01816,268.80757666666665],[-151.33069,268.71277],[-151.63635,268.59772666666663],[-151.94201,268.48268333333334],[-152.24767,268.36764],[-152.54515333333333,268.2328533333333],[-152.84263666666666,268.0980666666667],[-153.14012,267.96328],[-153.42815,267.80932666666666],[-153.71618,267.65537333333333],[-154.00421,267.50142],[-154.28155333333333,267.32895666666667],[-154.55889666666667,267.15649333333334],[-154.83624,266.98403],[-155.10171333333332,266.7937933333333],[-155.36718666666667,266.6035566666667],[-155.63266,266.41332],[-155.88512,266.20613333333336],[-156.13757999999999,265.99894666666665],[-156.39004,265.79176],[-156.62840666666668,265.56850333333335],[-156.86677333333333,265.34524666666664],[-157.10514,265.12199],[-157.32840000000002,264.88362],[-157.55166,264.64525],[-157.77492,264.40688],[-157.98210666666668,264.15442],[-158.18929333333332,263.90196],[-158.39648,263.6495],[-158.58671333333334,263.38403],[-158.77694666666667,263.11856],[-158.96718,262.85309],[-159.13964333333334,262.5757433333333],[-159.31210666666666,262.2983966666667],[-159.48457,262.02105],[-159.63852666666665,261.73302],[-159.79248333333334,261.44499],[-159.94644,261.15696],[-160.07242,260.86772],[-160.1984,260.57848],[-160.32438,260.28924],[-160.45036,260],[-160.53221666666667,259.78251],[-160.61407333333332,259.56502],[-160.69593,259.34753],[-160.79073666666667,259.035],[-160.88554333333332,258.72247],[-160.98035,258.40994],[-161.05451,258.0918766666667],[-161.12867,257.77381333333335],[-161.20283,257.45575],[-161.25603,257.13352000000003],[-161.30922999999999,256.81129],[-161.36243,256.48906],[-161.39444333333333,256.1640366666667],[-161.42645666666667,255.83901333333333],[-161.45847,255.51399],[-161.46915666666666,255.18757333333335],[-161.47984333333335,254.86115666666666],[-161.49053,254.53474],[-161.47984333333335,254.20832],[-161.46915666666666,253.8819],[-161.45847,253.55548],[-161.42645666666667,253.23046],[-161.39444333333333,252.90544],[-161.36243,252.58042],[-161.31452,252.29021],[-161.26661,252],[-161.23471999999998,251.80686],[-161.20283,251.61372],[-161.12867,251.29565666666667],[-161.05451,250.97759333333332],[-160.98035,250.65953],[-160.88554333333332,250.34699999999998],[-160.79073666666667,250.03447],[-160.69593,249.72194],[-160.58088666666666,249.41628],[-160.46584333333334,249.11061999999998],[-160.3508,248.80496],[-160.21601333333334,248.50747666666666],[-160.08122666666665,248.20999333333333],[-159.94644,247.91251],[-159.79248333333334,247.62448],[-159.63852666666665,247.33644999999999],[-159.48457,247.04842],[-159.31645749999998,246.786315],[-159.148345,246.52420999999998],[-158.9802325,246.262105],[-158.81212,246],[-158.67357333333334,245.80666],[-158.53502666666665,245.61332000000002],[-158.39648,245.41998],[-158.18929333333332,245.16751666666667],[-157.98210666666668,244.91505333333333],[-157.77492,244.66259],[-157.55166,244.42422333333332],[-157.32840000000002,244.18585666666667],[-157.10514,243.94749],[-156.86677333333333,243.72423333333333],[-156.62840666666668,243.50097666666665],[-156.39004,243.27772],[-156.13757999999999,243.07053],[-155.88512,242.86334],[-155.63266,242.65615],[-155.3992025,242.4921125],[-155.165745,242.328075],[-154.93228749999997,242.1640375],[-154.69883,242],[-154.46729,241.85602],[-154.23575,241.71204],[-154.00421,241.56806],[-153.71618,241.41410333333334],[-153.42815,241.26014666666666],[-153.14012,241.10619],[-152.84263666666666,240.97140333333334],[-152.54515333333333,240.83661666666666],[-152.24767,240.70183],[-151.94201,240.58678666666665],[-151.63635,240.47174333333334],[-151.33069,240.3567],[-151.01816,240.26189666666667],[-150.70563,240.16709333333333],[-150.3931,240.07229],[-150.07503666666668,239.99812666666668],[-149.75697333333332,239.92396333333332],[-149.43891,239.8498],[-149.11668,239.79659999999998],[-148.79444999999998,239.7434],[-148.47222,239.6902],[-148.14719666666667,239.65818666666667],[-147.82217333333332,239.62617333333333],[-147.49715,239.59416],[-147.17073,239.58347666666666],[-146.84431,239.57279333333332],[-146.51789,239.56211],[-146.19147333333333,239.57279333333332],[-145.86505666666665,239.58347666666666],[-145.53864,239.59416],[-145.21361666666667,239.62617333333333],[-144.88859333333332,239.65818666666667],[-144.56357,239.6902],[-144.281785,239.73672],[-144,239.78324],[-143.79844,239.81652],[-143.59688,239.8498],[-143.27881666666667,239.92396333333332],[-142.96075333333332,239.99812666666668],[-142.64269,240.07229],[-142.33015999999998,240.16709333333333],[-142.01763,240.26189666666667],[-141.7051,240.3567],[-141.39944,240.47174333333334],[-141.09377999999998,240.58678666666665],[-140.78812,240.70183],[-140.49063666666666,240.83661666666666],[-140.19315333333333,240.97140333333334],[-139.89567,241.10619],[-139.60764,241.26014666666666],[-139.31960999999998,241.41410333333334],[-139.03158,241.56806],[-138.80004,241.71204],[-138.5685,241.85602],[-138.33696,242],[-138.1035025,242.1640375],[-137.870045,242.328075],[-137.63658750000002,242.4921125],[-137.40313,242.65615],[-137.15067,242.86334],[-136.89821,243.07053],[-136.64575,243.27772],[-136.40738333333334,243.50097666666665],[-136.16901666666666,243.72423333333333],[-135.93065,243.94749],[-135.70739,244.18585666666667],[-135.48413000000002,244.42422333333332],[-135.26087,244.66259],[-135.05368333333334,244.91505333333333],[-134.84649666666667,245.16751666666667],[-134.63931,245.41998],[-134.50076333333334,245.61332000000002],[-134.36221666666665,245.80666],[-134.22367,246],[-134.0555575,246.262105],[-133.887445,246.52420999999998],[-133.7193325,246.786315],[-133.55122,247.04842],[-133.39726333333334,247.33644999999999],[-133.24330666666665,247.62448],[-133.08935,247.91251],[-132.95456333333334,248.20999333333333],[-132.81977666666666,248.50747666666666],[-132.68499,248.80496],[-132.606422,249.02275333333333],[-132.527854,249.24054666666666],[-132.449286,249.45834],[-132.4103634868777,249.55599376150673],[-132.36507324483787,249.6508621605664],[-132.3136132430059,249.742530515933],[-132.25620841927355,249.8305981341387],[-132.193109697068,249.9146800609732],[-132.1245928885354,249.99440876416517],[-132.05095748893237,250.0694357399104],[-131.9725253674963,250.13943303622392],[-131.88963936051573,250.20409468645795],[-131.8026617727516,250.2631380467189],[-131.52826393220082,250.43644176325236],[-131.25386609165002,250.60974547978583],[-130.97946825109926,250.78304919631927],[-130.70507041054847,250.95635291285274],[-130.43067256999768,251.1296566293862],[-130.15627472944692,251.30296034591967],[-129.88187688889613,251.47626406245314],[-129.60747904834534,251.64956777898658],[-129.33308120779455,251.82287149552005],[-129.05868336724376,251.99617521205352],[-128.784285526693,252.16947892858698],[-128.5098876861422,252.34278264512045],[-128.23548984559142,252.51608636165392],[-127.96109200504064,252.68939007818736],[-127.68669416448986,252.86269379472083],[-127.41229632393907,253.0359975112543],[-127.24289684498733,253.13549803421137],[-127.06743923765023,253.22387883283525],[-126.88665243998277,253.30077272938757],[-126.7012875301437,253.36586026842696],[-126.51211460604377,253.41887104398566],[-126.31991958597654,253.45958482297027],[-126.12550094352333,253.48783246011936],[-125.92966639029741,253.5034966007169],[-125.60308500203215,253.51904819233795],[-125.27650361376686,253.534599783959],[-124.94992222550158,253.55015137558007],[-124.62334083723631,253.56570296720113],[-124.29675944897103,253.5812545588222],[-123.97017806070576,253.59680615044326],[-123.64359667244048,253.61235774206432],[-123.3170152841752,253.6279093336854],[-122.99043389590993,253.64346092530647],[-122.66385250764465,253.65901251692753],[-122.33727111937938,253.6745641085486],[-122.0106897311141,253.69011570016966],[-121.68410834284882,253.70566729179072],[-121.35752695458355,253.72121888341178],[-121.03094556631827,253.73677047503284],[-120.704364178053,253.7523220666539],[-120.37778278978772,253.76787365827497],[-120.05120140152243,253.78342524989603],[-119.72462001325717,253.7989768415171],[-119.39803862499188,253.81452843313815],[-119.07145723672662,253.8300800247592],[-118.74487584846133,253.84563161638027],[-118.41829446019607,253.86118320800134],[-118.09171307193078,253.87673479962243],[-117.7651316836655,253.8922863912435],[-117.43855029540023,253.90783798286455],[-117.11196890713495,253.9233895744856],[-116.78538751886968,253.93894116610667],[-116.4588061306044,253.95449275772773],[-116.13222474233913,253.9700443493488],[-115.80564335407385,253.98559594096986],[-115.75813843940867,253.98620764018503],[-115.7107055019782,253.9835229539849],[-115.66357300375029,253.97755481322986],[-115.6169679596196,253.96833196362397],[-115.57111484398453,253.95589882726046],[-115.52623450956047,253.94031528866168],[-115.48254312363694,253.9216564063436],[-115.4402511269024,253.90001205129477],[-115.39956221985105,253.87548647411003],[-115.36067238165431,253.84819780286523],[-115.32376892622199,253.81827747414997],[-115.28902959999999,253.7858696],[-115.23063039999998,253.7274704],[-115.19821324951084,253.6927253696485],[-115.16827957005412,253.65581922362725],[-115.14097303299332,253.6169290987405],[-115.11642470031218,253.5762416542086],[-115.0947523955624,253.5339521757678],[-115.07606013835095,253.4902636383661],[-115.06043764508189,253.44538573195305],[-115.0479598983484,253.39953385504037],[-115.03868678704211,253.3529280808631],[-115.03266281890717,253.3057921011038],[-115.0299169069182,253.2583521522494],[-115.03046223050812,253.2108359297339],[-115.04429191186411,252.91120365405763],[-115.05812159322008,252.61157137838134],[-115.07195127457607,252.31193910270508],[-115.08578095593205,252.0123068270288],[-115.09961063728804,251.71267455135253],[-115.11344031864401,251.41304227567625],[-115.12727,251.11341],[-115.12929285714286,250.79214428571427],[-115.1313157142857,250.47087857142856],[-115.13333857142857,250.14961285714284],[-115.13536142857143,249.82834714285715],[-115.13738428571429,249.50708142857144],[-115.13940714285714,249.18581571428572],[-115.14143,248.86455],[-115.13474657142856,248.539352],[-115.12806314285714,248.214154],[-115.12137971428571,247.888956],[-115.11469628571429,247.563758],[-115.10801285714285,247.23856],[-115.10132942857143,246.913362],[-115.094646,246.588164],[-115.08796257142858,246.262966],[-115.08127914285714,245.937768],[-115.07459571428572,245.61257],[-115.06791228571429,245.287372],[-115.06122885714285,244.962174],[-115.05454542857143,244.636976],[-115.047862,244.311778],[-115.04117857142857,243.98658],[-115.03449514285714,243.661382],[-115.02781171428572,243.336184],[-115.02112828571428,243.010986],[-115.01444485714286,242.685788],[-115.00776142857143,242.36059],[-115.001078,242.035392],[-114.99439457142857,241.710194],[-114.98771114285715,241.384996],[-114.98102771428572,241.059798],[-114.97434428571428,240.7346],[-114.96766085714286,240.409402],[-114.96097742857143,240.084204],[-114.954294,239.759006],[-114.94761057142857,239.433808],[-114.94092714285715,239.10861],[-114.93424371428571,238.783412],[-114.92756028571429,238.458214],[-114.92087685714286,238.133016],[-114.91419342857144,237.807818],[-114.90751,237.48262],[-114.90819666666667,237.1714088888889],[-114.90888333333334,236.86019777777778],[-114.90957,236.54898666666668],[-114.91025666666667,236.23777555555557],[-114.91094333333334,235.92656444444444],[-114.91163,235.61535333333333],[-114.91231666666667,235.30414222222223],[-114.91300333333334,234.99293111111112],[-114.91369,234.68172],[-114.92180935995289,234.36272129554658],[-114.92992871990579,234.04372259109314],[-114.93804807985867,233.72472388663968],[-114.94616743981157,233.40572518218625],[-114.95428679976446,233.0867264777328],[-114.96240615971735,232.76772777327938],[-114.97052551967025,232.4487290688259],[-114.97864487962313,232.12973036437248],[-114.98676423957602,231.81073165991904],[-114.99488359952892,231.4917329554656],[-115.0030029594818,231.17273425101214],[-115.0111223194347,230.8537355465587],[-115.01924167938759,230.53473684210527],[-115.02018956531994,230.53473684210527],[-115.02701,230.22953],[-115.0279,230.17275],[-115.02945,230],[-115.031836,229.734292],[-115.034222,229.468584],[-115.036608,229.202876],[-115.038994,228.93716799999999],[-115.04138,228.67146],[-115.04151,228.61504],[-115.04116530642423,228.53473684210527]],[[-106.54108913164481,228.53473684210527],[-106.54147,228.62332],[-106.538998,228.89865600000002],[-106.53652600000001,229.173992],[-106.534054,229.449328],[-106.531582,229.724664],[-106.52911,230],[-106.5285,230.06802],[-106.5232848001929,230.30137842105262],[-106.51806960038581,230.53473684210527],[-106.5005851642672,230.53473684210527],[-106.49397399778512,230.84381708502025],[-106.48736283130302,231.15289732793522],[-106.48075166482093,231.46197757085022],[-106.47414049833884,231.7710578137652],[-106.46752933185674,232.08013805668017],[-106.46091816537465,232.38921829959514],[-106.45430699889256,232.69829854251014],[-106.44769583241047,233.00737878542512],[-106.44108466592837,233.3164590283401],[-106.43447349944628,233.62553927125506],[-106.4278623329642,233.93461951417007],[-106.4212511664821,234.24369975708504],[-106.41464,234.55278],[-106.41385666666667,234.88272111111112],[-106.41307333333334,235.21266222222224],[-106.41229,235.54260333333335],[-106.41150666666667,235.87254444444446],[-106.41072333333334,236.20248555555557],[-106.40994,236.53242666666668],[-106.40915666666666,236.8623677777778],[-106.40837333333333,237.1923088888889],[-106.40759,237.52225],[-106.41202111111112,237.83847888888891],[-106.41645222222222,238.1547077777778],[-106.42088333333334,238.4709366666667],[-106.42531444444444,238.78716555555556],[-106.42974555555556,239.10339444444446],[-106.43417666666666,239.41962333333333],[-106.43860777777778,239.73585222222223],[-106.44303888888888,240.0520811111111],[-106.44747,240.36831],[-106.45536130434782,240.69215086956524],[-106.46325260869565,241.01599173913044],[-106.47114391304348,241.33983260869567],[-106.4790352173913,241.66367347826088],[-106.48692652173912,241.9875143478261],[-106.49481782608696,242.3113552173913],[-106.50270913043478,242.63519608695654],[-106.5106004347826,242.95903695652174],[-106.51849173913043,243.28287782608697],[-106.52638304347826,243.60671869565218],[-106.53427434782608,243.9305595652174],[-106.5421656521739,244.2544004347826],[-106.55005695652173,244.57824130434784],[-106.55794826086957,244.90208217391304],[-106.56583956521739,245.22592304347828],[-106.57373086956521,245.54976391304348],[-106.58162217391303,245.8736047826087],[-106.58951347826087,246.1974456521739],[-106.59740478260869,246.52128652173914],[-106.60529608695651,246.84512739130435],[-106.61318739130434,247.16896826086958],[-106.62107869565217,247.49280913043478],[-106.62897,247.81665],[-106.63090285714286,248.11739285714287],[-106.6328357142857,248.4181357142857],[-106.63476857142857,248.71887857142858],[-106.63670142857143,249.01962142857144],[-106.63863428571429,249.3203642857143],[-106.64056714285714,249.62110714285714],[-106.6425,249.92185],[-106.6353502,250.21462920000002],[-106.6282004,250.50740840000003],[-106.6210506,250.80018760000002],[-106.61390080000001,251.09296680000003],[-106.60390549409465,251.2704832165256],[-106.58263688201085,251.44700412298218],[-106.55018113522469,251.6218143308557],[-106.50666975077972,251.79420558266364],[-106.4522790185161,251.96347942151672],[-106.38722930681833,252.12895002097252],[-106.3117841697752,252.28994696371606],[-106.22624927936933,252.44581795780888],[-106.1309711870229,252.59593147950181],[-106.02633591951684,252.73967933190372],[-105.82712950340854,252.99580179634478],[-105.62792308730026,253.25192426078584],[-105.42871667119196,253.5080467252269],[-105.22951025508368,253.76416918966797],[-105.03030383897539,254.02029165410903],[-104.8310974228671,254.2764141185501],[-104.6318910067588,254.53253658299116],[-104.43268459065052,254.78865904743225],[-104.23347817454223,255.0447815118733],[-104.03427175843393,255.30090397631437],[-103.83506534232565,255.55702644075544],[-103.63585892621735,255.8131489051965],[-103.43665251010907,256.06927136963753],[-103.23744609400077,256.3253938340786],[-103.03823967789249,256.58151629851966],[-102.8390332617842,256.83763876296075],[-102.80603176906754,256.8772384988429],[-102.77043667631065,256.9145242464563],[-102.73240981890827,256.94932648373447],[-102.6921240884306,256.9814869800513],[-102.64976264656066,257.01085951562726],[-102.60551809233768,257.0373105463269],[-102.55959158649321,257.0607198108259],[-102.5121919368608,257.0809808773869],[-102.46353464901765,257.09800162775844],[-102.41384094647448,257.1117046759965],[-102.36333676486866,257.12202772030486],[-102.31225172473309,257.1289238262937],[-102.26081808751155,257.1323616403706],[-102.20926969956712,257.13232553229125],[-102.15784092898441,257.1288156662232],[-102.1067656,257.121848],[-101.8196228,257.072764],[-101.53248,257.02368],[-101.21311,256.9514566666667],[-100.89374000000001,256.87923333333333],[-100.57437,256.80701],[-100.3090375,256.73618999999997],[-100.043705,256.66537],[-99.7783725,256.59455],[-99.51304,256.52373],[-99.2222225,256.435635],[-98.93140500000001,256.34754],[-98.64058750000001,256.259445],[-98.34977,256.17135],[-98.05754111111112,256.06921444444447],[-97.76531222222224,255.9670788888889],[-97.47308333333334,255.86494333333334],[-97.18085444444445,255.7628077777778],[-96.88862555555556,255.66067222222222],[-96.59639666666668,255.55853666666667],[-96.30416777777778,255.45640111111112],[-96.01193888888889,255.35426555555554],[-95.71971,255.25213],[-95.426326,255.13821],[-95.132942,255.02429],[-94.83955800000001,254.91037],[-94.54617400000001,254.79645000000002],[-94.25279,254.68253],[-93.99129666666667,254.575125],[-93.72980333333334,254.46772],[-93.46831,254.360315],[-93.20681666666667,254.25290999999999],[-92.94532333333333,254.14550499999999],[-92.68383,254.0381],[-92.39234618421054,253.9117433551142],[-92.10086236842106,253.78538671022838],[-91.80937855263159,253.65903006534256],[-91.51789473684212,253.53267342045677],[-91.51789473684212,253.53582601396832],[-91.25020236842107,253.42050800698416],[-90.98251,253.30519],[-90.73688250000001,253.1994275],[-90.491255,253.093665],[-90.2456275,252.9879025],[-90,252.88214],[-89.75894736842106,252.7783467216434],[-89.51789473684212,252.6745534432868]]],l8=[-168.51789473684212,230.53473684210527,-91.51789473684212,278.5347368421053];var Pa=60.96/67,u3=4.25,Ai=(i,e,t)=>Math.max(e,Math.min(t,i)),Ra=(i,e,t)=>i+(e-i)*t,k5=i=>Math.atan2(Math.sin(i),Math.cos(i)),d8=(i,e)=>({x:(i-693)*Pa,z:(e-339)*Pa}),V5=i=>({x:i.x/Pa+693,y:i.z/Pa+339}),z1=60.96/114,Mt=(i,e)=>({x:(i-717)*z1,z:(e-310)*z1}),_t={...Mt(443,786),r:28*z1},_r=(i,e,t,n,r=40)=>Array.from({length:r},(s,a)=>{let o=a/r,l=1-o;return{x:l*l*l*i.x+3*l*l*o*e.x+3*l*o*o*t.x+o*o*o*n.x,z:l*l*l*i.z+3*l*l*o*e.z+3*l*o*o*t.z+o*o*o*n.z}}),Vt=(i,e,t,n,r)=>_r(Mt(...i),Mt(...e),Mt(...t),Mt(...n),r),d3=[...Vt([717,310],[668,405],[594,529],[544,614],100),...Vt([544,614],[522,654],[508,699],[510,746],50)],f3=[...Vt([550,791],[620,761],[739,700],[816,657],70),...Vt([816,657],[865,630],[883,610],[883,554],45),...Vt([883,554],[886,508],[855,467],[850,420],45),...Vt([850,420],[845,374],[845,344],[825,308],40),...Vt([825,308],[810,277],[785,237],[762,239],40),...Vt([762,239],[749,240],[730,285],[717,310],40)],zn=[...d3,...Vt([510,746],[511,788],[500,813],[550,791],45),...f3],Nn=[...Vt([762,239],[779,207],[799,174],[834,161],48),...Vt([834,161],[851,155],[865,150],[878,148],24),Mt(878,148)],p3=l3,Ia=p3.reduce((i,e)=>[Math.min(i[0],e.x),Math.min(i[1],e.z),Math.max(i[2],e.x),Math.max(i[3],e.z)],[1/0,1/0,-1/0,-1/0]);function H5(i,e,t){let n=Math.hypot(Math.max(Ia[0]-i,0,i-Ia[2]),Math.max(Ia[1]-e,0,e-Ia[3]));return n>0&&n>=t?1/0:B1(i,e,p3)}var f8=[{name:"Blue roof",...Mt(784,129),roof:4940919,wall:13880768,width:17,depth:13,rotation:.85,drive:Mt(808,164)},{name:"Gray roof",...Mt(753,176),roof:8488577,wall:13157557,width:16,depth:12,rotation:.85,drive:Mt(783,202)},{name:"Brown roof",...Mt(715,217),roof:7956051,wall:13811364,width:18,depth:13,rotation:.85,drive:Mt(745,238)}];function G5(i,e){return k1(Nn,!1).distance(i,e)-u3}var p8=[Mt(512,797),Mt(463,787)],W5=[[461,772],[480,784],[501,785],[512,774],[526,792],[535,805],[492,810],[460,805]].map(i=>Mt(...i)),Tt=(i,e)=>({x:_t.x+i,z:_t.z+e});var X5=[...d3,...Vt([510,746],[511,763],[513,779],[503,791],28),..._r(Mt(503,791),Tt(22,5),Tt(13,3.8),Tt(7,4),38),..._r(Tt(7,4),Tt(1,4.2),Tt(-5,7),Tt(-7,2),32),..._r(Tt(-7,2),Tt(-9,-3),Tt(-6,-8),Tt(0,-8),36),..._r(Tt(0,-8),Tt(6,-8),Tt(10,-4),Tt(16,-1),34),..._r(Tt(16,-1),Tt(22,2),Mt(518,803),Mt(526,800),36),...Vt([526,800],[534,797],[542,794.5],[550,791],20),...f3];function m3(i){let e=0;return i.map((t,n)=>(n&&(e+=Math.hypot(t.x-i[n-1].x,t.z-i[n-1].z)),{...t,s:e}))}var Nt=m3(X5),vr=Nt.at(-1).s+Math.hypot(Nt.at(-1).x-Nt[0].x,Nt.at(-1).z-Nt[0].z),q5=[...Nn].reverse().concat(Vt([762,239],[749,261],[730,288],[717,310],45)),Ei=m3(q5),c3=Ei.at(-1).s+Math.hypot(Ei.at(-1).x-Nt[0].x,Ei.at(-1).z-Nt[0].z);function Y5(i){let e=Nn[58],t=Nn[56],n=Nn[60],r=Math.hypot(n.x-t.x,n.z-t.z),s=(n.x-t.x)/r,a=(n.z-t.z)/r,o=(i.x-e.x)*s+(i.z-e.z)*a,l=Math.abs(o)<18?Math.pow(Math.cos(o/18*Math.PI/2),2):0;return{x:i.x-a*2.5*l,z:i.z+s*2.5*l}}function _s(i){if(i<0){let o=Math.max(0,i+c3),l=0;for(;l<Ei.length-1&&Ei[l+1].s<o;)l++;let c=Ei[l],h=Ei[l+1]??{...Nt[0],s:c3},u=(o-c.s)/Math.max(.001,h.s-c.s);return Y5({x:Ra(c.x,h.x,u),z:Ra(c.z,h.z,u)})}i=(i%vr+vr)%vr;let e=0,t=Nt.length-1;for(;e<t;){let o=e+t+1>>1;Nt[o].s<=i?e=o:t=o-1}let n=Nt[e],r=Nt[(e+1)%Nt.length],s=e===Nt.length-1?vr:r.s,a=(i-n.s)/(s-n.s);return{x:Ra(n.x,r.x,a),z:Ra(n.z,r.z,a)}}function F1(i){let e=_s(i-.7),t=_s(i+.7);return Math.atan2(t.z-e.z,t.x-e.x)}function m8(i){return k5(F1(i+2)-F1(i-2))/4}function g3(i,e){let t=V5({x:i,z:e});return-4.8*Ai((t.x-690)/60,0,1)*Math.exp(-(((t.y-402)/102)**2))}function vs(i,e){let t=g3(i,e),r=i>-150&&i<105&&e>0&&e<270&&B1(i,e,zn)<0?2.6*Math.exp(-(((i-3)/57)**2+((e-112)/88)**2))*Ai((O1(i,e)-1)/15,0,1):0;if(i<-95||i>160||e<-185||e>45)return t+r;let s=Ai(Math.min(i+95,160-i,e+185,45-e)/24,0,1),a=Math.max(0,O1(i,e)-.45),o=Ai(a/16,0,1),l=o*o*(3-2*o);return t+r+s*l*(1.85+.22*Math.sin(i*.055+e*.035))}function Z5(i,e){return k1(zn).distance(i,e)}function B1(i,e,t){let n=k1(t),r=n.distance(i,e);return n.contains(i,e)?-r:r}var h3=new WeakMap;function k1(i,e=!0){let t=h3.get(i);return t||(t=new Ca(i,e),h3.set(i,t)),t}function O1(i,e){let t=Math.min(Z5(i,e)-u3,G5(i,e),B1(i,e,W5),Math.hypot(i-_t.x,e-_t.z)-_t.r);return Math.min(t,H5(i,e,t))}var g8=Nt.find(i=>Math.hypot(i.x-_t.x,i.z-_t.z)<15)?.s??260,x8=[[782,264],[766,287],[754,334],[750,396],[750,465],[741,525],[720,568],[687,585],[648,598],[618,631],[607,673],[610,727],[630,750]].map(i=>Mt(...i)),_8={DOG:{ollie:!1,grip:1,control:.8,shirt:2566187,pants:2107181,hair:3483938},SALLY:{ollie:!0,grip:1.12,control:1.12,shirt:2106928,pants:7959647,hair:4469798},BLACK:{ollie:!0,grip:1.08,control:1,shirt:3554113,pants:7110280,hair:10191966},BOSS:{ollie:!1,grip:.95,control:.92,shirt:13749695,pants:3290945,hair:3943715}},v8={LONGBOARD:{label:"Luxury Longboard",ollie:!1,grip:4.6,steer:.62,length:1.05},CRUISER:{label:"Lords of Dogtown",ollie:!0,grip:3.8,steer:.95,length:.8},HANDMEDOWN:{label:"Hand-Me-Down Pintail",ollie:!1,grip:3.9,steer:.64,length:.98},STREET:{label:"Element Street Deck",ollie:!0,grip:3.5,steer:.9,length:.79}};function y8(i,e){return O1(i,e)<3.2?g3(i,e)-.48:vs(i,e)-.035}function S8(i,e=!1){if(e||!(i.secretSpliffUntil>i.time))return 0;let t=Math.max(0,i.time-i.secretSpliffAt),n=Math.min(1,t/1.1);return n*n*(3-2*n)*Math.pow(Math.max(0,1-t/30),.75)}function V1(i,e=i.time){return i.secretSpliffUntil>e?9.81*Math.max(0,Math.min(1,(e-i.secretSpliffAt)/30)):9.81}function b8(i,e=i.rider.height??0,t=i.rider.up??0){let n=Math.max(0,(i.secretSpliffUntil??0)-i.time),r=V1(i),s=n>0?9.81/30:0,a=c=>{let h=Math.min(c,n),u=c-h,f=e+t*h-r*h*h/2-s*h*h*h/6,p=t-r*h-s*h*h/2;return f+p*u-9.81*u*u/2};if(e<=0&&t<=0)return 0;let o=0,l=1;for(;a(l)>0&&l<64;)l*=2;for(let c=0;c<32;c++){let h=(o+l)/2;a(h)>0?o=h:l=h}return(o+l)/2}function T8(i,e=i.hazards?.secretSpliff){if(!e||i.secretSpliffCollected||!["riding","coasting"].includes(i.phase))return!1;let t=i.rider,n=i.hazards?.skateHeight?.(t.x,t.z)??e.y;if(Math.hypot(t.x-e.x,t.z-e.z)>.95||Math.abs(n+(t.height??0)+1.45-(e.y+1.45))>1)return!1;i.secretSpliffCollected=!0,i.secretSpliffAt=i.time,i.secretSpliffUntil=i.time+30;let r=Math.hypot(t.vx,t.vz),s=Math.max(4.5,r+1.2),a=r>.2?Math.atan2(t.vz,t.vx):t.heading;return t.vx=Math.cos(a)*s,t.vz=Math.sin(a)*s,t.airY=n+Math.max(0,t.height??0),t.up=Math.max(2.8,Math.min(4.2,s*.32),t.up??0),t.trick="secret-backflip",t.trickStart=i.time,t.trickDuration=1.85,t.manual=!1,t.pushStart=null,t.airStarted=i.time,t.airSource="secret-spliff",t.ollieMustBail=!1,t.bufferedTrick=null,t.grind=null,t.grindExit=null,!0}function Fn(i,e,t){return i.hazards?.skateHeight?.(e,t)??vs(e,t)}function C8(i,e,t){if(!i.hazards?.skateHeight)return null;let n=Fn(i,e+.05,t)-Fn(i,e-.05,t),r=Fn(i,e,t+.05)-Fn(i,e,t-.05),s=Math.abs(n)>.12?0:n/.1,a=Math.abs(r)>.12?0:r/.1,o=1+s*s+a*a;return{x:s/o,z:a/o}}function R8(i,e,t){let n=i.rider,r=Fn(i,e.x,e.z),s=Fn(i,n.x,n.z);if(n.groundY=s,n.height>0||n.up>0||Number.isFinite(n.airY)){if(Number.isFinite(n.airY)||(n.airY=r+Math.max(0,n.height)),n.up-=V1(i)*t,n.airY+=n.up*t,n.height=Math.max(0,n.airY-s),n.airY<=s){let a={speed:Math.max(0,-n.up)};return n.airY=null,n.height=0,n.up=0,a}}else r-s>.045?(n.airY=r,n.height=r-s,n.up=0,n.airSource="surface",n.airStarted=i.time):s-r>.11&&i.crash("TRIP",Math.hypot(n.vx,n.vz));return null}var La=Object.freeze({LONGBOARD:Object.freeze({cornerGrip:1.035,response:.984,turn:.992,rolling:.6944444444444444,bump:.72,recovery:1,fastLoad:0,ollieImpulse:0,slideGrip:1}),HANDMEDOWN:Object.freeze({cornerGrip:1,response:1.016,turn:1.012,rolling:.925925925925926,bump:.93,recovery:1,fastLoad:.04,ollieImpulse:0,slideGrip:.6}),CRUISER:Object.freeze({cornerGrip:1.08,response:1.064,turn:1.02,rolling:1.1574074074074074,bump:1.02,recovery:1.08,fastLoad:.07,ollieImpulse:2.15,slideGrip:1}),STREET:Object.freeze({cornerGrip:1.03,response:1.112,turn:1.008,rolling:1.3888888888888888,bump:1.18,recovery:.96,fastLoad:.12,ollieImpulse:2.75,slideGrip:1})}),$5=Object.freeze({minimumSpeed:5,minimumInput:.7,holdSpeed:3.8,holdInput:.48,holdSeconds:.14,maximumAmount:.7,engageRate:4,releaseRate:4.5,controlledSlipAllowance:1.4});function P8(i,e,t,n,r,s){let a=$5,o=Math.sign(t),l=e.slideGrip<1&&!i.dirt&&i.height<=0,c=o===(i.slideSign??o);c||(i.slideActive=!1,i.slideHold=0),(!l||n<a.holdSpeed||Math.abs(t)<a.holdInput)&&(i.slideActive=!1);let h=l&&n>=a.minimumSpeed&&Math.abs(t)>=a.minimumInput;i.slideHold=h&&c?(i.slideHold??0)+s:0,i.slideHold>=a.holdSeconds&&(i.slideActive=!0),i.slideSign=o;let u=i.slideActive?a.maximumAmount:0;return i.slide=(i.slide??0)+(u-(i.slide??0))*(1-Math.exp(-s*(u?a.engageRate:a.releaseRate))),1-i.slide*(1-e.slideGrip)}var J5=Object.freeze({carveRetention:.064,springFrequency:32,dampingRatio:.684});function L8(i,e){if(i.dirt||i.height>0)return;let t=Math.hypot(i.vx,i.vz);if(t>.001&&t<e){let n=t+(e-t)*J5.carveRetention*(1-(i.slide??0));i.vx*=n/t,i.vz*=n/t}}function Ua(i){let e=zn[i],t=zn[(i+zn.length-1)%zn.length],n=zn[(i+1)%zn.length],r=Math.atan2(n.z-t.z,n.x-t.x);return{...e,h:r,co:Math.cos(r),si:Math.sin(r)}}function Qn(i,e,t){let n=e-i.x,r=t-i.z;return{u:-n*i.si+r*i.co,v:n*i.co+r*i.si}}function Na(i,e,t){return{x:i.x-i.si*e+i.co*t,z:i.z+i.co*e+i.si*t}}var K5=i=>(i=Ai(i,0,1),i*i*(3-2*i)),W1=(i,e,t)=>1-K5((Math.abs(i)-e+t)/t),zt={...Ua(105),id:"DIVOT",u:-2.03,halfWidth:2.08,halfLength:.95,depth:.19},x3=[{...Ua(221),id:"PATCH-A",u:-2.1,v:-4,halfWidth:1.56,halfLength:1.75,rise:.045},{...Ua(221),id:"PATCH-B",u:2.1,v:4,halfWidth:1.56,halfLength:1.55,rise:.045}],Y1=Ua(270),j5=Na(Y1,2.9,0),Q5=Na(Y1,2.9-.1524,0),H1=Y1.h-.15,_3=.0762,e7=.194,X1=1.2192,t7=(.19+.013-.003)*X1/(X1-_3-e7),gt={...Q5,uprightAnchor:j5,h:H1,co:Math.cos(H1),si:Math.sin(H1),id:"PLYWOOD",width:.6096,length:X1,rise:t7,thickness:.013,supportLip:_3};function v3(i,e){let t=Qn(zt,i,e),n=t.v/zt.halfLength;return Math.abs(n)>=1?0:-zt.depth*W1(t.u-zt.u,zt.halfWidth,.4)*Math.cos(n*Math.PI/2)**2}function q1(i,e,t){let n=Qn(i,e,t);return W1(n.u-i.u,i.halfWidth,.22)*W1(n.v-i.v,i.halfLength,.24)}function Da(i,e){return v3(i,e)+x3.reduce((t,n)=>t+n.rise*q1(n,i,e),0)}function F8(i,e){return{x:(Da(i+.02,e)-Da(i-.02,e))/.04,z:(Da(i,e+.02)-Da(i,e-.02))/.04}}function y3(i,e){let t=Qn(gt,i,e);return Math.abs(t.u)>gt.width/2||Math.abs(t.v)>gt.length/2?null:.003+(t.v/gt.length+.5)*gt.rise}function O8(i){let e=_s(i),t=Qn(zt,e.x,e.z);if(Math.abs(t.v)>15||Math.abs(t.u)>7)return e;let n=1.8*Math.cos(t.v/15*Math.PI/2)**4;return Na(zt,t.u+n,t.v)}function B8(i){let e=1/0,t=0;for(let n=0;n<vr;n+=.25){let r=_s(n),s=Math.hypot(r.x-i.x,r.z-i.z);s<e&&(e=s,t=n)}return t}function G1(i,e,t,n){i.hazards?.event(i,e,t,n)}function k8(i,e,t){let n=i.rider;if(!["riding","coasting"].includes(i.phase))return;let r=Math.hypot(n.vx,n.vz),s=La[i.options.board];if(n.height<=.01)for(let f of x3){let p=q1(f,e.x,e.z),g=q1(f,n.x,n.z);if(p<.05!=g<.05){let x=g>=.05;x&&(n.bumpVelocity=(n.bumpVelocity??0)+Math.min(.18,r*.02)*s.bump,n.wobble+=Math.min(.025,r*.002)*s.bump),G1(i,"PATCH",.34,{edge:x?"entry":"exit",patch:f.id})}}let a=Qn(zt,e.x,e.z),o=Qn(zt,n.x,n.z),l=v3(n.x,n.z);if(n.height<=.01&&l<-.065&&(n.divotLoaded=!0),n.divotLoaded&&Math.abs(o.v)>=zt.halfLength*.88&&(n.divotLoaded=!1,n.height<=.01&&Math.abs(o.u-zt.u)<zt.halfWidth-.35&&Math.abs(a.v)<zt.halfLength)){let f=Math.abs(n.vx*zt.co+n.vz*zt.si);f>2.2&&(n.up=Math.min(2.35,f*.24),n.height=.008,n.trick=null,n.airSource="surface",n.airStarted=i.time,n.ollieMustBail=!1,n.bufferedTrick=null,n.divotDeparture={time:i.time,up:n.up,height:n.height},G1(i,"DIVOT_POP",n.up))}let c=Qn(gt,e.x,e.z),h=Qn(gt,n.x,n.z),u=gt.length/2;if(n.rampApproach=n.height<=.01&&Math.abs(h.u)<gt.width/2&&h.v>=-u-.3&&h.v<=u&&n.vx*gt.co+n.vz*gt.si>.5?Ai((h.v+u+.3)/(gt.length+.3),0,1):null,c.v<u&&h.v>=u&&Math.abs(h.u)<gt.width/2+.015&&(n.height<=.035||n.airSource==="surface"&&n.airStarted===i.time)){let f=n.vx*gt.co+n.vz*gt.si;if(f>.5){if(i.options.rider==="BOSS"){i.crash("RAMP");return}let p=Na(gt,h.u,u-.001);n.airY=i.hazards?.skateHeight?Fn(i,p.x,p.z):vs(gt.x,gt.z)+gt.rise+.003,n.height=Math.max(.003,n.airY-Fn(i,n.x,n.z)),n.up=Math.min(3.2,f*gt.rise/gt.length),n.trick=null,n.airSource="ramp",n.airStarted=i.time,n.ollieMustBail=!1,n.bufferedTrick=null,n.rampDeparture={time:i.time,up:n.up,height:n.height},G1(i,"RAMP_LAUNCH",n.up)}}}var Fa=.3,za=Math.acos(.75),Ci=[[-.53,.025],[-.22,.025]];for(let i=1;i<=4;i++){let e=za*i/4;Ci.push([-.22+Fa*Math.sin(e),.025+Fa*(1-Math.cos(e))])}var n7=Ci.at(-1)[0],i7=Ci.at(-1)[1];for(let i=1;i<=4;i++){let e=za*(1-i/4);Ci.push([n7+Fa*(Math.sin(za)-Math.sin(e)),i7+Fa*(Math.cos(e)-Math.cos(za))])}Ci.push([.28,.175]);var Z1=(.12*.12+.074*.074)/(2*.074),r7=Math.asin(.12/Z1);for(let i=1;i<=3;i++){let e=r7*i/3;Ci.push([.28+Z1*Math.sin(e),.175-Z1*(1-Math.cos(e))])}var H8=Ci;function s7(i,e=!1){let t=new Map,n=[],r=[];for(let o=0;o<i.length;o+=3){let l=[i[o],i[o+1],i[o+2]].map(h=>Math.round(h*1e5)).join(","),c=t.get(l);c===void 0&&(c=n.length/3,t.set(l,c),n.push(i[o],i[o+1],i[o+2])),r.push(c)}let s=new ct;if(s.setAttribute("position",new ke(n,3)),s.setIndex(r),s.computeVertexNormals(),s.computeBoundingSphere(),e)return s;let a=s.toNonIndexed();return s.dispose(),a}function G8(i){let e=i.scene.getObjectByName("Circuit poured curb")?.material;e&&i.scene.traverse(r=>{(r===i.detailPathMesh||r.name.startsWith("Radiused footpath connection "))&&(r.material=e,r.userData.walkingSurface="concrete")});let t=0,n=0;for(let r of["Tapered rolled curb","Circuit poured curb","Junction poured curb","Bulb poured curb"]){let s=i.scene.getObjectByName(r);if(!s)continue;let a=s.geometry;t+=a.attributes.position.array.byteLength+a.attributes.normal.array.byteLength,s.geometry=s7(a.attributes.position.array,!0),n+=s.geometry.attributes.position.array.byteLength+s.geometry.attributes.normal.array.byteLength+s.geometry.index.array.byteLength,s.material.flatShading=!1,s.material.needsUpdate=!0,a.dispose()}i.pavementMemory={before:t,after:n,saved:t-n}}var a7=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),o7=new Set(["WOBBLE","BALANCE","SLIDE"]),l7=new Set(["CAR","BODY_IMPACT"]);function M3(i={},e={},t=""){let n=Math.max(0,i.speed??Math.hypot(e.vx??0,e.vz??0)),r=Math.max(0,i.impactSpeed??0),s=a7((Math.max(n,r)-2)/9),a=String(i.reason??t).toUpperCase(),o=(i.side??1)<0?-1:1,l=o7.has(a),c=(l7.has(a)||r>=1.8)&&!e.throwForward,h=!l&&!c&&n>=7.2,u=l?"HIP_SLIDE":c?"BACK_RECOIL":h?"SHOULDER_ROLL":"FORWARD_TRIP";return{family:l?"HIP_SLIDE":c?"BACKWARD_FALL":h?n>=10?"UNCONTROLLED_TUMBLE":"FORWARD_TUMBLE":"FORWARD_TRIP",variant:u,severity:s,side:o,duration:l?1.55+.5*s:c?1.8+.5*s:h?2.05+.55*s:1.45+.5*s,rollTime:h?.8+.28*s:.5+.2*s}}var S3=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Ri=(i,e,t)=>(i=S3((i-e)/(t-e)),i*i*i*(i*(i*6-15)+10)),Oa=(i,e,t)=>i+(e-i)*t,nn=(i,e,t)=>i.map((n,r)=>Oa(n,e[r],t));function Ba(i){let e=i.rider,t=Math.max(0,i.phaseTime??0),n=e.crashMotion??{},{family:r,variant:s,severity:a,side:o,duration:l,rollTime:c}=M3(n,e,i.stats?.crashReason),h=Number.isFinite(e.groundContactAt)&&e.groundContactAt>=0&&t>=e.groundContactAt,u=h?t-e.groundContactAt:0,f=Ri(t,0,.19),p=Ri(t,.025,.38),g=Ri(u,0,.12),x=Ri(u,.12,.31),m=Ri(u,.08,c),d=Ri(u,l-.6,l),S=Ri(u,c*.7,c+.45),v=n.travelHeading??n.heading??e.heading??0,_=0,C=0,w=0,E,R=[.82*f,0,.08*f,0];s==="HIP_SLIDE"?(E=nn([.38*f,.55*f,0,0],[.08,.84,.08,0],g),E=nn(E,[0,.26,.04,.7],S),E=nn(E,[0,0,0,1],d),_=-.12*p-.18*g+.14*x,C=o*(1.3*p+.22*g-.09*x),w=o*(.12*g+.16*S)):s==="BACK_RECOIL"?(E=nn(R,[.15,.28,.57,0],g),E=nn(E,[.05,.1,.2,.65],S),E=nn(E,[0,0,0,1],d),_=(1.14*p+.43*g-.08*x)*(1-S),C=o*Oa(.16*p+.23*g,1.5,S),w=o*(.15*g+.1*S)):s==="SHOULDER_ROLL"?(E=nn(R,[.06,.08,.86,0],g),E=nn(E,[.08,.3,.52,.1],S),E=nn(E,[0,0,0,1],d),_=-1.05*p-(Math.PI-1.05)*m,C=o*Oa(.14*p+.4*g,1.5,m),w=o*(.23*m+.1*d)):(E=nn(R,[.48,.04,.48,0],g),E=nn(E,[.13,.12,.25,.5],S),E=nn(E,[0,0,0,1],d),_=(-1.08*p-.47*g+.1*x)*(1-S),C=o*Oa(.12*p+.25*g,1.5,S),w=o*.16*S);let M=h?u<.12?"IMPACT":u<c?s==="SHOULDER_ROLL"?"ROLLING":"SLIDING":u<l?"SETTLING":"REST":"FALLING",b=S3(e.impactTurn??0,-1.2,1.2);return{family:r,variant:s,severity:a,duration:l,phase:M,grounded:h,impactTime:u,totalDuration:h?e.groundContactAt+l:null,weights:E,pitch:_,roll:C,yaw:-v-Math.PI/2+b+w,recoveryReady:h&&u>=l,dragPhase:h?u<.05?"CONTACT":u<c?"SLIDE":"REST":"AIR"}}function $8(i,e){for(let t of Object.values(i.surfaces)){let n=e?t.userData.crashGeometry:t.userData.rideGeometry;n&&t.geometry!==n&&(t.geometry=n,t.updateMorphTargets(),e||i.weights.forEach((r,s)=>{s<t.morphTargetInfluences.length&&(t.morphTargetInfluences[s]=r)}))}}function J8(i){return Ba(i).weights}var b3=new WeakSet;async function K8(i){let e=i.human;if(b3.has(e.surfaces))return;let t=i.renderer,n=new fi;n.fog=i.scene.fog;let r=new At(55,1,.01,20);r.position.set(0,1,4),r.lookAt(0,1,0);let s=new Bt(32,32),a=t.getRenderTarget();try{for(let o of[e.surfaces]){n.clear();for(let l of Object.values(o)){let c=new ht(l.userData.crashGeometry,l.material);c.frustumCulled=!1,n.add(c)}t.compileAsync&&await t.compileAsync(n,r,i.scene),t.setRenderTarget(s),t.render(n,r)}}finally{t.setRenderTarget(a),s.dispose()}b3.add(e.surfaces)}var On={roadShadowData:{value:null},roadShadowGrid:{value:null},roadShadowGridInfo:{value:new at},roadShadowTextureSize:{value:new at},roadShadowsReady:{value:0}};function Q8(i){let e=[],t=[];i.scene.updateMatrixWorld(!0);function n(d,S,v,_,C,w=0){let E=new mt(S.clone(),v.clone()).applyMatrix4(d),R=d.clone().invert(),M=E.getCenter(new P);e.push({matrix:d,inv:R,lo:S,hi:v,type:_,bounds:E,center:M,name:C,softHeight:w}),t.push(C)}function r(d,S=0){d.geometry.computeBoundingBox();let v=d.geometry.boundingBox;n(d.matrixWorld,v.min,v.max,S,d.name||d.geometry.type)}function s(d,S,v,_,C=0){let w=new Ke().compose(d,new hn().setFromAxisAngle(new P(0,1,0),v),new P(1,1,1));n(w,S.clone().multiplyScalar(-.5),S.clone().multiplyScalar(.5),C,_)}for(let d of i.site.children){let S=d.userData.assetKind;if(!S)continue;let v=new mt().setFromObject(d),_=v.getCenter(new P),C=v.getSize(new P);if(S!=="water_manhole_cover"){if(S==="fire_hydrant"){let w=[];d.traverse(M=>{if(!M.isMesh)return;let b=M.geometry.attributes.position;for(let I=0;I<b.count;I++)w.push(new P().fromBufferAttribute(b,I))});let E=new mt().setFromPoints(w),R=E.max.y-E.min.y;for(let M=0;M<8;M++){let b=E.min.y+R*M/8,I=b+R/8,U=new mt;for(let O=0;O<w.length;O+=3)for(let V=0;V<3;V++){let H=w[O+V],G=w[O+(V+1)%3];H.y>=b&&H.y<=I&&U.expandByPoint(H);for(let j of[b,I])(H.y-j)*(G.y-j)<0&&U.expandByPoint(H.clone().lerp(G,(j-H.y)/(G.y-H.y)))}U.isEmpty()||(U.min.y=b,U.max.y=I,n(d.matrixWorld,U.min,U.max,1,"Hydrant fitted band",R*d.scale.y))}continue}if(S==="utility_box_02"){let w=new mt;d.traverse(E=>{E.isMesh&&(E.geometry.computeBoundingBox(),w.union(E.geometry.boundingBox))}),n(d.matrixWorld,w.min,w.max,0,"Utility cabinet")}}}for(let d of i.streetlights??[])s(d.position.clone().add(new P(0,2.1,0)),new P(.16,4.2,.16),0,"Lamp post",1),s(d.position.clone().add(new P(0,.12,0)),new P(.44,.24,.44),0,"Lamp base",1);i.detailRoot.traverse(d=>{if(!(!d.isMesh||d.userData.surfaceMark||d.name==="Barrier ground contact")){if(d.geometry.type==="ExtrudeGeometry"){r(d,3);return}if(!d.name.startsWith("Chamfered")){if(d.geometry.type==="SphereGeometry"||d.geometry.type==="IcosahedronGeometry"){r(d,2);return}if(d.geometry.type==="CylinderGeometry"){r(d,1);return}if(d.name==="Accumulated construction grit"){r(d,2);return}r(d)}}});for(let d of i.site.children)d.name.startsWith("Construction spoil pile")&&r(d,2);for(let d of i.contactAudit?.cabinets??[])s(new P(d.x,d.padTop-.055,d.z),new P(1.2,.11,.72),0,"Utility footing");let a=16,o=new mt;for(let d of e)o.union(d.bounds);o.expandByScalar(42);let l=Math.floor(o.min.x/a)*a,c=Math.floor(o.min.z/a)*a,h=Math.ceil((o.max.x-l)/a),u=Math.ceil((o.max.z-c)/a),f=Array.from({length:h*u},()=>[]);e.forEach((d,S)=>{let v=Math.min(40,Math.max(2,(d.bounds.max.y-d.bounds.min.y)*28)),_=Math.max(0,Math.floor((d.bounds.min.x-v-l)/a)),C=Math.min(h-1,Math.floor((d.bounds.max.x+v-l)/a)),w=Math.max(0,Math.floor((d.bounds.min.z-v-c)/a)),E=Math.min(u-1,Math.floor((d.bounds.max.z+v-c)/a));for(let R=w;R<=E;R++)for(let M=_;M<=C;M++)f[R*h+M].push(S)});let p=Math.max(...f.map(d=>d.length));if(p>192)throw Error("Road shadow spatial cell exceeds budget");let g=new Float32Array((p+1)*f.length*4);f.forEach((d,S)=>{g[S*(p+1)*4]=d.length,d.forEach((v,_)=>g[(S*(p+1)+_+1)*4]=v)});let x=new Float32Array(e.length*6*4);e.forEach((d,S)=>{let v=S*24,_=d.inv.elements;x.set([d.center.x,d.center.y,d.center.z,d.bounds.getSize(new P).length()/2],v),x.set([_[0],_[4],_[8],_[12]],v+4),x.set([_[1],_[5],_[9],_[13]],v+8),x.set([_[2],_[6],_[10],_[14]],v+12),x.set([...d.lo.toArray(),d.type],v+16),x.set([...d.hi.toArray(),d.softHeight],v+20)});function m(d,S,v){let _=new sr(d,S,v,kt,Jt);return _.needsUpdate=!0,_}On.roadShadowData.value?.dispose(),On.roadShadowGrid.value?.dispose(),On.roadShadowData.value=m(x,6,e.length),On.roadShadowGrid.value=m(g,p+1,f.length),On.roadShadowGridInfo.value.set(l,c,h,u),On.roadShadowTextureSize.value.set(p+1,f.length,e.length,a),On.roadShadowsReady.value=1,i.roadShadowAudit={primitives:e.length,maxCellCandidates:p,textureBytes:x.byteLength+g.byteLength,types:t.reduce((d,S)=>(d[S]=(d[S]||0)+1,d),{})}}var T3=`
uniform sampler2D roadShadowData;uniform sampler2D roadShadowGrid;uniform vec4 roadShadowGridInfo;uniform vec4 roadShadowTextureSize;uniform float roadShadowsReady;
vec4 roadData(float id,float col){return texture2D(roadShadowData,vec2((col+.5)/6.,(id+.5)/roadShadowTextureSize.z));}
bool roadBox(vec3 o,vec3 d,vec3 lo,vec3 hi,float reach){vec3 sd=mix(vec3(-1.),vec3(1.),step(vec3(0.),d))*max(abs(d),vec3(.00001));vec3 a=(lo-o)/sd,b=(hi-o)/sd,mn=min(a,b),mx=max(a,b);float entry=max(max(mn.x,mn.y),mn.z),leave=min(min(mx.x,mx.y),mx.z);return leave>max(.009,entry)&&entry<reach;}
float roadOcclusion(vec3 p,vec3 direction,float reach){
 if(roadShadowsReady<.5)return 0.;vec2 cell=floor((p.xz-roadShadowGridInfo.xy)/roadShadowTextureSize.w);if(min(cell.x,cell.y)<0.||cell.x>=roadShadowGridInfo.z||cell.y>=roadShadowGridInfo.w)return 0.;float row=cell.y*roadShadowGridInfo.z+cell.x;float count=texture2D(roadShadowGrid,vec2(.5/roadShadowTextureSize.x,(row+.5)/roadShadowTextureSize.y)).r;
 for(int i=0;i<192;i++){if(float(i)>=count)break;float id=texture2D(roadShadowGrid,vec2((float(i)+1.5)/roadShadowTextureSize.x,(row+.5)/roadShadowTextureSize.y)).r;vec4 bound=roadData(id,0.);vec3 delta=bound.xyz-p;float along=dot(delta,direction);if(along< -bound.w||along>reach+bound.w||dot(delta,delta)-along*along>bound.w*bound.w+.01)continue;
 vec4 r0=roadData(id,1.),r1=roadData(id,2.),r2=roadData(id,3.),low=roadData(id,4.),high=roadData(id,5.);vec4 origin=vec4(p+vec3(0.,.004,0.)+direction*.003,1.);vec3 o=vec3(dot(r0,origin),dot(r1,origin),dot(r2,origin)),d=vec3(dot(r0.xyz,direction),dot(r1.xyz,direction),dot(r2.xyz,direction));
 if(!roadBox(o,d,low.xyz,high.xyz,reach))continue;
 if(low.w>2.5){if(roadBox(o,d,vec3(-.192,-.095,0.),vec3(-.156,.095,.192),reach)||roadBox(o,d,vec3(-.034,-.095,0.),vec3(.034,.095,.192),reach)||roadBox(o,d,vec3(.156,-.095,0.),vec3(.192,.095,.192),reach)||roadBox(o,d,vec3(-.192,-.095,0.),vec3(.192,-.055,.192),reach)||roadBox(o,d,vec3(-.192,.055,0.),vec3(.192,.095,.192),reach))return 1.;continue;}
 if(low.w>.5){vec3 center=(low.xyz+high.xyz)*.5,radius=max((high.xyz-low.xyz)*.5,vec3(.001)),q=(o-center)/radius,v=d/radius;
 if(low.w<1.5){float aa=dot(v.xz,v.xz),bb=dot(q.xz,v.xz),cc=dot(q.xz,q.xz)-1.;float enter=-1e6,leave=1e6;if(aa<.000001){if(cc>0.)continue;}else{float disc=bb*bb-aa*cc;if(disc<0.)continue;enter=(-bb-sqrt(disc))/aa;leave=(-bb+sqrt(disc))/aa;}if(abs(v.y)<.000001){if(abs(q.y)>1.)continue;}else{float t0=(-1.-q.y)/v.y,t1=(1.-q.y)/v.y;enter=max(enter,min(t0,t1));leave=min(leave,max(t0,t1));}if(leave<=max(.009,enter)||enter>=reach)continue;
 }else{float aa=dot(v,v),bb=dot(q,v),cc=dot(q,q)-1.,disc=bb*bb-aa*cc;if(disc<0.)continue;float t=(-bb-sqrt(disc))/max(aa,.00001);if(t<.004)t=(-bb+sqrt(disc))/max(aa,.00001);if(t<.004||t>reach)continue;}}

 // Keep contact anchored; distant hydrant projections lose contrast instead of a solid black cutout.
 return high.w>0.?.65*(1.-smoothstep(high.w*.5,high.w*3.,length(p.xz-bound.xz))):1.;
 }return 0.;
}
`;var yr={illustrationExperiment:{value:1},subjectIntegration:{value:1},illustrationNight:{value:0},illustrationSun:{value:null}};var ys=new P(-.68,.42,-.6).normalize(),ei={shadowImage:{value:null},shadowMatrix:{value:new Ke},shadowReady:{value:0},shadowSelection:{value:0},lampPositions:{value:Array.from({length:4},()=>new P(0,-1e3,0))}},w3=class{constructor(){this.target=new Bt(512,512,{depthBuffer:!0}),this.scene=new fi,this.scene.background=new ze(0),this.camera=new _i(-12,12,12,-12,.1,80),this.links=[],this.material=new tn({color:16777215,side:Ut}),this.center=new P,this.clear=new ze,ei.shadowImage.value=this.target.texture}rebuild(e){for(let n of this.cutoutMaterials??[])n.dispose();this.cutoutMaterials=[],this.scene.clear(),this.links=[];let t=e.staging?.visible?[e.car,...Object.values(e.people),e.displayBoard]:[e.car,e.human,e.board];for(let n of t.filter(Boolean))n.traverseVisible(r=>{if(!r.isMesh||!r.visible||r.material.transparent||r.userData.memoryCaster===!1)return;let s=this.material;r.material.alphaTest&&r.material.map&&(s=new tn({color:16777215,map:r.material.map,alphaTest:r.material.alphaTest,side:Ut}),s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=vec3(1.);
#include <opaque_fragment>`)},this.cutoutMaterials.push(s)),r.userData.installReachShadow&&(s=s.clone(),r.userData.installReachShadow(s),this.cutoutMaterials.push(s));let a=new ht(r.geometry,s);a.matrixAutoUpdate=!1,a.frustumCulled=!1,this.scene.add(a),this.links.push([r,a])});if(this.rider=e.human.name,this.selection=!!e.staging?.visible,this.selectionBoard=e.displayBoard,this.menuRider=e.chosen?.rider,this.menuBounds=new mt,this.selection)for(let[n]of this.links)n.updateWorldMatrix(!0,!1),n.geometry.boundingBox||n.geometry.computeBoundingBox(),this.menuBounds.union(n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld))}render(e){let t=this.rider!==e.human.name||this.selection!==!!e.staging?.visible||this.selectionBoard!==e.displayBoard||this.menuRider!==e.chosen?.rider;if(!t&&e.staging?.visible&&e.menuTime-(this.lastMenuShadow??-1)<.1)return;e.staging?.visible&&(this.lastMenuShadow=e.menuTime),t&&this.rebuild(e);for(let a of[e.car,e.rider,e.board,...e.staging?.visible?[e.staging]:[]])a.updateWorldMatrix(!0,!0);for(let[a,o]of this.links){o.visible=!0;for(let l=a;l;l=l.parent)if(!l.visible){o.visible=!1;break}o.geometry!==a.geometry&&(o.geometry=a.geometry,o.updateMorphTargets()),o.matrix.copy(a.matrixWorld),a.morphTargetInfluences&&(o.morphTargetInfluences=a.morphTargetInfluences)}if(this.center.copy(e.car.position).lerp(e.staging?.visible?e.people[e.chosen.rider].position:e.rider.position,.5),this.camera.position.copy(this.center).addScaledVector(ys,35),this.camera.lookAt(this.center),this.camera.updateMatrixWorld(!0),ei.shadowSelection.value=this.selection?1:0,this.selection&&!this.menuBounds.isEmpty()){let a=this.menuBounds,o=new mt;for(let l of[a.min.x,a.max.x])for(let c of[a.min.y,a.max.y])for(let h of[a.min.z,a.max.z])o.expandByPoint(new P(l,c,h).applyMatrix4(this.camera.matrixWorldInverse));this.camera.left=o.min.x-.7,this.camera.right=o.max.x+.7,this.camera.bottom=o.min.y-.35,this.camera.top=o.max.y+.35}else this.camera.left=this.camera.bottom=-12,this.camera.right=this.camera.top=12;this.camera.updateProjectionMatrix(),ei.shadowMatrix.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse);let n=e.renderer,r=n.getRenderTarget();n.getClearColor(this.clear);let s=n.getClearAlpha();n.setRenderTarget(this.target),n.setClearColor(0,1),n.clear(),n.render(this.scene,this.camera),n.setRenderTarget(r),n.setClearColor(this.clear,s),ei.shadowReady.value=1}};var rn={eveningCloudTime:{value:0},eveningNight:{value:0},eveningSun:{value:ys},eveningDirect:{value:1},eveningLamp:{value:.3},eveningCar:{value:new P},eveningForward:{value:new P}},Mr=(i,e,t)=>{let n=f1.clamp((t-i)/(e-i),0,1);return n*n*(3-2*n)};function s6(i,e){if(!i.rope.material.userData.eveningRope){let a=i.rope.material;a.userData.eveningRope=!0,a.customProgramCacheKey=()=>"evening-rope-7",a.onBeforeCompile=o=>{Object.assign(o.uniforms,rn,ei),o.vertexShader=`varying vec3 ropeWorld;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 ropeWorld=(modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=`varying vec3 ropeWorld;uniform float eveningNight;uniform vec3 lampPositions[4];
`+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float ropeLamp=0.;for(int i=0;i<4;i++){float d=distance(ropeWorld,lampPositions[i]);ropeLamp=max(ropeLamp,.40*(1.-smoothstep(2.,9.,d)));}
    diffuseColor.rgb*=mix(vec3(1.),vec3(.095,.11,.14)+vec3(1.,.76,.44)*ropeLamp,eveningNight);
   `)},a.needsUpdate=!0}rn.eveningCloudTime.value=e.seconds;let t=e.sun,n=Mr(2,17,-t.altitude);yr.illustrationNight.value=n,yr.illustrationSun.value=ys,rn.eveningNight.value=n,rn.eveningDirect.value=1-Mr(-1,3,-t.altitude),rn.eveningLamp.value=.3+.7*Mr(-2,7,-t.altitude),ys.set(t.x,t.y,t.z),rn.eveningCar.value.copy(i.car.position),rn.eveningForward.value.set(0,0,-1).applyQuaternion(i.car.quaternion);for(let a of i.streetlights??[])a.traverse(o=>{o.isSprite&&(o.material.opacity=.35+.65*rn.eveningLamp.value)});Object.assign(i.sky.material.uniforms,yr),i.sky.material.uniforms.eveningSun=rn.eveningSun,i.sky.material.uniforms.eveningNight=rn.eveningNight;let r=Mr(0,6,t.altitude),s=Mr(2,7,-t.altitude)*(1-Mr(10,18,-t.altitude));i.scene.fog.color.set("#937d94").lerp(new ze("#a08b71"),r*.55).lerp(new ze("#435d91"),s*.65).lerp(new ze("#080e18"),n),i.memoryAir&&i.memoryAir.value.copy(i.scene.fog.color)}var a6=`uniform float illustrationExperiment;uniform float eveningCloudTime;uniform sampler2D paintedSky;uniform vec3 eveningSun;uniform float eveningNight;varying vec3 vWorld;
float skyHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float skyNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(skyHash(i),skyHash(i+vec2(1,0)),f.x),mix(skyHash(i+vec2(0,1)),skyHash(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec3 v=normalize(vWorld);float u=abs(atan(v.z,v.x))/3.14159265;
 vec3 paint=texture2D(paintedSky,vec2(u,clamp(v.y*1.8+.10,0.,1.))).rgb;
 float clouds=1.-smoothstep(.17,.53,dot(paint,vec3(.299,.587,.114)));
 float horizon=pow(1.-clamp(v.y,0.,1.),3.);
 float west=pow(max(0.,dot(normalize(v.xz),normalize(eveningSun.xz))),5.);
 float afterglow=1.-smoothstep(.025,.19,-eveningSun.y);
 vec3 top=mix(vec3(.19,.24,.40),vec3(.0007,.0013,.0025),eveningNight);
 vec3 base=mix(vec3(.39,.36,.49),vec3(.002,.0035,.006),eveningNight);
 vec3 c=mix(top,base,horizon);
 c=mix(c,vec3(.94,.36,.13),horizon*west*afterglow*.86);
 float pink=exp(-pow((v.y-.09)*14.,2.))*(1.-west)*afterglow;
 c+=vec3(.10,.025,.035)*pink;
 vec3 cloud=mix(vec3(.16,.17,.27),vec3(.00015,.0003,.0007),eveningNight);
 cloud+=vec3(.28,.085,.032)*west*horizon*afterglow;
 c=mix(c,cloud,clouds*.88);
 // Keep the original painted color variation, not only its flattened luminance mask.
 float sunward=smoothstep(-.65,.8,dot(normalize(v.xz),normalize(eveningSun.xz)));
 vec3 original=paint*mix(vec3(.58,.66,1.08),vec3(1.13,.95,.90),sunward);
 float originalLuma=dot(original,vec3(.299,.587,.114));
 original=max(vec3(0.),mix(vec3(originalLuma),original,1.19));
 c=mix(c,original,afterglow*(1.-eveningNight)*.88);

 // Sparse higher cloud veil sits behind the painted low cloud masses.
 vec2 highUV=vec2(v.x*8.+v.z*3.,v.y*27.+v.z*4.)+vec2(eveningCloudTime*.0007,0.);
 float highNoise=.7*skyNoise(highUV)+.3*skyNoise(highUV*2.1);
 float wisps=smoothstep(.56,.75,highNoise)*smoothstep(.07,.35,v.y);
 vec3 highTint=mix(vec3(.32,.37,.52),vec3(.75,.47,.32),sunward*afterglow);
 c=mix(c,highTint,wisps*(1.-clouds)*.17*(1.-eveningNight));
 float distanceVeil=exp(-max(0.,v.y)*17.)*(.3+.7*west)*afterglow;
 c=mix(c,vec3(.73,.43,.32),distanceVeil*.065*(1.-clouds*.7));
 c*=1.-clouds*.025*(1.-eveningNight);
 // Relight existing cloud masses, retaining their authored edges and color detail.
 vec3 duskCloud=c*mix(vec3(.91,.97,1.08),vec3(1.055,1.025,.98),sunward*(1.-clouds*.5));
 c=mix(c,duskCloud,illustrationExperiment*(1.-eveningNight));
 // Smooth overlapping color phases tied to the physical sun elevation.
 float gold=smoothstep(0.,.105,eveningSun.y);
 float rose=(1.-gold)*(1.-smoothstep(.06,.15,-eveningSun.y));
 float blue=smoothstep(.035,.12,-eveningSun.y)*(1.-smoothstep(.20,.31,-eveningSun.y));
 c*=mix(vec3(1.),vec3(1.09,1.21,.76),gold);
 c*=mix(vec3(1.),vec3(1.10,.88,1.12),rose*.7);
 c*=mix(vec3(1.),vec3(.73,.92,1.28),blue*.8);
 float sun=1.-smoothstep(.006,.013,distance(v,normalize(eveningSun)));
 c+=vec3(1.,.57,.22)*sun*smoothstep(-.012,.012,eveningSun.y)*(1.-clouds);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;var E3=`
uniform float illustrationExperiment;uniform float illustrationNight;
vec3 memoryAirColor(vec3 base,float d){
 vec3 original=base*mix(vec3(.65,.74,1.02),vec3(1.17,.97,1.05),smoothstep(65.,390.,d));
 // A continuous cool distance ramp; preserve the original full-night darkness.
 vec3 layered=base*mix(vec3(.82,.88,1.06),vec3(.75,.86,1.22),smoothstep(45.,280.,d));
 return mix(original,layered,illustrationExperiment*(1.-illustrationNight));
}
float memoryAirAmount(float d){float original=min(.86,1.-exp(-pow(max(d-10.,0.)*.0045,1.55)));
 float layered=.22*smoothstep(20.,85.,d)+.37*smoothstep(65.,210.,d)+.24*smoothstep(170.,430.,d);
 return mix(original,layered,illustrationExperiment*(1.-illustrationNight));}
`;var Ii,A3;function p6(i){A3=i}async function m6(){Ii=await new xi().loadAsync("../shared/p46-a2d5604a688af572.jpg"),Ii.wrapS=Ii.wrapT=Yn,Ii.colorSpace=Kt,Ii.anisotropy=4}var c7=`
float phash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float pnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(phash(i),phash(i+vec2(1,0)),f.x),mix(phash(i+vec2(0,1)),phash(i+vec2(1,1)),f.x),f.y);}
float pigment(vec2 p){return .57*pnoise(p)+.28*pnoise(p*2.13)+.15*pnoise(p*5.7);}
`;function C3(i,{ground:e=!1,earth:t=!1,roof:n=!1,architecture:r=!1,glass:s=!1,car:a=!1,road:o=!1,human:l=!1,blackCar:c=!1,concrete:h=!1}={}){let u=new tn({color:i,side:Ut});return u.customProgramCacheKey=()=>JSON.stringify({ground:e,earth:t,roof:n,architecture:r,glass:s,car:a,road:o,human:l,blackCar:c,concrete:h}),u.onBeforeCompile=f=>{f.uniforms.brushAtlas={value:Ii},Object.assign(f.uniforms,ei,rn,yr,On),f.uniforms.reflectionSky={value:A3??Ii},f.vertexShader=`varying vec3 pl;varying vec3 pw;varying vec3 pn;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pl=position;pw=(modelMatrix*vec4(position,1.)).xyz;pn=normalize(mat3(modelMatrix)*normal);`),l&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING ) || defined ( USE_MORPHNORMALS )"),f.vertexShader=f.vertexShader.replace("#include <morphtarget_vertex>",`#include <morphtarget_vertex>
   pw=(modelMatrix*vec4(transformed,1.)).xyz;
   #ifdef USE_MORPHNORMALS
   pn=normalize(mat3(modelMatrix)*objectNormal);
   #endif
  `)),f.vertexShader=f.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
   #ifdef USE_SKINNING
   mat4 paintedSkin=skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW;
   pn=normalize(mat3(modelMatrix)*mat3(bindMatrixInverse*paintedSkin*bindMatrix)*normal);
   pw=(modelMatrix*vec4(transformed,1.)).xyz;
   #endif
  `),f.fragmentShader=`uniform float subjectIntegration;uniform vec3 eveningCar;uniform vec3 eveningForward;uniform float eveningNight;uniform float eveningDirect;uniform float eveningLamp;uniform vec3 eveningSun;uniform sampler2D shadowImage;uniform mat4 shadowMatrix;uniform float shadowReady;uniform float shadowSelection;uniform vec3 lampPositions[4];uniform sampler2D brushAtlas;uniform sampler2D reflectionSky;varying vec3 pl;varying vec3 pw;varying vec3 pn;
`+c7+E3+T3+f.fragmentShader,f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec3 paintedAlbedo=diffuseColor.rgb;
   vec3 lightNormal=normalize(pn)*(gl_FrontFacing?1.:-1.);
   float dist=distance(cameraPosition,pw);
   vec2 uv=${o?"pw.xz":"abs(pn.y)>.5?pl.xz:vec2(pl.x+pl.z,pl.y)"};
   float broad=pigment(uv*.32);
   float brush=texture2D(brushAtlas,uv*${e?".065":".27"}).r;
   float scumble=texture2D(brushAtlas,uv*${e?".18":".73"}+vec2(.37,.19)).r;
   float grain=phash(floor(uv*95.));
   float detail=1.-smoothstep(12.,90.,dist);
   float surfaceResponse=1.;
   ${o?"diffuseColor.rgb*=mix(vec3(1.),vec3(1.12,1.06,.84),illustrationExperiment*(1.-eveningNight));":""}
   ${o?`float aggregate=pnoise(pw.xz*44.);float aggregateFade=1.-smoothstep(.35,1.5,length(fwidth(pw.xz*44.)));
   diffuseColor.rgb*=.91+(aggregate-.5)*.24*aggregateFade;
   surfaceResponse=.76+(aggregate-.5)*.20*aggregateFade;`:""}
   ${h?`float chalk=pigment(pw.xz*2.5+pw.y);float pores=pnoise(pw.xz*67.+pw.y*11.);
   float poreFade=1.-smoothstep(.35,1.5,length(fwidth(pw.xz*67.)));
   diffuseColor.rgb*=.98+(chalk-.5)*.10-(1.-smoothstep(.24,.34,pores))*.07*poreFade;
   surfaceResponse=1.15+(chalk-.5)*.12;`:""}
   float facing=smoothstep(-.5,.8,dot(${o?"vec3(0.,1.,0.)":"normalize(pn)"},normalize(eveningSun)));
   diffuseColor.rgb*=.76+facing*.24+(broad-.5)*${e?".46":".33"}+(brush-.5)*${e?".62":".68"}*(.35+.65*detail)+(scumble-.5)*.18*detail+(grain-.5)*.07*detail;
   ${t?`vec2 drift=pw.xz+vec2(pigment(pw.xz*.12),pigment(pw.zx*.11))*4.;
   float deposit=pigment(drift*.18),edge=pigment(drift*1.7),clods=pnoise(drift*vec2(1.7,2.9));
   float dust=smoothstep(.47,.56,deposit+(edge-.5)*.19);
   float damp=1.-smoothstep(.39,.47,pigment(drift*.36)+(edge-.5)*.22);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.31,.19),dust*.52);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.075,.047),damp*.58);
   float broken=smoothstep(.58,.69,clods+(scumble-.5)*.20)*(1.-dust*.65);
   diffuseColor.rgb*=1.-broken*.28*(.35+.65*detail);
   float straw=smoothstep(.61,.73,pigment(drift*vec2(.8,3.7))+(brush-.5)*.19);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.26,.145),straw*.29*detail);`:""}
   float plane=smoothstep(.32,.62,facing+(brush-.5)*.7);
   vec3 planeTint=mix(vec3(.66,.72,.94),vec3(1.06,.91,.76),plane);
   vec3 duskPlane=mix(vec3(.76,.82,.96),vec3(1.10,.98,.85),smoothstep(.08,.92,facing));
   planeTint=mix(planeTint,duskPlane,illustrationExperiment*(1.-eveningNight)*eveningDirect);
   diffuseColor.rgb*=mix(vec3(1.),planeTint,${l||a||s?".68":"1."});
   diffuseColor.rgb+=vec3(.018,.014,.032)*(1.-plane);
   ${r?"diffuseColor.rgb*=.71;":""}
   ${s?"diffuseColor.rgb=mix(vec3(.035,.055,.085),vec3(.12,.10,.12),smoothstep(1.1,1.65,pl.y));diffuseColor.rgb+=vec3(.040,.018,.010)*exp(-pow((pl.y-1.30)*9.,2.))*(.45+brush);":""}
   ${(a||s)&&!c?`vec3 reflected=reflect(normalize(pw-cameraPosition),normalize(pn));vec3 skyPaint=texture2D(reflectionSky,vec2(abs(atan(reflected.z,reflected.x))/3.14159265,clamp(reflected.y*1.8+.1,0.,1.))).rgb;float fresnel=pow(1.-abs(dot(normalize(pn),normalize(cameraPosition-pw))),2.);diffuseColor.rgb=mix(diffuseColor.rgb,skyPaint*.34,${s?".24+fresnel*.18":".06+fresnel*.13"});`:""}
   ${c?`// Black enamel stays neutral between sharply bounded reflected sky shapes.
   vec3 enamelN=normalize(pn),enamelV=normalize(cameraPosition-pw);
   vec3 enamelR=reflect(-enamelV,enamelN);
   vec3 enamelSky=texture2D(reflectionSky,vec2(abs(atan(enamelR.z,enamelR.x))/3.14159265,clamp(enamelR.y*1.8+.10,0.,1.))).rgb;
   float enamelLuma=dot(enamelSky,vec3(.299,.587,.114));
   float enamelEdge=pow(1.-abs(dot(enamelN,enamelV)),3.);
   float skyBand=smoothstep(.08,.18,enamelR.y)*(1.-smoothstep(.54,.68,enamelR.y));
   float brightCloud=smoothstep(.24,.38,enamelLuma);
   float castReflection=skyBand*brightCloud*smoothstep(.08,.26,abs(enamelN.y)+enamelEdge);
   ${c==="body"?`// Wider, quieter reflected sky shapes; retain neutral black between them.
   float broadReflection=smoothstep(-.22,.32,enamelR.y)*(1.-smoothstep(.48,.92,enamelR.y));
   broadReflection*=smoothstep(.08,.46,enamelLuma)*smoothstep(.0,.48,abs(enamelN.y)+enamelEdge);
   castReflection=mix(castReflection,broadReflection*.20,subjectIntegration*(1.-eveningNight));`:""}
   vec3 enamelBase=${c!=="body"?"vec3(.0045,.0048,.0052)":"vec3(.0025,.0028,.0032)"};
   ${c==="cladding"?`// The existing lower-panel material defines the factory body/trim break.
   enamelBase=mix(enamelBase,vec3(.016,.017,.018),subjectIntegration);`:""}
   diffuseColor.rgb=enamelBase*(.90+.10*plane);
   diffuseColor.rgb+=enamelSky*castReflection*${c==="body"?".17":".018"};
   diffuseColor.rgb+=vec3(.009,.010,.011)*smoothstep(.40,.70,enamelEdge);
   `:""}
   ${l?"diffuseColor.rgb*=.64+facing*.56;diffuseColor.rgb+=vec3(.030,.014,.006)*pow(max(0.,dot(normalize(pn),normalize(eveningSun))),2.)*eveningDirect;":""}
   ${e||h?`vec4 sc=shadowMatrix*vec4(pw,1.);vec2 su=sc.xy/sc.w*.5+.5;
   float shadowStep=mix(.0029,.0015,shadowSelection);float inShadow=0.;if(shadowReady>.5&&min(su.x,su.y)>.008&&max(su.x,su.y)<.992){
    inShadow=texture2D(shadowImage,su).r*.28;
    inShadow+=texture2D(shadowImage,su+vec2(shadowStep,0.)).r*.18;
    inShadow+=texture2D(shadowImage,su-vec2(shadowStep,0.)).r*.18;
    inShadow+=texture2D(shadowImage,su+vec2(0.,shadowStep)).r*.18;
    inShadow+=texture2D(shadowImage,su-vec2(0.,shadowStep)).r*.18;
   }diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.53,.60,.81),vec3(.25,.32,.48),shadowSelection),inShadow*(.85+brush*.15)*eveningDirect${e?"":"*shadowSelection"});`:""}
   diffuseColor.rgb*=mix(vec3(1.),vec3(.026,.041,.067),eveningNight);
   ${e||l||a||r?`for(int li=0;li<4;li++){
    vec3 delta=lampPositions[li]-pw;float radius=length(delta.xz);float pool=pow(1.-smoothstep(1.,8.5,radius),2.);
    float lampFace=max(0.,dot(lightNormal,normalize(delta)));
    float attenuation=pool*min(1.,22./max(1.,dot(delta,delta)))*lampFace;
    diffuseColor.rgb+=vec3(.15,.064,.017)*attenuation*surfaceResponse*(.70+brush*.30)*eveningLamp*(1.+2.*eveningNight);
   }`:""}
   ${e||r?`vec2 beamDelta=pw.xz-eveningCar.xz;float along=dot(beamDelta,normalize(eveningForward.xz));
   float across=abs(beamDelta.x*eveningForward.z-beamDelta.y*eveningForward.x);
   float beamWidth=1.0+max(0.,along)*.13;
   float beamShape=min(1.,exp(-2.*pow((across-.65)/beamWidth,2.))+exp(-2.*pow((across+.65)/beamWidth,2.)));
   float beam=smoothstep(1.9,3.,along)*(1.-smoothstep(18.,32.,along))*exp(-max(0.,along-3.)/13.)*beamShape;
   diffuseColor.rgb+=vec3(.24,.18,.095)*beam*surfaceResponse*eveningLamp*(.25+.75*max(0.,lightNormal.y));`:""}
   ${l?`// Headlights illuminate the actual fabric/skin color, with a soft vertical beam.
   vec2 personDelta=pw.xz-eveningCar.xz;
   float personAlong=dot(personDelta,normalize(eveningForward.xz));
   float personAcross=abs(personDelta.x*eveningForward.z-personDelta.y*eveningForward.x);
   float personWidth=1.15+max(0.,personAlong)*.19;
   float personBeam=smoothstep(1.8,2.7,personAlong)*(1.-smoothstep(15.,26.,personAlong));
   personBeam*=exp(-pow(personAcross/personWidth,2.))*exp(-max(0.,personAlong-3.)/15.);
   personBeam*=1.-smoothstep(.9,2.9,pw.y-eveningCar.y);
   vec3 headlightDelta=eveningCar+vec3(0.,.65,0.)+eveningForward*2.-pw;
   float personFace=.16+.84*max(0.,dot(lightNormal,normalize(headlightDelta)));
   vec3 humanHeadlight=paintedAlbedo*vec3(1.,.86,.67)*personBeam*personFace*eveningNight*1.6;
   diffuseColor.rgb+=humanHeadlight;`:""}
   ${e||l||r?`vec2 tailDelta=pw.xz-eveningCar.xz;float behind=-dot(tailDelta,normalize(eveningForward.xz));
   float tailAcross=abs(tailDelta.x*eveningForward.z-tailDelta.y*eveningForward.x);
   float tailDistance=max(0.,behind-2.35);
   float tailWidth=.85+tailDistance*.20;
   float tailShape=min(1.,exp(-pow((tailAcross-.62)/tailWidth,2.))+exp(-pow((tailAcross+.62)/tailWidth,2.)));
   float tailPool=smoothstep(2.,2.65,behind)*exp(-tailDistance/2.65)*(1.-smoothstep(8.,13.,tailDistance))*tailShape;
   diffuseColor.rgb+=vec3(.18,.007,.002)*tailPool*surfaceResponse*eveningNight;`:""}
   float rim=pow(1.-abs(dot(normalize(cameraPosition-pw),normalize(pn))),3.);
   diffuseColor.rgb+=vec3(.052,.021,.008)*rim*plane*eveningDirect*(.4+brush*.6)*${l||a||s?".52":"1."};

  `),l&&(f.fragmentShader=f.fragmentShader.replace("#include <tonemapping_fragment>",`
   float subjectSun=smoothstep(-.38,.86,dot(lightNormal,normalize(eveningSun)));
   vec3 subjectFill=vec3(.27,.33,.46);
   vec3 subjectKey=vec3(.94,.75,.52)*subjectSun*eveningDirect;
   vec3 subjectLight=paintedAlbedo*(subjectFill+subjectKey);
   // Partial blend retains fabric grain, skin detail and the existing hair sheen.
   gl_FragColor.rgb=mix(gl_FragColor.rgb,subjectLight,.62*subjectIntegration*(1.-eveningNight));
   #include <tonemapping_fragment>
  `)),f.fragmentShader=f.fragmentShader.replace("#include <fog_fragment>",`
   #ifdef USE_FOG
   vec3 air=memoryAirColor(fogColor,dist);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,air,memoryAirAmount(dist));
   float wash=smoothstep(16.,105.,dist)*${n?".48":".15"};
   wash*=mix(1.,.35,illustrationExperiment*(1.-eveningNight));wash*=smoothstep(.25,.8,pigment(pw.xz*.14+pw.y*.12));
   gl_FragColor.rgb=mix(gl_FragColor.rgb,air,wash);
   ${r?"float distant=smoothstep(28.,115.,dist);gl_FragColor.rgb=mix(gl_FragColor.rgb,air,distant*.42);":""}
   #endif
  `),(e||h)&&(f.fragmentShader=f.fragmentShader.replace("diffuseColor.rgb*=mix(vec3(1.),vec3(.026,.041,.067),eveningNight);",`diffuseColor.rgb*=mix(vec3(1.),vec3(.50,.57,.73),(eveningDirect>.001?roadOcclusion(pw,normalize(eveningSun),40.):0.)*eveningDirect);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.026,.041,.067),eveningNight);`),f.fragmentShader=f.fragmentShader.replace("float attenuation=pool*","float attenuation=(pool*eveningLamp>.001?1.-.88*roadOcclusion(pw,normalize(delta),length(delta)):1.)*pool*"),f.fragmentShader=f.fragmentShader.replace("*beam*surfaceResponse","*beam*(1.-.90*(beam*eveningLamp>.001?roadOcclusion(pw,normalize(eveningCar+vec3(0.,.55,0.)-pw),length(eveningCar+vec3(0.,.55,0.)-pw)):0.))*surfaceResponse"),f.fragmentShader=f.fragmentShader.replace("*tailPool*surfaceResponse","*tailPool*(1.-.85*(tailPool*eveningNight>.001?roadOcclusion(pw,normalize(eveningCar+vec3(0.,.55,0.)-pw),length(eveningCar+vec3(0.,.55,0.)-pw)):0.))*surfaceResponse"))},u}var $1={position:[-.5382798,.2477806,.3224943,-.5382798,.840011,.1918086,-.577716,.840011,.1918086,-.577716,.2477806,.3224943,-.6398928,.840011,.1918086,-.8025939,1e-7,.3224943,-1,1e-7,.3224943,-1,0,0,-.8025939,0,0,-1,-1e-7,-.3224943,-.8025939,-1e-7,-.3224943,-.1896957,1e-7,.3224943,-.4150151,0,0,-.1896957,0,0,-.4150151,1e-7,.3224943,-.4150151,-1e-7,-.3224943,-.1896957,-1e-7,-.3224943,-.1006745,.3768928,.2707158,-.5155392,.3768928,.2707158,-.1234151,.2477806,.3224943,-.5155392,.5736516,.1918088,-.4927987,.2477806,.3224943,-.1006745,.5736516,.1918088,-.6398928,.2477806,.3224943,-.6793291,.840011,.1918086,-.6793291,.2477806,.3224943,-1,.5736516,.1918088,-1,.2477805,-1e-7,-1,.2477806,.3224943,-1,1e-7,.3224943,-1,.5736514,-.1918092,-1,.2477803,-.3224944,-1,.5736515,-2e-7,-.6398928,1.1229225,-.1918094,-.577716,1.0618608,-.1918094,-.6398928,1.0618608,-.1918094,-.577716,1.1229225,-.1918094,-.7020697,1.1229225,-.1918094,-.5155392,1.0618608,-.1918094,-.5155392,1.1229225,.1918086,-.577716,1.1229225,.1918086,-.577716,1.0618608,.1918086,-.5155392,1.0618608,.1918086,-.6398928,1.0618608,.1918086,-.6398928,1.1229225,.1918086,-.6398928,.9760657,.1918086,-.577716,.9760657,.1918086,-.5155392,.9760657,.1918086,-.7248102,.2477806,.3224943,-.8025939,1e-7,.3224943,-.7106188,.2267081,.3224943,-1,.2477806,.3224943,-1,1e-7,.3224943,-.6398928,.2477806,.3224943,-.6793291,.2477806,.3224943,0,1.1581623,.1565686,0,1.1581623,-4e-7,-.0436178,1.1581623,.1565686,0,1.1581623,-.1565694,-.0436178,1.1581623,-.1565694,.0436178,1.1581623,-.1565694,.0436178,1.1581623,.1565686,.0436178,1.1581623,-4e-7,-.0436178,1.1581623,-4e-7,-.1006745,1.1581623,.1565686,-.1006745,1.1581623,-.1565694,-.4150151,1e-7,.3224943,-.4927987,.2477806,.3224943,-.5069902,.2267081,.3224943,-.4752063,.0663593,.3224943,-.577716,.2477806,.3224943,-.5382798,.2477806,.3224943,-.0436178,.2477806,.3224943,-.0436178,.840011,.1918086,-.0779339,.840011,.1918086,0,.2477806,.3224943,-.0779339,.2477806,.3224943,-.1309784,.0663296,.3224943,-.1309784,.0663295,-0,0,.0663296,.3224943,-.1309784,.0663294,-.3224943,0,.0663294,-.3224943,.1309784,.0663295,-0,.1309784,.0663296,.3224943,0,.0663295,-0,-.1074072,.2260595,.3224943,-.1896957,1e-7,.3224943,-.1309784,.0663296,.3224943,-.0436178,.2477806,.3224943,-.0779339,.2477806,.3224943,0,.0663296,.3224943,0,.2477806,.3224943,-.1234151,.2477806,.3224943,-.5155392,1.1581623,.1565686,-.577716,1.1581623,-4e-7,-.577716,1.1581623,.1565686,-.1006745,1.1581623,-4e-7,-.5155392,1.1581623,-4e-7,-.5155392,1.1581623,-.1565694,-.5155392,.5736516,.1918088,-.5155392,.7344776,.1918087,-.5155392,.3768928,.2707158,-.7020697,1.0618608,.1918086,-.7020697,1.1229225,.1918086,-.7020697,.9760657,.1918086,-.7020697,.7344776,.1918087,-1,.840011,.1918086,-1,.5736516,.1918088,-.7020697,.5736516,.1918088,-.7248102,.840011,.1918086,-1,.9760659,.1918086,-.6793291,.840011,.1918086,-.7020697,.8627516,.1918086,-1,.5736516,.1918088,-.7020697,.3768928,.2707158,-.7020697,.5736516,.1918088,-1,.2477806,.3224943,-.7248102,.2477806,.3224943,-.8025939,1e-7,.3224943,-.7424026,.0663592,-0,-.7424026,.0663593,.3224943,-.8025939,0,0,-.7424026,.0663591,-.3224943,-1,1.0618609,.1918086,-1,1.1581623,.1565686,-1,1.0618609,-4e-7,-1,1.1229225,.1918086,-1,1.1581623,-4e-7,-.1006745,1.1229225,.1918086,-.0436178,1.0618607,.1918086,-.0436178,1.1229225,.1918086,-.0436178,.9760656,.1918086,0,1.0618607,.1918086,-.1006745,1.0618606,.1918086,-.1006745,.5736516,.1918088,-.1006745,.3768928,.2707158,-.1006745,.7344776,.1918087,0,.840011,.1918086,.0436178,.840011,.1918086,-1,.7749344,.1540069,-1,.5736516,.1918088,-1,.840011,.1918086,-1,.8400109,-3e-7,-1,.7749344,-3e-7,-1,.6544441,.133629,-1,.638728,.154007,-1,.7592184,.1336289,-1,.5736515,-2e-7,-1,.7592184,-3e-7,-.7424026,.0663593,.3224943,-.4752063,.0663593,.3224943,-.577716,.2477806,.3224943,-1,0,0,-1,-1e-7,-.3224943,-.577716,1.1581623,-.1565694,-.6398928,1.1581623,-4e-7,-.4150151,1e-7,.3224943,-.4752063,.0663592,-0,-.4150151,0,0,-.4752063,.0663593,.3224943,-.4752063,.0663591,-.3224943,-.4150151,-1e-7,-.3224943,-.4927987,.840011,.1918086,-.5155392,.8627516,.1918086,-.1234151,.840011,.1918086,-.0779339,.840011,.1918086,-.1006745,.8627516,.1918086,-.1006745,.9760656,.1918086,-.5155392,.7344776,.1918087,-.1006745,.7344776,.1918087,-.577716,.840011,.1918086,-.5382798,.840011,.1918086,-.7424026,.0663593,.3224943,-.4752063,.0663592,-0,-.4752063,.0663593,.3224943,-.7424026,.0663592,-0,-.7424026,.0663591,-.3224943,-.4752063,.0663591,-.3224943,-.0436178,.9760656,-.1918093,-.1006745,1.0618606,-.1918094,-.0436178,1.0618607,-.1918094,-.0436178,.8400108,-.1918093,-.1006745,.8627513,-.1918093,0,.9760656,-.1918093,-.1006745,.9760656,-.1918093,-.0779339,.8400108,-.1918093,-.1234151,.8400108,-.1918093,-.577716,1.1581623,.1565686,-.6398928,1.1581623,-4e-7,-.6398928,1.1581623,.1565686,-.577716,1.1581623,-4e-7,-.7020697,1.1581623,-4e-7,-.7020697,1.1581623,.1565686,-.7020697,.3768928,.2707158,-.7020697,.7344776,.1918087,-.7020697,.5736516,.1918088,-1,1.1581623,-4e-7,-1,1.1581623,.1565686,.1309784,.0663296,.3224943,.0436178,.2477806,.3224943,-.1006745,.9760656,.1918086,-.1006745,.8627516,.1918086,-.0436178,.840011,.1918086,0,.9760656,.1918086,-.0779339,.840011,.1918086,0,.840011,.1918086,.0436178,.840011,.1918086,.0436178,.9760656,.1918086,-.1896957,1e-7,.3224943,-.1309784,.0663295,-0,-.1309784,.0663296,.3224943,-.1896957,0,0,-.1896957,-1e-7,-.3224943,-.1309784,.0663294,-.3224943,-.5155392,.5736516,.1918088,-.1006745,.5736516,.1918088,-.1234151,.2477806,.3224943,-.1074072,.2260595,.3224943,-.0779339,.2477806,.3224943,-.1006745,.3768928,.2707158,-.4927987,.2477806,.3224943,-.5382798,.2477806,.3224943,-.5069902,.2267081,.3224943,-.5155392,.3768928,.2707158,-.7248102,.2477806,.3224943,-.7106188,.2267081,.3224943,-.6793291,.2477806,.3224943,-.7020697,.3768928,.2707158,-.0779339,.840011,.1918086,-.1006745,.3768928,.2707158,-.0779339,.2477806,.3224943,-.1006745,.7344776,.1918087,-.6793291,.840011,.1918086,-.7020697,.3768928,.2707158,-.6793291,.2477806,.3224943,-.7020697,.7344776,.1918087,-.5155392,.3768928,.2707158,-.5382798,.840011,.1918086,-.5382798,.2477806,.3224943,-.5155392,.7344776,.1918087,-.1006745,1.1229225,.1918086,-.0436178,1.1229225,.1918086,-.0436178,1.1581623,.1565686,-.1006745,1.1581623,.1565686,0,1.1581623,.1565686,0,1.1229225,.1918086,-.577716,1.1229225,.1918086,-.5155392,1.1229225,.1918086,-.5155392,1.1581623,.1565686,-.577716,1.1581623,.1565686,-.7020697,1.1229225,.1918086,-.6398928,1.1229225,.1918086,-.6398928,1.1581623,.1565686,-.7020697,1.1581623,.1565686,-1,1.1581623,.1565686,-1,1.1229225,.1918086,-.577716,1.1229225,.1918086,-.577716,1.1581623,.1565686,-.9411056,.6736568,.1204385,-1,.6544441,.133629,-.9411056,.7400056,.1204384,-1,.7592184,.1336289,-1,.7592184,-.1336295,-1,.638728,-2e-7,-1,.6544441,-2e-7,-.9411056,.7400056,.1204384,-.9411056,.6736568,-2e-7,-.9411056,.6736568,.1204385,-.9411056,.7400056,-3e-7,-.9411056,.6736568,-.1204389,-.9411056,.6736568,.1204385,-1,.6544441,-2e-7,-1,.6544441,.133629,-.9411056,.6736568,-2e-7,-.9411056,.6736568,-.1204389,-1,.6544441,-.1336294,-.9411056,.7400056,.1204384,-1,.7592184,-3e-7,-.9411056,.7400056,-3e-7,-1,.7592184,.1336289,-.9411056,.7400056,-.120439,-.9790338,.7295257,.1482481,-.9708712,.7273386,-3e-7,-.9790338,.7295257,-3e-7,-.9708712,.7273386,-.1482487,-.9708712,.7273386,.1482481,-.9790338,.7295257,-.1482487,-.9708712,.7273386,.1482481,-.9648959,.7213632,-3e-7,-.9708712,.7273386,-3e-7,-.9648959,.7213632,.1482481,-.9648959,.7213632,-.1482487,-.9708712,.7273386,-.1482487,-.9648959,.7213632,.1482481,-.9627087,.7132005,-3e-7,-.9648959,.7213632,-3e-7,-.9627087,.7132005,.1482481,-.9627087,.7132005,-.1482487,-.9648959,.7213632,-.1482487,-.9627087,.7132005,.1482481,-.9648959,.7050379,-3e-7,-.9627087,.7132005,-3e-7,-.9648959,.7050379,.1482481,-.9648959,.7050379,-.1482487,-.9627087,.7132005,-.1482487,-.9648959,.7050379,.1482481,-.9708712,.6990624,-3e-7,-.9648959,.7050379,-3e-7,-.9708712,.6990624,.1482481,-.9708712,.6990624,-.1482487,-.9648959,.7050379,-.1482487,-.9708712,.6990624,.1482481,-.9790338,.6968753,-3e-7,-.9708712,.6990624,-3e-7,-.9790338,.6968753,.1482481,-.9790338,.6968753,-.1482487,-.9708712,.6990624,-.1482487,-.9871964,.6990624,.1482481,-.9790338,.6968753,-3e-7,-.9790338,.6968753,.1482481,-.9871964,.6990624,-3e-7,-.9790338,.6968753,-.1482487,-.9931718,.7050379,.1482481,-.9871964,.6990624,-3e-7,-.9871964,.6990624,.1482481,-.9931718,.7050379,-3e-7,-.9871964,.6990624,-.1482487,-.995359,.7132005,.1482481,-.9931718,.7050379,-3e-7,-.9931718,.7050379,.1482481,-.995359,.7132005,-3e-7,-.9931718,.7050379,-.1482487,-.9931718,.7213632,.1482481,-.995359,.7132005,-3e-7,-.995359,.7132005,.1482481,-.9931718,.7213632,-3e-7,-.995359,.7132005,-.1482487,-.9871964,.7273386,.1482481,-.9931718,.7213632,-3e-7,-.9931718,.7213632,.1482481,-.9871964,.7273386,-3e-7,-.9931718,.7213632,-.1482487,-.9790338,.7295257,.1482481,-.9871964,.7273386,-3e-7,-.9871964,.7273386,.1482481,-.9790338,.7295257,-3e-7,-.9871964,.7273386,-.1482487,-1,.9760659,-.1918093,-1,.8400108,-.1918093,-1,.7749344,-.1540075,-1,.9760659,-4e-7,.5382798,.840011,.1918086,.5382798,.2477806,.3224943,.577716,.840011,.1918086,.577716,.2477806,.3224943,.6398928,.840011,.1918086,.8025939,1e-7,.3224943,1,0,0,1,1e-7,.3224943,.8025939,0,0,.8025939,-1e-7,-.3224943,1,-1e-7,-.3224943,.1896957,1e-7,.3224943,.4150151,0,0,.4150151,1e-7,.3224943,.1896957,-1e-7,-.3224943,.4150151,-1e-7,-.3224943,.1896957,0,0,.1006745,.5736516,.1918088,.5155392,.3768928,.2707158,.5155392,.5736516,.1918088,.1234151,.2477806,.3224943,.4927987,.2477806,.3224943,.1006745,.3768928,.2707158,.6398928,.2477806,.3224943,.6793291,.840011,.1918086,.6793291,.2477806,.3224943,1,.5736516,.1918088,1,.2477806,.3224943,1,.2477805,-1e-7,1,.5736515,-2e-7,1,1.1581623,-4e-7,1,1.0618605,-4e-7,1,1.1581623,-.1565695,1,1.1581623,.1565686,1,1.0618605,.1918086,1,.9760654,-.1918093,1,1.0618605,-.1918094,1,1.1229225,-.1918094,.5155392,1.1229225,.1918086,.1006745,1.1229225,.1918086,.1006745,1.0618606,.1918086,.5155392,1.0618606,.1918086,.0436178,1.1229225,.1918086,.0436178,1.0618607,.1918086,.1006745,.9760656,.1918086,.5155392,.9760655,.1918086,1,.2477806,.3224943,.8025939,1e-7,.3224943,1,1e-7,.3224943,.7248102,.2477806,.3224943,.7106188,.2267081,.3224943,.6398928,.2477806,.3224943,.7424026,.0663593,.3224943,.1006745,1.1581623,.1565686,.1006745,1.1581623,-4e-7,.1006745,1.1581623,-.1565694,.5069902,.2267081,.3224943,.4752063,.0663593,.3224943,.577716,.2477806,.3224943,.5382798,.2477806,.3224943,.4150151,1e-7,.3224943,.0436178,.2477806,.3224943,.0779339,.840011,.1918086,.0779339,.2477806,.3224943,.1309784,.0663294,-.3224943,.1896957,1e-7,.3224943,.1074072,.2260595,.3224943,.0779339,.2477806,.3224943,.5155392,1.1581623,.1565686,.577716,1.1581623,-4e-7,.5155392,1.1581623,-4e-7,.4927987,.2477806,.3224943,.1234151,.2477806,.3224943,.1896957,1e-7,.3224943,.1074072,.2260595,.3224943,.5155392,.5736516,.1918088,.5155392,.3768928,.2707158,.5155392,.7344776,.1918087,.577716,1.1229225,.1918086,.5155392,1.0618606,.1918086,.577716,1.0618606,.1918086,.5155392,1.1229225,.1918086,.5155392,.9760655,.1918086,.577716,.9760655,.1918086,1,.840011,.1918086,.7020697,.7344776,.1918087,1,.5736516,.1918088,.7248102,.840011,.1918086,.7020697,.5736516,.1918088,.6793291,.840011,.1918086,.7020697,.9760655,.1918086,.7020697,.8627516,.1918086,1,.5736516,.1918088,.7020697,.3768928,.2707158,1,.2477806,.3224943,.7020697,.5736516,.1918088,.7248102,.2477806,.3224943,.7424026,.0663593,.3224943,.7424026,.0663592,-0,.8025939,1e-7,.3224943,.8025939,0,0,.7424026,.0663591,-.3224943,.8025939,-1e-7,-.3224943,1,.9760654,-4e-7,1,1.1229225,.1918086,-1,1.0618609,-4e-7,-1,1.0618609,-.1918094,-1,1.1581623,-.1565695,-1,1.1581623,-4e-7,-1,1.1229225,-.1918094,.1006745,.5736516,.1918088,.1006745,.7344776,.1918087,.1006745,.3768928,.2707158,1,.6544441,.133629,1,.7749344,.1540069,1,.638728,.154007,1,.638728,-2e-7,1,.6544441,-2e-7,1,.8400109,-3e-7,1,.840011,.1918086,1,.5736516,.1918088,1,.7592184,.1336289,1,.5736515,-2e-7,1,.7749344,-3e-7,.4752063,.0663593,.3224943,.6793291,.2477806,.3224943,1,.2477806,.3224943,1,1e-7,.3224943,1,.2477805,-1e-7,1,0,0,1,.2477803,-.3224944,.577716,1.1581623,.1565686,.6398928,1.1581623,-4e-7,.4150151,1e-7,.3224943,.4752063,.0663592,-0,.4752063,.0663593,.3224943,.4150151,0,0,.6398928,1.1229225,.1918086,.6398928,1.0618606,.1918086,.6398928,.9760655,.1918086,.7424026,.0663593,.3224943,.4752063,.0663593,.3224943,.4752063,.0663592,-0,.7424026,.0663592,-0,.4752063,.0663591,-.3224943,.7424026,.0663591,-.3224943,.6398928,1.0618606,-.1918094,.6398928,1.1229225,-.1918094,.7020697,1.0618606,-.1918094,.7020697,1.1229225,-.1918094,1,1.1229225,-.1918094,1,1.0618605,-.1918094,.6398928,1.1581623,.1565686,.7020697,1.1581623,-4e-7,.7020697,.3768928,.2707158,.7020697,.5736516,.1918088,.7020697,.7344776,.1918087,.577716,.2477806,.3224943,.7020697,1.1581623,.1565686,1,1.1581623,-4e-7,0,1.1229225,.1918086,.1896957,1e-7,.3224943,.1309784,.0663295,-0,.1896957,0,0,.1309784,.0663296,.3224943,.1309784,.0663294,-.3224943,.1896957,-1e-7,-.3224943,.1234151,.840011,.1918086,.1006745,.9760656,.1918086,.1006745,.8627516,.1918086,.0779339,.840011,.1918086,.1006745,.7344776,.1918087,.5155392,.7344776,.1918087,.4927987,.840011,.1918086,.1006745,.5736516,.1918088,.5155392,.5736516,.1918088,.5382798,.840011,.1918086,.1234151,.2477806,.3224943,.0779339,.2477806,.3224943,.1074072,.2260595,.3224943,.1006745,.3768928,.2707158,.5382798,.2477806,.3224943,.4927987,.2477806,.3224943,.5069902,.2267081,.3224943,.5155392,.3768928,.2707158,.7248102,.2477806,.3224943,.6793291,.2477806,.3224943,.7106188,.2267081,.3224943,.7020697,.3768928,.2707158,.5155392,.8627516,.1918086,.577716,.840011,.1918086,.6398928,.840011,.1918086,.1006745,.3768928,.2707158,.0779339,.840011,.1918086,.0779339,.2477806,.3224943,.1006745,.7344776,.1918087,.7020697,.3768928,.2707158,.6793291,.840011,.1918086,.6793291,.2477806,.3224943,.7020697,.7344776,.1918087,.5382798,.840011,.1918086,.5155392,.3768928,.2707158,.5382798,.2477806,.3224943,.5155392,.7344776,.1918087,.1006745,1.1229225,.1918086,.0436178,1.1581623,.1565686,.0436178,1.1229225,.1918086,.5155392,1.1229225,.1918086,.1006745,1.1581623,.1565686,0,1.1581623,.1565686,0,1.1229225,.1918086,.577716,1.1581623,.1565686,.5155392,1.1581623,.1565686,.577716,1.1229225,.1918086,.6398928,1.1229225,.1918086,.5155392,1.1229225,.1918086,1,1.1581623,.1565686,.7020697,1.1229225,.1918086,1,1.1229225,.1918086,.7020697,1.1581623,.1565686,.6398928,1.1581623,.1565686,.5155392,1.1581623,.1565686,1,1.1581623,.1565686,.9411056,.7400056,.1204384,1,.6544441,.133629,.9411056,.6736568,.1204385,1,.7592184,.1336289,1,.7592184,-.1336295,1,.7749344,-.1540075,1,.7592184,-3e-7,1,.638728,-.1540074,1,.6544441,-.1336294,.9411056,.6736568,.1204385,.9411056,.6736568,-2e-7,.9411056,.7400056,.1204384,.9411056,.7400056,-3e-7,.9411056,.6736568,-.1204389,.9411056,.7400056,-.120439,1,.6544441,.133629,1,.6544441,-2e-7,.9411056,.6736568,.1204385,1,.6544441,-.1336294,.9411056,.6736568,-.1204389,.9411056,.6736568,-2e-7,.9411056,.7400056,.1204384,1,.7592184,-3e-7,1,.7592184,.1336289,.9411056,.7400056,-.120439,1,.7592184,-.1336295,.9411056,.7400056,-3e-7,.9790338,.7295257,.1482481,.9708712,.7273386,-3e-7,.9708712,.7273386,.1482481,.9790338,.7295257,-3e-7,.9790338,.7295257,-.1482487,.9708712,.7273386,-.1482487,.9708712,.7273386,.1482481,.9648959,.7213632,-3e-7,.9648959,.7213632,.1482481,.9708712,.7273386,-3e-7,.9708712,.7273386,-.1482487,.9648959,.7213632,-.1482487,.9648959,.7213632,.1482481,.9627087,.7132005,-3e-7,.9627087,.7132005,.1482481,.9648959,.7213632,-3e-7,.9648959,.7213632,-.1482487,.9627087,.7132005,-.1482487,.9627087,.7132005,.1482481,.9648959,.7050379,-3e-7,.9648959,.7050379,.1482481,.9627087,.7132005,-3e-7,.9627087,.7132005,-.1482487,.9648959,.7050379,-.1482487,.9648959,.7050379,.1482481,.9708712,.6990624,-3e-7,.9708712,.6990624,.1482481,.9648959,.7050379,-3e-7,.9648959,.7050379,-.1482487,.9708712,.6990624,-.1482487,.9708712,.6990624,.1482481,.9790338,.6968753,-3e-7,.9790338,.6968753,.1482481,.9708712,.6990624,-3e-7,.9708712,.6990624,-.1482487,.9790338,.6968753,-.1482487,.9790338,.6968753,.1482481,.9790338,.6968753,-3e-7,.9871964,.6990624,.1482481,.9871964,.6990624,-3e-7,.9790338,.6968753,-.1482487,.9871964,.6990624,-.1482487,.9871964,.6990624,.1482481,.9871964,.6990624,-3e-7,.9931718,.7050379,.1482481,.9931718,.7050379,-3e-7,.9871964,.6990624,-.1482487,.9931718,.7050379,-.1482487,.9931718,.7050379,.1482481,.9931718,.7050379,-3e-7,.995359,.7132005,.1482481,.995359,.7132005,-3e-7,.9931718,.7050379,-.1482487,.995359,.7132005,-.1482487,.995359,.7132005,.1482481,.995359,.7132005,-3e-7,.9931718,.7213632,.1482481,.9931718,.7213632,-3e-7,.995359,.7132005,-.1482487,.9931718,.7213632,-.1482487,.9931718,.7213632,.1482481,.9931718,.7213632,-3e-7,.9871964,.7273386,.1482481,.9871964,.7273386,-3e-7,.9931718,.7213632,-.1482487,.9871964,.7273386,-.1482487,.9871964,.7273386,.1482481,.9871964,.7273386,-3e-7,.9790338,.7295257,.1482481,.9790338,.7295257,-3e-7,.9871964,.7273386,-.1482487,.9790338,.7295257,-.1482487,1,.5736514,-.1918092,1,.8400108,-.1918093,1,.9760654,.1918086,-.577716,.2477803,-.3224944,-.577716,.8400108,-.1918093,-.5382798,.2477803,-.3224944,-.6398928,.8400108,-.1918093,-.5382798,.8400108,-.1918093,-.1006745,.3768926,-.2707161,-.5155392,.3768926,-.2707161,-.1006745,.5736514,-.1918092,-.1234151,.2477803,-.3224944,-.4927987,.2477803,-.3224944,-.5155392,.5736514,-.1918092,-.6793291,.2477803,-.3224944,-.6793291,.8400108,-.1918093,-.6398928,.2477803,-.3224944,-.7020697,1.1229225,.1918086,-1,1.1229225,.1918086,-1,1.0618609,.1918086,-.7020697,1.0618608,.1918086,-.5155392,1.1229225,-.1918094,-.1006745,1.1229225,-.1918094,-1,-1e-7,-.3224943,-1,.2477803,-.3224944,-.8025939,-1e-7,-.3224943,-.7106188,.2267079,-.3224944,-.7424026,.0663591,-.3224943,-.7248102,.2477803,-.3224944,-.6398928,.2477803,-.3224944,-.4752063,.0663591,-.3224943,-.5069902,.2267079,-.3224944,-.4150151,-1e-7,-.3224943,-.577716,.2477803,-.3224944,-.5382798,.2477803,-.3224944,-.0779339,.2477803,-.3224944,-.0779339,.8400108,-.1918093,-.0436178,.2477803,-.3224944,-.0436178,.8400108,-.1918093,0,.2477803,-.3224944,-.1896957,-1e-7,-.3224943,-.1074072,.2260593,-.3224944,-.1309784,.0663294,-.3224943,-.1234151,.2477803,-.3224944,-.0436178,.2477803,-.3224944,0,.0663294,-.3224943,-.0779339,.2477803,-.3224944,-.4927987,.2477803,-.3224944,-.5155392,.5736514,-.1918092,-.5155392,.3768926,-.2707161,-.5155392,.7344774,-.1918092,-1,1.0618609,.1918086,-.7020697,.7344774,-.1918092,-1,.8400108,-.1918093,-.7248102,.8400108,-.1918093,-1,.5736514,-.1918092,-.7020697,.5736514,-.1918092,-.7020697,.3768926,-.2707161,-1,.5736514,-.1918092,-.7020697,.5736514,-.1918092,-1,.2477803,-.3224944,-.7248102,.2477803,-.3224944,-.8025939,-1e-7,-.3224943,.7020697,1.1229225,.1918086,.7020697,1.0618606,.1918086,-.0436178,1.1229225,-.1918094,0,1.0618607,-.1918094,0,1.1229225,-.1918094,.0436178,1.0618607,-.1918094,-.1006745,.5736514,-.1918092,-.1006745,.7344774,-.1918092,-.1006745,.3768926,-.2707161,0,.8400108,-.1918093,.0436178,.8400108,-.1918093,.0436178,.2477803,-.3224944,-1,.638728,-.1540074,-1,.6544441,-.1336294,-1,.5736514,-.1918092,-.6793291,.2477803,-.3224944,-.5155392,.9760657,-.1918093,-.7020697,1.0618608,-.1918094,-1,.9760659,-.1918093,-1,1.0618609,-.1918094,-1,1.1229225,-.1918094,-.6398928,1.1581623,-.1565694,-.7020697,1.1581623,-4e-7,-.7020697,.3768926,-.2707161,-.7020697,.5736514,-.1918092,-.7020697,.7344774,-.1918092,-.7020697,1.1581623,-.1565694,-1,1.1581623,-4e-7,0,.2477803,-.3224944,.0436178,.2477803,-.3224944,-.5155392,.7344774,-.1918092,-.4927987,.8400108,-.1918093,-.1006745,.7344774,-.1918092,-.1006745,.5736514,-.1918092,-.5382798,.8400108,-.1918093,-.5155392,.8627513,-.1918093,-.5155392,.5736514,-.1918092,-.1234151,.2477803,-.3224944,-.1006745,.3768926,-.2707161,-.0779339,.2477803,-.3224944,-.1074072,.2260593,-.3224944,-.4927987,.2477803,-.3224944,-.5382798,.2477803,-.3224944,-.5155392,.3768926,-.2707161,-.5069902,.2267079,-.3224944,-.7248102,.2477803,-.3224944,-.7020697,.3768926,-.2707161,-.6793291,.2477803,-.3224944,-.7106188,.2267079,-.3224944,-.577716,.9760657,-.1918093,-.577716,.8400108,-.1918093,-.6793291,.8400108,-.1918093,-.7248102,.8400108,-.1918093,-.7020697,.8627513,-.1918093,-.7020697,.7344774,-.1918092,-.7020697,.9760657,-.1918093,-.6398928,.8400108,-.1918093,-.6398928,.9760657,-.1918093,-.1006745,.3768926,-.2707161,-.0779339,.8400108,-.1918093,-.0779339,.2477803,-.3224944,-.1006745,.7344774,-.1918092,-.7020697,.3768926,-.2707161,-.6793291,.8400108,-.1918093,-.6793291,.2477803,-.3224944,-.7020697,.7344774,-.1918092,-.5382798,.8400108,-.1918093,-.5155392,.3768926,-.2707161,-.5382798,.2477803,-.3224944,-.5155392,.7344774,-.1918092,-.1006745,1.1581623,-.1565694,-.5155392,1.1229225,-.1918094,-.5155392,1.1581623,-.1565694,-.0436178,1.1581623,-.1565694,-.1006745,1.1229225,-.1918094,0,1.1581623,-.1565694,-.0436178,1.1229225,-.1918094,-.577716,1.1229225,-.1918094,-.577716,1.1581623,-.1565694,-.6398928,1.1229225,-.1918094,-.6398928,1.1581623,-.1565694,-1,1.1581623,-.1565695,-.7020697,1.1229225,-.1918094,-1,1.1229225,-.1918094,-.7020697,1.1581623,-.1565694,.0436178,1.1229225,-.1918094,0,1.1229225,-.1918094,-1,1.1581623,-.1565695,-.9411056,.7400056,-.120439,-1,.7592184,-.1336295,-1,.6544441,-.1336294,-.9411056,.6736568,-.1204389,-.9411056,.7400056,-.120439,-1,.7592184,-.1336295,-.9871964,.6990624,-.1482487,-.9931718,.7050379,-.1482487,-.995359,.7132005,-.1482487,-.9931718,.7213632,-.1482487,-.9871964,.7273386,-.1482487,-.9790338,.7295257,-.1482487,.5382798,.2477803,-.3224944,.577716,.8400108,-.1918093,.577716,.2477803,-.3224944,.5382798,.8400108,-.1918093,.6398928,.8400108,-.1918093,.6398928,.2477803,-.3224944,.1234151,.2477803,-.3224944,.5155392,.3768926,-.2707161,.4927987,.2477803,-.3224944,.3081069,.5736514,-.1918092,.5155392,.5736514,-.1918092,.1006745,.3768926,-.2707161,.1006745,.5736514,-.1918092,.6793291,.8400108,-.1918093,.6793291,.2477803,-.3224944,1,-1e-7,-.3224943,.5155392,1.0618606,-.1918094,.1006745,.9760656,-.1918093,.1006745,1.0618606,-.1918094,.1006745,1.1229225,-.1918094,.5155392,1.1229225,-.1918094,.577716,1.0618606,-.1918094,.577716,1.1229225,-.1918094,.6398928,1.0618606,-.1918094,1,-1e-7,-.3224943,.8025939,-1e-7,-.3224943,1,.2477803,-.3224944,.7248102,.2477803,-.3224944,.7106188,.2267079,-.3224944,.6398928,.2477803,-.3224944,.6793291,.2477803,-.3224944,.4150151,-1e-7,-.3224943,.4927987,.2477803,-.3224944,.5069902,.2267079,-.3224944,.1234151,.2477803,-.3224944,.4752063,.0663591,-.3224943,.577716,.2477803,-.3224944,.5382798,.2477803,-.3224944,.0779339,.8400108,-.1918093,.0779339,.2477803,-.3224944,.1074072,.2260593,-.3224944,.0779339,.2477803,-.3224944,.1896957,-1e-7,-.3224943,.1309784,.0663294,-.3224943,.1006745,1.1581623,-4e-7,.5155392,1.1581623,-4e-7,.5155392,1.1581623,-.1565694,.1006745,1.1581623,-.1565694,.577716,1.1581623,-4e-7,.5155392,.6601523,-.1918092,.5155392,.3768926,-.2707161,.5155392,.5736514,-.1918092,.5155392,.7344774,-.1918092,.7020697,.7344774,-.1918092,1,.5736514,-.1918092,.7020697,.5736514,-.1918092,1,.8400108,-.1918093,.7248102,.8400108,-.1918093,.6793291,.8400108,-.1918093,.7020697,.8627513,-.1918093,1,.9760654,-.1918093,.7020697,.3768926,-.2707161,1,.5736514,-.1918092,1,.2477803,-.3224944,.7248102,.2477803,-.3224944,.7020697,.5736514,-.1918092,.1006745,.3768926,-.2707161,.1006745,.7344774,-.1918092,.1006745,.6601523,-.1918092,.1006745,.5736514,-.1918092,.7424026,.0663591,-.3224943,.577716,1.1581623,-.1565694,.6398928,1.1581623,-4e-7,.4752063,.0663591,-.3224943,.4752063,.0663592,-0,.4150151,0,0,.4150151,-1e-7,-.3224943,.0436178,.9760656,-.1918093,.0436178,1.1229225,-.1918094,.6398928,1.1581623,-.1565694,.7020697,1.1581623,-4e-7,.7020697,.3768926,-.2707161,.7020697,.7344774,-.1918092,.7020697,.5736514,-.1918092,.7020697,1.1581623,-.1565694,1,1.1581623,-4e-7,1,1.1581623,-.1565695,.3081069,.5736514,-.1918092,.1006745,.6601523,-.1918092,.3081069,.6601523,-.1918092,.1006745,.5736514,-.1918092,.1006745,.7344774,-.1918092,.3081069,.7344774,-.1918092,.1234151,.8400108,-.1918093,.0779339,.8400108,-.1918093,.1006745,.8627513,-.1918093,.1006745,.7344774,-.1918092,.0436178,.9760656,-.1918093,.1006745,.9760656,-.1918093,.3081069,.7344774,-.1918092,.1006745,.3768926,-.2707161,.1234151,.2477803,-.3224944,.0779339,.2477803,-.3224944,.1074072,.2260593,-.3224944,.5382798,.2477803,-.3224944,.4927987,.2477803,-.3224944,.5155392,.3768926,-.2707161,.5069902,.2267079,-.3224944,.7020697,.3768926,-.2707161,.7248102,.2477803,-.3224944,.6793291,.2477803,-.3224944,.7106188,.2267079,-.3224944,.4927987,.8400108,-.1918093,.5155392,.8627513,-.1918093,.5382798,.8400108,-.1918093,.577716,.8400108,-.1918093,.5155392,.7344774,-.1918092,.6398928,.9760655,-.1918093,.7020697,.9760655,-.1918093,.0779339,.8400108,-.1918093,.1006745,.3768926,-.2707161,.0779339,.2477803,-.3224944,.1006745,.7344774,-.1918092,.6793291,.8400108,-.1918093,.7020697,.3768926,-.2707161,.6793291,.2477803,-.3224944,.7020697,.7344774,-.1918092,.5155392,.3768926,-.2707161,.5382798,.8400108,-.1918093,.5382798,.2477803,-.3224944,.5155392,.7344774,-.1918092,.1006745,1.1229225,-.1918094,.0436178,1.1581623,-.1565694,.1006745,1.1581623,-.1565694,.5155392,1.1581623,-.1565694,.577716,1.1229225,-.1918094,.5155392,1.1229225,-.1918094,.577716,1.1581623,-.1565694,.6398928,1.1581623,-.1565694,.6398928,1.1229225,-.1918094,1,1.1581623,-.1565695,.7020697,1.1229225,-.1918094,.7020697,1.1581623,-.1565694,1,1.1229225,-.1918094,.1006745,1.1581623,-.1565694,.1006745,1.1229225,-.1918094,.9411056,.7400056,-.120439,1,.6544441,-.1336294,1,.7592184,-.1336295,.9411056,.6736568,-.1204389,1,1.1229225,.1918086,1,1.0618605,.1918086,1,.9760654,.1918086,0,.8400108,-.1918093,0,.9760656,-.1918093,.0436178,.8400108,-.1918093,-.0436178,.8400108,-.1918093,-.1006745,1.1229225,.1918086,-.1006745,1.0618606,.1918086,-1,.9760659,.1918086,-1,1.0618609,.1918086,.6398928,1.1229225,-.1918094,.1006745,.8627516,.1918086,.0779339,.840011,.1918086,.3081069,.8400108,-.1918093,.5155392,.9760655,-.1918093,.4927987,.8400108,-.1918093,.5155392,.8627513,-.1918093,-.6398928,.840011,.1918086,.6398928,.8400108,-.1918093,.577716,.9760655,-.1918093,.5155392,.9760655,-.1918093,-1,.8400108,-.1918093,-.0436178,.9760656,-.1918093,1,1.0618605,-.1918094,.7020697,1.0618606,-.1918094,.5155392,.7344774,-.1918092,.5155392,.6601523,-.1918092,.3081069,.6601523,-.1918092,.5155392,.5736514,-.1918092,.5155392,.6601523,-.1918092],normal:[0,.21548284590244293,.9765076041221619,0,.21548284590244293,.9765076041221619,0,.21548281610012054,.9765076041221619,0,.21548281610012054,.9765076041221619,0,.21548281610012054,.9765076041221619,0,-1,36955265159122064e-23,0,-1,36955265159122064e-23,0,-1,36955265159122064e-23,0,-1,36955265159122064e-23,0,-1,36955265159122064e-23,0,-1,36955265159122064e-23,0,-1,36955276527805836e-23,0,-1,36955276527805836e-23,0,-1,36955276527805836e-23,0,-1,36955276527805836e-23,0,-1,36955276527805836e-23,0,-1,36955276527805836e-23,0,.37221816182136536,.9281452894210815,0,.37221816182136536,.9281452894210815,0,.37221816182136536,.9281452894210815,0,.37221816182136536,.9281452894210815,0,.37221816182136536,.9281452894210815,0,.37221816182136536,.9281452894210815,0,.21548281610012054,.9765076041221619,0,.21548284590244293,.9765076041221619,0,.21548284590244293,.9765076041221619,-1,33664997545201913e-23,0,-1,11251454878902223e-23,0,-1,5811944348010911e-23,0,-1,10212718137836418e-23,0,-1,-36629555211220577e-23,0,-1,19800368988853734e-23,0,-1,39806412289664084e-29,0,0,-47140889591901214e-23,-1,0,-4034588130252814e-22,-1,0,-40345884144699085e-23,-1,0,-4714086685453367e-22,-1,0,-47140898118414043e-23,-1,8661198869219788e-24,-40345864249502483e-23,-1,0,4714084695933707e-22,1,0,4714086685453367e-22,1,0,4034588130252814e-22,1,70885546321619586e-25,40345864249502483e-23,1,0,4034588982904097e-22,1,0,47140889591901214e-23,1,26485695414635302e-24,2752067302935757e-22,1,-52971444119975786e-24,2752067587152851e-22,1,-4362723871054186e-23,27569581106945407e-23,1,0,22922772302536032e-23,1,11112341269381432e-23,2545790493968525e-22,1,3948151743315975e-22,3192994881828781e-22,1,0,22922772302536032e-23,1,0,22922772302536032e-23,1,24546775989620073e-23,34370091839264205e-23,1,7299321964637784e-22,39575189703100477e-23,1,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,-17702806998087794e-25,25337962483718e-20,1,8802830819831797e-23,22781296138418838e-23,1,-23102134605323954e-23,31864993843555567e-23,1,-36847541196038947e-23,37491187754312705e-23,1,-16875931407867029e-23,3437008899709326e-22,1,-5018290494263056e-22,39575189703100477e-23,1,0,.21548286080360413,.9765076041221619,0,.21548286080360413,.9765076041221619,0,.21548287570476532,.9765076041221619,0,.21548286080360413,.9765076041221619,0,.21548287570476532,.9765076041221619,0,-1,37023957588644407e-23,0,-1,35995515190734295e-23,0,-1,37023957588644407e-23,0,-1,3496707847716607e-22,0,-1,3496707847716607e-22,0,-1,35995515190734295e-23,0,-1,37023957588644407e-23,0,-1,35995515190734295e-23,-37296570098988013e-23,3139633406590292e-22,1,-51059760863836345e-24,2538056662615418e-22,1,-5477415356835991e-22,3671697186291567e-22,1,-2722432270729769e-22,3420745144921966e-22,1,-7622154498676537e-22,38670617641400895e-23,1,0,3172758340497239e-22,1,0,3172758340497239e-22,1,8802830819831797e-23,22781296138418838e-23,1,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,1,-547709305465105e-21,0,1,-547709305465105e-21,0,1,-547709305465105e-21,0,-7004201219018569e-24,40345901197724743e-23,1,-2387916886448238e-23,47140898118414043e-23,1,23767427137499908e-24,2755462844561407e-22,1,-1941904237412473e-23,4931384296469332e-22,1,-26423753851645415e-24,348115747783595e-21,1,-2223292661085452e-23,483304290810338e-21,1,-2223292661085452e-23,483304290810338e-21,1,-17789693274039564e-24,40842618886927085e-23,1,-54365254520405415e-25,27421825166129565e-23,1,55469634219207364e-24,3815398486040067e-22,1,2824807587842315e-23,3019389964720176e-22,1,0,.37221813201904297,.9281452894210815,0,.37221813201904297,.9281452894210815,0,.37221813201904297,.9281452894210815,0,.37221813201904297,.9281452894210815,0,.37221813201904297,.9281452894210815,.7406915426254272,-.6718452572822571,24808483090055233e-23,.7406917810440063,-.671845018863678,2480848877439712e-22,.7406915426254272,-.6718452572822571,24808483090055233e-23,.7406917810440063,-.671845018863678,2480848877439712e-22,.7406920194625854,-.6718447804450989,2480849730090995e-22,-1,0,0,-1,0,0,-1,-4867218450499422e-23,0,-1,0,0,-1,-9734441874797994e-23,0,12468852617075754e-23,47140795800260094e-23,1,3657351754782212e-23,4034585003864777e-22,1,12468852617075754e-23,47140798642431037e-23,1,-25770857448037532e-24,27536168545339024e-23,1,0,40345855722989654e-23,1,43661852799914413e-24,40345835827793053e-23,1,-1,0,0,-1,0,0,-1,0,0,0,.21548286080360413,.9765076041221619,0,.21548286080360413,.9765076041221619,-1,-7121837484191929e-22,0,-1,33664997545201913e-23,0,-1,23309698349294194e-23,0,-1,9280159218860717e-23,0,-1,-5590088676399319e-22,0,-1,-3198964350303868e-21,0,-1,-2998581010160706e-22,0,-1,-3198965032424894e-21,0,-1,39806412289664084e-29,0,-1,-12847966672779876e-22,0,5359635792956396e-22,37491187754312705e-23,1,-36847541196038947e-23,37491187754312705e-23,1,-16875931407867029e-23,3437008899709326e-22,1,-1,22502909757804446e-23,0,-1,3479310350940068e-22,0,0,1,0,0,1,0,-.7406922578811646,-.671844482421875,24056734559962933e-23,-.7406922578811646,-.671844482421875,244326230358638e-21,-.7406922578811646,-.671844482421875,244326230358638e-21,-.7406922578811646,-.671844482421875,24056734559962933e-23,-.7406922578811646,-.671844482421875,2480850866959372e-22,-.7406922578811646,-.671844482421875,2480850866959372e-22,-9824820779158472e-23,4082706084318488e-22,1,-1505353708353141e-22,3021634427113895e-22,1,3383474833640321e-24,40827083580552426e-23,1,0,38186445294741134e-23,1,33834735013726913e-25,3023960175596585e-22,1,-16426652038603606e-24,2758507378075592e-22,1,-3769662626496029e-23,4919688194604532e-22,1,0,4919688763038721e-22,1,-10594288823995157e-23,2149045883470535e-22,1,-25283915761065145e-23,3815398486040067e-22,1,0,-1,3629794775861228e-22,0,-1,3528967056354304e-22,0,-1,3629794775861228e-22,0,-1,3528967056354304e-22,0,-1,342813933684738e-21,0,-1,342813933684738e-21,-5788877643908563e-23,-2753614865014242e-22,-1,8661205086468726e-24,-40345838669963996e-23,-1,0,-4034585003864777e-22,-1,-11577755287817126e-23,-21521404391933174e-23,-1,-8974592446975294e-23,-30239576176427363e-23,-1,0,-2735388875407807e-22,-1,-51169436687814596e-24,-2758505672773026e-22,-1,-12123791748308577e-23,-3818642539954453e-22,-1,-29127995571087695e-25,-4082706936969771e-22,-1,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,-1,-2025877279265842e-22,0,-1,-2025877279265842e-22,0,-1,-2025877279265842e-22,0,0,1,0,0,1,0,5135077003615152e-22,3671697186291567e-22,1,2552280022882769e-22,3420745144921966e-22,1,-16426652038603606e-24,2758507378075592e-22,1,33834735013726913e-25,3023960175596585e-22,1,0,2152143849798449e-22,1,0,2735390864927467e-22,1,0,38186445294741134e-23,1,0,21156945706479746e-23,1,0,21521442761240905e-23,1,25770857448037532e-24,27536168545339024e-23,1,.7487659454345703,-.6628345251083374,24329855818905344e-23,.7487659454345703,-.6628344655036926,24329858661076287e-23,.7487659454345703,-.6628345251083374,24329855818905344e-23,.7487659454345703,-.6628344655036926,24329858661076287e-23,.7487660646438599,-.6628344058990479,24329858661076287e-23,.7487660646438599,-.6628344058990479,24329858661076287e-23,0,4819651167053962e-22,1,0,4819651167053962e-22,1,11978792713307485e-23,.32468459010124207,.9458223581314087,11978792713307485e-23,.32468459010124207,.9458223581314087,11978792713307485e-23,.32468459010124207,.9458223581314087,11978792713307485e-23,.32468459010124207,.9458223581314087,0,.3259372413158417,.9453914165496826,0,.3259372413158417,.9453914165496826,0,.3259372413158417,.9453914165496826,0,.3259372413158417,.9453914165496826,3607516418924206e-22,.3259376585483551,.9453912377357483,3607516418924206e-22,.3259376585483551,.9453912377357483,3607516418924206e-22,.3259376585483551,.9453912377357483,3607516418924206e-22,.3259376585483551,.9453912377357483,-.7071067094802856,.15236933529376984,.6904951930046082,-.7071067094802856,.15236933529376984,.6904951930046082,-.7071067094802856,.15236933529376984,.6904951930046082,-.7071067094802856,.15236933529376984,.6904951930046082,-.7071071863174438,.15236955881118774,.6904946565628052,-.7071071863174438,.15236955881118774,.6904946565628052,-.7071071863174438,.15236955881118774,.6904946565628052,-.7071071863174438,.15236955881118774,.6904946565628052,.7071073651313782,.1523699313402176,.6904944181442261,.7071073651313782,.1523699313402176,.6904944181442261,.7071073651313782,.1523699313402176,.6904944181442261,.7071073651313782,.1523699313402176,.6904944181442261,0,.707107424736023,.7071061730384827,0,.7071078419685364,.7071057558059692,0,.7071078419685364,.7071057558059692,0,.707107424736023,.7071061730384827,0,.7071079015731812,.7071056962013245,0,.7071079015731812,.7071056962013245,0,.707108199596405,.7071053981781006,0,.707107663154602,.7071059346199036,0,.707107663154602,.7071059346199036,0,.707108199596405,.7071053981781006,14628769307023504e-24,.707107663154602,.7071059346199036,0,.7071077823638916,.707105815410614,0,.7071077823638916,.707105815410614,14628769307023504e-24,.7071076035499573,.7071059346199036,29257540390403847e-24,.7071079611778259,.7071055769920349,29257540390403847e-24,.7071079611778259,.7071055769920349,0,.707108199596405,.7071053981781006,0,.707108199596405,.7071053981781006,-.2185540348291397,-30625886893176357e-23,-.9758248329162598,-.2185540348291397,-30625886893176357e-23,-.9758248329162598,-.2185540348291397,-30625886893176357e-23,-.9758248329162598,-.2185540348291397,-30625886893176357e-23,-.9758248329162598,-1,18879384242609376e-22,0,-1,-3843917681933817e-22,0,-1,-7687820016144542e-22,0,-1,0,0,-1,-4459261049305496e-23,0,-1,0,0,-1,-44592635362050714e-24,0,-1,-8918524940781936e-23,0,-.3101375997066498,.9506916999816895,0,-.31013739109039307,.9506917595863342,0,-.3101375997066498,.9506916999816895,0,-.31013739109039307,.9506917595863342,0,-.31013721227645874,.950691819190979,0,-.31013721227645874,.950691819190979,0,-.3101373016834259,-.9506917595863342,0,-.31013718247413635,-.950691819190979,0,-.31013718247413635,-.950691819190979,0,-.3101373016834259,-.9506917595863342,0,-.3101370334625244,-.9506918787956238,0,.2588118612766266,.96592777967453,0,.2588118016719818,.96592777967453,0,.2588118016719818,.96592777967453,0,.2588117718696594,.96592777967453,0,.2588118612766266,.96592777967453,0,.2588117718696594,.96592777967453,0,.7071127891540527,.7071008086204529,0,.7071127891540527,.7071007490158081,0,.7071127891540527,.7071007490158081,0,.7071127891540527,.7071008086204529,0,.707112729549408,.7071008086204529,0,.707112729549408,.7071008086204529,0,.9659227728843689,.2588304281234741,0,.9659255743026733,.2588200867176056,0,.9659255743026733,.2588200867176056,0,.9659227728843689,.2588304281234741,0,.965928316116333,.25880974531173706,0,.965928316116333,.25880974531173706,0,.9659255146980286,-.258820116519928,0,.9659255146980286,-.258820116519928,0,.9659255146980286,-.258820116519928,0,.9659255146980286,-.258820116519928,0,.9659255146980286,-.258820116519928,0,.9659255146980286,-.258820116519928,0,.7071127891540527,-.7071008086204529,0,.7071127891540527,-.7071007490158081,0,.7071127891540527,-.7071007490158081,0,.7071127891540527,-.7071008086204529,0,.707112729549408,-.7071008086204529,0,.707112729549408,-.7071008086204529,0,.2588181495666504,-.9659260511398315,0,.258818119764328,-.9659260511398315,0,.258818119764328,-.9659260511398315,0,.2588181495666504,-.9659260511398315,0,.2588181495666504,-.9659260511398315,0,.2588181495666504,-.9659260511398315,0,-.2588154077529907,-.9659268260002136,0,-.25881537795066833,-.9659268260002136,0,-.2588154077529907,-.9659268260002136,0,-.25881537795066833,-.9659268260002136,0,-.2588154077529907,-.9659268260002136,0,-.7071127891540527,-.7071008086204529,0,-.7071127891540527,-.7071007490158081,0,-.7071127891540527,-.7071008086204529,0,-.7071127891540527,-.7071007490158081,0,-.707112729549408,-.7071008086204529,0,-.9659227728843689,-.2588304281234741,0,-.9659227728843689,-.2588304579257965,0,-.9659227728843689,-.2588304281234741,0,-.9659227728843689,-.2588304579257965,0,-.9659227728843689,-.2588304579257965,0,-.9659255146980286,.258820116519928,0,-.9659227728843689,.2588304579257965,0,-.9659255146980286,.258820116519928,0,-.9659227728843689,.2588304579257965,0,-.9659199714660645,.2588408291339874,0,-.7071127891540527,.7071008086204529,0,-.7071127891540527,.7071007490158081,0,-.7071127891540527,.7071008086204529,0,-.7071127891540527,.7071007490158081,0,-.707112729549408,.7071008086204529,0,-.25880905985832214,.9659284949302673,0,-.25880903005599976,.9659284949302673,0,-.25880905985832214,.9659284949302673,0,-.25880903005599976,.9659284949302673,0,-.25880903005599976,.9659284949302673,0,-1,-24751528826527647e-23,0,-1,-13661161801792332e-23,0,-1,4857086537413124e-22,0,-1,9413156476512086e-24,0,0,.21548284590244293,.9765076041221619,0,.21548284590244293,.9765076041221619,0,.21548281610012054,.9765076041221619,0,.21548281610012054,.9765076041221619,0,.21548281610012054,.9765076041221619,0,-1,36955265159122064e-23,0,-1,36955265159122064e-23,0,-1,36955265159122064e-23,0,-1,36955265159122064e-23,0,-1,36955265159122064e-23,0,-1,36955265159122064e-23,0,-1,36955276527805836e-23,0,-1,36955276527805836e-23,0,-1,36955276527805836e-23,0,-1,36955276527805836e-23,0,-1,36955276527805836e-23,0,-1,36955276527805836e-23,0,.37221819162368774,.9281452298164368,0,.37221819162368774,.9281452298164368,0,.37221819162368774,.9281452298164368,0,.37221819162368774,.9281452298164368,0,.37221819162368774,.9281452298164368,0,.37221819162368774,.9281452298164368,0,.21548281610012054,.9765076041221619,0,.21548284590244293,.9765076041221619,0,.21548284590244293,.9765076041221619,1,36629583632930007e-23,0,1,0,0,1,6145096875798117e-23,0,1,39806412289664084e-29,0,1,-9734389294635548e-23,0,1,-48671967789459814e-24,0,1,0,0,1,-1946878285252751e-22,0,1,-9734389294635548e-23,0,1,-26634236860445526e-23,0,1,0,0,1,0,0,0,4714070769296086e-22,1,-12468852617075754e-23,4714074464118312e-22,1,-3657329017414668e-23,40345827301280224e-23,1,0,4034581309042551e-22,1,-12468852617075754e-23,47140798642431037e-23,1,-3657351754782212e-23,40345847196476825e-23,1,21887121448571634e-24,27585087991610635e-23,1,-38837382199119475e-25,2756960384431295e-22,1,-3553317284854529e-23,22922772302536032e-23,1,-1412470851391845e-22,2545790493968525e-22,1,-3553317284854529e-23,22922772302536032e-23,1,-3553317284854529e-23,22922772302536032e-23,1,-41112872395387967e-23,3192994881828781e-22,1,-24546775989620073e-23,34370091839264205e-23,1,-5359635792956396e-22,37491187754312705e-23,1,0,1,0,0,1,0,0,1,0,1721488160910667e-22,31864993843555567e-23,1,26798210228662356e-23,37491187754312705e-23,1,12273405047835695e-23,3437008899709326e-22,1,3649665814009495e-22,39575189703100477e-23,1,8919788463401801e-24,25337965325888945e-23,1,0,.21548286080360413,.9765076041221619,0,.21548287570476532,.9765076041221619,0,.21548287570476532,.9765076041221619,0,-1,3496707847716607e-22,7087729159138689e-23,25380572310496063e-23,1,36224915334059915e-23,3139633406590292e-22,1,7145769700400706e-22,38670617641400895e-23,1,0,1,0,0,1,0,0,1,0,-5501769706484083e-23,22781298980589781e-23,1,-5501769706484083e-23,22781298980589781e-23,1,7087729159138689e-23,25380572310496063e-23,1,36224915334059915e-23,3139633406590292e-22,1,-1,-547709305465105e-21,0,-1,-547709305465105e-21,0,-1,-547709305465105e-21,0,0,47140693482106144e-23,1,0,4034581309042551e-22,1,0,40345790353057964e-23,1,0,4714070769296086e-22,1,-38837382199119475e-25,2756960384431295e-22,1,0,2752069292455417e-22,1,-10785848658656505e-24,34811617410923645e-23,1,0,4931384296469332e-22,1,0,483304290810338e-21,1,-8089386938081589e-24,40842647308636515e-23,1,0,483304290810338e-21,1,0,3815400475559727e-22,1,-4575543277596239e-25,27554642656468786e-23,1,-8089386049903169e-24,3019394512193685e-22,1,0,.37221813201904297,.9281452894210815,0,.37221813201904297,.9281452894210815,0,.37221813201904297,.9281452894210815,0,.37221813201904297,.9281452894210815,0,.37221813201904297,.9281452894210815,-.7406915426254272,-.6718452572822571,24808483090055233e-23,-.7406917810440063,-.671845018863678,2480848877439712e-22,-.7406915426254272,-.6718452572822571,24808483090055233e-23,-.7406917810440063,-.671845018863678,2480848877439712e-22,-.7406920194625854,-.6718447804450989,2480849730090995e-22,-.7406920194625854,-.6718447804450989,2480849730090995e-22,1,-941308453406009e-23,0,1,-1946878285252751e-22,0,-1,-4867218450499422e-23,0,-1,-973444258534073e-22,0,-1,-19468879486339574e-23,0,-1,-9734441874797994e-23,0,-1,-19468879486339574e-23,0,1,0,0,1,0,0,1,0,0,1,-405346872867085e-20,0,1,-4857083695242181e-22,0,1,-3914888395684102e-22,0,1,-3843919387236383e-22,0,1,-768781262650009e-21,0,1,-9280140034206852e-23,0,1,13661275488630054e-23,0,1,36629583632930007e-23,0,1,-18879387653214508e-22,0,1,39806412289664084e-29,0,1,5590100613517279e-22,0,26798210228662356e-23,37491187754312705e-23,1,-7299321964637784e-22,39575189703100477e-23,1,1,0,0,1,0,0,1,6145096875798117e-23,0,1,12290192330510763e-23,0,1,1398842357502872e-22,0,0,1,0,0,1,0,.7406922578811646,-.671844482421875,24056734559962933e-23,.7406922578811646,-.671844482421875,244326230358638e-21,.7406922578811646,-.671844482421875,24056734559962933e-23,.7406922578811646,-.671844482421875,244326230358638e-21,0,4714071621947369e-22,1,0,40345798879570793e-23,1,0,2752069292455417e-22,1,0,-1,3629794775861228e-22,0,-1,3629794775861228e-22,0,-1,3528967056354304e-22,0,-1,3528967056354304e-22,0,-1,342813933684738e-21,0,-1,342813933684738e-21,0,-40345798879570793e-23,-1,0,-4714071621947369e-22,-1,-1687405770667283e-23,-4034578751088702e-22,-1,-23879060506715177e-24,-47140704850789916e-23,-1,-47758121013430355e-24,-47140676429080486e-23,-1,-337481083079183e-22,-40345764773519477e-23,-1,0,1,0,0,1,0,1,-2025877279265842e-22,0,1,-2025877279265842e-22,0,1,-2025877279265842e-22,0,12273405047835695e-23,3437008899709326e-22,1,0,1,0,0,1,0,0,4714083843282424e-22,1,-.7487659454345703,-.6628345251083374,24329855818905344e-23,-.7487659454345703,-.6628344655036926,24329858661076287e-23,-.7487659454345703,-.6628344655036926,24329858661076287e-23,-.7487659454345703,-.6628345251083374,24329855818905344e-23,-.7487660646438599,-.6628344058990479,24329858661076287e-23,-.7487660646438599,-.6628344058990479,24329858661076287e-23,-5825608440090946e-24,40827080738381483e-23,1,21887121448571634e-24,27585087991610635e-23,1,-58256062196448966e-25,3023960175596585e-22,1,0,38186448136912077e-23,1,0,4919688194604532e-22,1,7539325963534793e-23,4919687626170344e-22,1,19743775681035913e-23,4082706084318488e-22,1,0,4819651167053962e-22,1,0,4819651167053962e-22,1,28379960781421687e-23,3815400475559727e-22,1,0,.32468459010124207,.9458223581314087,0,.32468459010124207,.9458223581314087,0,.32468459010124207,.9458223581314087,0,.32468459010124207,.9458223581314087,0,.3259372115135193,.9453914165496826,0,.3259372115135193,.9453914165496826,0,.3259372115135193,.9453914165496826,0,.3259372115135193,.9453914165496826,0,.3259376883506775,.9453912377357483,0,.3259376883506775,.9453912377357483,0,.3259376883506775,.9453912377357483,0,.3259376883506775,.9453912377357483,14309776474874525e-23,3021636132416461e-22,1,0,21490492940756667e-23,1,0,21490494361842138e-23,1,.7071068286895752,.15236930549144745,.6904951333999634,.7071068286895752,.15236930549144745,.6904951333999634,.7071068286895752,.15236930549144745,.6904951333999634,.7071068286895752,.15236930549144745,.6904951333999634,.7071073055267334,.15236930549144745,.6904945969581604,.7071073055267334,.15236930549144745,.6904945969581604,.7071073055267334,.15236930549144745,.6904945969581604,.7071073055267334,.15236930549144745,.6904945969581604,-.7071074843406677,.15236981213092804,.6904943585395813,-.7071074843406677,.15236981213092804,.6904943585395813,-.7071074843406677,.15236981213092804,.6904943585395813,-.7071074843406677,.15236981213092804,.6904943585395813,0,.707107424736023,.7071061730384827,0,.7071078419685364,.7071057558059692,0,.7071078419685364,.7071057558059692,0,.707107663154602,.7071059346199036,0,.707107424736023,.7071061730384827,0,.7071079015731812,.7071056962013245,0,.7071079015731812,.7071056962013245,0,.707108199596405,.7071053981781006,0,.707107663154602,.7071059346199036,0,.707108199596405,.7071053981781006,0,.7071077823638916,.707105815410614,0,.707107663154602,.7071059346199036,-29257538614047007e-24,.7071080207824707,.7071055173873901,-14628768418845084e-24,.707107663154602,.7071058750152588,-29257538614047007e-24,.7071080207824707,.7071055173873901,-14628767530666664e-24,.707107663154602,.7071058750152588,0,.7071077823638916,.707105815410614,0,.707107663154602,.7071059346199036,0,1,0,.2185540795326233,-3364971234987024e-22,-.9758248329162598,.2185540795326233,-3364971234987024e-22,-.9758248329162598,.2185540795326233,-3364971234987024e-22,-.9758248329162598,.2185540795326233,-3364971234987024e-22,-.9758248329162598,1,3198964350303868e-21,0,1,712183691575774e-21,0,1,12847943935412331e-22,0,1,2998592378844478e-22,0,1,3198965032424894e-21,0,1,8918524940781936e-23,0,1,44592635362050714e-24,0,1,8918524940781936e-23,0,1,4459261049305496e-23,0,1,0,0,1,0,0,.3101378083229065,.9506916403770447,0,.31013742089271545,.9506917595863342,0,.3101378083229065,.9506916403770447,0,.3101370334625244,.9506918787956238,0,.3101370334625244,.9506918787956238,0,.31013742089271545,.9506917595863342,0,.3101375699043274,-.9506916999816895,0,.31013745069503784,-.9506916999816895,0,.3101375699043274,-.9506916999816895,0,.3101373016834259,-.9506917595863342,0,.3101373016834259,-.9506917595863342,0,.31013745069503784,-.9506916999816895,0,-.2588118612766266,.96592777967453,0,-.2588118016719818,.96592777967453,0,-.2588118612766266,.96592777967453,0,-.2588118016719818,.96592777967453,0,-.2588117718696594,.96592777967453,0,-.2588117718696594,.96592777967453,0,-.7071127891540527,.7071008086204529,0,-.7071127891540527,.7071007490158081,0,-.7071127891540527,.7071008086204529,0,-.7071127891540527,.7071007490158081,0,-.707112729549408,.7071008086204529,0,-.707112729549408,.7071008086204529,0,-.9659227728843689,.2588304281234741,0,-.9659255743026733,.2588200867176056,0,-.9659227728843689,.2588304281234741,0,-.9659255743026733,.2588200867176056,0,-.965928316116333,.25880974531173706,0,-.965928316116333,.25880974531173706,0,-.9659255146980286,-.258820116519928,0,-.9659255146980286,-.258820116519928,0,-.9659255146980286,-.258820116519928,0,-.9659255146980286,-.258820116519928,0,-.9659255146980286,-.258820116519928,0,-.9659255146980286,-.258820116519928,0,-.7071127891540527,-.7071008086204529,0,-.7071127891540527,-.7071007490158081,0,-.7071127891540527,-.7071008086204529,0,-.7071127891540527,-.7071007490158081,0,-.707112729549408,-.7071008086204529,0,-.707112729549408,-.7071008086204529,0,-.2588181495666504,-.9659260511398315,0,-.258818119764328,-.9659260511398315,0,-.2588181495666504,-.9659260511398315,0,-.258818119764328,-.9659260511398315,0,-.2588181495666504,-.9659260511398315,0,-.2588181495666504,-.9659260511398315,0,.2588154077529907,-.9659268260002136,0,.25881537795066833,-.9659268260002136,0,.2588154077529907,-.9659268260002136,0,.25881537795066833,-.9659268260002136,0,.2588154077529907,-.9659268260002136,0,.2588154077529907,-.9659268260002136,0,.7071127891540527,-.7071008086204529,0,.7071127891540527,-.7071007490158081,0,.7071127891540527,-.7071008086204529,0,.7071127891540527,-.7071007490158081,0,.707112729549408,-.7071008086204529,0,.707112729549408,-.7071008086204529,0,.9659227728843689,-.2588304281234741,0,.9659227728843689,-.2588304579257965,0,.9659227728843689,-.2588304281234741,0,.9659227728843689,-.2588304579257965,0,.9659227728843689,-.2588304579257965,0,.9659227728843689,-.2588304579257965,0,.9659255146980286,.258820116519928,0,.9659227728843689,.2588304579257965,0,.9659255146980286,.258820116519928,0,.9659227728843689,.2588304579257965,0,.9659199714660645,.2588408291339874,0,.9659199714660645,.2588408291339874,0,.7071127891540527,.7071008086204529,0,.7071127891540527,.7071007490158081,0,.7071127891540527,.7071008086204529,0,.7071127891540527,.7071007490158081,0,.707112729549408,.7071008086204529,0,.707112729549408,.7071008086204529,0,.25880905985832214,.9659284949302673,0,.25880903005599976,.9659284949302673,0,.25880905985832214,.9659284949302673,0,.25880903005599976,.9659284949302673,0,.25880903005599976,.9659284949302673,0,.25880903005599976,.9659284949302673,0,1,-3366497480783437e-22,0,1,-23309746666200226e-23,0,1,24751639671194425e-23,0,0,.21548204123973846,-.9765077829360962,0,.21548204123973846,-.9765077829360962,0,.21548202633857727,-.9765077829360962,0,.21548190712928772,-.976507842540741,0,.21548202633857727,-.9765077829360962,0,.3722175061702728,-.9281455278396606,0,.3722175061702728,-.9281455278396606,0,.3722175061702728,-.9281455278396606,0,.3722175061702728,-.9281455278396606,0,.3722175061702728,-.9281455278396606,0,.3722175061702728,-.9281455278396606,0,.2154817283153534,-.976507842540741,0,.2154817283153534,-.976507842540741,0,.21548190712928772,-.976507842540741,-2387916886448238e-23,47140898118414043e-23,1,-4775833772896476e-23,47140889591901214e-23,1,-14008421977962371e-24,4034590972423757e-22,1,-7004201219018569e-24,40345901197724743e-23,1,0,-4714084695933707e-22,-1,0,-47140795800260094e-23,-1,7106634569709058e-23,-22922772302536032e-23,-1,7106634569709058e-23,-22922772302536032e-23,-1,6024735199616771e-23,-25457902097514307e-23,-1,3262706371742752e-23,-3192994881828781e-22,-1,0,-37491187754312705e-23,-1,7106634569709058e-23,-22922772302536032e-23,-1,0,-34370091839264205e-23,-1,0,-3749119343865459e-22,-1,-15155407595557335e-24,-3186499668572651e-22,-1,-2798515374990984e-23,-25337962483718e-20,-1,0,-34370091839264205e-23,-1,0,-39575198229613306e-23,-1,0,.21548201143741608,-.9765077829360962,0,.21548201143741608,-.9765077829360962,0,.21548201143741608,-.9765077829360962,0,.21548201143741608,-.9765077829360962,0,.2154819816350937,-.976507842540741,6590538959017067e-23,-2538056946832512e-22,-1,2948368376110011e-22,-3139633406590292e-22,-1,41080610913013516e-23,-3671697186291567e-22,-1,-3301061468619082e-23,-22781294717333367e-23,-1,2041824131993053e-22,-3420745144921966e-22,-1,0,-3172758340497239e-22,-1,5716615874007402e-22,-38670617641400895e-23,-1,-3301061468619082e-23,-22781294717333367e-23,-1,1,0,0,1,0,0,1,0,0,-14008421977962371e-24,4034590972423757e-22,1,0,-4931384296469332e-22,-1,-5392895463529612e-24,-34811560567504785e-23,-1,-4044671708669512e-24,-4084260467607237e-22,-1,0,-483304290810338e-21,-1,0,-483304290810338e-21,-1,-6746755332187604e-23,.3722175657749176,-.9281455278396606,-6746755332187604e-23,.3722175657749176,-.9281455278396606,-6746755332187604e-23,.3722175657749176,-.9281455278396606,-6746755332187604e-23,.3722175657749176,-.9281455278396606,-6746755332187604e-23,.3722175657749176,-.9281455278396606,.7406920194625854,-.6718447804450989,2480849730090995e-22,0,47140704850789916e-23,1,4935366337832647e-24,4034578751088702e-22,1,0,-47140798642431037e-23,-1,0,-40345855722989654e-23,-1,0,-4714083843282424e-22,-1,0,-4034585003864777e-22,-1,-1,0,0,-1,0,0,-1,0,0,0,.2154819816350937,-.976507842540741,0,.21548201143741608,-.9765077829360962,0,.21548201143741608,-.9765077829360962,-1,6996421575422573e-23,0,-1,24320818283740664e-22,0,-1,-36629555211220577e-23,0,0,-39575189703100477e-23,-1,5969069150069117e-23,-2756956405391975e-22,-1,-49345367791886474e-25,-40345904039895686e-23,-1,-15261967689639278e-24,-2742181095527485e-22,-1,-9869069117485196e-24,-4034590972423757e-22,-1,0,-47140889591901214e-23,-1,0,1,0,0,1,0,-1,20258794108940492e-23,0,-1,20258794108940492e-23,0,-1,20258794108940492e-23,0,0,1,0,0,1,0,0,-3172758340497239e-22,-1,-2722432270729769e-22,-3420745144921966e-22,-1,0,-4919687057736155e-22,-1,-29127991130195596e-25,-40827046632330166e-23,-1,0,-4919688194604532e-22,-1,0,-4819650598619774e-22,-1,11093919738414115e-23,-3815396496520407e-22,-1,7654423228586893e-23,-3021632437594235e-22,-1,0,-4819650598619774e-22,-1,9583036444382742e-22,.32468345761299133,-.9458227157592773,9583036444382742e-22,.32468345761299133,-.9458227157592773,9583036444382742e-22,.32468345761299133,-.9458227157592773,9583036444382742e-22,.32468345761299133,-.9458227157592773,0,.32593637704849243,-.9453917145729065,0,.32593637704849243,-.9453917145729065,0,.32593637704849243,-.9453917145729065,0,.32593637704849243,-.9453917145729065,0,.325935959815979,-.945391833782196,0,.325935959815979,-.945391833782196,0,.325935959815979,-.945391833782196,0,.325935959815979,-.945391833782196,52971355302133816e-24,-2752065881850285e-22,-1,10594271060426763e-23,-2149042188648309e-22,-1,-1109391050135855e-22,-3815396780737501e-22,-1,-4044671708669512e-24,-4084260467607237e-22,-1,-8350163938075639e-23,-30193876909834216e-23,-1,0,-4931384296469332e-22,-1,-6060228940896195e-23,-27554611392588413e-23,-1,-10594261823371198e-23,-2149042188648309e-22,-1,-5297130911685599e-23,-2752065597633191e-22,-1,-.7071070671081543,.15236873924732208,-.6904950141906738,-.7071070671081543,.15236873924732208,-.6904950141906738,-.7071070671081543,.15236873924732208,-.6904950141906738,-.7071070671081543,.15236873924732208,-.6904950141906738,-.7071076035499573,.15236905217170715,-.6904944181442261,-.7071076035499573,.15236905217170715,-.6904944181442261,-.7071076035499573,.15236905217170715,-.6904944181442261,-.7071076035499573,.15236905217170715,-.6904944181442261,.707107424736023,.15236854553222656,-.6904946565628052,.707107424736023,.15236854553222656,-.6904946565628052,.707107424736023,.15236854553222656,-.6904946565628052,.707107424736023,.15236854553222656,-.6904946565628052,0,.7071071267127991,-.7071064114570618,0,.7071073651313782,-.7071061730384827,0,.7071073651313782,-.7071061730384827,0,.7071075439453125,-.7071060538291931,0,.7071071267127991,-.7071064114570618,0,.7071076035499573,-.7071059942245483,0,.7071075439453125,-.7071060538291931,0,.7071079015731812,-.7071056365966797,0,.7071079015731812,-.7071056365966797,0,.7071076035499573,-.7071059346199036,0,.7071076035499573,-.7071059346199036,0,.7071077227592468,-.7071058750152588,0,.7071075439453125,-.7071059942245483,0,.7071077227592468,-.7071058750152588,0,.7071074843406677,-.7071060538291931,0,.7071075439453125,-.7071060538291931,0,.7071076035499573,-.7071059942245483,0,1,0,-.21855416893959045,3364971234987024e-22,.9758248329162598,-.21855416893959045,3364971234987024e-22,.9758248329162598,-.21855416893959045,3364971234987024e-22,.9758248329162598,-.21855416893959045,3364971234987024e-22,.9758248329162598,-1,-8918524940781936e-23,0,-.3101370334625244,-.9506918787956238,0,-.2588154077529907,-.9659268260002136,0,-.707112729549408,-.7071008086204529,0,-.9659227728843689,-.2588304579257965,0,-.9659199714660645,.2588408291339874,0,-.707112729549408,.7071008086204529,0,-.25880903005599976,.9659284949302673,0,0,.21548202633857727,-.9765077829360962,0,.21548204123973846,-.9765077829360962,0,.21548204123973846,-.9765077829360962,0,.21548202633857727,-.9765077829360962,0,.21548190712928772,-.976507842540741,0,.21548190712928772,-.976507842540741,0,.3722175359725952,-.9281455278396606,0,.3722175359725952,-.9281455278396606,0,.3722175359725952,-.9281455278396606,0,.3722175359725952,-.9281455278396606,0,.3722175359725952,-.9281455278396606,0,.3722175359725952,-.9281455278396606,0,.3722175359725952,-.9281455278396606,0,.2154817283153534,-.976507842540741,0,.2154817283153534,-.976507842540741,1,24580384661021526e-23,0,-35436791279153113e-25,-40345810248254566e-23,-1,4883292348267787e-23,-27585076622926863e-23,-1,-3543679572004521e-24,-40345830143451167e-23,-1,0,-4714074464118312e-22,-1,0,-4714070769296086e-22,-1,0,-4034579603739985e-22,-1,0,-47140693482106144e-23,-1,0,-40345798879570793e-23,-1,-11370615027317399e-23,-22922772302536032e-23,-1,14727598696140376e-24,-25457902097514307e-23,-1,-11370615027317399e-23,-22922772302536032e-23,-1,-11370615027317399e-23,-22922772302536032e-23,-1,34261188375239726e-23,-3192994881828781e-22,-1,24546775989620073e-23,-34370091839264205e-23,-1,7299321964637784e-22,-39575189703100477e-23,-1,11629835938720134e-23,-25337962483718e-20,-1,8802830109289062e-23,-22781294717333367e-23,-1,18847032379198936e-23,-3186499668572651e-22,-1,8802830109289062e-23,-22781294717333367e-23,-1,20098664776924124e-23,-3749119343865459e-22,-1,920505556223361e-22,-34370091839264205e-23,-1,273724992894131e-21,-39575198229613306e-23,-1,0,.21548201143741608,-.9765077829360962,0,.21548201143741608,-.9765077829360962,-37296570098988013e-23,-3139633406590292e-22,-1,-7622154498676537e-22,-38670617641400895e-23,-1,-5105981415454153e-23,-2538056946832512e-22,-1,-5477414788401802e-22,-3671697186291567e-22,-1,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,-1,-5477104991769011e-22,0,-1,-5477104991769011e-22,0,-1,-5477104991769011e-22,0,-1,-5477104991769011e-22,0,0,-4931384296469332e-22,-1,0,-483304290810338e-21,-1,0,-483304290810338e-21,-1,6263310314835735e-24,-34811600357897987e-23,-1,4697482847149104e-24,-40842635939952743e-23,-1,-2773482066231736e-23,-3815398486040067e-22,-1,-15166790490184212e-24,-3019391670022742e-22,-1,-36057341556983147e-25,-2742181095527485e-22,-1,6746755332187604e-23,.3722175359725952,-.9281455278396606,6746755332187604e-23,.3722175359725952,-.9281455278396606,6746755332187604e-23,.3722175359725952,-.9281455278396606,6746755332187604e-23,.3722175359725952,-.9281455278396606,6746755332187604e-23,.3722175359725952,-.9281455278396606,1,9099640863041714e-23,0,1,9099640863041714e-23,0,1,9099640863041714e-23,0,1,9099640863041714e-23,0,5359635792956396e-22,-37491187754312705e-23,-1,0,1,0,0,1,0,.7406922578811646,-.671844482421875,2480850866959372e-22,.7406922578811646,-.671844482421875,244326230358638e-21,.7406922578811646,-.671844482421875,244326230358638e-21,.7406922578811646,-.671844482421875,2480850866959372e-22,5788878354451299e-23,-2753614865014242e-22,-1,0,-47140798642431037e-23,-1,0,1,0,0,1,0,1,20258794108940492e-23,0,1,20258794108940492e-23,0,1,20258794108940492e-23,0,0,1,0,0,1,0,0,1,0,0,-332770810018701e-21,-1,0,-3600279399051942e-22,-1,0,-3600279399051942e-22,-1,0,-33277083844041044e-23,-1,0,-5286107693791564e-22,-1,0,-5345890485841664e-22,-1,-8268284723556008e-24,-46500596795340243e-23,-1,1212379459047952e-22,-38186428241715475e-23,-1,7856486661239614e-23,-3023958186076925e-22,-1,0,-5286107693791564e-22,-1,5788878354451299e-23,-2753614865014242e-22,-1,4883292348267787e-23,-27585076622926863e-23,-1,0,-5345890485841664e-22,-1,-4791518222191371e-22,.32468345761299133,-.9458227157592773,-4791518222191371e-22,.32468345761299133,-.9458227157592773,-4791518222191371e-22,.32468345761299133,-.9458227157592773,-4791518222191371e-22,.32468345761299133,-.9458227157592773,0,.32593637704849243,-.9453917145729065,0,.32593637704849243,-.9453917145729065,0,.32593637704849243,-.9453917145729065,0,.32593637704849243,-.9453917145729065,24050126512520364e-23,.325935959815979,-.945391833782196,24050126512520364e-23,.325935959815979,-.945391833782196,24050126512520364e-23,.325935959815979,-.945391833782196,24050126512520364e-23,.325935959815979,-.945391833782196,4254755836541335e-23,-465005740579727e-21,-1,2896255857365304e-23,-30216338586797065e-23,-1,7094990195355422e-23,-3815398486040067e-22,-1,0,-2149045883470535e-22,-1,18848313132480143e-24,-5286107125357375e-22,-1,-1324284948367449e-23,-2752067302935757e-22,-1,-15045722889794888e-24,-2755462560344313e-22,-1,.7071071863174438,.15236873924732208,-.6904948949813843,.7071071863174438,.15236873924732208,-.6904948949813843,.7071071863174438,.15236873924732208,-.6904948949813843,.7071071863174438,.15236873924732208,-.6904948949813843,.707107663154602,.15236900746822357,-.6904942989349365,.707107663154602,.15236900746822357,-.6904942989349365,.707107663154602,.15236900746822357,-.6904942989349365,.707107663154602,.15236900746822357,-.6904942989349365,-.7071075439453125,.15236864984035492,-.6904945969581604,-.7071075439453125,.15236864984035492,-.6904945969581604,-.7071075439453125,.15236864984035492,-.6904945969581604,-.7071075439453125,.15236864984035492,-.6904945969581604,0,.7071071267127991,-.7071064114570618,0,.7071075439453125,-.7071060538291931,0,.7071071267127991,-.7071064114570618,0,.7071073651313782,-.7071061730384827,0,.7071079015731812,-.7071056365966797,0,.7071073651313782,-.7071061730384827,0,.7071079015731812,-.7071056365966797,0,.7071076035499573,-.7071059346199036,0,.7071076035499573,-.7071059346199036,0,.707107663154602,-.7071058750152588,0,.7071075439453125,-.7071060538291931,0,.7071074843406677,-.7071060538291931,0,.707107663154602,-.7071058750152588,0,.7071071267127991,-.7071064114570618,0,.7071071267127991,-.7071064114570618,.21855419874191284,30625884051005414e-23,.9758248329162598,.21855419874191284,30625884051005414e-23,.9758248329162598,.21855419874191284,30625884051005414e-23,.9758248329162598,.21855419874191284,30625884051005414e-23,.9758248329162598,0,47140676429080486e-23,1,9870738004735813e-24,40345764773519477e-23,1,-915119979794099e-24,2742183085047145e-22,1,0,-21156908758257487e-23,-1,0,-2735388875407807e-22,-1,1157775812998807e-22,-2152140865518959e-22,-1,-11577755287817126e-23,-21521404391933174e-23,-1,12468852617075754e-23,47140795800260094e-23,1,43661852799914413e-24,40345835827793053e-23,1,-1,2663417717485572e-22,0,-1,0,0,0,-4714071621947369e-22,-1,-58256062196448966e-25,3023960175596585e-22,1,0,38186448136912077e-23,1,-11023771229190515e-24,-44772215801458515e-23,-1,-9055868055440897e-24,-2756958394911635e-22,-1,4254755836541335e-23,-465005740579727e-21,-1,2896255857365304e-23,-30216338586797065e-23,-1,52971387276556925e-24,21490454571448936e-23,1,-2648569896734898e-23,-2149045883470535e-22,-1,0,-2752067587152851e-22,-1,-9055868055440897e-24,-2756958394911635e-22,-1,-5392895463529612e-24,-34811560567504785e-23,-1,-5788877643908563e-23,-2753614865014242e-22,-1,-337481083079183e-22,-40345764773519477e-23,-1,-1687405770667283e-23,-4034578751088702e-22,-1,18848313132480143e-24,-5286107125357375e-22,-1,0,-3600279399051942e-22,-1,0,-3600279399051942e-22,-1,0,-33277083844041044e-23,-1,0,-3600279399051942e-22,-1],uv:[.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812497019767761,.3591597080230713,.078125,.3591597080230713,.07812497019767761,.3591597080230713,.07812502980232239,.3591597080230713,.07812497019767761,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.07812502980232239,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.10937502980232239,.35736310482025146,.109375,.35736310482025146,.10937502980232239,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812497019767761,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812497019767761,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.10937502980232239,.35736310482025146,.10937502980232239,.35736310482025146,.10937497019767761,.35736310482025146,.10937497019767761,.35736310482025146,.109375,.35736310482025146,.10937497019767761,.35736310482025146,.10937497019767761,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.07812497019767761,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.07812497019767761,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.07812502980232239,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812497019767761,.3591597080230713,.07812497019767761,.3591597080230713,.078125,.3591597080230713,.07812497019767761,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812497019767761,.3591597080230713,.07812497019767761,.3591597080230713,.07812502980232239,.3591597080230713,.07812502980232239,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812497019767761,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812497019767761,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.07812497019767761,.3591597080230713,.07812502980232239,.3591597080230713,.07812502980232239,.3591597080230713,.07812497019767761,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.10937502980232239,.35736310482025146,.10937502980232239,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.10937502980232239,.35736310482025146,.109375,.35736310482025146,.10937502980232239,.35736310482025146,.10937502980232239,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.109375,.35736310482025146,.10937502980232239,.35736310482025146,.109375,.35736310482025146,.10937502980232239,.35736310482025146,.109375,.35736310482025146,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.078125,.3591597080230713,.078125,.3591597080230713,.07812502980232239,.3591597080230713,.109375,.35736310482025146,.078125,.3591597080230713,.078125,.3591597080230713,.109375,.35736310482025146,.10937502980232239,.35736310482025146,.10937502980232239,.35736310482025146,.07812497019767761,.3591597080230713,.07812502980232239,.3591597080230713],index:[0,1,2,2,3,0,3,2,4,5,6,7,5,7,8,7,9,10,8,7,10,11,12,13,11,14,12,12,15,16,13,12,16,17,18,19,18,17,20,21,19,18,22,20,17,23,4,24,4,23,3,24,25,23,26,27,28,27,29,28,27,30,31,27,26,32,33,34,35,34,33,36,35,37,33,36,38,34,39,40,41,39,41,42,40,43,41,40,44,43,41,45,46,41,43,45,42,41,46,42,46,47,48,49,50,49,51,52,50,53,54,51,49,48,55,56,57,56,58,59,56,60,58,56,61,62,57,56,63,57,63,64,63,59,65,66,67,68,66,68,69,70,68,71,70,69,68,72,73,74,73,72,75,74,76,72,77,78,79,78,80,81,79,82,83,79,78,84,85,86,87,85,88,89,88,90,91,88,85,87,86,92,66,93,94,95,93,64,96,93,96,97,64,63,96,97,96,98,97,98,94,92,67,66,92,86,85,99,100,101,44,102,43,44,103,102,43,104,45,43,102,104,105,106,107,105,107,108,106,105,109,109,110,106,109,111,112,113,114,115,114,116,117,114,113,116,118,119,120,119,118,121,121,122,119,123,124,125,124,123,126,125,124,127,128,129,130,129,131,132,129,128,133,133,131,129,134,135,136,75,137,73,137,75,138,139,140,141,139,142,143,139,144,145,144,139,146,145,147,140,146,143,148,53,149,150,53,50,149,53,150,151,149,50,49,29,27,152,152,31,153,94,98,154,94,93,97,94,154,155,156,157,158,157,156,159,158,160,161,162,47,163,162,164,47,164,165,166,164,167,47,164,162,168,164,168,169,163,170,171,167,164,166,172,173,174,173,172,175,173,176,177,178,179,180,178,181,182,178,180,183,178,184,179,182,184,178,182,181,185,185,186,182,187,188,189,188,187,190,189,191,192,193,194,195,191,189,188,192,196,197,90,88,87,90,198,199,91,90,199,131,133,200,131,201,202,131,202,203,202,201,204,203,202,205,203,206,207,208,209,210,209,208,211,211,212,213,214,215,168,168,162,171,169,168,215,165,164,169,216,217,218,218,219,216,220,221,222,221,220,223,224,225,226,226,227,224,171,162,163,111,109,105,112,45,104,228,229,230,229,228,231,232,233,234,233,232,235,236,237,238,237,236,239,240,241,242,240,242,243,241,244,242,241,245,244,246,247,248,246,248,249,247,240,243,247,243,248,250,251,252,250,252,253,250,254,255,254,250,253,251,256,257,251,257,252,196,192,191,258,259,260,259,261,260,143,262,148,143,146,139,263,144,264,263,145,144,265,266,267,266,265,268,268,269,266,270,271,272,271,270,273,271,274,275,276,277,278,277,276,279,277,280,278,281,282,283,282,284,283,282,281,285,283,284,286,287,288,289,288,287,290,288,291,289,289,291,292,293,294,295,294,293,296,294,297,295,295,297,298,299,300,301,300,299,302,300,303,301,301,303,304,305,306,307,306,305,308,306,309,307,307,309,310,311,312,313,312,311,314,312,315,313,313,315,316,317,318,319,318,317,320,320,321,318,322,323,324,323,322,325,325,326,323,327,328,329,328,327,330,330,331,328,332,333,334,333,332,335,335,336,333,337,338,339,338,337,340,340,341,338,342,343,344,343,342,345,345,346,343,147,145,263,140,139,145,142,139,141,142,347,348,142,349,143,141,350,142,351,352,353,353,352,354,354,355,353,356,357,358,357,356,359,357,360,361,359,360,357,362,363,364,363,365,366,363,362,367,368,369,370,369,371,372,373,369,368,371,369,373,355,354,374,355,374,375,375,374,376,377,378,379,377,379,380,381,382,383,382,384,385,382,386,387,383,387,388,387,383,382,389,390,391,389,391,392,390,393,394,390,394,391,391,207,395,391,394,207,392,395,396,392,391,395,397,398,399,397,400,398,398,400,401,401,402,403,401,403,398,61,56,55,62,404,405,62,60,56,62,406,60,407,408,409,407,409,410,408,407,411,138,75,412,138,412,413,413,412,414,82,81,415,82,79,84,416,417,198,417,199,198,199,417,418,419,405,404,419,420,421,405,419,421,404,62,61,422,411,407,423,411,422,423,424,411,424,423,425,426,427,428,429,430,431,429,432,430,431,430,433,431,433,434,435,436,437,436,435,438,437,436,439,438,440,436,438,441,442,443,444,445,444,443,446,445,444,447,448,449,450,450,449,451,451,452,453,384,382,381,385,454,382,385,384,455,456,457,347,456,458,457,458,456,459,457,458,460,461,462,463,464,465,466,464,467,468,465,469,470,465,471,466,465,464,472,466,467,464,466,473,467,472,474,465,402,475,403,402,401,476,477,478,479,478,480,479,480,481,479,482,483,420,482,420,419,484,485,486,485,484,487,488,431,489,488,429,431,489,431,434,489,434,490,491,492,493,491,493,494,493,495,496,494,493,496,497,498,499,499,498,500,499,501,502,503,504,483,503,483,482,505,506,507,508,475,402,509,504,503,509,510,504,393,132,394,393,511,132,394,203,207,512,513,514,513,512,515,514,516,517,518,519,520,518,433,519,518,521,522,518,523,524,523,522,525,523,525,526,523,527,524,522,523,518,521,518,520,528,529,530,529,528,531,532,533,534,533,532,535,536,537,538,537,536,539,527,540,524,540,434,433,540,541,434,440,438,442,442,542,440,442,490,542,543,544,545,544,543,546,547,548,549,548,547,550,551,552,553,552,551,554,555,556,557,555,558,559,556,555,559,557,560,561,562,563,564,564,565,562,566,564,563,567,568,569,568,567,570,570,571,568,572,559,558,571,562,565,565,568,571,560,557,556,510,509,573,574,575,576,575,574,577,474,578,579,474,472,580,467,581,582,583,584,585,585,584,586,586,587,588,589,590,591,590,592,593,591,590,594,595,596,597,596,598,599,596,595,600,601,602,603,602,601,604,604,605,606,607,608,609,608,607,610,610,611,612,613,614,615,614,613,616,616,617,618,619,620,621,620,619,622,622,623,624,625,626,627,626,625,628,628,629,630,631,632,633,632,631,634,634,635,636,637,638,639,639,638,640,640,641,642,643,644,645,645,644,646,646,647,648,649,650,651,651,650,652,652,653,654,655,656,657,657,656,658,658,659,660,661,662,663,663,662,664,664,665,666,667,668,669,669,668,670,670,671,672,471,473,466,473,673,581,473,479,673,469,579,674,469,465,474,469,674,386,470,454,675,470,471,465,676,677,678,676,679,677,678,677,680,681,682,683,682,684,685,686,683,682,684,682,681,687,688,689,689,688,679,689,679,676,30,27,32,31,152,27,690,691,692,690,692,693,38,36,694,38,695,179,696,697,698,698,699,700,698,701,699,698,697,701,699,702,700,59,63,56,703,700,702,703,704,705,703,702,706,704,703,706,704,706,707,708,709,710,710,709,711,710,711,712,81,82,84,81,84,78,713,714,715,713,716,714,714,717,715,715,717,718,717,714,719,65,98,96,65,96,63,720,705,704,716,705,720,716,713,705,721,722,723,102,110,104,102,724,110,725,726,727,726,725,728,729,728,725,730,731,732,731,730,733,733,730,734,122,121,735,736,488,489,736,489,737,737,490,441,737,489,490,180,695,738,180,738,739,739,738,740,739,740,741,742,743,744,712,711,745,712,746,747,748,262,349,748,147,263,748,263,749,748,348,750,262,143,349,262,748,749,349,142,348,749,263,264,702,699,751,160,158,157,695,38,694,179,752,38,179,695,180,176,173,175,753,754,755,753,37,35,37,755,756,155,154,757,757,758,155,759,760,761,758,757,762,762,763,758,718,717,764,718,764,765,213,209,211,186,184,182,186,752,184,186,766,767,186,185,768,766,768,769,767,770,771,768,766,186,769,772,766,773,774,775,775,776,773,777,778,779,778,777,780,781,782,783,783,784,781,770,767,766,771,785,752,771,786,785,787,788,789,788,787,790,788,791,789,789,792,787,789,793,792,794,795,796,795,794,797,798,799,800,799,798,801,802,803,804,803,802,805,806,807,808,806,809,810,809,811,812,809,812,810,808,813,814,813,808,807,814,815,816,807,806,810,817,818,819,818,816,815,818,817,820,816,818,820,815,814,813,811,821,822,811,822,812,763,762,823,824,825,826,824,826,827,269,268,828,274,271,273,280,277,829,321,320,830,326,325,831,331,330,832,336,335,833,341,340,834,346,345,835,750,147,748,348,748,349,836,837,838,837,836,839,838,840,841,365,363,367,842,843,844,843,845,846,843,847,845,847,843,842,845,847,848,841,849,850,849,841,840,840,838,837,481,480,851,481,673,479,501,499,500,852,853,854,852,855,856,852,854,855,852,856,857,857,858,859,857,856,858,860,861,862,861,863,862,863,861,864,864,865,866,867,868,869,867,870,868,867,869,871,872,869,873,872,871,869,747,874,875,874,747,746,746,712,745,876,765,877,876,878,879,878,870,867,765,876,879,765,879,718,880,881,882,880,882,883,882,881,884,870,878,876,885,886,887,888,886,885,889,890,891,889,892,890,892,889,893,893,894,895,893,896,892,897,898,899,897,899,900,898,897,901,452,451,449,200,201,131,511,129,132,511,130,129,132,131,203,132,203,394,902,903,904,902,904,905,581,579,578,581,578,582,581,674,579,581,467,473,579,469,474,578,474,580,582,468,467,865,871,872,865,864,906,906,871,865,906,864,861,884,907,882,907,884,908,909,910,911,911,912,909,854,913,741,855,741,914,786,793,785,786,771,770,785,793,35,785,35,34,752,186,767,752,179,184,752,785,34,752,34,38,752,767,771,908,915,907,915,908,916,917,918,919,916,920,915,920,921,922,741,740,914,741,855,854,516,514,513,923,924,925,923,926,924,925,927,928,925,924,927,929,930,931,930,929,932,931,933,934,932,929,935,936,937,938,938,937,939,940,941,942,941,940,943,944,945,946,946,945,947,948,949,950,949,951,950,950,952,948,894,893,889,895,953,954,955,956,957,956,955,958,959,960,961,960,959,962,963,964,965,964,963,966,406,62,405,967,968,969,968,967,821,968,821,811,970,971,972,970,973,971,973,974,975,973,975,971,976,977,978,977,976,979,980,970,972,980,972,981,974,978,977,974,977,975,921,920,916,982,983,984,983,982,985,587,586,584,593,594,590,598,596,600,606,602,604,612,608,610,618,614,616,624,620,622,630,626,628,636,632,634,641,640,638,647,646,644,653,652,650,659,658,656,665,664,662,671,670,668,674,581,673,986,736,737,986,737,987,987,737,441,987,441,988,989,990,991,990,989,992,991,933,931,991,990,933,991,931,930,433,518,524,433,524,540,993,42,994,993,39,42,994,47,167,994,42,47,347,350,456,347,142,350,350,995,996,350,141,995,793,789,791,793,791,753,793,753,35,793,786,792,859,858,997,207,206,998,207,998,395,998,206,999,206,203,205,110,109,104,104,109,112,1e3,929,934,934,929,931,1001,1002,1e3,1001,1e3,934,1002,935,1e3,1002,1001,1003,454,470,469,454,385,675,454,469,386,386,382,454,45,170,46,45,112,1004,1004,112,111,490,442,441,490,541,542,441,438,988,755,37,753,953,1005,951,953,857,859,953,1006,857,953,895,1005,1005,895,894,951,1006,953,951,949,1006,1006,1007,852,1006,949,1007,1006,852,857,46,163,47,170,163,46,170,45,1004,988,438,435,754,788,1008,754,753,791,791,788,754,992,1009,990,896,893,954,954,1010,896,954,893,895,954,859,1011,954,953,859,434,541,490,541,540,527,183,180,739,183,739,913,996,456,350,853,852,1007,1010,954,1011,913,854,853,913,739,741,935,929,1e3,935,1002,1012,1013,1014,935,1013,935,1012,1015,923,925,1015,925,1016]};function Sr(i){let e=C3(i,{architecture:!0}),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.fragmentShader=n.fragmentShader.replace("*(.70+brush*.30)*eveningLamp","*(.70+brush*.30)*mix(vec3(.48),sqrt(max(paintedAlbedo,vec3(0.))),.52)*eveningLamp"),n.fragmentShader=n.fragmentShader.replace("*(.25+.75*max(0.,lightNormal.y))","*mix(vec3(.48),sqrt(max(paintedAlbedo,vec3(0.))),.52)*(.30+.70*max(0.,dot(lightNormal,normalize(eveningCar+vec3(0.,.55,0.)-pw))))"),n.fragmentShader=n.fragmentShader.replace("*tailPool*surfaceResponse*eveningNight","*tailPool*surfaceResponse*mix(vec3(.48),sqrt(max(paintedAlbedo,vec3(0.))),.52)*(.30+.70*max(0.,dot(lightNormal,normalize(eveningCar+vec3(0.,.55,0.)-pw))))*eveningNight"),n.fragmentShader=n.fragmentShader.replace("float lampFace=max(0.,dot(lightNormal,normalize(delta)));","float lampFace=.15+.85*max(0.,dot(lightNormal,normalize(delta)));"),e.userData.siteShader=n},e.customProgramCacheKey=()=>"site90-material-light-v1",e}function h7(i){let e=Sr(i),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.fragmentShader=n.fragmentShader.replace("float surfaceResponse=1.;","float surfaceResponse=1.; broad=.5;brush=.5;scumble=.5;grain=.5;"),n.fragmentShader=n.fragmentShader.replace("vec3 paintedAlbedo=diffuseColor.rgb;",`vec3 paintedAlbedo=diffuseColor.rgb;
   // Dirt gathers at the feet; rubbed, elongated marks follow handling rather than UV islands.
   float dirtNoise=pnoise(pl.xz*5.+pl.y*.8);
   float footDirt=(1.-smoothstep(.03,.36,pl.y+(dirtNoise-.5)*.17));
   float smears=smoothstep(.53,.77,pnoise(vec2(pl.x*2.2+pl.z*3.,pl.y*12.)))*.16;
   float rubs=smoothstep(.72,.85,pnoise(vec2(pl.x*19.+pl.z*13.,pl.y*105.)))*(1.-smoothstep(7.,22.,distance(cameraPosition,pw)));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.115,.072),footDirt*(.24+dirtNoise*.23)+smears);
   diffuseColor.rgb=mix(diffuseColor.rgb,paintedAlbedo*.68+vec3(.17,.15,.12),rubs*.11);
   diffuseColor.rgb*=.96+.04*pnoise(pl.xz*3.+pl.y);
  `),n.fragmentShader=n.fragmentShader.replace("diffuseColor.rgb*=.71;","diffuseColor.rgb*=.94;"),n.fragmentShader=n.fragmentShader.replace("diffuseColor.rgb*=mix(vec3(1.),vec3(.026,.041,.067),eveningNight);",`
   vec3 plasticN=normalize(lightNormal),plasticL=normalize(eveningSun),plasticV=normalize(cameraPosition-pw);
   float plasticSheen=pow(max(0.,dot(plasticN,normalize(plasticL+plasticV))),12.);
   float plasticWrap=pow(max(0.,dot(-plasticN,plasticL)),2.);
   diffuseColor.rgb+=(vec3(.028,.024,.018)*plasticSheen+paintedAlbedo*.045*plasticWrap)*eveningDirect;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.026,.041,.067),eveningNight);`)},e.customProgramCacheKey=()=>"barrier90-weathered-polyethylene-v3",e}function M6(i,e,t){let n=[];i.scene.traverse(a=>{a.name==="Cul-de-sac center debris"&&n.push(a)});for(let a of n)a.removeFromParent(),a.geometry.dispose(),a.material.dispose();let r=new ct;for(let[a,o]of[["position",3],["normal",3],["uv",2]])r.setAttribute(a,new ke($1[a],o));r.setIndex($1.index);let s=[h7(14247461)];for(let[a,o,l,c,h]of[[0,-1.2,-.5,.32,0]]){let u=r.clone(),f=u.attributes.position;for(let v=0;v<f.count;v++){let _=f.getX(v),C=f.getY(v),w=f.getZ(v),E=Math.exp(-((_-.43)*(_-.43)*20+(C-.67)*(C-.67)*30));f.setZ(v,w-Math.sign(w)*.028*E)}u.rotateX(h),u.computeBoundingBox(),u.translate(0,-u.boundingBox.min.y,0),u.computeBoundingBox();let p=u.boundingBox.clone(),g=new ht(u,s[a]);g.name=a?"Fallen plastic barrier":"Upright plastic barrier",g.position.set(_t.x+o,i.surfaceGround(_t.x+o,_t.z+l)+.008,_t.z+l),g.rotation.y=c,g.castShadow=g.receiveShadow=!0,e.add(g),g.updateMatrixWorld(!0);let x=p.getCenter(new P).applyMatrix4(g.matrixWorld),m=p.getSize(new P);i.detailSolids.push({kind:"PLASTIC_BARRIER",x:x.x,z:x.z,hx:m.x/2,hz:m.z/2,yaw:-c,bottom:g.position.y,top:g.position.y+m.y});let d=u.attributes.position,S=u.index;for(let v=0;v<S.count;v++){let _=new P().fromBufferAttribute(d,S.getX(v)).applyMatrix4(g.matrixWorld);t.push(_.x,_.y,_.z)}}for(let a of i.detailSolids.filter(o=>o.kind==="PLASTIC_BARRIER")){let o=new ht(new mi(a.hx*2,a.hz*2),new tn({color:1515573,transparent:!0,opacity:.24,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));o.rotation.set(-Math.PI/2,0,-a.yaw),o.position.set(a.x,a.bottom-.004,a.z),o.name="Barrier ground contact",e.add(o)}u7(i,e,t),r.dispose(),i.detailTargets.barriers=new P(_t.x,i.surfaceGround(_t.x,_t.z)+.6,_t.z)}function u7(i,e,t){let n=(w,E)=>i.surfaceGround(w,E),r=w=>{w.updateMatrixWorld(!0);let E=w.geometry,R=E.attributes.position,M=E.index;for(let b=0;b<(M?M.count:R.count);b++){let I=new P().fromBufferAttribute(R,M?M.getX(b):b).applyMatrix4(w.matrixWorld);t.push(I.x,I.y,I.z)}},s=_t.x-.05,a=_t.z+.25,o=[];function l(w,E){let R=1+.1*Math.sin(E*5)+.06*Math.sin(E*9+1),M=s+Math.cos(E)*w*1.6*R,b=a+Math.sin(E)*w*.95*R;return[M,n(M,b)+.007+.19*Math.pow(1-w*w,2)*(1+.12*Math.sin(E*3)*w),b]}for(let w=0;w<7;w++)for(let E=0;E<36;E++){let R=E/36*Math.PI*2,M=(E+1)/36*Math.PI*2,b=w/7,I=(w+1)/7,U=[l(b,R),l(I,R),l(I,M),l(b,M)];for(let O of[0,2,1,0,3,2])o.push(...U[O])}let c=new ct;c.setAttribute("position",new ke(o,3)),c.computeVertexNormals();let h=Sr(7955276),u=h.onBeforeCompile;h.transparent=!0,h.depthWrite=!1,h.onBeforeCompile=w=>{u(w),w.fragmentShader=w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 gritDelta=(pw.xz-vec2(${s.toFixed(6)},${a.toFixed(6)}))/vec2(1.6,.95);float gritAngle=atan(gritDelta.y,gritDelta.x);float gritEdge=1.+.10*sin(gritAngle*5.)+.06*sin(gritAngle*9.+1.);float gritRadius=length(gritDelta)/gritEdge;diffuseColor.a*=1.-smoothstep(.70,1.,gritRadius);`)},h.customProgramCacheKey=()=>"barrier90-grit-edge";let f=new ht(c,h);f.name="Accumulated construction grit",f.receiveShadow=!0,e.add(f),r(f);let p=Sr(13216377),g=p.onBeforeCompile;p.onBeforeCompile=w=>{g(w),w.fragmentShader=w.fragmentShader.replace("float surfaceResponse=1.;","float surfaceResponse=1.; broad=.5;brush=.5;scumble=.5;grain=.5;"),w.fragmentShader=w.fragmentShader.replace("vec3 paintedAlbedo=diffuseColor.rgb;",`vec3 paintedAlbedo=diffuseColor.rgb;
   // Growth rings continue along the board and across both sawn ends.
   vec2 pineCross=vec2(pl.z+.061,(pl.y+.082)*1.12);
   float pineRadius=length(pineCross);
   float pineWarp=.0007*sin(pl.x*7.)+.0005*pnoise(vec2(pl.x*3.,pl.z*45.));
   float knotMask=0.;float knotRing=0.;
   for(int ki=0;ki<2;ki++){
    vec2 kp=vec2(pl.x-(ki==0?-.43:.38),pl.z-(ki==0?.008:-.024));
    float kr=length(kp/vec2(.035,.012));
    pineWarp+=.004*exp(-abs(kp.x)*8.)*exp(-abs(kp.y)*21.);
    knotMask=max(knotMask,1.-smoothstep(.55,1.4,kr));
    knotRing+=sin(kr*15.)*exp(-kr*1.2)*.035;
   }
   float ringPhase=(pineRadius+pineWarp)*1900.;
   float ringAA=max(.06,fwidth(ringPhase));
   float latewood=(1.-smoothstep(.08,.08+ringAA,abs(sin(ringPhase))))*.24;
   float fibers=pnoise(vec2(pl.x*5.,pl.z*2300.+pl.y*370.));
   vec3 pine=mix(vec3(1.04,.99,.88),vec3(.60,.43,.25),latewood);
   pine*=.94+fibers*.06+knotRing;
   pine=mix(pine,vec3(.47,.32,.18),knotMask*.64);
   if(abs(pl.x)>.919){float endRing=sin(pineRadius*1900.);pine*=.88+.05*endRing;}
   float split=(1.-smoothstep(.0004,.0012,abs(pl.z-.017-sin(pl.x*23.)*.0006)))*smoothstep(.68,.92,abs(pl.x));
   diffuseColor.rgb*=pine*(1.-split*.34);
  `)},p.customProgramCacheKey=()=>"barrier90-pine-six-foot-v1";let x=new ht(new Zn(1.84,.0381,.0889),p);x.name="Discarded two-by-four offcut",x.position.set(_t.x-1.32,0,_t.z+.9),x.rotation.set(.035,-.64,.012),x.updateMatrixWorld(!0);let m=-1/0,d=x.geometry.attributes.position;for(let w=0;w<d.count;w++){let E=new P().fromBufferAttribute(d,w).applyMatrix4(x.matrixWorld);m=Math.max(m,n(E.x,E.z)-E.y)}x.position.y=m+.003,e.add(x),r(x);let S=new mt().setFromObject(x),v=S.getCenter(new P);i.detailSolids.push({kind:"TIMBER",rideOverBoards:["LONGBOARD","HANDMEDOWN","CRUISER"],x:v.x,z:v.z,hx:.92,hz:.04445,yaw:-x.rotation.y,bottom:S.min.y,top:S.max.y});let _=new ls(1,0),C=Sr(9208434);for(let w=0;w<9;w++){let E=w*2.399,R=.8+w%3*.21,M=s+Math.cos(E)*R*1.25,b=a+Math.sin(E)*R*.8,I=new ht(_,C);I.scale.set(.025+w%3*.012,.014,.023),I.position.set(M,n(M,b)+.014,b),I.rotation.y=E,e.add(I)}}var d7=new xi,f7={asphalt:"../shared/p46-2f5eed34db08844b.png",concrete:"../shared/p46-84b318b41df5a8ad.png",worn:"../shared/p46-b71d639d85dd02f1.png",plywood:"../shared/p46-8e80f378e0945a8f.png",wood:"../shared/p46-b4a6d458fc09200f.png",soil:"../shared/p46-0c4aa879a4994188.png"},R3={};await Promise.all(Object.entries(f7).map(async([i,e])=>{let t=await d7.loadAsync(e);t.wrapS=t.wrapT=Yn,t.colorSpace=Kt,t.minFilter=yn,t.magFilter=Yt,t.anisotropy=4,R3[i]=t}));function T6(i,e="wood"){let t=Sr(i),n=t.onBeforeCompile;return t.customProgramCacheKey=()=>`spot146-color-${e}-${i}`,t.onBeforeCompile=r=>{n(r),r.uniforms.spotDiffuse={value:R3[e]},r.fragmentShader=`uniform sampler2D spotDiffuse;
`+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("vec3 paintedAlbedo=diffuseColor.rgb;",`vec3 paintedAlbedo=diffuseColor.rgb;
 vec3 spotN=abs(normalize(pn));vec2 spotUV=spotN.y>.55?pw.xz:spotN.x>.55?pw.zy:pw.xy;
 vec3 spotTex=texture2D(spotDiffuse,spotUV*${e==="wood"?".45":".65"}).rgb;
 // Source tiles are stored without hardware color conversion because other
 // legacy uses still sample them as data. Decode this color sample explicitly.
 vec3 spotLinear=pow(spotTex,vec3(2.2));
 // Preserve deliberately dark underside/cut-edge materials, rather than
 // multiplying every tile into the same brown paint.
 float spotValue=clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))/.34,.12,1.35);
 vec3 spotTint=diffuseColor.rgb/max(vec3(.025),vec3(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))));
 diffuseColor.rgb=spotLinear*spotValue*mix(vec3(1.),spotTint,.16);
 paintedAlbedo=diffuseColor.rgb;`)},t}var I3=Nn[58],ka=Nn[56],Va=Nn[60],P3=Math.hypot(Va.x-ka.x,Va.z-ka.z),Ha={x:I3.x,z:I3.z,tx:(Va.x-ka.x)/P3,tz:(Va.z-ka.z)/P3,plane:1.2,duration:3.2};function L3(i){let e=Ha,t=i.x-e.x,n=i.z-e.z;return{along:t*e.tx+n*e.tz,across:t*e.tz-n*e.tx}}function A6(i,e){if(i.gateExit||i.phase!=="coasting"||i.rider.holding)return!1;let t=i.rider,n=L3(e),r=L3(t),s=Ha;if(n.along>=s.plane||r.along<s.plane||r.along<=n.along)return!1;let a=(s.plane-n.along)/(r.along-n.along),o=n.across+(r.across-n.across)*a;return Math.abs(o)<1.12||Math.abs(o)>5.25||t.vx*s.tx+t.vz*s.tz<=0?!1:(i.gateExit={at:i.time,fromHeight:t.height??0},i.restartS=i.car.s,t.grind=null,t.manual=!1,t.pushStart=null,t.trick=null,t.bufferedTrick=null,i.combo&&(i.score+=Math.round(i.combo.base)*i.combo.multiplier,i.combo=null),!0)}function C6(i,e=!1){if(e||!i.gateExit)return 0;let t=Math.max(0,Math.min(1,(i.time-i.gateExit.at)/Ha.duration));return t*t*(3-2*t)}function R6(i,e){if(!i.gateExit||i.phase!=="coasting")return!1;let t=i.rider;return t.x+=t.vx*e,t.z+=t.vz*e,t.groundY=i.hazards?.skateHeight?.(t.x,t.z)??t.groundY,i.time-i.gateExit.at>=Ha.duration&&(t.vx=t.vz=0,i.phase="regroup",i.phaseTime=0),!0}var J1=class{constructor(e){this.vertices=e,this.size=4,this.cells=new Map,this.meta=new Float64Array(e.length/9*10);let t=[];for(let n=0;n<e.length;n+=9){let r=e.subarray(n,n+9),s=(r[5]-r[8])*(r[0]-r[6])+(r[6]-r[3])*(r[2]-r[8]);if(Math.abs(s)<1e-10)continue;let a=n/9,o=a*10,l=((r[1]-r[7])*(r[5]-r[8])+(r[4]-r[7])*(r[8]-r[2]))/s,c=((r[1]-r[7])*(r[6]-r[3])+(r[4]-r[7])*(r[0]-r[6]))/s,h=Math.min(r[0],r[3],r[6]),u=Math.max(r[0],r[3],r[6]),f=Math.min(r[2],r[5],r[8]),p=Math.max(r[2],r[5],r[8]);this.meta.set([s,l,c,r[7]-l*r[6]-c*r[8],Math.max(r[1],r[4],r[7]),h,u,f,p,0],o),t.push(a);for(let g=Math.floor(h/4);g<=Math.floor(u/4);g++)for(let x=Math.floor(f/4);x<=Math.floor(p/4);x++){let m=g+","+x;this.cells.has(m)||this.cells.set(m,[]),this.cells.get(m).push(a)}}this.ids=Uint32Array.from(t);for(let[n,r]of this.cells)this.cells.set(n,Uint32Array.from(r))}get triangles(){let e=this.vertices;return Array.from(this.ids,t=>({p:Array.from(e.subarray(t*9,t*9+9))}))}height(e,t){let n=this.vertices,r=this.meta;for(let s of this.cells.get(Math.floor(e/4)+","+Math.floor(t/4))??[]){let a=s*9,o=r[s*10],l=((n[a+5]-n[a+8])*(e-n[a+6])+(n[a+6]-n[a+3])*(t-n[a+8]))/o,c=((n[a+8]-n[a+2])*(e-n[a+6])+(n[a]-n[a+6])*(t-n[a+8]))/o,h=1-l-c;if(l>=-1e-6&&c>=-1e-6&&h>=-1e-6)return l*n[a+1]+c*n[a+4]+h*n[a+7]}}prepare(e,t,n,r){let s=new Map,a=this.meta;for(let l=Math.floor(e/4);l<=Math.floor(t/4);l++)for(let c=Math.floor(n/4);c<=Math.floor(r/4);c++){let h=l+","+c;s.set(h,(this.cells.get(h)??new Uint32Array).filter(u=>{let f=u*10;return a[f+5]<=t+.001&&a[f+6]>=e-.001&&a[f+7]<=r+.001&&a[f+8]>=n-.001}))}let o=Object.create(this);return o.cells=s,o}upperBound(e,t,n,r){let s=-1/0,a=this.meta;for(let o=Math.floor(e/4);o<=Math.floor(t/4);o++)for(let l=Math.floor(n/4);l<=Math.floor(r/4);l++)for(let c of this.cells.get(o+","+l)??[]){let h=c*10;a[h+5]>t+.001||a[h+6]<e-.001||a[h+7]>r+.001||a[h+8]<n-.001||(s=Math.max(s,Math.min(a[h+4],a[h+3]+a[h+1]*(a[h+1]>0?t:e)+a[h+2]*(a[h+2]>0?r:n))))}return s+.001}planeBound(e,t,n,r,s,a){let o=-1/0,l=this.meta,c=this.vertices;for(let h=Math.floor(e/4);h<=Math.floor(t/4);h++)for(let u=Math.floor(n/4);u<=Math.floor(r/4);u++)for(let f of this.cells.get(h+","+u)??[]){let p=f*10,g=f*9;if(l[p+5]>t+.001||l[p+6]<e-.001||l[p+7]>r+.001||l[p+8]<n-.001)continue;let x=l[p+1]-s,m=l[p+2]-a,d=Math.max(c[g+1]-s*c[g]-a*c[g+2],c[g+4]-s*c[g+3]-a*c[g+5],c[g+7]-s*c[g+6]-a*c[g+8]);o=Math.max(o,Math.min(d,l[p+3]+x*(x>0?t:e)+m*(m>0?r:n)))}return o+.001*(1+Math.abs(s)+Math.abs(a))}};function L6(i,e,t,n,r){i.rotation.set(0,i.rotation.y,0);let s=i.rotation.y,a=Math.cos(s),o=Math.sin(s),l=[];for(let g of t){let[x,,m]=g.pivot,d=i.position.x+a*x+o*m,S=i.position.z-o*x+a*m,v=n.height(d,S);if(v===void 0)continue;let _=s+g.steering.rotation.y,C=Math.cos(_),w=Math.sin(_),E=-1/0;for(let R of[-.075,0,.075])for(let M=-4;M<=4;M++){let b=M*.125,I=Math.sin(b)*g.radius,U=-Math.cos(b)*g.radius,O=n.height(d+C*R+w*I,S-w*R+C*I);O!==void 0&&(E=Math.max(E,O-U))}l.push({w:g,ground:v,center:E+.002})}if(l.length!==4)return;let c=l.filter(g=>g.w.front),h=l.filter(g=>!g.w.front),u=l.filter(g=>g.w.pivot[0]<0),f=l.filter(g=>g.w.pivot[0]>0),p=g=>g.reduce((x,m)=>x+m.ground,0)/g.length;i.position.y=p(l),e.rotation.set(Math.atan2(p(c)-p(h),2.8)+r,0,Math.atan2(p(f)-p(u),1.496));for(let g of l)g.w.steering.position.set(g.w.pivot[0],g.center-i.position.y,g.w.pivot[2])}var ti=(i,e,t)=>Math.max(e,Math.min(t,i)),Ga={LONGBOARD:{length:1.05,wheels:[[-.13503,-.41115],[-.13503,.41115],[.13503,-.41115],[.13503,.41115]]},HANDMEDOWN:{length:.98,wheels:[[-.08854,-.35328],[-.08854,.25767],[.08777,-.35328],[.08777,.25767]]},CRUISER:{length:.8,wheels:[[-.07109,-.2289],[-.07152,.21061],[.07108,-.22891],[.07066,.2106]]},STREET:{length:.79,wheels:[[-.05389,-.21487],[-.05389,.21487],[.05454,-.21487],[.05454,.21487]]}};function p7(i){return Ba(i)}function D3(i,e,t,n){let r=i.x-t.x,s=i.z-t.z,a=e.x-i.x,o=e.z-i.z,l=n+(t.radius??0),c=r*r+s*s-l*l;if(c<=0){let g=Math.hypot(r,s)||1;return{t:0,nx:r/g||1,nz:s/g,depth:l-Math.hypot(r,s)}}let h=a*a+o*o,u=r*a+s*o,f=u*u-h*c;if(h<1e-12||f<0)return null;let p=(-u-Math.sqrt(f))/h;return p<0||p>1?null:{t:p,nx:(r+a*p)/l,nz:(s+o*p)/l,depth:0}}function K1(i,e,t,n=0){let r=Math.cos(t.yaw??0),s=Math.sin(t.yaw??0),a=S=>({x:(S.x-t.x)*r+(S.z-t.z)*s,z:-(S.x-t.x)*s+(S.z-t.z)*r}),o=a(i),l=a(e),c=l.x-o.x,h=l.z-o.z,u=t.hx+n,f=t.hz+n,p=0,g=1,x=0,m=0,d=0;if(Math.abs(o.x)<=u&&Math.abs(o.z)<=f){let S=u-Math.abs(o.x),v=f-Math.abs(o.z);S<v?(x=Math.sign(o.x)||1,d=S):(m=Math.sign(o.z)||1,d=v)}else for(let[S,v,_,C]of[[o.x,c,u,0],[o.z,h,f,1]]){if(Math.abs(v)<1e-12){if(Math.abs(S)>_)return null;continue}let w=(-_-S)/v,E=(_-S)/v,R=-1;if(w>E&&([w,E]=[E,w],R=1),w>p&&(p=w,x=C===0?R:0,m=C===1?R:0),g=Math.min(g,E),p>g)return null}return p<0||p>1?null:{t:p,nx:x*r-m*s,nz:x*s+m*r,depth:d}}var U3=class{constructor(e,{surface:t=()=>0,curb:n=()=>{}}={}){this.layout=e,this.surface=t,this.curb=n,this.cells=new Map;for(let[r,s]of Object.entries(e))for(let[a,o]of s.entries()){o.type=r,o.id=r+a;let l=o.radius??Math.hypot(o.hx,o.hz);for(let c=Math.floor((o.x-l)/8);c<=Math.floor((o.x+l)/8);c++)for(let h=Math.floor((o.z-l)/8);h<=Math.floor((o.z+l)/8);h++){let u=c+","+h,f=this.cells.get(u)??[];f.push(o),this.cells.set(u,f)}}}nearby(e,t,n=1.2){let r=new Set;for(let s=Math.floor((Math.min(e.x,t.x)-n)/8);s<=Math.floor((Math.max(e.x,t.x)+n)/8);s++)for(let a=Math.floor((Math.min(e.z,t.z)-n)/8);a<=Math.floor((Math.max(e.z,t.z)+n)/8);a++)for(let o of this.cells.get(s+","+a)??[])r.add(o);return[...r]}attach(e){return e.hazards=this,e.hazardEvents=[],e.hazardSerial=0,e.hazardCooldown=new Map,e.rider.bump=0,e.rider.bumpVelocity=0,e.rider.bumpRoll=0,e.rider.bumpPitch=0,e}event(e,t,n=1,r={}){e.hazardEvents.push({serial:++e.hazardSerial,time:e.time,kind:t,strength:n,...r}),e.hazardEvents.length>24&&e.hazardEvents.shift()}tick(e,t){let n=e.rider;n.bumpVelocity+=(-n.bump*240-n.bumpVelocity*18)*t,n.bump+=n.bumpVelocity*t,n.bumpRoll*=Math.exp(-t*12),n.bumpPitch*=Math.exp(-t*12),e.phase==="crashed"&&(n.impactFlex=Math.max(0,(n.impactFlex??0)-t*2.5))}bump(e,t,n,r,s,a){let o=e.rider;if((e.hazardCooldown.get(a)??-1)>e.time)return;e.hazardCooldown.set(a,e.time+.16);let l=t==="MANHOLE",c=ti(n/7,.12,1.8)*La[e.options.board].bump,h=(l?.115:.025)*c;o.bumpVelocity=Math.min(1.1,o.bumpVelocity+(l?.3:.105)*c),o.bumpRoll+=r*(l?.032:.01)*c,o.bumpPitch+=s*(l?.025:.009)*c;let u=r||1;o.heading+=u*h,o.vx+=-Math.sin(o.heading)*u*h*.65,o.vz+=Math.cos(o.heading)*u*h*.65,o.wobble=ti(o.wobble+(l?.11:.018)*c,0,1.3),this.event(e,t,c,{id:a})}wheels(e,t){let n=Ga[t]??Ga.LONGBOARD,r=Math.cos(e.heading),s=Math.sin(e.heading);return n.wheels.map(([a,o])=>({x:e.x-r*o-s*a,z:e.z-s*o+r*a,side:Math.sign(a),front:-Math.sign(o)}))}riding(e,t,n){let r=e.rider,s={x:r.x,z:r.z,heading:r.heading},a=Math.hypot(r.vx,r.vz),o=this.wheels(t,e.options.board),l=this.wheels(s,e.options.board),c=this.nearby(t,s);if(r.height<.035){let f=null;for(let p of c)if(p.type==="drains")for(let g=0;g<4;g++){let x=K1(o[g],l[g],p,.015);x&&(!f||x.t<f.t)&&(f={...x,o:p})}if(f){let p=f,g=t.x+(r.x-t.x)*p.t,x=t.z+(r.z-t.z)*p.t;e.crash("GRATE"),e.board.x=g,e.board.z=x,e.board.vx=e.board.vz=0,e.board.pinned=!0,e.board.catchId=p.o.id,e.board.pinYaw=e.board.heading,e.rider.fallLift=Math.max(.02,r.height),e.rider.fallUp=ti(a*.18,.15,1.8),e.rider.throwForward=!0,this.event(e,"GRATE",ti(a/7,.2,2));return}for(let p=0;p<4;p++){let g=o[p],x=l[p];for(let S of c)if(S.type==="covers"){let v=Math.hypot(g.x-S.x,g.z-S.z)<S.radius,_=Math.hypot(x.x-S.x,x.z-S.z)<S.radius;(v!==_||!v&&D3(g,x,S,0))&&this.bump(e,"MANHOLE",a,g.side,g.front,S.id+"-"+p+(_?"in":"out"))}let m=this.curb(g.x,g.z),d=this.curb(x.x,x.z);m===void 0!=(d===void 0)&&this.bump(e,"SEAM",a,g.side,g.front,"seam-"+p)}}let h={x:r.x,z:r.z,heading:r.heading,vx:r.vx,vz:r.vz,height:r.height},u=this.solids(e,h,t,!0,!1,n);if(u){e.crash(u.o.kind),Object.assign(e.board,{x:h.x,z:h.z,vx:h.vx,vz:h.vz,heading:h.heading}),r.fallLift=Math.max(.01,r.height),r.fallUp=ti(a*.12,.1,1.3),r.throwForward=!0;return}this.solids(e,r,t,!1,!1,n)}solids(e,t,n,r,s,a){if(r&&t.pinned)return;let o=this.nearby(n,t,1.6).filter(R=>R.type==="solids"&&(s||e.options.rider==="BOSS"||!R.rideOverBoards?.includes(e.options.board)));if(!o.length)return;let l=this.surface(t.x,t.z),c=r?t.height??0:s?t.fallLift??0:t.height,h=Ga[e.options.board]??Ga.LONGBOARD,u=t.heading,f=Math.cos(u),p=Math.sin(u),g=r?[-h.length*.4,0,h.length*.4].map(R=>({dx:f*R,dz:p*R,r:.12,lo:l+c+.015,hi:l+c+.2})):s?this.bodyProbes(e,l,c):[{dx:0,dz:0,r:.25,lo:l+c+.1,hi:l+c+1.75}],x=null;for(let R of o)for(let M of g){let b={x:n.x+M.dx,z:n.z+M.dz},I={x:t.x+M.dx,z:t.z+M.dz},U=R.radius?D3(b,I,R,M.r):K1(b,I,R,M.r);if(!U)continue;let O=n.x+(t.x-n.x)*U.t,V=n.z+(t.z-n.z)*U.t,H=!s&&R.rampSupport&&this.skateHeight&&y3(O+M.dx,V+M.dz)!=null,G=H?this.skateHeight(O+M.dx,V+M.dz):this.surface(O,V),j=G-l,X=H?Math.min(R.top,G-.013):R.top;M.hi+j<R.bottom||M.lo+j>X||(!x||U.t<x.t)&&(x={...U,o:R})}if(!x)return;let m=x,d=t.x-n.x,S=t.z-n.z,v=t.vx*m.nx+t.vz*m.nz;if(t.x=n.x+d*m.t+m.nx*(m.depth+.008),t.z=n.z+S*m.t+m.nz*(m.depth+.008),v>=0)return;let _=-v,C=r?.28:.12;t.vx-=(1+C)*v*m.nx,t.vz-=(1+C)*v*m.nz;let w=t.vx*-m.nz+t.vz*m.nx;if(t.vx+=m.nz*w*.2,t.vz-=m.nx*w*.2,!s&&!r){let R=t.vx,M=t.vz;e.crash(m.o.kind,_),e.board.vx=R*.7,e.board.vz=M*.7,t.fallUp=Math.min(1,_*.12),t.fallLift=.01}t.impactFlex=Math.min(1,_/5),t.impactTurn=ti((t.impactTurn??0)+(m.nx*p-m.nz*f)*_*.1,-1.2,1.2),t.heading+=ti((m.nx*p-m.nz*f)*_*.045,-.35,.35);let E=m.o.id+(r?"board":"body");return(e.hazardCooldown.get(E)??-1)<e.time&&(this.event(e,r?"BOARD_IMPACT":"BODY_IMPACT",ti(_/6,.1,2),{obstacle:m.o.kind}),e.hazardCooldown.set(E,e.time+.18)),m}bodyProbes(e,t,n){let r=p7(e),s=Math.cos(r.yaw),a=Math.sin(r.yaw),o=Math.cos(r.roll),l=Math.sin(r.roll),c=Math.cos(r.pitch),h=Math.sin(r.pitch),u=[[-.6,.22],[-.24,.28],[.16,.3],[.62,.2]].map(([p,g])=>{let x=-l*p,m=o*p*c,d=o*p*h;return{dx:s*x+a*d,dz:-a*x+s*d,y:m,r:g}}),f=Math.min(...u.map(p=>p.y-p.r));return u.map(p=>({...p,lo:t+n+p.y-f-p.r,hi:t+n+p.y-f+p.r}))}crashed(e,t,n,r){this.solids(e,e.rider,t,!1,!0,r),this.solids(e,e.board,n,!0,!0,r);let s=e.board;if(!s.pinned){for(let a of this.nearby(n,s))if(a.type==="drains"){let o=K1(n,s,a,.08);if(o){s.x=n.x+(s.x-n.x)*o.t,s.z=n.z+(s.z-n.z)*o.t,s.vx=s.vz=0,s.pinned=!0,s.catchId=a.id,this.event(e,"GRATE",.5);break}}}}};function B6(i){let e=i.rider.crashMotion??{},t=e.reason??i.stats?.crashReason,n=e.speed??0,r=n>=6.5||(e.impactSpeed??0)>=4.5||(e.fallHeight??0)>.55&&(e.verticalSpeed??0)<-2.8,s=!!e.landedDirt,a=r&&!s,o=t==="WOBBLE"||t==="SLIDE"||Math.abs(e.lateralSpeed??0)>Math.abs(e.forwardSpeed??1/0)*.65?"HIP_SLIDE":t==="CAR"||(e.forwardSpeed??1)<-.5?"BACK_RECOIL":n>=4.5&&t!=="TRIP"?"SHOULDER_ROLL":"FORWARD_TRIP";return o==="HIP_SLIDE"?{variant:o,hard:a,fall:"Hips",getup:a?null:"GetUpHips",duration:1.533333,recoveryDuration:a?0:1.533333}:o==="BACK_RECOIL"?{variant:o,hard:a,fall:"SlipBackwards",getup:a?null:"GetUpBackwards",duration:1.7,recoveryDuration:a?0:1.833333}:r?{variant:o,hard:a,fall:"Shoulders",getup:s?"GetUpForwards":null,duration:3.433333,recoveryDuration:s?1.533333:0}:{variant:o,hard:a,fall:o==="SHOULDER_ROLL"?"Rolling":"RunOutQuick",getup:null,duration:o==="SHOULDER_ROLL"?2.733333:2.066667,recoveryDuration:0}}var N3=Object.freeze({reference:{pixelRatio:1.5,paintSamples:8},resolution:{pixelRatio:1.25,paintSamples:8},paint:{pixelRatio:1.5,paintSamples:4},balanced:{pixelRatio:1.25,paintSamples:4},mobile:{pixelRatio:1.15,paintSamples:4}});function m7(i=globalThis.location?.search??"",e=globalThis.matchMedia?.("(pointer: coarse)").matches??globalThis.innerWidth<=700){let t=new URLSearchParams(i),n=t.get("quality")??(e?"mobile":"reference"),r=Object.hasOwn(N3,n)?n:"balanced";return{...N3[r],name:r,mobile:e,powerPreference:t.get("power")==="default"?"default":"low-power"}}var V6=m7();export{Dt as a,Ut as b,Ko as c,Yn as d,Yt as e,yn as f,qt as g,di as h,H3 as i,f1 as j,ae as k,hn as l,P as m,at as n,Bt as o,mt as p,Ke as q,bt as r,ze as s,tn as t,Lt as u,ke as v,ct as w,ht as x,Zn as y,dn as z,At as A,ci as B,To as C,fi as D,c0 as E,wo as F,Eo as G,h0 as H,Ao as I,Co as J,Ro as K,f0 as L,Io as M,m0 as N,is as O,rs as P,Uo as Q,ls as R,No as S,mi as T,zo as U,Fo as V,Oo as W,Bo as X,ko as Y,Vo as Z,xi as _,Ho as $,_i as aa,Xo as ba,Yo as ca,n3 as da,s8 as ea,a8 as fa,o8 as ga,l8 as ha,u3 as ia,Ai as ja,Ra as ka,k5 as la,d8 as ma,Mt as na,_t as oa,zn as pa,Nn as qa,p3 as ra,f8 as sa,W5 as ta,Nt as ua,vr as va,_s as wa,F1 as xa,m8 as ya,vs as za,O1 as Aa,g8 as Ba,x8 as Ca,_8 as Da,v8 as Ea,y8 as Fa,Q8 as Ga,yr as Ha,ei as Ia,w3 as Ja,rn as Ka,s6 as La,a6 as Ma,E3 as Na,Ii as Oa,p6 as Pa,m6 as Qa,c7 as Ra,C3 as Sa,Sr as Ta,M6 as Ua,R3 as Va,T6 as Wa,S8 as Xa,V1 as Ya,b8 as Za,T8 as _a,C8 as $a,R8 as ab,La as bb,$5 as cb,P8 as db,J5 as eb,L8 as fb,Qn as gb,Na as hb,zt as ib,x3 as jb,gt as kb,v3 as lb,q1 as mb,Da as nb,F8 as ob,y3 as pb,O8 as qb,B8 as rb,k8 as sb,A6 as tb,C6 as ub,R6 as vb,H8 as wb,s7 as xb,G8 as yb,J1 as zb,L6 as Ab,M3 as Bb,Ba as Cb,Ga as Db,p7 as Eb,D3 as Fb,K1 as Gb,U3 as Hb,B6 as Ib,$8 as Jb,J8 as Kb,K8 as Lb,V6 as Mb};
