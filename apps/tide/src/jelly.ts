import * as T from 'three'
import {Surface} from './fish.ts'
const {sin,cos,pow,sqrt,PI}=Math,tau=PI*2
function jelly(){
 const g=new Surface()
 g.grid(36,14,0,(u,v)=>{
  const theta=u*tau,a=v*1.7,r=.45*sin(a)*(1+.019*cos(16*theta)*v*v)
  return [r*cos(theta),.33*cos(a)+.022*sin(16*theta)*v**5,r*sin(theta)]
 })
 for(let i=0;i<4;i++){
  const t=i*PI*.5+.26
  g.grid(17,4,1,(u,v)=>{
   const a=u*tau,r=.118+(.095+.021*cos(tau*v))*sin(a)
   const x=r*cos(t)+.076*cos(a)*sin(t),z=r*sin(t)-.076*cos(a)*cos(t)
   return [x,.179+.036*cos(a)+v*.02,z]
  })
  g.grid(24,4,2,(u,v)=>{
   const r=.048+.14*u+.027*sin(u*13+i)
   return [cos(t)*r+(v-.5)*(.145-.079*u)*sin(u*14+t),.085-u*(.75+.23*cos(t*3))+.061*sin(v*9+u*18)*u,r*sin(t)+.029*sin(u*23+v*8)]
  })
 }
 for(let i=0;i<19;i++){
  const a=i*tau/19,r=.41+.012*sin(i*4.2)
  g.grid(14,1,3,(u,v)=>[r*cos(a)*(1-.48*u)+(.5-v)*(.012-.009*u),-.026-u*(.42+.79*(.5+.5*sin(i*7.45))),r*sin(a)*(1-.48*u),u,a])
 }
 return g.finish()
}
const vertex=`
attribute vec3 aux;
varying vec3 A,N;
uniform float beat,t;
void main(){
 A=aux;vec3 p=position;
 float j=max(0.,-p.y);
 float s=sin(beat-1.2*position.y);
 p.xz*=.92+.122*s;
 p.y*=1.-s*.113;
 p.y+=.045*s;
 if(aux.x>1.5){
 p.x+=j*(.098*sin(2.4*t-6.*j+position.z*5.)+.127*sin(t+j)+.06*sin(t*2.+aux.z));
 p.z+=j*.055*cos(t*1.8+position.x*6.-j*6.);
 }
 N=normalize(normalMatrix*normal);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`
const fragment=`
varying vec3 A,N;
uniform float daylight,beat;
void main(){
 float a=A.y,b=A.z;
 vec3 col=vec3(.84,.81,1.);float alpha=.34;
 if(A.x<.5){
 float edge=max(0.,1.-abs(normalize(N).z));
 float rim=edge*edge;
 float noct=smoothstep(.14,.298,1.-daylight);
 float crown=pow(.5+.5*cos(25.13274*a+.3*sin(beat)),6.)*pow(max(0.,sin(3.14159*b)),2.);
 float halo=smoothstep(.68,1.,b)*(.6+.4*sin(beat-5.*b));
 float veins=pow(.5+.5*cos(100.53*a+sin(3.14159*b)*1.3),24.);
 alpha=.126+.62*rim+.122*veins+.186*pow(b,12.);
 col=mix(vec3(.94,.59,.94),vec3(.73,.98,1.),rim+.52*(1.-b));
 col+=.17*veins+.061*crown;
 col+=vec3(.061,.259,.208)*noct*(.58+halo);
 alpha+=.056*crown+.16*noct*halo;
 }else if(A.x<1.5){alpha=.28;col=vec3(1.,.60,.885);}
 else if(A.x<2.5){alpha=(.44-.23*a)*(.72+.28*cos(a*25.+b*5.));}
 else{alpha=.55-.4*a;col=vec3(.72,.93,.999);}
 gl_FragColor=vec4(col+vec3(.03,.59,.81)*(1.-daylight),alpha*(1.+(1.-daylight)*1.2));
}`
let geo
export function makeJelly(f,clock,light){
 geo??=jelly()
 const u={t:clock,beat:{value:0},daylight:light}
 const m=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms:u,side:T.DoubleSide,transparent:true,depthWrite:false})
 m.forceSinglePass=true
 const obj=new T.Mesh(geo,m)
 obj.scale.setScalar(f.L)
 return {obj,pose(x,y,z,a,p,b){
  u.beat.value=b;obj.rotation.set(.18*sin(clock.value*.4+f.seed),f.seed+.124*clock.value,a+.08)
  obj.position.set(x,900-y,z);obj.renderOrder=600+Math.round(z)
 }}
}
