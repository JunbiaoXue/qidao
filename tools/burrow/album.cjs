'use strict';
// A separate simulated colony, never a copy of a visitor's nest. All eleven
// observations + prologue are projected at build time from the same seed.
const E=require('../../apps/ants/engine.js');
const chapters=[
 [20,'room','一间空屋','蚁后封住了初生室的入口。离第一枚卵出现，还有三个多昼夜。'],
 [110,'room','第二枚卵','巢里有了两枚卵。蚁后占了第一个编号，刚产下的这一枚叫三号。'],
 [233,'touch','八枚卵','三号比二号晚了 15 小时来到这里。现在，它的发育进度已经超过二号。'],
 [369,'brood','第一个破壳','三号孵化了。二号还要再等 27 小时。把镜头拉远，周围七枚仍然是卵。'],
 [745,'brood','蜷起来的幼虫','三号的身体长出了一道道细褶。转到弯曲的一端，找一找它的口器。'],
 [761,'brood','一层薄茧','相隔 16 小时，三号已经结茧。这一窝里，先一步化蛹的是七号。'],
 [960,'plan','八枚茧','把视角升到巢顶。这一窝已经全部化蛹，第一只工蚁还没有出现。'],
 [1174,'nurse','浅色的工蚁','三号刚刚羽化。第一只羽化的工蚁是四号，比它早了整整一天。'],
 [1204,'nurse','颜色深了','三十小时过去，三号的体表还在硬化。切回上一幕，比较两次的体色。'],
 [1239,'nurse','第一次照料','三号第一次接手照料幼体的工作。切到俯瞰镜位，看看它和蚁后的大小。'],
 [1253,'share','送回蜜露','第一次出巢九小时后，三号带着蚜虫蜜露回来。蚁后分到了一部分，其余留在巢里。'],
 [1310,'plan','五十天以后','距离三号被产下，正好过去了五十天。它在巢里休息，身旁又有了新的卵。']
];
function take(o,keys){
 const out={};
 for(const k of keys.split(' '))if(o[k]!==undefined)out[k]=o[k];
 return out
}
const project=a=>take(a,'id label alive born stage action room progress age size fullness why energy');
function frames(){
 const s=E.create(4);
 return chapters.map(([hour,lens,label,text],index)=>{
   E.advance(s,hour-s.hour);
   const v=E.view(s),room=v.rooms.find(r=>r.id===v.queen.room);
   const ants=v.ants.filter(a=>a.alive&&a.room===room.id&&(a.stage!=='worker'||a.id===3)).map(project);
   const queen=project(v.queen);
   const stages=ants.map(a=>a.stage).filter(k=>k!=='queen'&&k!=='worker');
   if(queen.action==='整理卵堆'&&stages.some(k=>k!=='egg')){
     queen.action=stages.every(k=>k==='pupa')?'检查蛹茧':'照看幼体'
   }
   if(v.hour!==hour||room.progress!==1||!queen.alive)throw Error('Ineligible frame '+hour);
   if(index&&!ants.some(a=>a.id===3))throw Error('Missing third individual at '+hour);
   const state={hour,day:v.day,month:v.month,date:v.date,queen,ants,rooms:[take(room,'id name temp humidity brood ants')],winter:v.winter};
   if(lens==='share'){
     if(v.lastTrip?.ant!==3||v.lastTrip?.recipient!==1||v.lastTrip?.hour!==hour)throw Error('No such transfer');
     state.lastTrip=take(v.lastTrip,'out collect hour ant energy protein queenE queenP storedE storedP name recipient room')
   }
   return {state,lens,label,text,pick:index?3:1}
 })
}
module.exports=frames;
