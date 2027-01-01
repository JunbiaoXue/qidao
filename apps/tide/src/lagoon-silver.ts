import * as T from 'three'
import {dartMesh} from './dart.ts'
import {specimen} from './print-model.ts'
import type {LagoonWater} from './lagoon-cast.ts'
import {ease,tau,limit,mix,type Triple} from './lagoon-shape.ts'

const {abs,PI,sin,cos,exp,atan2,hypot,max,min,sqrt,floor}=Math
function course(a:Triple[]){
 return new T.CatmullRomCurve3(a.map(v=>new T.Vector3(...v)),true,'centripetal')
}
const blue=course([
 [.498,1.962,1.372],[-.516,2.061,1.416],[-.786,2.241,.412],
 [-.531,2.368,-1.321],[.474,2.554,-3.542],[1.088,2.265,-5.14],
 [.462,1.773,-6.756],[.904,1.304,-8.561],[1.447,1.424,-10.812],
 [.78,1.78,-11.466],[.421,1.268,-9.931],[1.161,1.687,-7.897],
 [1.089,2.081,-6.04],[.481,2.752,-4.551],[-.321,3.073,-2.11],
 [.472,2.736,-.295],[1.095,2.364,1.126]
])
const ribbon=course([
 [.538,2.385,-.363],[-.47,2.496,-.876],[-.797,2.646,-1.553],
 [-.214,2.538,-2.432],[.385,2.531,-3.527],[.583,2.45,-4.885],
 [.826,2.016,-6.177],[.817,1.375,-7.536],[1.085,1.228,-9.454],
 [.971,1.683,-11.04],[.368,1.458,-10.79],[.696,1.38,-9.18],
 [.811,1.567,-7.335],[.618,2.143,-5.085],[.031,2.569,-3.137],
 [.752,2.648,-1.952],[1.102,2.632,-1.188]
])
export const transit=35.36
const cycle=(t:number)=>t/transit-floor(t/transit)
const pathAxis=new T.Vector3(),aft=new T.Vector3(),fore=new T.Vector3(),hunter=new T.Vector3()
export function strike(t:number,out=new T.Vector3()){
 const f=cycle(t)
 return blue.getPoint(f,out)
}
type Dart={p:T.Vector3,a:number,pitch:number,beat:number,l:number,effort:number}
export function pupil(i:number):Dart{
 return {p:new T.Vector3(),a:0,pitch:0,beat:0,l:i<0?.369:.083+.035*(.5+.5*sin(i*147.72)),effort:0}
}
// Carry a quasi-uniform shell of fish along a bending current. Turns travel
// down the school head to tail. The inside/outside streams see the passing
// predator at different instants. No capture or feeding is booked here.
const packetTime=(t:number,lag:number,q:number)=>cycle(t-2.18*lag+.117*sin(3*q+t))
export function drift(t:number,i:number,n:number,out:T.Vector3,threat:T.Vector3){
 const q=i*2.39996,side=i%2?1:-1
 const lag=(i+.5)/n-.5
 const rad=sqrt(1-3.71*lag*lag)*sqrt(.08+.92*(.5+.5*sin(i*7.93)))
 const phase=packetTime(t,lag,q)
 ribbon.getPoint(phase,out)
 const fold=ease(5.4,7.82,-out.z)
 const breadth=1.-.618*fold
 const left=.386*cos(q)+.163*sin(1.73*t+q)
 out.x+=breadth*(left*rad+.118*sin(.92*t+q)*lag)
 out.y+=breadth*.352*sin(q)*rad+.054*sin(1.391*t+q+.086*i)
 out.z+=.149*cos(q+.964*t)
 const dx=out.x-threat.x,dy=out.y-threat.y,dz=out.z-threat.z
 const near=exp(-1.47*(dx*dx+dy*dy+dz*dz))
 const along=.66*near*breadth
 const heading=sin(q+.148*i)
 out.x+=along*(left+.311*dx+.213*side)
 out.y+=along*(.516*heading+.332*dy)
 out.z+=.376*near*dz
 // Commit to a side before reaching the hunter's spine. A purely radial
 // shove at the centreline would flip a silver fish to the opposite bank
 // in a single frame. Stay low on the return as blue climbs out of the arch.
 const station=cycle(t)*blue.points.length
 const exit=ease(10.6,11.42,station)*(1-ease(14.6,15.8,station))
 const corridor=ease(.82,.18,hypot(out.x-threat.x,out.z-threat.z))
 const rise=.165+.054*abs(heading)+.032*rad
 const split=heading<0?min(-rise,out.y-threat.y):max(rise,out.y-threat.y)
 const leave=min(-rise,out.y-threat.y)
 out.y=mix(out.y,threat.y+mix(split,leave,exit),corridor)
 return near
}
export function shoalPose(at:number,i:number,n:number,d=pupil(i)){
 const h=i<0?.093:.106
 let effort=0
 if(i<0){
  strike(at,d.p);strike(at-h,aft);strike(at+h,fore)
  effort=limit(aft.distanceTo(fore)/(h*2)*.66)
 }else{
  drift(at-h,i,n,aft,strike(at-h,hunter))
  drift(at+h,i,n,fore,strike(at+h,hunter))
  effort=drift(at,i,n,d.p,strike(at,hunter))
 }
 const dx=fore.x-aft.x,dz=fore.z-aft.z
 if(i>=0){
  ribbon.getTangent(packetTime(at,(i+.5)/n-.5,i*2.39996),pathAxis)
  const u=.421*h
  d.a=atan2(dz+pathAxis.z*u,dx+pathAxis.x*u)
 }else d.a=atan2(dz,dx)
 d.pitch=limit(atan2(fore.y-aft.y,hypot(dx,dz)),-.88,.88)
 d.beat=at*(i<0?8.19:13.62)+i*1.51+.67*sin(3.092*at+1.197*i)
 d.effort=effort
 return d
}
const away=new T.Vector3(),jerk=new T.Vector3(),centre=new T.Vector3(),forward=new T.Vector3()
export function flight(t:number,fish:Dart[]){
 const n=fish.length
 for(let i=0;i<n;i++)shoalPose(t,i,n,fish[i])
 strike(t,centre)
 forward.copy(strike(t+.054,fore)).sub(strike(t-.054,aft)).normalize()
 // Repel nearby neighbours and preserve a narrow corridor around the
 // hunter. Revisit after a separation, so an outside fish cannot push its
 // neighbour directly back under the dart's snout.
 for(let pass=0;pass<4;pass++){
  // A fish can yield some of its preferred space in a crowd. Cap the
  // first two impulses at close range, then enforce only body clearance.
  // Projecting to full spacing on every pass snaps near-crossings apart.
  const crowded=pass>=2
  for(let i=0;i<n;i++){
   const f=fish[i]
   for(let j=0;j<i;j++){
    const g=fish[j]
    const target=(crowded?.184:.326)*(f.l+g.l)
    const dx=f.p.x-g.p.x
    if(abs(dx)>target)continue
    const dy=f.p.y-g.p.y,dz=f.p.z-g.p.z
    const dd=dx*dx+dy*dy+dz*dz
    if(dd>=target*target)continue
    const floorSq=crowded?1e-12:.43*target*target
    const s=(crowded?.508:.34)*(target/sqrt(max(floorSq,dd))-1.)
    jerk.set(s*dx,s*dy,s*dz)
    f.p.add(jerk);g.p.sub(jerk)
   }
   away.subVectors(f.p,centre)
   const a=limit(away.dot(forward),-.151,.19)
   away.addScaledVector(forward,-a)
   const radius=.117+.021*cos(tau*a/.52)
   const d=away.lengthSq()
   if(d<radius*radius)f.p.addScaledVector(away,radius/sqrt(max(.000001,d))-1)
  }
 }
 return fish
}
function schoolPart(item:ReturnType<typeof specimen>,n:number){
 const boss=item?.k===18
 const z=new T.InstancedBufferAttribute(new Float32Array(n),1)
 const bundle=dartMesh({value:1},n,boss?2:1,z)
 const {school,mesh,uniforms,coords,swim}=bundle
 const members=Array.from({length:n},(_,i)=>pupil(boss?-1:i))
 mesh.instanceCount=n
 school.renderOrder=1
 return {item,members,school,animate(t:number){
  uniforms.time.value=t
  uniforms.gape.value=boss?.83*exp(-(((cycle(t)*17-4.022)*8.1)**2)):0
  if(boss)shoalPose(t,-1,1,members[0])
  else flight(t,members)
  for(let i=0;i<n;i++){
   const {p,l,a,pitch,beat,effort}=members[i]
   coords.setXYZW(i,p.x,p.y,l,pitch)
   swim.setXYZW(i,a,beat,boss?1:0,effort)
   z.setX(i,p.z)
  }
  z.needsUpdate=coords.needsUpdate=swim.needsUpdate=true
 },dispose(){
  school.removeFromParent();school.material.dispose();mesh.dispose()
 }}
}

export function silver(water:LagoonWater,mobile:boolean){
 const n=Math.round((mobile?33:66)*(.618+limit(water.web?.forage??.61)))
 const group=new T.Group()
 const pair=[schoolPart(specimen(water,null,null,'hunter'),1),schoolPart(specimen(water,null,null,'school'),n)]
 for(const p of pair)group.add(p.school)
 return {group,pair,animate(t:number){for(const p of pair)p.animate(t)},dispose(){
  for(const p of pair)p.dispose()
  group.removeFromParent()
 }}
}
