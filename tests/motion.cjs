'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),E=require('../apps/ants/engine.js');
function create(reduced=false){
 const code=fs.readFileSync(require.resolve('../apps/ants/web/scene.js'),'utf8').replace('return {update,focus,','return {state:()=>({cam,poses,t,view,macroId,frameHits}),update,focus,');
 const no=()=>{},gr=()=>({addColorStop:no}),mock=new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:gr,createRadialGradient:gr,
   ellipse(...p){assert(p.every(Number.isFinite))},translate(...p){assert(p.every(Number.isFinite))},rotate(a){assert(Number.isFinite(a))},scale(...p){assert(p.every(Number.isFinite))}},{get:(t,k)=>t[k]??no});
 let frame,ms=0;
 const env={window:{},document:{createElement:()=>({style:{},setAttribute:no,getContext:()=>mock,addEventListener:no,remove:no})},Path2D:class{constructor(){return mock}},ResizeObserver:class{observe(){}disconnect(){}},requestAnimationFrame:fn=>frame=fn,cancelAnimationFrame:no,devicePixelRatio:1,matchMedia:()=>({matches:reduced})};
 vm.runInNewContext(code,env);
 const sc=env.window.createScene({replaceChildren:no,getBoundingClientRect:()=>({width:1280,height:720})});
 const state=(hour,id='live',fast=false)=>({...E.view(E.advance(E.create(4),hour)),sceneId:id,fastPlay:fast});
 const at=(...args)=>{const v=state(...args);sc.update(v);return v};
 const step=(n=1)=>{for(let k=0;k<n;k++)frame(ms+=40);return sc.state()};
 return {sc,at,step}
}
const {sc,at,step}=create();
let v=at(38),orig=JSON.stringify(v);sc.macro(1);
let l=0,r=0,staticCount=0,walk=0;
for(let i=0;i<610;i++){
 const p=step().poses.get(1);l+=p.groom<-.9;r+=p.groom>.9;
 assert(p.feet?.length===6);if(p.walking)walk++;else staticCount++
}
assert(r&&l&&staticCount>walk&&walk>0);assert.equal(orig,JSON.stringify(v));
console.log('PASS bilateral grooming, six feet, rest and movement',l,r,staticCount,walk);
at(1197,'copy');sc.macro(5);step(6);at(1198,'copy');step(10);
v=at(1199,'copy');
let above=false;
for(let i=0;i<165;i++){
 const d=step(),a=d.poses.get(5);
 if(a.y>192.5&&a.y<252)assert(Math.abs(a.x-v.nest.x*12)<6.5,'worker left the shaft');
 if(a.y<=192.5)above=true;
 if(i>15&&a.y>205&&a.y<255){
  const viewport=360/d.cam.k;
  assert(Math.abs(a.sy-d.cam.y)+67*a.s<viewport,'vertical crop '+a.sy+' '+d.cam.y+' '+viewport)
 }
}
assert(above);
console.log('PASS rapid manual step preserves entrance bend and vertical framing');
at(1200,'copy');step(85);at(1201,'copy');step(96);
const stable=at(1201,'reference');
assert.equal(sc.state().macroId,null);assert.equal(sc.state().poses.get(5).route.length,0);
assert.equal(stable.stats.deliveries,1);
console.log('PASS copy/reference pose independence');
at(1800);sc.macro(3);step(75);
const p=sc.state().poses.get(3),f=sc.state().view.food.find(x=>x.id===p.a.source);
assert(p.side&&p.dest.feeding);
assert((f.x*12-p.sx)*Math.cos(p.rot)>40*p.s-.1);
assert(Math.abs(f.x*12-p.sx)<40*p.s+10);
console.log('PASS food in front, within reach');
at(9266);sc.macro(2);step(2);
v=at(9267);
const nurse=sc.state().poses.get(2),load=sc.state().poses.get(75);
assert.equal(load.carrier,nurse);assert(nurse.route.pickup>100);assert.equal(nurse.route.source.length,3);
assert(Math.hypot(load.sx-nurse.sx,load.sy-nurse.sy)>100);
step(170);
assert(Math.hypot(load.sx-nurse.sx,load.sy-nurse.sy)<20);
assert.equal(v.ants.find(b=>b.id===75).room,2);
console.log('PASS nurse detour for #75 from a third room');
sc.pause(true);step();const freeze=sc.state().t;step(30);assert.equal(sc.state().t,freeze);
sc.destroy();
const rr=create(true);rr.at(1198);rr.step(6);rr.at(1199);rr.step(20);
assert.equal(rr.sc.state().t,0);assert.equal(rr.sc.state().poses.get(5).route.length,0);rr.sc.destroy();
console.log('PASS pause and reduced motion');

// Care is camera work, not a simulation step. Validate the world-space
// footfalls and the actual ends of both segmented antennae.
for(const [tick,stage] of [[233,'egg'],[390,'larva'],[969,'pupa']]){
 const {sc,at,step}=create();
 const frame=at(tick),unchanged=JSON.stringify(frame);
 sc.macro(1);
 const visited=new Set();
 let prior=null,stationary=0,sampled=0,focus=0;
 for(let n=0;n<805;n++){
  const {cam,poses}=step(),q=poses.get(1),look=q.look;
  assert.ok(look);assert.equal(q.feet.length,6);
  if(n===80)focus=cam.k;
  if(n>80)assert(Math.abs(focus-cam.k)<1e-6,'autofocus should not pump on the brood');
  assert(q.contacts.filter(f=>f.until).length<=3);
  if(prior)for(let i=0;i<6;i++){
   const a=q.feet[i],b=prior[i],d=Math.hypot(a.x-b.x,a.y-b.y);
   assert(d<1.65,'foot jump at '+n+'/'+i+': '+d);
   if(a.planted&&b.planted){stationary++;assert(d<1e-6,'slip')}
   for(const child of poses.values())if(child.a.stage==='egg'){
    const dx=a.x-child.sx,dy=a.y-child.sy;
    const x=(dx*Math.cos(child.rot)+dy*Math.sin(child.rot))/(4.38*child.s);
    const y=(dy*Math.cos(child.rot)-dx*Math.sin(child.rot))/(2.38*child.s);
    assert(Math.hypot(x,y)>=1,'foot covers egg')
   }
  }
  prior=[...q.feet];
  if(look.brush<.8)continue;
  const child=poses.get(look.id);
  assert.equal(child.a.stage,stage);
  visited.add(look.id);
  if(stage==='egg')assert(Math.abs(child.rot-child.angle)>.07);
  assert.equal(look.tips.length,2);
  for(const t of look.tips){
   const dx=t.x-child.sx,dy=t.y-child.sy;
   const x=(dx*Math.cos(child.rot)+dy*Math.sin(child.rot))/(stage==='egg'?4.38*child.s:look.radius);
   const y=(dy*Math.cos(child.rot)-dx*Math.sin(child.rot))/(stage==='egg'?2.38*child.s:look.radius);
   const distance=Math.hypot(x,y);
   assert(distance>.74&&distance<1.3,'tip lost contact');
   sampled++
  }
 }
 assert(visited.size>=(stage==='larva'?1:3));assert(sampled>100);assert(stationary>2000);
 assert.equal(JSON.stringify(frame),unchanged);
 sc.pause(true);assert.equal(step(4).poses.get(1).look,null);
 sc.destroy();
 console.log('PASS first brood',stage,visited.size,'visited',stationary,'planted',sampled,'contact points')
}
