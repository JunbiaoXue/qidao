import * as T from 'three'
import {sunlight} from './lagoon-skin.ts'
import type {Resident} from './lagoon-cast.ts'

// The stationary reef gets a larger map drawn once on entry. Only the animals
// are drawn here. Reuse their vertex programs, including the wave of a ray's
// wings, the turtle's strokes and the separate paired fins.
export function swimmersInSun(size:number){
 const scene=new T.Scene()
 const shadows=new T.WebGLRenderTarget(size,size,{depthBuffer:true,stencilBuffer:false})
 shadows.depthTexture=new T.DepthTexture(size,size,T.UnsignedIntType)
 const light=new T.OrthographicCamera(-7.14,7.14,7.14,-7.14,.1,27.1)
 const focus=new T.Vector3(0,1.48,-1.94)
 light.position.copy(focus).addScaledVector(sunlight,13.32)
 light.lookAt(focus);light.updateMatrixWorld()
 const align=new T.Matrix4().multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)
 const bodies:{obj:T.Mesh,shade:T.Mesh<T.BufferGeometry,T.ShaderMaterial>}[]=[]
 function reset(){
  for(const pair of bodies)pair.shade.material.dispose()
  bodies.length=0;scene.clear()
 }
 return {align,texture:shadows.depthTexture,
  reset,add(residents:Resident[]){
   reset()
   for(const {obj,item} of residents){
    if(item.k===8)continue
    const original=obj.material as T.ShaderMaterial
    const m=new T.ShaderMaterial({
     uniforms:original.uniforms,defines:{...original.defines},
     vertexShader:original.vertexShader,
     fragmentShader:'void main(){gl_FragColor=vec4(1.);}',
     colorWrite:false,side:T.DoubleSide
    })
    const shade=new T.Mesh(obj.geometry,m)
    scene.add(shade);bodies.push({obj,shade})
   }
  },
  render(renderer:T.WebGLRenderer){
   for(const {obj,shade} of bodies){
    shade.visible=obj.visible
    shade.position.copy(obj.position);shade.quaternion.copy(obj.quaternion);shade.scale.copy(obj.scale)
    shade.geometry=obj.geometry
   }
   renderer.setRenderTarget(shadows)
   renderer.render(scene,light)
  },
  dispose(){reset();shadows.dispose()}
 }
}
