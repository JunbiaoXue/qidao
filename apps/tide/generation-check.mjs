// No server or live tank. Advance the life clock in isolation with constant,
// favorable water conditions so the roster and age milestones are predictable.
import assert from 'node:assert/strict'
import {create,restore,evolve,hasAnimal} from './src/world.ts'
import {hatchlings,initLife,patternOf} from './src/life.ts'
import {initEco} from './src/ecology.ts'

const day=86400
const clone=v=>JSON.parse(JSON.stringify(v))
function advance(w,t){
 w.eco.lastUpdate=t
 evolve(w)
 return w.life
}
function oldSnapshot(w){
 const old=clone(w)
 delete old.life.archive
 for(const y of old.life.young)for(const key of ['paired','laid','count','variation'])delete y[key]
 return old
}

const w=create(),residents=clone(w.animals)
const startAt=Date.parse('2026-12-29T15:55:23+08:00')/1000
initEco(w,startAt,true)
w.version=4
initLife(w)
w.version=5
const nest=w.life.nests[0]
advance(w,nest.laid)
const saved=clone(w),preview=hatchlings(w.life,nest)
assert.deepEqual(w,saved)
assert.equal(preview.length,2)
assert.deepEqual(preview,hatchlings(w.life,nest))
assert.deepEqual(restore(oldSnapshot(w)),saved)
const spawned=advance(w,nest.hatch)
assert.deepEqual(spawned.young,preview)
assert.notEqual(spawned.young[0].variation,spawned.young[1].variation)
for(const f of preview){
 const {mother,father,variation}=patternOf(spawned,f)
 assert.equal(mother,spawned.fish[nest.mother].marking)
 assert.equal(father,spawned.fish[nest.father].marking)
 assert.equal(f.marking,.4*(mother+father)+.2*variation)
 assert.deepEqual([f.paired,f.laid,f.born,f.count],[nest.paired,nest.laid,nest.hatch,2])
}
// Recover only recorded dates. A truncated old journal must not create a
// guessed courtship, invented departure or new sibling.
assert.deepEqual(restore(oldSnapshot(w)),w)
const truncated=oldSnapshot(w)
truncated.life.events=[]
const partial=restore(truncated)
for(const y of partial.life.young){
 assert.equal(y.paired,undefined)
 assert.equal(y.laid,undefined)
 assert.equal(y.count,2)
}
assert.deepEqual(restore(clone(partial)),partial)
const [first,last]=preview.sort((a,b)=>a.depart-b.depart)
w.names[first.id]='小满'
w.names[last.id]='白露'
const halfway=advance(w,first.depart)
assert.equal(halfway.archive.find(y=>y.id===first.id).name,'小满')
assert.equal(w.names[first.id],undefined)
assert(!hasAnimal(w,first.id))
assert(hasAnimal(w,last.id))
assert(halfway.young.some(y=>y.id===last.id))
const noRecords=oldSnapshot(w)
noRecords.life.events=[]
assert.equal(restore(noRecords).life.archive.length,0)
assert.deepEqual(restore(clone(w)),w)
w.names[last.id]='秋分'
advance(w,last.depart)
assert.deepEqual(w.life.archive.filter(f=>f.nest===nest.id),[{...first,name:'小满'},{...last,name:'秋分'}])
assert.deepEqual(w.names,{})
assert.deepEqual(restore(clone(w)),w)
const offline=clone(w)
advance(offline,w.life.now+10*365*day)
assert.deepEqual(restore(clone(offline)),offline)

for(const damage of [
 l=>l.archive=null,l=>l.archive.reverse(),l=>l.archive.push(l.archive[0]),
 l=>l.archive[0].name='<a>',l=>l.archive[1].name='鱼'.repeat(13),l=>l.archive[0].name=2,
 l=>l.archive[0].depart=l.now+1,l=>l.archive.find(f=>f.id===first.id).count=1,l=>l.archive[0].variation+=.01,
 l=>l.archive[0].paired=l.archive[0].laid,l=>l.archive.find(f=>f.id===first.id).x++,
 l=>l.young[0].variation=null,l=>l.young[0].laid=l.young[0].born
]){
 const bad=clone(w)
 damage(bad.life)
 assert.throws(()=>restore(bad))
}

const start=w.life.now
let peak=0
for(let i=1;i<=5*365;i++){
 const l=advance(w,start+i*day)
 const together=[...l.archive,...l.young]
 assert.equal(together.length,new Set(together.map(y=>y.id)).size)
 assert(l.archive.length<=24&&new Set(l.archive.map(y=>y.nest)).size<=12)
 assert(l.young.length+l.nests.reduce((n,h)=>n+h.count,0)<=12)
 assert(l.hatched===l.departed+l.young.length)
 for(const y of together)assert.equal(together.filter(f=>f.nest===y.nest).length,y.count)
 peak=Math.max(peak,l.archive.length)
 if(i%30===0)assert.deepEqual(restore(clone(w)),w)
}
assert.equal(new Set(w.life.archive.map(y=>y.nest)).size,12)
assert(!w.life.archive.some(y=>y.nest===nest.id))
assert.deepEqual(residents,w.animals)
console.log('Clutch preview, legacy v5, names and five-year album OK', {departed:w.life.departed,peak})
