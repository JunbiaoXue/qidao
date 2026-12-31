// Standalone, local & deterministic. Run with Node 22.18+ via node eco-check.mjs.
import assert from 'node:assert/strict'
import {day,sceneSky} from './src/sky.ts'
import {initEco,updateEco,catchUpEco,feedEco,wasteEco,ecoSnapshot} from './src/ecology.ts'
const t0=Date.parse('2026-12-29T15:00:00+08:00')/1000
const ids=[1,3,5,6,8,14,15,16,17,18,19,37,38,39,53,54,55,93,96,97,98,99,100,101,102,103,104,105,106,2,4,7,9,10,12,20,21,29,30,31,40,41,42,72,73,56,57,79]
const species=[0,1,2,2,2,4,0,3,5,5,5,6,6,6,7,7,7,8,9,10,11,12,13,14,15,15,16,16,17,0,1,2,2,3,4,5,5,5,5,5,6,6,6,6,6,7,7,7]
const animals=ids.map((id,i)=>({id,k:species[i],seed:(id*.61803398875)%1}))
const clone=o=>JSON.parse(JSON.stringify(o))
function setup(){
 const w={version:3,animals,tick:54000}
 initEco(w,t0)
 w.version=4
 return w
}
const sample=setup()
assert.equal(sample.eco.day,1/24)
const restored=clone(sample)
initEco(restored,t0+999)
assert.deepEqual(sample,restored)
const client=ecoSnapshot(sample)
client.fish[1].health=0
assert(sample.eco.fish[1].health>.9)
assert.equal(Object.keys(client.fish).length,48)
for(const damage of [
 w=>delete w.eco,
 w=>delete w.eco.fish[1],
 w=>w.eco.fish[1].hunger=-1,
 w=>w.eco.fish[1].health=NaN,
 w=>w.eco.fish[3].ageDays=-1,
 w=>w.eco.fish[3].diet='',
 w=>w.eco.consumed=1,
 w=>w.eco.natural=1,
 w=>w.eco.lastUpdate=Infinity,
 w=>w.eco.quality=null,
 w=>w.eco.waste=1.1
]){
 const bad=clone(sample)
 damage(bad)
 assert.throws(()=>initEco(bad,t0))
}
assert.throws(()=>wasteEco(sample,-1))
assert.throws(()=>feedEco(sample,0))
assert.throws(()=>updateEco(sample,{},-1))
assert.throws(()=>catchUpEco(sample,Infinity))
const fed=setup(),start=fed.eco.fish[1].hunger
feedEco(fed,1)
assert(fed.eco.fish[1].hunger<start)
assert(fed.eco.fish[1].energy>sample.eco.fish[1].energy)
assert.equal(fed.eco.fish[1].fed,1)
assert.equal(fed.eco.consumed,1)
assert.equal(fed.eco.fish[3].fed,0)
assert(fed.eco.waste>sample.eco.waste)
for(let i=0;i<20;i++)feedEco(fed,1)
assert.equal(fed.eco.fish[1].hunger,0)
updateEco(fed,sceneSky(t0,null),1800)
assert(fed.eco.fish[1].hunger>0&&fed.eco.fish[1].hunger<.055)
assert.equal(fed.eco.fish[1].natural,0)
const sun=setup(),dark=setup(),wet=setup()
updateEco(sun,{height:1,rest:0},7200)
updateEco(dark,{height:0,rest:1},7200)
updateEco(wet,{height:1,rest:0,cloud:1,rain:.8},7200)
assert(sun.eco.algae>wet.eco.algae&&wet.eco.algae>dark.eco.algae)
assert(sun.eco.phyto>dark.eco.phyto&&sun.eco.oxygen>dark.eco.oxygen)
assert(sun.eco.nutrients<dark.eco.nutrients)
const sparse=setup()
for(const k of ['algae','phyto','zoo','prey','waste'])sparse.eco[k]=.001
updateEco(sparse,{height:1,rest:0},7200)
assert(sparse.eco.natural<sun.eco.natural)
assert(sparse.eco.fish[14].hunger>sun.eco.fish[14].hunger)
const online=setup()
let minOxygen=1,maxHunger=0,minHealth=1
for(let t=t0;t<t0+30*day;t+=15){
 updateEco(online,sceneSky(t+7.5,null),15)
 if((t-t0)%900===0){
  const e=online.eco
  minOxygen=Math.min(minOxygen,e.oxygen)
  for(const p of Object.values(e.fish)){
   maxHunger=Math.max(maxHunger,p.hunger)
   minHealth=Math.min(minHealth,p.health)
  }
 }
}
initEco(clone(online))
const oe=online.eco
assert.equal(oe.lastUpdate,t0+30*day)
assert.equal(oe.consumed,0)
assert.equal(oe.uneaten,0)
assert(oe.natural>0&&minOxygen>.62&&oe.quality>.8)
assert(maxHunger<.95&&minHealth>.55)
for(const p of Object.values(oe.fish)){
 assert(p.natural>0&&p.energy>.55&&p.health>.65)
 assert(Math.abs(p.ageDays-30-1/24)<1e-6)
}
assert.equal(online.animals.length,48)
const offline=setup()
console.time('30 day offline replay')
catchUpEco(offline,t0+30*day)
console.timeEnd('30 day offline replay')
initEco(clone(offline))
for(const k of ['quality','algae','phyto','zoo','prey','nutrients','oxygen','waste']){
 assert(Math.abs(oe[k]-offline.eco[k])<.02,k+' exceeds replay tolerance')
}
assert(Math.abs(oe.natural-offline.eco.natural)/oe.natural<.03)
const checkpoint=clone(offline)
catchUpEco(offline,t0+30*day)
catchUpEco(offline,t0+27*day)
assert.deepEqual(offline,checkpoint)
const longer=setup()
catchUpEco(longer,t0+365*day)
assert.equal(longer.eco.lastUpdate,t0+365*day)
assert(Math.abs(longer.eco.day-365-1/24)<1e-6)
assert(longer.eco.natural<oe.natural*1.5)
const normal=clone(online),waste=clone(online),day30=t0+30*day
for(const id of ids.slice(0,18))feedEco(normal,id)
wasteEco(waste,144)
const low=waste.eco.quality
assert(low<normal.eco.quality-.35)
assert.equal(waste.eco.uneaten,144)
for(const w of [normal,waste])catchUpEco(w,day30+day/4)
assert(waste.eco.oxygen<normal.eco.oxygen&&waste.eco.nutrients>normal.eco.nutrients)
const mid=waste.eco.quality
catchUpEco(waste,day30+day)
assert(mid>low&&waste.eco.quality>mid&&waste.eco.quality>.85)
assert(waste.eco.waste<.2)
initEco(clone(waste))
const pct=n=>Math.round(n*1000)/10+'%'
console.log('30 days, 15s steps, no pellets:',oe.consumed,'residents:',online.animals.length,
 'lowest oxygen:',pct(minOxygen),'highest hunger:',pct(maxHunger),'lowest health:',pct(minHealth),'end quality:',pct(oe.quality))
console.log('144 wasted pellets, quality at 0/6/24h:',pct(low),pct(mid),pct(waste.eco.quality))
console.log('Passed state checks, feeding, weather, trophic flow, offline recovery, overfeeding and bounded long absences')

