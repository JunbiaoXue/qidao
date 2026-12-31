'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const A=require('../portal/afterglow.js'),K=require('../portal/trace-book.js');
const S=require('../apps/firefly/web/swarm.js');
const seed=82257,night=6,year=2024,zero=A.midnight(year);
const w=S.create(seed,night);
function plate(k,stamp){
  S.advance(w,k);
  const m=S.measure(w),t={night,lit:m.lit};
  for(const key of ['sync','west','east','link'])t[key]=Math.round(m[key]*100);
  const {seed,...scene}=S.frame(w);
  const rounded=JSON.parse(JSON.stringify(scene,(key,x)=>typeof x==='number'?Math.round(x*1e5)/1e5:x));
  return {tick:k+(night-1)*S.END,stamp,segment:1,m:t,scene:rounded}
}
const a=plate(3700,zero-547369),beats=w.flies.map(f=>f.beats);
const b=plate(3700+600*S.FPS,zero+52639),rows=[a,b];
const model=A.build(S,seed,rows);
test('New year uses the nearest civil exposures in Shanghai. Missing or mismatched nights are not joined',()=>{
  const l={...a,stamp:a.stamp-A.slot,tick:a.tick-1},r={...b,stamp:b.stamp+A.slot,tick:b.tick+1};
  assert.equal(A.clock(zero),'00:00:00');assert.equal(A.date(zero-1),'2023-12-31');
  assert.equal(A.date(zero),'2024-01-01');
  assert.deepEqual(A.select([b,r,a,l],year),rows);
  assert.deepEqual(A.select([b,r,l],year),[b]);
  assert.deepEqual(A.select([r,l],year),[]);
  assert.deepEqual(A.select([a,b,{...r,segment:2}]),rows);
  assert.deepEqual(A.select([a,b,r],null,a.stamp),rows);
  assert.deepEqual(A.select([a,b],null,b.stamp),rows);
  assert.deepEqual(A.select([a,b],null,l.stamp),[]);
  assert.deepEqual(A.select([a,b,{...r,m:{night:77}}]),rows);
  assert.deepEqual(A.select([a,{...b,scene:{}}],year),[a]);
  assert.equal(A.build(S,seed,[a]).error,'missing');
  assert.equal(A.build(S,seed,[a,{...b,segment:2}]).error,'change');
  assert.equal(A.build(S,seed,[a,{...b,stamp:b.stamp+5000}]).error,'clock');
  assert.equal(A.build(S,seed+1,rows).error,'origin');
  const b2=structuredClone(b);b2.scene.flies[95].x+=.00002;
  assert.equal(A.build(S,seed,[a,b2]).error,'destination');
  const a2=structuredClone(a);a2.scene.flies[95].phase+=.00002;
  assert.equal(A.build(S,seed,[a2,b]).error,'origin');
  assert.equal(A.name(0),'西岸 01 号');assert.equal(A.name(95),'东岸 48 号')
});
test('Each recorded endpoint survives unreplaced. Every peak is counted once and can be recovered exactly from a link',()=>{
  assert.equal(model.error,undefined);assert.equal(model.steps,7200);assert.equal(model.seconds,600);
  assert.strictEqual(A.frame(S,rows,model,0),a.scene);
  assert.strictEqual(A.frame(S,rows,model,600),b.scene);
  const mid=A.elapsed(rows,model,zero);
  assert.equal(A.at(rows,model,mid),zero);
  assert.equal(A.at(rows,model,600),b.stamp);
  let total=0;
  for(const f of w.flies){
    const id=f.id,list=model.peaks[id],points=A.points(S,model,id);
    assert.equal(list.length,f.beats-beats[id]);
    assert.equal(points.length,list.length);total+=list.length;
    assert.equal(A.event(list,0,-1),null);assert.equal(A.event(list,model.seconds,1),null);
    for(const [i,t] of list.entries()){
      assert.equal(A.ordinal(list,t),i+1);
      assert.equal(A.event(list,t,-1),list[i-1]??null);
      assert.equal(A.event(list,t,1),list[i+1]??null);
      assert.ok(t>0&&t<=model.seconds);
      assert.ok(Math.abs(S.flight(f,t+model.start/S.FPS).x-points[i].x)<1e-8);
      const key=A.anchor(model,id,t,mid,S.FPS,!!(i%2));
      assert.deepEqual(A.resolve(model,id,key,mid,S.FPS),{s:t,chart:!!(i%2)});
    }
    const fly=A.frame(S,rows,model,list[3]).flies[id];
    assert.ok(Math.abs(fly.level-1)<1e-8);
  }
  assert.equal(model.all,total);
  assert.equal(model.lights[0],a.m.lit);assert.equal(model.lights.at(-1),b.m.lit);
  assert.equal(Math.max(...model.lights),model.lights[model.crest]);
  for(const x of [mid,0,600,model.crest/S.FPS,12.072]){
    const key=A.anchor(model,2,x,mid,S.FPS,true);
    assert.deepEqual(A.resolve(model,2,key,mid,S.FPS),{s:x,chart:true});
  }
  for(const bad of ['-1','Infinity','p0','p9999','600.0100','2.8.3',''])assert.equal(A.resolve(model,0,bad,mid,S.FPS,6).s,6)
});
test('Reconstructed flight and counts match a fresh clock on both banks. Long exposure leaves source frames unchanged',()=>{
  const q=S.create(seed,night);
  for(let k=0;k<model.steps;k+=127){
    S.advance(q,model.start+k);
    assert.equal(S.measure(q).lit,model.lights[k]);
    if(!k)continue;
    const scene=A.frame(S,rows,model,k/S.FPS),ref=S.frame(q);
    assert.ok(Math.abs(scene.link-ref.link)<1e-9);
    for(const fly of scene.flies){
      const refFly=ref.flies[fly.id];
      assert.ok(Math.abs(refFly.x-fly.x)<1e-9);
      assert.ok(Math.abs(refFly.level-fly.level)<1e-6)
    }
    const slow=A.exposure(S,model,scene,k/S.FPS,0),smooth=A.exposure(S,model,scene,k/S.FPS,2.28);
    assert.equal(scene,slow);assert.notEqual(smooth,scene);
    assert.ok(smooth.flies.some((f,i)=>f.level!==scene.flies[i].level));
    assert.ok(smooth.flies.every((f,i)=>f.x===scene.flies[i].x&&f.y===scene.flies[i].y))
  }
});
test('Default subject, visit-order independence and focused hit testing',()=>{
  const p=structuredClone(a),q=structuredClone(b);
  for(const r of [p,q])r.scene.flies.forEach(f=>f.level=.02);
  p.scene.flies[7].level=.63;q.scene.flies[7].level=.77;
  q.scene.flies[4].level=.94;
  p.m.lit=1;q.m.lit=2;
  assert.deepEqual(A.lightIds(p),[7]);assert.deepEqual(A.lightIds(q),[4,7]);
  assert.equal(A.preferred(p,q),7);
  const ctx=vm.createContext({QiAfterglow:A,QiSwarm:S});
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../portal/trace-art.js'),'utf8'),ctx);
  const T=ctx.QiTraceArt,layout=T.layout(model,7,646,512);
  for(const mark of layout.marks){
    assert.ok(mark.x>0&&mark.x<646&&mark.y>0&&mark.y<512);
    assert.equal(T.nearest(layout,mark.x,mark.y,2),mark)
  }
  assert.equal(T.nearest(layout,0,0,8),null);
  assert.match(T.summary([p,q],7),/只有它/);assert.equal(T.duration(600),'10 分钟')
});
test('The offline edition carries only drawing inputs, no origin, credentials, source address or unexpected fields',()=>{
  const files=K.parts.map(p=>fs.readFileSync(path.join(__dirname,p.startsWith('/apps/firefly/')?
    '../apps/firefly/web/'+path.basename(p):'../portal/'+p),'utf8'));
  const data=structuredClone(rows);
  data[0].scene.seed=seed;data[1].m.private='never copy this';data[1].scene.flies[50].note='never copy this';
  const props={year,id:9,rows:data,model:{...model,seed,source:'never copy this'},moment:'p200~map'};
  const html=K.build(files,props);
  assert.ok(!html.includes('never copy this'));
  assert.match(html,/connect-src 'none'/);assert.doesNotMatch(html,/<script\s+src=|<link rel="stylesheet"/i);
  const book=JSON.parse(html.match(/<script type="application\/json" id="roll">(.+?)<\/script>/)[1]);
  assert.ok(!JSON.stringify(book).includes('"seed"'));
  assert.deepEqual(book.rows[0].scene,a.scene);assert.deepEqual(book.rows[1].scene,b.scene);
  assert.equal(book.id,9);assert.equal(book.moment,'p200~map');
  assert.deepEqual(Buffer.from(book.model.phase,'base64'),Buffer.from(model.phase.buffer));
  assert.deepEqual(Buffer.from(book.model.lights,'base64'),Buffer.from(model.lights.buffer));
  for(const s of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(s[1]);
  assert.throws(()=>K.build([...files.slice(0,-1),'malformed '.repeat(5)+'</script>'],props));
  assert.throws(()=>K.build(files,{...props,model:{error:'change'}}));
});
