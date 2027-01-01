import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {create} from './src/world.ts'
import {initEco} from './src/ecology.ts'
import {initLife,advanceLife} from './src/life.ts'
import {lagoonScene,landing} from './src/lagoon-stage.ts'
import {crown} from './src/lagoon-mount.ts'
import {swim} from './src/lagoon-current.ts'
import {census} from './src/lagoon-cast.ts'
import {bathymetry,scenes,reelAt,openingAt} from './src/lagoon-pilot.ts'
import {occupants,pickMark,dedupe} from './src/lagoon-point.ts'
import {transit,strike} from './src/lagoon-silver.ts'

// A synthetic reef with a replacement in slot 1 and a clutch due to hatch.
// No saved game, wall clock, browser, remote assets or GPU required.
const animals=create().animals.map(({k,L,id,seed})=>({k,L,id,seed}))
const w={version:4,tick:100,animals}
initEco(w,1700000000,true)
const life=initLife(w)
w.version=5
life.fish[1].uid=-3791
const water={life,web:{...w.eco.web,forage:.6}}
const post=structuredClone(w)
post.eco.lastUpdate=post.life.nests[0].hatch+120
advanceLife(post)
const before=structuredClone({w,post,water})
const roster=census(water,animals)
assert.equal(roster.length,animals.filter(a=>a.k<16).length)
assert.equal(new Set(roster.map(a=>a.id)).size,roster.length)
const guest=roster.find(a=>a.slot===1)
assert.equal(guest.id,-3791)
assert.equal(guest.code,'外礁 3791')
assert.notEqual(guest.profile.genes,life.fish[1].genes)
const fry=census({life:post.life},animals).filter(a=>a.juvenile)
assert.deepEqual(fry.map(a=>a.id),post.life.young.map(a=>a.id))
assert.deepEqual(fry.map(a=>a.idx),[0,1])
assert(fry.every(a=>a.stage==='仔鱼'))

const finite=v=>assert(v.every(Number.isFinite),'non-finite geometry or pose')
const turn=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))
function checkBed(chunks){
 let triangles=0
 for(const g of chunks){
  const n=g.attributes.position.count
  for(const key of ['position','normal','tag','pigment']){
   assert.equal(g.attributes[key].count,n)
   finite(g.attributes[key].array)
  }
  assert(g.index.array.every(i=>i<n))
  assert.equal(g.index.count%3,0)
  triangles+=g.index.count/3
  assert(g.boundingSphere.radius>0)
  finite([...g.boundingSphere.center,g.boundingSphere.radius])
 }
 const bed=crown(chunks)
 assert(bed(0,0)<.3&&bed(0,0)>-.5,'missing sand')
 assert(bed(.43,-8.91)>3,'missing arch')
 for(const [x,z] of [[-1.604,2.892],[1.923,1.941]])assert(bed(x,z)>.3,'missing host')
 const map=bathymetry(chunks),eye=new Vector3(...landing.eye)
 assert(map.clear(eye))
 map.walk(eye,new Vector3(0,-4,0))
 assert(map.clear(eye)&&eye.y<.5&&eye.y>0,'camera crossed the floor or got stuck')
 for(const [i,scene] of scenes.entries()){
  for(let j=0;j<60;j++){
   const {shot,clock,night,veil,index}=reelAt(openingAt(i)+scene.seconds*j/60)
   assert.equal(index,i)
   finite([...shot.eye,...shot.to,shot.fov,clock,night,veil])
   assert(map.clear(eye.fromArray(shot.eye),.07),`blocked shot in ${scene.key}`)
  }
 }
 return triangles
}

function checkResidents(cast,camera){
 const fish=cast.residents
 assert.equal(fish.length,roster.length)
 const prev=fish.map(r=>r.pose.p.clone()),yaw=[]
 let detour=0
 for(let frame=0;frame<=24*24;frame++){
  const t=frame/24
  cast.animate(t,camera,720)
  for(const [i,{pose,item}] of fish.entries()){
   const {p,a,pitch,bank,beat,effort,speed}=pose
   finite([...p,a,pitch,bank,beat,effort,speed])
   if(frame){
    assert(prev[i].distanceTo(p)<.05&&turn(a,yaw[i])<.6,`jump at slot ${item.slot}, t=${t}`)
   }
   prev[i].copy(p);yaw[i]=a
   if(item.k===2)assert(item.slot<8?p.x<0:p.x>0,'wrong anemone')
   if(frame%6===0){
    const raw=swim(item.k,item.idx,t,item.length)
    detour=Math.max(detour,raw.p.distanceTo(p))
   }
   for(let j=0;j<i;j++)assert(p.distanceTo(prev[j])>.1*(item.length+fish[j].item.length))
  }
 }
 assert(detour>.001,'avoidance never engaged')
 // The forecast cache uses six-second windows. Seek across seams and evict
 // old windows, then take the same photograph at a different pixel height.
 function snapshot(t,h=720){
  cast.animate(t,camera,h)
  return fish.map(({obj})=>[obj.position.clone(),obj.quaternion.clone()])
 }
 const shot=snapshot(10.516)
 for(const t of [6,12,18,24,30,36]){
  const l=snapshot(t-1e-6),r=snapshot(t+1e-6)
  l.forEach(([p,q],i)=>{
   assert(p.distanceTo(r[i][0])<1e-4&&q.angleTo(r[i][1])<1e-4,`forecast seam t=${t}`)
  })
 }
 assert.deepEqual(snapshot(10.516,1440),shot)
}

function checkStream(stream,mobile){
 const [hunter,school]=stream.pair
 assert.deepEqual(stream.pair.map(p=>[p.item.k,p.item.id]),[[18,undefined],[19,undefined]])
 assert.equal(school.members.length,mobile?40:80)
 const prev=school.members.map(f=>f.p.clone()),yaw=[]
 // Include the turn through the arch and the return through the school.
 for(let i=0;i<=Math.ceil(transit*60);i++){
  const t=i/60
  stream.animate(t)
  const blue=hunter.members[0].p
  assert(blue.distanceTo(strike(t+transit))<1e-8)
  for(const [j,{p,a,pitch,beat,effort,l}] of school.members.entries()){
   finite([...p,a,pitch,beat,effort,l])
   assert(p.distanceTo(blue)>.102)
   if(i)assert(prev[j].distanceTo(p)<.055&&turn(a,yaw[j])<.6,`silver jump #${j} t=${t}`)
   for(let k=0;k<j;k++)assert(p.distanceToSquared(school.members[k].p)>.028**2)
   prev[j].copy(p);yaw[j]=a
  }
 }
 for(const {members,school} of stream.pair){
  const {pose,swim,stationZ}=school.geometry.attributes
  assert.equal(school.geometry.instanceCount,members.length)
  members.forEach(({p,a,pitch,beat,effort,l},i)=>{
   assert.deepEqual([pose.getX(i),pose.getY(i),stationZ.getX(i),pose.getZ(i),pose.getW(i)],
    [p.x,p.y,p.z,l,pitch].map(Math.fround))
   assert.deepEqual([swim.getX(i),swim.getY(i),swim.getW(i)],[a,beat,effort].map(Math.fround))
  })
 }
}

// Use real ray tests against the reef and the entire roster. The lone
// hunter and the shoal must both be selectable, even without an animal ID.
function checkPicking(stage,mobile){
 const w=mobile?390:1280,h=mobile?844:720
 stage.pose(landing,w,h)
 stage.render(.322,w,h)
 const marks=occupants(stage,water,animals)
 const entries=dedupe(marks)
 assert(entries.some(m=>m.ref===String(guest.id)))
 for(const ref of ['hunter','school']){
  const mark=entries.find(m=>m.ref===ref)
  const {x,y}=mark.center.clone().project(stage.camera)
  assert(Math.abs(x)<1&&Math.abs(y)<1)
  const hit=pickMark((1+x)*w/2,(1-y)*h/2,w,h,stage,marks,mobile)
  assert.equal(hit?.ref,ref)
 }
}

function checkScene(mobile){
 const back={}
 const renderer={
  target:back,autoClear:true,fail:true,
  getRenderTarget(){return this.target},
  setRenderTarget(t){this.target=t},
  render(s,cam){
   if(this.fail){this.fail=false;throw Error('simulated chart failure')}
   s.updateMatrixWorld()
   finite(cam.projectionMatrix.elements)
   s.traverse(o=>finite(o.matrixWorld.elements))
  }
 }
 const stage=lagoonScene(renderer,mobile)
 try{
  const triangles=checkBed(stage.chunks)
  const cast=stage.stock(water,animals)
  stage.pose(landing,1280,720)
  assert.throws(()=>stage.render(1,1280,720),/simulated chart failure/)
  assert.equal(renderer.target,back)
  assert.equal(stage.reef.overrideMaterial,null)
  assert(cast.pool.visible&&stage.stream.group.visible)
  checkPicking(stage,mobile)
  for(const [w,h,dusk] of [[1280,720,0],[390,844,1]]){
   stage.pose(landing,w,h)
   stage.render(4.16,w,h,dusk)
   for(const k of ['sky','atlas','course'])finite(stage.all[k].value.elements)
   assert.equal(renderer.target,back)
   assert.equal(renderer.autoClear,true)
  }
  if(!mobile)checkResidents(cast,stage.camera)
  checkStream(stage.stream,mobile)
  const next=stage.stock({life:post.life,web:water.web},animals)
  assert.equal(cast.pool.parent,null)
  stage.render(1,390,844)
  assert.equal(next.residents.length,roster.length+fry.length)
  for(const r of next.residents.filter(r=>r.item.juvenile))finite([...r.pose.p,r.pose.a,r.pose.pitch])
  return triangles
 }finally{stage.dispose()}
}
assert(checkScene(false)>checkScene(true),'mobile mesh budget')
assert.deepEqual({w,post,water},before,'lagoon wrote into the simulation')
console.log('lagoon: terrain, charts, identity, current, silver school, picking and replay OK')
