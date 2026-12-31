import type {Eco} from './ecology.ts'
import {day} from './sky.ts'

// An open reef. Population indices refer to different carrying capacities.
// Feeding transfers use common pool units, not literal grams or measured fish counts.
const unit=(v:number)=>Math.min(1,Math.max(0,v))
const relax=(v:number,target:number,rate:number,d:number)=>v+(target-v)*(-Math.expm1(-rate*d))
const initial={forage:.59,hunters:.4,recyclers:.42,refuge:.35,hunt:0,recycle:0,production:0,competition:0,balance:.88}
export type FoodWeb=typeof initial & {since:number,captures:number,pending:number,lastCatch:number}
const valid=(v:number)=>Number.isFinite(v)&&v>=0&&v<=1
const checkKeys=Object.keys(initial) as (keyof typeof initial)[]
const equivalents=12000
export function restoreWeb(now:number,saved?:FoodWeb):FoodWeb{
 if(saved===undefined)return {...initial,since:now,captures:0,pending:0,lastCatch:0}
 if(!saved||typeof saved!=='object'||Array.isArray(saved)||Object.keys(saved).length!==checkKeys.length+4||
    !checkKeys.every(k=>valid(saved[k]))||!Number.isFinite(saved.since)||saved.since<0||saved.since>now||
    !Number.isSafeInteger(saved.captures)||saved.captures<0||!valid(saved.pending)||saved.pending>=1||
    !Number.isFinite(saved.lastCatch)||(saved.captures===0?saved.lastCatch!==0:saved.lastCatch<saved.since||saved.lastCatch>now))
  throw Error('invalid food web')
 return saved
}
export type Resource='algae'|'phyto'|'zoo'|'prey'|'waste'
const resources:Resource[]=['algae','phyto','zoo','prey','waste']
const cost={algae:.00046,phyto:.00036,zoo:.00036,prey:.00049,waste:.0011}
export function appetite(){
 return {algae:0,phyto:0,zoo:0,prey:0,waste:0}
}
// Allocate once per guild rather than letting the first fish deplete the
// whole pool. Simultaneous demand lowers each forager's odds of finding food.
export function rations(e:Eco,demand:ReturnType<typeof appetite>,d:number){
 const share=appetite()
 let pressure=0,total=0
 for(const r of resources){
  const pool=e[r],wanted=demand[r]*cost[r]
  if(!wanted)continue
  const competing=wanted/d/(pool+.045)
  const access=pool/(pool+(r==='waste'?.032:.139))
  const interference=competing/(2.6+competing)
  const fraction=Math.min(pool/wanted,access*(1-.31*interference))
  e[r]=Math.max(0,pool-fraction*wanted)
  share[r]=fraction
  pressure+=wanted*interference
  total+=wanted
 }
 e.web.competition=relax(e.web.competition,total?pressure/total:0,32,d)
 return share
}
// One transfer, bounded by both available food and available space. Respiration,
// settling and tidal export leave the local pools. Immigration brings back some
// new biomass even after a prolonged cloudy spell or extreme feeding event.
export function planktonCycle(e:Eco,tide:number,d:number){
 const g=e.web,h=e.habitat
 const quiet=1-h.flow,clean=unit(.4*e.quality+.6*e.oxygen)
 g.refuge=unit(.44*h.grass+.36*h.coral+.12*h.film+.08*quiet)
 const exchange=tide*(.84+.36*h.flow+.82*Math.max(0,.77-e.quality))
 const decay=e.waste*(-Math.expm1(-(1.13+e.oxygen*(1.48+4.25*g.recyclers))*d))
 e.waste-=Math.min(e.waste,decay+e.waste*exchange*d*.77)
 const growthD=Math.min(.14*(1-g.recyclers),.113*decay)
 const lossD=.14*g.recyclers*(.32+.46*(1-clean))*d
 g.recyclers=unit(g.recyclers+(growthD-lossD)/.14)
 g.recyclers=relax(g.recyclers,.32,.26*exchange,d)
 g.recycle=unit(decay/(d*.56))
 e.nutrients=unit(e.nutrients+.72*decay+.55*lossD)
 // Producers share the same nutrients. If the pulse is small, split it according
 // to uptake demand instead of giving attached algae priority over the bloom.
 const sunlight=e.light*e.nutrients/(.18+e.nutrients)*d
 const wantA=4.6*sunlight*e.algae*(1-e.algae)
 const wantP=9.3*sunlight*e.phyto*(1-e.phyto)
 const fraction=Math.min(1,e.nutrients/Math.max(1e-20,wantA+wantP))
 const growthA=wantA*fraction,growthP=wantP*fraction
 e.nutrients=unit(e.nutrients-growthA-growthP)
 g.production=unit((growthA+growthP)/(d*1.62))
 const grazed=Math.min(e.phyto,.94*e.zoo*e.phyto*d)
 const hunted=Math.min(e.zoo,.31*e.prey*e.zoo*d)
 const scavenged=Math.min(e.waste,.48*e.prey*e.waste*d)
 const losses=(.16*e.algae+.22*e.phyto+.16*e.zoo+.093*e.prey)*d
 e.algae=unit(e.algae+growthA-.16*e.algae*d)
 e.phyto=unit(e.phyto+growthP-.22*e.phyto*d-grazed)
 e.zoo=unit(e.zoo+.61*grazed-.16*e.zoo*d-hunted)
 e.prey=unit(e.prey+.6*hunted+.56*scavenged-.093*e.prey*d)
 e.waste=unit(e.waste-scavenged+.53*losses+.19*(grazed+hunted+scavenged)+.28*lossD)
 e.algae=relax(e.algae,.55,.32*exchange,d)
 e.phyto=relax(e.phyto,.53,.66*exchange,d)
 e.zoo=relax(e.zoo,.57,.85*exchange,d)
 e.prey=relax(e.prey,.54,.38*exchange,d)
 e.nutrients=relax(e.nutrients,.44,1.04*exchange,d)
}
export function microSchools(e:Eco,d:number,seconds:number,food:number){
 const g=e.web
 const clean=unit(.42*e.quality+.58*e.oxygen)
 // Light aids detection. More seagrass and coral shelter small prey. Rain
 // and turbidity attenuate the lighting upstream in the ordinary sky model.
 const find=(.33+.67*Math.sqrt(e.light))*(1-.72*g.refuge)*(.48+.52*clean)
 const eaten=Math.min(g.forage,.88*find*g.hunters*g.forage*d)
 const rate=eaten/d
 g.hunt=unit(rate/.18)
 // Carry the fractional count between frames and across restarts. Estimate
 // the last crossing time within this step, including a five-minute catch-up.
 const added=eaten*equivalents,progress=g.pending+added
 const catches=Math.floor(progress)
 g.pending=progress-catches
 if(catches){
  g.captures+=catches
  g.lastCatch=e.lastUpdate+seconds*(1-g.pending/added)
 }
 const gainF=.59*food*(1-g.forage)*clean
 const gainH=.49*(.62*eaten)*(1-g.hunters)*clean
 const lossF=.62*g.forage*(.057+.16*(1-clean))*d
 const lossH=.35*g.hunters*(.096+.18*(1-clean))*d
 g.forage=unit(g.forage-eaten+(gainF-lossF)/.62)
 g.hunters=unit(g.hunters+(gainH-lossH)/.35)
 const tide=.15+.46*e.habitat.flow
 g.forage=relax(g.forage,.62+.14*g.refuge,tide,d)
 g.hunters=relax(g.hunters,.35,.58*tide,d)
 e.waste=unit(e.waste+.25*(food-gainF+.62*eaten-gainH)+.51*(lossF+lossH))
}
export function webBalance(e:Eco){
 const g=e.web
 const weakest=Math.min(1,g.forage/.36,g.hunters/.25,g.recyclers/.21,e.zoo/.25,e.prey/.27,e.phyto/.3,e.algae/.35)
 g.balance=unit(.4*e.quality+.27*e.oxygen+.21*weakest+.12*(1-g.competition))
}
