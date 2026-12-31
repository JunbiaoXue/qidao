// Geometry and pose checks only. Browser frame timing must be measured separately.
import assert from 'node:assert/strict'
import {Box3,Vector3} from 'three'
import {fishPixelScale,makeFish} from './src/fish.ts'
import {mouth} from './src/feeding.ts'

const light={value:1},clock={value:0}
function measure(g){
 const {position,normal,aux}=g.attributes
 const boxes=Array.from({length:8},()=>new Box3()),jaw=new Vector3()
 let jawCount=0
 const p=new Vector3()
 for(const attr of [normal,position,aux]){
  assert.equal(attr.count,position.count)
  assert(attr.array.every(Number.isFinite))
 }
 assert(g.index.array.every(i=>i<position.count))
 for(let i=0;i<position.count;i++){
  p.fromBufferAttribute(position,i)
  const part=aux.getX(i)
  boxes[part].expandByPoint(p)
  // Ignore the duplicate UV seam. An odd section count has no
  // diametrically opposite pairs, so average the ring itself.
  if(part===0&&p.x===.5&&aux.getZ(i)<1){jaw.add(p);jawCount++}
 }
 assert(jawCount>0&&boxes.every(b=>!b.isEmpty()))
 return {boxes,jaw:jaw.divideScalar(jawCount)}
}

for(let k=0;k<8;k++){
 const f={k,L:100,seed:.31,x:73,y:446,z:0,a:2.52,pitch:.24}
 const {obj,pose}=makeFish(f,clock,light)
 const {material,geometry:fine}=obj
 const at=px=>{
  fishPixelScale(px/100)
  clock.value+=1/60
  pose(f.x,f.y,f.z,f.a,f.pitch,3.25,0,72)
  assert.equal(obj.material,material)
  return obj.geometry
 }
 const compact=at(100)
 assert(compact.index.count<fine.index.count*.60)
 assert.equal(at(120),compact)
 assert.equal(at(130),fine)
 assert.equal(at(110),fine)
 assert.equal(at(97),compact)
 const a=measure(fine),b=measure(compact)
 for(let i=0;i<8;i++)for(const end of ['min','max']){
  // Subpixel silhouette changes at the upper switching threshold.
  assert(a.boxes[i][end].distanceTo(b.boxes[i][end])*126<1)
 }
 for(const {jaw} of [a,b]){
  const tip=obj.localToWorld(jaw),target=mouth(f)
  assert(tip.distanceTo(new Vector3(target.x,900-target.y,target.z))<.005)
 }
 const sibling=makeFish({...f,seed:.72},clock,light)
 sibling.pose(1,2,0,0,0,0,0,0)
 assert.equal(sibling.obj.geometry,compact)
 const album=makeFish({...f,L:1},clock,light)
 album.pose(0,900,122,0,0,.09,0,.23)
 assert.equal(album.obj.geometry,fine)
}
fishPixelScale(1)
console.log('Verified both mesh levels for 8 fish species, jaw alignment, hysteresis and album detail')
