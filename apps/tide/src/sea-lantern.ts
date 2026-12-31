// A magnified interpretation of the same single Noctiluca as the ink
// plate, using a furrowed three-dimensional envelope. Local light effects
// belong to this lens alone. Dimensions/response times are illustrative.
import * as T from 'three'
import {Surface} from './fish.ts'
const {sin,cos,PI,sqrt,max,exp}=Math,tau=2*PI
function frame(x:number,y:number,z:number){
 const cut=exp(-38*((y+.153)**2+.41*z*z))*max(0,x)**2
 const size=.31*(1-.294*cut+.012*cos(5*y+3*x)+.008*sin(4*x-8*z))
 return new T.Vector3(size*x,size*(1+.094*x)*y,size*.907*z)
}
function cell(seed:number){
 const s=new Surface()
 let key=(7748*seed+746)>>>0
 const random=()=>((key=(Math.imul(1664525,key)+1013904223)>>>0)/4294967296)
 function drop(point:T.Vector3,r:number,id:number,steps=6){
  s.grid(steps,Math.round(steps*1.5),id,(u,v)=>{
   const a=u*PI,b=tau*v
   return [point.x+r*cos(a),point.y+r*sin(a)*sin(b),point.z+r*sin(a)*cos(b)]
  })
 }
 const centre=new T.Vector3(.114,-.026,.031)
 // Slightly bowed threads converge off centre. Work in xyz throughout so
 // looking around reveals the depth of the distribution.
 for(let j=0;j<127;j++){
  const a=j*2.39996,b=2*(j+.5)/127-1,f=sqrt(1-b*b)
  const edge=frame(cos(a)*f,sin(a)*f,b)
  const n=new T.Vector3(cos(6.4*a),sin(1.8*j),sin(2.86*a)).normalize()
  const w=.00048+.00147*random()**3
  s.grid(28,1,2,(u,v)=>{
   const p=centre.clone().lerp(edge,u)
   p.addScaledVector(n,(v-.5)*w+.011*sin(PI*u)*sin(11.*u+a)+.028*sin(PI*u))
   p.z+=.015*sin(u*tau)*b
   return [...p.toArray(),u,j]
  })
 }
 for(let j=0;j<429;j++){
  const a=tau*random(),b=random()*2-1,f=sqrt(1-b*b)
  const p=frame(cos(a)*f,sin(a)*f,b).multiplyScalar(.995-.76*random()**3)
  drop(p,.00133+.00417*random()**3,j%8===0?4:3,4)
 }
 for(let j=0;j<18;j++){
  const a=tau*random(),b=random()*2-1,f=sqrt(1-b*b)
  const p=frame(cos(a)*f,sin(a)*f,b).multiplyScalar(.37+.49*random())
  drop(p,.009+.021*random(),5,9)
 }
 drop(centre,.031,6,19);drop(centre,.047,5,23)
 s.grid(136,14,7,(u,v)=>{
  const a=v*tau,r=.0158*(1-u**.755)+.00093
  return [.151+.52*u,-.041-.124*u+.078*u*sin(7.*u)+cos(a)*r,.017+.071*u*sin(9.*u)+sin(a)*r]
 })
 s.grid(126,5,8,(u,v)=>{
  const a=v*tau,r=.00102*(1-.8*u)
  return [.207+.35*u,-.039+.182*u-.044*sin(11.*u)+r*sin(a),.035*cos(10*u)+r*cos(a)]
 })
 s.grid(121,88,0,(u,v)=>{
  const a=u*tau,b=PI*v
  return frame(cos(a)*sin(b),sin(a)*sin(b),cos(b)).toArray()
 })
 return s.finish()
}
const vertexShader=`
 attribute vec3 aux;
 varying vec3 n,p,region;
 uniform float t;
 void main(){
  region=aux;vec3 w=position;
  if(aux.x>6.5){
   float l=aux.y;
   w.y+=.09*l*l*sin(l*10.-t*2.51+7.*aux.x);
   w.z+=.12*l*l*cos(l*9.-t*2.47);
  }
  w.xy+=.006*vec2(sin(8.*w.y+2.*t),cos(7.*w.x+1.66*t));
  n=normalize(normalMatrix*normal);
  p=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);
 }`
const fragmentShader=`
 varying vec3 n,p,region;
 uniform float t,start,day;
 void main(){
  vec3 N=normalize(n);
  if(N.z<.0)N=-N;
  float rim=pow(1.-abs(N.z),2.4);
  float spot=pow(max(.0,dot(N,normalize(vec3(-.23,.56,.93)))),51.);
  float wave=sin(74.*p.x+121.*p.z)*cos(161.*p.y+87.*p.z);
  float f=t-start-abs(p.x-.142)*.41;
  float wake=smoothstep(.0,.133,f)*exp(-1.714*max(f,0.));
  float spark=wake+.097+.11*(.5+.5*cos(3.*t-p.z*22.+p.x*39.));
  float u=region.y;
  vec3 cold=vec3(.28,.927,1.);
  vec3 ice=vec3(.91,1.,.916);
  vec3 sky=vec3(.055,.523,.969);
  vec3 amber=vec3(.982,.724,.303);
  int part=int(region.x+.5);
  vec3 c=mix(cold,ice,rim+.47*spot);
  float a=.31+.55*rim;
  if(part==0){
   a=.085+.653*rim+.263*spot+.115*spark+.03*wave;
   c=mix(vec3(.027,.51,.467),cold,.271+rim)+.15*spot+.069*wave;
   c+=.27*pow(.5+.5*cos(N.z*61.),3.)*rim;
  }else if(part==2){
   c=mix(ice,sky,u*.714+.14*wave);
   a=(.633-.295*u)*(.68+.22*cos(region.z*2.39996));
  }else if(part==3){
   a=.59+.2*rim+.075*wave;
   c=mix(cold,ice,spot+.18*wave);
  }else if(part==4){
   c=amber+.41*rim;
   a=.619+.12*wave+.26*spot;
  }else if(part==5){
   c+=.24*spot;
   a=.059+.56*rim+.57*spot;
  }else if(part==6){
   c=mix(amber,ice,.238+.24*wave+.46*rim);
   a=.942;
  }else{
   c=mix(ice,sky,.26+.174*wave)*(.9+.14*cos(u*676.));
   a=.519+.3*rim;
  }
  c*=.85+.15*day;
  c+=spark*(cold+.51*sky)*1.62;
  gl_FragColor=vec4(c,min(1.,a*(1.+spark+.37*wake)));
 }`
export function lantern(seed:number,clock,light){
 const uniforms={t:clock,day:light,start:{value:-9}}
 const m=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,transparent:true,depthWrite:false,side:T.DoubleSide})
 m.forceSinglePass=true
 const obj=new T.Mesh(cell(seed),m)
 obj.renderOrder=300;obj.frustumCulled=false
 return {obj,move(){obj.rotation.set(.069*cos(clock.value),.12*sin(.913*clock.value),.051*cos(.81*clock.value))},
  pulse(){uniforms.start.value=clock.value-.064},
  dispose(){obj.geometry.dispose();m.dispose()}}
}
