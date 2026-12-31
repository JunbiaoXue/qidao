'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const E=require('../apps/ants/engine');
const sandbox={self:{Colony:E},importScripts:()=>{}};
for(const file of ['brood-history.js','nursery.js']){
  const text=fs.readFileSync(path.join(__dirname,'../apps/ants/web',file),'utf8');
  vm.runInNewContext(text,sandbox);
}
const {sample,passing,first,explain}=sandbox.QiBrood;
function check(seed,tick,changes=[],jump=0){
  const w=E.create(seed);
  E.advance(w,jump);
  const samples=new Map();
  const start=structuredClone(w);
  for(let h=w.hour;h<=tick;h++){
    for(const op of changes)if(op.at===h)E.intervene(w,op.op,op.value);
    if(h%13===0||h===tick)samples.set(h,E.view(w).firstBrood);
    if(h<tick)E.advance(w,1);
  }
  const family=E.view(w).firstBrood;
  assert.ok(family.length);
  const history=sandbox.values(start,{family,inputs:changes,hour:tick});
  for(const [h,members] of samples){
    if(h>history.until)continue;
    for(const a of family){
      const m=members.find(o=>o.id===a.id);
      const current=sample(a,h,history);
      if(!m){assert.equal(current,null);continue}
      assert.equal(current.id,m.id);
      assert.equal(current.stage,m.stage);
      assert.equal(current.progress,m.progress);
      assert.equal(current.alive,m.alive);
    }
  }
  return {family,history}
}

test('first brood can be replayed to the hour, with no future eggs',()=>{
  const {family,history}=check(4,235);
  const a=first(family),b=family[0],turn=passing(a,b,history);
  assert.notEqual(a.id,b.id);
  assert.ok(turn.h>a.born&&turn.h<235);
  assert.equal(turn.id,a.id);
  const obs=h=>[a,b].map(m=>sample(m,h,history));
  const [before,older]=obs(turn.h-1),[after,still]=obs(turn.h);
  assert.ok(before.progress<=older.progress);
  assert.ok(after.progress>still.progress);
  assert.match(explain(after,still,obs(turn.h),turn.h),/百分点/);
  assert.equal(sample(a,a.born-1,history),null);
  assert.equal(passing(a,a,history),null);
  assert.equal(sample(a,236,history),null);
});
test('all stages stay consistent with the stored world and with a changed copy',()=>{
  const request=check(4,2110);
  assert.ok(request.history.until<2110);
  const altered=check(4,520,[{at:161,op:'sugar',value:.3},{at:249,op:'protein',value:.5}],62);
  assert.ok(altered.family.some(a=>a.stage==='larva'));
  const {family,history}=check(2026,1760);
  const dead=family.find(a=>a.died);
  assert.ok(dead);
  assert.equal(sample(dead,dead.died,history).alive,false);
  assert.equal(sample(dead,dead.died-1,history).alive,true);
  assert.equal(sample(dead,dead.died+1,history).progress,dead.progress);
});
test('never present divergent replays as recorded history',()=>{
  const w=E.create(4);
  E.advance(w,200);
  const family=E.view(w).firstBrood;
  family[0].progress+=.01;
  assert.throws(()=>sandbox.values(E.create(4),{family,hour:200}),/clock/);
  assert.throws(()=>sandbox.values(w,{family,hour:200}),/range/);
});
