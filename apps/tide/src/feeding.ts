import type {Fish,World} from './world.ts'
import type {Touch} from './reef-life.ts'
const {sin,cos,max,min,hypot}=Math
export const pellets=18
export const population=[18,29,48]
const diet=[1,3,5,14,16,17,37,53]
export function visibleFish(f:{id:number,k:number},index:number,tier:number){
 return tier===2||tier===1&&index<29||tier===0&&(f.k<=7?diet.includes(f.id):[93,96,97,98,99,100,101,102,104,106].includes(f.id))
}
export type Bite={i:number,by:number,at:number}
export function grain(e:Touch,i:number,tick:number){
 const age=max(0,(tick-e.start)/15)
 const angle=i*2.39996+e.serial*1.07
 const r=Math.sqrt(i+.9)*(4.4+min(age,5)*2.1)
 const x=min(1567,max(33,e.x+cos(angle)*r+sin(age*.66+i)*min(17,age)))
 const y=min(743,e.y-14+age*(6.3+(i%5)*.57))+sin(angle)*r*.64
 return {x,y,z:96+38*cos(angle*3.1)}
}
const jaw=[-.060,-.028,-.012,-.079,-.055,.011,.012,.006]
// The same forward axis, muzzle lift and perspective scale as the fish mesh.
export function mouth(f:Fish){
 const scale=f.L*(1+f.z*.00085),a=f.a,p=f.pitch
 const forward=scale*(.5*cos(p)+jaw[f.k]*sin(p))
 return {x:f.x+forward*cos(a),y:f.y+scale*(.5*sin(p)-jaw[f.k]*cos(p)),z:f.z+forward*sin(a)}
}
export function closest(e:Touch,f:Fish,tick:number){
 const m=mouth(f)
 let best=Infinity,food=null
 for(let i=0;i<pellets;i++){
  if(e.bites?.some(b=>b.i===i))continue
  const g=grain(e,i,tick)
  const cost=hypot(g.x-m.x,g.y-m.y,.14*(g.z-m.z))
  if(cost<best){best=cost;food={...g,i,d:cost,xy:hypot(g.x-m.x,g.y-m.y)}}
 }
 return food
}
export function wantsFood(f:Fish,w:World){
 return f.k<=7 && (w.eco?.fish?.[f.id]?.hunger??1)>.055
}
export function eat(w:World){
 const bites=[]
 for(const e of w.events){
  if(e.type!=='feed'||!e.bites||e.bites.length===pellets)continue
  for(const f of w.animals){
   if(!wantsFood(f,w)||!e.ids.includes(f.id))continue
   if(w.events.some(d=>d.bites?.some(b=>b.by===f.id&&w.tick-b.at<6)))continue
   const g=closest(e,f,w.tick)
   if(!g||g.xy>7+f.L*.058||g.d>15+f.L*.055)continue
   const bite={i:g.i,by:f.id,at:w.tick}
   e.bites.push(bite);bites.push({serial:e.serial,bite})
   if(e.bites.length===pellets){e.expires=Math.min(e.expires,w.tick+13);break}
  }
 }
 return bites
}
