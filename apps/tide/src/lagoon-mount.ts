import type {BufferGeometry} from 'three'
import {limit} from './lagoon-shape.ts'

// Project the irregular rock meshes once. A colony attaches to the actual
// crown, not the enclosing ellipsoid. No ray casts in the animation loop.
export function crown(blocks:BufferGeometry[]){
 const n=640,s=32,ox=n/2,oz=n/2+3*s
 const cells=new Float32Array(n*n).fill(-2)
 for(const g of blocks){
  const coords=g.getAttribute('position').array
  const ids=g.index!.array
  for(let j=0;j<ids.length;j+=3){
   const a=3*ids[j],b=3*ids[j+1],c=3*ids[j+2]
   const x=ox+coords[a]*s,z=oz+coords[a+2]*s
   const u=ox+coords[b]*s,v=oz+coords[b+2]*s
   const m=ox+coords[c]*s,h=oz+coords[c+2]*s
   const bottom=Math.max(0,Math.ceil(Math.min(z,v,h))),top=Math.min(n-1,Math.floor(Math.max(z,v,h)))
   if(bottom>top)continue
   const left=Math.max(0,Math.ceil(Math.min(x,u,m))),right=Math.min(n-1,Math.floor(Math.max(x,u,m)))
   if(left>right)continue
   const A=u-x,B=m-x,C=v-z,D=h-z,det=A*D-B*C
   if(!det)continue
   const q=coords[a+1],r=coords[b+1]-q,t=coords[c+1]-q
   for(let k=bottom;k<=top;k++)for(let l=left;l<=right;l++){
    const da=(D*(l-x)-B*(k-z))/det,db=(A*(k-z)-C*(l-x))/det
    if(da>=0&&db>=0&&da+db<=1){
     const i=k*n+l
     cells[i]=Math.max(cells[i],q+da*r+db*t)
    }
   }
  }
 }
 return (x:number,z:number)=>cells[limit(Math.round(oz+z*s),0,n-1)*n+limit(Math.round(ox+x*s),0,n-1)]
}
