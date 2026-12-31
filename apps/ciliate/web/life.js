'use strict'
// All quantities here are phenomenological. The ciliate engine debits and audits actual ATP-like work.
const Life=(()=>{
 const W=12,H=8,N=W*H
 const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
 function init(w,fly){
   if(!w.life)w.life={maps:[Array(N).fill(0),Array(N).fill(0)],vis:Array(N).fill(0),recalls:0,blocks:[],use:true,
      ...(fly?{rain:0,wet:0,gut:0,assimilated:0,asleep:0,slept:0,wear:0,pulse:null,cues:[0,0],pairs:[0,0],rot:0}:
        {ph:7,osm:1,patches:[],load:0,volume:.24,pump:0,pulses:0,power:0,delay:0,adapt:0,work:0,localPH:7,localOsm:1,flowGain:1})}
   const l=w.life
   if(!Array.isArray(l.maps)||l.maps.length!==2||![...l.maps,l.vis].every(row=>row.length===N&&row.every(n=>Number.isFinite(n)&&n>=0))||
      !Array.isArray(l.blocks)||l.blocks.length>10||l.blocks.some(p=>![p.x,p.y,p.r].every(Number.isFinite)))throw Error('空间记忆或地形存档异常')
   if(!fly)w.hab.extra=l.blocks
   return l
 }
 const size=fly=>fly?[1000,620]:[48,32]
 function cell(p,fly){
   const [x,y]=size(fly)
   return clamp(Math.floor(p.x*W/x),0,W-1)+W*clamp(Math.floor(p.y*H/y),0,H-1)
 }
 function learn(w,fly,food,alarm){
   const l=w.life
   if(w.mind?.hold||!l.use||!fly&&!w.brain.enabled)return
   const a=cell(fly?w.f:w.cell,fly)
   const [good,bad]=l.maps
   if(w.t%(fly?10:20)===0){
     for(let i=0;i<N;i++){good[i]*=.99948;bad[i]*=.99922}
     l.vis[a]++;if(!food)good[a]*=.985
   }
   if(food)good[a]+=(1-good[a])*.43
   if(alarm>0)bad[a]+=(1-bad[a])*clamp(alarm*.11,0,.48)
 }
 function recall(w,fly){
   const l=w.life,p=fly?w.f:w.cell
   if(!l.use||!fly&&!w.brain.enabled)return null
   const [width,height]=size(fly),[good,bad]=l.maps
   let best=.077,goal,away=0,ax=0,ay=0
   for(let i=0;i<N;i++){
     if(!good[i]&&!bad[i])continue
     const dx=((i%W+.5)/W-p.x/width)*W,dy=((Math.floor(i/W)+.5)/H-p.y/height)*H
     const d=Math.hypot(dx,dy),value=(good[i]-.9*bad[i])/(1+.17*d)
     if(d>.64&&value>best){best=value;goal=Math.atan2(dy,dx)}
     if(d<1.8&&d>.001){let q=(1-d/1.8)*bad[i];ax-=q*dx/d;ay-=q*dy/d;away+=q}
   }
   if(away>.19)return {a:Math.atan2(ay,ax),bad:true}
   if(goal!==undefined)return {a:goal,bad:false}
   return null
 }
 function edit(w,fly,o,base,log){
   const l=w.life,p=fly?w.f:w.cell,[W,H]=size(fly),n=o.key,v=o.value
   if(n==='memory'&&typeof v==='boolean'){l.use=v;log(v?'恢复空间学习和回忆':'冻结空间学习与回忆');return}
   if(fly&&n==='rain'&&[0,1,2].includes(v)){l.rain=v;log(['雨停','开始小雨','开始大雨'][v]);return}
   if(fly&&n==='cue'&&[0,1].includes(v)&&['food','alarm','alone','zone'].includes(o.after)){
      if(l.pulse)throw Error('先等当前信号消退')
      l.pulse={id:v,x:clamp(p.x+27*Math.cos(p.a),35,W-35),y:clamp(p.y+27*Math.sin(p.a),37,H-37),at:w.t,after:o.after}
      log(['蓝环','金环'][v]+'亮起');return
   }
   if(!fly&&['ph','osm','flowGain'].includes(n)){
     const [lo,hi]=({ph:[5,9],osm:[.55,1.45],flowGain:[0,1.45]})[n]
     if(!Number.isFinite(v)||v<lo||v>hi)throw Error('环境参数越界')
     l[n]=v;log(({ph:'水域 pH',osm:'相对渗透压',flowGain:'流速系数'})[n]+' 调至 '+v);return
   }
   if(!fly&&n==='neutral'){l.ph=7;l.osm=1;l.patches=[];log('水域恢复中性及等渗');return}
   const {x,y}=o
   if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>=W||y<0||y>=H)throw Error('请选择画面内位置')
   const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
   if(!fly&&['acid','alkali','salt','fresh'].includes(n)){
      if(l.patches.length>=8)l.patches.shift()
      l.patches.push({k:n,x,y,t:w.t});log('加入'+({acid:'酸性',alkali:'碱性',salt:'高渗',fresh:'低渗'})[n]+'水团');return
   }
   if(n==='erase'){
     let i=l.blocks.findIndex(b=>dist(b,o)<b.r+(fly?19:.85))
     if(i===-1)throw Error('请点选自己添加的障碍')
     l.blocks.splice(i,1);log('已移除人工障碍');return
   }
   const walls=[...base,...l.blocks],margin=fly?35:3.05,rad=fly?39:1.72
   if(n==='block'){
     if(l.blocks.length>=10)throw Error('最多 10 处，请先移除一处')
     if(Math.min(x,W-x,y,H-y)<rad||dist(o,p)<rad+margin||walls.some(r=>dist(o,r)<r.r+rad+(fly?38:.2))||
       (fly&&w.items.some(b=>dist(b,o)<rad+18)))throw Error('请在远离个体、边缘和其他障碍的空地放置')
     l.blocks.push({x,y,r:rad,h:65});log(fly?'放入一块木桩':'堆起一处岩礁');return
   }
   if(n==='move'){
     if(!fly&&!p.alive)throw Error('本个体已解体')
     if(Math.min(x,W-x)<margin||Math.min(y,H-y)<(fly?38:margin)||walls.some(r=>dist(o,r)<r.r+(fly?19:margin)))throw Error('目标太靠近边缘或障碍')
     p.x=x;p.y=y;w.trail=[]
     if(fly){p.v=p.air=p.escape=p.z=0;p.s='walk';p.reason='转移至新位置';l.asleep=0}
     else {p.vx=p.vy=0;p.signal=null;w.brain.prev=null;w.hab.zone=-1}
     log('已转移到 '+x.toFixed(1)+'，'+y.toFixed(1));return
   }
   throw Error('不支持的环境操作')
 }
 function chemistry(w,x,y){
   const l=w.life
   let ph=l.ph,osm=l.osm
   for(const z of l.patches){
     const q=(1-(w.t-z.t)/1800)*Math.exp(-((x-z.x)**2+(y-z.y)**2)/29)
     if(z.k==='acid'||z.k==='alkali')ph+=(z.k==='acid'?-1:1)*1.8*q
     else osm+=(z.k==='salt'?1:-1)*.4*q
   }
   ph=clamp(ph,4.7,9.3);osm=clamp(osm,.47,1.53)
   return {ph,osm,q:Math.abs(ph-7)*.32+Math.abs(osm-1)*1.35}
 }
 function organelles(w,pay,i){
   const p=w.cell,l=w.life
   if(!p.alive)return
   if(l.patches.length)l.patches=l.patches.filter(o=>w.t-o.t<1800)
   const c=chemistry(w,p.x,p.y)
   l.localPH=c.ph;l.localOsm=c.osm;l.load=c.q
   if(!w.mind?.hold&&w.brain.enabled)l.adapt*=.998
   l.volume=clamp(l.volume+.0025+.021*Math.max(0,1-c.osm)-.011*Math.max(0,c.osm-1))
   l.pump*=.9
   if(l.volume>.77){
     const cost=16+Math.round(l.load*20)
     if(pay(w,'pump',cost,i)){l.volume=.12;l.pump=1;l.pulses++;l.work+=cost}
   }
   l.power*=.96
   if(l.delay>0)l.delay--
 }
 return {init,learn,recall,edit,chemistry,organelles,cell}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=Life
