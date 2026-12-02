import test from 'node:test';
import assert from 'node:assert/strict';
import {BestScores,bestLine} from '../source/best-scores184.mjs';

const memory=(initial)=>{const data=new Map(initial?[['track-best-v1',initial]]:[]);return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),data};};

test('first evening: any score is a new best, and the record is kept per rider',()=>{
 const store=memory(),best=new BestScores(store);
 assert.deepEqual(best.note('DOG',0),{best:0,isNew:false});
 assert.equal(bestLine(best.note('DOG',0)),'');
 assert.deepEqual(best.note('DOG',450),{best:450,isNew:true});
 assert.equal(bestLine(best.note('DOG',450)),'New best');
 assert.deepEqual(best.note('SALLY',120),{best:120,isNew:true});
 assert.deepEqual(JSON.parse(store.data.get('track-best-v1')),{DOG:450,SALLY:120});
});

test('a later evening shows the standing best until it is passed, then stays new',()=>{
 const store=memory('{"DOG":3450}'),best=new BestScores(store);
 assert.equal(bestLine(best.note('DOG',1200)),'Best 3,450');
 assert.equal(bestLine(best.note('BLACK',0)),'');
 assert.deepEqual(best.note('DOG',3600),{best:3600,isNew:true});
 assert.deepEqual(best.note('DOG',3600),{best:3600,isNew:true});
 assert.equal(JSON.parse(store.data.get('track-best-v1')).DOG,3600);
 // Reopening: 3,600 is now the record to beat.
 const reopened=new BestScores(store);
 assert.equal(bestLine(reopened.note('DOG',100)),'Best 3,600');
});

test('unreadable or blocked storage never breaks a ride',()=>{
 assert.equal(bestLine(new BestScores(memory('not json')).note('DOG',50)),'New best');
 assert.equal(bestLine(new BestScores(memory('{"DOG":"9999","SALLY":-4,"BOSS":200}')).note('DOG',50)),'New best');
 assert.equal(bestLine(new BestScores(memory('{"BOSS":200}')).note('BOSS',50)),'Best 200');
 const blocked={getItem(){throw new Error('blocked');},setItem(){throw new Error('blocked');}};
 const best=new BestScores(blocked);
 assert.deepEqual(best.note('DOG',75),{best:75,isNew:true});
 assert.deepEqual(new BestScores(null).note('DOG',10),{best:10,isNew:true});
});
