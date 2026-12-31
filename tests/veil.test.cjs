'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const dir=path.join(__dirname,'../apps/fungi/web');
const G=globalThis.Grove=require(path.join(dir,'grove.js'));
const files=['fruit','folds','prism','mist','imprint','portrait','veil'];
for(const name of files)require(path.join(dir,name+'.js'));
const {Gill:L,CapShape:S,SporePress:P,Prism}=globalThis;
test('a delayed sibling can emerge after a new flush, without holes or relabelling',()=>{
  const material=G.compute(5,679),catalog=L.catalog(material);
  assert.ok(catalog.length>31);
  assert.equal(catalog.at(-1).begin,679);
  assert.equal(catalog.at(-1).id,catalog.length);
  assert.ok(material.caps.some(q=>q.delay+q.h===681));
  const old=catalog.map(f=>f.seed);
  G.run(material,681);
  const next=L.catalog(material);
  assert.deepEqual(next.slice(0,old.length).map(f=>f.seed),old);
  assert.equal(next.at(-1).begin,681);
  assert.equal(L.number(material,next.at(-1)),next.length);
  assert.equal(L.catalog(G.compute(6,7)).length,0);
  assert.equal(L.preferred([],66),null);
});
test('picking follows the rim and curved stem, and a miss stays a miss',()=>{
  // A click on the little sibling previously picked the large cap behind.
  const w=G.compute(1,323),caps=G.caps(w),six=S.pick(caps,550.3,176.5,0,w.sky.rain,6);
  assert.equal(L.number(w,six),6);assert.equal(six.h+six.delay,228);
  assert.equal(S.pick(caps,0,3,0,0,6),null);
  for(const f of caps){
    const s=S.anatomy(f.seed,f.k,Math.round(f.age*180)/180);
    const time=4.31,roll=S.sway(time,f.seed,.75);
    for(const [x,y] of [[s.center(.28),-s.stem*.28],[s.lean,-s.stem-.26*s.crown]]){
      const X=f.x+f.scale*(x*Math.cos(roll)-y*Math.sin(roll));
      const Y=f.y+f.scale*(y*Math.cos(roll)+x*Math.sin(roll));
      assert.equal(S.pick([f],X,Y,time,.75,0),f);
    }
  }
});
test('geometry shares the field illustration and has a closed, finite projection',()=>{
  const w=G.compute(1,390),records=L.catalog(w);
  const before=JSON.stringify(w);
  for(const f of [records[0],records[2],records[5],records.at(-1)]){
    assert.ok(f.last<=w.h&&f.begin<=f.last);
    for(const age of [0,.15,.63,.987]){
      const g=L.anatomy(f,age),folds=g.folds;
      assert.equal(g.segments,97+(f.seed&15));
      assert.equal(folds.length,g.segments);
      const raw=S.anatomy(f.seed,f.k,age);
      assert.equal(g.stem,raw.stem);
      assert.equal(g.tilt,raw.tilt);
      for(const b of folds){
        assert.ok(g.crest(.82,b).every(Number.isFinite));
        assert.ok(b.base<b.reach&&b.reach<=1);
      }
      for(const pitch of [-1.21,-.81,.03,1.49]){
        const v=Prism.view(g,{angle:.24,elevation:pitch,zoom:1},610,314);
        for(const b of folds){
          const [x,y,z,s]=v.put(...g.crest(.72,b));
          assert.ok(x>0&&x<610&&y>0&&y<314&&Number.isFinite(z)&&s>0);
        }
      }
    }
    const mesh=L.sculpt(L.anatomy(f,.65),false);
    assert.ok(mesh.n>14000&&mesh.tri>50000);
    assert.ok(mesh.points.every(Number.isFinite)&&mesh.paint.every(Number.isFinite));
    assert.ok(mesh.index.every(i=>i<mesh.n));
  }
  assert.equal(JSON.stringify(w),before);
});
test('a print refers to the same folds and never writes to the grove',()=>{
  const records=L.catalog(G.compute(1,355)),p=records[4],q=records[5];
  const g=L.anatomy(p,.65),other=L.anatomy(q,.61);
  for(const b of g.folds){
    const [x,,z]=g.crest(.82,b);
    assert.equal(P.nearest(g,Math.atan2(-z,x),Math.hypot(x,z)/g.radius),b.j);
  }
  const a=P.rub(g,142).buf,b=P.rub(other,142).buf;
  assert.ok(a.some(x=>x>0)&&a.every(Number.isFinite));
  assert.deepEqual(a,P.rub(L.anatomy(p,.65),142).buf);
  assert.notDeepEqual(a,b);
  for(const f of files.slice(1)){
    const text=fs.readFileSync(path.join(dir,f+'.js'),'utf8');
    assert.doesNotMatch(text,/fetch\(|XMLHttpRequest|sendBeacon|localStorage|document\.cookie|\/api\//);
  }
});
test('software drawing works without WebGL, leaves the rim transparent and reuses its targets',()=>{
  const f=L.catalog(G.compute(1,237))[0],g=L.anatomy(f,.61),mesh=L.sculpt(g,true);
  let map=null;
  globalThis.document={createElement:()=>({getContext:()=>({
    createImageData:(W,H)=>({width:W,height:H,data:new Uint8ClampedArray(W*H*4)}),
    putImageData:image=>map=image
  })})};
  const out={canvas:{width:331,height:228},save(){},restore(){},drawImage(){}};
  const p=Prism.create(),cam={angle:.1,elevation:-.81,zoom:1,light:.77,focus:true};
  p.draw(out,mesh,cam,true);
  assert.equal(map.data[3],0);
  let pixels=0;
  for(let i=3;i<map.data.length;i+=4)if(map.data[i])pixels++;
  assert.ok(pixels>map.width*map.height*.3&&pixels<map.width*map.height*.9);
  const prev=map.data.slice();
  p.draw(out,mesh,{...cam,angle:1.11},true);
  assert.notDeepEqual(prev,map.data);
  p.draw(out,mesh,cam,true);assert.deepEqual(prev,map.data);
  assert.equal(p.visible(2,1,1,331,228),true);
  p.dispose();assert.equal(p.visible(2,1,1,331,228),false)
});
