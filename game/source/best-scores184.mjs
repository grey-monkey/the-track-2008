// Build 184: each rider's best evening total, kept on this device. The evening
// totals themselves stay page-lifetime (evening-scores174.mjs); only this record
// is stored. "New best" compares with the record as it stood when the page
// opened, so it stays lit for the rest of an evening that passed it.
const KEY='track-best-v1';

function deviceStorage(){try{return globalThis.localStorage??null;}catch{return null;}}
function read(storage){
 try{
  const saved=JSON.parse(storage?.getItem(KEY)??'{}'),record={};
  if(saved&&typeof saved==='object'&&!Array.isArray(saved))
   for(const [rider,score] of Object.entries(saved))if(Number.isFinite(score)&&score>0)record[rider]=Math.floor(score);
  return record;
 }catch{return {};}
}

export class BestScores{
 #storage;#record;#opening;
 constructor(storage=deviceStorage()){this.#storage=storage;this.#record=read(storage);this.#opening={...this.#record};}
 // Notes a rider's current evening total and returns {best, isNew}.
 note(rider,score){
  if(rider&&Number.isFinite(score)&&score>(this.#record[rider]??0)){
   this.#record[rider]=Math.floor(score);
   try{this.#storage?.setItem(KEY,JSON.stringify(this.#record));}catch{}
  }
  const best=this.#record[rider]??0;
  return {best,isNew:Number.isFinite(score)&&score>0&&score>(this.#opening[rider]??0)};
 }
}

export function bestLine({best,isNew}){return isNew?'New best':best>0?'Best '+best.toLocaleString('en-US'):'';}
