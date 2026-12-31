import {appetite,rations,restoreWeb,planktonCycle,microSchools,webBalance,type Resource,type FoodWeb} from './foodweb.ts'
import {growHabitat,restoreHabitat,type Habitat} from './habitat.ts'
import {day,sceneSky} from './sky.ts'

// Relative densities in an open reef. This is a gentle display simulation, not a
// chemistry model. Substrate pools exchange matter with the surrounding water.
// Biomass of small prey is aggregate, never deducted from the named residents.
type Menu=[kind:string,diet:string,a:Resource,b:Resource,aShare:number,metabolism:number,night?:boolean]
const menus:Menu[]=[
 ['肉食','底栖小动物','prey','prey',1,1],
 ['杂食','藻类、浮游动物','algae','zoo',.7,1],
 ['杂食','浮游动物、藻类','zoo','algae',.72,1.08],
 ['杂食','底栖小动物、藻类','prey','algae',.61,.98],
 ['草食','礁面藻类','algae','algae',1,1.04],
 ['肉食','小型浮游动物','zoo','zoo',1,1.12],
 ['杂食','浮游动物、浮游植物','zoo','phyto',.8,1.13],
 ['肉食','浮游动物','zoo','zoo',1,1.12],
 ['滤食','浮游动物','zoo','zoo',1,.68],
 ['草食','海藻与海草','algae','algae',1,.72],
 ['肉食','底栖小动物','prey','prey',1,.87],
 ['肉食','小型浮游动物','zoo','zoo',1,1.18],
 ['肉食','底栖小动物','prey','prey',1,.89,true],
 ['杂食','小型底栖动物、碎屑','prey','waste',.67,.92],
 ['腐食','有机碎屑、藻类','waste','algae',.76,.83,true],
 ['肉食','底栖小动物、碎屑','prey','waste',.85,.57,true],
 ['混合营养','共生藻供能、浮游动物','zoo','zoo',1,.48],
 ['摄食','浮游植物、浮游动物','phyto','zoo',.85,.46,true]
]
export type EcoFish={
 hunger:number,energy:number,health:number,bold:number,curiosity:number,activity:number,aggression:number,
 ageDays:number,mass:number,diet:string,kind:string,foraging:boolean,fed:number,natural:number
}
export type Eco={
 habitat:Habitat,web:FoodWeb,
 fish:Record<number,EcoFish>,algae:number,phyto:number,zoo:number,prey:number,nutrients:number,waste:number,
 oxygen:number,quality:number,light:number,day:number,consumed:number,uneaten:number,natural:number,lastUpdate:number
}
type Animal={id:number,k:number,seed:number}
type Tank={version:number,tick:number,animals:Animal[],eco?:Eco,life?:{young:Array<{born:number,mature:number,depart:number}>}}
type Sky={height?:number,cloud?:number,rain?:number,fog?:number,rest?:number,mix?:number[],wind?:number}
const {max,min,abs,exp,sin,PI}=Math
const unit=(x:number)=>min(1,max(0,x))
const finite=(x:number)=>Number.isFinite(x)&&x>=0
const fraction=(x:number)=>finite(x)&&x<=1
const integer=(x:number)=>Number.isSafeInteger(x)&&x>=0
const waterFields=['algae','phyto','zoo','prey','nutrients','waste','oxygen','quality','light'] as const
const personalFields=['hunger','energy','health','bold','curiosity','activity','aggression'] as const
function verify(w:Tank){
 const e=w.eco
 if(!e||!e.fish||Array.isArray(e.fish)||typeof e.fish!=='object'||Object.keys(e.fish).length!==w.animals.length||
   !waterFields.every(key=>fraction(e[key]))||!finite(e.day)||!finite(e.lastUpdate)||e.lastUpdate>253402300799||
   !integer(e.consumed)||!integer(e.uneaten)||!finite(e.natural))throw Error('invalid reef ecology')
 let consumed=0,natural=0
 for(const f of w.animals){
  const p=e.fish[f.id]
  if(!p||!personalFields.every(key=>fraction(p[key]))||!finite(p.ageDays)||!finite(p.mass)||p.mass<.86||p.mass>1.12||
    !integer(p.fed)||!finite(p.natural)||typeof p.foraging!=='boolean'||p.kind!==menus[f.k][0]||p.diet!==menus[f.k][1])throw Error('invalid resident ecology')
  consumed+=p.fed;natural+=p.natural
 }
 if(consumed!==e.consumed||abs(natural-e.natural)>1e-6*max(1,natural))throw Error('invalid feeding totals')
 e.habitat=restoreHabitat(e.habitat)
 const legacy=e.web===undefined
 e.web=restoreWeb(e.lastUpdate,e.web)
 if(legacy)webBalance(e)
 return e
}
function sunlight(s:Sky){
 const direct=unit(s.height??(1-(s.rest??0)))
 const diffuse=(s.mix?.[0]??direct)+.23*((s.mix?.[1]??0)+(s.mix?.[3]??0))
 return unit((.72*direct+.28*diffuse)*(1-.39*unit(s.cloud??0)-.14*unit(s.rain??0)-.09*unit(s.fog??0)))
}
function water(e:Eco){
 // Rapid accumulation of uneaten food matters much more than normal grazing.
 e.quality=unit(1-.65*e.waste-.44*max(0,e.nutrients-.53)-.12*max(0,e.phyto-.78)-.78*max(0,.81-e.oxygen))
 webBalance(e)
}
export function initEco(w:Tank,nowSec=Math.floor(Date.now()/1000),fresh=false):Eco{
 if(w.version>=4&&!fresh)return verify(w)
 if(!finite(nowSec))throw Error('invalid ecology clock')
 const age=w.tick/15/day
 const e:Eco={habitat:restoreHabitat(),web:restoreWeb(nowSec),fish:{},algae:.61,phyto:.56,zoo:.52,prey:.57,nutrients:.38,waste:.075,oxygen:.89,
  quality:0,light:sunlight(sceneSky(nowSec,null)),day:age,consumed:0,uneaten:0,natural:0,lastUpdate:nowSec}
 for(const f of w.animals){
  let seed=(Math.floor(f.seed*4294967296)^Math.imul(f.id,0x9e3779b1))>>>0
  const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const [kind,diet]=menus[f.k]
  e.fish[f.id]={kind,diet,ageDays:age,mass:1,foraging:false,natural:0,fed:0,
   hunger:.48+.22*random(),energy:.79+.16*random(),health:.95+.05*random(),
   bold:.12+.81*random(),curiosity:.1+.84*random(),activity:.2+.75*random(),aggression:.06+.78*random()}
 }
 water(e)
 w.eco=e
 return e
}
const satiation=(p:EcoFish)=>.063+.022*(1-p.activity)
export function feedEco(w:Tank,fishId:number){
 const e=w.eco!,p=e.fish[fishId]
 if(!p)throw Error('unrecognized consumer')
 const benefit=min(satiation(p),p.hunger)
 p.hunger=unit(p.hunger-benefit)
 p.energy=unit(p.energy+.42*benefit)
 p.foraging=false
 p.fed++;e.consumed++
 e.waste=unit(e.waste+.00052+.0018*(1-benefit/satiation(p)))
 water(e)
}
export function wasteEco(w:Tank,n:number){
 if(!integer(n))throw Error('invalid pellet count')
 const e=w.eco!
 e.uneaten+=n
 e.waste=unit(e.waste+n*.0052)
 water(e)
}
function relax(x:number,target:number,rate:number,d:number){
 return x+(target-x)*(1-exp(-rate*d))
}
// A stressed reef exchanges more water with the open sea. Activity returns
// smoothly to zero after recovery. No change to sunlight or the simulation rate.
export function regulation(e:Pick<Eco,'quality'|'waste'|'oxygen'>){
 return unit(max((.79-e.quality)/.32,(.71-e.oxygen)/.19,(e.waste-.28)/.49))
}
function advance(w:Tank,sky:Sky,seconds:number){
 const e=w.eco!,d=seconds/day,t=e.lastUpdate+seconds*.5
 const light=e.light=sunlight(sky)
 const night=unit(sky.mix?.[2]??sky.rest??(1-light))
 const tide=.84+.16*sin(t*2*PI/44714)
 planktonCycle(e,tide,d)
 const demand=appetite()
 let consumption=0,activity=0,fry=0
 // Shares are solved against the same snapshot for adults, fry and the
 // plankton-eating shoals. No resident gets first choice by array order.
 for(const f of w.life?.young??[]){
  if(t<f.born||t>=f.depart)continue
  fry+=.14+.86*unit((t-f.born)/(f.mature-f.born))
 }
 activity+=fry
 demand.zoo=d*fry*10.5
 demand.phyto=d*fry*3.5
 const shoals=e.web.forage*(.48+.52*Math.sqrt(light))*d
 demand.zoo+=shoals*420
 demand.phyto+=shoals*310
 const meals:Array<{p:EcoFish,a:Resource,b:Resource,first:number,second:number,foraging:boolean,motion:number}>=[]
 for(const f of w.animals){
  const p=e.fish[f.id]
  const [,,a,b,ratio,base,nocturnal]=menus[f.k]
  const awake=nocturnal?night:1-night
  const motion=(.52+.48*awake)*(.76+.48*p.activity)
  const metabolic=base*(.49+.55*motion)
  activity+=motion
  p.ageDays+=d
  const symbiosis=f.k===16?.78*light:0
  p.hunger=unit(p.hunger+max(0,metabolic-symbiosis)*d)
  // Individual feeding bouts are clock-driven and persist across resumption.
  // Strong hunger overrides normal rest. Natural intake tapers at satiety.
  const phase=sin((t%3600)*2*PI/3600+f.seed*42+f.id*.94)
  const drive=unit((p.hunger-.265+.025*p.curiosity)*4.6)
  const bout=unit((phase+.22)*1.52+.55*drive)
  const hunting=unit(.135+.76*bout+.35*max(0,p.hunger-.56))
  // In a long night a hungry diurnal fish leaves shelter for a short
  // foraging bout. Regular day/night patterns remain until hunger rises.
  const urgency=unit((p.hunger-.60)/.22)
  const opportunity=.34+.66*max(awake,.78*urgency)
  const wanted=d*base*3.65*drive*hunting*opportunity/satiation(p)
  const first=wanted*ratio,second=wanted-first
  demand[a]+=first
  demand[b]+=second
  meals.push({p,a,b,first,second,motion,foraging:drive>.23&&hunting>.58&&(awake>.4||p.hunger>.63)})
 }
 const share=rations(e,demand,d)
 const fryIntake=fry*d*(share.zoo*10.5+share.phyto*3.5)
 e.waste=unit(e.waste+fryIntake*.00014)
 microSchools(e,d,seconds,shoals*(share.zoo*420+share.phyto*310)*.00036)
 for(const {p,a,b,first,second,foraging,motion} of meals){
  const actual=share[a]*first+share[b]*second
  const intake=actual*satiation(p)
  p.hunger=unit(p.hunger-intake)
  p.foraging=actual>0&&foraging
  consumption+=actual
  p.natural+=actual
  const resilience=min(e.oxygen+.08,e.quality+.11,1)
  const fatigue=unit((p.hunger-.48)*1.88)
  const target=unit(1.02-.128*motion-.51*fatigue-.54*(1-resilience))
  p.energy=unit(relax(p.energy,target,5.8,d)+.32*intake)
  const stress=.65*fatigue+.51*max(0,.64-p.energy)+.76*max(0,.83-e.quality)+.56*max(0,.73-e.oxygen)
  p.health=unit(relax(p.health,unit(.987-stress),stress>.2?1.48:.87,d))
  const massTarget=.86+.26*unit(.622+.93*(.384-p.hunger)-.73*(1-p.health))
  p.mass=max(.86,min(1.12,relax(p.mass,massTarget,.39,d)))
 }
 e.natural+=consumption
 e.waste=unit(e.waste+consumption*.00014)
 const response=regulation(e)
 if(response>0){
  e.waste*=Math.exp(-3.5*response*d)
  e.nutrients=relax(e.nutrients,.4,1.9*response,d)
  e.oxygen=relax(e.oxygen,.91,14*response,d)
 }
 const air=.846+.03*(sky.wind??0)+.021*tide
 const dissolved=.032*light*e.habitat.grass-.014*e.web.recycle-.008*(e.web.forage+e.web.hunters)
 const oxygen=air+dissolved+.143*light*(e.algae+e.phyto)-.41*e.waste-.042*(1-light)*(e.algae+e.phyto)-.021*activity/48
 e.oxygen=unit(relax(e.oxygen,unit(oxygen),10.4,d))
 water(e)
 growHabitat(e,sky.wind??0,seconds)
 e.day+=d;e.lastUpdate+=seconds
}
export function updateEco(w:Tank,sky:Sky,elapsedSeconds=15){
 if(!finite(elapsedSeconds))throw Error('invalid ecology duration')
 if(elapsedSeconds>day)return catchUpEco(w,w.eco!.lastUpdate+elapsedSeconds)
 for(let remaining=elapsedSeconds;remaining>0;remaining-=300)advance(w,sky,min(remaining,300))
}
export function catchUpEco(w:Tank,nowSec:number,afterStep?:(cutoff?:number)=>void){
 const e=w.eco!
 if(!finite(nowSec)||nowSec>253402300799)throw Error('invalid ecology clock')
 // Never run a negative step or duplicate intake on a backward clock change.
 if(nowSec<=e.lastUpdate)return
 const skipped=max(0,nowSec-e.lastUpdate-30*day)
 if(skipped){
  e.day+=skipped/day;e.lastUpdate+=skipped
  for(const f of w.animals)e.fish[f.id].ageDays+=skipped/day
  afterStep?.(e.lastUpdate)
 }
 // Integrate only the last month. The actual historical weather is unknown,
 // so use estimated solar elevation and neutral weather for each five minutes.
 while(nowSec-e.lastUpdate>1e-6){
  const span=min(300,nowSec-e.lastUpdate)
  advance(w,sceneSky(e.lastUpdate+span/2,null),span)
  afterStep?.()
 }
 e.lastUpdate=nowSec
}
const round=(n:number)=>Math.round(n*10000)/10000
export function ecoSnapshot(w:Tank):Eco{
 const e=w.eco!,out:Eco={...e,web:{...e.web},habitat:{...e.habitat},fish:{},day:round(e.day),natural:round(e.natural)}
 for(const key of waterFields)out[key]=round(e[key])
 for(const f of w.animals){
  const p=e.fish[f.id]
  const q={...p,ageDays:round(p.ageDays),mass:round(p.mass),natural:round(p.natural)}
  for(const key of personalFields)q[key]=round(p[key])
  out.fish[f.id]=q
 }
 return out
}
