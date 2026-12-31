import * as T from 'three'
import {contact,sampleShoal,shoal} from './shoal.ts'
import type {FoodWeb} from './foodweb.ts'

const {min,max,hypot}=Math
export const duration=21
const origin=55.31
const direction=1
const smooth=(s:number)=>{const x=min(1,max(0,s));return x*x*(3-2*x)}
const fade=(a:number,b:number,f:number)=>a+(b-a)*f

export function pursuitTime(frame:number){
 const s=min(duration,max(0,frame))
 const slow=s>=5.6&&s<14.4
 const time=s<5.6?s*.375-.3:s<14.4?contact+(s-12.4)*.1:2.68+(s-14.4)*.375
 const phase=time<.46?'尾随鱼群':time<1.8?'从下方接近':time<2.18?'惊动外缘':time<contact?'鱼群分流':time<2.79?'一瞬交会':time<3.81?'猎鱼转向':'重新聚群'
 return {time,slow,phase}
}

// Cache the paths of 16 minnows and one hunter as tapered ribbons. A
// uniform clips the trace at the playhead, including reverse scrubbing.
function ribbons(web:FoodWeb){
 const pos:number[]=[],stamp:number[]=[],indices:number[]=[]
 const steps=450,dt=.015
 const streams=Array.from({length:17},()=>[] as [number,number,number][])
 for(let i=0;i<=steps;i++){
  const t=-1.3+i*dt
  sampleShoal(origin+t,t,direction,web.forage,web.hunters,2,(id,x,y)=>{
   streams[id+1].push([x,900-y,t])
  })
 }
 streams.forEach((stream,i)=>{
  const width=i===0?.76:i===1?.53:.39
  const gold=i===0?1:i===1?.5:0
  for(let k=0;k<stream.length;k++){
   const [x,y,t]=stream[k],p=stream[max(0,k-1)],q=stream[min(stream.length-1,k+1)]
   const dx=q[0]-p[0],dy=q[1]-p[1],m=width/max(.001,hypot(dx,dy)),n=pos.length/3
   pos.push(x+dy*m,y-dx*m,40,x-dy*m,y+dx*m,40)
   stamp.push(t,gold,-1,t,gold,1)
   if(k)indices.push(n-2,n-1,n,n,n-1,n+1)
  }
 })
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geom.setAttribute('trace',new T.Float32BufferAttribute(stamp,3))
 geom.setIndex(indices)
 const cursor={value:0}
 const material=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,
  uniforms:{cursor},
  vertexShader:`
  attribute vec3 trace;
  varying vec3 trail;
  void main(){trail=trace;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,
  fragmentShader:`
  varying vec3 trail;uniform float cursor;
  void main(){
   float age=cursor-trail.x;
   if(age<.0||age>1.41)discard;
   vec3 signal=trail.y>.8?vec3(1.,.789,.19):trail.y>.25?vec3(1.):vec3(.34,.98,.966);
   float alpha=(1.-smoothstep(.04,1.4,age))*(1.-smoothstep(.56,1.,abs(trail.z)));
   alpha*=.63+.37*max(0.,cos(48.*trail.x));
   gl_FragColor=vec4(signal,alpha);
  }
  `})
 material.forceSinglePass=true
 const mesh=new T.Mesh(geom,material)
 mesh.renderOrder=3;mesh.visible=false
 return {mesh,cursor,dispose(){material.dispose();geom.dispose()}}
}

export function pursuit(group:T.Group,light:any,snapshot:FoodWeb){
 const web={...snapshot}
 const pod=shoal(group,light),paths=ribbons(web)
 pod.sync({web},0,true)
 group.add(paths.mesh)
 let overview=false,trace=false
 return {
  toggleAngle(){overview=!overview;return overview},
  toggleTrail(){trace=!trace;paths.mesh.visible=trace;return trace},
  dispose(){
   pod.dispose();group.remove(paths.mesh);paths.dispose()
  },
  frame(s:number,width:number,height:number,scale:number){
   const {time:t,slow,phase}=pursuitTime(s)
   pod.pose(origin+t,t,direction,2)
   paths.cursor.value=t
   const hunter=pod.focus('hunter')!,mean=pod.focus('school')!
   const approach=smooth((s-1.13)/3.2),retreat=smooth((s-13.6)/5.1)
   const px=hunter.x+23,py=hunter.y-6
   const panoramic=overview?1:retreat
   // The opening glides from a close portrait to the edge of the school.
   const shotW=fade(161,295,approach)-127*smooth((s-4.25)/6.12)
   const shotH=fade(83,159,approach)-65*smooth((s-4.25)/6.12)
   const w=fade(shotW,411+Math.abs(hunter.x-mean.x),panoramic)
   const h=fade(shotH,239+Math.abs(hunter.y-mean.y),panoramic)
   const clearance=min(.75,max(.36,1-237/height))
   const z=max(1,min(12,width/(w*scale),height*clearance/(h*scale)))
   const aim=approach*(1-smooth((s-4.6)/6.45))
   const x=fade(px+40*aim,mixMid(hunter.x,mean.x),panoramic)
   const y=fade(py-14*aim,mixMid(hunter.y,mean.y),panoramic)+min(36,height*.051)/(scale*z)
   const caption=slow?'1/10× 慢镜':'3/8× 慢镜'
   const note=t<1.81?'留意蓝背上闪过的银光和逐渐加快的摆尾。':t<contact?'靠近猎鱼的几尾先转身，惊动了更远的鱼。':
    t<2.84?'只有掉队的那一尾，留在猎鱼正前方。':'看两股银鳞绕过猎鱼，在它身后重新合拢。'
   return {x,y,z,phase,caption,note:trace?'金色是猎鱼，白色是落单的小鱼，青色是鱼群。':note}
  }
 }
}
const mixMid=(a:number,b:number)=>.41*a+.59*b
