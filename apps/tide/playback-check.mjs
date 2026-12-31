import assert from 'node:assert/strict'
import {Playback,nextPaint,chooseRate,rateChoices} from './src/playback.ts'
import {create,frame,step} from './src/world.ts'
import {disturb} from './src/reef-life.ts'
assert.equal(chooseRate(1,0),60);assert.equal(chooseRate(2,90),60);assert.equal(chooseRate(0,0),20)
for(const fps of rateChoices){
 for(let i=0;i<3;i++)assert.equal(chooseRate(i,fps),fps)
 for(const hz of [59.94,60,90,120,144]){
  let due=0,count=0,run=60
  for(let j=0;j<run*hz;j++){
   const out=nextPaint(1000*j/hz,due,fps)
   if(out){count++;due=out}
  }
  assert(Math.abs(count-run*Math.min(fps,hz))<3,JSON.stringify({hz,fps,count}))
 }
}
const w=create(),play=new Playback()
let last=-1,previous=[],n=0,maxPhase=0
for(let i=0;i<120*15;i++){
 if(i===98||i===960)disturb(w,'feed',810,339,2)
 if(i===320||i===1111)disturb(w,'tap',712,490)
 step(w)
 const raw=Array.from(frame(w)),time=1000*i/15
 play.push(raw,time+Math.sin(i*.619)*12+4*Math.cos(i*1.32))
 for(let j=0;j<4;j++){
  const f=play.read(time+j*1000/60),k=f[0]
  if(i>4)assert(k>last&&k-last<.36)
  last=k
  for(let a=1;a<raw.length;a+=8){
   for(let h=0;h<8;h++)assert(Number.isFinite(f[a+h]))
   if(previous.length){
    assert(Math.abs(f[a+3]-previous[a+3])<.5)
    maxPhase=Math.max(maxPhase,Math.abs(f[a+5]-previous[a+5]))
   }
  }
  previous=f.slice();n++
 }
}
assert(maxPhase<1)
const f=new Playback()
for(let i=0;i<7;i++)f.push([i,i<3?i:3,0,0,0,0,(6+i*.2)%(2*Math.PI),0,0],i*66.67)
for(let j=0;j<20;j++)assert(f.read(152+j*16.66)[1]<=3)
const old=f.frames.length
f.push([6,0,0,0,0,0,0,0,0],415)
assert.equal(f.frames.length,old)
f.push([19,0,0,0,0,0,0,0,0],1300)
assert.equal(f.frames.length,1)
console.log('Playback OK: 20–60 FPS at 59.94–144 Hz,',n,'smooth samples of 48 residents, max phase delta',maxPhase.toFixed(3),'rad, no reverse, stall or overshoot')

// Replay delayed delivery in arrival order. Do not move the browser clock
// backwards when several queued messages arrive at once.
function runTrace(times,fps=60){
 const w=create(),p=new Playback(),dt=1000/fps
 let index=0,older=null,peak=0,maxStride=0,stopped=0,expanded=0
 for(let j=0;j*dt<times.at(-1);j++){
  const now=j*dt
  while(index<times.length&&times[index]<=now){
   if(index===45)disturb(w,'feed',782,410,2)
   if(index===96)disturb(w,'tap',840,530)
   step(w)
   p.push(Array.from(frame(w)),times[index++])
  }
  if(!index)continue
  const pose=p.read(now,fps)
  assert(pose.every(Number.isFinite))
  assert(p.frames.length<=24)
  assert(p.delay>=152&&p.delay<=460)
  expanded=Math.max(expanded,p.delay)
  if(older&&now>800){
   const delta=pose[0]-older[0]
   assert(delta>=0)
   if(delta<.01)stopped++
   peak=Math.max(peak,delta)
   for(let i=1;i<pose.length;i+=8){
    maxStride=Math.max(maxStride,Math.hypot(pose[i]-older[i],pose[i+1]-older[i+1],pose[i+2]-older[i+2]))
   }
  }
  older=pose.slice()
 }
 return {p,peak,maxStride,stopped,expanded}
}
const stepMs=1000/15
const burst=(start,gap)=>Array.from({length:660},(_,i)=>{
 const t=i*stepMs
 return t>start*stepMs?Math.max(start*stepMs+gap,t):t
})
for(const rate of rateChoices){
 const {p,peak,maxStride,stopped,expanded}=runTrace(burst(55,440),rate)
 assert.equal(stopped,0)
 assert.equal(p.predictions,1)
 assert.equal(p.gaps,1)
 assert.equal(p.freezes,0)
 assert.equal(p.slowFrames,0)
 assert.equal(expanded,460)
 assert.equal(p.delay,152)
 assert(peak<16/rate&&maxStride<330/rate,JSON.stringify({rate,peak,maxStride}))
}
const clustered=Array.from({length:420},(_,i)=>{
 const offset=i%34
 return i>=34&&offset>0?Math.max(i*stepMs,(i-offset)*stepMs+440):i*stepMs
})
const repeated=runTrace(clustered)
assert(repeated.p.gaps>=10&&repeated.p.predictions>=1&&repeated.p.predictions<repeated.p.gaps)
assert(repeated.stopped===0&&repeated.peak<.28&&repeated.maxStride<6)
const longGap=runTrace(burst(56,950))
assert(longGap.p.freezes===1&&longGap.stopped>0&&longGap.p.gaps===1)
assert.equal(longGap.p.delay,152)
const test=new Playback()
for(let i=0;i<4;i++)test.push([i,1574+i,60,0,i*.1,0,(6+i*.3)%(2*Math.PI),0,15],i*stepMs)
const still=test.read(850).slice()
assert(still[1]===1578&&still[0]<9)
assert.deepEqual(test.read(1250),still)
assert(test.freezes===1&&test.slowFrames===1)
test.push([40,100,120,160,0,0,0,0,0],2600)
assert.equal(test.frames.length,1)
assert.equal(test.read(2600)[1],100)
assert.equal(test.delay,152)
console.log('Arrival jitter OK: 440 ms, repeated bursts, bounded prediction, stall counting, step recovery')
const drift=runTrace(Array.from({length:940},(_,i)=>
 i<=90?i*stepMs:i<300?i*stepMs+370:Math.max(299*stepMs+370,i*stepMs)))
assert(drift.stopped===0&&drift.p.delay===152&&drift.p.predictions<10)
assert(drift.peak<.28&&drift.maxStride<6)
console.log('Clock recovery OK: sustained latency, return to base, no clipped swim cycles')
