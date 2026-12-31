import * as T from 'three'
import {anatomy,vs,fs} from './lace.ts'
const vertex=`
attribute vec3 aux;
uniform float filmTime;
uniform vec4 pose;
#define actor modelMatrix
#define worldToScreen (projectionMatrix*viewMatrix)
`+vs
const fragment=`
uniform float skyLevel;
uniform vec4 pose;
`+fs.replace('eyePos.xyz-place', 'isOrthographic?vec3(0.,0.,1.):cameraPosition-place')

let close:T.BufferGeometry,far:T.BufferGeometry
function net(detail:boolean){
 if(detail)return close??=anatomy(false,true)
 return far??=anatomy(true,true)
}
export function makeJelly(f,clock,light){
 const phase=f.seed*2*Math.PI
 const u={filmTime:clock,pose:{value:new T.Vector4(0,phase,1,0)},skyLevel:light}
 const m=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms:u,side:T.DoubleSide,transparent:true,depthWrite:false})
 m.forceSinglePass=true
 const obj=new T.Mesh(net(f.L<=1),m)
 obj.scale.setScalar(f.L)
 return {obj,
  // The silhouette remains fixed during a detail change. Only the fine
  // tentacles and resolution of the umbrella and oral arms vary.
  quality(extent:number){
   if(extent>=173)obj.geometry=net(true)
   else if(extent<136&&f.L>1)obj.geometry=net(false)
  },
  pose(x,y,z,a,p,b){
   u.pose.value.x=b
   const t=clock.value
   obj.rotation.set(.27+.145*Math.sin(t*.62+phase),phase+.118*t,a+.08,'ZXY')
   obj.position.set(x,900-y,z)
   obj.renderOrder=600+Math.round(z)
  }}
}

// The thrusting edge of the bell can be far from the screen-space centre
// of the tentacles. Trace a tapered lower envelope in its rotated frame.
export function jellyHit(sx:number,sy:number,length:number,tilt:number){
 const ca=Math.cos(tilt),sa=Math.sin(tilt)
 const x=sx*ca-sy*sa,y=sx*sa+sy*ca
 const bell=Math.hypot(x/Math.max(18,.529*length),(y+.082*length)/Math.max(17,.4*length))
 if(y<=0)return bell
 const tail=Math.hypot((x-.127*y)/Math.max(15,length*.493-y*.209),Math.max(0,y-.315*length)/Math.max(16,length*.61))
 return Math.min(bell,.23+.77*tail)
}
