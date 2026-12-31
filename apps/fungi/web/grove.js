/* A fictional woodcut ecosystem. All positions, resources and times are
   dimensionless drawing parameters. Nothing in this model is a culture protocol. */
(function(root,make){
  if(typeof module==='object'&&module.exports)module.exports=make();
  else root.Grove=make()
})(globalThis,()=>{
 'use strict';
 const DURATION=720,STEP=120000,SEED=1712,TAU=Math.PI*2,COLS=48,ROWS=18;
 const {cos,sin,abs,min,max,floor,round,sqrt,atan2}=Math;
 const clamp=(x,l=0,h=1)=>min(h,max(l,x)),mix=(a,b,t)=>a+(b-a)*t;
 const band=(x,a,b)=>clamp((x-a)/(b-a));
 const clock=h=>'第 '+(floor(h/24)+1)+' 天 · '+String(h%24).padStart(2,'0')+':00';
 const random=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function hash(x){
   x=(x^(x>>>16))>>>0;x=Math.imul(x,0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);
   return ((x^(x>>>16))>>>0)/4294967296
 }
 const colors=['#ffe3a2','#92dadb','#e6a5cb'],names=['蜜金','雾青','蔷薇'];
 const cell=(x,y)=>clamp(floor((y-240)/25),0,ROWS-1)*COLS+clamp(floor(x/25),0,COLS-1);
 const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
 const frame=tick=>({log:1+floor(tick/DURATION),h:tick%DURATION});
 function weather(seed,h,change){
   const cycle=floor(h/85),offset=h%85,front=8+hash(seed+cycle*29)*31;
   let rain=clamp(1-abs(offset-front)/17)**.68*(.54+.45*hash(seed+cycle*31));
   let wet=clamp(.44+.23*sin(h*.073+seed)+rain*.43+.1*cos(h*.018));
   const alt=change&&h>change.at&&h<=change.at+120;
   if(alt&&change.kind==='rain'){rain=.87;wet=.94}
   if(alt&&change.kind==='dry'){rain=0;wet=.12}
   const light=clamp(.48+.56*cos((h-12)/24*TAU)-rain*.25,.06,1);
   return {wet,rain,light,warmth:clamp(.49+.18*sin(h*.031)+light*.18-wet*.13)}
 }
 // A static field of wood pockets underlies both sides of a comparison.
 function field(seed){
   const r=random(seed),spots=[];
   for(let j=0;j<26;j++)spots.push({x:52+r()*1096,y:282+r()*361,k:.38+.62*r(),rx:48+r()*94,ry:31+r()*68});
   const cells=[];
   for(let j=0;j<COLS*ROWS;j++){
     const x=j%COLS*25+12.5,y=252.5+floor(j/COLS)*25;
     let rich=.18+r()*.21;
     for(const p of spots)rich+=p.k*max(0,1-((x-p.x)/p.rx)**2-((y-p.y)/p.ry)**2);
     cells.push({x,y,rich:clamp(rich),damp:.35+.5*r(),taken:0,owner:-1,first:null,counts:[0,0,0]})
   }
   return {cells,spots}
 }
 function create(log=1,change=null){
   const seed=(SEED+Math.imul(log-1,31337))>>>0;
   const w={log,seed,change,h:0,sky:weather(seed,0),nodes:[],links:[],tips:[],roots:[],caps:[],
     starts:[],counts:[0,0,0],stock:[0,0,0],branches:0,touch:0,events:[],first:{},decay:0,
     bins:new Map(),...field(seed)};
   w.rnd=random(seed*31);
   const x=520+round(hash(seed)*100),y=407+round(hash(seed+2)*48);
   spore(w,x,y,0);
   event(w,'spore','一颗孢子落进木缝','蜜金菌落从这里开始。',0,x,y);
   return w
 }
 function event(w,type,title,detail,kind,x,y,repeat=false){
   if(!repeat&&w.first[type]!=null)return;
   if(w.first[type]==null)w.first[type]=w.h;
   const hour=(w.log-1)*DURATION+w.h;
   w.events.push({title,detail,sim:'朽木 '+w.log+' · '+clock(w.h),hour,h:w.h,type,kind,x,y,key:'wood:'+hour+':'+type})
 }
 function add(w,x,y,k,parent,depth){
   const n={x,y,k,parent,depth,id:w.nodes.length,h:w.h,weight:1,children:0};
   w.nodes.push(n);w.counts[k]++;
   if(parent>=0){
     const base=w.nodes[parent];
     if(++base.children===2&&base.parent>=0){
       w.branches++;
       event(w,'fork','第一处分枝','一条细丝分成两路，一路沿着木纹，另一路拐向旁边。',k,base.x,base.y)
     }
   }
   const key=floor(x/16)+100*floor(y/16);
   let bucket=w.bins.get(key);if(!bucket)w.bins.set(key,bucket=[]);bucket.push(n);
   const c=w.cells[cell(x,y)];c.counts[k]++;
   if(c.owner<0){c.owner=k;c.first=w.h}
   if(c.counts[k]>c.counts[c.owner])c.owner=k;
   const meal=parent<0?0:min(c.rich-c.taken,.024+.038*c.rich);
   w.stock[k]+=meal*12;c.taken+=meal;
   return n
 }
 function spore(w,x,y,k){
   const origin=add(w,x,y,k,-1,0);w.roots.push(origin);w.starts[k]=w.h;
   const num=k===0?5:4;
   for(let i=0;i<num;i++)w.tips.push({p:origin.id,angle:TAU*(i/num+hash(w.seed+101*k)*.42),length:0,stall:0})
 }
 function near(w,tip,x,y){
   let best=13*13,match=null;
   const j=floor(x/16)+100*floor(y/16),p=w.nodes[tip.p],pp=w.nodes[p.parent];
   for(let dy=-100;dy<=100;dy+=100)for(let dx=-1;dx<=1;dx++){
     const bucket=w.bins.get(j+dy+dx);
     if(!bucket)continue;
     for(const o of bucket){
       if(o.id===p.id||o.id===p.parent||o.id===pp?.parent||o.parent===p.id||o.parent===p.parent)continue;
       const d=(x-o.x)**2+(y-o.y)**2;
       if(d<best){match=o;best=d}
     }
   }
   return {match,best}
 }
 function grow(w,tip,queue){
   const p=w.nodes[tip.p],k=p.k,r=w.rnd,c=w.cells[cell(p.x,p.y)];
   const strength=(.23+.68*w.sky.wet+.2*w.sky.warmth)*(.84+.18*c.damp);
   if(r()>strength){queue.push(tip);return}
   let best=-Infinity,proposal;
   const turn=(r()-.5)*.49;
   for(let j=0;j<5;j++){
     const angle=tip.angle+turn+((j%2)*2-1)*Math.ceil(j/2)*(.21+.18*r());
     const len=5.1+3.3*r();
     const x=p.x+cos(angle)*len*1.26,y=p.y+sin(angle)*len;
     if(x<22||x>1178||y<248||y>681)continue;
     const site=w.cells[cell(x+cos(angle)*16,y+sin(angle)*14)],neighbour=near(w,tip,x,y);
     const score=site.rich*.36+site.damp*.11-site.taken*.48+neighbour.best*.00165-.112*j+r()*.18;
     if(score>best){best=score;proposal={x,y,angle,...neighbour}}
   }
   const {match,best:d}=proposal||{};
   if(!proposal||match&&d<58&&tip.length>2){
     if(match&&match.k===k&&match.id!==p.parent&&distance(p,match)<18){
       if(!w.links.some(e=>e.a===match.id&&e.b===p.id||e.a===p.id&&e.b===match.id))w.links.push({a:p.id,b:match.id,k,h:w.h});
       event(w,'bridge','两条菌丝接在了一起','同色菌丝第一次合流，木纹间出现了一条环路。',k,p.x,p.y)
     }else if(match&&match.k!==k){
       w.touch++;event(w,'meet','两片菌落相遇','不同颜色的前缘在这里停下，各自向空隙延伸。',k,p.x,p.y)
     }
     return
   }
   const {x,y,angle}=proposal;
   const q=add(w,x,y,k,p.id,p.depth+1);
   const probability=(.108+.034*c.rich)*(.61+.69*w.sky.wet);
   if(tip.length>=4&&r()<probability&&queue.length<95&&w.tips.length<96){
     const side=r()<.5?1:-1;
     queue.push({p:q.id,angle:angle+side*(.5+r()*.65),length:0});
     queue.push({p:q.id,angle:angle-side*.22,length:0});
   }else queue.push({p:q.id,angle,length:tip.length+1})
 }
 function fruit(w){
   // Flushes spend stock. Only top-connected paths can support a visible cap.
   for(const origin of w.roots){
     const k=origin.k,existing=w.caps.filter(f=>f.k===k);
     if(w.stock[k]<68||w.sky.wet<.44||w.h-w.starts[k]<98||w.h-(existing.at(-1)?.h??-100)<83)continue;
     const possible=w.nodes.filter(n=>n.k===k&&n.y<300&&n.x>135&&n.x<1065);
     if(!possible.length)continue;
     const target=350+hash(w.seed+k*203+existing.length*7)*505;
     const choices=possible.filter(n=>w.caps.every(f=>w.h-f.h>f.span||abs(n.x-f.x)>120));
     if(!choices.length)continue;
     const score=n=>abs(n.x-target)+.46*(n.y-240);
     const pos=choices.reduce((a,b)=>score(a)<score(b)?a:b),rand=random(w.seed+pos.id+w.h);
     const count=min(3,floor(w.stock[k]/38),2+(rand()>.73?1:0));
     for(let j=0;j<count;j++){
       const seed=round(rand()*1e7);
       w.caps.push({k,source:pos.id,x:pos.x+[0,43,-34][j]+rand()*12-6,y:241+rand()*5,
        scale:[.86+rand()*.25,.47+rand()*.22,.32+rand()*.18][j],seed,h:w.h,delay:j*6,span:111+round(rand()*40)});
       w.stock[k]-=35
     }
     event(w,'cap'+k,names[k]+'的第一簇小伞','从木头深处积攒的养分，沿菌索汇向了这里。',k,pos.x,237);
   }
 }
 function step(w){
   if(w.h>=DURATION-1)return w;
   w.h++;const h=w.h;
   w.sky=weather(w.seed,h,w.change);
   if(h===55){
     const x=928+round(hash(w.seed+11)*114),y=386+round(hash(w.seed+12)*176);
     spore(w,x,y,1);event(w,'second','另一颗孢子落下','木头右侧出现了雾青菌落。它将在这段朽木上寻找空间。',1,x,y)
   }
   if(w.change?.kind==='drop'&&h===w.change.at+1){
     const {x,y}=w.change;spore(w,x,y,2);event(w,'third','蔷薇色的新邻居','实验中加入的第三颗孢子落在这里。',2,x,y)
   }
   const queue=[];
   if(w.nodes.length<5500){
     for(const tip of w.tips)grow(w,tip,queue);
     // Occasional side shoots originate at unoccupied edges, not in empty space.
     if(h%4===0&&queue.length<16&&w.nodes.length>16){
       for(let j=0;j<11;j++){
         const p=w.nodes[floor(w.rnd()*w.nodes.length)];
         if(p.depth<2||p.children>1)continue;
         const a=w.rnd()*TAU,u=p.x+13*cos(a),v=p.y+13*sin(a);
         if(u<28||u>1172||v<258||v>669||near(w,{p:p.id},u,v).best<100)continue;
         queue.push({p:p.id,angle:a,length:0});break
       }
     }
   }
   w.tips=queue;
   let taken=0,total=0;
   for(const c of w.cells){
     if(c.owner>=0){
       const bite=min(c.rich-c.taken,(.00034+.00058*w.sky.wet)*sqrt(c.counts[c.owner]));
       w.stock[c.owner]+=bite*2.8;c.taken+=bite
     }
     taken+=c.taken;total+=c.rich
   }
   w.decay=taken/total;
   fruit(w);
   for(const cap of w.caps)if(h===cap.h+cap.delay+round(.57*cap.span)){
     event(w,'dust','林下飘起孢子','孢子从菌褶下飘出，越过了这段朽木。',cap.k,cap.x,202)
   }
   if(w.decay>=.25)event(w,'quarter','四分之一的朽木已分解','打开朽化图层，看看最早被利用的木纹。',0,565,442)
   if(w.decay>=.5)event(w,'half','半段木头的养分被利用','深色的空腔在多处连成了片。',0,565,442);
   if(h===719)event(w,'end','这段朽木的观察结束','你可以在生长纪事里回到任一时刻。',0,565,442);
   return w
 }
 function run(w,h){
   const at=clamp(floor(h),0,DURATION-1);while(w.h<at)step(w);return w
 }
 function compute(log,h,change=null){return run(create(log,change),h)}
 function caps(w,h=w.h){
   return w.caps.map(f=>({...f,age:(h-f.h-f.delay)/f.span})).filter(f=>f.age>=0&&f.age<1)
 }
 function status(w){
   const living=caps(w);
   if(living.some(f=>f.age>.51&&f.age<.78))return ['孢子散落','孢子从伞下飘向林间。'];
   if(living.length)return ['林下出菇',living.length+' 朵子实体从腐木表面探出。'];
   if(w.h===0)return ['落孢','一颗孢子落在腐木的缝隙里。'];
   if(w.first.meet!=null)return ['相遇之后','各片菌丝在接触处转向，继续寻找空隙。'];
   if(w.roots.length>2)return ['三片菌落','三片菌丝正沿木纹向不同方向延伸。'];
   if(w.roots.length>1)return ['两片菌落','两片菌丝正在同一段腐木上延伸。'];
   if(w.links.length)return ['交织成网','菌丝汇合，木纹之间出现环路。'];
   return ['萌发','第一缕菌丝从孢子里伸向木纹深处。']
 }
 function summary(w){
   const tick=(w.log-1)*DURATION+w.h,fruits=caps(w).length;
   return {running:true,clock:'朽木 '+w.log+' · '+clock(w.h),summary:status(w)[1],
     metrics:[{label:'分枝',value:w.branches+' 处'},{label:'子实体',value:fruits+' 朵'},{label:'朽化',value:round(w.decay*100)+'%'}],
     cursor:{tick,log:w.log,branches:w.branches},events:w.events.map(e=>({...e}))}
 }
 return {create,compute,run,step,cell,frame,caps,status,summary,clock,hash,random,names,colors,clamp,mix,band,
   DURATION,STEP,SEED,COLS,ROWS}
});
