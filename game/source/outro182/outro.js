// Build 182 outro reel: the intro's logo builds again, then the thank-you, then
// the publisher mark. About fifteen seconds; a tap or key skips to the end.
// Styles are in outro.css. play() resolves as the reel starts to clear.
const ART={script:'./assets/intro182/logo-script.svg',strike:'./assets/intro182/logo-strike.svg',track:'./assets/intro182/logo-track.svg',rule:'./assets/intro182/logo-rule.svg',year:'./assets/intro182/logo-year.svg',mark:'./assets/intro182/greydog-lovesyou-900.jpg'};
const LENGTH_MS=15000,CLEAR_MS=600;
export function createOutro(root){
 let reel=null,playing=false,covering=false;
 function build(){
  reel=document.createElement('section');reel.id='outroReel';reel.hidden=true;reel.setAttribute('aria-label','The Track 2008 credits');
  reel.innerHTML=`<div class="outro-logo" role="img" aria-label="The Track 2008"><img class="l-script" src="${ART.script}" alt=""><span class="wipe"><span><img class="l-strike" src="${ART.strike}" alt=""></span></span><img class="l-track" src="${ART.track}" alt=""><img class="l-rule" src="${ART.rule}" alt=""><img class="l-year" src="${ART.year}" alt=""></div>`
   +`<div class="outro-thanks"><p class="outro-kicker">A very special thank you<br>to our Executive Producer,</p><p class="outro-name">Our Seedlord<br>J. Cagle</p></div>`
   +`<div class="outro-mark"><img src="${ART.mark}" alt="Grey Dog Loves You" width="900" height="300"></div>`;
  root.append(reel);
 }
 return{
  get playing(){return playing;},
  // True while the reel fully covers the game, so the scene need not be drawn.
  get covering(){return covering;},
  prepare(){if(!reel)build();document.fonts?.load('400 48px TrackMarker').catch(()=>{});},
  play(){
   if(playing)return Promise.resolve();
   this.prepare();playing=true;reel.hidden=false;reel.classList.remove('rolling','clearing');void reel.offsetWidth;reel.classList.add('rolling');
   return new Promise(resolve=>{
    let over=false;const cover=setTimeout(()=>covering=true,800),timer=setTimeout(finish,LENGTH_MS);
    function skip(e){e.preventDefault();e.stopImmediatePropagation();finish();}
    function finish(){
     if(over)return;over=true;clearTimeout(cover);clearTimeout(timer);covering=false;
     removeEventListener('keydown',skip,true);reel.removeEventListener('pointerdown',skip);
     reel.classList.add('clearing');resolve();
     setTimeout(()=>{reel.hidden=true;reel.classList.remove('rolling','clearing');playing=false;},CLEAR_MS);
    }
    addEventListener('keydown',skip,true);reel.addEventListener('pointerdown',skip);
   });
  }
 };
}
