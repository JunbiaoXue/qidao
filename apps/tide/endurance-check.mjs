import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {restore,create,evolve,step,frame} from './src/world.ts'
import {updateEco,wasteEco,regulation} from './src/ecology.ts'
import {day,sceneSky} from './src/sky.ts'
const start=process.argv[2]?restore(JSON.parse(readFileSync(process.argv[2]))):create()
const shock=structuredClone(start)
wasteEco(shock,144)
assert(regulation(shock.eco)>.5)
for(let j=0;j<288;j++)updateEco(shock,sceneSky(shock.eco.lastUpdate,null),300)
assert(regulation(shock.eco)===0&&shock.eco.quality>.85)
const W=structuredClone(start)
let w=W,low=1,oxygen=1,balance=1,peak=0,adults=1,restores=0
const days=Number(process.argv[3]??365)
for(let d=0;d<days;d++){
 for(let j=0;j<288;j++){
  const sky=sceneSky(w.eco.lastUpdate+150,null)
  if(d%17===1){sky.cloud=.96;sky.rain=.56;sky.wind=.86}
  updateEco(w,sky,300);evolve(w)
  if(j%12===0)step(w,sky.rest)
  low=Math.min(low,w.eco.quality)
  oxygen=Math.min(oxygen,w.eco.oxygen)
  balance=Math.min(balance,w.eco.web.balance)
 }
 const dump=JSON.stringify(w)
 peak=Math.max(peak,Buffer.byteLength(dump))
 assert(peak<400000&&w.animals.length===48&&w.life.young.length<=12)
 assert(frame(w).every(Number.isFinite))
 adults=Math.max(adults,...Object.values(w.life.fish).map(f=>f.generation))
 const reopened=restore(JSON.parse(dump))
 assert.deepEqual(reopened,w)
 w=reopened;restores++
}
assert(w.life.now===start.life.now+days*day&&w.eco.lastUpdate===start.eco.lastUpdate+days*day)
assert(oxygen>.65&&balance>.74&&low>.78&&w.eco.web.captures>0)
if(days>=365)assert(w.life.succession.returns>0&&adults>=2)
console.log('Joined life and food web, 5min ecological steps, hourly movement samples',JSON.stringify({days,restores,peakBytes:peak,low,oxygen,balance,adults,returns:w.life.succession.returns,hatched:w.life.hatched,immigrants:w.life.succession.immigrants,MB:Math.round(process.memoryUsage().rss/1048576)}))
