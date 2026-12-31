'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {openAlmanac,INTERVAL}=require('../portal/almanac.cjs');
const L=require('../portal/letters.js');
const eve=Date.UTC(2026,11,30,16), day=86400000;
const source=(...ids)=>ids.map(id=>({id,cursor:{}}));

test('Shanghai New Year covers the last local day, including leap years, and the next seven',()=>{
  const album=[{id:'ants',start:eve-1,end:eve+80*day}];
  assert.equal(L.envelope(eve-1,album),undefined);
  assert.equal(L.envelope(eve,[]),undefined);
  assert.equal(L.envelope(eve,[{start:eve-100,end:eve-1}]),undefined);
  assert.equal(L.envelope(eve,album).title,'岁末的一封岛信');
  assert.equal(L.envelope(eve+day-1,album).title,'岁末的一封岛信');
  assert.equal(L.envelope(eve+day,album).title,'2027 年的第一封岛信');
  assert.match(L.envelope(eve+4*day,album).detail,/12 月 31 日到1 月 4 日/);
  assert.equal(L.periods(eve+8*day-1,album)[0].key,'2027');
  assert.equal(L.envelope(eve+8*day,album),undefined);
  const archived=L.periods(eve+8*day,album);
  assert.deepEqual(archived.map(p=>p.key),['day','week','2027']);
  assert.equal(archived[2].to,eve+8*day-1);
  const leap=Date.UTC(2028,11,30,16);
  assert.equal(L.periods(leap,[{start:leap,end:leap}])[0].year,2029);
  assert.equal(L.iso(Date.UTC(2028,1,28,16)),'2028-02-29');
  assert.deepEqual(L.write(archived[0],{worlds:[]}).pages,[]);
});

function setup(t,read){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'lighthouse-'));
  const a=openAlmanac(dir,read);
  t.after(()=>{a.close();fs.rmSync(dir,{recursive:true,force:true})});
  return a;
}
test('the same individual can be followed across an egg and a larval pose, never across a restarted nest',async t=>{
  let state;
  const a=setup(t,{request:async()=>state}),rows=source('ants');
  async function shot(i,hour,stage,progress){
    const egg=stage==='egg';
    state={view:{hour,rooms:[{}],nest:{temp:21.5},day:1,counts:{eggs:egg?1:0,larvae:egg?0:1,workers:0,pupae:0},
      stats:{born:0},ants:[{stage:'egg',id:7,alive:false,progress:.99},{stage,id:19,progress,alive:true}]}};
    await a.collect(rows,eve+i*INTERVAL);
  }
  const report=()=>a.letter(rows,eve,eve+day);
  const letter=()=>L.write(L.periods(eve+day,a.overview(rows,eve))[0],report());
  await shot(0,20,'egg',.51);
  assert.match(letter().pages[0].note,/一张/);
  await shot(1,22,'egg',.77);
  assert.match(letter().pages[0].body[0],/19 号卵.*51%.*77%/);
  assert.equal(letter().pages[0].entries.length,2);
  assert.equal(letter().pages[0].individual,19);
  assert.equal(letter().pages[0].open,'看 19 号');
  await shot(2,23,'larva',.01);
  assert.match(letter().pages[0].body[0],/19 号卵.*幼虫/);
  await shot(3,1,'egg',.02);
  assert.equal(report().worlds[0].part,1);
  assert.equal(report().worlds[0].brood.start,.02);
  assert.match(letter().pages[0].note,/重新开始/);
  assert(!JSON.stringify(letter()).includes('77%'));
  assert.equal(a.letter(rows,eve,eve+day*8+1),undefined);
  assert.equal(a.letter(rows,eve,eve-1),undefined);
});

test('the largest flash is distinct from the most coordinated moment; readings follow the chosen still',async t=>{
  const pairs=[[1,10],[75,15],[4,96],[3,50]];
  let frame;
  const a=setup(t,{request:async()=>frame}),rows=source('firefly');
  for(const [i,[lit,sync]] of pairs.entries()){
    frame={tick:i,scene:{night:i+1,flies:Array.from({length:96},(_,id)=>({id}))},m:{lit,sync,night:i+1,link:70}};
    await a.collect(rows,eve+i*INTERVAL);
  }
  const first=a.letter(rows,eve,eve+day).worlds[0],story=L.story(first);
  assert.equal(first.peak.m.lit,75);
  assert.equal(first.clearest.m.sync,96);
  assert.equal(story.focus.tick,1);
  assert.match(story.body[1],/96%/);
  assert.equal(story.stats[1][1],'15%');
  assert.deepEqual(story.entries.map(({frame:f})=>L.readings('firefly',f.m)[1][1]),['10%','15%','96%','50%']);
  assert.deepEqual(a.letter([],eve,eve+day).worlds,[]);
});

test('a new seed and an older leafless tree have different captions',()=>{
  const plot=over=>{
    const p={stamp:eve,tick:12,m:{at:eve,days:0,stageLabel:'待萌发',height:0,root:0,water:67,leaves:0,...over}};
    return L.story({id:'tree',first:p,last:p,peak:p,n:1,part:1});
  };
  assert.match(plot({}).body[0],/不满一天/);
  assert.match(plot({height:121,root:13,days:720}).body[0],/枝条/);
  assert.match(plot({days:1307,stageLabel:'树史封存'}).body[0],/封存/);
});

test('postal editions choose one Shanghai slot and never manufacture the other side of a pair',()=>{
  const vm=require('node:vm');
  const ctx=vm.createContext({});
  vm.runInContext('window=globalThis',ctx);
  for(const f of ['film','edition','post']){
    vm.runInContext(fs.readFileSync(path.join(__dirname,'../portal/'+f+'.js'),'utf8'),ctx)
  }
  const E=ctx.QiEdition,P=ctx.QiPost,F=ctx.QiFilm,mid=eve+day;
  assert.equal(E.midnight(2027),mid);
  assert.equal(E.midnight(2029),Date.UTC(2028,11,31,16));
  assert.equal(E.SLOT,INTERVAL);
  const album=[{id:'ants',start:mid-5*day,end:mid+1251}],env={stamp:mid+1251,album};
  assert.equal(P.crossing(env),2027);
  assert.equal(P.crossing({...env,album:[]}),undefined);
  const a=E.select('2027','eve',env),b=E.select('2027',null,env);
  assert.equal(a.from,mid-INTERVAL);assert.equal(a.to,mid-1);
  assert.equal(b.from,mid);assert.equal(b.to,env.stamp);
  assert.equal(E.select(String(mid-2),null,env).from,mid-INTERVAL);
  assert.equal(E.select('2028',null,env).year,null);
  for(const invalid of ['toString','NaN','1e13','-1','9'.repeat(14)]){
    assert.equal(E.select(invalid,null,env).from,mid)
  }
  const entries=[
    {id:'ants',frame:{stamp:mid-1,m:{eggs:4}}},
    {id:'tide',frame:{stamp:mid,m:{checkpoint:mid-5000}}},
    {id:'flybrain',frame:{stamp:mid+1252}},
    {id:'fungi'}, {id:'constructor',frame:{stamp:mid}}
  ];
  assert.equal(E.arrange([],a),null);
  assert.deepEqual(Array.from(E.arrange(entries,a).items,it=>it.id),['lamp','ants']);
  const second=E.arrange(entries,b);
  assert.deepEqual(Array.from(second.items,it=>it.id),['lamp','tide']);
  assert.equal(F.iso(second.meta.time),'2027-01-01');
  assert.equal(F.iso(E.stampOf(second.items[1].frame)),'2026-12-31');
  assert.equal(E.views('fungi',{m:{caps:0}}).some(t=>t[0]==='under'),false);
  assert.equal(E.views('fungi',{m:{caps:2}}).some(t=>t[0]==='under'),true);
  assert.equal(E.description('ants',entries[0].frame.m),'卵 4 枚')
});

test('the real last and first ten minutes survive hourly, daily and weekly pruning',async t=>{
  const a=setup(t,{}),mid=eve+day;
  const save=(stamp,tick)=>a.collect([{id:'fungi',cursor:{tick,log:1,branches:4},
    metrics:[{}, {value:'1'}, {value:'0'}]}],stamp);
  for(let i=0;i<3;i++){
    const date=Date.UTC(2026+i,11,31,16);
    for(let j=-8;j<5;j++)if(j||i!==1)await save(date+j*INTERVAL+52011,i*50+9+j);
  }
  await save(mid+day*2200,220);
  const pair=at=>a.roll('fungi',at-INTERVAL,at+INTERVAL-1).frames.map(f=>f.stamp);
  assert.deepEqual(pair(mid),[mid-INTERVAL+52011,mid+52011]);
  const missing=Date.UTC(2027,11,31,16);
  assert.deepEqual(pair(missing),[missing-INTERVAL+52011]);
  const leapEnd=Date.UTC(2028,11,31,16);
  assert.deepEqual(pair(leapEnd),[leapEnd-INTERVAL+52011,leapEnd+52011]);
  assert.equal(a.roll('fungi',mid-INTERVAL*2,mid-INTERVAL-1).total,0)
});
