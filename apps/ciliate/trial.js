'use strict'
// Paired, deterministic model experiment. Only clones are ever modified here.
const Mind=require('./web/mind')
const Life=require('./web/life')
const hz=fly=>fly?10:20
function meter(){return {steps:0,low:0,healthy:0,injury:0,signals:0,away:0,track:null,food:0,hits:0,stress:0,avoid:0,dist:0,vis:[],first:null,recall:0,alive:true}}
function step(z,S,fly,brain){
 const w=z.w,p=fly?w.f:w.cell,m=z.m,x=p.x,y=p.y,meals=fly?p.bites:w.stats.absorbed,rec=w.life.recalls
 const cue=fly?w.life.pulse:w.cue,when=fly?cue?.at:cue?.t
 if(m&&cue&&when===w.t)m.track={at:w.t,x:cue.x,y:cue.y,d:Math.hypot(cue.x-x,cue.y-y)}
 const stress=p.stress,mem=fly?0:p.mem.reduce((a,b)=>a+b,0)
 if(fly)S.advance(w,brain);else S.step(w,1)
 if(!m)return
 m.steps++
 // Score pre-outcome movement before either scheduled stimulus can occur.
 if(m.track&&w.t-m.track.at===(fly?8:16)){
   m.signals=(m.signals||0)+1
   m.away=(m.away||0)+(Math.hypot(p.x-m.track.x,p.y-m.track.y)-m.track.d)
   m.track=null
 }
 if(fly?p.stress>stress+.10:p.mem.reduce((a,b)=>a+b,0)<mem)m.injury=(m.injury||0)+1
 if(fly?p.h>.75||p.thirst>.75:p.w<S.Q*2)m.low=(m.low||0)+1
 if(fly||p.alive)m.healthy=(m.healthy||0)+1
 const id=Life.cell(p,fly)
 if(!m.vis.includes(id))m.vis.push(id)
 m.dist+=Math.hypot(p.x-x,p.y-y)
 m.recall+=w.life.recalls-rec
 const inc=(fly?p.bites:w.stats.absorbed)-meals
 if(inc){m.food+=inc;m.first??=m.steps}
 const evade=fly?['flight','escape'].includes(p.s):['avoid','chem','back','turn','hot','cold','shade'].includes(p.mode)
 if(evade)m.avoid++
 if(evade&&!m.was)m.hits++
 m.was=evade
 m.stress+=fly?p.stress:Math.min(1,p.stress/58)
 m.alive=fly||p.alive
}
function summary(m,fly){
 const n=m.steps||1
 return {stress:+(m.stress/n).toFixed(3),injury:m.injury||0,low:+(100*(m.low||0)/n).toFixed(1),
   live:+((m.healthy??m.steps)/hz(fly)).toFixed(1),signals:m.signals||0,away:m.signals?+(m.away/m.signals).toFixed(2):null,
   seconds:+(m.steps/hz(fly)).toFixed(1),food:m.food,avoid:+(100*m.avoid/n).toFixed(1),hits:m.hits,
   area:m.vis.length,dist:+m.dist.toFixed(1),first:m.first===null?null:+(m.first/hz(fly)).toFixed(1),recall:m.recall,alive:m.alive}
}
function applyTraining(z,which,elapsed,S,fly,design='trial'){
 const w=z.w,p=fly?w.f:w.cell
 if(!p||!fly&&!p.alive)return
 const t=elapsed/hz(fly),control=design==='learn'||design==='reverse'
 const kind=control?(design==='reverse'&&t<24?'food':'alarm'):which==='A'?'food':'alarm'
 const op=o=>S.apply(w,o)
 if(t===0){
   // Identical history. Clear pending interventions and transient weather in both clones.
   w.hand.storms=[];w.life.use=true;Mind.clear(w)
   w.mind.hold=control&&which==='B'
   if(fly){
     w.life.pulse=null;w.life.ready=0;w.life.rain=0;w.light='day';w.temp=24;w.hazards=[];w.wind=w.lightspot=w.touch=null
     if(!control&&which==='B')w.items=w.items.filter(o=>o.kind===2)
   }else{
     w.hab.flow='tide';w.life.flowGain=w.hab.gain=1
     w.life.ph=7;w.life.osm=1;w.life.patches=[];w.cue=w.delivery=null;w.pulses=[]
     w.brain.enabled=true;w.brain.trace=null;w.brain.cool=0
   }
 }
 if(!control&&which==='B'&&(t===0||t===30))op({type:'hand',action:'scarcity',seconds:30,level:1})
 if(t%(control?6:10)===1){
   if(fly){
     op({type:'life',key:'cue',value:0,after:kind})
   }else{
     const after=kind==='food'?'food':'repel'
     if(w.brain.cool<=w.t&&!w.cue&&!w.brain.trace&&w[after==='food'?'tag':'f'].reduce((a,b)=>a+b,0)<4900)
       op({type:'cue',id:0,relative:true,after})
   }
 }
 if(!control&&t%15===5&&which==='B'){
   op({type:'hand',action:t%30===5?'vortex':'climate',level:2,x:p.x,y:p.y,seconds:8})
 }
}
// Wash-out assay. A fresh identical soma, scene, generator and neural fast state
// isolate retained slow variables from recent hunger, fatigue, external fields and stress.
function common(old,S,fly,t){
 const w=fly?S.create():S.create(95813,old.serial)
 w.t=t;w.run=true;w.life.use=true
 w.mind=structuredClone(old.mind);w.mind.hold=true;Mind.clear(w)
 for(const k of ['maps','vis','recalls'])w.life[k]=structuredClone(old.life[k])
 if(fly){
   w.serial=old.serial;w.seed=884031;w.f.a=.15;w.life.cues=old.life.cues.slice();w.life.pairs=old.life.pairs.slice()
   w.mem=structuredClone(old.mem);w.mem.trace=[0,0];w.light='day'
   w.items=[];w.uid=0
   for(const [type,x,y] of [['banana',384,221],['berry',630,388],['water',872,265]])S.apply(w,{type,x,y})
   S.apply(w,{type:'life',key:'block',x:536,y:183})
   w.log=[{t,msg:'同场测验开始 · 体力与环境一致'}]
 }else{
   w.speed=20;w.hab.since=t;w.hab.study=true
   w.life.adapt=old.life.adapt
   w.brain=structuredClone(old.brain);w.brain.prev=null;w.brain.trace=null;w.brain.cool=0;w.brain.enabled=true
   for(let i=0;i<2;i++)w.hab.sites[i].score=old.hab.sites[i].score
   S.apply(w,{type:'life',key:'block',x:24,y:7})
   S.apply(w,{type:'stim',kind:'food',level:2,x:30,y:14})
   w.events=[{at:t,msg:'同场测验开始 · 体力与环境一致',kind:'learn'}]
   S.validate(w)
 }
 return w
}
function probe(w,t,S,fly){
 if(t!==0&&t!==12*hz(fly))return
 if(fly)S.apply(w,{type:'life',key:'cue',value:0,after:'alone'})
 else if(w.cell.alive&&!w.brain.trace&&!w.cue&&w.t>=w.brain.cool)S.apply(w,{type:'cue',id:0,relative:true,after:'none'})
}
module.exports={hz,step,summary,meter,applyTraining,common,probe}
