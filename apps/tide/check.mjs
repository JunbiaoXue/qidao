import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {create,step,frame,restore,kept} from './src/world.ts'
import {disturb} from './src/reef-life.ts'
import {population,visibleFish,mouth,grain,pellets,eat} from './src/feeding.ts'
import {sceneSky,parseData,solar,clockCN,midnight} from './src/sky.ts'
const clone=x=>JSON.parse(JSON.stringify(x))
const cn=iso=>Date.parse(iso+'+08:00')/1000
const now=cn('2026-12-29T14:45')
const raw={timezone:'Asia/Shanghai',utc_offset_seconds:28800,current:{time:now,temperature_2m:10.2,cloud_cover:98,weather_code:3,precipitation:0,wind_speed_10m:2.48},current_units:{temperature_2m:'°C',wind_speed_10m:'m/s',precipitation:'mm'},daily:{time:[1798473600,1798560000],sunrise:[1798498278,1798584696],sunset:[1798534789,1798621228]}}
const data=parseData(raw,now)
assert.equal(clockCN(now),'14:45')
assert.equal(midnight(now),1798473600)
assert.equal(sceneSky(now,data).stage,'白天')
assert.equal(sceneSky(now,data).weather.name,'阴')
assert.equal(sceneSky(now+950,data,true).status,'cached')
assert.equal(sceneSky(now+7201,data).status,'offline')
assert.equal(sceneSky(now+7201,data).weather,null)
assert.equal(sceneSky(now+86400,data).rise,raw.daily.sunrise[1])
assert.equal(sceneSky(now+86400*2,data).estimated,true)
assert.equal(sceneSky(data.days[0].rise,data).stage,'晨曦')
assert.equal(sceneSky(data.days[0].set,data).stage,'暮色')
assert.equal(sceneSky(midnight(now),data).stage,'夜间')
assert(Math.abs(solar(now).rise-raw.daily.sunrise[0])<300)
assert(Math.abs(solar(now).set-raw.daily.sunset[0])<300)
assert(solar(cn('2026-06-21T12:00')).rise-midnight(cn('2026-06-21T12:00'))<5*3600+600)
assert.throws(()=>parseData({...raw,current:{...raw.current,cloud_cover:null}},now))
assert.throws(()=>parseData(raw,now+7200))
const storm=sceneSky(now,parseData({...raw,current:{...raw.current,weather_code:95,precipitation:1.8}},now))
assert(storm.rain>0&&storm.weather.name==='雷雨')
for(let i=0;i<86400;i+=60){
 const sky=sceneSky(midnight(now)+i,data)
 assert(Math.abs(sky.mix.reduce((v,x)=>v+x,0)-1)<.0001)
 assert(sky.mix.every(x=>x>=0&&x<=1))
}
console.log('Shanghai clock, weather, cache expiry, sunrise and sunset OK')
const w=create()
assert.equal(w.animals.length,48)
assert.equal(new Set(w.animals.map(f=>f.id)).size,48)
assert.equal(frame(w).length,385)
for(let tier=0;tier<3;tier++){
 const visible=w.animals.filter((f,i)=>visibleFish(f,i,tier))
 assert.equal(visible.length,population[tier])
 assert.equal(new Set(visible.map(a=>a.k)).size,18)
 if(tier!==2)assert(visible.every(f=>visible.filter(a=>a.k===f.k).length<=(tier===0?1:3)))
 for(const [x,y] of [[800,400],[52,70],[1450,500],[800,820],[600,244]]){
  const test=clone(w),food=disturb(test,'feed',x,y,tier)
  assert(food.ids.every(id=>visible.some(a=>a.id===id)))
  for(let i=0;i<330;i++){
   const bites=step(test,.67)
   for(const {bite:b} of bites){
    const f=test.animals.find(a=>a.id===b.by)
    const pt=grain(food,b.i,b.at),m=mouth(f)
    assert(Math.hypot(pt.x-m.x,pt.y-m.y)<=7+f.L*.058)
   }
  }
  assert.equal(test.eco.consumed,food.bites.length)
  assert.equal(test.eco.consumed+test.eco.uneaten,pellets)
  assert.equal(food.bites.length,pellets)
  assert.equal(new Set(food.bites.map(b=>b.i)).size,pellets)
  assert.equal(test.events.length,0)
 }
}
const empty=clone(w),untouched=disturb(empty,'feed',800,400)
for(const f of empty.animals)f.x=100
assert.equal(eat(empty).length,0)
assert.equal(untouched.bites.length,0)
const feeding=disturb(w,'feed',800,400)
for(let i=0;i<21;i++)step(w)
assert(feeding.bites.length>0&&feeding.bites.length<pellets)
const copy=restore(clone(w)),control=clone(w)
disturb(w,'tap',800,400)
disturb(copy,'tap',800,400)
for(let i=0;i<44;i++){step(w);step(copy);step(control)}
assert.deepEqual(frame(w),frame(copy))
assert.notDeepEqual(frame(w),frame(control))
assert.deepEqual(w.eco,copy.eco)
assert.deepEqual(w.behavior,copy.behavior)
const full=clone(w)
full.events=[]
for(const f of full.animals)full.eco.fish[f.id].hunger=.04
const sat=disturb(full,'feed',800,410)
assert.equal(sat.ids.length,0)
const before=full.eco.quality
for(let i=0;i<335;i++)step(full)
assert.equal(sat.bites.length,0)
assert.equal(full.eco.uneaten,18)
assert(full.eco.quality<before)
assert.equal(full.events.length,0)
assert.throws(()=>restore({...clone(w),behavior:{}}))
assert.throws(()=>restore({...clone(w),eco:{}}))
assert.throws(()=>restore({...clone(w),history:[1]}))
const date=w.eco.lastUpdate
for(const history of [[[date+1,1,1,1,1]],[[1,-1,1,1,1]],[[9,.8,1,.3,1],[3,1,1,1,1]]])assert.throws(()=>restore({...clone(w),history}))
const broken=clone(w),ev=disturb(broken,'feed',550,453)
ev.bites.push({by:ev.ids[0],at:broken.tick+111,i:0})
assert.throws(()=>restore(broken))
for(let i=0;i<21600;i++){
 step(w,i/21600)
 if(i%120===0){
  assert(frame(w).every(Number.isFinite))
  assert(w.animals.every(a=>a.x>=0&&a.x<=1600&&a.y>=0&&a.y<=900))
 }
}
assert.equal(w.events.length,0)
assert.throws(()=>restore({...clone(w),animals:[]}))
assert.throws(()=>restore({...clone(w),events:[{}]}))
for(const file of process.argv.slice(2)){
 const old=JSON.parse(readFileSync(file,'utf8')),updated=restore(clone(old))
 assert.equal(updated.version,5)
 assert.equal(updated.tick,old.tick)
 if(old.version===4){
  const legacy={...updated.eco}
  for(const key of ['habitat','web'])if(!old.eco[key])delete legacy[key]
  assert.deepEqual(old.eco,legacy);assert.deepEqual(old.history,updated.history)
  for(const [id,v] of Object.entries(old.behavior))for(const k in v)assert.equal(v[k],updated.behavior[id][k])
 }
 assert.equal(Object.keys(updated.life.fish).length,36)
 assert.equal(updated.animals.length,48)
 if(old.version===1)assert.deepEqual(updated.animals.slice(0,18),kept.map(id=>old.animals[id-1]))
 else assert.deepEqual(updated.animals.slice(0,old.animals.length),old.animals)
 assert.deepEqual(restore(clone(updated)),updated)
 console.log('State v'+old.version+' → v5 at',updated.tick)
}
console.log('18/29/48, 15 feed tests, 270 verified contacts, tap and restore OK')

