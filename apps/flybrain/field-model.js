'use strict'
const {parentPort,workerData}=require('node:worker_threads')
const S=require('./world'),Brain=require('./brain'),Mind=require('./web/mind')
function compare(input){
 const base=input.w||S.create(),b=Brain.create(),start=input.b||Buffer.alloc(b.bytes)
 const groups=[]
 for(const times of input.times){
   const w=structuredClone(base),rows=[],f=w.f
   w.run=true;b.unpack(start)
   if(input.freeze){
     Mind.clear(w)
     S.apply(w,{type:'learning',hold:groups.length===1})
   }
   let z=f.z,count=0
   const schedule=[...times,210]
   for(let t=0;t<=250;t++){
      if(schedule.includes(t)){
        const type=input.kind
        let x=f.x,y=f.y
        if(type==='danger'){
          const walls=S.rocks.concat(w.life.blocks)
          let ok=false
          for(let k=0;k<24;k++){
            const a=f.a+k*Math.PI/12
            x=f.x+42*Math.cos(a);y=f.y+42*Math.sin(a)
            if(x>=34&&x<=966&&y>=34&&y<=586&&!walls.some(o=>Math.hypot(x-o.x,y-o.y)<o.r+15)){ok=true;break}
          }
          if(!ok)throw Error('果蝇周围没有可放置气味的空地')
        }
        S.apply(w,{type,x,y,a:f.a})
      }
      S.advance(w,b)
      const up=f.z>0&&z<=0,down=f.z<=0&&z>0
      if(up)count++
      z=f.z
      rows.push({t:t/10,x:f.x,y:f.y,z:f.z,a:f.a,up,down,count,mode:S.tags[f.s],why:f.reason,
        spikes:w.net.spikes,mechanical:w.net.totals[2],motor:w.net.totals[4],olfactory:w.net.totals[1],visual:w.net.totals[0],
        stress:f.stress,hab:w.mem.hab})
   }
   groups.push({rows,times:schedule,label:count+' 次离地'})
 }
 return {groups,kind:input.kind,freeze:!!input.freeze,serial:base.serial,tick:base.t}
}
if(parentPort)try{parentPort.postMessage(compare(workerData))}catch(e){parentPort.postMessage({error:e.message})}
module.exports={compare}
