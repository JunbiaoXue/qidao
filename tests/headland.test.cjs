'use strict';
// Exercise the very same checked-in bundle used by the visitor. No GPU or
// build dependencies are required for these geometry and interaction tests.
const assert = require('node:assert/strict');
const test = require('node:test');
const vm = require('node:vm');
const path = require('node:path');
const fs = require('node:fs');
const scene = fs.readFileSync(path.join(__dirname, '../portal/headland.js'), 'utf8');
const page = {AbortController,TextEncoder,TextDecoder};
new vm.Script(scene).runInNewContext(page);
const {follow,passage,frame} = page.QiCape;
const difference = (a,b) => a.map((v,i)=>v-b[i]);
const distance = (a,b) => Math.hypot(...difference(a,b));
const horizontal = (a,b) => Math.hypot(a[0]-b[0],a[2]-b[2]);
const forward = ({eye,target}) => difference(target,eye).map(x=>x/distance(target,eye));
const at = [0,0,0];

test('the flight returns to the same post and crosses the tower at lantern height',()=>{
  const perch=passage(0);
  assert.equal(perch.flight,0);
  for (const t of [6,12,62,71.5,75,79.5,143,86408]) {
    const p=passage(t);
    assert.ok(distance(perch.position,p.position)<1e-6);
    if(t!==12&&t!==62)assert.equal(p.flight,0)
  }
  const turn=passage(35.75);
  assert.equal(turn.flight,1);
  assert.ok(turn.position[1]>24 && turn.position[1]<26);
  assert.ok(horizontal(turn.position,at)<12);
  assert.ok(passage(56.82).position[1]<2.24);
  assert.ok(distance(follow(75).eye,follow(0).eye)<1e-6);
});

test('the gull, the tracking lens, and the cutter clear one another throughout a complete crossing',()=>{
  let old,peak=0,angular=0;
  const rate=40;
  for (let i=0;i<=150*rate;i++) {
    const t=i/rate;
    const shot=follow(t),p=shot.gull.position;
    const vessel=frame('aboard',t,16/9);
    assert.ok(p[1]>1.65 && horizontal(p,at)>6.6);
    assert.ok(shot.eye[1]>2.65 && horizontal(shot.eye,at)>10);
    assert.ok(horizontal(shot.eye,vessel.eye)>14);
    assert.ok(horizontal(p,vessel.eye)>14);
    assert.ok(vessel.eye[1]>1.95 && horizontal(vessel.eye,at)>40);
    if(old) {
      peak=Math.max(peak,rate*distance(shot.eye,old.eye));
      angular=Math.max(angular,rate*distance(forward(shot),forward(old)));
    }
    old=shot;
  }
  assert.ok(peak<11,'camera speed');
  assert.ok(angular<.76,'camera rotation');
});

test('all twelve viewpoints are finite at the zoom and pitch limits on portrait and landscape screens',()=>{
  for(const place of ['bay','pier','lamp','pine','house','flight','rail','chair','book','skiff','sail','aboard']){
    for(const aspect of [.36,.55,.832,1,1.34,16/9,2.17,3.26]){
      for(const direction of [-1,0,1]){
        const v=frame(place,31.2,aspect,direction*3.22,direction*15,Math.exp(direction*4));
        for(const n of [...v.eye,...v.target,v.fov,v.zoom,v.yaw,v.rise])assert.ok(Number.isFinite(n));
        assert.ok(distance(v.eye,v.target)>.3);
        assert.ok(v.fov>=12&&v.fov<=96);
        assert.ok(v.zoom>=.78&&v.zoom<=3.5);
        if(place==='bay')assert.ok(v.eye[1]>=.799);
        if(place==='lamp')assert.ok(v.eye[1]>=20.19);
      }
    }
  }
  for(const invalid of ['__proto__','constructor','toString','',null]){
    assert.deepEqual(frame(invalid,24,1.7),frame('bay',24,1.7));
  }
});

test('a URL change cannot select a stored scene or start a request during scene evaluation',()=>{
  assert.equal(typeof page.QiCape.open,'function');
  assert.ok(scene.startsWith('/*! three.js'));
  assert.ok(!scene.includes('</script'));
  assert.equal(Object.hasOwn(page,'window'),false);
  assert.equal(Object.hasOwn(page,'fetch'),false);
});


test('a bookmark round-trips the picture and rejects malformed data', async()=>{
  const {decode,mark}=await import('../tools/headland/postmark.js');
  const sample=frame('lamp',38,1.7,-1.21,.2,1.423);
  const brief=mark(35.75);
  assert.equal(brief,'35.75');
  assert.deepEqual(decode(brief),{clock:35.75,yaw:0,rise:0,zoom:1});
  const snapshot=decode(mark(38.4427,sample));
  assert.deepEqual(snapshot,{clock:38.443,yaw:-1.21,rise:.2,zoom:1.423});
  for(const input of ['','0,0',NaN,null,{},'--11','1e3','1,0,0,0','99999999','0,4,2,1','0,0,0,-1','0,0,0,1/extra']){
    assert.equal(decode(input),null)
  }
});
