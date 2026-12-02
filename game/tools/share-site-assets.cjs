// Publishing helper for the site repository (the folder above game/).
// After a new build folder is copied in and staged (git add buildNNN), run:
//   node game/tools/share-site-assets.cjs . --dry   (must report missingCount 0)
//   node game/tools/share-site-assets.cjs .
//   git checkout -- buildNNN shared
// then delete the untracked p46-* copies left in buildNNN/ once each is
// confirmed identical to its copy in shared/. See START-HERE-GAME-DESIGN.md,
// section 14. Used to publish Builds 183, 184 and 185.
//
// Share build assets across the published site (Build 183).
// Every build folder carried its own copy of the same content-named assets
// (p46-<16 hex>.<ext>). This moves each asset to shared/<name> once and points
// the pages that load it there, working on the git index only (no checkout):
// asset entries are re-pointed by blob id, and the html/js/css files that sit
// next to moved assets get "./<name>" rewritten to "<relative path to
// shared>/<name>". A name with two different contents stays where it is.
// Names written inside compressed assets (textures named in .model.gz files)
// are resolved by the game relative to the page, so they also stay in every
// folder that held them (pages keep pointing there) and get a copy in shared/
// as well. Asset files themselves are never edited (shared CSS refers to its
// fonts as ./<name>, which are shared too).
//   node share-site-assets.cjs <repo> [--dry]
const {spawnSync}=require('child_process');const path=require('path');const zlib=require('zlib');
const repo=process.argv[2],dry=process.argv.includes('--dry');
const git=(args,input)=>{const r=spawnSync('git',args,{cwd:repo,input,maxBuffer:1<<30,encoding:input===undefined?'buffer':undefined});if(r.status!==0)throw new Error('git '+args.join(' ')+': '+r.stderr);return r.stdout;};
const ASSET=/^p46-[0-9a-f]{16}\.[A-Za-z0-9]+(?:\.[A-Za-z0-9]+)?$/,PAGE=/\.(html|js|mjs|css)$/i,NAME=/p46-[0-9a-f]{16}\.[A-Za-z0-9]+(?:\.[A-Za-z0-9]+)?/g;
const TAB=String.fromCharCode(9),NL=String.fromCharCode(10);
const entries=git(['ls-files','-s','-z']).toString('utf8').split('\0').filter(Boolean).map(l=>{const [meta,p]=l.split(TAB);const [mode,sha,stage]=meta.split(' ');return {mode,sha,stage,path:p};});
const byPath=new Map(entries.map(e=>[e.path,e]));
const dirOf=p=>{const d=path.posix.dirname(p);return d==='.'?'':d;};
const readBlobs=shas=>{if(!shas.length)return [];const out=git(['cat-file','--batch'],shas.join(NL)+NL);let at=0;const list=[];for(const sha of shas){const nl=out.indexOf(10,at);const size=+out.subarray(at,nl).toString().split(' ')[2];list.push(out.subarray(nl+1,nl+1+size));at=nl+1+size+1;}return list;};
// Group assets by name; a name with more than one content stays put.
const names=new Map();
for(const e of entries){const base=path.posix.basename(e.path);if(!ASSET.test(base))continue;let n=names.get(base);if(!n){n={shas:new Set(),paths:[]};names.set(base,n);}n.shas.add(e.sha);n.paths.push(e.path);}
// Names inside compressed assets, per compressed asset.
const modelNames=new Map(),embedded=new Set();
{const gz=[...names].filter(([n,v])=>/\.gz$/.test(n)&&v.shas.size===1).map(([n,v])=>[n,[...v.shas][0]]);const bodies=readBlobs(gz.map(([,sha])=>sha));
 gz.forEach(([n],i)=>{let text='';try{text=zlib.gunzipSync(bodies[i]).toString('latin1');}catch{}const set=new Set([...text.matchAll(NAME)].map(m=>m[0]).filter(x=>x!==n));if(set.size){modelNames.set(n,set);for(const x of set)embedded.add(x);}});}
const moved=new Map(),kept=new Map(),conflicts=[];
for(const [name,n] of names){if(n.shas.size>1){conflicts.push(name);continue;}(embedded.has(name)?kept:moved).set(name,[...n.shas][0]);}
const assetDirs=new Set();for(const [name] of moved)for(const p of names.get(name).paths)if(dirOf(p)!=='shared')assetDirs.add(dirOf(p));
// Pages to rewrite: html/js/css directly inside a folder that held moved assets.
const pages=entries.filter(e=>assetDirs.has(dirOf(e.path))&&PAGE.test(e.path)&&!ASSET.test(path.posix.basename(e.path)));
const contents=new Map();readBlobs(pages.map(e=>e.sha)).forEach((b,i)=>contents.set(pages[i].path,b.toString('latin1')));
const REF=/(["'(])(\.\/)?(p46-[0-9a-f]{16}\.[A-Za-z0-9]+(?:\.[A-Za-z0-9]+)?)/g;
const rewritten=new Map();let refs=0;
for(const e of pages){
 const dir=dirOf(e.path),rel=path.posix.relative(dir||'.','shared')||'shared';
 const text=contents.get(e.path);let n=0;
 const next=text.replace(REF,(all,q,dot,name)=>{if(!moved.has(name))return all;n++;return q+rel+'/'+name;});
 if(n){rewritten.set(e.path,next);refs+=n;}
}
// New index: moved assets under shared/ only, kept assets in place and in shared/, pages re-pointed.
const info=[];let removed=0,bytes=0;
for(const [name,sha] of moved){
 for(const p of names.get(name).paths)if(p!=='shared/'+name){info.push('0 0000000000000000000000000000000000000000'+TAB+p);removed++;}
 if(!byPath.has('shared/'+name))info.push('100644 '+sha+TAB+'shared/'+name);
}
for(const [name,sha] of kept)if(!byPath.has('shared/'+name))info.push('100644 '+sha+TAB+'shared/'+name);
for(const [p,text] of rewritten){
 const sha=dry?'0'.repeat(40):git(['hash-object','-w','--stdin'],Buffer.from(text,'latin1')).toString().trim();
 info.push(byPath.get(p).mode+' '+sha+TAB+p);bytes+=text.length;
}
// Static check: every ./ or ../shared/ asset reference in every page resolves,
// and every page that loads a model still has the model's textures beside it
// (and shared/ has them beside the model).
const after=new Set(entries.map(e=>e.path));
for(const [name] of moved){for(const p of names.get(name).paths)after.delete(p);after.add('shared/'+name);}
for(const [name] of kept)after.add('shared/'+name);
const CHECK=/(["'(])((?:\.\.?\/)*(?:shared\/)?)(p46-[0-9a-f]{16}\.[A-Za-z0-9]+(?:\.[A-Za-z0-9]+)?)/g,missing=[];
const checkText=(file,text)=>{const dir=dirOf(file);for(const m of text.matchAll(CHECK)){let target=path.posix.normalize(path.posix.join(dir,m[2]||'./',m[3]));if(!after.has(target)){const alt=m[3].replace(/\.[A-Za-z0-9]+$/,'');if(ASSET.test(alt)&&after.has(path.posix.normalize(path.posix.join(dir,m[2]||'./',alt))))continue;missing.push(file+' -> '+target);}}};
for(const e of pages)checkText(e.path,rewritten.get(e.path)??contents.get(e.path));
const sharedCss=[...moved.keys()].filter(n=>/\.css$/.test(n));readBlobs(sharedCss.map(n=>moved.get(n))).forEach((b,i)=>checkText('shared/'+sharedCss[i],b.toString('latin1')));
let modelPages=0;
for(const e of pages){const text=rewritten.get(e.path)??contents.get(e.path),dir=dirOf(e.path);let uses=false;
 for(const [model,set] of modelNames)if(text.includes(model)){uses=true;for(const t of set){const p=path.posix.join(dir||'.',t);if(!after.has(p))missing.push(e.path+' (model '+model+') -> '+p);if(!after.has('shared/'+t))missing.push('shared/'+t+' (beside '+model+')');}}
 if(uses)modelPages++;}
const sizeOf=new Map();{const out=git(['cat-file','--batch-check'],[...new Set(entries.map(e=>e.sha))].join(NL)+NL).toString().trim().split(NL);for(const l of out){const [sha,,size]=l.split(' ');sizeOf.set(sha,+size);}}
const before=entries.reduce((s,e)=>s+(sizeOf.get(e.sha)||0),0);
let total=0;for(const p of after){const e=byPath.get(p);total+=e?(sizeOf.get(e.sha)||0):(sizeOf.get(moved.get(path.posix.basename(p))??kept.get(path.posix.basename(p)))||0);}
console.log(JSON.stringify({assetNames:names.size,moved:moved.size,kept:[...kept.keys()],models:[...modelNames.keys()],conflicts,assetDirs:assetDirs.size,removedCopies:removed,pagesChecked:pages.length,pagesRewritten:rewritten.size,refsRewritten:refs,pagesLoadingModels:modelPages,missing:missing.slice(0,20),missingCount:missing.length,publishedBeforeGB:+(before/1e9).toFixed(3),publishedAfterGB:+(total/1e9).toFixed(3)},null,1));
if(missing.length)process.exit(2);
if(!dry){git(['update-index','--index-info'],info.join(NL)+NL);console.log('index updated:',info.length,'entries');}
