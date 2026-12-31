/* Two disposable copies, hourly forcing, one engine. No access to the main world. */
(function(make){
 if(typeof module==='object'&&module.exports)module.exports=make(require('../engine.js'));
 else window.TreeTwins=make(window.Yimu)
})(function(E){
 'use strict';
 const H=3600000;
 function spring(){return E.create(13,Date.parse('2027-03-01T00:00:00+08:00'))}
 function run(source,config){
   const {days=21,mm=35,shift=0,shade=0,rain='daily',spring=false}=config;
   if(![21,90,365].includes(days)||![mm,shift,shade].every(Number.isFinite)||mm<0||mm>105||Math.abs(shift)>8||shade<0||shade>60||!['early','daily','late'].includes(rain))throw Error('参数超出范围');
   const fork=()=>[structuredClone(source),structuredClone(source)];
   let copies=fork(),now=0;
   const applied=[0,0];
   return function(day){
     if(!Number.isInteger(day)||day<0||day>days)throw Error('天数超出范围');
     if(day<now){copies=fork();now=0;applied.fill(0)}
     for(;now<day;now++){
       for(let i=0;i<24;i++){
         const t=source.createdMs+copies[0].tick*H,h=E.cal(t).hour;
         const climate=spring?{temp:19+5*Math.cos((h-14)*Math.PI/12),wind:10,cloud:28,rainMM:0,estimate:true}:E.weatherAt(source,t);
         for(let j=0;j<2;j++){
           const schedule=j?rain:'early';
           const dose=schedule==='daily'?mm/7:now===(schedule==='early'?0:6)?mm:0;
           // Day 8 through 21 is dry for both trees. In extended trials,
           // both return to identical seasonal rainfall on day 22.
           const rainMM=now>=21?climate.rainMM:now<7&&h===9?dose:0;
           applied[j]+=rainMM;
           E.advance(copies[j],1,{...climate,rainMM,temp:climate.temp+shift*j,cloud:Math.min(100,climate.cloud+j*shade),estimate:true})
         }
       }
     }
     return copies.map((w,i)=>({...E.frame(w),climate:w.climate,rainTotal:+applied[i].toFixed(2),milestones:w.events.filter(e=>e.at>source.createdMs+source.tick*H)}))
   }
 }
 return {spring,run}
});
