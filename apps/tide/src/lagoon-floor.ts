import * as T from 'three'
import {random,limit,ease,mix,tau,noise,tint,sand,limestone,shell,Patch,type Triple} from './lagoon-shape.ts'
const {abs,cos,sin,hypot,sqrt,min,max,pow,exp,PI}=Math

export type Rock=[number,number,number,number,number,number,number?]
export const towers:Rock[]=[
 [-3.59,.254,1.64,1.93,.798,1.632],[-4.271,.932,1.331,1.715,1.12,1.265],[-3.41,.365,3.63,1.44,.52,1.52],
 [-2.227,.166,2.39,.811,.356,.887],[-4.08,-.04,-.565,1.62,1.21,1.207],
 [3.63,.517,1.03,1.814,.908,1.714],[2.499,.276,1.967,1.02,.478,.876],
 [4.194,1.232,.26,1.17,1.12,1.263],[3.871,.26,3.52,1.912,.68,1.743],
 [2.43,.092,-.298,.873,.612,1.179],[4.78,.66,-1.492,1.866,1.19,1.882],
 [-3.325,.49,-3.677,1.94,1.129,1.675],[-2.465,.152,-2.56,1.464,.66,.924],
 [-3.651,1.04,-5.22,1.004,1.77,1.361],[-5.221,1.123,-3.58,1.43,2.39,2.13],
 [-2.033,.096,-4.26,1.81,.427,1.054],[2.42,.434,-3.51,1.12,.92,1.19],
 [4.246,.12,-3.497,2.163,1.61,1.026],[3.665,.783,-5.002,1.564,1.335,1.479],
 [6.841,.743,-4.892,1.633,1.612,1.521],[-5.4,.61,5.61,1.921,1.735,1.48],
 [-4.559,.297,8.318,2.242,1.283,2.481],[4.434,.545,7.57,2.184,1.848,1.864],
 [-1.847,.318,-8.916,1.891,1.14,2.761],[3.515,.564,-9.114,2.121,1.43,2.686],
 [-2.11,1.683,-8.832,1.629,1.495,1.92],[3.944,2.261,-9.231,1.653,1.824,2.14],
 [-1.169,3.012,-9.03,1.913,1.3,1.968],[3.013,3.487,-9.381,1.716,1.42,1.71],
 [.844,3.871,-9.46,2.474,1.116,1.722],[-1.573,4.12,-9.327,1.439,.736,1.339],
 [-4.61,.812,-8.228,1.917,2.138,1.58],[5.145,.211,-11.86,2.272,1.813,1.91],
 [1.167,.241,-12.886,1.07,.774,.982],[-4.767,1.033,-14.112,2.87,2.38,2.82],
 [9.44,.412,.841,1.787,1.613,1.972],[8.522,.629,-7.251,2.614,1.241,1.739],
 [7.613,-.181,-1.913,2.686,.734,1.838]
]
export function ripple(x:number,z:number){
 return z*.144+.021*sin(3*x+2.361*z)+.038*sin(x*1.63-z)+.006*sin(z*4.1-6.4*x)
}
export function height(x:number,z:number){
 const wave=sin(27*tau*ripple(x,z))
 return -.049+.101*sin(x*.76+z*.318)+.051*sin(1.317*z-1.123*x)+.114*(noise(.4*x,2,.4*z)-.42)+.013*wave+.17*ease(5,12,hypot(x,z))
}
const palettes=[0x828885,0x957e68,0x746967,0x83726c,0x887d80,0x8a7c67]
function rock(p:Patch,params:Rock,rng:()=>number,d:number){
 const [x,y,z,w,h,r,shade]=params,seed=rng()*38.6
 const c=shade??palettes[Math.floor(rng()*palettes.length)]
 const flat=.42+rng()*.326,roll=(rng()-.5)*.61,shear=(rng()-.5)*.313
 const crust=tint(0xca866e,0xa99b7c,rng()),m=max(4,Math.round(d*1.54))
 p.grid(limestone,c,d,m,(u,v)=>{
  const t=PI*(u-.5),a=tau*v
  const sy=sin(t),sx=cos(t)*cos(a),sz=cos(t)*sin(a)
  const q=1/(.001+pow(abs(sx)**(2/flat)+abs(sy)**(2/flat)+abs(sz)**(2/flat),flat*.5))
  const b=noise(1.77*sx+seed,1.77*sy,1.77*sz)-.5
  const k=noise(4.07*sx,3.27*sy+seed,4.4*sz)-.5
  const l=noise(8.79*sx,7*sy,8.9*sz+seed)-.5
  const fac=.96*q+.389*b+.214*k+.129*l
  const px=fac*sx,py=(sy*fac+.027*sin(13*sy+3*k))*.95,pz=fac*sz
  const col=tint(c,crust,.14+.34*py+.43*k)
  return [x+w*(px*cos(roll)-pz*sin(roll)+py*shear),y+h*py,z+r*(px*sin(roll)+pz*cos(roll)),.77+.19*sy+.24*b+.22*l,0,col,seed*.121]
 },true,true)
}
export function fillFloor(place:(piece:Patch)=>void){
 const rng=random(741901)
 const bed=new Patch()
 bed.grid(sand,0xe4c797,152,176,(u,v)=>{
  const f=(q:number,r:number)=>q*(r+1.7*q*q)
  const x=f(2*u-1,8.67)+.079*sin(32*v),z=f(2*v-1,10.111)-1.183
  const y=height(x,z)
  return [x,y,z,1,0,tint(0xcbb488,0xffefcc,.36+.346*noise(x,2.6,z)+y*.44)]
 },false)
 // Extend far below the close sand sampler. An overlap hides the perimeter.
 bed.grid(sand,0xd3bf9d,64,64,(u,v)=>{
  const x=65*(u-.5),z=65*(v-.5)
  const d=Math.max(abs(x)/10,abs(z+1.183)/11.5)
  return [x,-.411+.315*ease(.81,.99,d)+.42*ease(1,1.25,d)+.21*sin(x*.82)*cos(z*.62)*ease(.96,1.7,d),z]
 },false)
 place(bed)
 for(let a=0;a<towers.length;a+=3){
  const p=new Patch()
  for(let j=a;j<min(a+3,towers.length);j++){
   const item=towers[j]
   const [x,y,z,w,h,r]=item
   const d=Math.max(.5,1-.041*(hypot(x,z)-4))
   rock(p,item,rng,Math.round(21*d))
   const s=5+Math.floor(5*rng())
   for(let k=0;k<s;k++){
    const t=tau*rng(),m=(.114+rng()*.25),py=rng()*1.71-.871
    const f=.891*sqrt(1-py*py)
    rock(p,[x+f*w*cos(t),y+h*py,z+f*r*sin(t),m*w,(.55+rng()*.61)*m*h,r*m],rng,Math.round(d*9))
   }
  }
  place(p)
 }
 for(let a=0;a<12;a++){
  const p=new Patch()
  for(let j=0;j<15;j++){
   const t=tau*(a+rng())/12
   const d=10.4+rng()*13.1+4.7*abs(sin(t)),w=1+rng()*2.97,h=1.34+3.61*rng()
   const x=d*cos(t),z=d*sin(t)
   rock(p,[x,.037,z,w,h,w*(.67+rng()*.54)],rng,8)
   if(j%2===0)rock(p,[x+w*.34,h*.76,z-w*.235,w*.75,.714+rng()*.67,w*.69],rng,6)
  }
  place(p)
 }
 for(let j=0;j<6;j++){
  const p=new Patch()
  for(let k=0;k<142;k++){
   const x=rng()*7.6-3.577,z=j*2.9-9.76+rng()*2.93
   const a=1-ease(.11,2.1,abs(x-.32*sin(z*.85)))
   if(rng()<a*.43)continue
   const w=(.01+.196*pow(rng(),3))*(1-.91*a)
   rock(p,[x,height(x,z),z,w,w*(.4+rng()*.47),w*(.77+rng()*.27),tint(0x746059,0xf9e7cd,rng())],rng,w>.11?5:3)
  }
  place(p)
 }
}
