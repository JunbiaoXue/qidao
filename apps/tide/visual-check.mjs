// Run with node visual-check.mjs. No DOM, browser, live tank, or output files.
import assert from 'node:assert/strict'
import * as T from 'three'
import {makeFish} from './src/fish.ts'
import {makeJelly} from './src/jelly.ts'
import {fauna} from './src/fauna.ts'
import {sea,plankton,blades,reefWeather,reefWater,reefDetail} from './src/ocean.ts'

const light={value:1},clock={value:0},glow={value:0}
function validate(obj){
 const g=obj.geometry,m=obj.material
 const n=g.getAttribute('position').count
 assert(n>0)
 for(const attr of Object.values(g.attributes)){
  assert.equal(attr.count,n)
  assert(attr.array.every(Number.isFinite))
 }
 if(g.index)assert(g.index.array.every(i=>i<n))
 if(m.transparent&&m.side===T.DoubleSide)assert(m.forceSinglePass)
}
function bankAt(hz,k){
 const time={value:0}
 const {obj,pose}=makeFish({k,L:84,seed:.23},time,light)
 pose(73,107,22,1,0,0,0,2)
 for(let i=1;i<=hz;i++){
  time.value=i/hz
  pose(73,107,22,1,0,i/hz,3,112)
  assert(Math.abs(obj.rotation.x)<.22)
  assert.deepEqual(obj.position.toArray(),[73,793,22])
 }
 return obj.rotation.x
}
for(let k=0;k<18;k++){
 const f={k,L:90,seed:.37}
 const make=k<8?makeFish:k===8?makeJelly:fauna
 const {obj,pose}=make(f,clock,light,glow)
 validate(obj)
 const u=obj.material.uniforms
 if(k<8){
  const sibling=make({...f,seed:.82},clock,light).obj
  assert.equal(obj.geometry,sibling.geometry)
  assert.notEqual(obj.material,sibling.material)
  assert.equal(u.youth.value,0)
  assert.equal(u.marking.value,f.seed)
  u.youth.value=1
  u.marking.value=.91
  assert.equal(sibling.material.uniforms.youth.value,0)
  assert.equal(sibling.material.uniforms.marking.value,.82)
  const at60=bankAt(60,k)
  for(const hz of [20,30,45])assert(Math.abs(bankAt(hz,k)-at60)<1e-8)
 }
 for(let i=0;i<120;i++){
  clock.value=i/60
  pose(180,380,-73,3+i/100,.25,626+i/12,4*Math.sin(i*.09),60)
  obj.updateMatrix()
  assert(obj.matrix.elements.every(Number.isFinite))
 }
 if(k<8){
  assert.equal(u.youth.value,1)
  assert.equal(u.marking.value,.91)
 }
}
const scene=new T.Scene(),sky={value:new T.Vector4(1,0,0,0)}
const focus={value:0},weather={value:new T.Vector4()},sun={value:new T.Vector2(.5,1)}
const load=T.TextureLoader.prototype.loadAsync
try{
 T.TextureLoader.prototype.loadAsync=async()=>new T.Texture()
 await sea(scene,clock,light,sky,focus,weather,sun)
}finally{T.TextureLoader.prototype.loadAsync=load}
blades(scene,clock,light)
const dust=plankton(scene,clock,light,{value:1})
assert.equal(dust.geometry.getAttribute('position').count,780)
const backdrop=scene.children.find(o=>o.material.uniforms?.image)
assert(backdrop)
scene.children.forEach(validate)
reefWater({quality:.63,algae:.45,phyto:.8})
reefWeather({weather:{code:95}})
const totals=[]
for(let level=0;level<3;level++){
 reefDetail(level)
 for(const night of [0,1]){
  sky.value.set(1-night,0,night,0)
  focus.value=1.7*night
  weather.value.set(.6,.8,.7,0)
  clock.value+=.1
  backdrop.onBeforeRender()
  assert.equal(dust.material.uniforms.optics.value.x,focus.value)
  assert.equal(scene.children.filter(o=>o.visible).length,5+night)
 }
 const count=scene.children.filter(o=>o.isMesh).reduce((sum,o)=>{
  const g=o.geometry
  return sum+Math.min(g.index.count,g.drawRange.count)/3
 },0)
 totals.push(count)
}
assert.deepEqual(totals,[8654,14630,20906])
console.log('Validated 18 species, juvenile traits, frame-independent banking, and reef geometry',totals)
