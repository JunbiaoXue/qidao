'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const E=require('../apps/tree/engine.js');
const env={Yimu:E,structuredClone,setTimeout,performance,queueMicrotask};
env.window=env;
for(const name of ['leaves','shoot','seasons','perch','paint','seedhead']){
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../apps/tree/web',name+'.js'),'utf8'),env,{filename:name})
}
const {YimuSeasons:calendar,YimuLeaves:plates,YimuShoot:shoot,YimuPerch:perch,YimuSeedhead:heads}=env;
function dates(w,mode,n){
  const scan=calendar.survey(w,mode,n);let p;
  do{p=scan.next()}while(!p.done);
  return structuredClone(p.value)
}
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function first(seed=31001,year=2026,age=0){
  const w=E.create(seed,Date.UTC(year,0,1,4));
  E.advance(w,(Date.UTC(year+age,0,1,4)-w.createdMs)/3600000,null);
  return w
}
test('season stops come from that preview day and never change either source tree',()=>{
  const visitors={diner:'食叶幼虫',larva:'食叶幼虫',bee:'访花蜂',bulbul:'白头鹎',blackbird:'乌鸫'};
  const found=new Set();
  for(const [seed,year] of [[31001,2026],[7,2025],[41,2028]])for(const mode of ['year','canopy']){
    const w=first(seed,year,mode==='canopy'?7:0),snapshot=JSON.stringify(w),copy=structuredClone(w);
    const count=E.cal(Date.UTC(mode==='year'?year:year+7,11,31,4)).doy;
    const rows=dates(w,mode,count);
    assert.equal(JSON.stringify(w),snapshot);
    assert.ok(rows.length>0&&rows.length<=6);
    assert.equal(new Set(rows.map(x=>x.key)).size,rows.length);
    for(const {key,day,date,branch} of rows){
      assert.equal(calendar.modeFor(key),mode);
      assert.ok(day>=0&&day<count);
      found.add(key);
      const n=w.tick+day*24-copy.tick;
      assert.ok(n>=0);E.advance(copy,n,null);
      const v=E.view(copy);
      assert.equal(E.cal(v.at).date,date);
      if(visitors[key]){
        assert.equal(v.visitor,visitors[key]);
        assert.equal(v.perch,branch);
        assert.ok(branch>0&&!v.branches[branch-1].off)
      }
      if(key==='pod')assert.ok(v.fruit>0&&v.branches[branch-1].children===0);
      if(key==='seed'||key==='root')assert.equal(v.stage,key);
      if(key==='winter')assert.ok(v.leaf<.02);
      if(key==='red')assert.ok(v.red>=.45)
    }
  }
  assert.equal(calendar.modeFor('__proto__'),undefined);
  assert.equal(found.size,12);
});
test('the latest journey wins even if a cached or partially indexed one was queued',async()=>{
  const w=first(),hits=[];
  const index=()=>new Promise(resolve=>calendar.collect(w,'year',365,resolve));
  const result=await index();assert.equal(result.length,6);
  calendar.collect(w,'year',365,()=>hits.push('previous'));
  calendar.collect(w,'canopy',365,()=>hits.push('later'));
  const replay=await index();
  assert.deepEqual(result,replay);
  await new Promise(r=>setTimeout(r,10));
  assert.deepEqual(hits,[])
});
test('all margins converge at the stalk and pointed tip, and damage stays on the occupied side',()=>{
  for(let k=0;k<10;k++){
    const cut=plates.plan(k,true),leaf=plates.plan(k);
    for(const x of [0,100])assert.equal(cut.margin(x,-1),cut.margin(x,1));
    let deepest=0;
    for(let j=0;j<=400;j++){
      const x=j/4;
      assert.equal(leaf.margin(x,1),cut.margin(x,1));
      assert.ok(cut.margin(x,1)>=cut.mid(x));
      assert.ok(cut.margin(x,-1)<=cut.mid(x));
      const bite=cut.margin(x,-1)-leaf.margin(x,-1);
      assert.ok(bite>=0);
      if(x<51||x>78)assert.equal(bite,0);
      deepest=Math.max(deepest,bite)
    }
    assert.ok(deepest>5)
  }
});
test('a shoot keeps its leaf count, blade identities and one visitor across both views',()=>{
  for(const seed of [1,7,43,31001]){
    const w=first(seed);let guests=0;
    for(let day=1;day<=364;day++){
      E.advance(w,24,null);
      if(w.branches.length!==1)continue;
      const v=E.view(w),near=shoot.arrange(v,true,21,rng,day>235),far=shoot.arrange(v,false,7,rng,day>235);
      assert.equal(near.length,v.leaves);assert.equal(far.length,v.leaves);
      for(let i=0;i<near.length;i++)for(const k of ['u','i','shape','phase','tone','scar','bitten','red','sign']){
        assert.equal(near[i][k],far[i][k])
      }
      const dining=near.filter(l=>l.bitten).length;
      assert.equal(dining,v.visitor==='食叶幼虫'?1:0);
      if(dining)guests++;
      if(v.branches[0].bites&&v.leaves>1)assert.equal(near.filter(l=>l.scar).length,1)
    }
    if(seed===31001)assert.ok(guests>0)
  }
});
test('a moving visitor is selectable at its head, body and tail, with a larger target on narrow screens',()=>{
  const p={x:470,y:200,radius:93,head:{x:427,y:174},bill:{x:354,y:182},tail:{x:610,y:211}};
  for(const [x,y] of [[354,182],[435,165],[470,200],[680,211]])assert.ok(perch.hit(p,x,y,1.2));
  assert.equal(perch.hit(p,342,293,1),false);
  assert.equal(perch.hit(p,365,224,1),false,'a seed below the bill remains selectable');
  assert.equal(perch.hit(null,1,1),false);
  assert.ok(perch.hit({x:243,y:231,radius:5},264,231,.7))
});
test('fruit reaches every tip when the number of shoots is a multiple of 37',()=>{
  let paintCount=0;
  const c={save(){},restore(){},translate(){},rotate(){},scale(){}};
  const ink=()=>{},kit={place:ink,restore:ink,dot:ink,grad:ink,orb:ink,line:ink,arc:ink};
  env.Twig={random:rng,layer(box,ratio,draw){paintCount++;draw(kit);return ink}};
  for(const n of [37,74,111]){
    const clusters=[],tips=Array.from({length:n},(_,i)=>({i:i+1,x:i*5+160,y:172,angle:0}));
    const sections=[null,...tips.map(()=>({point(){assert.fail('tip repeated early')}}))];
    heads.paint(c,{seed:93,fruit:n},clusters,tips,(x,y)=>[x,y],sections,false,1,tips[1]);
    assert.equal(new Set(clusters.map(x=>x.i)).size,n);
    assert.equal(clusters.find(r=>r.first).i,2);
  }
  assert.ok(paintCount>0)
});
