import assert from 'node:assert/strict'
import {initEco,updateEco,catchUpEco,ecoSnapshot} from './src/ecology.ts'
import {growHabitat,restoreHabitat} from './src/habitat.ts'
import {day} from './src/sky.ts'
const now=Date.parse('2026-12-29T10:00:00+08:00')/1e3
const fresh=()=>{const w={animals:[{id:5,k:2,seed:.17}],tick:0,version:3};initEco(w,now);w.version=5;return w}
const w=fresh(),old=fresh()
delete old.eco.habitat
initEco(old)
assert.deepEqual(w,old)
const view=ecoSnapshot(old)
view.habitat.flow=0
assert.equal(old.eco.habitat.flow,.5)
for(const k in w.eco.habitat)for(const v of [NaN,null,-1,1.01,undefined,Infinity]){
 assert.throws(()=>restoreHabitat({...w.eco.habitat,[k]:v}))
}
for(const field of ['light','quality','wind']){
 const a=fresh().eco,b=fresh().eco
 a.light=b.light=.7
 if(field!=='wind'){a[field]=1;b[field]=0}
 for(let i=0;i<288;i++){
  growHabitat(a,field==='wind'?1:.3,300);growHabitat(b,field==='wind'?0:.3,300)
  a.lastUpdate+=300;b.lastUpdate+=300
 }
 if(field==='wind')assert(a.habitat.flow>b.habitat.flow+.25)
 else assert(a.habitat.coral>b.habitat.coral+.02&&a.habitat.grass>b.habitat.grass+.1)
}
updateEco(w,{height:.8,wind:.1},300)
for(let i=0;i<20;i++)updateEco(old,{height:.8,wind:.1},15)
for(const k in w.eco.habitat)assert(Math.abs(w.eco.habitat[k]-old.eco.habitat[k])<.002)
catchUpEco(old,now+14*day)
const grown=structuredClone(old)
initEco(grown)
assert.deepEqual(grown,old)
assert(grown.eco.habitat.coral>.45&&grown.eco.habitat.grass>.46)
for(const days of [30,80,365]){
 catchUpEco(grown,now+days*day)
 restoreHabitat(grown.eco.habitat)
}
console.log('Habitat OK · v5 migration, light, water, wind, restart and a year offline')
