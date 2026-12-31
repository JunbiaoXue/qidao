// Advance isolated copies only. No wall-clock overrides or writes to a live reef.
import assert from 'node:assert/strict'
import {create,evolve,restore,step,frame} from './src/world.ts'
import {hatchlings,patternOf} from './src/life.ts'
import {related} from './src/succession.ts'
import {feedEco} from './src/ecology.ts'
import {filmOf} from './src/story.ts'

const day=86400,copy=w=>JSON.parse(JSON.stringify(w))
function advance(w,time){
 w.eco.lastUpdate=time
 evolve(w)
}
function roundTrip(w){
 const saved=copy(w),restored=restore(copy(saved))
 assert.deepEqual(restored,saved)
 return restored
}
const original=create(),l=original.life,n=l.nests[0],slot=n.mother
const start=l.now
const p=l.fish[slot]
assert.equal(p.origin,'原住')
assert.equal(p.uid,slot)
assert.equal(p.generation,1)

// Rebuild an actual pre-0.7 structure with no extra identity fields, including
// one active clutch. No old facts or incubation dates should be lost.
function legacy(w){
 const old=copy(w),life=old.life
 delete life.succession
 delete life.heredity
 for(const f of Object.values(life.fish)){
  for(const k of ['genes','uid','generation','origin','parents','ancestors','nest','end','fedBase','naturalBase'])delete f[k]
 }
 for(const family of [...life.nests,...life.young,...life.archive]){
  delete family.kin;delete family.generation;delete family.genes
 }
 for(const e of life.events){delete e.motherUid;delete e.fatherUid}
 return old
}
const old=legacy(original)
const upgraded=restore(copy(old))
assert.deepEqual(legacy(upgraded),old)
assert.equal(upgraded.life.nests[0].kin.mother.uid,slot)
roundTrip(upgraded)
const older=copy(original)
advance(older,start+28*day)
const prior=legacy(older),next=restore(copy(prior))
assert.deepEqual(legacy(next),prior)
assert(next.life.succession.outer.length>0)
roundTrip(next)

// Arrange an elderly parent at the nest. Its offspring keep the same
// appearance, identity, and film after a different fish enters the slot.
p.elder=start+1;p.end=n.laid+30
original.names[slot]='青禾'
const kids=hatchlings(l,n)
advance(original,n.laid+40)
assert.equal(l.fish[slot].uid,slot)
assert.equal(l.succession.deaths,0)
assert(l.fish[slot].end>n.hatch)
advance(original,n.hatch)
assert.deepEqual(l.young.filter(y=>y.nest===n.id),kids)
const oldMark=p.marking
const peer=7
for(const [id,friend] of [[peer,slot],[slot,peer]]){
 Object.assign(original.social.fish[id],{friend,bond:.75,trust:.7,rival:0,rivalSeconds:0})
}
Object.assign(original.behavior[slot],{foodMemory:.42,fearMemory:.1})
original.behavior[peer].target=slot
original.social.call={ids:[slot],met:[],x:400,y:500,at:l.now,hover:false,start:original.tick}
feedEco(original,slot)
const meal=original.eco.consumed
advance(original,p.end)
const heir=l.fish[slot],s=l.succession
assert.equal(s.deaths,1)
assert.equal(s.log[0].name,'青禾')
assert.equal(s.log[0].uid,slot)
assert.equal(s.log[0].successor,heir.uid)
assert.equal(heir.origin,'迁入')
assert(heir.uid<0&&heir.uid!==slot)
assert.equal(original.names[slot],undefined)
assert.equal(original.eco.consumed,meal)
assert.equal(heir.fedBase,original.eco.fish[slot].fed)
assert.equal(heir.naturalBase,original.eco.fish[slot].natural)
assert.equal(original.eco.fish[slot].ageDays,0)
assert.equal(original.social.fish[peer].friend,0)
assert.equal(original.social.fish[slot].trust,0)
assert.equal(original.social.call,null)
assert.equal(original.behavior[peer].target,0)
assert.equal(original.behavior[slot].foodMemory,0)
assert.equal(original.behavior[slot].fearMemory,0)
assert.equal(patternOf(l,kids[0]).mother,oldMark)
assert.deepEqual(filmOf(l,n.id).young,kids)
roundTrip(original)
for(let i=0;i<60;i++)step(original)
assert(frame(original).every(Number.isFinite))
roundTrip(original)

// Return the first eligible child to the opposite anemone. A child must
// retain its birthday, nickname, lineage and markings and only return once.
const w=create(),family=w.life.nests[0]
advance(w,family.hatch)
const a=w.life.young.find(y=>y.nest===family.id)
w.names[a.id]='若潮'
advance(w,a.depart)
const pos=a.sex==='雌'?8:9,occupant=w.life.fish[pos]
assert.equal(occupant.sex,a.sex)
occupant.elder=w.life.now+10
occupant.end=w.life.now+20
w.life.nests=w.life.nests.filter(g=>g.mother!==pos&&g.father!==pos)
advance(w,occupant.end)
const adult=w.life.fish[pos]
assert.equal(adult.uid,a.id)
assert.equal(w.names[pos],'若潮')
assert.equal(w.life.archive.find(f=>f.id===a.id).returned,w.life.now)
assert(!w.life.succession.outer.some(f=>f.uid===a.id))
assert.equal(adult.generation,2)
assert.equal(adult.marking,a.marking)
assert.equal(adult.born,a.born)
assert.equal(adult.origin,'回游')
assert(related(adult,w.life.fish[family.mother]))
assert(related(adult,w.life.fish[family.father]))
assert(related(adult,{uid:99991,ancestors:[...adult.parents]}))
assert(!related(adult,w.life.fish[pos===8?9:8]))
roundTrip(w)

for(const change of [
 l=>{delete l.succession},l=>{l.succession.log[0].sex='非法'},l=>{l.succession.deaths++},
 l=>{l.fish[pos].uid=l.fish[5].uid},l=>{l.fish[pos].parents=[]},l=>{l.fish[5].end=l.now},
 l=>{l.fish[5].fedBase=1000000},l=>{l.succession.outer.push(l.succession.outer[0])},
 l=>{l.archive.find(f=>f.id===a.id).returned=l.now+10},l=>{l.archive[0].kin.mother.name='<script>'},
 l=>{l.archive[0].kin.mother.marking=NaN},l=>{l.events[0].fatherUid=0}
]){
 const damaged=copy(w)
 change(damaged.life)
 assert.throws(()=>restore(damaged))
}

// Test sustained reproduction and bounded history. Generation numbers
// indicate the longer branch of a pedigree, not a synchronized cohort.
let reef=create(),peak=0,highest=1
const retired=new Set()
for(let i=1;i<=5*365;i++){
 advance(reef,reef.life.now+day)
 const life=reef.life,s=life.succession
 assert(s.log.length<=32&&s.outer.length<=32&&life.archive.length<=24)
 assert.equal(s.deaths,s.immigrants+s.returns)
 for(const item of s.log)retired.add(item.uid)
 assert.equal(retired.size,s.deaths)
 for(const nest of life.nests)assert(!related(nest.kin.mother,nest.kin.father))
 const profiles=Object.values(life.fish)
 highest=Math.max(highest,...profiles.map(p=>p.generation))
 assert.equal(new Set(profiles.map(p=>p.uid)).size,36)
 assert(profiles.every(f=>!retired.has(f.uid)))
 assert.equal(reef.animals.length,48)
 peak=Math.max(peak,s.outer.length)
 if(i%30===0)reef=roundTrip(reef)
}
roundTrip(reef)
const {deaths,returns,immigrants}=reef.life.succession
assert(deaths>100&&returns>0&&immigrants>0&&highest>=3)
console.log('Succession OK: old saves, nest protection, kinship, memories, return and 5 years',{deaths,returns,immigrants,highest,peak})
