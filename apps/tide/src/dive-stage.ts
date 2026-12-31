import * as T from 'three'
import type {Bearing} from './dive-guide.ts'
import type {Specimen} from './print-model.ts'
import {diveModel} from './dive-model.ts'
import {blueWater} from './blue.ts'
const {min,max,sin,cos,tan,PI,atan2,sqrt}=Math
const clamp=T.MathUtils.clamp
const init=()=>({x:0,y:0,z:0,yaw:0,pitch:0,span:1})
export const turn=(a:number,b:number)=>atan2(sin(b-a),cos(b-a))
export function cameraFit(k:number,width:number,height:number,subject:Bearing,young:boolean){
 const portrait=width<height*.87,thin=height<490
 const left=thin?0:portrait?.05:.021
 const top=thin?.095:portrait?(young?max(.204,186/height):.144):.095
 const bottom=thin?.205:portrait?max(.205,150/height):.208
 const ratio=width/height
 let stretch=k===3?1.1:k<5?1.34:k<8||k===18?1.68:k===19?1.297:k===13?1.57:1.015
 if(k===17)stretch=1.197
 // A lateral fish still has to fit when rotated onto its back.
 stretch=1+(stretch-1)*(1-.46*Math.abs(sin(subject.pitch)))
 const size=subject.span/min((1-top-bottom)*stretch,(1-2*left)*ratio)
 return {size,cy:.5*(bottom-top)*size}
}
export function diveStage(renderer:T.WebGLRenderer){
 const scene=new T.Scene(),turntable=new T.Group(),origin=new T.Group()
 const camera=new T.PerspectiveCamera(34,1,.02,32),distance=2.76
 camera.position.z=distance
 scene.add(turntable);turntable.add(origin)
 const sun={value:1},clock={value:0},light={value:1}
 const water=blueWater(renderer,clock,sun)
 scene.add(water.sky,water.plankton)
 let actor,subject:Specimen,age:number,lightSetting=0,tint=0
 const target=init(),bearing=init(),size=new T.Vector2()
 let frameTime=0,dirty=true,lastW=-1,lastH=-1
 const copy=(p:Bearing)=>{Object.assign(target,p)}
 const exposure=()=>Math.log2(target.span)
 function orient(t:number){
  const lerp=(v:number,z:number)=>v+(z-v)*t
  bearing.x=lerp(bearing.x,target.x)
  bearing.y=lerp(bearing.y,target.y)
  bearing.z=lerp(bearing.z,target.z)
  bearing.pitch=lerp(bearing.pitch,target.pitch)
  bearing.yaw+=turn(bearing.yaw,target.yaw)*t
  bearing.span=2**lerp(Math.log2(bearing.span),exposure())
  tint=lerp(tint,lightSetting)
  const noon=subject.k===8?.354:subject.k===17?.473:.736
  sun.value=noon-(noon-.131)*max(-tint,0)+(.71-noon)*max(tint,0)
  light.value=1-.48*max(0,-tint)-.08*max(0,tint)
  actor.move(age)
  origin.position.set(-bearing.x,-bearing.y,-bearing.z)
  turntable.rotation.set(bearing.pitch,bearing.yaw,0,'XYZ')
 }
 function focus(width:number,height:number,postcard=false){
  const {size,cy}=cameraFit(subject.k,width,height,bearing,subject.young)
  const frame=postcard?size*(width<height?.98:.89):size
  turntable.position.y=postcard?0:cy
  camera.aspect=width/height
  camera.zoom=distance*2*tan(camera.fov*PI/360)/frame
  camera.updateProjectionMatrix()
  water.paint(width,height,bearing.yaw,bearing.pitch,tint,postcard)
 }
 function setAge(time:number){age=time;dirty=true}
 function disposeBody(){
  if(actor){origin.remove(actor.obj);actor.dispose();actor=null}
 }
 // Read the actual 3D scene at a higher pixel count. Never resize the live
 // tank, touch its frame-rate controls or copy any UI into the photograph.
 function photograph(){
  renderer.getDrawingBufferSize(size)
  const side=min(3000,renderer.capabilities.maxTextureSize)
  const factor=min(side/max(size.x,size.y),sqrt(4550000/(size.x*size.y)))
  const w=max(1,Math.round(size.x*factor)),h=max(1,Math.round(size.y*factor))
  const dest=new T.WebGLRenderTarget(w,h,{samples:min(2,renderer.capabilities.maxSamples)})
  const saved=renderer.getRenderTarget()
  const raw=new Uint8Array(4*w*h)
  try{
   orient(0);focus(w,h,true)
   renderer.setRenderTarget(dest);renderer.render(scene,camera)
   renderer.readRenderTargetPixels(dest,0,0,w,h,raw)
  }finally{renderer.setRenderTarget(saved);dest.dispose();dirty=true}
  const sheet=document.createElement('canvas')
  sheet.width=w;sheet.height=h
  const pen=sheet.getContext('2d')!,pic=pen.createImageData(w,h)
  const stride=4*w
  for(let j=0;j<h;j++)pic.data.set(raw.subarray(j*stride,(j+1)*stride),(h-1-j)*stride)
  pen.putImageData(pic,0,0)
  return sheet
 }
 return {
  subject(item:Specimen,p:Bearing){
   disposeBody()
   subject=item
   actor=diveModel(item,clock,light);origin.add(actor.obj)
   copy(p);Object.assign(bearing,p);setAge(item.now);frameTime=0
  },
  setAge,photograph,
  pulse(){actor?.pulse?.();dirty=true},
  move(dx:number,dy:number){
   target.yaw+=dx
   target.pitch=clamp(target.pitch+dy,-1.571,1.571)
   frameTime=0
  },
  zoom(f:number){
   if(f>0&&Number.isFinite(f))target.span=clamp(target.span/f,.168,3)
   frameTime=0
  },
  view(p:Bearing,jump=false){
   copy(p);frameTime=0
   if(jump)Object.assign(bearing,p)
  },
  tone(v:number){lightSetting=v;frameTime=0},
  draw(dt:number,tempo:number){
   if(!actor)return
   renderer.getDrawingBufferSize(size)
   if(!(size.x>0&&size.y>0))return
   if(!dirty&&tempo===0&&frameTime>=.71&&lastW===size.x&&lastH===size.y)return
   lastW=size.x;lastH=size.y;frameTime+=dt
   clock.value+=dt*tempo
   orient(frameTime>=.71?1:1-Math.exp(-dt*11.51))
   focus(size.x,size.y);renderer.render(scene,camera)
   dirty=false
  },
  dispose(){disposeBody();scene.background=null;water.dispose()}
 }
}
