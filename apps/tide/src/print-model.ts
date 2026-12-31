import * as T from 'three'
import {makeFish,applyGenes,species} from './fish.ts'
import {makeJelly} from './jelly.ts'
import {fauna,reefGuide} from './fauna.ts'
import {dartMesh} from './dart.ts'
import {growth,stageOf} from './nursery.ts'
import {larvalAge} from './fry.ts'
import type {Genes} from './traits.ts'
type PrintTraits={born:number,grown?:number,mature:number,elder:number,end?:number,
 sex:string,generation:number,marking:number,genes?:Genes}

export type Specimen={
 k:number, common:string, latin:string, code:string, profile?:PrintTraits, id?:number,
 now:number, seed:number, stage:string, young:boolean
}
const number=(id:number)=>id<0?'外礁 '+(-id):'#'+String(id).padStart(3,'0')
export function specimen(water,fish,lifeTarget,shoal):Specimen|null{
 if(!water?.life)return null
 const life=water.life,now=life.now
 if(shoal){
  const hunter=shoal==='hunter'
  return {k:hunter?18:19,common:hunter?'蓝背金尾猎鱼':'银鳞小鱼群',latin:'珊瑚浅湾 · 模拟种群',code:hunter?'捕食者':'饵鱼群',
   seed:hunter?.8:.4,now,stage:'礁间食物网',young:false}
 }
 const kid=lifeTarget?.type==='young'?life.young.find(y=>y.id===lifeTarget.id):null
 const f=kid||fish
 if(!f||lifeTarget&&!kid)return null
 const k=f.k
 const profile=kid||life.fish[f.id]
 const [common,latin]=k>=9?reefGuide[k-9]:species[k]
 // A replacement resident may be a returnee. While that brood is still
 // archived, preserve the link to the little fish in the nursery.
 const id=profile?.uid??f.id
 const childhood=kid||life.archive?.find(y=>y.id===id)
 let traits:PrintTraits|undefined
 if(profile){
  const {born,mature,elder,end,sex,generation,marking,genes}=profile
  traits={born,mature,elder,end,sex,generation,marking,grown:childhood?.grown,genes:genes?{...genes}:undefined}
 }
 return {k,common,latin,code:number(id),id,now,seed:profile?.marking??f.seed,
  stage:profile?stageOf(profile,now):k===17?'单体放大示意':'浅湾常驻',young:!!childhood,profile:traits}
}
export function legend(item:Specimen,view:string){
 const f=item.profile
 const early=item.young&&view==='early',grown=item.young&&view==='adult'
 const moment=early?f!.born:grown?f!.mature:item.now
 const date=new Date((moment+28800)*1000).toISOString().slice(0,10).replaceAll('-','.')
 const stage=early?'初生留影':grown?'成年示意':item.stage
 const tag=f?['第 '+f.generation+' 代',f.sex,stage].join(' · '):stage
 return {moment,date,tag,stage}
}
function posePod(scene:T.Scene,k:number){
 const model=dartMesh({value:1},8)
 const poses=k===18?[[0,0,49,.036]]:
  [[-35,19,13.3,-.06],[-5,26,11.1,.085],[19,14,13.7,.18],[-21,1,14.4,.07],[10,-8,12.6,.05],[-39,-18,10,.071],[-14,-24,12,.09],[36,-2,12.3,.12]]
 poses.forEach(([x,y,r,p],i)=>{
  model.coords.setXYZW(i,x,900-y,r,p)
  model.swim.setXYZW(i,.123,i*2.18+.49,k===18?1:0,.081)
 })
 model.mesh.instanceCount=poses.length
 model.school.scale.setScalar(.01)
 scene.add(model.school)
 return {obj:model.school,ext:1.164}
}
function poseResident(scene:T.Scene,item:Specimen,view:string){
 const {k,profile:p,seed}=item
 const {moment}=legend(item,view)
 const clock={value:1.54},light={value:1}
 const first=item.young?larvalAge(p,moment):1
 const f={k,seed,L:1,genes:p?.genes,marking:seed,growing:first<1}
 const actor:any=k<8?makeFish(f,clock,light):k===8?makeJelly(f,clock,light):fauna(f,clock,light,{value:1})
 const {obj}=actor
 actor.pose(0,900,124,0,0,k===9?1.51:.21+.24*seed,k===9?.56:k===10?1.21:0,.08)
 if(k<8){
  applyGenes(actor,p,moment)
  const u=obj.material.uniforms
  if(f.growing)u.fingerling.value=first
  if(item.young)u.youth.value=Math.max(0,Math.min(1,(1-growth(p,moment))/.77))
 }else if(k===15)obj.rotation.set(-.12,.11,-.24)
 else if(k===10)obj.rotation.set(1.4,.19,.056)
 else if(k===9)obj.rotation.set(.891,.083,.02)
 else if(k===13)obj.rotation.set(.28,-.16,.027)
 else if(k===12)obj.rotation.set(.16,-.08,.019)
 obj.position.set(0,0,0)
 obj.scale.setScalar(1);scene.add(obj);obj.updateMatrixWorld()
 obj.geometry.computeBoundingBox()
 const box=obj.geometry.boundingBox.clone().applyMatrix4(obj.matrixWorld)
 const centre=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3())
 obj.position.sub(centre)
 const ext=Math.max(size.x,size.y)*1.18
 return {obj,ext}
}

// Render an isolated copy into a transparent offscreen target. Never draw
// into the live tank, change its animal budget, or export a user's nickname.
export function pressModel(renderer:T.WebGLRenderer,item:Specimen,view:string,res=1536){
 const size=Math.min(res,renderer.capabilities.maxTextureSize)
 const scene=new T.Scene()
 const {obj,ext}=item.k>=18?posePod(scene,item.k):poseResident(scene,item,view)
 const cam=new T.OrthographicCamera(-ext/2,ext/2,ext/2,-ext/2,.01,10)
 cam.position.z=4
 const target=new T.WebGLRenderTarget(size,size,{samples:0})
 const old=renderer.getRenderTarget(),bg=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha()
 try{
  const pixels=new Uint8Array(size*size*4)
  renderer.setRenderTarget(target)
  renderer.setClearColor(0,0)
  renderer.render(scene,cam)
  renderer.readRenderTargetPixels(target,0,0,size,size,pixels)
  let x0=size,x1=0,y0=size,y1=0
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const i=(y*size+x)*4
   if(pixels[i+3]<5)continue
   x0=Math.min(x,x0);x1=Math.max(x,x1)
   y0=Math.min(y,y0);y1=Math.max(y,y1)
  }
  if(x1<=x0||y1<=y0)throw Error('No visible specimen')
  // Leave breathing room for the sharp edge of the ink and the soft
  // transfer halo. Convert contiguous rows rather than flipping the model.
  const w=x1-x0+7,h=y1-y0+7,rgba=new Uint8ClampedArray(w*h*4)
  for(let y=y0;y<=y1;y++){
   const i=4*(y*size+x0)
   rgba.set(pixels.subarray(i,i+4*(w-6)),4*((y1-y+3)*w+3))
  }
  return {rgba,w,h}
 }finally{
  scene.remove(obj);obj.material.dispose()
  if(item.k>=18)obj.geometry.dispose()
  renderer.setRenderTarget(old)
  renderer.setClearColor(bg,alpha)
  target.dispose()
 }
}
