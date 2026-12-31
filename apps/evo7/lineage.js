'use strict';
const {DAY}=require('./origin/world');
const span=DAY*48;
function equip(w,b,p){
 if(b.w.length===115){
  b.w=b.w.concat(Array.from({length:16},()=>.36*(w.rng()-.5)));
 }
 if(b.w.length!==131)throw Error('invalid network');
 b.mem=Array(8).fill(0);b.site=0;
 b.clan=p?p.clan:b.id;
}
function reset(w,index){
 for(const b of w.b)b.clan=b.id;
 w.round={index,at:w.tick,initial:w.b.length,leader:0,history:[]};
}
function start(w){
 w.tides=w.tick;
 for(const b of w.b)equip(w,b,null);
 reset(w,1);record(w);
 w.log('家族观察开始 · '+w.b.length+' 支');
}
function ranked(w){
 const nums=new Map();
 for(const b of w.b)nums.set(b.clan,(nums.get(b.clan)||0)+1);
 return [...nums].sort((a,b)=>b[1]-a[1]||a[0]-b[0])
}
function record(w){
 const r=w.round,ls=ranked(w),[id,n]=ls[0];
 r.history.push([w.tick,ls]);
 if(r.leader!==id&&ls[1]?.[1]!==n){
  r.leader=id;
  if(n>=4)w.log('支系 #'+id+' 领先 · '+n+' 只存活')
 }
}
function step(w){
 const r=w.round;
 if((w.tick-r.at)%DAY===0)record(w);
 if(w.tick-r.at>=span||w.b.every(b=>b.birth===w.tick&&b.p===0)){
  const ls=ranked(w),reseed=w.b.every(b=>b.birth===w.tick&&b.p===0);
  if(reseed){if(r.history.at(-1)[0]===w.tick)r.history.pop();r.history.push([w.tick,[]])}
  w.hooks.round?.(r);
  w.log(reseed?'本轮支系全部消失':'第 '+r.index+' 轮结束 · '+ls.length+' 支存续，最多 '+ls[0][1]+' 只');
  reset(w,r.index+1);record(w)
 }
}
module.exports={equip,start,step,span,ranked};
