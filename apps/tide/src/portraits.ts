import * as T from 'three'
import {makeFish} from './fish.ts'
import {larvalAge} from './fry.ts'
import {growth} from './nursery.ts'
import type {Genes} from './traits.ts'

// Render a small, fixed pose of the actual model only when its album opens.
// Use a temporary render target so the main canvas never changes size.
export function portraitStudio(renderer){
 const cache=new Map<string,string>()
 const w=240,h=132,rgba=new Uint8Array(w*h*4)
 const sc=new T.Scene(),cam=new T.OrthographicCamera(-.64,.64,.352,-.352,.1,2500)
 cam.position.z=1500
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 const ctx=canvas.getContext('2d')!,image=ctx.createImageData(w,h)
 return (f,marking:number,young=false,genes:Genes|undefined=f.genes,now?:number)=>{
  // Keep thumbnails keyed to the same development as the life clock.
  const seen=young&&now!=null&&f.grown>f.born&&f.mature>f.grown
  const stage=seen?larvalAge(f,now):1
  const youth=seen?Math.min(1,Math.max(0,(1-growth(f,now))/.77)):young?.74:0
  const growing=stage<1
  // A slot can become occupied by a different fish while an older family
  // still uses its archived portrait. Include all visible inherited traits.
  const key=[f.k,f.uid??f.id,marking,Math.round(400*youth),Math.round(400*stage),genes?.hue,genes?.density,genes?.build,genes?.rare].join('/')
  if(cache.has(key))return cache.get(key)
  const target=new T.WebGLRenderTarget(w,h,{samples:2})
  const actor=makeFish({k:f.k,L:1,seed:marking,marking,genes,growing},{value:1.1},{value:1})
  const last=renderer.getRenderTarget(),color=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha()
  try{
   actor.pose(0,900,127,0,0,.32,0,.23)
   actor.obj.material.uniforms.youth.value=youth
   if(growing)actor.obj.material.uniforms.fingerling.value=stage
   actor.obj.position.y=f.k===3?-.08:0
   actor.obj.scale.setScalar((f.k===3 ? .88 : 1.04)/(1+.18*Math.max(0,(genes?.build??.5)-.5)))
   sc.add(actor.obj);renderer.setRenderTarget(target);renderer.setClearColor(0,0)
   renderer.render(sc,cam);renderer.readRenderTargetPixels(target,0,0,w,h,rgba)
   for(let j=0;j<h;j++)image.data.set(rgba.subarray(4*w*j,4*w*(j+1)),(h-1-j)*w*4)
   ctx.putImageData(image,0,0)
   const url=canvas.toDataURL()
   if(cache.size>=64)cache.delete(cache.keys().next().value)
   cache.set(key,url);return url
  }finally{
   sc.remove(actor.obj);actor.obj.material.dispose()
   renderer.setRenderTarget(last);renderer.setClearColor(color,alpha);target.dispose()
  }
 }
}
