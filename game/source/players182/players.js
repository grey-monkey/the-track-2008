// Build 182 additions to the settings sheet: a spoiler gate in front of How to
// ride, and Riders, one throwback card per member of the crew. Menu only:
// nothing here touches the ride. Styles: players182/players.css.
import {CREW} from './crew.js';
const $=id=>document.getElementById(id);
export function installCrew({panel,getRider}){
 const body=panel.querySelector('.settings-body'),head=panel.querySelector('.settings-head'),title=$('settingsTitle'),back=$('settingsBack');
 const howLink=$('howLink'),howCopy=$('howCopy'),gate=$('spoilerGate'),view=$('playersView');
 let spoiled=false,index=0,built=false;
 // How to ride, behind a spoiler gate. Agreeing once lasts until reload.
 function showHow(open){howCopy.hidden=!open;howLink.setAttribute('aria-expanded',String(open));if(open)howCopy.focus();}
 // The sheet scrolls, so the gate covers whatever part of it is on screen.
 function openGate(){gate.style.top=panel.scrollTop+'px';gate.style.height=panel.clientHeight+'px';panel.classList.add('gate-open');gate.hidden=false;head.inert=true;body.inert=true;$('spoilerNo').focus();}
 function closeGate(spoil){gate.hidden=true;panel.classList.remove('gate-open');head.inert=false;body.inert=false;if(spoil){spoiled=true;showHow(true);}else howLink.focus();}
 howLink.onclick=()=>{if(!howCopy.hidden)showHow(false);else if(spoiled)showHow(true);else openGate();};
 $('spoilerYes').onclick=()=>closeGate(true);$('spoilerNo').onclick=()=>closeGate(false);
 // Riders: one card at a time, flipped with the arrows, a swipe or the keys.
 function build(){
  if(built)return;built=true;
  view.innerHTML=`<div class="crew-stage"><button class="crew-flip" data-step="-1" aria-label="Previous rider">‹</button><figure class="crew-print"><img alt="" width="80" height="100"><figcaption></figcaption></figure><button class="crew-flip" data-step="1" aria-label="Next rider">›</button></div>`
   +`<p class="crew-line"></p><dl class="crew-stats"></dl><p class="crew-special"><span>Special</span><b></b></p><div class="crew-dots" role="tablist" aria-label="Riders">${CREW.map((p,i)=>`<button role="tab" data-index="${i}" aria-label="${p.name}"></button>`).join('')}</div>`;
  for(const b of view.querySelectorAll('.crew-flip'))b.onclick=()=>show(index+Number(b.dataset.step));
  for(const b of view.querySelectorAll('.crew-dots button'))b.onclick=()=>show(Number(b.dataset.index));
  const print=view.querySelector('.crew-print');let from=null;
  print.addEventListener('pointerdown',e=>{from={x:e.clientX,y:e.clientY};});
  print.addEventListener('pointerup',e=>{if(!from)return;const dx=e.clientX-from.x,dy=e.clientY-from.y;from=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))show(index+(dx<0?1:-1));});
  // Warm the other photos once the view is up, so flipping is instant.
  setTimeout(()=>{for(const p of CREW){const img=new Image();img.src=p.photo;}},300);
 }
 function show(i){
  index=(i+CREW.length)%CREW.length;const p=CREW[index];
  const img=view.querySelector('.crew-print img');img.src=p.photo;img.alt=`${p.name}, 2008 yearbook photo`;
  view.querySelector('figcaption').textContent=p.name.charAt(0)+p.name.slice(1).toLowerCase();
  view.querySelector('.crew-line').textContent=p.height;
  view.querySelector('.crew-stats').innerHTML=p.stats?p.stats.map(([label,value])=>`<div><dt>${label}</dt><dd aria-label="${value} out of 10"><i style="--v:${value}"></i><span>${value}</span></dd></div>`).join(''):`<div class="crew-none"><dt>Stats</dt><dd>Passenger</dd></div>`;
  view.querySelector('.crew-special b').textContent=p.special;
  view.querySelectorAll('.crew-dots button').forEach((b,j)=>b.setAttribute('aria-selected',String(j===index)));
 }
 function openRiders(){build();const rider=getRider?.(),start=CREW.findIndex(p=>p.name===rider);show(start<0?0:start);body.hidden=true;view.hidden=false;back.hidden=false;title.textContent='Riders';panel.scrollTop=0;back.focus();}
 function closeRiders(){if(view.hidden)return false;view.hidden=true;body.hidden=false;back.hidden=true;title.textContent='Settings';$('playersLink').focus();return true;}
 $('playersLink').onclick=openRiders;back.onclick=closeRiders;
 view.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));}});
 return{
  // Escape steps back one level: the gate, then Riders, then the sheet.
  escape(){if(!gate.hidden){closeGate(false);return true;}return closeRiders();},
  reset(){if(!gate.hidden)closeGate(false);closeRiders();showHow(false);}
 };
}
