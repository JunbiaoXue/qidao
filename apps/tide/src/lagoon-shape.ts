import * as T from 'three'

const {PI,cos,sin,sqrt,floor,imul,min,max}=Math
export const tau=2*PI
export type Triple=[number,number,number]
export const limit=(x:number,lo=0,hi=1)=>x<lo?lo:x>hi?hi:x
export const mix=(a:number,b:number,k:number)=>a+(b-a)*k
export function ease(a:number,b:number,x:number){
 const k=limit((x-a)/(b-a));return k*k*(3-2*k)
}
export function hash(x:number){
 x=imul(x^x>>>16,0x7feb352d);x=imul(x^x>>>15,0x846ca68b)
 return ((x^x>>>16)>>>0)/4294967296
}
export function random(seed:number){
 let n=seed
 return ()=>hash(n+=0x9e3779b9)
}

export function noise(x:number,y:number,z:number){
 const i=floor(x),j=floor(y),k=floor(z)
 let dx=x-i,dy=y-j,dz=z-k
 dx*=dx*(3-2*dx);dy*=dy*(3-2*dy);dz*=dz*(3-2*dz)
 const a=i+j*311+k*69773
 return mix(
  mix(mix(hash(a),hash(a+1),dx),mix(hash(a+311),hash(a+312),dx),dy),
  mix(mix(hash(a+69773),hash(a+69774),dx),mix(hash(a+70084),hash(a+70085),dx),dy),dz)
}
export function tint(a:number,b:number,k:number){
 k=limit(k)
 return (mix(a>>16,b>>16,k)<<16)|(mix((a>>8)&255,(b>>8)&255,k)<<8)|mix(a&255,b&255,k)
}

export const sand=0,limestone=1,lobe=2,shelf=3,antler=4,fan=5,vase=6,lash=7,kelp=8,shell=9,porites=10
// World coordinates are metres in the miniature. Each patch carries its own pigment,
// diffuse occlusion and soft tissue weight. Merge whole neighbourhoods, so the GPU
// can cull distant bommies yet draw an entire Acropora colony in a single call.
type Point=[number,number,number,number?,number?,number?,number?]
type Sample=(u:number,v:number)=>Point
type Coat=[number,number?,number?,number?]
type TubeSample=(u:number)=>[number,number,number,number]
export class Patch{
 points:number[]=[]
 rgb:number[]=[]
 tags:number[]=[]
 faces:number[]=[]
 pairs:number[]=[]
 grid(kind:number,c:number,n:number,m:number,fn:Sample,closed=true,poles=false){
  const start=this.points.length/3
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
   const [x,y,z,ao=1,flex=0,col=c,param=0]=fn(i/n,j/m)
   this.points.push(x,y,z)
   this.rgb.push(col>>16,col>>8&255,col&255)
   this.tags.push(kind,ao,flex,param)
   const a=start+i*(m+1)+j,b=a+m+1
   if(i<n&&j<m){
    if((i+j)%2===0)this.faces.push(a,b,a+1,a+1,b,b+1)
    else this.faces.push(a,b,b+1,a,b+1,a+1)
   }
   if(j===m&&closed)this.pairs.push(a,a-m)
   if(poles&&(i===0||i===n)&&j>0&&j<m)this.pairs.push(a,a-j)
  }
 }
 tube(kind:number,c:number,n:number,m:number,fn:TubeSample,coat?:(u:number,v:number)=>Coat){
  // Parallel-transport a ring along the centreline, without a twist at verticals.
  const p=new T.Vector3(),r=new T.Vector3(),q=new T.Vector3(),d=new T.Vector3()
  let w=0
  this.grid(kind,c,n,m,(u,v)=>{
   if(!v){
    const h=.002
    const [x,y,z,t]=fn(u),a=fn(max(0,u-h)),b=fn(min(1,u+h))
    p.set(x,y,z);w=t
    d.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize()
    if(!u)r.set(0,0,1)
    if(Math.abs(r.dot(d))>.998)r.set(0,1,0)
    q.crossVectors(d,r).normalize();r.crossVectors(q,d)
   }
   const [ao=1,flex=0,col=c,param=0]=coat?coat(u,v):[1]
   const a=w*cos(tau*v),b=w*sin(tau*v)
   return [p.x+a*r.x+b*q.x,p.y+a*r.y+b*q.y,p.z+a*r.z+b*q.z,ao,flex,col,param]
  })
 }
 build(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(this.points,3))
  g.setAttribute('pigment',new T.Uint8BufferAttribute(this.rgb,3,true))
  g.setAttribute('tag',new T.Float32BufferAttribute(this.tags,4))
  g.setIndex(this.faces);g.computeVertexNormals()
  const ns=g.getAttribute('normal')
  const a=new T.Vector3(),b=new T.Vector3()
  for(let k=0;k<this.pairs.length;k+=2){
   const i=this.pairs[k],j=this.pairs[k+1]
   a.fromBufferAttribute(ns,i);b.fromBufferAttribute(ns,j)
   a.add(b).normalize()
   ns.setXYZ(i,a.x,a.y,a.z);ns.setXYZ(j,a.x,a.y,a.z)
  }
  g.computeBoundingSphere();g.boundingSphere!.radius+=.14
  return g
 }
}
