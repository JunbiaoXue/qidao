'use strict';
importScripts('engine.js');
const E=self.Colony;
let start,branch,reference,inputs=[],grove=false;
function make(data){
 start=data.world;branch=structuredClone(start);reference=structuredClone(start);inputs=[];grove=!!data.grove;
}
function advance(amount,target){
 let remaining=amount,at=performance.now();
 while(remaining>0&&!(branch.ended&&reference.ended)){
  if(target&&(target==='firstFood'?branch.stats.deliveries>0:branch.first[target]!=null))break;
  const n=target?1:Math.min(24,remaining);
  if(!branch.ended)E.advance(branch,n);
  if(!reference.ended)E.advance(reference,n);
  remaining-=n;
  if(performance.now()-at>160){at=performance.now();postMessage({progress:true,days:Math.floor(branch.hour/24)+1})}
 }
}
function change(op,value){
 if(E.intervene(branch,op,value))inputs.push({at:branch.hour,op,value});
}
self.onmessage=e=>{
 try{
  const a=e.data;
  if(a.cmd==='init'){
   make(a);
   if(grove){
    if(!branch.nest.open)advance(24*140,'open');
    if(branch.nest.open){change('sugar',.25);advance(1)}
   }
  }else if(a.cmd==='step')advance(a.n,a.target);
  else if(a.cmd==='act')change(a.op,a.value);
  else if(a.cmd==='reset'){make({world:start})}
  else if(a.cmd==='look'){
    const w=structuredClone(start);
    for(const i of inputs){
     if(i.at>a.hour)break;
     E.advance(w,i.at-w.hour);E.intervene(w,i.op,i.value)
    }
    E.advance(w,a.hour-w.hour);
    const frame=E.view(w);
    if(a.ant&&!frame.ants.some(x=>x.id===a.ant)){const q=E.detail(w,a.ant);if(q?.alive)frame.ants.splice(399,1,q)}
    postMessage({frame});return
  }
  else if(a.cmd==='detail'){postMessage({detail:E.detail(a.ref?reference:branch,a.id),id:a.id});return}
  else throw Error('bad command');
  postMessage({view:E.view(branch),ref:E.view(reference),start:start.hour,inputs,grove})
 }catch(e){postMessage({error:String(e.message)})}
}
