/* Find moments inside the existing estimated-weather journey. Discard the
 * scratch tree afterwards. The calendar keeps only days and branch numbers. */
'use strict';
window.YimuSeasons=(()=>{
 const plans={
   year:[
     ['seed','落种','close',0,w=>w.stage==='seed'],
     ['root','胚根','close',114,w=>w.stage==='root'],
     ['shoot','破土','close',1,w=>w.stage==='tree'&&w.seasons===1],
     ['larva','食叶幼虫','close',150,w=>w.visitor==='食叶幼虫'],
     ['red','红叶','tree',307,w=>w.red>=.45&&w.leaf>.18],
     ['winter','越冬芽','close',360,w=>w.stage==='tree'&&w.red>.45&&w.leaf<.02]
   ],
   canopy:[
     ['spring','新叶','tree',121,w=>w.stage==='tree'&&w.leaf>.42&&!w.red],
     ['diner','食叶幼虫','close',135,w=>w.visitor==='食叶幼虫'],
     ['bee','访花蜂','close',195,w=>w.visitor==='访花蜂'&&w.flowers],
     ['pod','青果','close',239,w=>w.fruit>0],
     ['bulbul','白头鹎','close',313,w=>w.visitor==='白头鹎'&&w.seeds>0],
     ['blackbird','乌鸫','close',324,w=>w.visitor==='乌鸫'&&w.seeds>0]
   ]
 };
 const modeFor=key=>Object.keys(plans).find(m=>plans[m].some(item=>item[0]===key));
 function* survey(first,mode,days){
   const w=structuredClone(first),seen=new Map(),plan=plans[mode];
   if(!plan)return [];
   for(let day=0;day<days;day++){
     if(day)Yimu.advance(w,24,null);
     const c=Yimu.cal(w.createdMs+w.tick*3600000);
     for(const [key,title,angle,want,check] of plan){
       const distance=Math.abs(day-want);
       if(!check(w)||distance>=(seen.get(key)?.distance??Infinity))continue;
       const visitor=['diner','larva','bee','bulbul','blackbird'].includes(key);
       const tips=key==='pod'?w.branches.filter(b=>!b.children&&!b.off&&b.len>1):[];
       const branch=visitor?w.perch:key==='pod'&&tips.length?tips[1%tips.length].i:0;
       if(visitor&&(!branch||!w.branches[branch-1]||w.branches[branch-1].off))continue;
       seen.set(key,{key,title,angle,day,date:c.date,label:c.m+' 月 '+c.day+' 日',distance,branch:branch||0})
     }
     if(day%20===0)yield day
   }
   return Array.from(seen.values()).sort((a,b)=>a.day-b.day)
 }
 const cache=new Map();
 let id=0;
 function collect(first,mode,days,done){
   const ticket=++id;
   const key=[first.seed,first.createdMs,first.tick,mode,days].join('/');
   if(cache.has(key)){
     const found=cache.get(key);queueMicrotask(()=>{if(ticket===id)done(found)});return
   }
   const steps=survey(first,mode,days);
   function chunk(){
     if(ticket!==id)return;
     const start=performance.now();
     do{
       const part=steps.next();
       if(part.done){
         if(cache.size>=4)cache.delete(cache.keys().next().value);
         cache.set(key,part.value);done(part.value);return
       }
     }while(performance.now()-start<8);
     setTimeout(chunk,4)
   }
   setTimeout(chunk,0)
 }
 return {modeFor,survey,collect,stop:()=>{id++}}
})();
