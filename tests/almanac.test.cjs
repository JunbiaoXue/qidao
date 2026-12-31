'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {openAlmanac, INTERVAL} = require('../portal/almanac.cjs');
const {sources} = require('../portal/island.js');

const day = 86400000;
const t0 = Date.UTC(2024, 11, 31, 15, 30);
const fungi = tick => ({id:'fungi',cursor:{tick, log:1+Math.floor(tick/720), branches:40},
  metrics:[{}, {value:'2 朵'}, {value:'30%'}]});
const row = id => ({id, cursor:{tick:1}});
function workspace(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(),'almanac-'));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  return dir;
}

test('a restart cannot duplicate an observation; missing worlds retry independently', async t => {
  const dir = workspace(t);
  let fail = true;
  const read = {request:async () => fail ? null : {view:{tick:1,at:t0+500*day,leaves:1,branches:[]}}};
  const a = openAlmanac(dir,read);
  const rows = [row('tree'),fungi(718),row('other')];
  await Promise.all(Array.from({length:12},()=>a.collect(rows,t0)));
  assert.equal(a.span('fungi').n,1);
  assert.equal(a.span('tree').n,0);
  fail = false;
  await a.collect(rows,t0+1000);
  assert.equal(a.span('tree').n,1);
  a.close();
  const b = openAlmanac(dir,read);t.after(()=>b.close());
  await b.collect(rows,t0+2000);
  assert.equal(b.span('fungi').n,1);
  assert.equal(b.span('other').n,0);
  assert.equal(b.span('tree').start,t0+1000);
  assert.equal(b.roll('tree',t0,t0+1000).frames[0].m.at,t0+500*day);
  await b.collect([fungi(726)],t0+2*INTERVAL);
  assert.deepEqual(b.roll('fungi',t0,t0+day).frames.map(f=>f.scene),[{log:1,h:718},{log:2,h:6}]);
  assert.equal(b.roll('fungi',t0+1,t0+2*INTERVAL-1).total,0);
});

test('only simulation projections survive. Profiles, visitor names and laboratory activity stay out', async t => {
  const dir=workspace(t),secret='do-not-include';
  const attr = {name:secret,admin:true,lab:{slot:'M',notes:secret},token:secret};
  const v = {tick:16,at:t0,stage:'tree',leaves:3,branches:[{i:1,x:4,...attr}],...attr};
  let main = true;
  const read = {
    request:async id => id==='tide'?{tick:4,sky:{now:t0/1000,...attr},life:{young:2,...attr},eco:{quality:.9,oxygen:.7}}:
      {view:v,t:901,f:{x:17,y:32,travel:21,bites:1,...attr},life:{},net:{},...attr,lab:{slot:main?'M':'B'}},
    reef:async () => ({tick:11,animals:[{id:7,k:5,x:6,...attr}],life:{now:t0/1000-30,
      fish:{7:{uid:100,...attr}},young:[{id:80,kin:attr,...attr}],nests:[{id:5,...attr}]},...attr})
  };
  const a=openAlmanac(dir,read);t.after(()=>a.close());
  const rows=['tree','tide','flybrain'].map(row);
  await a.collect(rows,t0);
  main=false;await a.collect([row('flybrain')],t0+INTERVAL);
  assert.equal(a.span('flybrain').n,1);
  const reels=rows.map(r=>a.roll(r.id,0,t0+day));
  assert(!JSON.stringify(reels).includes(secret));
  assert(!JSON.stringify(reels).includes('"admin"'));
  assert.equal(reels[0].frames[0].scene.branches[0].x,4);
  assert.equal(reels[1].frames[0].scene.at,t0-30000);
  assert.equal(reels[1].frames[0].scene.animals[0].uid,100);
  assert.deepEqual(a.overview([row('tide')],0).map(a=>a.id),['tide']);
});

test('a new simulation starts a new series even between two sampled frames', async t => {
  const a=openAlmanac(workspace(t),{});
  t.after(()=>a.close());
  const series=[50,54,57,1,12,21,42,68,80];
  for (const [i,tick] of series.entries()) await a.collect([fungi(tick)],t0+INTERVAL*i);
  const reel=a.roll('fungi',t0,t0+day,2,false);
  assert.equal(reel.total,series.length);
  assert.deepEqual(reel.frames.map(f=>f.segment),[0,1]);
  assert.equal(reel.frames[1].scene,undefined);
  assert.deepEqual(reel.frames.map(f=>f.tick),[50,80]);
  assert.equal(a.overview([row('fungi')],t0)[0].since,t0+INTERVAL*3);
  assert.equal(a.roll('fungi',5,4),undefined);
  assert.equal(a.roll('other',0,t0),undefined);
  for (const n of [1,0,193,NaN,2.1]) assert.equal(a.roll('tree',0,t0,n),undefined);
});

test('retention thins real observations, retaining the first and never filling gaps', async t => {
  const a=openAlmanac(workspace(t),{});
  t.after(()=>a.close());
  // Deliberately miss the top of every hour.
  for(let i=0;i<144;i++)if(i%6)await a.collect([fungi(i)],t0+INTERVAL*i);
  const count=a.span('fungi').n;
  assert.equal(count,120);
  for(const [age,cap] of [[16,28],[130,6],[1120,6]]){
    await a.collect([fungi(150)],t0+day*age);
    const frames=a.roll('fungi',t0,t0+day,192).frames;
    assert.ok(frames.length>0 && frames.length<cap);
    for(const f of frames)assert.equal(f.stamp,t0+f.tick*INTERVAL);
    assert.equal(frames[0].stamp,t0+INTERVAL);
  }
});

test('the reef checkpoint can live beside the socket or in a sibling of data', async t => {
  const dir=workspace(t);
  for(const [i,socket] of ['station/app.sock','split/data/app.sock'].entries()){
    const home=path.join(dir,socket.split('/')[0],'state');
    fs.mkdirSync(home,{recursive:true});
    fs.writeFileSync(path.join(home,'reef.json'),JSON.stringify({tick:i}));
    const read=sources([{id:'tide',socket}],dir);
    assert.equal((await read.reef()).tick,i);
  }
});
