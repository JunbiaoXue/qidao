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
