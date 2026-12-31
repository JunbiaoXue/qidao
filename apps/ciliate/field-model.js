'use strict'
const {parentPort,workerData}=require('node:worker_threads')
const S=require('./web/engine'),Bay=require('./web/reef')
// Localized particles stand in for food-rich microbial sediment in these
// isolated slides. Move existing charged particles, never create new ones.
function collect(w){
 const bed=w.bed
 if(!bed)return
 const center=S.index(bed.x,bed.y)
 for(let j=0;j<48;j++){
   const k=(bed.idx+j)%w.star.length
   if(k!==center&&w.star[k]>2&&w.star[center]<110){w.star[k]--;w.star[center]++;bed.captured++}
 }
 bed.idx=(bed.idx+48)%w.star.length
}
function split(input){
 const parent=input.w||S.create(543)
 parent.run=true
 if(!input.w)S.step(parent,148)
 S.validate(parent)
 const tick=parent.t,p=parent.cell
 // Require sufficient energy and a complete membrane in this single-cell model.
 for(let i=0;p.alive&&i<600&&(p.w<4*S.Q||p.mem.some(n=>n!==2));i++)S.step(parent)
 if(!p.alive||p.w<4*S.Q||p.mem.some(n=>n!==2))throw Error('个体解体、膜不完整或能量不足，暂时无法分裂。可换另一支系。')
 const children=[],groups=[]
 for(let i=0;i<2;i++){
   const w=structuredClone(parent),c=w.cell
   // Each daughter inhabits its own copy of the environment and membrane.
   // Set opening balances to exclude ATP and B★ carried off by its sibling.
   c.w=i?Math.floor(p.w/2):Math.ceil(p.w/2);c.store=i?0:p.store
   w.base.energy-=(p.w-c.w)+(p.store-c.store)*8*S.Q
   w.base.b-=p.store-c.store
   c.a=S.angle(p.a+(i?1:-1)*Math.PI/6)
   c.signal=null;c.vx=c.vy=0;w.brain.prev=null;w.trail=[]
   S.validate(w)
   const initial=c.w,stock=c.store,ate=w.stats.absorbed
   if(i){
     if(input.kind==='bed'){
       w.bed={x:S.clamp(c.x+3*Math.cos(c.a),3,44),y:S.clamp(c.y+3*Math.sin(c.a),3,28),idx:0,captured:0}
       collect(w)
     }
     if(input.kind==='flow')S.apply(w,{type:'habitat',key:'flow',value:'ebb'})
     if(input.kind==='salt')S.apply(w,{type:'life',key:'salt',x:c.x,y:c.y})
     if(input.kind==='food')S.apply(w,{type:'stim',kind:'food',relative:true,level:2})
   }
   const rows=[]
   for(let j=0;j<=40;j++){
     if(j){collect(w);S.step(w,10)}
     rows.push({t:j/2,x:c.x,y:c.y,a:c.a,energy:c.w,food:w.stats.absorbed-ate,mode:S.acts[c.mode],why:c.why,alive:c.alive})
   }
   S.validate(w)
   groups.push({initial,stock,rows,bed:w.bed,label:c.alive?Bay.describe(w).zone:'已解体'})
   children.push(w)
 }
 return {children,groups,serial:'P-'+String(parent.serial).padStart(2,'0'),tick:parent.t,wait:(parent.t-tick)/20,kind:input.kind,
  energy:p.w,stock:p.store,rocks:Bay.rocks(parent.hab),x:p.x,y:p.y}
}
if(parentPort)try{parentPort.postMessage(split(workerData))}catch(e){parentPort.postMessage({error:e.message})}
module.exports={split}
