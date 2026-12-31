// Independent of the renderer, weather service and actual aquarium.
import assert from 'node:assert/strict'
import {day,sceneSky} from './src/sky.ts'
import {initEco,updateEco,wasteEco,catchUpEco,ecoSnapshot} from './src/ecology.ts'
import {appetite,rations} from './src/foodweb.ts'
const start=Date.parse('2026-12-29T12:00:00+08:00')/1000
const sunlight={height:1,rest:0}
const animals=Array.from({length:48},(_,i)=>({id:i+1,k:i%18,seed:(i*.61)%1}))
const fresh=()=>{
 const w={version:3,tick:54000,animals:[...animals]}
 initEco(w,start);w.version=5
 return w
}
const save=w=>JSON.parse(JSON.stringify(w))
const copy=fresh(),old=save(copy)
delete old.eco.web
initEco(old)
assert.deepEqual(copy,old)
const snapshot=ecoSnapshot(old)
snapshot.web.hunters=0
assert.equal(old.eco.web.hunters,.4)
for(const fn of [
 w=>{w.web=null}, w=>{w.web=[]}, w=>{delete w.web.hunt},
 w=>{w.web.captures=-1},w=>{w.web.captures=.1},
 w=>{w.web.since=start+1},w=>{w.web.lastCatch=-1},
 w=>{w.web.pending=1},w=>{w.web.hunters=Infinity},
 w=>{w.web.competition=-.001},w=>{w.web.balance=NaN},
 w=>{w.web.captures=1;w.web.lastCatch=start+1}
]){
 const damaged=fresh()
 fn(damaged.eco)
 assert.throws(()=>initEco(damaged),/food web/)
}
function sample(web={},habitat={},sky=sunlight,waste=0){
 const w=fresh(),e=w.eco
 Object.assign(e.web,web)
 Object.assign(e.habitat,habitat)
 wasteEco(w,waste)
 updateEco(w,sky,21600)
 return e
}
// More predators deplete the forage pool. More food sustains more hunters,
// at a cost to the residents sharing the same plankton with the small shoals.
const sparse=sample({hunters:.05}),dense=sample({hunters:.95})
assert(dense.web.captures>sparse.web.captures*4&&dense.web.forage<sparse.web.forage)
const lean=sample({forage:.05}),many=sample({forage:.95})
assert(many.web.hunters>lean.web.hunters&&many.web.competition>lean.web.competition)
assert(many.zoo<lean.zoo&&many.natural<lean.natural)
const bare=sample({},{grass:0,coral:0}),safe=sample({},{grass:1,coral:1})
assert(safe.web.refuge>bare.web.refuge&&safe.web.captures<bare.web.captures)
assert(safe.web.forage>bare.web.forage)
const lit=sample(),cloud=sample({},{},{...sunlight,cloud:1,rain:.9}),night=sample({},{},{height:0,rest:1})
assert(lit.web.captures>cloud.web.captures&&cloud.web.captures>night.web.captures)
assert(lit.web.production>night.web.production&&night.web.production===0)
const slow=sample({recyclers:.05},{},sunlight,100),fast=sample({recyclers:.95},{},sunlight,100)
assert(fast.waste<slow.waste&&fast.nutrients>slow.nutrients)
const starved=fresh().eco
starved.zoo=.00001
const allowed=rations(starved,{...appetite(),zoo:1000},1/288)
assert(starved.zoo>=0&&starved.zoo<1e-10)
assert(Math.abs(allowed.zoo*.00036*1000-.00001)<1e-10)
// No order-advantage for residents sharing scarce resources.
const a=fresh(),b=fresh()
b.animals.reverse()
for(const w of [a,b])updateEco(w,sunlight,3600)
for(const {id} of a.animals)assert(Math.abs(a.eco.fish[id].natural-b.eco.fish[id].natural)<1e-9)
// A restart immediately before a capture preserves fractional progress.
const run=fresh()
while(!run.eco.web.captures&&run.eco.lastUpdate<start+600){
 const old=save(run)
 initEco(old)
 updateEco(old,sunlight,15);updateEco(run,sunlight,15)
 assert.deepEqual(old,run)
}
assert.equal(run.eco.web.captures,1)
assert(run.eco.web.lastCatch>run.eco.lastUpdate-15&&run.eco.web.lastCatch<=run.eco.lastUpdate)
// A single server observation and the five-minute catch-up are consistent.
const real=fresh(),offline=fresh()
for(let i=0;i<day;i+=15)updateEco(real,sceneSky(start+i+7.5,null),15)
catchUpEco(offline,start+day)
for(const k of ['forage','hunters','recyclers','competition','balance','refuge'])
 assert(Math.abs(real.eco.web[k]-offline.eco.web[k])<.02,k)
assert(Math.abs(offline.eco.web.captures-real.eco.web.captures)<4)
const once=save(offline)
catchUpEco(offline,start+day)
assert.deepEqual(once,offline)
// Recover from extreme depletion by tidal immigration, even with high detritus.
const recovery=fresh(),e=recovery.eco
for(const k of ['algae','phyto','zoo','prey','nutrients','quality','oxygen'])e[k]=0
for(const k of ['forage','hunters','recyclers'])e.web[k]=0
wasteEco(recovery,192)
catchUpEco(recovery,start+14*day)
assert(e.web.balance>.8&&e.quality>.85&&e.waste<.15)
assert(e.web.forage>.35&&e.web.hunters>.15&&e.web.recyclers>.2)
assert(e.web.captures>0)
const limit=JSON.stringify(e.web).length+160
// Even a synthetic 30-day blackout cannot strand hungry daytime feeders.
const dark=fresh()
for(let i=0;i<30;i++)updateEco(dark,{height:0,rest:1},day)
for(const p of Object.values(dark.eco.fish))assert(p.hunger<.85&&p.health>.6)
// Check a full year, taking 12 consecutive real 30-day chunks followed by 5 days.
const full=fresh()
for(let n=1;n<=13;n++){
 catchUpEco(full,start+Math.min(30*n,365)*day)
 initEco(save(full))
 assert(JSON.stringify(full.eco.web).length<limit)
 assert(full.eco.web.balance>.8&&full.eco.quality>.85)
 assert.equal(full.animals.length,48)
}
const before=full.eco.web.captures
catchUpEco(full,start+50*365*day)
assert(full.eco.web.captures-before<30*12000)
initEco(save(full))
console.log('Food web OK: predation, shelter, competition, recycling, tides, restart and 365 days',
 {dayCatches:real.eco.web.captures,yearCatches:before,recovery:Math.round(e.web.balance*100)+'%'})
