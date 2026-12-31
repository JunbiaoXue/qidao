// Headless checks for the data consumed by the reef shaders.
import assert from 'node:assert/strict'
import * as T from 'three'
import {sea,blades,plankton,reefWater,reefDetail} from './src/ocean.ts'
import {restoreHabitat} from './src/habitat.ts'

const scene=new T.Scene(),time={value:0},sun={value:1}
const sky={value:new T.Vector4(1,0,0,0)}
const load=T.TextureLoader.prototype.loadAsync
try{
 T.TextureLoader.prototype.loadAsync=async()=>new T.Texture()
 await sea(scene,time,sun,sky,{value:0},{value:new T.Vector4()},{value:new T.Vector2(.5,1)})
}finally{T.TextureLoader.prototype.loadAsync=load}
blades(scene,time,sun)
const cells=plankton(scene,time,sun,{value:1})
const rock=scene.children.find(o=>o.material.uniforms?.image)
const coral=scene.children.find(o=>o.geometry.attributes.pigment)
const tips=scene.children.find(o=>o.geometry.attributes.tint)
const grass=scene.children.find(o=>o.geometry.attributes.runner)
const {habitat,tide}=cells.material.uniforms
for(const o of [rock,coral,tips,grass])assert.equal(o.material.uniforms.habitat,habitat)
for(const o of [coral,tips,grass])assert.equal(o.material.uniforms.tide,tide)

function frames(n,hz){
 for(let i=0;i<n;i++){
  time.value+=1/hz
  rock.onBeforeRender()
 }
 return [...habitat.value.toArray(),tide.value.x]
}
function close(actual,expected){
 assert.equal(actual.length,expected.length)
 actual.forEach((x,i)=>assert(Math.abs(x-expected[i])<1e-8,`${x} != ${expected[i]}`))
}
const defaults=restoreHabitat()
const initial=[defaults.coral,defaults.grass,defaults.film,defaults.plankton,defaults.flow]
reefWater({quality:.8})
close(frames(1,60),initial)
assert(!tips.visible)
const high={coral:1,grass:.9,film:.7,plankton:.8,flow:1}
const low={coral:-2,grass:3,film:null,plankton:NaN,flow:Infinity}
reefWater({habitat:high})
const at60=frames(120,60)
assert(at60.every((x,i)=>x>initial[i]&&x<Object.values(high)[i]))
reefWater({})
close(frames(200,4),initial)
reefWater({habitat:high})
close(frames(40,20),at60)
reefWater({habitat:low})
close(frames(200,4),[0,1,defaults.film,defaults.plankton,defaults.flow])

// Every halo must share both the anchor and emergence time of its own tip.
const key=(g,i)=>['bud','root'].flatMap(k=>{
 const a=g.attributes[k],j=i*a.itemSize
 return Array.from(a.array.subarray(j,j+a.itemSize))
}).join(',')
const thresholds=(g,k)=>{
 const a=g.attributes[k],idx=g.index
 const ages=new Set()
 for(let j=0;j<g.drawRange.count;j++)ages.add(a.getComponent(idx.getX(j),a.itemSize-1))
 assert([...ages].some(age=>age<-.31))
 assert([...ages].some(age=>age>0&&age<.35))
 assert([...ages].some(age=>age>.35))
 assert(Math.max(...ages)<=.7)
}
sky.value.set(0,0,1,0)
for(const level of [0,1,2]){
 reefDetail(level)
 frames(1,60)
 assert.equal(tide.value.y,1)
 assert(tips.visible)
 const g=coral.geometry
 const roots=new Set()
 for(let i=0;i<g.drawRange.count;i++){
  const j=g.index.getX(i)
  if(g.attributes.aux.getX(j)<0)roots.add(g.attributes.root.getX(j))
 }
 assert.equal(roots.size,4*(level+1))
 const visible=new Set()
 for(let i=0;i<g.drawRange.count;i++)visible.add(key(g,g.index.getX(i)))
 for(let i=0;i<tips.geometry.drawRange.count;i++)assert(visible.has(key(tips.geometry,i)))
 thresholds(g,'bud')
 thresholds(grass.geometry,'runner')
 const particles=cells.geometry.attributes.attr
 const kinds=new Set()
 for(let i=0;i<[300,540,780][level];i++)kinds.add(particles.getZ(i))
 assert.deepEqual(kinds,new Set([0,1,2]))
}
console.log('Checked reef state, timing, growth cohorts, light anchors and particle tiers')
