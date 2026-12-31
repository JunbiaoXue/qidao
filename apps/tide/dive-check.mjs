// Exercise all twenty inspection subjects, lifetime identity after a slot
// change, the local growth ruler and a failed high resolution capture.
import assert from 'node:assert/strict'
import * as T from 'three'
import {makeJelly,jellyHit} from './src/jelly.ts'
import {diveItem,diveLink,diveNames,diveStops} from './src/dive-guide.ts'
import {diveModel,lifeDial} from './src/dive-model.ts'
import {cameraFit,diveStage,turn} from './src/dive-stage.ts'
const t=1798732760
const kid={k:2,id:1000,born:t,grown:t+4000,mature:t+6000,elder:t+8000,end:t+10000,
 sex:'雄',marking:.674,generation:2,nickname:'private',genes:{build:.31,hue:.83,density:.67,rare:false}}
const animals=Array.from({length:18},(_,k)=>({id:11+k,k,seed:.081*k%1}))
const water={life:{now:t+1200,young:[kid],fish:{},archive:[]}}
const before=structuredClone({animals,water})
assert.equal(new Set(diveNames).size,20)
for(const n of ['07','0','-0','shark','1e3','1.0','1/1','0x03','',NaN])assert.equal(diveLink(n,water,animals),null)
for(const n of [-1,1.01,20,NaN])assert.equal(diveItem(water,animals,n),null)
const w={...water,life:{now:t+7000,fish:{13:{...kid,uid:1000}},young:[],archive:[kid]}}
assert.equal(diveLink('13',w,animals),null)
assert.equal(diveLink('1000',w,animals).id,1000)
const adult=lifeDial(diveLink('1000',w,animals))
assert(adult.adult<1)
assert.equal(adult.describe(adult.adult).at,kid.mature)
assert.equal(adult.describe(adult.now).at,w.life.now)
const baby=diveLink('1000',water,animals)
assert(!JSON.stringify(baby).includes('private'))
assert.notEqual(baby.profile.genes,kid.genes)
const age=lifeDial(baby)
assert.equal(age.moment(0),t)
assert.equal(age.moment(.5),kid.grown)
assert.equal(age.moment(1),kid.mature)
assert.equal(age.moment(age.now),water.life.now)
assert(age.describe(1).text.startsWith('成长示意'))
assert(age.describe(age.now).text.startsWith('入镜时'))
assert(age.describe(0).text.startsWith('回看'))
assert.equal(age.describe(.5).early,false)
const targets=[...diveNames.map((s,i)=>{
 const value=diveLink(s,water,animals)
 assert.equal(value.k,i)
 return value
}),baby]
const clock={value:3},sun={value:1}
for(const s of targets){
 const model=diveModel(s,clock,sun)
 const mesh=model.obj.geometry,g=mesh.getAttribute('position')
 for(const a of Object.values(mesh.attributes))assert(a.array.every(Number.isFinite))
 assert(mesh.index.array.every(n=>n<g.count))
 for(const [at,young] of [[t,true],[t+5000,false],[t+6000,false],[t+1200,true]]){
  model.move(at);model.obj.updateMatrix()
  assert(model.obj.matrix.elements.every(Number.isFinite))
  if(s===baby)assert.equal(model.obj.material.uniforms.fingerling.value,Math.min(1,(at-t)/4000))
  const stops=diveStops(s,s===baby&&young)
  assert.equal(stops.length,3)
  for(const stop of stops){
   assert(stop.title&&stop.caption)
   for(const [W,H] of [[320,568],[390,844],[667,375],[920,535],[1280,720],[2160,900]]){
    const shot=cameraFit(s.k,W,H,stop,s.young)
    assert(Number.isFinite(shot.cy)&&Math.abs(shot.cy)<shot.size/2)
    assert(shot.size>0&&shot.size<10)
   }
  }
 }
 let mat=false,geo=false
 model.obj.material.addEventListener('dispose',()=>{mat=true})
 mesh.addEventListener('dispose',()=>{geo=true})
 model.dispose()
 assert(mat)
 assert.equal(geo,s.k!==8)
}
const j=makeJelly({k:8,L:80,seed:.13},clock,sun)
const far=j.obj.geometry
j.quality(193)
const close=j.obj.geometry
assert(close.index.count>far.index.count*2)
j.quality(155);assert.equal(j.obj.geometry,close)
j.quality(114);assert.equal(j.obj.geometry,far)
assert(jellyHit(7,62,80,-.06)<1)
assert(jellyHit(1,-21,80,0)<1)
assert(jellyHit(1,-69,80,.16)>1)
assert(jellyHit(70,14,80,.16)>1)
assert(Math.abs(turn(6.27,.13))<.15)
const scene={},renderer={
 passes:0,capabilities:{maxTextureSize:3000,maxSamples:8},target:scene,
 getDrawingBufferSize(v){return v.set(626,392)},setRenderTarget(v){this.target=v},
 getRenderTarget(){return this.target},
 render(s,cam){
  this.passes++
  s.updateMatrixWorld()
  assert(cam.projectionMatrix.elements.every(Number.isFinite))
  s.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
 },
 readRenderTargetPixels(t,x,y,W,H){
  assert(W*H<4600000)
  assert(t===this.target&&t.isWebGLRenderTarget)
  throw new Error('simulated read failure')
 }
}
const stage=diveStage(renderer)
for(const s of targets){
 stage.subject(s,diveStops(s)[0])
 stage.tone(-1)
 stage.move(.7,-.12);stage.zoom(3);stage.zoom(0);stage.zoom(NaN)
 stage.draw(.05,.25);stage.draw(.3,0);stage.draw(.76,0)
 assert.equal(renderer.target,scene)
 const passes=renderer.passes
 stage.draw(.1,0)
 assert.equal(renderer.passes,passes)
}
assert.throws(()=>stage.photograph(),/simulated read failure/)
assert.equal(renderer.target,scene)
stage.draw(.06,0)
stage.dispose()
assert.deepEqual({animals,water},before)
console.log('Dive OK: 20 subjects plus a juvenile, 6 screen sizes, rotation, LOD, lifetime IDs, growth, pause, export cleanup and isolation')
