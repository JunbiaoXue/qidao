import {pellets,grain} from './feeding.ts'
import * as T from 'three'
// One point batch for live food particles, surface disturbances and the phosphorescent wake.
export function currents(scene,glow,px){
 const g=new T.BufferGeometry(),count=500
 const spots=new Float32Array(count*3),info=new Float32Array(count*3)
 const xyz=new T.BufferAttribute(spots,3).setUsage(T.DynamicDrawUsage)
 const attributes=new T.BufferAttribute(info,3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',xyz);g.setAttribute('stylePt',attributes)
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,uniforms:{px},
 vertexShader:`
 attribute vec3 stylePt;
 uniform float px;
 varying vec2 v;
 void main(){
  v=stylePt.yz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  gl_PointSize=max(2.,stylePt.x*px);
 }`,
 fragmentShader:`
 varying vec2 v;
 void main(){
  vec2 d=gl_PointCoord*2.-1.;
  float r=length(d);
  if(r>1.)discard;
  if(v.x<.5)gl_FragColor=vec4(vec3(.27,.92,1.)+max(0.,.57-r),v.y*(.4*pow(1.-r,2.)+.66*(1.-smoothstep(.03,.21,r))));
  else if(v.x<1.5)gl_FragColor=vec4(mix(vec3(1.,.914,.537),vec3(.83,.38,.102),smoothstep(-.43,.84,d.y)),v.y*(1.-smoothstep(.67,1.,r)));
  else gl_FragColor=vec4(vec3(.71,.95,1.),v.y*(1.-smoothstep(.005,.062,abs(r-.91))));
 }`})
 const dots=new T.Points(g,mat);dots.frustumCulled=false;dots.renderOrder=2100;scene.add(dots)
 return (tick,events,actors,data,eco)=>{
  let n=0
  const put=(x,y,d,k,a)=>{
   if(n>=count)return
   xyz.setXYZ(n,x,900-y,366);attributes.setXYZ(n++,d,k,a)
  }
  const t=tick/15
  for(const e of events){
   const age=Math.max(0,(tick-e.start)/15)
   if(tick>=e.expires)continue
   if(e.type==='feed'){
    for(let i=0;i<pellets;i++){
     const bite=e.bites.find(b=>b.i===i)
     if(bite&&tick>=bite.at)continue
     const {x,y}=grain(e,i,tick)
     put(x,y,5+i%4,1,Math.min(1,(e.expires-tick)/18))
    }
   }else if(age<1.6){
    for(let i=0;i<3;i++){
     const u=(age-.185*i)/1.13
     if(u>=0&&u<1)put(e.x,e.y,16+168*u,2,.65*(1-u))
    }
   }
   if(e.type==='tap'&&age<3.36)for(let i=0;i<(eco?28:63);i++){
    const a=i*2.39996,r=(1-Math.exp(-age*2.9))*(37+89*(i%13)/13)
    put(e.x+r*Math.cos(a),e.y+r*Math.sin(a)-age*9,12+18*(i%7)/7,0,(.35+glow.value)*Math.max(0,1-age*.3))
   }
  }
  if(glow.value>.01)actors.forEach(({obj},j)=>{
   if(!obj.visible)return
   const k=data[j].k
   if(k===17){
    for(let i=0;i<(eco?29:70);i++){
     const a=i*2.4+t*.03,r=12+Math.sqrt(i)*11
     put(obj.position.x+r*Math.cos(a)+12*Math.sin(t+i),900-obj.position.y+.58*r*Math.sin(a),10+i%23,0,glow.value*(.56+.42*Math.sin(t*1.74+i)))
    }
   }else if((k<5||k===9||k===10)&&(!eco||k>4)){
    for(let i=0;i<8;i++){
     const u=(t*.56+i*.125)%1,d=obj.scale.x*(.34+.6*u)
     put(obj.position.x-d*Math.cos(obj.rotation.y),900-obj.position.y+Math.sin(i*2.4+t)*u*26,9+i%7,0,glow.value*.68*(1-u))
    }
   }
  })
  g.setDrawRange(0,n);dots.visible=n>0
  if(n){attributes.needsUpdate=true;xyz.needsUpdate=true}
 }
}
// Project each swimmer onto the channel, with penumbra increasing with height.
export function reefFloor(scene,clock,light){
 const count=52,geometry=new T.PlaneGeometry(1,1)
 const softness=new T.InstancedBufferAttribute(new Float32Array(count),1)
 geometry.setAttribute('strength',softness)
 const shadow=new T.InstancedMesh(geometry,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{daylight:light},
 vertexShader:`attribute float strength;varying vec2 v;varying float alpha;
 void main(){v=uv;alpha=strength;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 v;varying float alpha;uniform float daylight;
 void main(){vec2 d=2.*v-1.;float k=max(0.,1.-dot(d,d));gl_FragColor=vec4(.003,.048,.09,alpha*k*k*daylight);}`}),count)
 shadow.frustumCulled=false;shadow.renderOrder=-50;scene.add(shadow)
 const M=new T.Matrix4()
 return (actors,data,level)=>{
  let i=0
  actors.forEach(({obj},j)=>{
   const k=data[j].k
   if(!obj.visible||k===8||k===11||k===13||k===17||i>=count)return
   const {x,y,z}=obj.position,L=obj.scale.x
   if(k>=12){
    M.makeScale(L*1.44,L*(k===15?.69:.44),1).setPosition(x,y-L*(k===15?.063:.212),-578)
    softness.setX(i,.58)
   }else{
    if((level===0&&k<9)||(level===1&&k>=5&&k<8))return
    const floor=Math.min(207,Math.max(39,114-.33*z))
    const distance=Math.max(0,y-floor),bias=Math.min(1,distance/600)
    const px=x+(x-527)*.00022*distance
    if(px<400||px>1260||distance>692)return
    const edge=Math.max(0,Math.min(1,(px-400)/200,(1260-px)/200))
    const span=L*(1.44+.93*bias)
    M.makeScale(span*(.55+.45*Math.abs(Math.cos(obj.rotation.y))),L*((k===10?.76:.31)+.43*bias),1)
    M.setPosition(px,Math.min(floor,y-L*.14),-579)
    softness.setX(i,edge*(.29-.225*bias))
   }
   shadow.setMatrixAt(i++,M)
  })
  shadow.count=i;shadow.instanceMatrix.needsUpdate=true;softness.needsUpdate=true
 }
}
