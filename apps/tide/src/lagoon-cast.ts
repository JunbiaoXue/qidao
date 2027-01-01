import * as T from 'three'
import {makeJelly} from './jelly.ts'
import {applyGenes,makeFish} from './fish.ts'
import {fauna} from './fauna.ts'
import {specimen,type Specimen} from './print-model.ts'
import {growth} from './nursery.ts'
import {larvalAge} from './fry.ts'
import type {Life,Young} from './life.ts'
import {youngPose,coves} from './lagoon-young.ts'
import {passages} from './lagoon-pass.ts'
import {swim,idle,type Pose} from './lagoon-current.ts'
import {limit,tau} from './lagoon-shape.ts'

export type Catch={id:number,k:number,L:number,seed:number}
export type LagoonWater={life:Life,web?:{hunters:number,forage:number}}
export type Swimmer=Specimen&{slot:number,idx:number,length:number,juvenile?:Young}

export const lengths=[.427,.592,.292,.632,.432,.213,.186,.302,.563,1.282,.986,.217,.567,.193,.224,.273]
const base=[112,143,77,141,93,55,50,55,77,224,246,78,134,69,87,79]

export function census(water:LagoonWater,data:Catch[]){
 const citizens:Swimmer[]=[]
 const n=Array(18).fill(0)
 for(const original of data){
  const {k,L}=original
  if(k>=16)continue
  const s=specimen(water,original,null,null)
  if(!s)continue
  const length=lengths[k]*Math.pow(L/base[k],.59)
  citizens.push({...s,slot:original.id,idx:k===2?[8,9,5,6,7].indexOf(original.id):n[k]++,length})
 }
 for(const f of water.life.young){
  const s=specimen(water,null,{type:'young',id:f.id},null)
  if(!s)continue
  const length=lengths[f.k]*growth(f,water.life.now)
  const idx=water.life.young.filter(y=>y.nest===f.nest&&y.id<f.id).length
  citizens.push({...s,slot:f.id,idx,length,juvenile:f})
 }
 return citizens
}
export function habitatModels(){
 const owns=new Map<string,T.BufferGeometry>()
 const clock={value:0},level={value:1},glow={value:1}
 function build(k:number,seed:number,small:boolean,lens:boolean){
  const shape={k,seed,growing:small,lens,L:lens?1:100}
  if(k<8)return makeFish(shape,clock,level)
  if(k===8)return makeJelly(shape,clock,level)
  return fauna(shape,clock,level,glow)
 }
 function detailed(item:Swimmer){
  const {k,seed,juvenile}=item,tag=k+(juvenile?'F':'A')
  if(!owns.has(tag)){
   const d=build(k,seed,!!juvenile,true)
   d.obj.material.dispose()
   owns.set(tag,d.obj.geometry)
  }
  return owns.get(tag)!
 }
 function prepare(item:Swimmer){
  const {k,seed,profile,juvenile}=item
  const model=build(k,seed,!!juvenile,false)
  const obj=model.obj
  const middle=obj.geometry
  const u=obj.material.uniforms
  if(k!==8)obj.material.defines.DIVE=1
  if(k<8){
   applyGenes(model,profile,item.now)
   if(juvenile){
    u.fingerling.value=larvalAge(juvenile,item.now)
    u.youth.value=limit((1-growth(juvenile,item.now))/.77)
   }
  }
  const pose=idle(),bend=new T.Vector3(),rise=new T.Vector3()
  let fine=false
  function animate(t:number,camera:T.PerspectiveCamera,pixelHeight:number,avoid:(id:number,dt:number,v:T.Vector3)=>T.Vector3){
   const L=item.length
   const state=juvenile?youngPose(juvenile,t,item.now,pose):swim(k,item.idx,t,L,pose)
   state.p.add(avoid(item.slot,0,bend))
   const delta=avoid(item.slot,.119,rise).sub(avoid(item.slot,-.119,bend))
   const dt=.238*Math.max(.177,state.speed)
   state.pitch+=.416*Math.atan2(delta.y,dt)
   const lateral=delta.z*Math.cos(state.a)-delta.x*Math.sin(state.a)
   state.a+=.569*Math.atan2(lateral,dt)
   const {p,a,pitch,beat,bank,effort}=state
   const range=camera.position.distanceTo(p)
   const pixelSpan=pixelHeight*.5*camera.projectionMatrix.elements[5]*L/Math.max(.034,range)
   if(k===8){
    model.quality(pixelSpan)
    model.pose(0,900,0,.094*Math.sin(1.812*t),0,beat)
    obj.renderOrder=3
   }else{
    if(pixelSpan>=156)fine=true
    else if(pixelSpan<123)fine=false
    const amplitude=k<8?.107+.086*effort:0
    model.pose(0,900,0,a,-pitch,beat,bank,effort*100)
    if(k<8){
     // No carry-over from a previous drawing rate. The same second can
     // be photographed at arbitrary resolution and orientation.
     u.bend.value=Math.tanh(bank*.646);u.power.value=amplitude;u.fog.value=0
     u.gulp.value=.06+.113*Math.sin(t*2.9+seed*tau)**2
    }
    obj.geometry=fine?detailed(item):middle
    obj.renderOrder=0
    const roll=k<8?-.271*bank:k===15?-Math.PI/2:k===9||k===10?-.72*bank:0
    obj.rotation.set(roll,-a,pitch,'YZX')
   }
   obj.position.copy(p);obj.scale.setScalar(L)
   obj.visible=range>(k===9?.62:k===10?.541:k===8?.415:.418)*L
   return state
  }
  return {obj,pose,item,animate,dispose(){obj.material.dispose()}}
 }
 return {prepare,clock,dispose(){for(const g of owns.values())g.dispose();owns.clear()}}
}
export type Resident=ReturnType<ReturnType<typeof habitatModels>['prepare']>
export function school(water:LagoonWater,data:Catch[],mobile=false){
 const pool=new T.Group(),models=habitatModels()
 const roster=census(water,data),route=passages(roster)
 const residents=roster.map(models.prepare)
 const nursery=coves(water.life,mobile)
 pool.add(nursery.group)
 const glass=new T.Scene()
 const clear={value:null as T.Texture|null},unit={value:new T.Vector2()},dusk={value:0}
 for(const r of residents){
  if(r.item.k!==8){pool.add(r.obj);continue}
  // A transparent jelly does not write depth. Composite its bell after
  // scattering, testing each tendril against the opaque reef and fishes.
  const mat=r.obj.material as T.ShaderMaterial
  mat.depthTest=false
  mat.fragmentShader='uniform sampler2D scenery;uniform vec2 pixel;uniform float dusk;\n'+mat.fragmentShader.replace('void main(){',`void main(){
   if(gl_FragCoord.z>texture2D(scenery,gl_FragCoord.xy*pixel).r+.000001)discard;`).replace(
    'gl_FragColor=vec4(c,min(.98,alpha*pose.z));',
    `c+=vec3(.024,.069,.127)*(.5+dusk);
    gl_FragColor=vec4(c,min(.987,alpha*pose.z)*(1.-smoothstep(3.,14.,1./gl_FragCoord.w)));`)
  Object.assign(mat.uniforms,{scenery:clear,pixel:unit,dusk})
  glass.add(r.obj)
 }
 return {pool,residents,eggs:nursery.eggs,
  animate(t:number,camera:T.PerspectiveCamera,h:number){
   models.clock.value=t
   nursery.animate(t)
   const avoid=route(t)
   for(const r of residents)r.animate(t,camera,h,avoid)
  },
  transparent(renderer:T.WebGLRenderer,camera:T.PerspectiveCamera,map:T.Texture,step:T.Vector2,night:number){
   clear.value=map;unit.value.copy(step);dusk.value=night
   const before=renderer.autoClear
   try{renderer.autoClear=false;renderer.render(glass,camera)}
   finally{renderer.autoClear=before}
  },
  dispose(){
   nursery.dispose();pool.removeFromParent()
   for(const r of residents)r.dispose()
   models.dispose()
  }
 }
}
