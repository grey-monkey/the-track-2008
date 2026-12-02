// Splits the approved Track logo into stacked layers for the Build 182 intro.
// Every layer keeps the original canvas and transforms, so the layers stacked
// together draw exactly the original logo. Run: node authoring/split-logo182.cjs
const fs=require('fs'),path=require('path');
const src=path.join(__dirname,'../source/assets/the-track-logo-white.svg'),out=path.join(__dirname,'../source/assets/intro182');
const svg=fs.readFileSync(src,'utf8');
// Return [start,end) of the element that opens at `start` (handles nested <g>).
function element(s,start){
 const name=/^<([a-z]+)/.exec(s.slice(start))[1];
 const openEnd=s.indexOf('>',start);if(s[openEnd-1]==='/')return [start,openEnd+1];
 let depth=1,i=openEnd+1;const tag=new RegExp(`<(/?)${name}\\b[^>]*?(/?)>`,'g');tag.lastIndex=i;
 for(let m;(m=tag.exec(s));){if(m[2]==='/')continue;depth+=m[1]?-1:1;if(!depth)return [start,tag.lastIndex];}
 throw Error('Unbalanced '+name);
}
// Direct children (elements) of the element spanning [a,b).
function children(s,a,b){const list=[];let i=s.indexOf('>',a)+1;const close=s.lastIndexOf('</',b-1);while(i<close){const next=s.indexOf('<',i);if(next<0||next>=close)break;const [x,y]=element(s,next);list.push([x,y]);i=y;}return list;}
const openTag=(s,[a])=>s.slice(a,s.indexOf('>',a)+1);
const root=element(svg,svg.indexOf('<svg'));
const [frame]=children(svg,...root);                 // translate(40 30)
const [paint]=children(svg,...frame);                // fill #fff
const [script,strike,body]=children(svg,...paint);
const [letters,rule,year]=children(svg,...body);
const wrap=inner=>svg.slice(0,frame[0])+openTag(svg,frame)+openTag(svg,paint)+inner+'</g></g></svg>\n';
const part=r=>svg.slice(...r),inBody=r=>openTag(svg,body)+part(r)+'</g>';
const layers={script:part(script),strike:part(strike),track:inBody(letters),rule:inBody(rule),year:inBody(year)};
fs.mkdirSync(out,{recursive:true});
for(const [name,inner]of Object.entries(layers))fs.writeFileSync(path.join(out,`logo-${name}.svg`),wrap(inner));
// Sanity check: the layers contain every path of the original, once.
const count=s=>(s.match(/<path\b/g)||[]).length;
const total=Object.values(layers).reduce((n,s)=>n+count(s),0);
if(total!==count(svg))throw Error(`Layer paths ${total} != original ${count(svg)}`);
console.log(Object.fromEntries(Object.entries(layers).map(([k,v])=>[k,count(v)+' paths'])));
