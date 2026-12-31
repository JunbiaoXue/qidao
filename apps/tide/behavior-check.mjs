import assert from 'node:assert/strict'
import {create,restore,step,frame,evolve} from './src/world.ts'
import {initBehavior,behaviorSnapshot,decide,rememberBite,rememberMeal} from './src/behavior.ts'
import {disturb,hz} from './src/reef-life.ts'
import {visibleFish} from './src/feeding.ts'
import {updateEco} from './src/ecology.ts'

const clone=w=>JSON.parse(JSON.stringify(w))
const get=(w,id)=>w.animals.find(f=>f.id===id)
const w=create()
const aged=clone(w)
aged.version=3;delete aged.behavior
const before=frame(aged)
initBehavior(aged)
assert.equal(Object.keys(behaviorSnapshot(aged)).length,48)
assert.deepEqual(before,frame(aged))
for(const [key,value] of [['mode',''],['mode','injected'],['ink',-1],['sand',null],['buried',1.1],['target',9999],['target',1],['route',-1],['alarm',w.tick+1],['cooldown',Infinity],['injected',0],['foodMemory',1.1],['foodY',901],['fearX',1601],['memoryAt',-1],['fearMemory',null]]){
 const bad=clone(w)
 bad.behavior[1][key]=value
 assert.throws(()=>restore(bad),/invalid behavior/)
}
for(const bad of [null,{},[],{...w.behavior,998:w.behavior[1]}]){
 assert.throws(()=>restore({...w,behavior:bad}),/invalid behavior/)
}
const modes=new Set(),nightModes=new Set(),dayModes=new Set()
let peakSand=0,burial=0,awake=0,visits=0
const total=hz*740
const day={height:.8,rest:.09,mix:[1,0,0,0]},night={height:0,rest:1,mix:[0,0,1,0]}
for(let i=0;i<total;i++){
 const dark=i>=total/2
 const sky=dark?night:day
 if(i%(15*hz)===0){updateEco(w,sky,15);evolve(w)}
 const prev=w.animals.map(f=>[f.x,f.y,f.z])
 step(w,sky.rest)
 const st=w.behavior
 peakSand=Math.max(peakSand,st[97].sand)
 if(st[97].mode==='埋沙休息')burial++
 if(st[100].mode==='清洁鱼体'){
  visits++
  const index=w.animals.findIndex(f=>f.id===st[100].target)
  assert(index!==-1)
  assert(visibleFish(w.animals[index],index,0))
  const a=get(w,100),b=w.animals[index]
  assert(Math.hypot(a.x-b.x,a.y-b.y)<b.L*.58)
 }
 if(dark&&w.animals.filter(f=>f.k<8&&f.v>=12).length>=6)awake++
 for(const [j,f] of w.animals.entries()){
  const s=st[f.id]
  modes.add(s.mode)
  ;(dark?nightModes:dayModes).add(s.mode)
  const [x,y,z]=prev[j]
  const jump=Math.hypot(f.x-x,f.y-y,f.z-z)
  assert(jump<9.6,'motion discontinuity id='+f.id+' distance='+jump)
  assert(f.x>=0&&f.x<=1600&&f.y>0&&f.y<=900)
 }
 if(i%(hz*18)===0){
  const saved=restore(clone(w))
  assert.deepEqual(behaviorSnapshot(saved),behaviorSnapshot(w))
 }
}
for(const label of ['驱赶闯入者','退让','啃食藻类','依偎海葵','追逐同伴','清洁鱼体','接受清洁','上浮换气','潜入沙地','埋沙休息','拂沙起游','探出礁洞','更换贝壳','卷尾栖息','庇护小丑鱼'])assert(modes.has(label),label)
for(const label of ['夜间慢游','礁间休息','沙底休息','发出微光'])assert(nightModes.has(label),label)
assert(!dayModes.has('夜间慢游'))
assert(peakSand>.95&&burial>0&&burial/total<.4)
assert(awake>.4*total,'night water too empty')
assert(visits>hz*4)
const octopus=get(w,99)
disturb(w,'tap',octopus.x,octopus.y)
for(let i=0;i<hz;i++)step(w,.5)
assert(w.behavior[99].ink>.75)
assert.equal(w.behavior[99].mode,'喷墨撤退')
const saved=restore(clone(w))
for(let i=0;i<9*hz;i++){step(w,.5);step(saved,.5)}
assert.deepEqual(w.behavior,saved.behavior)
assert.deepEqual(frame(w),frame(saved))
assert.equal(w.behavior[99].ink,0)
const fed=create()
for(const f of fed.animals)fed.eco.fish[f.id].hunger=0
const hungry=get(fed,5)
fed.eco.fish[hungry.id].hunger=.82
const ev=disturb(fed,'feed',hungry.x,hungry.y,2)
assert.deepEqual(ev.ids,[hungry.id])
assert.equal(decide(hungry,fed,fed.tick/hz,1,9,8,7)[3],1)
assert.equal(fed.behavior[hungry.id].mode,'追食')
disturb(fed,'tap',hungry.x,hungry.y)
step(fed,1)
assert.equal(fed.behavior[hungry.id].mode,'受惊躲避')
console.log('Behavior OK:',modes.size,'modes,',Math.round(100*burial/total)+'% ray buried,',Math.round(visits/hz),'s cleaning,',Math.round(200*awake/total)+'% active nights, feeding/tap, ink and restore')

// V4 lacks every memory field. Migrate only complete legacy records, then
// check that all activity, reservations and timing survive unchanged.
const legacy=clone(w)
legacy.version=4
const fields=['foodMemory','foodX','foodY','fearMemory','fearX','fearY','memoryAt']
for(const s of Object.values(legacy.behavior))for(const field of fields)delete s[field]
const migrated=restore(clone(legacy))
for(const [id,s] of Object.entries(legacy.behavior)){
 for(const key of Object.keys(s))assert.equal(migrated.behavior[id][key],s[key])
 for(const key of fields)assert.equal(migrated.behavior[id][key],0)
}
const partial=clone(legacy)
partial.behavior[5].foodMemory=.8
assert.throws(()=>restore(partial),/invalid behavior/)
assert.throws(()=>restore({...clone(w),behavior:legacy.behavior}),/invalid behavior/)

// A release or a bogus contact must not teach the whole school a new place.
const meal=create(),release=disturb(meal,'feed',800,400)
rememberBite(meal,release.serial,{i:1,by:release.ids[0],at:meal.tick})
assert(Object.values(meal.behavior).every(s=>s.foodMemory===0))
for(let i=0;i<330;i++)step(meal)
const diners=new Set(release.bites.map(b=>b.by))
assert(diners.size>1)
for(const f of meal.animals){
 const s=behaviorSnapshot(meal)[f.id]
 assert.equal(s.foodMemory>0,diners.has(f.id))
 if(diners.has(f.id)){
  assert.equal(s.foodX,release.x);assert.equal(s.foodY,release.y)
  if(release.bites.filter(b=>b.by===f.id).length>1)assert(s.foodMemory>.4)
 }
}
const remembered=restore(clone(meal))
assert.deepEqual(remembered.behavior,meal.behavior)
let visitsAfterMeal=0
for(let i=0;i<110*hz;i++){
 step(meal)
 if(meal.animals.some(f=>diners.has(f.id)&&meal.behavior[f.id].mode==='重访投喂点'&&
  Math.hypot(f.x-release.x,f.y-release.y)<88))visitsAfterMeal++
}
assert(visitsAfterMeal>5*hz)
const guest=[...diners][0],memory=remembered.behavior[guest]
const originalMemory=memory.foodMemory
remembered.eco.lastUpdate=memory.memoryAt+3*3600
do step(remembered);while(remembered.tick%hz)
assert(Math.abs(memory.foodMemory-originalMemory/2)<.00001)
rememberMeal(remembered,guest,400,200)
assert.equal(memory.foodX,400)
assert.equal(memory.foodY,200)

// Isolate one startle. The current tap overrides a meal, and an actual meal
// later overrides the avoidance of a previously startling area.
const shy=create(),fish=get(shy,17),state=shy.behavior[fish.id]
const tap=disturb(shy,'tap',fish.x-21,fish.y)
assert(state.fearMemory>.2)
for(const f of shy.animals)if(Math.hypot(f.x-tap.x,f.y-tap.y)>300)assert.equal(shy.behavior[f.id].fearMemory,0)
const alarm=state.fearMemory
for(let i=0;i<hz*10;i++)step(shy)
assert(state.fearMemory<alarm&&state.fearMemory>alarm*.9)
fish.x=tap.x+28;fish.y=tap.y
assert(decide(fish,shy,shy.tick/hz,0,-20,0,0)[0]>0)
assert.equal(state.mode,'绕开惊吓区')
disturb(shy,'feed',fish.x,fish.y,2);step(shy)
assert.equal(state.mode,'追食')
shy.eco.lastUpdate+=3600
do step(shy);while(shy.tick%hz)
assert.equal(state.fearMemory,0)

// Track both partners through courtship, alternating guard duty, and hatch.
// Life time chooses the stage. Motion remains smooth between those updates.
const family=create(),now=family.life.now
const nest={id:1,k:2,x:320,y:590,mother:5,father:6,paired:now,laid:now+60,hatch:now+180,count:4}
family.life.nests=[nest]
const stats={5:{inner:[],outer:[],left:false,right:false},6:{inner:[],outer:[],left:false,right:false}}
for(let i=0;i<180*hz;i++){
 family.life.now=now+Math.floor(i/hz)
 step(family,i>130*hz?.95:0)
 const pairModes=[]
 for(const id of [5,6]){
  const s=family.behavior[id],f=get(family,id),d=Math.hypot(f.x-nest.x,f.y-nest.y),r=stats[id]
  assert.equal(s.target,id===5?6:5)
  if(family.life.now<nest.laid){
   assert.equal(s.mode,'结伴求偶')
   r.left||=f.x<nest.x-47;r.right||=f.x>nest.x+47
  }else{
   pairModes.push(s.mode)
   r[s.mode==='守护鱼卵'?'inner':'outer'].push(d)
  }
 }
 if(pairModes.length)assert.deepEqual(pairModes.sort(),['守护鱼卵','巢边巡护'].sort())
}
const mean=values=>values.reduce((a,b)=>a+b,0)/values.length
for(const r of Object.values(stats)){
 assert(r.left&&r.right)
 assert(r.inner.length>40*hz&&r.outer.length>40*hz)
 assert(mean(r.inner)<68&&mean(r.outer)>100)
}
family.life.now=nest.hatch;step(family)
for(const id of [5,6])assert(!['结伴求偶','守护鱼卵','巢边巡护'].includes(family.behavior[id].mode))
delete family.life
step(family)
assert.equal(family.animals.length,48)
console.log('V4 migration, meal and alarm memories, offline decay, courtship and alternating nest duty OK')
