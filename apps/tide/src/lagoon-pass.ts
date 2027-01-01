import * as T from 'three'
import {idle,swim} from './lagoon-current.ts'
import {ease,mix} from './lagoon-shape.ts'
import type {Swimmer} from './lagoon-cast.ts'
const {sin,cos,floor,sqrt,abs,max,min}=Math

// At a crossing solve short overlapping stretches on an absolute timeline. Each closest pass deforms a whole arc,
// not a single frame. This keeps a paused shot identical on a slow phone
// and when revisiting a second of the guided swim.
const hz=7,section=6*hz,wing=11,halo=wing*2+3
const count=section+halo*2+1
type Span={x:number,y:number,z:number,r:number}
type Path={body:Swimmer,levels:Float64Array,rings:Span[][]}
function forecast(body:Swimmer,start:number):Path{
 const {k,idx,length:L}=body
 const levels=new Float64Array(count*3),rings:Span[][]=[]
 const pose=idle()
 const bodyHeight=k===3?.219:k===0||k===4?.197:k===1||k===2?.194:.127
 const shape=k===9?[[0,.0,.0,.311],[.392,.047,0,.149],[.172,-.038,-.392,.218],[.172,-.038,.392,.218]]:
  k===8?[[0,0,0,.442],[0,-.461,0,.264]]:
  [[.041,0,0,bodyHeight],[-.213,0,0,bodyHeight*.742],[.273,0,0,.827*bodyHeight],[-.41,0,0,.081]]
 if(k<5)shape.push([.027,k===3?.232:.158,0,.113],[.03,-.16,0,.084])
 for(let j=0;j<count;j++){
  const {a,p,pitch,bank}=swim(k,idx,(start+j)/hz,L,pose)
  const tx=cos(a),tz=sin(a),ct=cos(pitch),st=sin(pitch)
  const s:Span[]=[]
  for(const [u,v,w,r] of shape){
   const roll=(k===9?-.72:-.271)*bank
   const dy=v*cos(roll)-w*sin(roll),dz=w*cos(roll)+v*sin(roll)
   const q=(u*ct-dy*st)*L
   s.push({x:p.x+q*tx-dz*tz*L,y:p.y+L*(u*st+dy*ct),z:p.z+q*tz+dz*tx*L,r:L*r+.0126})
  }
  rings.push(s)
 }
 return {body,levels,rings}
}
const dirs:T.Vector3[]=[]
for(let j=0;j<18;j++){
 const y=(j+.5)/9-1,r=sqrt(1-y*y)
 const v=new T.Vector3(r*cos(j*2.39996),y,r*sin(j*2.39996))
 dirs.push(v,v.clone().negate())
}
const best=new T.Vector3()
function yieldRoom(a:Path,b:Path,j:number){
 const x=a.rings[j],y=b.rings[j]
 const ka=a.body.k,kb=b.body.k
 if(ka>=8&&kb>=8)return
 const range=.763*(a.body.length+b.body.length)+.06
 const A=a.levels,B=b.levels,q=j*3
 const dx=A[q]-B[q],dy=A[q+1]-B[q+1],dz=A[q+2]-B[q+2]
 const gx=x[0].x-y[0].x+dx,gy=x[0].y-y[0].y+dy,gz=x[0].z-y[0].z+dz
 if(abs(gx)>range||abs(gz)>range||abs(gy)>range)return
 const hits:number[]=[]
 let danger=0
 for(const f of x)for(const g of y){
  const r=f.r+g.r
  const ax=f.x-g.x+dx,ay=f.y-g.y+dy,az=f.z-g.z+dz
  const dist=ax*ax+ay*ay+az*az,margin=r*r-dist
  if(margin>0)danger++
  if(dist<(r+.268)**2)hits.push(ax,ay,az,margin)
 }
 if(!danger)return
 const s1=a.rings[j-1][0],s2=a.rings[j+1][0],s3=b.rings[j-1][0],s4=b.rings[j+1][0]
 const vx=s2.x-s1.x-s4.x+s3.x,vy=s2.y-s1.y-s4.y+s3.y,vz=s2.z-s1.z-s4.z+s3.z
 const norm=1/sqrt(vx*vx+vy*vy+vz*vz+.00005)
 let cost=Infinity
 // For each possible sidestep, find how far to travel to leave the union
 // of all inflated body spheres. Moving across a path is cheaper than a
 // stop or a chase. Keep a consistent passing side as neighbours approach.
 for(const d of dirs){
  let edge=0
  for(let n=0;n<2;n++)for(let k=0;k<hits.length;k+=4){
   const w=hits[k]*d.x+hits[k+1]*d.y+hits[k+2]*d.z
   const gap=w*w+hits[k+3]
   if(gap<=0)continue
   const h=sqrt(gap)
   if(-w-h<=edge+.024)edge=max(edge,h-w)
  }
  const axial=abs(vx*d.x+vy*d.y+vz*d.z)*norm
  const outside=max(0.,d.x*dx+d.y*dy+d.z*dz)
  const penalty=(edge+.034)*(1.+2.81*axial*axial+.271*abs(d.x))+.57*outside
  if(penalty<cost){cost=penalty;best.copy(d).multiplyScalar(edge+.018)}
 }
 const share=ka>=8?0:kb>=8?1:b.body.length/(a.body.length+b.body.length)
 const width=ka===2||kb===2?7:ka===9||kb===9?11:9
 for(let s=max(-width,1-j);s<=min(width,count-j-2);s++){
  const t=(j+s)*3,gain=ease(1,0,abs(s/width))
  const pa=share*gain,pb=(1-share)*gain
  A[t]+=best.x*pa;A[t+1]+=best.y*pa;A[t+2]+=best.z*pa
  B[t]-=best.x*pb;B[t+1]-=best.y*pb;B[t+2]-=best.z*pb
 }
}

export function passages(roster:Swimmer[]){
 const members=roster.filter(a=>a.k<=9&&!a.juvenile)
 const store=new Map<number,Float64Array[]>()
 function solve(n:number){
  const paths=members.map(item=>forecast(item,n*section-halo))
  for(let lap=0;lap<3;lap++){
   for(let m=1;m<count-1;m++){
    const j=lap%2?count-1-m:m
    for(let a=0;a<paths.length;a++)for(let b=0;b<a;b++)yieldRoom(paths[a],paths[b],j)
   }
  }
  const all=paths.map(a=>a.levels)
  store.set(n,all)
  if(store.size>4)for(const k of store.keys())if(abs(k-n)>1)store.delete(k)
  return all
 }
 function at(n:number){return store.get(n)||solve(n)}
 function interpolate(v:Float64Array,x:number,m:number){
  const j=floor(x)*3+m,u=x-floor(x)
  const a=v[j],b=v[j+3],p=.5*(b-v[j-3]),q=.5*(v[j+6]-a)
  return a+u*(p+u*(3*(b-a)-2*p-q+u*(2*(a-b)+p+q)))
 }
 const index=new Map(members.map((a,i)=>[a.slot,i]))
 return function sample(t:number){
  const n=floor(t*hz/section),start=n*section
  const r=t*hz-start
  const f=at(n),g=r>section-wing?at(n+1):null
  const blend=ease(section-wing,section,r)
  return function offset(id:number,dt:number,out:T.Vector3){
   const i=index.get(id)
   if(i==null)return out.set(0,0,0)
   const x=r+halo+dt*hz
   for(let m=0;m<3;m++){
    const a=interpolate(f[i],x,m)
    out.setComponent(m,g?mix(a,interpolate(g[i],x-section,m),blend):a)
   }
   return out
  }
 }
}
