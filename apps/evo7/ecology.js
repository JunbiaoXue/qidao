'use strict';
// Metadata, diet yield, locomotion and signal traits are registered together.
// Stable IDs are persisted. New consumers may use a new drawing or reuse a body.
const animals=[
 {id:0,name:'叶翼鳐',body:'ray',color:'#74e1b4',diet:'偏植食',shape:'宽翼、细长尾，起伏滑行',adapt:[1.34,.53,.65,.64],food:[1.05,.49,.18],speed:.93,attack:0,armor:.18,flock:.86},
 {id:1,name:'镰尾鲨',body:'shark',color:'#ff9986',diet:'偏肉食',shape:'尖吻、背鳍、月牙尾，摆尾冲刺',adapt:[.9,1.1,.8,1.1],food:[.47,1.05,1.32],speed:1.10,attack:1,armor:.04,flock:.32},
 {id:2,name:'礁甲蟹',body:'crab',color:'#ffc177',diet:'杂食',shape:'双螯、步足，硬壳缓行',adapt:[.73,1.49,.72,.82],food:[1,1.21,.82],speed:.84,attack:.29,armor:.53,flock:.18},
 {id:3,name:'长须虾',body:'shrimp',color:'#bba4fc',diet:'偏食腐',shape:'长触须、分节腹，划足弹游',adapt:[.65,.57,.61,1.36],food:[.99,1.68,.13],speed:1.08,attack:0,armor:.09,flock:.68},
 {id:4,name:'星灯水母',body:'bell',color:'#78dafa',diet:'滤食',shape:'半透明伞盖与长触丝，收缩推进',adapt:[.52,.53,1.48,.63],food:[.98,.82,.1],speed:.76,attack:0,armor:.11,flock:.46},
 {id:5,name:'赤帆狮鱼',body:'lion',color:'#ffb09b',diet:'外来捕食者',shape:'条纹、扇鳍与长棘，短距突袭',adapt:[.84,1.04,.93,1.02],food:[.26,1.02,1.1],speed:1.02,attack:1.15,armor:.27,flock:.08}
];
const resources=[{id:'weed',name:'水草',role:'初级生产者'},{id:'grazer',name:'浮游虫',role:'初级消费者'},{id:'flora',name:'分解菌群',role:'分解者'},{id:'algae',name:'微藻',role:'初级生产者'},{id:'remains',name:'残骸',role:'碎屑来源'},{id:'nutrients',name:'营养盐',role:'分解回收'}];
const {W,H,DAY}=require('./origin/world');
const areas=[['青叶岛',360,225],['赤礁岛',1080,225],['暖泉岛',360,675],['深蓝岛',1080,675]];
const zone=(x,y)=>(x>=W/2?1:0)+(y>=H/2?2:0);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const cycle=16*DAY,closed=12*DAY;
function gates(w){
 const t=(w.tick-w.eco.start)%cycle,m=w.eco.gates;
 if(m==='auto'&&w.evo?.disaster?.kind==='rise')return {mode:m,open:true,left:w.evo.disaster.until-w.tick};
 return {mode:m,open:m==='open'||(m==='auto'&&t>=closed),left:m==='auto'?(t>=closed?cycle-t:closed-t):null}
}
const pass=(x,y,vertical)=>vertical?Math.abs(y%450-225)<88:Math.abs(x%720-360)<115;
function visible(x,y,u,v,open){
 if((x>=720)!==(u>=720)&&(!open||!pass(x,y,true)||!pass(u,v,true)))return false;
 if((y>=450)!==(v>=450)&&(!open||!pass(x,y,false)||!pass(u,v,false)))return false;
 return true
}
function place(x,y,z){
 return [clamp(x,(z%2)*720+10,(z%2+1)*720-10),clamp(y,(z>>1)*450+10,((z>>1)+1)*450-10)]
}
function move(w,b,open){
 const x=b.x,y=b.y,dx=Math.cos(b.a)*b.v,dy=Math.sin(b.a)*b.v;
 let u=x+dx,v=y+dy;
 if(u<7||u>=W-7||(!open||!pass(x,y,true))&&Math.abs(u-720)<9&&Math.abs(u-720)<Math.abs(x-720)){u=x;b.a=Math.PI-b.a}
 if(v<7||v>=H-7||(!open||!pass(x,y,false))&&Math.abs(v-450)<9&&Math.abs(v-450)<Math.abs(y-450)){v=y;b.a=-b.a}
 if(!visible(x,y,u,v,open)){u=x;v=y;b.a+=Math.PI}
 b.x=u;b.y=v;
 if(zone(x,y)!==zone(u,v)){w.eco.moves++;b.crossings++;if(!open)throw Error('closed passage')}
}
function evolve(w,b,p,i){
 const type=p?p.ecotype:b.id%5;
 b.ecotype=type;b.attention=p?clamp(p.attention+(w.rng()-.5)*.22,.04,1):.35+w.rng()*.55;
 b.island=p?zone(p.x,p.y):zone(b.x,b.y);b.crossings=0;b.response=0;
 if(p){b.x=p.x+Math.cos(b.a)*12;b.y=p.y+Math.sin(b.a)*12}
 [b.x,b.y]=place(b.x,b.y,b.island);
}
function signal(w,b,kind,x=b.x,y=b.y){
 if(!w.eco.social)return;
 const arr=w.eco.signals;
 arr.push([x,y,kind,w.tick,b.id,b.ecotype]);if(arr.length>55)arr.shift()
}
function advance(w){
 const e=w.eco;
 e.signals=e.signals.filter(s=>w.tick-s[3]<65);
 const g=gates(w);
 if(e.open!==g.open){e.open=g.open;w.log(g.open?'潮道开启 · 允许迁徙':'潮道关闭 · 分岛演化')}
 return g.open
}
function social(w,b,flock,open){
 b.response=0;
 if(!w.eco.social)return 0;
 const me=animals[b.ecotype];
 let x=flock[0]*me.flock,y=flock[1]*me.flock;
 for(const [u,v,k,t,id,type] of w.eco.signals){
  if(b.id===id)continue;
  const dx=u-b.x,dy=v-b.y,d2=dx*dx+dy*dy;
  if(d2>175*175||d2<4||!visible(b.x,b.y,u,v,open))continue;
  const d=Math.sqrt(d2);
  const sign=k===0?(b.ecotype===type?.9:.22):me.attack>.6?1.2:-1.5;
  const weight=sign*(1-d/175)*(1-(w.tick-t)/65);
  x+=dx/d*weight;y+=dy/d*weight;
 }
 const amp=Math.min(1,Math.hypot(x,y));
 if(amp<.02)return 0;
 const turn=Math.sin(Math.atan2(y,x)-b.a)*amp*b.attention*.21;
 if(Math.abs(turn)>.012){w.eco.responses++;b.response=turn}
 return turn
}
function packet(w){
 const {start,social,moves,recycled,responses,feeds,signals}=w.eco;
 return {start,social,moves,recycled,responses,feeds,gates:gates(w),signals:signals.map(([x,y,k,t])=>[Math.round(x),Math.round(y),k,t])}
}
module.exports={animals,resources,areas,zone,place,visible,move,evolve,signal,social,advance,packet,gates};
