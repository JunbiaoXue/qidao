import type {Fish} from './world.ts'
const {sin,cos}=Math

// Use the same velocities for every fish in a tick. Keep scratch data
// out of snapshots, deriving it entirely from the persisted pose.
type Motion={x:number,y:number,z:number,length:number}
const buffer=new WeakMap<Fish[],Motion[]>()
export function neighbors(fish:Fish[]){
 let table=buffer.get(fish)
 if(!table){table=[];buffer.set(fish,table)}
 for(const f of fish){
  if(f.k>7)continue
  const v=table[f.id]??={x:0,y:0,z:0,length:0}
  const speed=f.v*cos(f.pitch)
  v.x=cos(f.a)*speed;v.y=sin(f.pitch)*f.v;v.z=sin(f.a)*speed
  v.length=f.L*(1+.00085*f.z)
 }
 return table
}

// A bend travels down each school. Formation stretches and opens as
// the current changes. Bigger individual cruisers explore independently.
export function shoalFlow(f:Fish,t:number,rest:number){
 if(f.k<5){
  const phase=f.off+t*(.083+.037*f.seed)
  return {x:45*sin(phase),y:26*cos(phase*.86+f.id),z:16*sin(phase*1.33),coast:0}
 }
 const stream=t*(.129+.019*(f.k-5))+f.p*1.79
 const arc=stream+f.bx*.0065
 const ease=1-rest*.43
 const spread=.18*sin(.79*stream)+.21*rest
 return {
  coast:Math.max(0,sin(2.2*arc+.23*f.off)-.65)*(f.k===5?1.16:f.k===6?.87:.64),
  x:f.bx*spread+ease*(43*cos(arc)+19*sin(.63*stream+f.off)),
  y:f.by*(.21-spread)+ease*(44*sin(arc)+13*sin(1.63*stream+f.off)),
  z:19*cos(arc*1.42)+11*cos(.81*stream+f.off)
 }
}
