import assert from 'node:assert/strict'
import {create,restore,step,frame} from './src/world.ts'
import {visibleFish} from './src/feeding.ts'
import {hz} from './src/reef-life.ts'

// Same fixed-seed new lagoon, 300 s in daylight followed by 300 s of night.
// Hold hunger, habitat and nest stages fixed to isolate the steering model.
const w=create(),fish=w.animals.filter(f=>f.k<8)
const tiers=[0,1,2].map(level=>new Set(w.animals.filter((f,i)=>visibleFish(f,i,level))))
const shoal=fish.filter(f=>f.k>=5)
const pairs=fish.flatMap((f,i)=>fish.slice(i+1).map(h=>({
 f,h,tier:tiers.findIndex(t=>t.has(f)&&t.has(h)),school:f.k>=5&&f.p===h.p
})))
function sample(rest){
 const ticks=300*hz,overlap=[0,0,0]
 let nearby=0,alignment=0,total=0,spacing=0,turnChange=0,speed=0
 for(let i=0;i<ticks;i++){
  const before=shoal.map(f=>f.turn)
  step(w,rest)
  for(const [j,f] of shoal.entries()){
   speed+=f.v
   turnChange+=Math.abs(f.turn-before[j])
  }
  for(const {f,h,tier,school} of pairs){
   const x=f.x-h.x,y=f.y-h.y
   // Elliptical proxy for crowded silhouettes in the screen plane.
   // A temporary crossing of different depth planes is legitimate.
   const span=.5*(f.L*(1+.00085*f.z)+h.L*(1+.00085*h.z))
   if(x*x+2.56*y*y<(.67*span)**2){
    for(let j=tier;j<overlap.length;j++)overlap[j]++
   }
   if(school){
    const d=Math.hypot(x,y,.6*(h.z-f.z))
    total++
    spacing+=d
    if(d<180){nearby++;alignment+=Math.cos(f.a-h.a)}
   }
  }
 }
 return {overlap:overlap.map(n=>n/ticks),alignment:alignment/nearby,nearby:nearby/total,
  spacing:spacing/total,turnChange:turnChange/(ticks*shoal.length),speed:speed/(ticks*shoal.length)}
}
const day=sample(.05),night=sample(1)
console.log('School motion',JSON.stringify({day,night},(_,x)=>typeof x==='number'?+x.toFixed(3):x))
// Permit brief turns, solitary excursions and passing in front of other fish.
// The school must keep moving and remain loose rather than locking together.
for(const m of [day,night]){
 assert(m.overlap[0]<.48&&m.overlap[1]<.85&&m.overlap[2]<2.85)
 assert(m.alignment>.78&&m.alignment<.98)
 assert(m.nearby>.78&&m.spacing>80&&m.spacing<140)
 assert(m.turnChange<.060)
 assert(m.speed>23&&m.speed<45)
}
assert(night.speed<day.speed*.95)
assert(night.spacing>day.spacing*1.02)

// The temporary per-tick velocity cache must not affect restored movement.
const replay=restore(JSON.parse(JSON.stringify(w)))
for(let i=0;i<15*hz;i++){
 step(w,.43);step(replay,.43)
 assert.deepEqual(frame(w),frame(replay))
}
assert.deepEqual(w.behavior,replay.behavior)

// A school and its nest can occupy opposite depth planes. Simulate all
// eight species, including potential cleaning-station visitors on duty.
const sites=[[473,663],[1142,649],[320,590],[1003,704],[1240,590],[550,690],[437,639],[1083,680]]
for(const [k,[x,y]] of sites.entries()){
 const test=create(),parents=test.animals.filter(f=>f.k===k).slice(0,2)
 const now=test.life.now
 test.life.nests=[{id:1,k,x,y,mother:parents[0].id,father:parents[1].id,
  paired:now-500,laid:now-300,hatch:now+3600,count:2}]
 const guard=[],patrol=[]
 for(let i=0;i<180*hz;i++){
  step(test,i>120*hz?1:0)
  if(i<60*hz)continue
  for(const f of parents){
   const mode=test.behavior[f.id].mode
   assert(mode==='守护鱼卵'||mode==='巢边巡护')
   const distances=mode==='守护鱼卵'?guard:patrol
   distances.push(Math.hypot(f.x-x,f.y-y))
  }
 }
 const mean=a=>a.reduce((s,v)=>s+v,0)/a.length
 assert.equal(guard.length,120*hz)
 assert(mean(guard)<75&&mean(guard)+36<mean(patrol),'nest duty species '+k)
}
console.log('All 8 species maintain alternating guard duty, including deep-water schools')
