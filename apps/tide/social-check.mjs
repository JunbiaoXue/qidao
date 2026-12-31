import assert from 'node:assert/strict'
import {create,restore,step,frame} from './src/world.ts'
import {disturb,hz} from './src/reef-life.ts'
import {visibleFish} from './src/feeding.ts'
import {behaviorSnapshot} from './src/behavior.ts'
import {beckon} from './src/social.ts'

const copy=x=>JSON.parse(JSON.stringify(x))
const get=(w,id)=>w.animals.find(f=>f.id===id)
const advance=(w,n,rest=0)=>{for(let i=0;i<n;i++)step(w,rest)}
const familiar=w=>Object.values(w.social.fish).filter(a=>a.trust>0)
const school=create()
assert.equal(Object.keys(school.social.fish).length,36)
assert.equal(frame(school).length,385)
assert.equal(behaviorSnapshot(school)[5].home,'左侧海葵')
assert.equal(behaviorSnapshot(school)[12].home,'右侧藻礁')
assert(!('trust' in behaviorSnapshot(school)[100]))
// Scattering food earns nothing by itself. Only the fish making contact
// acquire trust, including when a pre-social v5 snapshot is upgraded.
const meal=disturb(school,'feed',800,400)
assert.equal(familiar(school).length,0)
advance(school,330)
const diners=new Set(meal.bites.map(b=>b.by))
assert(diners.size>1)
assert.equal(familiar(school).length,diners.size)
for(const [id,a] of Object.entries(school.social.fish))assert.equal(a.trust>0,diners.has(+id))
const old=copy(school)
delete old.social
old.names[17]='小雨'
const upgraded=restore(copy(old))
assert.equal(upgraded.version,5)
assert.deepEqual(upgraded.names,old.names)
assert.deepEqual(upgraded.behavior,old.behavior)
assert.deepEqual(upgraded.eco,old.eco)
assert.equal(familiar(upgraded).length,diners.size)
assert.deepEqual(restore(copy(upgraded)),upgraded)
const diner=[...diners][0],prior=upgraded.social.fish[diner].trust
upgraded.eco.lastUpdate=upgraded.social.at+7*86400
do step(upgraded);while(upgraded.tick%hz)
assert(Math.abs(upgraded.social.fish[diner].trust-prior*.5)<1e-9)

// Every rendering tier attracts visible residents only. The same gestures
// survive a round trip during a wave and release all visitors afterwards.
for(const tier of [0,1,2]){
 const w=create(),x=800,y=400
 const count=beckon(w,x,y,tier)
 assert(count>0&&count<=3)
 assert.equal(w.events.length,0)
 const {ids}=w.social.call
 assert.equal(count,ids.length)
 assert.equal(beckon(w,x,y,tier,true),0)
 for(const id of ids){
  const i=w.animals.findIndex(f=>f.id===id)
  assert(visibleFish(w.animals[i],i,tier))
 }
 assert.equal(familiar(w).length,0)
 step(w)
 for(const id of ids)assert.equal(w.behavior[id].mode,'回应招手')
 advance(w,hz*3-1)
 const saved=restore(copy(w))
 for(let i=0;i<6*hz;i++){
  step(w);step(saved)
  assert.deepEqual(frame(w),frame(saved))
 }
 assert.deepEqual(w.social,saved.social)
 assert.equal(w.social.call,null)
 assert(familiar(w).length>0)
 for(const [id,a] of Object.entries(w.social.fish)){
  if(a.trust>0)assert(ids.includes(+id)&&a.trust<=.025)
  assert.notEqual(w.behavior[id].mode,'回应招手')
 }
}
const quiet=create(),near=get(quiet,53)
assert.equal(beckon(quiet,near.x,near.y,0,true),1)
step(quiet)
assert.equal(quiet.behavior[53].mode,'好奇靠近')
advance(quiet,hz*4)
assert.equal(quiet.social.call,null)
assert.equal(familiar(quiet).length,0)
const alarm=create(),f=get(alarm,53)
assert(beckon(alarm,f.x,f.y,0)>0)
disturb(alarm,'tap',f.x,f.y)
step(alarm)
assert.equal(alarm.behavior[53].mode,'受惊躲避')
advance(alarm,9*hz)
assert.equal(alarm.social.fish[53].trust,0)
const brood=create(),parent=get(brood,5)
beckon(brood,parent.x,parent.y,2)
assert(!brood.social.call?.ids.some(id=>id===5||id===6))
const away=create()
beckon(away,800,400,2)
away.eco.lastUpdate+=50
step(away)
assert.equal(away.social.call,null)

// A known keeper is noticed farther away. Isolate a single awake fish.
const lone=create(),visitor=get(lone,17),p=lone.eco.fish[17]
for(const other of lone.animals)if(other!==visitor)lone.behavior[other.id].mode='礁间休息'
const distance=300+184*(.6*p.curiosity+.4*p.bold)
assert.equal(beckon(lone,visitor.x+distance,visitor.y,0),0)
lone.social.fish[17].trust=.8
assert.equal(beckon(lone,visitor.x+distance,visitor.y,0),1)

// Reciprocal bonds build up with time together. Brief encounters do not
// overwrite them. Territory disputes are temporary and use an actual rival.
const w=create(),modes=new Set(),partners=new Map()
for(let i=0;i<300*hz;i++){
 step(w)
 if(i%hz)continue
 for(const fish of w.animals){
  const s=w.behavior[fish.id],a=w.social.fish[fish.id]
  modes.add(s.mode)
  if(!a)continue
  if(a.friend){
   const peer=w.social.fish[a.friend]
   assert.notEqual(a.friend,a.rival)
   assert.equal(peer.friend,fish.id)
   assert.equal(peer.bond,a.bond)
   if(i===90*hz&&a.bond>.5)partners.set(fish.id,a.friend)
  }
  if(s.mode==='争夺领地')assert(a.rival&&a.rivalSeconds>0)
 }
}
for(const label of ['结伴并游','巡守领地','争夺领地','驱赶闯入者','退让'])assert(modes.has(label),label)
const stable=[...partners].filter(([id,friend])=>w.social.fish[id].friend===friend)
assert(stable.length>=8)
assert.deepEqual(restore(copy(w)),w)
for(const [x,y,tier] of [[-2,0,0],[NaN,2,0],[2,901,0],[100,120,3]])assert.equal(beckon(w,x,y,tier),0)
assert(beckon(w,get(w,17).x,get(w,17).y,2)>0)
for(const corrupt of [
 s=>{s.fish[1].trust=1.1},s=>{s.fish[1].friend=1},s=>{s.fish[1].bond=-1},
 s=>{const a=Object.values(s.fish).find(a=>a.friend);a.rival=a.friend;a.rivalSeconds=20},
 s=>{s.fish[1].rival=999},s=>{s.fish[1].rivalSeconds=Infinity},s=>{delete s.fish[5]},
 s=>{s.call.ids=[100]},s=>{s.call.start=-1},s=>{s.call.met=[999]},s=>{s.call.x=1700}
]){
 const bad=copy(w)
 corrupt(bad.social)
 assert.throws(()=>restore(bad),/invalid social/)
}
console.log('Social OK: v5 migration, real bites, three tiers, waves, hover, priority, replay, rivals,',stable.length/2,'stable pairs')
