'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const A=require('../portal/afterglow.js'),S=require('../apps/firefly/web/swarm.js');
const images=require('../portal/desk-album.json');
const parent=path.resolve(__dirname,'../tools/desk');
const deps=path.resolve(__dirname,'../apps/tide/node_modules');
const optics=fs.existsSync(path.join(deps,'esbuild'))&&fs.existsSync(path.join(deps,'three'));
const read=p=>fs.readFileSync(path.resolve(__dirname,'..',p),'utf8');
const compiled=read('portal/desk.js');
const keys=['ants','tree','ciliate','flybrain','tide','fungi','firefly'];
test('a complete portable desk is inert until opened and stays self-contained',()=>{
  const world={window:{},AbortController,TextEncoder,TextDecoder};
  vm.runInNewContext(compiled,world);
  assert.equal(typeof world.window.QiDesk.open,'function');
  assert.ok(compiled.startsWith('/*! three.js'));
  const html=require('../tools/offline-desk.cjs').bind();
  assert.ok(html.includes("connect-src 'none'"));
  assert.ok(html.includes('record:null'));
  assert.ok(!/<(?:script|link|img)[^>]+(?:src|href)=["']https?:/i.test(html));
  assert.ok(html.includes('data:image/webp;base64'));
  assert.ok(!html.includes('id="roll"'));
  assert.ok(html.length<9000000)
});
test('keeper’s watch and six mushrooms retain the original identities and times',async()=>{
  const {slides,collection,hour}=await import('../tools/desk/woodland.mjs');
  const frames=slides();
  assert.ok(frames.every(f=>f.id===3));
  assert.deepEqual(frames.map(x=>x.stage),['egg','larva','pupa','worker','worker','worker']);
  assert.equal(frames.at(-1).hour-frames[0].hour,50*24);
  assert.deepEqual(collection().map(x=>x.id),[5,6,7,8,9,10]);
  assert.equal(hour,314);
  assert.ok(collection().every(x=>x.age>=0&&x.age<1));
  assert.equal(new Set(images.map(row=>row[1])).size,images.length)
});
test('only the inhabited cottage connects to the desk, with the correct light',{skip:!optics},async()=>{
  const {targets}=await rig();
  for(const [sky,lamp] of Object.entries({day:'sun',rain:'shower',night:'late',dusk:'amber'})){
    const take=home=>targets('house',.6,sky,{home,album:[{}]}).map(x=>x[2]);
    assert.ok(!take(false).some(x=>x.startsWith('#')));
    assert.ok(take(true).includes('#letter'));
    assert.ok(take(true).includes('#desk/desk/'+lamp+'/desk'))
  }
});
let api;
async function rig(){
  if(api)return api;
  const {build}=require(path.join(deps,'esbuild'));
  const {woodland}=await import('../tools/desk/woodland.mjs');
  const contents=['lathe','motion','director','guide','walkthrough','album','stationery','../headland/look']
    .map(f=>"export * from './"+f+".js';").join('\n')+"\nexport {kinds} from './marine.js'";
  const result=await build({stdin:{contents,resolveDir:parent,loader:'js'},nodePaths:[deps],bundle:true,
    write:false,plugins:[woodland],format:'cjs',platform:'node',loader:{'.glsl':'text','.css':'text'}});
  const mod={exports:{}};
  new Function('module','require','window',result.outputFiles[0].text)(mod,require,{});
  api=mod.exports;return api
}
const buildTest=(label,fn)=>test(label,{skip:optics?false:'Install apps/tide dependencies to run source-level optics tests'},async()=>fn(await rig()));
buildTest('each subset of apps has an accurate tour, same album allow list and at least one print per subject',a=>{
  for(let mask=0;mask<128;mask++){
    const list=keys.filter((k,j)=>mask>>j&1);
    const {steps,duration}=a.plan(list),p=a.available(list);
    assert.ok(p.length>=list.length+2);
    assert.deepEqual(new Set(steps.map(v=>v.key)),new Set([...list,'desk','window']));
    for(const key of list)assert.ok(p.some(v=>v[0]===key),key);
    for(const [key,,,,extra=[]] of p){
      assert.ok(!keys.includes(key)||list.includes(key));
      assert.ok(extra.every(k=>list.includes(k)))
    }
    assert.ok(duration>0&&duration<149);
    for(const step of steps)assert.ok(step.marks.every(([t])=>t>=0&&t<step.length))
  }
});

buildTest('continuous focus distances at every station, including the eyepiece and macro lenses',a=>{
  const vec=a.vec;
  const s={scope:{eye:vec(-35,23,-13),dir:vec(0,.5,1).normalize()},
    light:{position:()=>vec(33,11,5)},dish:{position:(x,y,z)=>vec(x-37,y+3,z+11)}};
  const d=a.tripod(s);
  for(const [width,height] of [[320,680],[390,844],[854,393],[1280,720],[1600,1000],[3200,960]]){
    let t=0;
    d.size(width,height);d.start('desk',0,true);
    for(const step of Object.values(a.stops).flat()){
      const end=d.start(step,t);
      while(t<=end+.05){
        const {eye,to,fov,option}=d.aim(t);
        assert.ok(fov>0&&fov<=98,step);
        assert.ok(eye.distanceTo(to)>.11&&option.focus>0);
        assert.ok([option.iris,option.spread,option.ox,option.oy].every(Number.isFinite));
        t+=1/20
      }
      assert.ok(d.resting());d.scroll(20);assert.ok(d.zoom()<=2.44);
      d.panBy(.61,-1.8);d.scroll(.001);assert.equal(d.zoom(),1)
    }
  }
});
buildTest('a guided visit can stop and resume in a different station without writing to the worlds',a=>{
  const keys=[],events=[];
  let finished=false;
  const walk=a.sequence(['tree','ants','firefly'],{
    start:key=>keys.push(key),act:(id,n)=>events.push([id,n]),progress(){},stop:ok=>{finished=ok}
  });
  walk.begin(4);
  for(let j=0;j<2000&&walk.active();j++)walk.tick(4+j/11);
  assert.equal(finished,true);
  assert.deepEqual(keys,['desk','ants','tree','window','firefly','desk']);
  assert.deepEqual(events.filter(([k])=>k==='time').map(([,n])=>n),[0,1,2,3,4]);
  assert.ok(events.some(([k])=>k==='crossing'));
  walk.begin(500);walk.jump(501,1);assert.equal(keys.at(-1),'ants');
  walk.stop(false);assert.equal(finished,false);assert.equal(walk.active(),false);
});
buildTest('one light, no copied swarm, verified endpoints and identical intervening brightness at midnight',a=>{
  const seed=43112,night=2,year=2030,zero=A.midnight(year),w=S.create(seed,night);
  const source=(k,stamp)=>{
    S.advance(w,k);
    const values=S.measure(w),m={lit:values.lit,night},{seed:unused,...scene}=S.frame(w);
    for(const key of ['sync','west','east','link'])m[key]=Math.round(100*values[key]);
    return {tick:k+(night-1)*S.END,stamp,segment:1,m,scene}
  };
  const rows=[source(1400,zero-559624),source(1400+600*S.FPS,zero+40377)];
  const model=A.build(S,seed,rows);
  assert.equal(model.error,undefined);
  const r=A.strip(S,rows,model,year);
  assert.equal(r.span,60);
  assert.ok(r.gap>0&&r.gap<20);
  assert.equal(r.id,A.preferred(...rows));
  assert.equal(A.strip(S,rows,model,year+1),null);
  assert.equal(A.strip(S,rows,{error:'origin'},year),null);
  for(const k of ['seed','flies','peaks','coordinates','rows'])assert.equal(k in r,false);
  for(let i=0;i<1800;i++){
    const t=i/30;
    const target=A.frame(S,rows,model,r.start+t).flies[r.id].level;
    assert.ok(Math.abs(target-a.flash(r,t))<1e-9)
  }
  const s={detail:{seal:{tool:{position:{},rotation:{}}}},sample(){},view(){},
    light:{position:()=>a.vec(12,7,1)}};
  const m=a.motions(s);
  m.change('firefly','case',true);m.record(r);m.sample(84.25);
  m.action('wind');m.sample(84.25);
  assert.equal(a.moment(m.ink),'23:59:52');
  m.sample(92.25);assert.equal(a.moment(m.ink),'00:00:00');assert.equal(m.ink.flying,true);
  assert.ok(a.winter(r,zero).includes(r.gap.toFixed(2)));
  assert.ok(a.winter(r,zero+3*86400000).includes('四号'));
  assert.equal(a.winter({...r,gap:null},zero),'');
  const g={save(){},restore(){},measureText(text){return {width:Array.from(text).length*75}}};
  assert.ok(a.layout(g,a.winter(r,zero)).lines.length<=6);
  assert.throws(()=>a.layout(g,'萤'.repeat(103)));
  assert.throws(()=>a.layout(g,'一\n二\n三\n四\n五\n六\n七'))
});
buildTest('the fish label and its destination share the same stable identifier',a=>{
  const s={bowl:{custom:a.kinds([{k:2,uid:101,seed:.56},{k:0,uid:'spoofed',seed:1}])}};
  const follow=fish=>a.voyage(s,{station:'tide',sky:'amber',fish})[0][1];
  assert.equal(follow(0),'/apps/tide/?dive=101');
  assert.equal(follow(2),'/apps/tide/?dive=copper');
  assert.equal(new Set(s.bowl.custom.map(x=>x.k)).size,8)
});
