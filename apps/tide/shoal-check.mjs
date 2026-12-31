import assert from 'node:assert/strict'
import * as T from 'three'
import {shoal,chaseWindow} from './src/shoal.ts'
const w={since:200,captures:12,lastCatch:410,forage:.68,hunters:.56}
const live={lastUpdate:424,web:{...w,captures:13}}
assert.equal(chaseWindow(null,live),false)
assert.equal(chaseWindow(w,live),true)
assert.equal(chaseWindow(w,{...live,lastUpdate:700}),false)
assert.equal(chaseWindow(live.web,live),false)
assert.equal(chaseWindow(w,{...live,web:{...live.web,since:400}}),false)
const group=new T.Group(),pod=shoal(group,{value:1}),g=group.children[0].geometry
assert.equal(group.children.length,1)
pod.sync({web:w},1000,true)
for(const level of [0,1,2]){
 pod.sync({web:w},1000,true)
 pod.move(1000,level,1/60)
 const size=g.instanceCount
 assert(size>2&&size<18)
 pod.sync(live,1000)
 for(let i=1;i<=800;i++){
  pod.move(1000+i*.25,level,1/60)
  assert(g.attributes.pose.array.every(Number.isFinite))
  assert([size-1,size].includes(g.instanceCount))
  if(i===210)assert.equal(g.instanceCount,size-1)
  if(i>=700)assert.equal(g.instanceCount,size)
 }
}
console.log('Shoal OK: one draw, fresh catches only, no duplicate across reconnect')

import {sampleShoal,contact} from './src/shoal.ts'
import {pursuit,pursuitTime,duration} from './src/pursuit.ts'
const test={...w,forage:.98},old=structuredClone(test)
const actors=new T.Group(),film=pursuit(actors,{value:1},test)
const mesh=actors.children[0].geometry
const ribbon=actors.children[1].geometry
assert.equal(pursuitTime(12.4).time,contact)
let peak=0
for(const direction of [1,-1])for(const origin of [4.7,55.31,3300,400056.2]){
 const frames=new Map()
 for(let k=0;k<=1000;k++){
  const elapsed=k/100
  sampleShoal(origin+elapsed,elapsed,direction,test.forage,test.hunters,2,(id,x,y,size,pitch,yaw,beat,drive)=>{
   assert([x,y,size,pitch,yaw,beat,drive].every(Number.isFinite))
   if(frames.has(id)){
    const [t,px,py]=frames.get(id)
    if(t===k-1)peak=Math.max(peak,Math.hypot(x-px,y-py))
   }
   frames.set(id,[k,x,y])
  })
  if(elapsed===contact){
   const [,x,y]=frames.get(-1),[,u,v]=frames.get(0)
   const r=36+7*test.hunters
   assert(Math.hypot(u-x-r*direction*Math.cos(.31),v-y+r*Math.sin(.31))<6)
  }
 }
}
assert(peak<4.1,'discontinuous path: '+peak)
for(const obj of actors.children){
 for(const attr of Object.values(obj.geometry.attributes))assert(attr.array.every(Number.isFinite))
}
const pts=ribbon.getAttribute('position')
for(let i=0;i<ribbon.index.count;i+=3){
 const a=ribbon.index.getX(i),b=ribbon.index.getX(i+2)
 assert(Math.hypot(pts.getX(a)-pts.getX(b),pts.getY(a)-pts.getY(b))<5)
}
const seek=(s,w=1280,h=720)=>{
 const lens=film.frame(s,w,h,Math.max(w/1600,h/900))
 return [lens,Array.from(mesh.attributes.pose.array).slice(0,mesh.instanceCount*4),
  Array.from(mesh.attributes.swim.array).slice(0,mesh.instanceCount*4)]
}
const still=seek(12.1)
seek(18.2)
assert.deepEqual(seek(12.1),still)
film.toggleTrail()
assert.equal(actors.children[1].visible,true)
for(const width of [320,390,820,1440,2560]){
 const h=width<600?844:810,scale=Math.max(width/1600,h/900)
 for(let s=0;s<=duration;s+=.13){
  const [lens,p]=seek(s,width,h)
  assert(lens.z>=1&&lens.z<=12)
  if(s<=15){
   assert(Math.abs(p.at(-4)-lens.x)*lens.z*scale<=.45*width)
   assert(Math.abs(p.at(-3)-lens.y)*lens.z*scale<=.38*h)
  }
 }
}
film.toggleAngle();assert(seek(12.1)[0].z<still[0].z)
film.dispose();assert.equal(actors.children.length,0)
assert.deepEqual(test,old)
console.log('Pursuit OK: exact rewind, paired jaw, continuous split and trails, 5 viewports. Max 10 ms move',peak.toFixed(2))
