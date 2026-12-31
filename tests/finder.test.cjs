'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const sandbox={};
const modules=['diopter','finder-record','finder-field','finder-panel','cell-art','drop','fly-shell','fly-art','orchard-floor','orchard'];
const source=name=>fs.readFileSync(path.join(__dirname,'../portal',name+'.js'),'utf8');
for(const name of modules){
  vm.runInNewContext(source(name),sandbox,{filename:name});
}
const {FinderRecord:R,FinderField:Field,FinderPanel:UI,FlyArt:Fly,Diopter:D}=sandbox;
const near=(a,b,t=1e-6)=>assert.ok(Math.abs(a-b)<t,[a,b].join(' != '));
const cell=(t,x=8,angle=0,serial=1,slot='M')=>({
  t,serial,admin:true,run:true,lab:{slot,history:['private']},speed:20,
  cell:{x,y:6,a:angle,vx:1,vy:0,mode:'scout',alive:true,why:'接近 B★ 浓度上升处',volume:.77,stockC:1,private:'private'},
  hab:{zone:'西泉',active:0,sites:[{visits:25},{visits:90}]},stats:{absorbed:30,converted:12,retreats:3},
  life:{pulses:19,delay:0},log:[{msg:'private'}],session:'private'
});
const fly=(t,s='walk',z=0,travel=0)=>({
  t,serial:'F-01',run:true,lab:{slot:'M',operator:true},
  f:{s,x:35,y:46,z,travel,v:2.2,a:.6,turn:.17,bites:4,reason:'行走'},
  net:{spikes:t,points:[9]},life:{rain:0},items:[{id:3,x:60,y:10,kind:0,q:57.5},{id:5,x:574,y:206,kind:2,q:9}]
});

test('capture keeps a bounded local history and never retains account, history or command data',()=>{
  const a=R.create(false);
  assert.equal(a.current(0),null);
  const w=cell(0);
  const copy=JSON.stringify(w);
  a.add(w,0);
  assert.equal(JSON.stringify(w),copy);
  assert.equal(a.last.reason,'接近食物浓度上升处');
  assert.ok(!JSON.stringify(a.last).includes('private'));
  for(let j=1;j<=540;j++)a.add(cell(j*4),200*j);
  const saved=a.copy();
  assert.equal(a.duration,60000);
  assert.equal(saved.length,301);
  assert.equal(a.generation,0);
  a.add(cell(2160),108000);
  a.add(cell(2161),108019);
  assert.equal(saved.at(-1).t,2160);
  assert.equal(a.last.t,2161);
  for(let j=0;j<650;j++)a.add(cell(2161+j),108021+j*35);
  assert.ok(a.copy().length<=390);
  assert.equal(a.generation,0);
  a.add(cell(900000),NaN);
  assert.equal(a.generation,0);
  assert.equal(a.last.t,2810);
  assert.equal(R.clockText(36000*108+612),'108:01:01');
});
test('seek does not roll across different organisms, time resets, lab branches or a background gap',()=>{
  const a=R.create(false);
  a.add(cell(8),100);
  a.add(cell(12),300);
  const old=a.copy();
  a.add(cell(126),6000);
  assert.equal(a.generation,1);assert.equal(a.changed,false);
  assert.equal(a.duration,0);
  assert.equal(R.read(old,200).t,10);
  a.add(cell(127,7,0,2),6200);
  assert.equal(a.changed,true);assert.equal(a.generation,2);
  a.add(cell(128,7,0,2,'A'),6400);
  assert.equal(a.last.slotName,'副本 A');
  assert.equal(a.changed,true);assert.equal(a.generation,3);
  a.add(cell(45,7,0,2,'A'),6600);
  assert.equal(a.generation,4);
  a.add(cell(41579,9,0,2,'A'),6800);
  assert.equal(a.generation,5);assert.equal(a.copy().length,1);
  a.reset();assert.equal(a.last,undefined);assert.equal(a.duration,0);
});
test('the short arc crosses ±π and discrete readings come from a real sample',()=>{
  const a=R.create(false);
  a.add(cell(100,4,Math.PI-.05),0);
  const x=cell(104,8,-Math.PI+.05);x.life.pulses++;x.cell.volume=.12;
  x.stats.absorbed++;x.stats.retreats++;x.hab.active=1;
  a.add(x,200);
  const rows=a.copy(),f=R.read(rows,100);
  near(f.p.x,6);near(f.p.a,Math.PI);assert.equal(f.t,102);
  assert.equal(f.s,rows[1]);
  assert.equal(R.read(rows,200).p.volume,.12);
  assert.equal(R.adjacent(rows,200,-1).t,100);
  assert.equal(R.adjacent(rows,199.9,1).t,104);
  assert.equal(R.adjacent(rows,0,-1).t,100);
  assert.equal(R.read(rows,0).s,rows[0]);
  assert.equal(R.read(rows,-Infinity).p.x,4);
  assert.equal(R.read(rows,Infinity).p.x,8);
  assert.deepEqual(Array.from(R.moments(rows),o=>o.name),['排水','摄入','后撤','换泉']);
  assert.equal(R.moments(rows)[0].at,200);
  assert.equal(a.current(198,true).t,104);
  a.add({...x,run:false},300);
  a.add({...cell(110,13),run:true},600);
  assert.equal(R.read(a.copy(),559).t,104);
});
test('flight, grooming, drinking and feeding are detected once on entry and each event seeks to its own frame',()=>{
  const a=R.create(true);
  const phases=['walk','flight','flight','flight','walk','drink','sip','sip','feed','sleep','groom','rest','walk'];
  phases.forEach((s,i)=>a.add(fly(2*i,s,s==='flight'?i*3:0,i*5.6),127+i*200));
  const rows=a.copy(),moments=R.moments(rows);
  assert.deepEqual(Array.from(moments,m=>m.name),['腾空','落地','饮水','进食','入睡','梳理','歇脚']);
  assert.equal(R.read(rows,moments[2].at).p.s,'sip');
  assert.equal(R.read(rows,moments[1].at).p.z,0);
  assert.equal(R.read(rows,moments[0].at).p.z,3);
  assert.equal(R.read(rows,427).s.spikes,4);
  assert.equal(a.last.net,undefined);
  a.add(fly(26,'flight',12),2727);
  assert.equal(R.moments(a.copy()).at(-1).at,2727);
});
test('replaying the start of a minute still produces a valid meter and a cursor',()=>{
  const a=R.create(true);
  for(let i=0;i<=300;i++)a.add(fly(2*i),130+i*200);
  const rows=a.copy(),frame=R.read(rows,940),dots=[];
  const noop=()=>{};
  UI.meter({lineTo(x,y){assert.ok(Number.isFinite(x+y))},beginPath:noop,stroke:noop,fill:noop,clearRect:noop,
    arc(x,y){dots.push([x,y])},createLinearGradient:()=>({addColorStop:noop})},rows,frame);
  assert.equal(dots.length,1);near(dots[0][0],187);near(dots[0][1],8);
});

test('tracking and the whole field share orientation on phones, and every camera can be inverted',()=>{
  for(const [w,h] of [[320,568],[667,357],[910,710],[375,812],[1024,1366],[3000,2000]]){
    const f=D.frame(w,h,[45,10,98,10]);
    for(const insect of [false,true]){
      const x=insect?230:26,y=insect?132:18;
      for(const v of [D.subject(f,{k:3.8,x:76,y:24},null,undefined,insect),D.world(f,false,insect,x,y),D.world(f,true,insect,x,y)]){
        const p=v.inverse(...v.project(x,y));
        near(p[0],x);near(p[1],y);
        assert.ok(v.scale>0);
      }
      assert.equal(D.world(f,false,insect,x,y).angle,D.world(f,true,insect,x,y).angle);
      const wf=insect?1000:48,hf=insect?620:32;
      for(const z of (insect?[1,2.55]:[1,2,3.5])){
        const s=D.size(w,h,2,z,insect);
        if(z===1)near(s.x/s.y,wf/hf);
        if(insect&&z>1){near(s.x,w);near(s.y,h)}
        assert.ok(s.x<=w+.01&&s.y<=h+.01);
        assert.ok(s.width*s.height<4210000);
        const scale=Math.max(s.width/wf,s.height/hf,Math.min(s.width/wf,s.height/hf)*z);
        assert.ok(s.width/scale<=wf+.0001&&s.height/scale<=hf+.0001);
      }
    }
  }
});

test('marks use actual resource IDs, actual amounts and real well visit counts',()=>{
  const a=R.create(true);a.add(fly(0),51);
  const frame=a.current(900),n=Field.list(frame);
  assert.equal(Field.pick(n,60,10,8).key,'food3');
  assert.equal(Field.next(n,null).title,'香蕉');
  assert.match(Field.next(n,null).value,/50%/);
  assert.match(Field.next(n,'food3').value,/10%/);
  assert.equal(Field.pick(n,405,315,12),null);
  const x=fly(1);x.items[0].id=4;a.add(x,153);
  assert.equal(Field.list(a.current(900)).find(o=>o.key==='food3'),undefined);
  const wells=Field.list({s:R.observe(cell(12),false,10)});
  assert.match(wells[0].value,/供能中.*25/);
  assert.match(wells[1].value,/未供能.*90/);
  assert.equal(Field.pick(wells,39.6,24.1,.8).title,'东泉');
});

test('gait, wing hit regions, both eyes and tarsal curves remain consistent over a takeoff',()=>{
  for(let j=0;j<=540;j++){
    const p=fly(j,'walk',0,j*.085).f;
    const form=Fly.pose(p,j*.043);
    const legs=form.legs;
    assert.equal(legs.length,6);
    assert.equal(legs.filter(l=>l.clean).length,0);
    assert.ok(legs.filter(l=>l.lift<1e-6).length>=3);
    for(const q of legs){
      for(const [x,y] of [q.hip,q.knee,q.foot])assert.ok(Number.isFinite(x+y));
      if(q.lift>.01){
        const partner=legs.find(l=>l.i===q.i&&l.d!==q.d);
        near(partner.lift,0);
      }
    }
    const air=Fly.pose({...p,z:24,s:'flight'},j*.037);
    for(const q of [form,air]){
      const wing=q.pins[3];
      assert.equal(Fly.pick(q,137,44),'eye');
      assert.equal(Fly.pick(q,137,-44),'eye');
      assert.equal(Fly.pick(q,214,16),'arista');
      assert.equal(Fly.pick(q,wing.x,wing.y),'wing');
      assert.equal(Fly.pick(q,wing.x,-wing.y),'wing');
    }
  }
  assert.equal(Fly.pose(fly(1,'groom').f,0).legs.filter(m=>m.clean&&m.i===0).length,2);
});
test('the optical modules have no command channel',()=>{
  for(const name of [...modules,'finder','finder-plate']){
    assert.doesNotMatch(source(name),/\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon)\b|api\/control/);
  }
});
