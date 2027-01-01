import * as T from 'three'
import {crown} from './lagoon-mount.ts'
import {garden} from './lagoon-bank.ts'
import {swimmersInSun} from './lagoon-penumbra.ts'
import {suspended} from './lagoon-dust.ts'
import {silver} from './lagoon-silver.ts'
import {school,type Catch,type LagoonWater} from './lagoon-cast.ts'
import {blue} from './lagoon-blue.ts'
import {Patch,type Triple} from './lagoon-shape.ts'
import {fillFloor} from './lagoon-floor.ts'
import {waves,plank} from './lagoon-grain.ts'
import {hide,sunlight} from './lagoon-skin.ts'

export type Shot={eye:Triple,to:Triple,fov:number,bank?:number}
export const landing:Shot={eye:[.074,1.464,5.691],to:[-.166,1.978,-.533],fov:54}

export function terrain(mobile=false){
 const chunks:T.BufferGeometry[]=[]
 const place=(piece:Patch)=>chunks.push(piece.build())
 fillFloor(place)
 garden(place,crown(chunks),mobile)
 return chunks
}

function target(size:number,samples=0){
 const b=new T.WebGLRenderTarget(size,size,{depthBuffer:true,stencilBuffer:false,samples})
 b.depthTexture=new T.DepthTexture(size,size,T.UnsignedIntType)
 return b
}
export function lagoonScene(renderer:T.WebGLRenderer,mobile=false){
 const reef=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.031,57)
 const light=new T.OrthographicCamera(-12,12,12,-12,.1,42)
 const start=new T.Vector3(0,.28,-2.23)
 light.position.copy(start).addScaledVector(sunlight,21)
 light.lookAt(start);light.updateMatrixWorld()
 const blank=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide})
 const time={value:0},noise=plank(),surface=waves(),skin=hide(noise,time)
 const chunks=terrain(mobile)
 for(const g of chunks)reef.add(new T.Mesh(g,skin))
 const side=mobile?1024:2048
 const atlas=target(side),frame=target(2)
 const post=blue(),{all}=post
 all.ripple.value=surface
 all.shade.value=atlas.depthTexture
 all.shadowPx.value=1/side
 all.atlas.value.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)
 all.frame.value=frame.texture
 all.dist.value=frame.depthTexture
 const shadows=swimmersInSun(mobile?512:1024)
 all.course.value.copy(shadows.align);all.castShadow.value=shadows.texture
 const specks=suspended(frame.depthTexture!,all.unit.value,all.clip.value,mobile)
 let stream:ReturnType<typeof silver>|null=null
 let casts:ReturnType<typeof school>|null=null
 function stock(water:LagoonWater,data:Catch[]){
  const next=school(water,data,mobile)
  stream?.dispose()
  stream=silver(water,mobile)
  reef.add(stream.group)
  casts?.dispose()
  casts=next
  reef.add(next.pool)
  shadows.add(next.residents)
  return next
 }
 let needShade=true
 function chart(){
  reef.overrideMaterial=blank
  if(stream)stream.group.visible=false
  if(casts)casts.pool.visible=false
  renderer.setRenderTarget(atlas)
  try{renderer.render(reef,light);needShade=false}
  finally{reef.overrideMaterial=null;if(casts)casts.pool.visible=true;if(stream)stream.group.visible=true}
 }
 function pose(shot:Shot,width:number,height:number){
  camera.position.fromArray(shot.eye)
  camera.lookAt(...shot.to)
  if(shot.bank)camera.rotateZ(shot.bank)
  camera.aspect=width/height;camera.fov=shot.fov
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
 }
 function arrange(t:number,h:number){
  stream?.animate(t)
  casts?.animate(t,camera,h)
 }
 function render(t:number,width:number,height:number,dusk=0){
  const last=renderer.getRenderTarget()
  try{
   time.value=all.time.value=t
   all.dusk.value=dusk
   if(needShade)chart()
   arrange(t,height)
   shadows.render(renderer)
   frame.setSize(width,height)
   renderer.setRenderTarget(frame)
   renderer.render(reef,camera)
   all.eye.value.copy(camera.position)
   all.sky.value.copy(camera.matrixWorld).setPosition(0,0,0).multiply(camera.projectionMatrixInverse)
   all.unit.value.set(1/width,1/height)
   all.clip.value.set(camera.near,1-camera.near/camera.far)
   renderer.setRenderTarget(last)
   post.render(renderer)
   casts?.transparent(renderer,camera,frame.depthTexture!,all.unit.value,dusk)
   specks.render(renderer,camera,t,dusk)
  }finally{renderer.setRenderTarget(last)}
 }
 return {camera,reef,chunks,render,pose,all,stock,arrange,get cast(){return casts},get stream(){return stream},dispose(){
  stream?.dispose();casts?.dispose()
  for(const g of chunks)g.dispose()
  shadows.dispose();specks.dispose();post.dispose();blank.dispose();atlas.dispose();frame.dispose();skin.dispose();noise.dispose();surface.dispose()
 }}
}
