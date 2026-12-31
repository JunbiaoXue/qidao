import type {Fish,World} from './world.ts'
import {visibleFish} from './feeding.ts'
import {hz} from './reef-life.ts'

const {min,max,hypot,cos,sin}=Math
// One shared keeper for the whole tank. No visitor identity or pointer trail.
type Profile={trust:number,friend:number,bond:number,rival:number,rivalSeconds:number}
type Call={start:number,at:number,x:number,y:number,hover:boolean,ids:number[],met:number[]}
export type Social={at:number,fish:Record<number,Profile>,call:Call|null}
const unit=(n:number)=>Number.isFinite(n)&&n>=0&&n<=1
const time=(n:number)=>Number.isFinite(n)&&n>=0&&n<=253402300799
const table=(v:unknown)=>!!v&&typeof v==='object'&&!Array.isArray(v)
const duration=(hover:boolean)=>hover?4:9

export function initSocial(w:World){
 const residents=w.animals.filter(f=>f.k<8)
 if(w.version<5||w.social===undefined){
  const fish:Record<number,Profile>={}
  for(const {id} of residents){
   // Use only previously consumed pellets when upgrading an established reef.
   const fed=w.eco!.fish[id].fed
   fish[id]={trust:min(.55,1-.94**fed),friend:0,bond:0,rival:0,rivalSeconds:0}
  }
  w.social={at:w.eco!.lastUpdate,fish,call:null}
  return
 }
 const group=w.social
 if(!table(group)||Object.keys(group).length!==3||!time(group.at)||!table(group.fish)||Object.keys(group.fish).length!==residents.length)throw Error('invalid social table')
 const {fish,call}=group
 const byId=new Map(residents.map(f=>[f.id,f]))
 for(const {id,k} of residents){
  const a=fish[id]
  if(!table(a)||Object.keys(a).length!==5||!unit(a.trust)||!unit(a.bond)||
    !(a.friend===0?a.bond===0:a.friend!==id&&byId.get(a.friend)?.k===k&&a.bond>0&&fish[a.friend]?.friend===id&&fish[a.friend]?.bond===a.bond)||
    !Number.isFinite(a.rivalSeconds)||a.rivalSeconds<0||a.rivalSeconds>480||
    !(a.rival===0?a.rivalSeconds===0:a.rival!==id&&a.rival!==a.friend&&byId.has(a.rival)&&a.rivalSeconds>0))throw Error('invalid social profile '+id)
 }
 if(call===null)return
 if(!table(call)||Object.keys(call).length!==7||typeof call.hover!=='boolean'||!time(call.at)||!Number.isSafeInteger(call.start)||
  call.start<0||call.start>w.tick||w.tick-call.start>=hz*duration(call.hover)||
  !Number.isFinite(call.x)||call.x<0||call.x>1600||!Number.isFinite(call.y)||call.y<0||call.y>900||
  !Array.isArray(call.ids)||call.ids.length<1||call.ids.length>(call.hover?1:3)||
  new Set(call.ids).size!==call.ids.length||call.ids.some(id=>!byId.has(id))||
  !Array.isArray(call.met)||new Set(call.met).size!==call.met.length||
  call.met.some(id=>call.hover||!call.ids.includes(id)))throw Error('invalid social call')
}

export function socialSnapshot(w:World,f:Fish){
 const a=w.social?.fish[f.id]
 if(!a)return
 const home=f.k===2?(f.p===2?'左侧海葵':'右侧海葵'):f.k===4?(f.p===6?'左侧藻礁':'右侧藻礁'):''
 return {trust:Math.round(a.trust*100)/100,friend:a.friend,bond:Math.round(a.bond*20)/20,rival:a.rival,home}
}

// Update both partners together once a second. A brief separation, feeding
// excursion or change of direction cannot split an established pair.
export function updateSocial(w:World){
 const group=w.social!,{fish,call}=group
 const now=w.eco!.lastUpdate
 if(call&&(w.tick-call.start>=duration(call.hover)*hz||now-call.at>30))group.call=null
 if(w.tick%hz)return
 const seconds=max(1,now-group.at)
 group.at+=seconds
 const fade=.5**(seconds/(7*86400))
 for(const f of w.animals){
  if(f.k>=8)continue
  const a=fish[f.id]
  a.trust*=fade
  if(a.rival){
   a.rivalSeconds=max(0,a.rivalSeconds-seconds)
   if(!a.rivalSeconds)a.rival=0
  }
  if(a.friend){
   if(f.id>a.friend)continue
   const h=w.animals.find(h=>h.id===a.friend)!
   const peer=fish[h.id]
   const d=hypot(f.x-h.x,f.y-h.y,.55*(f.z-h.z))
   const close=d<max(168,(f.L+h.L)*.95)
   const gain=close ? .018+.009*cos(f.a-h.a) : 0
   a.bond=peer.bond=a.bond*(close?1:(d>310?.982:.996))+gain*(1-a.bond)
   if(a.bond<.04){a.friend=peer.friend=0;a.bond=peer.bond=0}
   continue
  }
  let partner=0,best=185
  for(const h of w.animals){
   if(h.k!==f.k||h===f||fish[h.id].friend||a.rival===h.id||fish[h.id].rival===f.id)continue
   const score=hypot(f.x-h.x,f.y-h.y,.55*(f.z-h.z))+(h.p===f.p?0:68)-18*cos(f.a-h.a)
   if(score<best){best=score;partner=h.id}
  }
  if(partner){
   a.friend=partner;fish[partner].friend=f.id
   a.bond=fish[partner].bond=.08
  }
 }
}
export function rememberRival(w:World,guard:Fish,other:Fish){
 const fish=w.social!.fish
 fish[guard.id].rival=other.id;fish[other.id].rival=guard.id
 fish[guard.id].rivalSeconds=fish[other.id].rivalSeconds=480
}
export function rewardBite(w:World,id:number){
 const a=w.social!.fish[id]
 a.trust+=.06*(1-a.trust)
}

const busy=new Set(['受惊躲避','寻找礁缝','绕开惊吓区','回巢','礁间休息','结伴求偶','守护鱼卵','巢边巡护',
 '驱赶闯入者','争夺领地','退让','靠近清洁站','接受清洁','追食','啄食'])
// Only the closest interested residents respond. Hover is a weak stimulus
// and never displaces an active wave or teaches the fish to trust a keeper.
export function beckon(w:World,x:number,y:number,tier:number,hover=false){
 const group=w.social!
 if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>1600||y<0||y>900||
  ![0,1,2].includes(tier)||typeof hover!=='boolean'||hover&&group.call&&!group.call.hover)return 0
 const options:{id:number,score:number}[]=[]
 for(const [i,f] of w.animals.entries()){
  if(f.k>=8||!visibleFish(f,i,tier))continue
  const s=w.behavior![f.id],p=w.eco!.fish[f.id],a=group.fish[f.id]
  if(busy.has(s.mode)||w.events.some(e=>e.ids.includes(f.id))||w.tick-s.alarm<8*hz||
    s.fearMemory>.1&&hypot(x-s.fearX,y-s.fearY)<230||
    w.life?.nests.some(n=>w.life!.now>=n.paired&&w.life!.now<n.hatch&&(n.mother===f.id||n.father===f.id)))continue
  const d=hypot(x-f.x,y-f.y)
  const interest=.6*p.curiosity+.4*p.bold+.9*a.trust
  const reach=hover?76+92*interest:261+184*interest
  if(d>reach||f.k===2&&d>150)continue
  options.push({id:f.id,score:(d+27)/(.7+interest)})
 }
 const ids=options.sort((a,b)=>a.score-b.score).slice(0,hover?1:3).map(a=>a.id)
 if(ids.length)group.call={x,y,ids,hover,start:w.tick,at:w.eco!.lastUpdate,met:[]}
 return ids.length
}

export type Intent=[number,number,number,number]
export function approach(f:Fish,w:World):Intent|null{
 const call=w.social!.call
 if(!call)return null
 const rank=call.ids.indexOf(f.id)
 if(rank<0)return null
 const a=w.social!.fish[f.id],s=w.behavior![f.id],age=(w.tick-call.start)/hz
 if(s.alarm>=call.start||s.fearMemory>.1&&hypot(call.x-s.fearX,call.y-s.fearY)<230)return null
 const x=max(67,min(1533,call.x)),y=max(109,min(703,call.y))
 const d=hypot(x-f.x,y-f.y)
 if(!call.hover&&age>=1&&d<85&&!call.met.includes(f.id)){
  call.met.push(f.id)
  a.trust+=.025*(1-a.trust)
 }
 // Stagger approach and arc gently past the glass instead of gathering all
 // the fish at a single pixel. Transition through normal banking and inertia.
 const u=age*.67+rank*2.4+f.off,r=min(54,f.L*.44+rank*8)
 const tx=x+cos(u)*r,ty=y+sin(u)*r*.62
 const pace=d<82 ? .68 : call.hover ? .96 : 1.22+.18*a.trust
 s.mode=call.hover?'好奇靠近':'回应招手';s.target=0
 return [tx-f.x,1.25*(ty-f.y),.51*(107+rank*34-f.z),pace]
}

// Short, slightly offset passes. Retain each individual's own route so its
// partner cannot pull it out of a school or hard-lock the two headings.
export function accompany(f:Fish,w:World,phase:number,dx:number,dy:number,dz:number,pace:number):Intent|null{
 const a=w.social!.fish[f.id]
 if(a.bond<.48||cos(phase*2.1+f.id)<.71)return null
 const h=w.animals.find(h=>h.id===a.friend)!
 if(h.p!==f.p||busy.has(w.behavior![h.id].mode)||cos(f.a-h.a)<.52)return null
 const d=hypot(h.x-f.x,h.y-f.y,.5*(h.z-f.z))
 if(d>185||d<(f.L+h.L)*.52)return null
 const side=f.id<h.id?-1:1
 const s=w.behavior![f.id]
 s.mode='结伴并游';s.target=h.id
 const weight=.14*a.bond
 return [dx+weight*(cos(h.a)*h.v-dx+.48*(h.x-f.x)),dy+weight*(sin(h.pitch)*h.v-dy+.38*(h.y-f.y+side*f.L*.75)),
  dz+weight*(sin(h.a)*h.v-dz),pace]
}
