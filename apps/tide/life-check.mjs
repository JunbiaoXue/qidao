// Run with node life-check.mjs. No server, renderer, clock or live weather.
import assert from 'node:assert/strict'
import {initLife,advanceLife} from './src/life.ts'
import {initEco,catchUpEco,updateEco} from './src/ecology.ts'

const H=3600,D=24*H,t0=Date.parse('2026-12-29T15:35:00+08:00')/1000
const ids=[1,3,5,6,8,14,15,16,17,18,19,37,38,39,53,54,55,93,96,97,98,99,100,101,102,103,104,105,106,2,4,7,9,10,12,20,21,29,30,31,40,41,42,72,73,56,57,79]
const kinds=[0,1,2,2,2,4,0,3,5,5,5,6,6,6,7,7,7,8,9,10,11,12,13,14,15,15,16,16,17,0,1,2,2,3,4,5,5,5,5,5,6,6,6,6,6,7,7,7]
const clone=w=>JSON.parse(JSON.stringify(w))
const animals=ids.map((id,i)=>({id,k:kinds[i],seed:(id*.61803398875)%1}))
function setup(edit=()=>{},start=t0){
 const w={version:3,tick:36000,animals:clone(animals)}
 initEco(w,start)
 w.version=4
 edit(w.eco)
 const old=clone(w)
 initLife(w)
 const {life,...other}=w
 assert.deepEqual(old,other)
 w.version=5
 return w
}
function to(w,t){
 w.eco.lastUpdate=t
 advanceLife(w)
 return w.life
}
function reload(w){
 const saved=clone(w)
 initLife(saved)
 assert.deepEqual(w,saved)
 return saved
}
const initial=setup(),l0=initial.life
assert.equal(l0.now,t0)
assert.equal(Object.keys(l0.fish).length,36)
assert.equal(l0.nests.length,1)
const first=l0.nests[0]
assert.deepEqual([first.mother,first.father,first.k,first.x,first.y],[5,6,2,320,590])
assert.equal(first.paired,t0)
assert.equal(first.laid,t0+600)
assert.equal(first.hatch,first.laid+36*H)
assert.equal(l0.events[0].type,'结对求偶')
assert.equal(l0.fish[5].sex,'雌')
assert.equal(l0.fish[6].sex,'雄')
assert(Object.values(l0.fish).every(p=>p.mature<=t0&&p.elder>t0&&p.marking>=0&&p.marking<=1))
const split=reload(initial)
assert.equal(to(split,first.laid-1).events.length,1)
assert.equal(to(split,first.laid).events.at(-1).type,'产卵')
assert.equal(to(split,first.laid).events.length,2)
assert.equal(to(split,first.hatch-1).young.length,0)
const born=to(split,first.hatch)
assert.equal(born.young.length,2)
assert.equal(born.hatched,2)
assert.equal(born.events.at(-1).type,'孵化')
assert.notEqual(born.young[0].marking,born.young[1].marking)
const child=born.young[0]
assert.deepEqual([child.id,child.nest,child.mother,child.father,child.k,child.x,child.y],[1000,1,5,6,2,320,590])
const afterHatch=reload(split)
const fry=clone(split),control=clone(split)
delete control.life
for(const w of [fry,control])updateEco(w,{height:1,rest:0},300)
assert(fry.eco.zoo<control.eco.zoo&&fry.eco.phyto<control.eco.phyto)
assert(fry.eco.waste>control.eco.waste)
assert(fry.eco.oxygen<control.eco.oxygen)
for(const [t,type] of [[child.grown,'长成幼鱼'],[child.mature,'性成熟'],[child.depart,'迁往外礁']]){
 const l=to(split,t)
 assert(l.events.some(e=>e.child===child.id&&e.at===t&&e.type===type))
 assert.equal(l.young.includes(child),t<child.depart)
 reload(split)
}
const once=clone(initial)
to(once,child.depart)
assert.deepEqual(once,split)
to(afterHatch,child.depart)
assert.deepEqual(afterHatch,split)
assert.deepEqual(to(afterHatch,t0),split.life)
assert.deepEqual(afterHatch.animals,initial.animals)

// A bad environment at pairing and at laying are both meaningful.
for(const stress of [
 e=>e.quality=.44,e=>e.oxygen=.34,e=>e.fish[5].hunger=.91,e=>e.fish[6].energy=.33,e=>e.fish[5].health=.49
]){
 const noPair=setup(stress)
 assert.equal(noPair.life.nests.length,0)
 const pause=clone(initial)
 stress(pause.eco)
 const l=to(pause,first.laid)
 assert.equal(l.events.at(-1).type,'暂缓繁殖')
 assert.equal(l.nests.length,0)
 reload(pause)
 pause.eco=clone(initial.eco)
 to(pause,t0+5*D)
 assert(l.hatched>0)
}
const poor=setup(e=>e.quality=.5)
assert.equal(to(poor,t0+45*D).hatched,0)
const senior=clone(initial)
for(const id of [5,6])senior.life.fish[id].elder=t0+300
assert.equal(to(senior,first.laid).fish[6].nextPair,first.laid+15*D)

// Independent ecological replay uses the final available water conditions.
const online=clone(initial),offline=clone(initial)
for(let t=t0+15;t<=t0+30*D;t+=15)to(online,t)
to(offline,t0+30*D)
assert.deepEqual(online,offline)
const fresh=clone(initial)
catchUpEco(fresh,t0+30*D)
advanceLife(fresh)
assert(fresh.life.hatched>0&&fresh.life.departed>0)
reload(fresh)
const long=clone(initial)
to(long,t0+20*365*D)
assert.equal(long.life.now,t0+20*365*D)
assert(long.life.departed>=first.count&&long.life.serial<=63)
reload(long)

const reef=clone(initial),families=new Set(),laid=new Map(),seen=new Set()
let maxNests=0,maxYoung=0,last=0
for(let t=t0+6*H;t<=t0+365*D;t+=6*H){
 const l=to(reef,t)
 maxNests=Math.max(maxNests,l.nests.length)
 maxYoung=Math.max(maxYoung,l.young.length)
 assert(l.young.length+l.nests.reduce((n,s)=>n+s.count,0)<=12)
 assert(l.nests.length<=4&&l.events.length<=48)
 assert.equal(l.hatched,l.departed+l.young.length)
 for(const e of l.events.filter(e=>e.at>last)){
  if(e.type==='产卵'){
   for(const id of [e.mother,e.father]){
    if(laid.has(id))assert(e.at-laid.get(id)>=7*D)
    laid.set(id,e.at)
   }
  }
  if(e.type==='孵化')families.add(e.k)
 }
 last=t
 for(const n of l.nests)assert(n.hatch-n.laid>=D&&n.hatch-n.laid<=3*D)
 for(const y of l.young){
  assert(y.grown-y.born>=5*D&&y.grown-y.born<=10*D)
  assert(y.mature-y.born>=15*D&&y.mature-y.born<=30*D)
  assert(y.depart>y.mature&&y.depart>t)
  seen.add(y.id)
 }
 if((t-t0)%D===0)reload(reef)
}
assert.equal(seen.size,reef.life.hatched)
assert.equal(families.size,8)
assert.equal(maxYoung,12)
assert.deepEqual(reef.animals,animals)
for(const damage of [
 l=>delete l.fish[5],l=>l.fish[5].sex='雄',l=>l.fish[5].marking=NaN,l=>l.fish[6].born=l.now,
 l=>l.serial=1,l=>l.nextCheck=l.now,l=>l.nests[0].hatch=l.now,l=>l.nests[0].laid=l.now-1,
 l=>l.nests[0].mother=1,l=>l.nests[0].father=5,l=>l.nests[0].count=12,l=>l.nests.push(l.nests[0]),
 l=>l.events[0].type='abc',l=>l.events[0].at++,l=>l.events[0].nest=123,l=>l.hatched=99,
 l=>l.events=Array(49).fill(l.events[0]),l=>l.now--,l=>l.nests[0].hatch=String(l.nests[0].hatch)
]){
 const bad=clone(initial)
 damage(bad.life)
 assert.throws(()=>initLife(bad))
}
for(const damage of [
 l=>l.young[0].id=l.young[1].id,l=>l.young[0].grown=l.now,l=>l.young[0].nest=1000,
 l=>l.young[0].depart=l.now,l=>l.young[0].mother=1,l=>l.young[0].father=5,
 l=>l.young[0].marking=1.1,l=>l.young[0].x=-1,l=>l.young[0].mature=l.now,
 l=>l.young[0].depart=String(l.young[0].depart)
]){
 const bad=clone(initial)
 to(bad,first.hatch)
 damage(bad.life)
 assert.throws(()=>initLife(bad))
}
console.log('Life OK', {species:families.size,maxNests,maxYoung,days:365,hatched:reef.life.hatched,
 departed:reef.life.departed,remaining:reef.life.young.length,history:reef.life.events.length,
 realEcology30d:[fresh.life.hatched,fresh.life.departed]})
