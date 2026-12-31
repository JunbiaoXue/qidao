// Isolated rendering model test, no live clock or renderer.
import assert from 'node:assert/strict'
import * as T from 'three'
import {nursery,growth} from './src/nursery.ts'
const light={value:1},clock={value:0},scene=new T.Scene()
const base=[{id:5,L:82},{id:6,L:77}]
const t=1798661123,D=86400
const nest={id:1,k:2,laid:t-36*3600,hatch:t,mother:5,father:6,x:320,y:590,count:2}
const kids=[0,1].map(i=>({...nest,id:1000+i,nest:nest.id,marking:.4+i*.15,born:t,grown:t+7*D,mature:t+20*D}))
const brood=nursery(scene,clock,light)
const eggs=scene.children[0],state={now:nest.laid,nests:[nest],young:kids}
const attr=eggs.geometry.getAttribute('clutch')
const source=structuredClone(state)
brood.update(state,base)
const [,a,b]=scene.children
const frame=(age)=>{
 const s=10+age
 clock.value=s
 brood.animate(s*15,null,t+age)
 assert(eggs.visible&&eggs.count>=1)
 assert(eggs.instanceMatrix.array.every(Number.isFinite))
 assert(attr.array.every(Number.isFinite))
 return [a,b].map(o=>o.visible?[...o.position.toArray(),o.scale.x]:null)
}
assert.deepEqual(frame(-36*3600),[null,null])
assert.equal(attr.getY(1),0)
assert.equal(eggs.count,3)
frame(-18*3600)
assert.equal(attr.getY(1),.5)
frame(-1)
assert.equal(attr.getZ(0),1)
assert.equal(attr.getZ(1),0)
assert(attr.getY(1)>.99)
assert.equal(eggs.count,3)
const start=frame(0)
assert(Math.abs(start[0][0]-(nest.x-6.7))<1e-5)
assert.equal(start[1],null)
assert.equal(eggs.count,3)
const first=frame(.68)
assert.equal(first[1],null)
assert(first[0][1]>start[0][1])
assert(attr.getW(1)>.67)
assert(frame(1.8).every(Boolean))
assert.equal(eggs.count,3)
frame(4)
assert.equal(eggs.count,2)
const old=frame(12)
assert.equal(eggs.count,1)
assert(old.every(coords=>coords[1]>900-nest.y))
assert.deepEqual(frame(.68),first)
assert.deepEqual(frame(12),old)
assert.deepEqual(source,state)
const adult=frame(21*D)
assert(adult.every((coords,i)=>coords[3]>old[i][3]*3))
assert.equal(growth(kids[0],t),.23)
assert.equal(growth(kids[1],t+20*D),1)
let maxStep=0
for(const hz of [20,30,45,60]){
 let prev=frame(0)
 for(let i=1;i<=hz*12;i++){
  const current=frame(i/hz)
  current.forEach((coords,j)=>{
   if(!coords||!prev[j])return
   assert(coords.every(Number.isFinite))
   const distance=Math.hypot(...coords.slice(0,3).map((n,m)=>n-prev[j][m]))
   maxStep=Math.max(maxStep,distance)
   assert(distance<70/hz)
  })
  prev=current
 }
 assert.deepEqual(prev,old)
}
// The same two meshes are reused for seeks and removed when the film ends.
let removed=0
for(const item of scene.children)item.material.addEventListener('dispose',()=>removed++)
brood.dispose()
assert.equal(scene.children.length,0)
assert.equal(removed,3)
const live=nursery(scene,clock,light),stems=scene.children[0]
clock.value=81
live.update({now:t-3,nests:[nest],young:[]},base)
live.animate(150,null)
assert.equal(stems.count,3)
assert.deepEqual(live.hit(nest.x,nest.y,5),{type:'nest',id:1})
// The 15 s ecology update can arrive well beyond the breaking animation.
const justBorn={now:t+12,nests:[],young:kids}
live.update(justBorn,base)
live.animate(375,null)
assert.equal(live.position({type:'nest',id:1}),undefined)
assert.equal(stems.count,3)
assert.equal(scene.children[1].visible,true)
assert.equal(scene.children[2].visible,false)
clock.value+=2
live.update(justBorn,base)
live.animate(405,null)
assert.equal(scene.children[2].visible,true)
clock.value+=3
live.animate(450,null)
assert.equal(stems.count,1)
clock.value+=10
live.animate(600,null)
assert.equal(stems.count,0)
clock.value=0 // browser clock origin reset after long sleep
const young=Array.from({length:12},(_,i)=>({...kids[i%2],id:1000+i,nest:1+Math.floor(i/2)}))
live.update({now:t+3600,nests:[],young},base)
for(const [tier,limit] of [2,6,12].entries()){
 live.setLevel(tier);live.animate(12345,{type:'young',id:1011})
 assert.equal(scene.children.filter(c=>c.visible).length,limit)
 assert.equal(live.count,limit)
 assert.equal(stems.count,0)
 assert(scene.children.at(-1).visible)
 assert(live.position({type:'young',id:1011}).x>0)
}
live.update({now:t+25*D,nests:[],young:[]},base)
assert.equal(scene.children.length,1)
live.dispose()
assert.equal(scene.children.length,0)
console.log('Nursery OK: reversible hatch, synchronized 20–60 fps, live transition, tier limits and cleanup. Max step',maxStep.toFixed(2))

const bigScene=new T.Group(),limited=nursery(bigScene,clock,light)
const later=kids.map(f=>({...f,nest:2,id:f.id+2,born:f.born+7200,x:1010,y:540}))
const siblings=[...kids,...later]
limited.setLevel(0)
limited.update({now:t+7208,young:siblings,nests:[]},base)
limited.animate(1245,null)
function which(){
 const shown=bigScene.children.slice(1).filter(o=>o.visible)
 assert.equal(shown.length,2)
 return shown.map(o=>o.position.x<600?1:2)
}
assert.deepEqual(which(),[2,2])
limited.animate(1245,{type:'young',id:1000})
assert.deepEqual(which(),[1,1])
limited.animate(1245,null)
assert.deepEqual(which(),[2,2])
assert.deepEqual(siblings.map(s=>s.id),[1000,1001,1002,1003])
limited.dispose()

// All 8 fry share a topology with their corresponding adult. Rewinding
// must restore both the clock-based anatomy and the stroke phase exactly.
import {larvalAge} from './src/fry.ts'
import {makeFish} from './src/fish.ts'
import {swimYoung} from './src/nursery.ts'
for(let k=0;k<8;k++){
 const f={...kids[0],k}
 const a=makeFish({k,L:155,seed:f.marking,growing:true},clock,light)
 const u=a.obj.material.uniforms
 const g=a.obj.geometry
 for(const key of ['spawn','spawnNormal','aux','position']){
  assert.equal(g.getAttribute(key).count,g.getAttribute('normal').count)
  assert(g.getAttribute(key).array.every(Number.isFinite))
 }
 const render=age=>{
  clock.value=age+10
  swimYoung(a,f,age+10,state,t+age)
  assert.equal(g,a.obj.geometry)
  assert.equal(u.fingerling.value,larvalAge(f,t+age))
  const out=[...a.obj.position.toArray(),...a.obj.quaternion.toArray(),a.obj.scale.x,u.power.value,u.bend.value,u.phase.value,u.hatch.value]
  assert(out.every(Number.isFinite))
  return out
 }
 const first=render(.065)
 assert(u.hatch.value>0&&u.hatch.value<1)
 render(200);assert.equal(u.hatch.value,1)
 render(3.5*D);assert.equal(u.fingerling.value,.5)
 render(7*D);assert.equal(u.fingerling.value,1)
 render(23*D);assert.equal(u.youth.value,0)
 assert.deepEqual(render(.065),first)
 a.obj.material.dispose()
}
console.log('Fry OK: newest pair, older pair in focus, all profiles, yolk, fins and frame-exact rewind')
