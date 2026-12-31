import type {Fish,World} from './world.ts'
import {socialSnapshot,approach,accompany,rememberRival,type Intent} from './social.ts'
import {hz,swim} from './reef-life.ts'
import type {EcoFish} from './ecology.ts'
import {pellets,wantsFood,visibleFish,type Bite} from './feeding.ts'

const {sin,cos,hypot,atan2,max,min,abs,PI}=Math
const clamp=(x:number,a=0,b=1)=>max(a,min(b,x))
function smooth(x:number){const u=clamp(x);return u*u*(3-2*u)}
const direction=(a:number)=>atan2(sin(a),cos(a))
const dt=1/hz
const modes=new Set([
 '巡游','结群巡游','追逐同伴','避让大鱼','受惊躲避','追食','啄食','回巢','依偎海葵','守护海葵',
 '驱赶闯入者','退让','寻找礁缝','礁间休息','夜间慢游','靠近礁石','啃食藻类','礁间觅食','追逐浮游生物',
 '靠近清洁站','接受清洁','漂浮滤食','顺流漂浮','向水面游去','上浮换气','下潜','滑翔','沙底休息',
 '贴底滑行','潜入沙地','埋沙休息','拂沙起游','卷尾栖息','探寻浮游生物','探出礁洞','隐入礁洞',
 '喷墨撤退','巡查礁底','摆动触须','靠近访客','清洁鱼体','寻找新壳','更换贝壳','沿沙觅食','缓慢爬行',
 '随流舒展','庇护小丑鱼','随流漂移','发出微光',
 '好奇靠近','回应招手','结伴并游','巡守领地','争夺领地',
 '重访投喂点','绕开惊吓区','结伴求偶','守护鱼卵','巢边巡护'
])
const emptyMemory=()=>({foodMemory:0,foodX:0,foodY:0,fearMemory:0,fearX:0,fearY:0,memoryAt:0})
type State=ReturnType<typeof emptyMemory>&{
 mode:string,target:number,ink:number,sand:number,buried:number,
 until:number,cooldown:number,alarm:number,route:number,blend:number
}
export type Behavior=Record<number,State>
const initial=(tick:number):State=>({mode:'巡游',target:0,ink:0,sand:0,buried:0,until:0,cooldown:0,alarm:-1000,route:tick/hz,blend:0,...emptyMemory()})
export function initBehavior(w:World){
 const ids=new Set(w.animals.map(f=>f.id))
 if(w.version<4){
  w.behavior=Object.fromEntries(w.animals.map(f=>[f.id,initial(w.tick)]))
  return
 }
 const states=w.behavior,keys=Object.keys(initial(0)),defaults=emptyMemory()
 if(!states||Array.isArray(states)||typeof states!=='object'||Object.keys(states).length!==ids.size)throw Error('invalid behavior table')
 for(const id of ids){
  const s:State=states[id]
  // V4 recorded behaviour but no memories. A partial memory is never valid.
  if(w.version===4&&s&&typeof s==='object'&&!Object.keys(defaults).some(k=>k in s))Object.assign(s,defaults)
  if(!s||typeof s!=='object'||Array.isArray(s)||Object.keys(s).length!==keys.length||!modes.has(s.mode)||
   !(s.target===0||ids.has(s.target)&&s.target!==id)||
   ![s.foodX,s.fearX].every(v=>Number.isFinite(v)&&v>=0&&v<=1600)||
   ![s.foodY,s.fearY].every(v=>Number.isFinite(v)&&v>=0&&v<=900)||
   !Number.isFinite(s.memoryAt)||s.memoryAt<0||s.memoryAt>253402300799||
   ![s.ink,s.sand,s.buried,s.blend,s.foodMemory,s.fearMemory].every(v=>Number.isFinite(v)&&v>=0&&v<=1)||
   ![s.until,s.cooldown].every(v=>Number.isSafeInteger(v)&&v>=0&&v<=w.tick+hz*180)||
   !Number.isSafeInteger(s.alarm)||s.alarm< -1000||s.alarm>w.tick||
   !Number.isFinite(s.route)||s.route<0||s.route>w.tick/hz*2+1)throw Error('invalid behavior state '+id)
 }
}
export function behaviorSnapshot(w:World){
 const out:Record<number,Pick<State,'mode'|'target'|'ink'|'sand'|'buried'|'foodMemory'|'foodX'|'foodY'|'fearMemory'>&Partial<ReturnType<typeof socialSnapshot>>>={}
 for(const f of w.animals){
  const {mode,target,ink,sand,buried,foodMemory,foodX,foodY,fearMemory}=w.behavior[f.id]
  out[f.id]={mode,target,ink,sand,buried,foodMemory:Math.round(foodMemory*100)/100,
   foodX:Math.round(foodX),foodY:Math.round(foodY),fearMemory:Math.round(fearMemory*100)/100,
   ...socialSnapshot(w,f)}
 }
 return out
}
// A bite reinforces the release point, independent of how far the pellet sank.
// A single snack elsewhere weakens an established preference without moving it
// into the middle of two unrelated feeding sites.
export function rememberMeal(w:World,fishId:number,x:number,y:number){
 const s=w.behavior?.[fishId]
 if(!s||!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>1600||y<0||y>900)return
 if(!s.foodMemory&&!s.fearMemory)s.memoryAt=w.eco?.lastUpdate??0
 if(s.foodMemory>0&&hypot(x-s.foodX,y-s.foodY)<153){
  s.foodX+=.28*(x-s.foodX);s.foodY+=.28*(y-s.foodY)
  s.foodMemory+=.18*(1-s.foodMemory)
 }else if(s.foodMemory>.44)s.foodMemory*=.68
 else{s.foodX=x;s.foodY=y;s.foodMemory=.32}
}
export function rememberBite(w:World,serial:number,bite:Bite){
 const e=w.events.find(e=>e.type==='feed'&&e.serial===serial)
 if(e?.bites?.some(b=>b.by===bite.by&&b.i===bite.i&&b.at===bite.at))rememberMeal(w,bite.by,e.x,e.y)
}
function fadeMemory(w:World,s:State){
 if((!s.foodMemory&&!s.fearMemory)||w.tick%hz)return
 // Seconds of motion and elapsed offline time share one clock. When the
 // ecology clock catches up in batches we never charge the same second twice.
 const seconds=max(1,(w.eco?.lastUpdate??0)-s.memoryAt)
 s.memoryAt+=seconds
 if(s.foodMemory){
  s.foodMemory*=.5**(seconds/(3*3600))
  if(s.foodMemory<.01)s.foodMemory=s.foodX=s.foodY=0
 }
 if(s.fearMemory){
  s.fearMemory*=.5**(seconds/150)
  if(s.fearMemory<.01)s.fearMemory=s.fearX=s.fearY=0
 }
}
const metrics=(w:World,f:Fish)=>w.eco?.fish?.[f.id]??{
 hunger:.5,energy:.85,health:1,bold:f.seed,curiosity:.5,activity:.55,aggression:.45,foraging:false
}
function set(s:State,mode:string,target=0){
 s.mode=mode;s.target=target
}
function touched(w:World,f:Fish,r:number){
 const e=w.events.find(e=>e.type==='tap')
 return e&&hypot(e.x-f.x,e.y-f.y)<r?e:null
}
const distance=(f:Fish,h:Fish)=>hypot(h.x-f.x,h.y-f.y,.5*(h.z-f.z))
const cleanerId=100
const station=[427,568,175]
function tendingNest(w:World,f:Fish){
 return w.life?.nests?.find(n=>n.k===f.k&&(n.mother===f.id||n.father===f.id)&&w.life!.now>=n.paired&&w.life!.now<n.hatch)
}
// Reserve one visitor at a time, releasing it to feed, flee or tend a nest.
function cleaner(f:Fish,w:World,t:number,s:State,prev:Fish,rest:number){
 const startled=touched(w,f,145)
 if(startled||rest>.83){
  if(s.target||startled)s.cooldown=w.tick+hz*11
  s.target=0
 }
 let visitor=s.target?w.animals.find(h=>h.id===s.target):null
 if(visitor&&(w.tick>=s.until||tendingNest(w,visitor)||hypot(visitor.x-station[0],visitor.y-station[1])>328||
  w.events.some(e=>e.ids.includes(visitor.id)))){
  visitor=null;s.cooldown=w.tick+hz*17;s.target=0
 }
 if(!visitor&&rest<.83&&s.cooldown<=w.tick&&w.tick%hz===0){
  let score=282
  // The single shrimp remains visible in every quality tier. Choose a
  // resident shared by those tiers so its guest never appears invisible.
  for(const [index,h] of w.animals.entries()){
   if(h.k>4||h.k===2||!visibleFish(h,index,0)||tendingNest(w,h)||w.events.some(e=>e.ids.includes(h.id)))continue
   const d=hypot(h.x-station[0],h.y-station[1],.6*(h.z-station[2]))
   const v=d-41*metrics(w,h).curiosity
   if(v<score){score=v;visitor=h}
  }
  if(visitor){s.target=visitor.id;s.until=w.tick+hz*16}
 }
 if(visitor){
  const r=visitor.L*.22
  f.x=visitor.x+r*cos(visitor.a)+7*cos(3*t)
  f.y=visitor.y+visitor.L*.18+3*sin(3.2*t)
  f.z=visitor.z+min(40,.22*visitor.L)
  f.pitch=-.35+.16*cos(t*3.5)
  f.a=cos(visitor.a)>0?PI:0
  set(s,distance(prev,visitor)<visitor.L*.43?'清洁鱼体':'靠近访客',visitor.id)
 }else set(s,'摆动触须')
 steer(f,prev,visitor?53:42,.24)
}
// Limit steering in world space, including the transition from an old snapshot.
function steer(f:Fish,prev:Fish,speed:number,alpha:number){
 const dx=f.x-prev.x,dy=f.y-prev.y,dz=f.z-prev.z
 const mix=min(alpha,speed*dt/max(.001,hypot(dx,dy,dz)))
 f.x=prev.x+dx*mix;f.y=prev.y+dy*mix;f.z=prev.z+dz*mix
 f.a=direction(prev.a+clamp(direction(f.a-prev.a),-.13,.13))
 f.pitch=prev.pitch+clamp(f.pitch-prev.pitch,-.055,.055)
 f.turn=prev.turn+clamp(f.turn-prev.turn,-.05,.05)
 f.v=hypot(f.x-prev.x,f.y-prev.y,f.z-prev.z)*hz
}
function glide(f:Fish,w:World,t:number,s:State,prev:Fish,rest:number){
 const turtle=f.k===9
 const rate=turtle?.048:.065
 const u=s.route*rate+f.off
 // Descents occur only over the sand channel. A resting turtle surfaces
 // on its return crossing.
 const centre=turtle?-.14:.184
 const delta=abs(sin(u)-centre)
 const dive=turtle
  ? (cos(u)>0?smooth((.695-delta)/.57)*smooth((rest+.26*(1-metrics(w,f).energy)-.28)/.49):0)
  : (cos(u)<0?smooth((.52-delta)/.447):0)
 const startled=touched(w,prev,190)
 if(startled)s.alarm=startled.start
 const alarm=clamp(1-(w.tick-s.alarm)/(hz*7))
 const low=clamp(dive*(1-alarm))
 s.blend+=clamp(low-s.blend,turtle?-.005:-.013,turtle?.005:.013)
 const d=s.blend
 const speed=(1-.19*rest)*(1-(turtle?.62:.76)*smooth((d-.42)/.56))+.38*alarm
 s.route+=speed*dt
 swim(f,s.route)
 const baseY=f.y
 // Tuck each animal into its own resting patch. Freeze lateral travel at
 // touchdown, then let it pick up gradually along the outgoing trajectory.
 const anchor=turtle?736:955
 f.x+=(anchor-f.x)*smooth((d-.19)/.78)

 if(turtle){
  const breath=smooth((-cos(u)-.79)/.19)
  f.y=baseY+(61-baseY)*breath+(770-baseY)*d
  f.z+=d*125
  f.turn*=1-.68*d
  set(s,d>.944?'沙底休息':f.y<78?'上浮换气':f.y<136&&f.y<prev.y?'向水面游去':f.y>prev.y+1.1?'下潜':'滑翔')
 }else{
  const floor=798+5*cos(.68*t)
  f.y=baseY+(floor-baseY)*d;f.z+=154*d
  f.turn*=1-.81*d
  s.buried=smooth((d-.69)/.3)
  s.sand=clamp(4*s.buried*(1-s.buried)+alarm*.36*d)
  set(s,s.buried>.85?'埋沙休息':d>.56?(sin(u)<centre||alarm>.04?'拂沙起游':'潜入沙地'):'贴底滑行')
 }
 const y=f.y-prev.y
 f.pitch=clamp(atan2(y*hz*.42,prev.v+19),-.48,.48)*(1-d*.94)
 steer(f,prev,turtle?67:80,.42)
}
export function residentMotion(f:Fish,w:World,t:number,rest:number){
 const s:State=w.behavior[f.id]
 if(f.k===9||f.k===10){glide(f,w,t,s,{...f},rest);return}
 const prev=f.k===12||f.k===13?{...f}:null
 swim(f,t)
 if(f.k===11){
  set(s,f.by-f.y>7?'探寻浮游生物':'卷尾栖息')
 }else if(f.k===12){
  const e=touched(w,prev,234)
  if(e&&e.start>s.alarm&&s.cooldown<=w.tick){
   s.alarm=e.start;s.cooldown=e.start+hz*9
  }
  const age=(w.tick-s.alarm)*dt
  s.ink=smooth(age/.22)*(1-smooth((age-.52)/3.4))
  const retreat=smooth(age/1.24)*(1-smooth((age-4.9)/3.7))
  f.turn*=1-retreat
  f.x+=(f.bx+9-f.x)*retreat;f.y+=(f.by-f.y)*retreat;f.z-=28*retreat
  steer(f,prev,145,.42)
  set(s,s.ink>.09?'喷墨撤退':f.turn<.2?'隐入礁洞':f.turn<.8?'探出礁洞':'巡查礁底')
 }else if(f.k===13)cleaner(f,w,t,s,prev,rest)
 else if(f.k===14)set(s,abs(f.turn)>.03?'更换贝壳':metrics(w,f).foraging?'沿沙觅食':'寻找新壳')
 else if(f.k===15)set(s,metrics(w,f).foraging?'沿沙觅食':'缓慢爬行')
 else if(f.k===16){
  const guest=w.animals.find(h=>h.k===2&&distance(h,f)<83)
  set(s,guest?'庇护小丑鱼':'随流舒展',guest?.id||0)
 }else set(s,rest>.51?'发出微光':'随流漂移')
}
export function jellyMotion(f:Fish,w:World,t:number,rest:number){
 const s:State=w.behavior[f.id]
 f.x=clamp(f.x+dt*(6*sin(t*.094+f.off)-4*rest),66,1534)
 f.y=clamp(f.y+dt*(3.8*cos(t*.076+f.off)-5*rest),72,660)
 f.a+=.08*sin(t*.123+f.off)
 set(s,metrics(w,f).foraging?'漂浮滤食':'顺流漂浮')
}

// The controller proposes a desired velocity. Integration, banking, separation,
// and the final response to taps and pellets remain in the world integrator.
const sanctuaries=[
 [140,521,82],[242,568,153],[433,626,146],[556,611,61],
 [1069,636,97],[1192,613,128],[1321,551,99],[1480,515,183]
]
function site(f:Fish){
 // Pick one of two sheltered neighbourhoods. Keep that choice during the
 // excursion so a crossing of the exact midpoint cannot flip the goal.
 return sanctuaries[(f.p===1||f.p===4||f.p===5||f.p===7?4:0)+(f.id*3)%4]
}
function refuge(f:Fish){
 if(f.k===2)return f.p===2?[310,635,200]:[1338,630,207]
 return site(f)
}
function foragingSpot(f:Fish){
 // Benthos on both banks. A foraging excursion stays close to the fish's
 // own route so mixed schools can continue crossing the central channel.
 const [x,y,z]=site(f)
 return [x+(x<800?54:-58),y-13,z+16]
}
function steerTo(f:Fish,x:number,y:number,z:number,pace:number,weight=1):Intent{
 return [weight*(x-f.x),weight*1.16*(y-f.y),weight*.71*(z-f.z),pace]
}
function chasedBy(f:Fish,w:World){
 return w.animals.find(h=>(h.k===2&&w.behavior[h.id].mode==='驱赶闯入者'||h.k===4&&w.behavior[h.id].mode==='争夺领地')&&w.behavior[h.id].target===f.id)
}
function guard(f:Fish,w:World,t:number,s:State,p:Pick<EcoFish,'aggression'|'activity'>):Intent|null{
 const [x,y,z]=refuge(f)
 const home=hypot(f.x-x,f.y-y)
 let intruder=(s.mode==='驱赶闯入者'&&w.tick<s.until)?w.animals.find(h=>h.id===s.target):null
 if(intruder&&hypot(intruder.x-x,intruder.y-y)>192)intruder=null
 if(!intruder&&home<126&&s.cooldown<=w.tick&&(w.tick+f.id)%8===0){
  let best=96+68*p.aggression
  for(const h of w.animals){
   if(h.k>7||h.k===2||distance(f,h)>194||h.L>f.L*2.4)continue
   const d=hypot(h.x-x,h.y-y,.49*(h.z-z))-(w.social!.fish[f.id].rival===h.id?21:0)
   if(d<best){intruder=h;best=d}
  }
  if(intruder){
   rememberRival(w,f,intruder)
   s.until=w.tick+Math.round(hz*(1.6+1.9*p.aggression))
   s.cooldown=s.until+Math.round(hz*(12+13*(1-p.aggression)))
  }
 }
 if(intruder){
  set(s,'驱赶闯入者',intruder.id)
  return steerTo(f,intruder.x,intruder.y,intruder.z,1.34+.25*p.aggression,1.2)
 }
 if(home>178||s.mode==='驱赶闯入者'||(home>67&&s.mode==='回巢')){
  set(s,'回巢',f.p===2?104:105)
  return steerTo(f,x,y-20,z,1.02)
 }
 // Stagger the individual guard circuits at each anemone. Random
 // phase alone made neighbours #5 and #7 shadow one another.
 const rank=f.id-(f.p===2?5:8)
 const orbit=t*.31+rank*(f.p===2?2*PI/3:PI)+.27*sin(.16*t+f.off)
 if(home<86||cos(orbit*.57)>.45){
  set(s,home<65?'依偎海葵':'守护海葵',f.p===2?104:105)
  return steerTo(f,x+cos(orbit)*60,y-21+19*sin(orbit*1.7),z+56*sin(orbit),.71+p.activity*.3,.72)
 }
 return null
}
// Yellow tangs briefly defend an algae patch during a grazing visit.
// Approach only the outer edge of the intruder's space, then return to feed.
function territory(f:Fish,w:World,t:number,s:State,aggression:number,phase:number):Intent|null{
 const [x,y,z]=foragingSpot(f)
 const d=hypot(x-f.x,y-f.y)
 if(d>180)return null
 let guest=s.mode==='争夺领地'&&w.tick<s.until?w.animals.find(h=>h.id===s.target):null
 const profile=w.social!.fish[f.id]
 if(guest&&(profile.friend===guest.id||hypot(guest.x-x,guest.y-y)>165))guest=null
 if(!guest&&d<113&&s.cooldown<=w.tick&&(w.tick+f.id)%hz===0){
  let radius=105+40*aggression
  for(const h of w.animals){
   if(h.k!==1&&h.k!==4||h===f||profile.friend===h.id||tendingNest(w,h)||w.events.some(e=>e.ids.includes(h.id)))continue
   const gap=hypot(x-h.x,y-h.y,.42*(z-h.z))-(profile.rival===h.id?24:0)
   if(gap<radius){guest=h;radius=gap}
  }
  if(guest){
   rememberRival(w,f,guest)
   s.until=w.tick+hz*3;s.cooldown=s.until+hz*26
  }
 }
 if(guest){
  set(s,'争夺领地',guest.id)
  return steerTo(f,.22*x+.78*guest.x,.22*y+.78*guest.y-19,guest.z,1.26,.86)
 }
 if(cos(phase*2.4)<.54)return null
 const u=t*.33+f.off
 set(s,'巡守领地')
 return steerTo(f,x+85*cos(u),y-46+32*sin(u),z+48*sin(u*.8),.91,.64)
}
// Both parents share a phase from the motion clock. The life clock can advance
// in fifteen-second jumps, so it is only used to choose a stage.
function nesting(f:Fish,w:World,t:number,s:State,rest:number):Intent|null{
 const life=w.life
 const nest=tendingNest(w,f)
 if(!nest)return null
 const {id,x,y,mother,father,laid}=nest
 const side=f.id===mother?1:-1,partner=side>0?father:mother
 const depth=f.k===2?190:108,span=clamp(f.L/80,.72,1.3)
 // Shift the approach away from a remembered knock without abandoning the
 // eggs. The patrolling parent has more freedom to choose a wider arc.
 const approach=(tx:number,ty:number,tz:number,pace:number,room:number):Intent=>{
  if(s.fearMemory>.1){
   const rx=tx-s.fearX,ry=ty-s.fearY,d=hypot(rx,ry)
   const shift=room*s.fearMemory*smooth(1-d/221)/max(42,d)
   tx+=rx*shift;ty+=ry*shift
  }
  return steerTo(f,tx,ty,tz,pace,.96)
 }
 if(life.now<laid){
  // Opposing arcs with vertical and depth separation at each crossover.
  const u=t*.213+id*1.61,r=(84+17*cos(t*.27+id))*span
  set(s,'结伴求偶',partner)
  return approach(x+side*r*cos(u),y-44+side*39*sin(u)+9*sin(2*u),
   depth+side*55*sin(u),.98-.18*rest,48)
 }
 // Transfer the inner position gradually. The other parent patrols the
 // perimeter, on its own side of the clutch, until the next exchange.
 const wave=sin(.157*t+id*1.3),watch=smooth(.5+side*wave*1.3)
 const patrol=1-watch,u=t*.32+id+side
 const aimX=x+side*(24+patrol*(90+28*cos(u)))*span
 const aimY=y-15-58*patrol+(5+23*patrol)*sin(u*1.36)
 const aimZ=depth+12-42*patrol+side*21*sin(u)
 const arriving=hypot(aimX-f.x,aimY-f.y)>67
 set(s,watch>.5?'守护鱼卵':'巢边巡护',partner)
 return approach(aimX,aimY,aimZ,arriving?1.2:(.46+.52*patrol)*(1-.17*rest),22+39*patrol)
}
function avoidTap(f:Fish,s:State,bold:number,dx:number,dy:number,dz:number):Intent|null{
 if(s.fearMemory<.1)return null
 const rx=f.x-s.fearX,ry=f.y-s.fearY,d=hypot(rx,ry)
 const radius=98+118*s.fearMemory+39*(1-bold)
 if(d>=radius)return null
 // Deflect the existing swim direction along a tangent. A fixed side per
 // individual prevents steering reversals at the centre of the disturbance.
 const side=f.id%2?1:-1,nx=d>1?rx/d:side,ny=d>1?ry/d:0
 const pressure=smooth((radius-d)/(radius*.62))*s.fearMemory
 if(pressure<.05)return null
 const drift=1-.76*pressure
 set(s,'绕开惊吓区')
 return [dx*drift+pressure*(nx*142-ny*side*72),dy*drift+pressure*(ny*124+nx*side*57),dz*.84,1]
}
export function decide(f:Fish,w:World,t:number,rest:number,dx:number,dy:number,dz:number):Intent{
 const s:State=w.behavior[f.id],p=metrics(w,f),tiny=f.k>=5
 fadeMemory(w,s)
 const tap=w.events.find(e=>e.type==='tap'&&e.ids.includes(f.id))
 const food=w.events.some(e=>e.type==='feed'&&e.ids.includes(f.id)&&e.bites?.length<pellets)&&wantsFood(f,w)
 if(tap&&w.tick-tap.start<hz){
  s.alarm=tap.start
  set(s,'受惊躲避')
  return [dx,dy,dz,1]
 }
 if(food){
  const nibbling=w.events.some(e=>e.bites?.some(b=>b.by===f.id&&w.tick-b.at<6))
  set(s,nibbling?'啄食':'追食')
  return [dx,dy,dz,1]
 }
 if(tap||w.tick-s.alarm<hz*(4+5*(1-p.bold))){
  if(f.k===1||f.k===2||!tiny&&p.bold<.38){
   const [x,y,z]=refuge(f)
   set(s,'寻找礁缝')
   return steerTo(f,x,y,z-49,1.29)
  }
  if(tap){set(s,'受惊躲避');return [dx,dy,dz,1]}
 }
 const pair=nesting(f,w,t,s,rest)
 if(pair)return pair
 const shrimp:State=w.behavior[cleanerId]
 if(shrimp?.target===f.id&&w.tick<shrimp.until){
  set(s,shrimp.mode==='清洁鱼体'?'接受清洁':'靠近清洁站',cleanerId)
  const [x,y,z]=station
  return steerTo(f,x+8*sin(t*.6),y+6*cos(t),z,hypot(x-f.x,y-f.y)<52?.24:1.02,.72)
 }
 const avoid=avoidTap(f,s,p.bold,dx,dy,dz)
 if(avoid)return avoid
 // Stagger short rests across visitors. Upper-water schools are always on
 // watch at night. The heaviest sleepers remain in the reef near their hosts.
 const cycle=t*(.044+.018*f.seed)+f.off+f.id*2.39996
 const sleep=rest>.60&&!tiny&&(f.k===2||sin(cycle)>.5-.75*rest+.25*p.activity)
 const tired=!tiny&&p.energy<.38&&sin(cycle)>.45
 if(sleep||tired){
  const [x,y,z]=refuge(f)
  const close=hypot(x-f.x,y-f.y)<64
  set(s,close?'礁间休息':'回巢',f.k===2?(f.p===2?104:105):0)
  return steerTo(f,x+24*sin(.18*t+f.off),y+13*cos(.22*t+f.id),z-18,close?.16:.96,.79)
 }
 const call=approach(f,w)
 if(call)return call
 // A hungry resident makes short, staggered visits to a learned feeding
 // place. Keep it moving in a loose search pattern and leave after each pass.
 if(s.foodMemory>.12&&rest<.67&&p.hunger>.22&&
  cos(cycle*1.32)>.92-.22*s.foodMemory-.15*p.hunger&&
  (s.fearMemory<.1||hypot(s.foodX-s.fearX,s.foodY-s.fearY)>240)){
  const u=t*.34+f.off,near=hypot(f.x-s.foodX,f.y-s.foodY)<95
  set(s,'重访投喂点')
  return steerTo(f,s.foodX+67*cos(u),s.foodY+24+21*sin(u*1.4),96+36*sin(u),
   near?.63:1+.21*p.hunger,.77)
 }
 if(f.k===2){
  const effort=guard(f,w,t,s,p)
  if(effort)return effort
 }else if(f.y>370&&(f.x<632||f.x>960)){
  const h=chasedBy(f,w)
  if(h){
   set(s,'退让',h.id)
   return [dx*.22+(f.x-h.x)*1.31,dy*.21+(f.y-h.y)*1.44-49,dz*.28+(f.z-h.z)*.75,1.37]
  }
 }
 if(f.k===4&&rest<.7){
  const patrol=territory(f,w,t,s,p.aggression,cycle)
  if(patrol)return patrol
 }
 const pace=clamp((.82+.31*p.activity)*(.79+.21*p.energy)*(.81+.19*p.health),.56,1.18)
 if(!tiny&&f.k!==2&&rest<.7){
  const forage=(p.foraging||p.hunger>.42)&&cos(cycle*1.15)>.70-.38*p.hunger-.22*p.curiosity
  if(forage){
   const [x,y,z]=foragingSpot(f)
   const near=hypot(f.x-x,f.y-y)<74
   const feeding=f.k===1||f.k===4?'啃食藻类':'礁间觅食'
   set(s,near?feeding:'靠近礁石')
   const peck=near?sin(t*4+f.off):0
   return steerTo(f,x+18*cos(t*.6+f.off),y+11*peck,z+11*sin(t*.8),near?.52:pace*1.18,.74)
  }
 }
 if(tiny){
  let closest=null,range=143+59*(1-p.bold)
  for(const h of w.animals){
   if(h.k!==9&&h.k!==10||abs(h.x-f.x)>214||abs(h.y-f.y)>214)continue
   const d=distance(f,h)
   if(d<range){range=d;closest=h}
  }
  if(closest){
   set(s,'避让大鱼',closest.id)
   return [dx*.47+(f.x-closest.x)*.68,dy*.5+(f.y-closest.y)*.57,dz-36,pace*1.19]
  }
  let lead=s.mode==='追逐同伴'&&w.tick<s.until?w.animals.find(a=>a.id===s.target):null
  if(!lead&&s.cooldown<=w.tick&&(w.tick+f.id)%hz===0&&cos(cycle*2.9)>.69-.39*p.curiosity){
   lead=w.animals.find(h=>h.p===f.p&&h.id!==f.id&&distance(f,h)<160&&distance(f,h)>1.24*f.L&&
    w.behavior[h.id].target!==f.id)
   if(lead){
    s.until=w.tick+hz*3
    s.cooldown=s.until+Math.floor(hz*(16+14*f.seed))
   }
  }
  if(lead&&distance(f,lead)<210){
   set(s,'追逐同伴',lead.id)
   return [.42*dx+(lead.x-f.x)*.85,.5*dy+(lead.y-f.y)*.74,.46*dz+(lead.z-f.z)*.71,pace*1.26]
  }
  if(p.foraging&&sin(cycle*.85)>.03){
   set(s,'追逐浮游生物')
   return [dx+23*sin(1.54*t+f.off),dy+27*cos(1.7*t+f.id),dz,pace*1.08]
  }
 }
 if(rest<.67&&f.k!==2){
  const company=accompany(f,w,cycle,dx,dy,dz,pace)
  if(company)return company
 }
 set(s,rest>.67?'夜间慢游':tiny?'结群巡游':'巡游')
 return [dx,dy,dz,pace]
}
