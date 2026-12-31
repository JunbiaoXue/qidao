import * as T from 'three'
import {dartMesh} from './dart.ts'

// The snapshot owns the captures. A fresh increment authorizes one short,
// shared chase. The slow-motion player has a separate clock and geometry.
export function chaseWindow(last:any,eco:any){
 const w=eco.web
 return !!last&&w.since===last.since&&w.captures>last.captures&&
  w.lastCatch<=eco.lastUpdate&&eco.lastUpdate-w.lastCatch<=20
}
const {min,max,sin,cos,PI,atan2,hypot,tanh}=Math
const unit=(n:number)=>min(1,max(0,n))
const ease=(n:number)=>{const u=unit(n);return u*u*(3-2*u)}
const mix=(a:number,b:number,t:number)=>a+(b-a)*t
const spline=(a:number,b:number,v:number,w:number,t:number)=>{
 const u=unit(t)
 return mix(a,b,ease(u))+u*(u-1)*((u-1)*v+u*w)
}
const rove=(t:number)=>275*sin(.064*t+1.4)
export const contact=2.48
type Emit=(id:number,x:number,y:number,r:number,pitch:number,yaw:number,beat:number,drive:number)=>void

// Position, orientation and tailbeat are functions of time, not frames.
// This makes the silhouettes identical in either direction while seeking.
export function sampleShoal(t:number,since:number,side:number,forage:number,hunters:number,level:number,emit:Emit){
 const n=min(16,Math.round((6+forage*10)*[.46,.76,1][level]))
 const wave=t*.091
 const centre=808+159*sin(wave)+56*cos(.204*t)
 const depth=295+44*cos(.176*t)+17*sin(.47*t)
 const vx=14.47*cos(wave)-11.42*sin(.204*t)
 const vy=-7.74*sin(.176*t)+7.99*cos(.47*t)
 const look=1-ease((since-4.9)/4.1)
 const enter=ease(since/.78)*look
 let meanX=0,meanY=0,total=0
 for(let i=0;i<n;i++){
  const p=i*2.39996,r=Math.sqrt(i)
  // A finite alarm wave travels from the edge nearest the rush. The two
  // streams fold back together once the hunter has crossed the shoal.
  const dx=r*29*sin(p+.24*sin(t+p))+9*sin(t*.84+p)
  const dy=r*12*cos(p+.16*sin(.79*t+p))+6*cos(.93*t+p)
  const jump=since-1.71-.0043*(side*dx+68)-.09*sin(p)
  const start=ease((jump+.07)/.78)
  const alarm=start*(1-ease((jump-.73)/3.6))
  // Commit to a side at the onset. Using a moving y as the sign could
  // teleport a crossing fish from one stream to the other during a seek.
  const at=t-since+2
  const entryY=r*12*cos(p+.16*sin(.79*at+p))+6*cos(.93*at+p)
  const split=entryY>0?1:-1
  const offset=33+21*cos(p)+r*6
  const sweep=ease((jump+.19)/.95)*(1-ease((jump-1.08)/3.84))
  let x=dx+sweep*side*(39+offset*.76)
  let y=dy+alarm*(dy*.55+split*offset)+split*8.4*sin(start*PI)
  let size=11+2.7*sin(p)
  let yaw=Math.acos(tanh((vx+2.1*cos(t+p))/6.2))
  let pitch=-.24*tanh(vy*.11)+.14*sin(t*.93+p)
  if(i===0){
   // This is the only disappearing member. Keep its eye in the path
   // of the jaw; the reef's residents and their offspring are untouched.
   x=mix(-57,-side*(62-5*ease((since-2.19)/.37)),enter)
   y=8+2.9*sin(t*.87)*(1-enter)
   size*=1-ease((since-contact+.036)/.116)+ease((since-8)/3)
   if(size<=.45)continue
   yaw=mix(yaw,side<0?PI:0,enter)
   pitch=mix(pitch,.065*sin(t*2.2),enter)
  }else{
   yaw=mix(yaw,(side<0?PI-.12:.12)+.08*cos(p),alarm)
   const steer=ease((jump+.17)/.33)*(1-ease((jump-.42)/.38))
   pitch=mix(pitch,-split*(.69+.28*sin(p))*(1-ease((jump-.30)/.34)),steer)
   pitch+=.15*sin(p+2*t)*alarm
  }
  const beat=t*(8.65+sin(p))+p+2*PI*(start+ease((jump-.12)/1.43))
  emit(i,centre+x,depth+y,size,pitch,yaw,beat,alarm)
  meanX+=x;meanY+=y;total++
 }
 const length=36+7*hunters
 const lane=117+28*sin(.32*t),rx=rove(t)
 // Arrive tangent to the straggler, then curve away, losing speed.
 const cusp=-(60+.95*length)
 const entry=since/contact,out=(since-contact)/2.42
 const a=side*rove(t-since),b=117+28*sin(.32*(t-since))
 const lunge=since<=contact
 const dart=lunge?spline(a,cusp,23,318,entry):spline(cusp,152,310,68,out)
 const vertical=lunge?spline(b,18,-11,-82,entry):spline(18,91,-80,71,out)
 const x=centre+mix(rx,side*dart,enter)
 const y=depth+mix(lane,vertical,enter)
 const drift=Math.acos(tanh((vx+17.6*cos(.064*t+1.4))/7.5))
 const yaw=mix(drift,side<0?PI-.064:.064,enter)
 const pitch=mix(-.23*tanh((vy+8.96*cos(.32*t))*.09),
  .31+.166*sin(PI*unit(entry))-.833*ease(out*1.57),enter)
 const rush=ease((since-.65)/1.67)*(1-ease((since-2.99)/1.75))
 const beat=t*4.96+.67*sin(t*1.7)+6*PI*ease((since-.48)/4.23)
 emit(-1,x,y,length,pitch,yaw,beat,rush)
 return {x:centre+meanX/max(1,total),y:depth+meanY/max(1,total)}
}

export function shoal(group:T.Group,light:any){
 const {school,mesh,coords,swim,uniforms}=dartMesh(light,17)
 group.add(school)
 let web:any=null,started=-1e5,side=1,offset={x:800,y:300},forage=0,hunters=0,count=0
 function sync(eco:any,tick:number,initial=false){
  if(!eco?.web)return
  if(!initial&&chaseWindow(web,eco)){
   started=tick/15;side=rove(started)>0?-1:1
  }
  web=eco.web
  if(initial){started=-1e5;forage=web.forage;hunters=web.hunters}
 }
 const place:Emit=(id,x,y,r,pitch,yaw,beat,drive)=>{
  coords.setXYZW(count,x,y,r,pitch)
  swim.setXYZW(count++,yaw,beat%(2000*PI),id===-1?1:0,drive)
 }
 function pose(t:number,since:number,dir:number,level:number){
  count=0
  offset=sampleShoal(t,since,dir,forage,hunters,level,place)
  uniforms.time.value=t%(200*PI)
  uniforms.gape.value=ease((since-contact+.26)/.23)*(1-ease((since-contact-.017)/.115))
  mesh.instanceCount=count;coords.needsUpdate=swim.needsUpdate=true
 }
 function move(tick:number,level:number,dt:number){
  if(!web)return
  const t=tick/15,blend=1-Math.exp(-dt*.72)
  forage+=blend*(web.forage-forage);hunters+=blend*(web.hunters-hunters)
  pose(t,t-started,side,level)
 }
 function focus(kind:string){
  if(!count)return
  if(kind==='hunter')return {x:coords.getX(count-1),y:coords.getY(count-1)}
  return offset
 }
 // Project the same yaw and pitch as the mesh, including a head-on turn.
 function hit(x:number,y:number,slop:number){
  let result=null,best=1
  for(let i=count-1;i>=0;i--){
   const dx=x-coords.getX(i),dy=y-coords.getY(i)
   const length=coords.getZ(i),ang=coords.getW(i)
   const u=cos(ang)*cos(swim.getX(i)),v=sin(ang),a=atan2(v,u)
   const c=cos(a),s=sin(a)
   const major=max(.24,hypot(u,v))*length
   const score=hypot((dx*c-dy*s)/(major+slop*.55),(dx*s+dy*c)/(.30*length+slop))
   if(score<best){best=score;result={kind:i===count-1?'hunter':'school',score}}
  }
  return result
 }
 function dispose(){
  group.remove(school);mesh.dispose();school.material.dispose()
 }
 return {sync,move,pose,focus,hit,dispose,get x(){return offset.x}}
}
