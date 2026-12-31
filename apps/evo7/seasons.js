'use strict';
const {DAY}=require('./origin/world');
const span=12*DAY;
const {areas:zones,zone}=require('./ecology');
const seasons=[
 ['春',1.30,[43,18,15,24]],['夏',1.12,[16,43,13,28]],
 ['秋',.98,[18,17,21,44]],['冬',.60,[15,14,50,21]]
];
const events={freeze:'寒潮',bloom:'藻华',clear:'恢复常态'};
function summary(w){
 const pop=[0,0,0,0],n=w.b.length;
 let armor=0,tooth=0;
 for(const b of w.b){pop[zone(b.x,b.y)]++;armor+=b.tr[7];tooth+=b.tr[6]}
 return {pop,n,armor:+(armor/n).toFixed(3),tooth:+(tooth/n).toFixed(3)}
}
function open(w,index){
 const c=w.climate;
 c.index=index;c.begin=summary(w);c.births=w.born;c.deaths=w.deaths;c.hunts=w.metrics.hunt;
 c.low=c.high=w.b.length;c.inflow=[0,0,0,0];c.food=[0,0,0,0];c.disturbed=!!c.storm;
 w.log('第 '+(1+(index>>2))+' 年 · '+seasons[index%4][0]+'季开始')
}
function start(w){
 w.climate={start:w.tick,storm:null,until:0};
 open(w,0);
}
function weather(w){
 const c=w.climate,[name,factor,weights]=seasons[c.index%4];
 const freeze=c.storm==='freeze',bloom=c.storm==='bloom';
 return {name,ice:freeze||c.index%4===3,rate:Math.round(w.supply*factor*(freeze?.55:bloom?1.65:1)),
  weights:freeze?[10,10,65,15]:bloom?[63,12,10,15]:weights}
}
function intervene(w,action){
 const c=w.climate;
 if(!Object.hasOwn(events,action)||typeof action!=='string'||(action==='clear'?!c.storm:!!c.storm))return false;
 c.storm=action==='clear'?null:action;c.until=c.storm?w.tick+3*DAY:0;c.disturbed=true;
 w.log(events[action]+(c.storm?' · 持续 3 天':''));return true
}
function scatter(w,weights){
 const r=w.rng()*100;
 let i=0,total=weights[0];while(i<3&&r>=total)total+=weights[++i];
 const x=(i%2)*720+14+692*w.rng(),y=(i>>1)*450+14+422*w.rng();
 const n=w.f.length;w.food(x,y);
 if(w.f.length>n){w.climate.food[i]++;w.bio.totals[3]++}
}
function regionCost(b,i,ice){
 const a=b.tr[7];
 // Charge for heavy armour in tidal currents. Warm water shelters from cold.
 return (ice&&i!==2?.052*(1.35-a):0)+(i===1?.115*a*a*b.v/2:i===0?-.024:i===2?.012:.019*a*a);
}
function migrate(w){
 const c=w.climate;
 c.begin=summary(w);c.births=w.born;c.deaths=w.deaths;c.hunts=w.metrics.hunt;
 c.low=c.high=w.b.length;c.disturbed=!!c.storm;
}
function report(w){
 const c=w.climate;
 return {index:c.index,arch:true,partial:w.eco.start>w.tick-span&&w.eco.start>=w.tick-((w.tick-c.start)%span||span),tick:w.tick,begin:c.begin,end:summary(w),born:w.born-c.births,dead:w.deaths-c.deaths,
   hunt:w.metrics.hunt-c.hunts,low:c.low,high:c.high,inflow:c.inflow,food:c.food,disturbed:c.disturbed}
}
function finish(w){
 const c=w.climate;
 c.low=Math.min(c.low,w.b.length);c.high=Math.max(c.high,w.b.length);
 if(c.storm&&w.tick>=c.until){w.log(events[c.storm]+'结束');c.storm=null;c.until=0}
 if((w.tick-c.start)%span===0){
  const row=report(w);
  w.hooks.season?.(row);
  w.log(seasons[c.index%4][0]+'季结束 · '+row.begin.n+' → '+row.end.n+' 只 · 捕食 '+row.hunt+' 次');
  open(w,c.index+1)
 }
}
function packet(w){
 const c=w.climate;
 return {...weather(w),...summary(w),zones,index:c.index,origin:c.start,elapsed:(w.tick-c.start)%span,span,
  storm:c.storm,until:c.until}
}
module.exports={migrate,start,weather,zone,scatter,finish,report,packet,regionCost,intervene,span};
