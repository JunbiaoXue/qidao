import * as T from 'three'
import {specimen,type Specimen} from './print-model.ts'
import type {Catch,LagoonWater} from './lagoon-cast.ts'
import type {lagoonScene} from './lagoon-stage.ts'
import {limit,type Triple} from './lagoon-shape.ts'

type Stage=ReturnType<typeof lagoonScene>
export type Mark={item:Specimen,ref:string,center:T.Vector3,length:number,mesh?:T.Object3D,nest?:number,loose?:boolean}

export function occupants(stage:Stage,water:LagoonWater,data:Catch[]){
 const marks:Mark[]=[]
 for(const r of stage.cast?.residents||[]){
  const item=r.item
  marks.push({item,ref:String(item.id),center:r.obj.position,length:item.length,mesh:r.obj,nest:item.juvenile?.nest})
 }
 for(const {obj,nest} of stage.cast?.eggs||[]){
  const seed=specimen(water,data.find(f=>f.id===nest.mother),null,null)
  if(seed){
   const item={...seed,id:undefined,code:'第 '+nest.id+' 窝',stage:'卵期'}
   marks.push({item,center:obj.position,ref:'egg-'+nest.id,nest:nest.id,length:.096,mesh:obj})
  }
 }
 const host:Triple[]=[[-1.601,.69,2.897],[1.932,1.144,1.982]]
 for(const [i,f] of data.filter(f=>f.k===16).entries()){
  const item=specimen(water,f,null,null)
  if(item)marks.push({item,ref:String(item.id),center:new T.Vector3(...host[i%2]),length:.679,loose:true})
 }
 for(const p of stage.stream?.pair||[]){
  const item=p.item
  if(!item)continue
  const ref=item.k===18?'hunter':'school'
  const school=p.members.length
  for(let n=0;n<school;n++){
   const j=school===1?0:(Math.floor(school/2)+n)%school
   const f=p.members[j]
   marks.push({item,ref,center:f.p,length:f.l,loose:true})
  }
 }
 return marks
}

const norm=new T.Vector2(),ray=new T.Raycaster(),p=new T.Vector3(),sight=new T.Vector3()
export function pickMark(x:number,y:number,w:number,h:number,stage:Stage,marks:Mark[],touch:boolean){
 const {camera}=stage
 const board=stage.reef.children.filter(o=>(o as T.Mesh).isMesh)
 const screen=h*.5*camera.projectionMatrix.elements[5]
 const fuzz=touch?16:8
 norm.set(2*x/w-1,1-2*y/h)
 ray.setFromCamera(norm,camera);ray.near=camera.near;ray.far=camera.far
 const scored:{mark:Mark,d:number,rank:number,hit:boolean}[]=[]
 for(const mark of marks){
  if(mark.mesh&&!mark.mesh.visible)continue
  p.copy(mark.center).applyMatrix4(camera.matrixWorldInverse)
  const d=-p.z
  if(d<camera.near)continue
  p.applyMatrix4(camera.projectionMatrix)
  const L=mark.length*screen/d
  const dist=Math.hypot((norm.x-p.x)*w*.5,(norm.y-p.y)*h*.5)
  if(dist>fuzz+L*(mark.item.k===8||mark.item.k===10?1.04:.713))continue
  const direct=mark.mesh?ray.intersectObject(mark.mesh,true)[0]:null
  const hit=!!direct||mark.loose&&dist<L*(mark.item.k===16?.463:.284)
  if(!hit&&dist>fuzz+L*.184)continue
  const rank=dist/(fuzz+L*.252)
  scored.push({mark,d:direct?.distance??camera.position.distanceTo(mark.center),rank,hit:!!hit})
 }
 scored.sort((a,b)=>a.hit===b.hit?(a.hit?a.d-b.d:a.rank-b.rank):a.hit?-1:1)
 for(const m of scored.slice(0,4)){
  const {mark}=m
  if(mark.item.k===16)return mark
  // Test the same line as the tap, allowing a little extra finger room
  // around the projected centre of a distant fry.
  if(!m.hit)ray.ray.direction.copy(sight.subVectors(mark.center,camera.position)).normalize()
  else ray.setFromCamera(norm,camera)
  ray.far=Math.max(camera.near,m.d-.038)
  if(!ray.intersectObjects(board,false).length)return mark
 }
 return null
}
export function dedupe(marks:Mark[]){
 return Array.from(new Set(marks.map(m=>m.ref)),s=>marks.find(m=>m.ref===s)!)
}
export function approach(mark:Mark){
 const k=mark.item.k
 if(k===16)return new T.Vector3(mark.center.x>0?-.921:.863,.573,1.053)
 if(k===15)return new T.Vector3(.182,.579,.127)
 if(k===14)return new T.Vector3(.383,.198,.268)
 if(k===13)return new T.Vector3(.331,.208,.194)
 if(k===12)return new T.Vector3(-.797,.447,.583)
 if(k===11)return new T.Vector3(.289,.164,.482)
 if(k===10)return new T.Vector3(.761,1.123,.923)
 if(k===8)return new T.Vector3(-.929,-.445,1.125)
 return new T.Vector3(0,Math.max(.061,mark.length*.612),Math.max(.218,mark.length*2.141))
}
