'use strict';
// Exercise the exact production mesh and rig without a display server. Only
// 2D texture painting is stubbed. Poses, shell intersections and joint angles
// run unchanged. The renderer itself is checked in WebGL in a browser.
const assert=require('node:assert/strict');
const {test}=require('node:test');
const fs=require('node:fs');
const vm=require('node:vm');
const E=require('../apps/ants/engine.js');
const frames=require('../tools/burrow/album.cjs')();
const body=fs.readFileSync(require.resolve('../apps/ants/web/burrow.js'),'utf8');
const noop=()=>{};
const ctx=new Proxy({createImageData:(x,y)=>({data:new Uint8ClampedArray(x*y*4)})},{get:(a,k)=>a[k]||noop});
const env={window:{},TextEncoder,TextDecoder,AbortController,
  document:{createElement:tag=>{assert.equal(tag,'canvas');return {getContext:()=>ctx}}}};
new vm.Script(body).runInNewContext(env);
const {assemble,cameras,orbit,portrait}=env.window.QiBurrow;
const stage=(i,more={})=>assemble({lean:true,...frames[i],...more});
const finite=v=>v.toArray().every(Number.isFinite);

test('the twelve independent chapters match a single seed through 50 days of #3',()=>{
 const nest=E.create(4);
 assert.equal(frames.length,12);
 assert.equal(frames.at(-1).state.hour-frames[1].state.hour,50*24);
 for(const {state, pick, lens} of frames){
   E.advance(nest,state.hour-nest.hour);
   const v=E.view(nest);
   assert.equal(state.day,v.day);
   for(const a of state.ants){
     const b=v.ants.find(t=>t.id===a.id);
     assert.equal(a.stage,b.stage);
     assert.equal(a.room,state.queen.room);
     assert.equal(a.progress,b.progress);
     assert.ok(b.alive)
   }
   assert.ok(state.ants.some(a=>a.id===pick));
   if(lens==='share'){
     const t=state.lastTrip;
     assert.equal(t.hour-t.out,9);
     assert.equal(t.ant,3);assert.equal(t.recipient,1);
     assert.ok(Math.abs(t.energy-t.queenE-t.storedE)<.01);
     assert.equal(t.name,'蚜虫蜜露')
   }
 }
 const brood=E.view(nest).firstBrood;
 const get=id=>brood.find(a=>a.id===id).marks;
 assert.equal(get(3).egg-get(2).egg,15);
 assert.equal(get(2).larva-get(3).larva,27);
 assert.equal(get(3).worker-get(4).worker,24)
});

test('a sealed but empty chamber has no guest workers or imaginary brood',()=>{
 const g=stage(0);
 const menu=cameras(g,frames[0].state);
 assert.equal(g.nurse,null);assert.equal(g.brood.pods.length,0);
 for(const k of ['touch','brood','nurse','share'])assert.equal(menu.map.has(k),false);
 assert.equal(menu.list.length,8)
});

test('six planted legs, joint lengths, rigid feeler links and model immutability',()=>{
 for(const i of [2,4,5,9]){
   const orig=JSON.stringify(frames[i].state);
   const g=stage(i),checks=[];
   const menu=cameras(g,frames[i].state);
   for(let j=0;j<129;j++){
     const q=g.sample(j*.237);
     assert.equal(q.limbs.length,6);
     for(const cast of q.nurse?[q,q.nurse.local]:[q]){
       for(const {base,knee,ankle,toe,l1,l2} of cast.limbs){
         assert.ok(finite(knee)&&finite(toe));
         assert.ok(Math.abs(base.distanceTo(knee)-l1)<1e-5);
         assert.ok(Math.abs(ankle.distanceTo(knee)-l2)<1e-5)
       }
       for(const sensor of cast.sensors){
         assert.equal(sensor.length,13);
         for(let k=1;k<sensor.length;k++){
           const span=sensor[k].distanceTo(sensor[k-1]);
           checks[k]??=span;assert.ok(Math.abs(span-checks[k])<1e-6)
         }
       }
     }
     if(j%16===0)for(const {id} of menu.list)for(const aspect of [.45,1,1.78,2.67]){
       const lens=menu.lens(id,aspect,q);
       const p=orbit(lens);
       assert.ok(finite(p.eye)&&finite(p.to)&&Number.isFinite(p.focus));
       assert.ok(p.fov>3&&p.fov<87&&p.focus>0)
     }
   }
   assert.equal(JSON.stringify(frames[i].state),orig)
 }
});

test('sibling selection finds a line of sight without reshuffling the clutch',()=>{
 for(const i of [2,3,4,5,6]){
   const a=stage(i),b=stage(i,{pick:8});
   assert.equal(a.brood.pods.length,8);
   for(const p of a.brood.pods){
     const original=b.brood.pods.find(t=>t.item.id===p.item.id);
     assert.ok(original.pos.distanceTo(p.pos)<1e-7);
     const image=portrait(a,p);
     assert.ok(image.visible,'hidden sibling '+p.item.id);
     assert.ok(finite(image.spot));
     assert.ok(finite(orbit(image.frame(.52)).eye))
   }
 }
});

test('sharing requires an exact handoff with recipient, time, room and amount',()=>{
 const g=stage(10,{share:true});
 const state=frames[10].state;
 assert.equal(g.exchange.record.ant,3);
 assert.equal(g.nurse.item.id,3);
 for(let i=0;i<320;i++){
   const q=g.sample(i*.147);
   const {a,b,lip}=q.exchange;
   assert.ok(lip.clone().applyMatrix4(q.skull).distanceTo(a)<1e-6);
   const other=lip.clone().applyMatrix4(q.nurse.local.skull);
   assert.ok(q.nurse.world(other).distanceTo(b)<1e-6);
   assert.ok(a.distanceTo(b)>.19&&a.distanceTo(b)<.28)
 }
 for(const change of [{room:2},{recipient:0},{hour:state.hour+1},{ant:4},{queenE:0,queenP:0}]){
   const next={...state,lastTrip:{...state.lastTrip,...change}};
   assert.equal(stage(10,{share:true,state:next}).exchange,null)
 }
 assert.equal(stage(10,{share:true,pick:2}).exchange,null);
 assert.equal(stage(10).exchange,null)
});
