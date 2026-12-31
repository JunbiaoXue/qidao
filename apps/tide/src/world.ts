import {initEco,feedEco,wasteEco,type Eco} from './ecology.ts'
import {initLife,advanceLife,type Life} from './life.ts'
import {initBehavior,rememberBite,residentMotion,jellyMotion,decide,type Behavior} from './behavior.ts'
import {eat,pellets} from './feeding.ts'
import {reef, resident, react, type Touch} from './reef-life.ts'
import {initSocial,rewardBite,updateSocial,type Social} from './social.ts'
import {shoalFlow,neighbors} from './school.ts'
// Coordinates are lagoon units, +Y down, +Z towards the viewer. No wall clock in the integrator.
const {sin,cos,hypot,PI}=Math,TAU=PI*2
export const dt=1/15, clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v))
const angle=(a:number)=>Math.atan2(sin(a),cos(a))
type Shoal={type:number,n:number,cx:number,cy:number,cz:number,L:number,dist:number,amp:number,speed:number,span:number,phase:number,depth:number}
const pods:Shoal[]=[]
function pod(type:number,n:number,x:number,y:number,z:number,L:number,dist:number,amp:number,velocity:number,span:number,phase:number,depth=55){
 pods.push({type,n,cx:x,cy:y,cz:z,L,dist,amp,speed:velocity,span,phase,depth})
}
// Slow reef residents, then traveling schools. Length includes the tail.
pod(0,2,580,384,150,122,465,97,27,127,0.14)
pod(1,2,916,489,125,136,522,128,39,141,2.49)
pod(2,3,316,575,172,82,178,75,24,93,4.6)
pod(2,2,1223,614,154,68,146,54,23,73,2.2)
pod(3,2,957,329,73,134,493,97,30,135,4.62)
pod(4,2,1087,509,19,98,384,74,37,142,1.6)
pod(4,1,474,457,70,108,322,140,33,100,3.7)
pod(0,1,941,635,181,117,335,70,31,110,4.6)
pod(3,1,528,479,175,148,376,120,34,97,1.8)
pod(5,12,571,309,-23,61,457,124,45,64,2.2,48)
pod(5,8,1105,421,-67,53,398,166,43,59,4.2,39)
pod(6,16,722,217,-106,51,515,84,47,54,5.6,37)
pod(7,19,803,344,-172,57,617,141,58,52,2.75,36)
pod(6,7,905,575,-19,37,367,89,36,47,2.28,30)
pod(7,14,869,202,-305,47,532,65,57,41,5.05,22)
pod(8,2,1304,270,-25,86,147,108,10,157,4.5,28)
pod(8,1,345,303,-60,105,122,66,8,89,1.63,25)
export type Fish={id:number,k:number,p:number,L:number,x:number,y:number,z:number,a:number,pitch:number,turn:number,beat:number,v:number,off:number,bx:number,by:number,bz:number,seed:number}
export type World={version:number,tick:number,animals:Fish[],epoch:number,events:Touch[],serial:number,eco?:Eco,behavior?:Behavior,social?:Social,history?:number[][],life?:Life,names?:Record<number,string>}
function anchor(p:Shoal,t:number){
 const u=p.phase+t*p.speed/p.dist, v=0.37+p.phase*2.8+t*p.speed/p.dist*.79
 return {x:p.cx+p.dist*(sin(u)*.86+.14*sin(2*u+.44)),y:p.cy+p.amp*(.70*sin(v)+.30*cos(u*2.3+.2)),z:p.cz+p.depth*cos(u),dir:cos(u)+.1}
}
export const kept=[1,3,5,6,8,14,15,16,17,18,19,37,38,39,53,54,55,93]
export const extras=[2,4,7,9,10,12,20,21,29,30,31,40,41,42,72,73,56,57,79]
function extraFish(t:number){
 const all=founders().animals
 return extras.map(id=>{
  const f=all[id-1],o=anchor(pods[f.p],t)
  return {...f,x:clamp(o.x+f.bx,38,1562),y:clamp(o.y+f.by,70,742),z:o.z+f.bz,a:o.dir>0?0:PI}
 })
}
function founders(){
 let st=7486513
 const rnd=()=>{st=(Math.imul(st,1664525)+1013904223)>>>0;return st/4294967296}
 const w:World={version:3,tick:0,animals:[],epoch:100,events:[],serial:0}
 pods.forEach((p,i)=>{
  const a=anchor(p,0)
  for(let j=0;j<p.n;j++){
   const q=j*2.39996, r=Math.sqrt(j+.27)*p.span*.69, bx=r*cos(q)*1.41,by=r*sin(q)*.63,bz=(rnd()-.5)*p.depth*1.3
   w.animals.push({id:w.animals.length+1,k:p.type,p:i,L:p.L*(.84+.29*rnd()),x:a.x+bx,y:a.y+by,z:a.z+bz,a:a.dir>0?0:PI,pitch:0,turn:0,beat:TAU*rnd(),v:p.speed*.7,off:TAU*rnd(),bx,by,bz,seed:rnd()})
  }
 })
 return w
}
export const hasAnimal=(w:World,id:number)=>Number.isSafeInteger(id)&&(w.animals.some(f=>f.id===id)||w.life!.young.some(f=>f.id===id))
export const validName=(name:any)=>typeof name==='string'&&name.trim()===name&&[...name].length<=12&&/^[\p{L}\p{N}\p{M} ·_-]*$/u.test(name)
export function evolve(w:World){
 advanceLife(w)
 for(const key of Object.keys(w.names!))if(!hasAnimal(w,Number(key)))delete w.names![key]
}
function hydrate(w:World){
 initEco(w)
 initLife(w)
 initBehavior(w)
 initSocial(w)
 if(w.version<4)w.history=[]
 if(w.version<5)w.names={}
 if(!w.names||typeof w.names!=='object'||Array.isArray(w.names)||Object.entries(w.names).some(([key,value])=>
   !hasAnimal(w,Number(key))||String(Number(key))!==key||!value||!validName(value)))throw Error('invalid name registry')
 if(!Array.isArray(w.history)||w.history.length>97||w.history.some((line,i,rows)=>!Array.isArray(line)||line.length!==5||
  !Number.isSafeInteger(line[0])||line[0]<0||line[0]>w.eco!.lastUpdate||(i>0&&line[0]<=rows[i-1][0])||
  line.slice(1).some(v=>!Number.isFinite(v)||v<0||v>1)))throw Error('invalid water history')
 w.version=5
 return w
}
function assemblage(){
 const w=founders()
 w.animals=kept.map(id=>w.animals[id-1])
 for(let i=0;i<reef.length;i++)w.animals.push(resident(i,0))
 w.animals.push(...extraFish(0))
 return w
}
export function create(){
 const w=hydrate(assemblage())
 for(let i=0;i<100;i++)step(w)
 return w
}
export function restore(raw:any):World{
 const expected=raw.version===1?founders():assemblage()
 if(!Number.isSafeInteger(raw.tick)||raw.tick<0||![1,2,3,4,5].includes(raw.version)||!Array.isArray(raw.animals))throw Error('invalid snapshot')
 const n=raw.version===1?95:raw.version===2?29:expected.animals.length
 if(raw.animals.length!==n||raw.animals.some((f,i)=>!f||f.id!==expected.animals[i].id||f.k!==expected.animals[i].k||f.p!==expected.animals[i].p||Object.keys(expected.animals[i]).some(k=>!Number.isFinite(f[k]))))throw Error('incompatible animal record')
 if(raw.version===1){
  expected.tick=raw.tick;expected.epoch=raw.tick
  expected.animals=[...kept.map(id=>raw.animals[id-1]),...reef.map((_,i)=>resident(i,raw.tick*dt)),...extraFish(raw.tick*dt)]
  return hydrate(expected)
 }
 if(!Number.isSafeInteger(raw.epoch)||raw.epoch<0||!Array.isArray(raw.events)||!Number.isSafeInteger(raw.serial)||raw.serial<0)throw Error('invalid world time')
 if(raw.events.length>4||raw.events.some(e=>!e||!['feed','tap'].includes(e.type)||!Array.isArray(e.ids)||![e.x,e.y,e.start,e.expires,e.serial].every(Number.isFinite)))throw Error('invalid event')
 if(raw.events.some(e=>e.x<0||e.x>1600||e.y<0||e.y>900||!Number.isSafeInteger(e.start)||e.start<0||e.start>raw.tick||!Number.isSafeInteger(e.expires)||e.expires<=e.start||e.expires>raw.tick+330||e.ids.some(id=>!raw.animals.some(f=>f.id===id&&f.k<=7))||e.serial>raw.serial))throw Error('incompatible interaction')
 if(raw.version===2){
  raw.version=3;raw.animals.push(...extraFish(raw.tick*dt))
  for(const e of raw.events)if(e.type==='feed')e.bites=[]
 }
 for(const e of raw.events)if(e.type==='feed'&&(!Array.isArray(e.bites)||e.bites.length>pellets||new Set(e.bites.map(b=>b.i)).size!==e.bites.length||e.bites.some(b=>!Number.isInteger(b.i)||b.i<0||b.i>=pellets||!Number.isSafeInteger(b.at)||b.at<e.start||b.at>raw.tick||!e.ids.includes(b.by))))throw Error('invalid feeding record')
 return hydrate(raw)
}
export function step(w:World,rest=0){
 const t=++w.tick*dt,centers=pods.map(p=>anchor(p,t))
 const velocity=neighbors(w.animals)
 updateSocial(w)
 if(w.events.length)w.events=w.events.filter(e=>{
  if(w.tick<e.expires)return true
  if(e.type==='feed'&&e.bites.length<pellets)wasteEco(w,pellets-e.bites.length)
  return false
 })
 // Ambient light is supplied by the server. Tick time only controls motion.
 for(const f of w.animals){
  if(f.k>8){residentMotion(f,w,t,rest);continue}
  const p=pods[f.p],o=centers[f.p],q=f.off,tiny=f.k>=5
  if(f.k===8){
   f.x+=dt*.25*(o.x+f.bx*1.22-f.x+28*sin(q+t*.19))
   f.y+=dt*(.22*(o.y+f.by*1.8-f.y)-9*Math.sin(f.beat)+3*sin(t*.3+q))
   f.z+=dt*.2*(o.z+f.bz-f.z);f.beat=(f.beat+dt*(1.59+.42*f.seed))%TAU
   f.a=.15*sin(q+t*.44);jellyMotion(f,w,t,rest);continue
  }
  const flow=shoalFlow(f,t,rest)
  const wave=sin(t*.36+q),sway=sin(t*.27+q*4)
  const lead=clamp(o.dir*2,-1,1)
  const goalX=o.x+f.bx*(1+.19*wave)+(tiny?15:53)*sway+flow.x
  const goalY=o.y+f.by+(tiny?12:42)*wave+(tiny?6:12)*cos(t*.69+q)+flow.y
  const goalZ=o.z+f.bz+sin(.24*t+q)*(tiny?12:22)+flow.z
  const pair=f.k===2?(.5+.5*cos(.29*t+q*.16))**2:0
  const host=p.cx<800?310:1338
  const nearX=goalX+pair*(host+54*cos(t*.51+q)-goalX)
  const nearY=goalY+pair*(603+26*sin(t*.65+q)-goalY)
  let dx=(nearX-f.x)*.47+lead*p.speed*.8,dy=(nearY-f.y)*.61,dz=(goalZ-f.z)*.38+pair*(255-f.z)*.57
  let stimulus=0,rush=0,pace=1
  ;[dx,dy,dz,pace]=decide(f,w,t,rest,dx,dy,dz)
  if(w.events.length)[dx,dy,dz,stimulus,rush]=react(f,w,t,dx,dy,dz)
  if(!rush&&w.life&&w.life.now>=w.life.fish[f.id].elder)pace*=.87
  const hunting=rush>0&&w.events.some(e=>e.type==='feed'&&e.ids.includes(f.id))
  const mode=w.behavior![f.id].mode
  const cruising=!rush&&(mode==='结群巡游'||mode==='结伴并游'||mode==='夜间慢游'||mode==='巡游')
  const schooling=tiny&&cruising
  const avoid=!rush&&(cruising||mode==='巡守领地'||mode==='好奇靠近'||mode==='回应招手'||mode==='追逐同伴'||mode==='追逐浮游生物'||mode==='依偎海葵'||mode==='守护海葵'||mode==='回巢'||mode==='靠近礁石')
  const v=velocity[f.id]
  let ax=0,ay=0,az=0,n=0,boost=0,dodge=0
  for(const h of w.animals){
   if(h===f||h.k>10)continue
   const x=f.x-h.x, y=f.y-h.y,z=f.z-h.z
   if(Math.abs(x)>200||Math.abs(y)>145||Math.abs(z)>210)continue
   const d=Math.sqrt(x*x+y*y*1.8+z*z*.47)+.01
   const limit=(f.L+h.L)*(f.p===h.p?.52:.59)
   if(d<limit){
    const rep=(1-d/limit)*(90-(hunting?72:31)*rush)/d
    dx+=x*rep;dy+=y*rep*1.65;dz+=z*rep*.65
    if(h.L>2*f.L)boost=Math.max(boost,1-d/limit)
   }
   const u=velocity[h.id]
   if(avoid&&u){
    // Look ahead into a swept, elongated body envelope. Let distant
    // swimmers cross on separate depth planes, and yield vertically
    // before a collision instead of snapping into a U-turn.
    const L=.5*(v.length+u.length)
    const futureX=x+(v.x-u.x)*.95,futureY=y+(v.y-u.y)*.62
    const pressure=1-(futureX*futureX+3.1*futureY*futureY+.11*z*z)/(1.5*L*L)
    if(pressure>0)dodge+=pressure*clamp((futureY+(f.id<h.id?-3:3))*.14,-1,1)
   }
   if(schooling&&h.p===f.p&&d<194){
    // Local alignment, with weaker influence from fish behind or
    // outside the shoal. Do not let distant strays tow the group.
    const weight=(1-d/194)*clamp(1-x*v.x*.00012,.5,1.5)*clamp(3.1-h.v*1.65/p.speed,0,1)
    ax+=weight*u.x;ay+=weight*u.y;az+=weight*u.z;n+=weight
   }
  }
  if(n>.001){
   const mix=(.46+.07*rest)*Math.min(1,n*1.55)
   dx+=(ax/n-dx)*mix;dy+=(ay/n-dy)*mix;dz+=(az/n-dz)*mix
  }
  dy+=clamp(dodge,-1.3,1.3)*(tiny?35:55)
  if(f.x<100)dx+=(100-f.x)*1.45
  if(f.x>1500)dx-=(f.x-1500)*1.45
  if(f.y<119)dy+=(119-f.y)*1.34
  if(f.y>695)dy-=(f.y-695)*1.62
  // Holding a nest can require crossing multiple depth planes. A hard
  // switch in the return force could repeatedly reverse an ongoing turn.
  const tending=mode==='结伴求偶'||mode==='守护鱼卵'||mode==='巢边巡护'
  if(!hunting&&!tending){
   const depth=p.cz-f.z
   const pull=tiny?clamp((Math.abs(depth)-65)/40,0,1):Number(Math.abs(depth)>85)
   dz+=depth*.56*pull
  }
  const aim=Math.atan2(dz,dx),diff=angle(aim-f.a), maxTurn=(schooling?1.94:tiny?2.54:1.76)+rush*2.72
  f.turn+=(clamp(diff*(2.32+2*rush),-maxTurn,maxTurn)-f.turn)*dt*(4.1+4*rush)
  f.a=angle(f.a+f.turn*dt)
  f.pitch+=(clamp(Math.atan2(dy,hypot(dx,dz)+7),hunting?-1.05:-.52,hunting?1.05:.52)-f.pitch)*dt*(hunting?4.8:2.23)
  const power=clamp(hypot(dx,dy,dz)/p.speed,.34,1.38)*(1-.48*Math.abs(f.turn)/maxTurn)
  const glide=.5+.5*sin(.93*t+q+.53*sin(.31*t+q)),pause=clamp((sin(.4*t+q)+.88*sin(.17*t+q)-1.27)*2,0,.92)*(1-rush)
  // Schools coast in sequence, with a stronger glide for anthias and
  // steadier through-swimming for fusiliers.
  const drift=schooling?.47*pause+flow.coast:pause
  const demand=p.speed*(power*(.75+.37*glide)*(1-drift)*(1-(schooling?.31:.18)*rest)*pace+.82*boost+stimulus)
  f.v+=(demand-f.v)*dt*(demand>f.v?2.65+2*rush:hunting?4.9:.95+1.3*pause)
  f.x=clamp(f.x+dt*(f.v*cos(f.a)*cos(f.pitch)+1.2*sin(.7*t+q)),22,1578)
  f.y=clamp(f.y+dt*(sin(f.pitch)*f.v+2.1*sin(t*.91+q)+clamp(dy*.094,-8,8)),61,753)
  f.z=clamp(f.z+dt*(f.v*sin(f.a)*cos(f.pitch)+dz*.19),-409,315)
  f.beat=(f.beat+dt*(1.25+f.v/f.L*(6.4+3.7*glide)+f.seed*.54+.91*glide))%TAU
 }
 const bites=w.events.length?eat(w):[]
 for(const {serial,bite} of bites){feedEco(w,bite.by);rewardBite(w,bite.by);rememberBite(w,serial,bite)}
 return bites
}
export function frame(w:World){
 const b=new Float32Array(w.animals.length*8+1);b[0]=w.tick%8388608
 let i=1
 for(const f of w.animals){b[i++]=f.x;b[i++]=f.y;b[i++]=f.z;b[i++]=f.a;b[i++]=f.pitch;b[i++]=f.beat;b[i++]=f.turn;b[i++]=f.v}
 return b
}
