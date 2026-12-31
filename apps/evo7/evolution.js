'use strict';
const {animals,zone,areas}=require('./ecology');
const {DAY}=require('./origin/world');
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),r=x=>Math.round(x*100)/100||0;
const hazards={volcano:'海底火山',wave:'海啸',dry:'干旱',rise:'涨潮'};
const refuges=areas.flatMap(([,x,y],i)=>[[-185,82],[170,-82],[12,106]].map(([u,v],j)=>[x+u,y+v*(i%2?-1:1),j===2?40:55,i]));
// The original network is preserved. Sparse extra neurons encode input, output,
// input weight, output weight, recurrent weight and bias.
function founder(b){
 const f=b.ecotype;
 b.genes=[(b.tr[0]-75)/100,(b.tr[1]-2.3)/1.8,b.tr[7],b.tr[6],clamp((b.fin-.62)/.8),[.11,.86,.37,.27,.15,.93][f],clamp(b.attention)].map(v=>r(clamp(v)));
 b.nodes=[];b.trace3=[];b.sex=b.id%2;b.nest=[b.x,b.y];b.mode=0;b.cover=false;b.pack=0;
}
function start(w){
 w.evo={start:w.tick,last:w.tick,disaster:null,next:w.tick+DAY*34,stats:{pairs:0,refuge:0,flight:0,hunts:0,pack:0,split:0,mutations:0,court:0},high:w.b.length,prior:counts(w),first:false,leader:0,lines:{},seen:{},fossils:[]};
 for(const b of w.b){founder(b);remember(w,b)}
 w.log('生命演化 · 保留 '+w.b.length+' 只原住民');
 event(w,'era','生命演化开启，群岛有 '+w.b.length+' 只动物',null);
}
function remember(w,b){
 const e=w.evo;
 if(!e.lines[b.line])e.lines[b.line]=[b.ecotype,b.genes.slice(),b.id,w.tick];
}
function moniker(b){
 const g=b.genes;return (g[2]>.76?'盾甲':g[0]>.75?'大眼':g[1]>.7?'长尾':g[4]>.64?'阔翼':g[3]>.67?'尖喙':'细鳍')+['鳐','鲨','蟹','虾','水母','狮鱼'][b.ecotype]
}
function inherit(w,b,p,m){
 if(!p){founder(b);return}
 const e=w.evo,R=()=>w.rng(),mut=()=>(R()+R()-1);
 b.genes=p.genes.map((v,j)=>r(clamp((m&&R()<.42?m.genes[j]:v)+mut()*(R()<.07?.34:.108))));
 b.sex=R()<.5?0:1;b.nest=[b.x,b.y];b.mode=0;b.cover=false;b.pack=0;
 b.nodes=(m&&R()<.35?m:p).nodes.map(n=>{
  const a=n.slice();if(R()<.2){const j=2+Math.floor(R()*4);a[j]=r(clamp(a[j]+mut()*.55,-2,2))}
  if(R()<.045)a[0]=Math.floor(R()*11);
  if(R()<.045)a[1]=Math.floor(R()*3);
  return a
 });
 if(b.nodes.length<6&&R()<.16){
  b.nodes.push([Math.floor(R()*11),Math.floor(R()*3),r(mut()*1.6),r(mut()*.67),r(mut()),r(mut()*.5)]);e.stats.mutations++
 }else if(b.nodes.length&&R()<.09){b.nodes.splice(Math.floor(R()*b.nodes.length),1);e.stats.mutations++}
 b.trace3=b.nodes.map(()=>0);
 if(m){
  e.stats.pairs++;
  for(let i=0;i<b.tr.length;i++)if(R()<.25)b.tr[i]=m.tr[i];
  b.limit=b.tr[5];
 }
 const ref=e.lines[p.line][1];
 const d=Math.sqrt(b.genes.reduce((v,x,i)=>v+(x-ref[i])**2,0));
 if(b.localAge>=5&&d>.38){
  b.line=++w.bio.next;b.localAge=0;w.bio.splits++;e.stats.split++;
  remember(w,b);
  if(e.stats.split===1||w.tick-(e.seen.split||0)>DAY){
   event(w,'split','新支系 L'+b.line+' · '+moniker(b)+'，源自 L'+p.line,b);
   w.log('L'+p.line+' 分化 · '+moniker(b)+' L'+b.line)
  }
 }
}
function neural(b){
 for(let i=0;i<b.nodes.length;i++){
  const [j,k,a,c,d,f]=b.nodes[i],val=Math.tanh((j===10?b.site:b.z[j])*a+b.trace3[i]*d+f);
  b.trace3[i]=val;b.o[k]=clamp(b.o[k]+val*c,-1,1)
 }
}
function counts(w){
 const a=Array(animals.length).fill(0);for(const b of w.b)a[b.ecotype]++;return a
}
function event(w,kind,title,b,target){
 const e=w.evo;e.seen[kind]=w.tick;
 if(w.trial)return;
 const row={t:w.tick,kind,title,id:b?.id||0,x:b?.x??720,y:b?.y??450,form:b?.ecotype??-1,genes:b?.genes,root:b?.root,other:target?.id||0};
 w.hooks.scene?.(row);
}
function disaster(w,kind,i,manual=false){
 const e=w.evo;
 if(kind==='clear'&&e.disaster){e.disaster=null;e.next=w.tick+DAY*35;w.log('灾害提前结束');return true}
 if(e.disaster||!Object.hasOwn(hazards,kind)||!Number.isInteger(i)||i<0||i>3)return false;
 const [name,x,y]=areas[i];
 e.disaster={kind,i,from:w.tick,until:w.tick+DAY*(kind==='wave'?1:3)};
 if(manual)w.climate.disturbed=true;
 const title=name+' · '+hazards[kind]+(manual?'（人为触发）':'（自然发生）');
 event(w,'disaster',title,{x,y});w.log(title);return true
}
function begin(w){
 const e=w.evo,t=w.tick;
 if(e.disaster&&e.disaster.until<=t){e.disaster=null;e.next=t+DAY*(32+Math.floor(w.rng()*30));w.log('水域恢复常态')}
 if(!e.disaster&&t>=e.next)disaster(w,Object.keys(hazards)[Math.floor(w.rng()*4)],Math.floor(w.rng()*4));
 const h=e.disaster;
 if(h&&t%6===0){
  const z=w.bio.zones[h.i];
  if(h.kind==='volcano'){z.detritus=Math.min(90,z.detritus+1.5);z.oxygen=Math.max(8,z.oxygen-1.05)}
  if(h.kind==='dry')z.minerals=Math.max(0,z.minerals-1.45);
  if(h.kind==='rise'){z.oxygen=Math.min(100,z.oxygen+1.6);z.minerals=Math.min(120,z.minerals+.55)}
 }
 for(const b of w.b){
  if(!e.lines[b.line])remember(w,b);
  const i=zone(b.x,b.y);b.cover=false;b.pack=0;b.mode=0;
  for(let j=i*3;j<i*3+3;j++){
   const [x,y,s]=refuges[j];
   if((b.x-x)**2+(b.y-y)**2<s*s){b.cover=true;break}
  }
 }
}
function near(w,b,p,d,old){
 if(p.line!==b.line||p.sex===b.sex||d>6200||w.tick-p.birth<40||p.energy<18)return old;
 const score=(a,dist)=>a.energy*.2+a.hp*18+a.genes[4]*b.genes[6]*19-dist*.003;
 return !old||score(p,d)>score(old,(b.x-old.x)**2+(b.y-old.y)**2)?p:old
}
function behavior(w,b,threat,mate,hunting,prey){
 const [eye,tail,shell,jaw,wing,diet,group]=b.genes,i=zone(b.x,b.y);
 const e=w.evo,h=e.disaster,old=b.action3;
 let x=0,y=0,gain=0,boost=1;
 if(threat&&w.predation){
  x=b.x-threat.x;y=b.y-threat.y;
  let best=145*145;
  for(let k=i*3;k<i*3+3;k++){
   const [u,v]=refuges[k],d=(b.x-u)**2+(b.y-v)**2;
   if(d<best){best=d;x=u-b.x;y=v-b.y}
  }
  gain=.37;boost=1.27;b.mode=1;if(old!==1)e.stats.flight++;
 }else if(hunting){
  b.mode=2;
  if(w.eco.social&&b.pack&&prey){
   const side=b.sex?1:-1;x=prey.x-b.x-10*side*Math.sin(prey.a);y=prey.y-b.y+10*side*Math.cos(prey.a);gain=.15*group
  }
 }else if(mate&&b.energy>.85*b.tr[4]&&w.tick-b.birth>60){
  x=mate.x-b.x;y=mate.y-b.y;gain=.17;b.mode=3;if(old!==3)e.stats.court++
 }else if(b.cover){b.mode=4}
 else if(w.eco.social&&b.pack&&group>.63&&b.energy>65&&(b.x-b.nest[0])**2+(b.y-b.nest[1])**2>180**2){
  x=b.nest[0]-b.x;y=b.nest[1]-b.y;gain=.12;b.mode=5
 }
 if(h&&h.i===i&&h.kind==='wave'){x=Math.sin(w.tick/13);y=.6;gain=.4;boost*=1.32}
 if(h&&h.i===i&&h.kind==='dry'&&Math.abs(b.y%450-225)>140)boost*=.66;
 if(gain)b.a+=gain*Math.sin(Math.atan2(y,x)-b.a);
 b.action3=b.mode;
 b.v*=boost*(.9+.26*tail-.12*shell+.08*wing);
 b.energy-=.003*b.nodes.length+.007*(eye+shell+tail+jaw)+.009*(boost>1);
}
function strike(w,b,p){
 const s=w.evo.stats;
 if(p.cover&&b.ready<=w.tick&&w.rng()<.73){
  b.ready=w.tick+7;s.refuge++;return 0
 }
 const friends=w.eco.social?Math.min(3,p.pack):0;
 const coop=w.eco.social&&b.pack>0;
 return (.72+.29*b.genes[3]+.17*b.genes[5])*(1-.3*p.genes[2])*(1-.09*friends)*(coop?1.08:1)
}
function hunt(w,b,p){
 const e=w.evo;e.stats.hunts++;
 if(b.pack&&w.eco.social)e.stats.pack++;
 if(!e.first||w.tick-e.seen.hunt>DAY*3){
  event(w,'hunt',(e.first?'捕食':'首次捕食')+' · '+animals[b.ecotype].name+' #'+b.id+' 捕获'+animals[p.ecotype].name+' #'+p.id,b,p);e.first=true
 }
}
function end(w){
 const e=w.evo,n=counts(w);
 for(const b of w.b)if(!e.lines[b.line])remember(w,b);
 for(let i=0;i<n.length;i++){
  if(e.prior[i]&&!n[i]){
   const b=w.lastFallen?.[i];
   event(w,'loss',animals[i].name+' 在群岛消失',b);
   if(b){e.fossils.unshift([w.tick,b.id,i,b.line,b.genes,b.nodes.length]);e.fossils.length=Math.min(e.fossils.length,36)}
   w.log(animals[i].name+' 在群岛消失')
  }
  if(!e.prior[i]&&n[i])event(w,'return',animals[i].name+' 回到群岛',w.b.find(b=>b.ecotype===i))
 }
 e.prior=n;
 if(w.tick%120===0){
  const alive=new Set(w.b.map(b=>b.line));
  for(const key of Object.keys(e.lines))if(!alive.has(+key))delete e.lines[key];
  const groups={};for(const b of w.b)groups[b.root]=(groups[b.root]||0)+1;
  const leader=+Object.keys(groups).sort((a,b)=>groups[b]-groups[a])[0];
  if(leader!==e.leader){e.leader=leader;event(w,'family','初代 #'+leader+' 家族领先 · '+groups[leader]+' 只',w.b.find(b=>b.root===leader))}
 }
 if(w.b.length>e.high*1.3){e.high=w.b.length;event(w,'high','种群增长至 '+e.high+' 只',null)}
 w.hooks.frame?.();
}
function packet(w){
 const e=w.evo;
 return {start:e.start,stats:e.stats,disaster:e.disaster,high:e.high,refuges,covered:w.b.reduce((n,b)=>n+Number(b.cover),0),totals:counts(w)}
}
module.exports={counts,start,founder,inherit,remember,neural,begin,near,behavior,strike,hunt,end,packet,disaster,moniker,event,hazards};
