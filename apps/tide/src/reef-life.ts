import {closest,visibleFish,pellets,wantsFood,type Bite} from './feeding.ts'
import type {Fish,World} from './world.ts'
const {cos,sin,atan2,hypot,PI,abs,max,min,pow}=Math
const tau=PI*2
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
export const hz=15
export const reef=[
 // kind, x, y, depth, size, phase
 [9,825,222,82,224,.15],[10,856,574,55,246,.73],
 [11,1419,653,253,78,.78],
 [12,1194,747,145,134,.57],
 [13,391,686,234,69,.33],
 [14,683,830,271,87,.63],
 [15,548,825,269,86,.25],[15,1121,842,278,72,.77],
 [16,310,654,215,138,.25],[16,1338,656,259,129,.71],
 [17,642,650,52,106,.26]
]
export function resident(i:number,t:number):Fish{
 const [k,x,y,z,L,seed]=reef[i]
 const f={id:96+i,k,x,y,z,L,seed,p:-1,a:0,pitch:0,turn:0,beat:0,v:0,off:seed*tau,bx:x,by:y,bz:z}
 swim(f,t)
 return f
}
export function swim(f:Fish,t:number){
 const {k,bx,by,bz,off:q}=f
 let x=bx,y=by,z=bz,heading=0,pitch=0,bank=0,pulse=t+q,speed=0
 if(k===9||k===10){
  const turtle=k===9,rate=turtle?.048:.065,u=t*rate+q,r=turtle?616:540
  x+=r*sin(u);z+=(turtle?87:69)*cos(u)
  const up=turtle?pow(max(0,cos(t*.052+2.48)),6):0
  y+=turtle?87*sin(u*1.56+1.6)-123*up:86*sin(1.7*u)+23*cos(u*3.3)
  y=clamp(y,turtle?60:398,turtle?330:680)
  const dx=r*rate*cos(u),dz=-(turtle?87:69)*rate*sin(u)
  heading=atan2(dz,dx)
  const dy=turtle?87*rate*1.56*cos(u*1.56+1.6)+38*pow(up,.83)*sin(t*.052+2.48):86*rate*1.7*cos(1.7*u)-23*rate*3.3*sin(u*3.3)
  pitch=clamp(atan2(dy,13+hypot(dx,dz)),-.42,.42)
  if(y<=60)pitch=-.05
  pulse=(turtle?1.69:2.13)*t+q+.55*sin(.65*t)
  bank=(turtle?.40:.43)+.17*sin(1.2*u)+.12*cos(.271*t)
  speed=hypot(dx,dz,dy)
 }else if(k===11){
  const lift=pow(max(0,sin(t*.26+q)),2)
  x+=4*sin(t*.85+q)+16*lift*cos(q+t*.33);y-=17*lift+4*cos(.76*t);z+=6*sin(.5*t+q)
  heading=(bx<800?0:PI)+.18*cos(.48*t+q);pitch=.11*cos(.57*t+q);pulse=9*t+q
 }else if(k===12){
  const out=.5+.5*cos(.129*t+q)
  x-=188*out;y+=21*out+5*sin(.68*t);z+=22*out
  bank=out;heading=.15*sin(.21*t);pitch=.077*cos(t*.55);pulse=t*1.75
 }else if(k===13){
  const u=t*.46+q,v=.5+.5*sin(t*.63+3*q)
  x+=28*sin(u)+10*cos(.8*t);y+=3*cos(u)+4*sin(.8*t)-50*v**7
  pitch=.18*cos(t+q);heading=(bx<800?0:PI)+.35*cos(u*.7);pulse=t*8+q
 }else if(k===14){
  const u=t*.108+q
  x+=55*sin(u);y+=7*sin(u*2.);heading=atan2(-.11*sin(u),cos(u))
  bank=shellStage(u);pulse=9*u*5+.5*sin(4*u);speed=abs(cos(u))*6
 }else if(k===15){
  x+=21*cos(.021*t+q);y+=10*sin(.031*t+q);pitch=.44*sin(.014*t+q)+q
  pulse=.34*t+q
 }else if(k===16){pulse=1.56*t+q;pitch=.024*sin(.9*t+q)}
 else{
  x+=66*sin(t*.051+q);y+=50*cos(t*.048+q)+26*sin(.086*t);pulse=t*.88+q
 }
 Object.assign(f,{x,y,z,a:heading,pitch,turn:bank,beat:pulse%tau,v:speed})
}
function shellStage(u:number){
 // The crab changes between two shells while stopped near either end of its path.
 const progress=clamp((.19-abs(cos(u)))/.16,0,1)
 return progress===0?0:(sin(u)<0?-1:1)*progress
}
export type Touch={type:'feed'|'tap',x:number,y:number,start:number,expires:number,ids:number[],serial:number,bites?:Bite[]}
export function disturb(w:World,type:'feed'|'tap',x:number,y:number,tier=1){
 const r=type==='feed'?640:400
 if(type==='feed'){x=clamp(x,66,1534);y=clamp(y,79,692)}
 // A hungry fish notices food from farther away, but a nearby curious fish
 // still gets a chance. Ignore fish hidden in the initiating viewer's profile.
 const feeding=type==='feed'
 const ids=w.animals.filter((f,i)=>feeding?visibleFish(f,i,tier)&&wantsFood(f,w):f.k<=7)
  .map(f=>{
   const traits=w.eco?.fish?.[f.id]
   const dist=hypot(f.x-x,f.y-y)
   const s=w.behavior?.[f.id]
   // Returning to a familiar spot helps a fish notice the next feed. Hunger,
   // distance, visibility and the maximum number of visitors still apply.
   const familiar=feeding&&s?.foodMemory?s.foodMemory*max(0,1-hypot(s.foodX-x,s.foodY-y)/213):0
   const priority=feeding?dist/(.72+.57*(traits?.hunger??.55)+.11*(traits?.curiosity??.5)+.32*familiar):dist
   return {id:f.id,dist,priority}
  })
  .sort((a,b)=>a.priority-b.priority)
  .filter(({dist},i)=>dist<r||i<4)
  .slice(0,feeding?8:26).map(a=>a.id)
 const ev:Touch={type,x,y,start:w.tick,expires:w.tick+(type==='feed'?330:55),ids,serial:++w.serial}
 if(feeding)ev.bites=[]
 else for(const f of w.animals){
  // The immediate startle can reach a distant school. Lasting avoidance is
  // limited to individuals that were close enough to feel this particular tap.
  const s=w.behavior?.[f.id]
  if(!s||!ids.includes(f.id))continue
  const proximity=1-hypot(f.x-x,f.y-y)/298
  if(proximity<=0)continue
  const alarm=(.91-.41*(w.eco?.fish?.[f.id]?.bold??.5))*proximity
  if(!s.foodMemory&&!s.fearMemory)s.memoryAt=w.eco?.lastUpdate??0
  if(s.fearMemory&&hypot(x-s.fearX,y-s.fearY)<144){
   s.fearMemory+=alarm*(1-s.fearMemory)
   s.fearX+=.35*(x-s.fearX);s.fearY+=.35*(y-s.fearY)
  }else if(alarm>s.fearMemory*.74){
   s.fearX=x;s.fearY=y;s.fearMemory=alarm
  }
 }
 w.events=w.events.filter(e=>type==='feed'||e.type!=='tap').concat(ev)
 return ev
}
export function react(f:Fish,w:World,t:number,dx:number,dy:number,dz:number){
 let boost=0,urgency=0
 const eTap=w.events.find(e=>e.type==='tap'&&e.ids.includes(f.id))
 const startled=eTap&&w.tick-eTap.start<hz
 const feeding=!startled&&wantsFood(f,w)?w.events.filter(e=>e.type==='feed'&&e.ids.includes(f.id)&&e.bites?.length<pellets):[]
 const target=feeding.sort((a,b)=>hypot(f.x-a.x,f.y-a.y)-hypot(f.x-b.x,f.y-b.y))[0]
 for(const e of [target,eTap]){
  if(!e)continue
  const age=(w.tick-e.start)/hz
  if(e.type==='feed'){
   const g=closest(e,f,w.tick)
   if(!g)continue
   const u=clamp(age*2.6,0,1)*clamp((22-age)/2,0,1)
   const len=f.L*(1+f.z*.00085),dist=hypot(g.x-f.x,g.y-f.y),near=dist<len*1.1
   const lead=near?.23:.87
   const tx=g.x+.56*sin(t*.8+f.off),ty=g.y+lead*7
   dx=dx*(1-u)+(tx-f.x)*u*2.1
   dy=dy*(1-u)+(ty-f.y)*u*2.43
   dz=dz*(1-u)+(g.z-f.z)*u*(near?.42:1.24)
   const appetite=clamp(.72+(w.eco?.fish?.[f.id]?.hunger??.55)*.70,.77,1.18)
   boost=u*clamp((dist-len*.44)/101,0,1.65)*appetite;urgency=u
  }else{
   const u=clamp(1-age/3.6,0,1)**2,rx=f.x-e.x,ry=f.y-e.y,r=max(8,hypot(rx,ry))
   const alarm=(1.27-.5*(w.eco?.fish?.[f.id]?.bold??.5))*u
   dx+=rx/r*315*alarm;dy+=ry/r*215*alarm;dz-=105*alarm
   boost+=alarm*2.75;urgency=max(urgency,u)
  }
 }
 return [dx,dy,dz,boost,urgency]
}
