// Build 182 player cards. The numbers come from the game itself (rider tuning in
// world.js, trick rules in trick-rules.js, Boss's surface rules in
// character-rules140.js, heights in rider-proportions.js), so a card never
// claims something the ride does not do. The words are the owner's to change:
// rename a `special` freely; nothing else reads it. Cards name what each
// skater can do, never how to do it.
import {RIDERS} from '../world.js';
import {canTrick} from '../trick-rules.js';
import {RIDER_HEIGHT_METRES} from '../rider-proportions.js';
const PHOTOS={DOG:'./assets/players182/dog.png',SALLY:'./assets/players182/sally.png',BLACK:'./assets/players182/black.png',BOSS:'./assets/players182/boss.png',SPRAD:'./assets/players182/sprad.png'};
const feet=name=>{const inches=Math.round(RIDER_HEIGHT_METRES[name]/.0254);return `${Math.floor(inches/12)}′${inches%12}″`;};
const scale=(value,low,high)=>Math.max(0,Math.min(10,Math.round((value-low)/(high-low)*10)));
// Only Boss crashes on the ramp (character-rules140.js); the others ride it.
const rides={ramp:name=>name!=='BOSS'};
function stats(name){
 const r=RIDERS[name];if(!r)return null;
 const trick=kind=>canTrick(name,'STREET',kind)?8:0;
 return [['Ollie',trick('ollie')],['Kickflip',trick('kickflip')],['Grind',trick('grind')],['Ramp',rides.ramp(name)?7:0],['Grip',scale(r.grip,.9,1.14)],['Control',scale(r.control,.72,1.14)]];
}
const card=(name,special)=>({name,photo:PHOTOS[name],height:feet(name),special,stats:stats(name)});
export const CREW=[card('DOG','Pintail powerslide'),card('SALLY','50-50 on the lumber ledge'),card('BLACK','Kickflip'),card('BOSS','Second-hand immunity'),card('SPRAD','Second-hand smoke')];
