'use strict';
// Test the shipping renderer without a GPU. The texture painter writes
// into a sink, but the 3D geometry, time steps and contacts are unchanged.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const E=require('../apps/tree/engine.js');
const noop=()=>{};
const ctx=new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},
  {get:(target,key)=>target[key]||noop});
const env={Yimu:E,TextEncoder,TextDecoder,AbortController,performance,
  document:{createElement:tag=>{assert.equal(tag,'canvas');return {getContext:()=>ctx}}}};
env.window=env;
for(const name of ['leaves','shoot','bough-link','bough']){
 const p=require.resolve('../apps/tree/web/'+name+'.js');
 vm.runInNewContext(fs.readFileSync(p,'utf8'),env,{filename:p})
}
const {model,vec,orbit,rig,subjects}=env.YimuBough;
const {plan}=env.YimuLeaves;
const {blade,turn,group,stalk,forager,diner,fromX,water,prepare,frame}=model;
const approx=(x,y=0,eps=1e-9)=>assert.ok(Math.abs(x-y)<eps,x+' vs '+y);
const finite=v=>assert.ok(v.toArray().every(Number.isFinite));

test('one geometry for the sprig, the two surfaces and the five bite marks',()=>{
 for(let shape=0;shape<10;shape++)for(const scar of [false,true]){
   const leaf=blade(plan,shape,scar),sketch=plan(shape,scar);
   for(let j=0;j<=150;j++){
     const s=j/150;
     approx(fromX(leaf.X(s)),s);
     for(const sign of [-1,1]){
       const z=leaf.lip(s,sign);
       approx(z,sketch.margin(100*s,sign)*.074);
       approx(leaf.cover(s,z));
       const a=leaf.along(s,sign),b=leaf.along(s,sign,-1);
       finite(a);finite(b);approx(a.x,b.x);approx(a.z,b.z);
       assert.ok(a.y>b.y);
       for(const side of [-1,1]){
         const n=leaf.normal(s,z,side);
         approx(n.length(),1);assert.ok(n.y*side>0)
       }
     }
   }
 }
});

test('mirrored and tilted leaves can be picked, including through an actual notch',()=>{
 const {locate}=env.TreeBough;
 for(let shape=0;shape<10;shape++)for(const side of [-1,1]){
   const art=plan(shape,true),wide=plan(shape,false);
   const leaf={shape,scar:true,x:155,y:127,m:.73,r:.72,q:.418,side};
   const second={...leaf,scar:false,other:true};
   function project(x,y){
     const a=Math.cos(leaf.r),b=Math.sin(leaf.r);
     return [leaf.x+side*leaf.m*(a*x-b*y*leaf.q),leaf.y+leaf.m*(b*x+a*y*leaf.q)]
   }
   for(const x of [54.6,59.9,65.7,71.3,75.6]){
     const hole=project(x,(wide.margin(x,-1)+art.margin(x,-1))/2);
     assert.equal(locate([leaf],...hole),null);
     assert.equal(locate([second,leaf],...hole),second);
     assert.equal(locate([second,leaf],...project(x,art.mid(x))),leaf)
   }
 }
});

test('no invented visitors or leaves in the frozen view and no mutation of the world',()=>{
 const {capture,roster}=env.TreeBough;
 const view={at:Date.UTC(2034,4,21),stage:'tree',branches:[{i:1,n:6},{i:2,n:17},{i:3,n:9,off:true}]};
 const blades=view.branches.flatMap(b=>Array.from({length:b.n},(_,i)=>({
   branch:b.i,index:i,shape:i%10,red:i%3===0,scar:i===4,bitten:b.i===1&&i===4
 })));
 const opts={view,marks:{blades},mode:'live'};
 const initial=JSON.stringify(opts);
 const selection=capture(opts);
 const group=prepare(selection);
 assert.equal(group.item.key,'1.5');
 assert.equal(group.sets.length,16);
 assert.equal(group.item.bitten,true);
 assert.match(group.sign(group.item,'worker'),/演示/);
 assert.match(group.sign(group.item,'larva'),/幼虫重建/);
 assert.ok(selection.blades.every(o=>o.branch!==3));
 assert.equal(roster(view,blades,2)[0].branch,2);
 const explicit=prepare(capture({...opts,branch:1,choice:blades[2]}));
 assert.equal(explicit.item.key,'1.3');
 assert.match(explicit.sign(explicit.item,'larva'),/演示/);
 assert.equal(model.guestAt('gland','worker'),'empty');
 assert.equal(model.guestAt('feet','empty'),'larva');
 assert.equal(model.guestAt('worker','larva'),'worker');
 const empty=capture({mode:'live',view:{...view,branches:[]}});
 assert.equal(empty.blades.length,0);
 assert.match(prepare(empty).credit(prepare(empty).item),/图鉴/);
 assert.equal(JSON.stringify(opts),initial)
});

test('coalescence retains total volume and tilt releases larger drops at different display rates',()=>{
 for(let shape=0;shape<10;shape++)for(const rate of [24,60,120]){
   const leaf=blade(plan,shape,true),w=water(leaf);
   const drop=w.top(),p=w.position(drop);
   for(let i=0;i<rate;i++)w.step(1/rate);
   approx(p.distanceTo(w.position(drop)));
   const second=w.add(drop.x+.081,drop.z,.112);
   const expected=Math.cbrt(drop.r**3+second.r**3);
   for(let i=0;i<rate;i++)w.step(1/rate);
   assert.equal(w.state().joined,1);
   approx(drop.r,expected);assert.ok(!drop.air);
   const g=vec(Math.sin(.581),-Math.cos(.581),0);
   for(let i=0;i<rate*4;i++)w.step(1/rate,g);
   assert.ok(drop.air);
   const {issued,left,spent}=w.state();
   approx(issued,left+spent,1e-16);
   w.clear();approx(w.state().spent,issued,1e-16);
   w.initial();
   assert.equal(w.list.length,11);assert.equal(w.state().joined,0);
   assert.equal(w.add(Infinity,0),null);assert.equal(w.add(leaf.X(.75),100),null)
 }
});
test('the forty-drop limit and a distorted spherical cap preserve their inventories',()=>{
 const leaf=blade(plan,7,true),w=water(leaf);
 w.clear();
 for(let i=0;i<40;i++)assert.ok(w.newBead());
 assert.equal(w.newBead(),null);
 for(let j=0;j<139;j++)w.step(1/55);
 const snap=w.state();
 assert.ok(snap.joined>0);
 approx(snap.spent+snap.left,snap.issued,1e-15);
 const cap=.658;
 for(let r=.02;r<.42;r+=.03){
   const {x,y,z}=model.profile(r,2,.68,.23);
   approx(x*y*z*(2+3*cap-cap**3)/4,r**3)
 }
});

test('a foraging worker rests on the lamina and follows the changing meniscus',()=>{
 const leaf=blade(plan,7,true),parent=group(),root=group(parent),stem=stalk(parent,root,leaf,false,true);
 const ant=forager(root,leaf,stem,true);
 let touches=0,high=0,low=1;
 for(let i=0;i<370;i++){
   const cast=ant.pose(i/22);
   const {mouth,feeding,frame,sensors}=cast;
   if(feeding>.99999){
     approx(mouth.distanceTo(stem.anchor));touches++;
     high=Math.max(high,stem.honey.scale.x);low=Math.min(low,stem.honey.scale.x)
   }
   for(const u of sensors.flat()){
     const s=fromX(u.x);
     if(s>0&&s<1&&leaf.cover(s,u.z)>0)assert.ok(u.y>leaf.height(s,u.z))
   }
   assert.equal(frame.limbs.length,6);
   for(const {l1,l2,toe,knee,base,ankle} of frame.limbs){
     const p=cast.point(toe),s=fromX(p.x);
     approx(l1,knee.distanceTo(base));approx(l2,knee.distanceTo(ankle));
     assert.ok(p.y>leaf.height(s,p.z)-.0001)
   }
 }
 assert.ok(touches>95);assert.ok(low<high*.76)
});
test('the folded cuticle, mouth, spiracles and sixteen feet retain their own support points',()=>{
 const leaf=blade(plan,7,true),root=group(),actor=diner(root,leaf,true);
 const {rings,skinMesh}=actor.shell;
 const holes=[];
 root.traverse(n=>{if(n.userData.part==='spiracle')holes.push(n.parent.userData.segment)});
 assert.equal(holes.length,18);assert.equal(new Set(holes).size,9);
 assert.ok(holes.includes('T1')&&holes.includes('A8')&&!holes.includes('A9'));
 assert.equal(rings.length,13);
 let raised=false;
 for(let i=0;i<38;i++){
   const cast=actor.pose(i/4.51);
   assert.equal(cast.feet.length,16);assert.equal(cast.feet.filter(o=>o.front).length,6);
   const attr=skinMesh.geometry.attributes.position,p=vec();
   for(let k=0;k<attr.count;k+=29){
     p.fromBufferAttribute(attr,k);finite(p);
     const s=fromX(p.x);
     if(leaf.cover(s,p.z)>0)assert.ok(p.y>leaf.height(s,p.z))
   }
   for(const foot of cast.feet){
     const {own,normal,point,up}=foot;
     approx(leaf.height(fromX(own.x),own.z),own.y);
     approx(normal.length(),1);
     assert.ok(point.y>=own.y);if(up>.8)raised=true
   }
   finite(cast.head);
   const point=cast.lip,s=fromX(point.x);
   const gap=point.distanceTo(cast.eat.p);
   if(cast.eat.chew===1){
     assert.ok(leaf.cover(s,point.z)>0);
     approx(gap,.011+cast.eat.jaw*.015)
   }
   if(cast.eat.chew===0)assert.ok(gap>.09);
   assert.ok(point.y>leaf.height(s,point.z))
 }
 assert.ok(raised)
});
test('all eleven camera poses have valid focus and FoV at both orientations',()=>{
 const leaf=blade(plan,3,false),parent=group(),root=group(parent),stem=stalk(parent,root,leaf,false,true);
 const ant=forager(root,leaf,stem,true),larva=diner(root,leaf,true);
 const cast={guest:larva.pose(.415),worker:ant.pose(.415)};
 assert.equal(subjects.length,11);
 for(const aspect of [9/21,1,16/9,2.3])for(const tilt of [-.58,0,.413]){
   turn(6.284,root,tilt,-.12,1);root.updateMatrixWorld(true);
   for(const {id} of subjects){
     const pose=orbit(frame({leaf,root,stem},cast,id,aspect));
     finite(pose.eye);finite(pose.to);finite(pose.dir);
     assert.ok(pose.focus>0&&pose.focus<80);
     assert.ok(pose.fov>3&&pose.fov<87)
   }
 }
});
test('pausing local time leaves the lens and the off-axis water tray usable',()=>{
 const leaf=blade(plan,7,true),root=group(),drops=water(leaf);
 let pose;
 const stage={local:'empty',root,leaf,liquid:{drops},visit:noop,size:noop,
   sample(t,o){
     turn(t,root,o.angle,o.side,o.breeze);root.updateMatrixWorld();
     return {}
   },
   view(eye,to,fov,opt){pose=opt}
 };
 const view=rig(stage,{reduced:true,lens:'unavailable'});
 view.resize(375,812);
 const a=view.compose(0);
 assert.equal(a.id,'blade');assert.equal(a.paused,true);
 view.reserve(1,.413,.5,.286,true);view.zoom(12);view.turn(.265,-.147);
 const b=view.compose(.024);
 assert.equal(a.time,b.time);assert.equal(b.scale,7);
 approx(pose.oy,-.428);approx(pose.ox);
 view.go('reverse');assert.equal(view.compose(.018).scale,1);
 view.go('dew');view.setup.rate=.25;
 view.pause(false);
 approx(view.compose(.1).time-b.time,.025);
 view.zoom(6);
 view.shift(.01,.224);
 view.tour(true);
 assert.equal(view.level(),1);
 for(let i=0;i<96;i++)view.compose(.10);
 assert.equal(view.current(),'branch');
 view.pause(true);assert.equal(view.touring(),false)
});
