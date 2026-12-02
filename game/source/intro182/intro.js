// Build 182 intro. Runs inline before the game code arrives. The game calls
// trackIntro.reveal(show) when the selection screen is ready; the intro waits
// for its own end (or a tap or key to skip), then glides the logo into place.
// ?nointro skips it. trackIntro.cancel() gets out of the way of an error.
(()=>{
 const screen=document.getElementById('boot-screen'),html=document.documentElement;
 const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let over=false,whenOver;const ended=new Promise(r=>whenOver=r);
 const skips=['pointerdown','keydown'];
 function end(){if(over)return;over=true;screen.classList.remove('intro');for(const type of skips)removeEventListener(type,tap,true);whenOver();}
 if(new URLSearchParams(location.search).has('nointro'))end();
 else{screen.classList.add('intro');setTimeout(end,5500);for(const type of skips)addEventListener(type,tap,true);}
 // While sound is still locked, a tap turns it on (the game listens for that
 // same tap) instead of skipping; the next tap skips.
 function tap(){const sound=window.trackSound;if(!sound||sound.locked())return;end();}
 // Unhide the game under the card, and lift the card once the game is drawing
 // steadily: a hidden canvas comes back blank, and its first frames are slow.
 function glide(show){
  html.classList.remove('boot-loading');
  const start=performance.now();let last=0,steady=0;
  const wait=t=>{steady=last&&t-last<40?steady+1:0;last=t;if(steady>=3||t-start>1500)lift(show);else requestAnimationFrame(wait);};
  requestAnimationFrame(wait);
 }
 function lift(show){
  const logo=screen.querySelector('.boot-logo'),target=document.querySelector('#masthead .selection-logo');
  const from=logo.getBoundingClientRect(),to=target?.getBoundingClientRect();
  let done=false;const finish=()=>{if(done)return;done=true;show();html.classList.remove('intro-glide');screen.classList.remove('glide','fade');logo.style.transform='';};
  // The game's first frames can hold up the start of the glide, so finish when
  // it has actually played out; the timer only covers a missed event.
  const settled=(element,property)=>{element.addEventListener('transitionend',e=>{if(e.target===element&&e.propertyName===property)finish();});setTimeout(finish,3000);};
  if(quiet||!to?.width||!from.width){screen.classList.add('glide','fade');settled(screen,'opacity');return;}
  html.classList.add('intro-glide');screen.classList.add('glide');
  logo.style.transform=`translate(${to.left-from.left}px,${to.top-from.top}px) scale(${to.width/from.width})`;
  settled(logo,'transform');
 }
 window.trackIntro={finished:false,
  reveal(show){if(this.finished){show();return;}this.finished=true;ended.then(()=>glide(show));},
  cancel(){this.finished=true;end();}};
})();
