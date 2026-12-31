/* Both the shared clock and its controls use the same conversion factors. */
(function(root,build){
 const api=build();
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else root.TreeTempo=api
})(typeof window==='undefined'?null:window,()=>{
 'use strict';
 const rates=[1,24,240,1440,8640,43200];
 const legends=['按原速生长','1 小时过一天','6 分钟过一天','1 分钟过一天','10 秒过一天','2 秒过一天'];
 const label=value=>legends[rates.indexOf(value)];
 function choose(clock,stage,value,goal='year'){
  if(!rates.includes(value))throw Error('Invalid speed');
  if(value===1){clock.speed=1;delete clock.run;return}
  if(!['root','sprout','month','year'].includes(goal)||stage==='dead'||
    (goal==='root'&&stage!=='seed')||(goal==='sprout'&&!['seed','root'].includes(stage)))throw Error('Invalid goal');
  clock.speed=value;
  clock.run={goal,start:clock.tick,until:clock.tick+(goal==='month'?30:365)*24};
  delete clock.reached;
 }
 // Tick in simulated hours. If a goal falls inside this batch, spend the
 // remaining wall time at 1×. Keep fractions across manual rate changes.
 function advance(clock,now,step,checkpoint){
  const ms=Math.max(0,now-clock.stamp);
  clock.stamp=Math.max(now,clock.stamp);
  clock.carry+=ms*clock.speed/3600000;
  const nearest=Math.round(clock.carry);
  if(Math.abs(clock.carry-nearest)<1e-9)clock.carry=nearest;
  if(ms>0&&clock.speed>1)clock.simulated=true;
  for(let n=0;n<240&&clock.carry>=1;n++){
   const stage=step(clock.tick+1);
   clock.tick++;clock.carry-=1;
   const run=clock.run;
   const reached=run&&(run.goal==='root'&&stage==='root'||run.goal==='sprout'&&stage==='tree');
   const end=run&&(reached||clock.tick>=run.until||stage==='dead');
   if(end){
    clock.reached={tick:clock.tick,goal:stage==='dead'?'dead':reached?run.goal:run.goal==='month'?'month':'year'};
    clock.carry/=clock.speed;
    choose(clock,stage,1)
   }
   checkpoint(!!end)
  }
 }
 return {rates,label,choose,advance}
});
