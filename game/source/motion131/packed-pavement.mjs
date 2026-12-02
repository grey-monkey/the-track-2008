// Same triangle order and double-precision plane coefficients as the original
// sampler. Typed storage avoids a coordinate array and object per triangle.
// Build 183: point lookups use a one-metre index with integer keys. Each cell
// lists the same triangles in the same order (every triangle whose box touches
// it), so the first containing triangle, and the height, are unchanged; a
// lookup scans a handful of triangles instead of a 4 m cell full of curb.
const FINE=(x,z)=>(x+32768)*65536+(z+32768);
export class PavementContact {
 constructor(positions){this.vertices=positions;this.size=4;this.cells=new Map();this.meta=new Float64Array(positions.length/9*10);const ids=[];
  for(let i=0;i<positions.length;i+=9){const p=positions.subarray(i,i+9),den=(p[5]-p[8])*(p[0]-p[6])+(p[6]-p[3])*(p[2]-p[8]);if(Math.abs(den)<1e-10)continue;const id=i/9,j=id*10,gx=((p[1]-p[7])*(p[5]-p[8])+(p[4]-p[7])*(p[8]-p[2]))/den,gz=((p[1]-p[7])*(p[6]-p[3])+(p[4]-p[7])*(p[0]-p[6]))/den,xa=Math.min(p[0],p[3],p[6]),xb=Math.max(p[0],p[3],p[6]),za=Math.min(p[2],p[5],p[8]),zb=Math.max(p[2],p[5],p[8]);this.meta.set([den,gx,gz,p[7]-gx*p[6]-gz*p[8],Math.max(p[1],p[4],p[7]),xa,xb,za,zb,0],j);ids.push(id);
   for(let x=Math.floor(xa/4);x<=Math.floor(xb/4);x++)for(let z=Math.floor(za/4);z<=Math.floor(zb/4);z++){const key=x+','+z;if(!this.cells.has(key))this.cells.set(key,[]);this.cells.get(key).push(id);}
  }this.ids=Uint32Array.from(ids);for(const [key,values]of this.cells)this.cells.set(key,Uint32Array.from(values));
  const fine=new Map();for(const id of ids){const j=id*10,m=this.meta;for(let x=Math.floor(m[j+5]-.001);x<=Math.floor(m[j+6]+.001);x++)for(let z=Math.floor(m[j+7]-.001);z<=Math.floor(m[j+8]+.001);z++){const key=FINE(x,z);let list=fine.get(key);if(!list)fine.set(key,list=[]);list.push(id);}}
  for(const [key,values]of fine)fine.set(key,Uint32Array.from(values));this.fine=fine;
 }
 get triangles(){const v=this.vertices;return Array.from(this.ids,id=>({p:Array.from(v.subarray(id*9,id*9+9))}));}
 height(x,z){const p=this.vertices,m=this.meta,list=this.fine.get(FINE(Math.floor(x),Math.floor(z)));if(!list)return undefined;for(let k=0;k<list.length;k++){const id=list[k];const i=id*9,d=m[id*10],a=((p[i+5]-p[i+8])*(x-p[i+6])+(p[i+6]-p[i+3])*(z-p[i+8]))/d,b=((p[i+8]-p[i+2])*(x-p[i+6])+(p[i]-p[i+6])*(z-p[i+8]))/d,c=1-a-b;if(a>=-1e-6&&b>=-1e-6&&c>=-1e-6)return a*p[i+1]+b*p[i+4]+c*p[i+7];}return undefined;}
 prepare(xa,xb,za,zb){const cells=new Map(),m=this.meta;for(let x=Math.floor(xa/4);x<=Math.floor(xb/4);x++)for(let z=Math.floor(za/4);z<=Math.floor(zb/4);z++){const key=x+','+z;cells.set(key,(this.cells.get(key)??new Uint32Array()).filter(id=>{const j=id*10;return m[j+5]<=xb+.001&&m[j+6]>=xa-.001&&m[j+7]<=zb+.001&&m[j+8]>=za-.001;}));}const prepared=Object.create(this);prepared.cells=cells;return prepared;}
 upperBound(x0,x1,z0,z1){let y=-Infinity;const m=this.meta;for(let x=Math.floor(x0/4);x<=Math.floor(x1/4);x++)for(let z=Math.floor(z0/4);z<=Math.floor(z1/4);z++)for(const id of this.cells.get(x+','+z)??[]){const j=id*10;if(m[j+5]>x1+.001||m[j+6]<x0-.001||m[j+7]>z1+.001||m[j+8]<z0-.001)continue;y=Math.max(y,Math.min(m[j+4],m[j+3]+m[j+1]*(m[j+1]>0?x1:x0)+m[j+2]*(m[j+2]>0?z1:z0)));}return y+.001;}
 planeBound(x0,x1,z0,z1,gx,gz){let y=-Infinity;const m=this.meta,p=this.vertices;for(let x=Math.floor(x0/4);x<=Math.floor(x1/4);x++)for(let z=Math.floor(z0/4);z<=Math.floor(z1/4);z++)for(const id of this.cells.get(x+','+z)??[]){const j=id*10,i=id*9;if(m[j+5]>x1+.001||m[j+6]<x0-.001||m[j+7]>z1+.001||m[j+8]<z0-.001)continue;const ax=m[j+1]-gx,az=m[j+2]-gz,top=Math.max(p[i+1]-gx*p[i]-gz*p[i+2],p[i+4]-gx*p[i+3]-gz*p[i+5],p[i+7]-gx*p[i+6]-gz*p[i+8]);y=Math.max(y,Math.min(top,m[j+3]+ax*(ax>0?x1:x0)+az*(az>0?z1:z0)));}return y+.001*(1+Math.abs(gx)+Math.abs(gz));}
}
