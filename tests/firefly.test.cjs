'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),os=require('node:os');
const S=require('../apps/firefly/web/swarm.js');
const base=path.resolve(__dirname,'../apps/firefly/web');
const context=vm.createContext({QiSwarm:S});
for(const item of ['study','shore','scene','insect'])vm.runInContext(fs.readFileSync(path.join(base,item+'.js'),'utf8'),context);
const {QiStudy,QiMarsh,QiShore}=context;

test('all 96 fireflies have independent phases. Checkpoints resume without flash drift',()=>{
  const a=S.create(328871,12);
  assert.equal(new Set(a.flies.map(x=>x.base)).size,S.N);
  S.advance(a,247);
  const snap=S.snapshot(a);
  const b=S.restore(JSON.parse(JSON.stringify(snap)));
  assert.deepEqual([...a.edges],[...b.edges]);
  for(const t of [249,275,1190,5095,S.END]){
    S.advance(a,t);S.advance(b,t);
    assert.deepEqual(S.snapshot(a),S.snapshot(b));
    const m=S.measure(a);
    for(const k of ['west','east','sync','lag','link']){
      assert.ok(m[k]>=0&&m[k]<=1);
    }
  }
  assert.throws(()=>S.advance(a,S.END+10000),RangeError);
});
test('no skipped night at an exact boundary. Travel between banks is continuous',()=>{
  const init={seed:7,created:1748100000000};
  const edge=init.created+1000*S.NIGHT;
  assert.equal(S.at(init,edge-1).k,S.END-1);
  assert.deepEqual(S.at(init,edge),{tick:S.END,k:0,night:2,frac:0});
  const w=S.create(init.seed,1);
  for(let i=0;i<126;i++) {
    S.advance(w,w.k+17);
    let old=S.frame(w).flies;
    S.advance(w,w.k+1);
    for(const a of S.frame(w).flies) {
      assert.ok([a.x,a.y,a.z,a.phase,a.level].every(x=>x>=0&&x<=1));
      assert.ok(Math.hypot(a.x-old[a.id].x,a.y-old[a.id].y)<.016);
      assert.ok(a.y<a.water);
    }
  }
});
test('two matched copies with zero transmission have identical traces, even after seeking',()=>{
  const {a,b}=QiStudy.run(107,3,0);
  assert.deepEqual(a.values,b.values);
  assert.deepEqual(a.sums,b.sums);
  assert.equal(a.sums[120],null);
  for(const step of [3,16,254,27,15,301,92,480])assert.deepEqual(a.seek(step),b.seek(step));
});
test('transmission changes the measured coherence, not the trajectories or the initial conditions',()=>{
  let effect=0;
  for(let n=1;n<=20;n++){
    const {a,b}=QiStudy.run(37631,n);
    assert.equal(a.values[0],b.values[0]);
    const step=52+n;
    const poses=frame=>frame.flies.map(({x,y,z})=>[x,y,z]);
    assert.deepEqual(poses(a.seek(step)),poses(b.seek(step)));
    const delta=b.sums.at(-1)-a.sums.at(-1);
    effect+=delta;
    assert.ok(a.sums.at(-1)>0&&b.sums.at(-1)<1);
  }
  assert.ok(effect/20>.15);
});
test('a local response changes phase but never changes the shared world',()=>{
  const bay=S.advance(S.create(42,1),155);
  const local=S.restore(S.snapshot(bay)), {x,y}=S.frame(bay).flies[7];
  S.send(local,x,y);S.advance(local,163);S.advance(bay,163);
  assert.notEqual(bay.flies[7].phase,local.flies[7].phase);
  assert.deepEqual(bay,S.advance(S.create(42,1),163));
  const restored=S.restore(S.snapshot(local));
  S.advance(local,199);S.advance(restored,199);
  assert.deepEqual(S.snapshot(local),S.snapshot(restored));
  assert.equal(local.calls.length,0);
});
test('selection uses the displayed x and y at both landscape and portrait widths',()=>{
  const g=S.advance(S.create(56),88);
  for(const [w,h] of [[1440,900],[360,717],[320,281],[387,170]]) {
    const p=QiShore.spec(w,h,1);
    assert.ok(p.mx+p.radius<p.W);
    const f=S.frame(g,.022);
    for(const a of f.flies){
      const id=QiMarsh.pick(f,a.x,a.y,w,h);
      const b=f.flies[id];assert.ok(Math.hypot((a.x-b.x)*w,(a.y-b.y)*h)<4);
    }
    assert.equal(QiMarsh.pick(f,.5,.01,w,h),null);
  }
});
test('a newly installed world cannot shadow a name chosen by the owner',()=>{
  const {catalog}=require('../portal/catalog');
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qi-bay-'));
  const apps=require('../portal/apps.json');
  try{
    const older=catalog(apps.filter(a=>a.id!=='firefly'),tmp);
    const old=older.managed();old.apps[0].name='萤汀';
    assert.equal(older.update(old),200);
    const added=catalog(apps,tmp).managed();
    assert.equal(added.apps[0].name,'萤汀');
    assert.equal(added.apps.find(a=>a.id==='firefly').name,'萤汀二');
    assert.equal(added.apps.find(a=>a.id==='genesis').hidden,true);
    assert.equal(added.revision,1);
  }finally{fs.rmSync(tmp,{recursive:true,force:true})}
});
