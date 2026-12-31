import type {Eco} from './ecology.ts'
import {day} from './sky.ts'

const initial={coral:.35,grass:.35,film:.18,plankton:.45,flow:.5}
export type Habitat=typeof initial
const clamp=(n:number)=>Math.max(0,Math.min(1,n))
export function restoreHabitat(saved?:Habitat){
 if(saved===undefined)return {...initial}
 if(!saved||typeof saved!=='object'||Array.isArray(saved))throw Error('invalid habitat')
 for(const key of Object.keys(initial) as Array<keyof Habitat>){
  const n=saved[key]
  if(!Number.isFinite(n)||n<0||n>1)throw Error('invalid habitat '+key)
 }
 return saved
}
// Fractional coverage and activity indices, not lifetimes or a tide forecast.
// Integrating in seconds keeps the reef on the server clock even with no viewers.
export function growHabitat(e:Eco,wind:number,seconds:number){
 const h=e.habitat,t=e.lastUpdate+seconds*.5
 const drift=(now:number,goal:number,days:number)=>now+(clamp(goal)-now)*(-Math.expm1(-seconds/(day*days)))
 const tidal=.43+.24*Math.sin(t*2*Math.PI/44714)
 h.flow=drift(h.flow,tidal+.32*clamp(wind),.004)
 const vitality=clamp(1.25*Math.min(e.quality,e.oxygen+.12)-.24)
 const fertilized=e.nutrients/(.12+e.nutrients)
 const lit=Math.sqrt(e.light)
 h.plankton=drift(h.plankton,.54*e.phyto+.36*e.zoo+.16*h.flow,.11)
 h.film=drift(h.film,e.algae*(.27+.6*lit+.33*fertilized)+e.waste*.32-h.flow*.11,.74)
 h.grass=drift(h.grass,vitality*(.26+fertilized*(.26+1.52*lit)),1.65)
 h.coral=drift(h.coral,vitality*(.39+.44*lit+.34*h.plankton+.14*h.flow-.31*Math.max(0,h.film-.57)),3.8)
}
