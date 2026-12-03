// Publish a build to thetrack2008.com (the grey-monkey/the-track-2008-game
// repository, served by GitHub Pages from its main branch).
//   node game/tools/publish-domain.cjs <game/build> <the-track-2008-game checkout> [--dry]
// The game is served from the root of that repository: the build's
// playtestNNN.html becomes index.html, with the poster added as the link
// preview image and the tab icon. Every other build file is copied beside it.
// Game files left from an earlier build (p46-* assets, pNNN-* scripts) that
// the new build no longer uses are deleted, and credits/ is replaced with
// game/credits/. Nothing else in the repository is touched (CNAME,
// .nojekyll, the poster files). Then commit and push there.
const fs=require('fs'),path=require('path');
const [buildDir,siteDir]=process.argv.slice(2).filter(a=>!a.startsWith('--')),dry=process.argv.includes('--dry');
if(!buildDir||!siteDir)throw new Error('usage: node publish-domain.cjs <game/build> <the-track-2008-game checkout> [--dry]');
for(const need of ['CNAME','the track poster.jpg'])if(!fs.existsSync(path.join(siteDir,need)))throw new Error(siteDir+' has no '+need+': is this the the-track-2008-game checkout?');
const GAME=/^p\d+-[A-Za-z0-9_-]+\.[A-Za-z0-9]+(?:\.[A-Za-z0-9]+)?$/;
const built=fs.readdirSync(buildDir),pages=built.filter(n=>/^playtest\d+\.html$/.test(n));
if(pages.length!==1)throw new Error('expected one playtestNNN.html in '+buildDir+', found '+pages.length);
const files=built.filter(n=>GAME.test(n));
if(files.length+1!==built.length)throw new Error('unexpected files in '+buildDir+': '+built.filter(n=>n!==pages[0]&&!GAME.test(n)).join(', '));
const SITE='https://thetrack2008.com/',POSTER=SITE+'the%20track%20poster.jpg';
const preview=`<link rel="canonical" href="${SITE}">
<link rel="icon" href="the%20track%20poster.jpg" type="image/jpeg">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Track: 2008">
<meta property="og:title" content="The Track: 2008">
<meta property="og:description" content="Cruising in this October.">
<meta property="og:url" content="${SITE}">
<meta property="og:image" content="${POSTER}">
<meta property="og:image:secure_url" content="${POSTER}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="853">
<meta property="og:image:height" content="1280">
<meta property="og:image:alt" content="The Track: 2008 poster. A skateboarder is towed behind a black sedan at sunset. Cruising in this October.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="The Track: 2008">
<meta name="twitter:description" content="Cruising in this October.">
<meta name="twitter:image" content="${POSTER}">
<meta name="twitter:image:alt" content="The Track: 2008 poster. Cruising in this October.">
`;
let html=fs.readFileSync(path.join(buildDir,pages[0]),'utf8');
if(html.split('</head>').length!==2)throw new Error(pages[0]+' should have exactly one </head>');
html=html.replace('</head>',()=>preview+'</head>');
const keep=new Set(files),stale=fs.readdirSync(siteDir).filter(n=>GAME.test(n)&&!keep.has(n));
const fresh=files.filter(n=>{const p=path.join(siteDir,n);return !fs.existsSync(p)||fs.statSync(p).size!==fs.statSync(path.join(buildDir,n)).size;});
if(!dry){
 for(const n of stale)fs.unlinkSync(path.join(siteDir,n));
 for(const n of fresh)fs.copyFileSync(path.join(buildDir,n),path.join(siteDir,n));
 fs.writeFileSync(path.join(siteDir,'index.html'),html);
 // Third-party notices travel with the game, as in every build folder on the main site.
 const credits=path.join(buildDir,'..','credits');
 if(fs.existsSync(credits)){fs.rmSync(path.join(siteDir,'credits'),{recursive:true,force:true});fs.cpSync(credits,path.join(siteDir,'credits'),{recursive:true});}
}
const bytes=files.reduce((s,n)=>s+fs.statSync(path.join(buildDir,n)).size,0)+Buffer.byteLength(html);
console.log(JSON.stringify({page:pages[0]+' -> index.html',gameFiles:files.length,copied:fresh.length,deletedStale:stale.length,siteMB:+(bytes/1e6).toFixed(1),dry}));
