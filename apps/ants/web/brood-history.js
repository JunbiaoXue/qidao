/* Only the first brood, only the hours already lived. A new worker gets its
   own structured clone from the nearest saved checkpoint. The main clock and
   the optional laboratory branch are never written from here. */
'use strict';
importScripts('engine.js');
const E=self.Colony,types=['egg','larva','pupa','worker'];
function values(world,{family,hour,inputs}){
 const from=Math.min(...family.map(a=>a.born));
 const until=Math.min(hour,Math.max(...family.map(a=>Math.min(a.died??hour,(a.marks.worker??hour)+72))));
 if(!family.length||!Number.isSafeInteger(until)||until<from||world.hour>from||until-world.hour>12000)throw Error('range');
 const tracks={};
 for(const a of family)tracks[a.id]=new Uint16Array(until-from+1);
 const changes=(inputs||[]).filter(i=>i.at>=world.hour&&i.at<=until);
 let n=0;
 while(world.hour<=until){
  const h=world.hour;
  while(changes[n]?.at===h){
   const i=changes[n++];E.intervene(world,i.op,i.value)
  }
  if(h>=from)for(const a of family){
   if(h<a.born||h>(a.died??until))continue;
   const m=E.detail(world,a.id);
   if(!m||m.born!==a.born||m.alive!==(h!==a.died))throw Error('record');
   const stage=types.findLastIndex(k=>a.marks[k]!=null&&a.marks[k]<=h);
   if(stage<0||types[stage]!==m.stage)throw Error('stage');
   if((h===hour||h===a.died||h===until&&a.died==null)&&m.progress!==a.progress)throw Error('clock');
   tracks[a.id][h-from]=1+stage*1001+Math.round(m.progress*1000)
  }
  if(h===until)break;
  E.advance(world,1);if(world.hour===h)throw Error('end')
 }
 return {tracks,from,until}
}
self.onmessage=async e=>{
 try{
  const request=e.data;
  const res=await fetch('api/copy?hour='+request.start,{cache:'no-store',signal:AbortSignal.timeout(12000)});
  if(!res.ok)throw Error('read');
  const w=await res.json();if(w.hour!==request.start)throw Error('changed');
  const out=values(w,request);
  postMessage(out,Object.values(out.tracks).map(t=>t.buffer))
 }catch{postMessage({unavailable:true})}
};
