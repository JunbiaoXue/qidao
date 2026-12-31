'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const sandbox={Yimu:require('../apps/tree/engine.js')};
sandbox.window=sandbox;
for(const name of ['twig','songbird','leaf-diners','dewdrop','pollinator','resident-art','resident-record']){
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../apps/tree/web',name+'.js'),'utf8'),sandbox,{filename:name});
}
const {TreeBee,TreeBird,Diners,TreeMoss,TreeRecord,BoughArt}=sandbox;
const approx=(a,b,eps=1e-6)=>assert.ok(Math.abs(a-b)<eps,a+' ≠ '+b);
const dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);

test('a different bird never borrows a sighting, and an archived view retains its own leaf count',()=>{
  const v={at:Date.UTC(2032,10,7,6),seed:18,moss:0,visitor:'白头鹎',perch:10,seeds:34,events:[
    {key:'bird-123',title:'乌鸫来过',at:Date.UTC(2032,9,30,6),branch:16,detail:'枝头少了一粒白籽。'}
  ]};
  const original=JSON.stringify(v);
  const chosen=TreeRecord.choose(v,'now');
  assert.equal(chosen,'bulbul');
  const today=TreeRecord.story(v,'canopy',chosen);
  const prior=TreeRecord.story(v,'canopy','blackbird');
  assert.equal(today.at,v.at);
  assert.equal(today.branch,10);
  assert.match(today.source,/成年推演/);
  assert.equal(prior.at,v.events[0].at);
  assert.equal(prior.branch,16);
  assert.match(prior.source,/首访/);
  const unseen=TreeRecord.story(v,'live','larva');
  assert.equal(unseen.at,undefined);
  assert.equal(unseen.branch,0);
  assert.match(unseen.source,/图鉴示意/);
  assert.equal(JSON.stringify(v),original);
  const first={...v,visitor:'食叶幼虫',perch:2,branches:[{i:2,n:4}],events:undefined};
  const later={...first,branches:[{i:2,n:8}],at:first.at+7*86400000};
  assert.match(TreeRecord.story(first,'archive','larva').sentence,/4 片/);
  assert.match(TreeRecord.story(later,'live','larva').sentence,/8 片/);
  assert.match(TreeRecord.story(first,'archive','larva').source,/主树日影/);
  assert.equal(TreeRecord.choose({...v,visitor:'',moss:.25}),'moss');
  assert.equal(TreeRecord.choose({...v,visitor:''},'constructor'),'blackbird');
});

test('the two feet grip one branch through the lunge and a single seed detaches at bill contact',()=>{
  const {grip,pose,kernel,seedPoint,legs,bark}=TreeBird;
  const feet=[0,1].map(i=>legs(pose(0),i));
  for(let tick=0;tick<=1200;tick++){
    const t=tick/100,q=pose(t);
    if(t<grip)assert.equal(dist(kernel(q,t),seedPoint),0);
    for(let j=0;j<2;j++){
      const {x,y,sx,sy,kx,ky}=legs(q,j);
      approx(x,feet[j].x);approx(y,bark(x)+1.5);
      approx(Math.hypot(sx-kx,sy-ky),56);
      approx(Math.hypot(kx-x,ky-y),47);
    }
  }
  approx(dist(kernel(pose(grip),grip),seedPoint),0);
  assert.ok(dist(kernel(pose(grip+.7),grip+.7),seedPoint)>100);
});

test('travel waves, support phases, mandible contact and five advancing cutouts',()=>{
  let last=[];
  for(let tick=0;tick<=1200;tick++){
    const {segments}=Diners.poses(tick/100);
    for(const j of [0,3,4,5,6,9,10,11]){
      const a=segments[j],foot=Diners.support(a,j);
      if(a.lift===0){
        if(last[j]!==undefined)approx(foot.end,last[j]);
        last[j]=foot.end;
        approx(a.y+foot.h,Diners.margin(foot.end,0));
      }else last[j]=undefined;
    }
  }
  for(const b of Diners.bites){
    const [x,y]=Diners.poses(b.t).contact;
    approx(x,b.x,.7);
    assert.ok(y>=Diners.margin(x,b.t)&&y-Diners.margin(x,b.t)<3);
    assert.ok(Diners.margin(b.x,b.t+.3)>Diners.margin(b.x,b.t));
  }
});

test('the bee stays on the chosen flower, and a falling drop is independent of stem rebound',()=>{
  for(let i=400;i<=782;i++){
    const t=i/100,q=TreeBee.pose(t);
    assert.ok(dist(q.tip,TreeBee.bloom)<17);
    const near=TreeBee.joint(q,2,false);
    approx(near.X,358);approx(near.Y,421);
  }
  let y=0;
  for(let i=0;i<=500;i++){
    const t=TreeMoss.split+(TreeMoss.strike-TreeMoss.split)*i/500;
    const q=TreeMoss.dew(t);
    assert.ok(q.y>y);y=q.y;
  }
  assert.equal(TreeMoss.dew(TreeMoss.strike+.5).wet,0);
});

test('every saved pose and annotated detail stays in bounds on desktop, print and narrow screens',()=>{
  for(const kind of TreeRecord.order){
    const {steps,views}=TreeRecord.data[kind];
    for(const [name,t,focus] of steps){
      assert.ok(name&&t>0&&t<12);
      assert.ok(focus==='wide'||views.some(([key])=>key===focus));
    }
    for(let i=0;i<=120;i++)for(const [focus] of [['wide'],...views]){
      const point=BoughArt.target(kind,i/10,focus);
      for(const [w,h] of [[320,266],[760,426],[1622,980],[550,234]]){
        const {dx,dy,k}=BoughArt.camera(w,h,point);
        const x=point[0]*k+dx,y=point[1]*k+dy;
        assert.ok(x>0&&x<w&&y>0&&y<h);
        assert.ok(-dx/k>=-86&&(w-dx)/k<1086&&-dy/k>=-163&&(h-dy)/k<738);
      }
    }
  }
});
