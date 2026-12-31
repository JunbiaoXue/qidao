'use strict'
// The two worlds share controls and timing. Each world owns its material changes.
const Hand=(()=>{
 const initial=()=>({id:0,storms:[],tray:[],last:null})
 const isNum=n=>typeof n==='number'&&Number.isFinite(n)
 const levels=['','轻','中','强']
 const labels=(fly)=>({take:'拿走食物',put:'放到这里',back:'原位放回',vortex:fly?'龙卷风':'漩涡',climate:fly?'热浪':'寒潮',scarcity:fly?'停止补给':'停止充能',stop:'平息灾害'})
 const hz=fly=>fly?10:20
 const radius=(kind,l,fly)=>fly?(kind==='take'?42:[0,116,166,217][l]):(kind==='take'?[0,1.9,3.1,4.4][l]:[0,5,7.5,10][l])
 function validate(w,fly){
   if(w.hand===undefined)w.hand=initial()
   const h=w.hand,num=n=>Number.isSafeInteger(n)&&n>=0
   const xy=p=>isNum(p.x)&&isNum(p.y)&&p.x>=0&&p.x<(fly?1000:48)&&p.y>=0&&p.y<(fly?620:32)
   if(!h||!num(h.id)||!Array.isArray(h.storms)||h.storms.length>3||new Set(h.storms.map(s=>s.kind)).size!==h.storms.length||
      h.storms.some(s=>!['vortex','climate','scarcity'].includes(s.kind)||!xy(s)||![1,2,3].includes(s.level)||s.r!==radius(s.kind,s.level,fly)||
      !num(s.start)||s.start>w.t||!num(s.end)||s.end<=w.t||s.end-s.start>30*hz(fly)||!num(s.exposure))||
      !Array.isArray(h.tray)||h.tray.length>8||h.tray.some(p=>!xy(p)||!num(p.id)||p.id>h.id||!num(p.at)||p.at>w.t||
        (fly?(![0,1,2].includes(p.item?.kind)||!isNum(p.item.q)||p.item.q<=0||!num(p.item.id)):
         (!Array.isArray(p.cells)||p.cells.length>100||!num(p.count)||!p.count||p.cells.some(([i,a,b])=>!num(i)||i>=1536||!num(a)||!num(b))||p.cells.reduce((t,z)=>t+z[1]+z[2],0)!==p.count))))
        throw Error('上帝之手存档异常')
   return h
 }
 function view(h){
   const p=h.tray.at(-1)
   return {id:h.id,storms:h.storms,last:h.last,count:h.tray.length,top:p?{id:p.id,label:p.label}:null}
 }
 function apply(w,op,fly,ops,log){
   const h=w.hand,k=op.action,L=labels(fly),l=op.level
   if(typeof k!=='string'||!Object.hasOwn(L,k))throw Error('工具无效')
   const confirm=(msg,pos)=>{h.id++;h.last={t:w.t,msg,x:pos?.x??null,y:pos?.y??null,k};log(msg)}
   if(k==='stop'){
      h.storms=[];confirm('已平息全部灾害，保留环境变化');return
   }
   const p=h.tray.at(-1)
   if(k==='put'||k==='back'){
     if(!p||op.token!==p.id)throw Error('暂存盘已变化，请重新选择')
   }
   let {x,y}=op
   if(k==='back'){x=p.x;y=p.y}
   if(k==='scarcity'){x=0;y=0}
   if(!isNum(x)||!isNum(y)||x<0||x>=(fly?1000:48)||y<0||y>=(fly?620:32))throw Error('请在画面内操作')
   if(k==='put'||k==='back'){
     const at=ops.put(p,x,y,k==='back')
     h.tray.pop()
     confirm((k==='back'?'原位放回':'重新放置')+p.label,at);return
   }
   if(![1,2,3].includes(l))throw Error('请选择范围和强度')
   if(k==='take'){
     if(h.tray.length>=8)throw Error('暂存盘已满，请先放回一份')
     const batch=ops.take(x,y,radius(k,l,fly),op.target)
     h.tray.push({...batch,id:h.id+1,at:w.t})
     confirm('已拿走'+batch.label,batch);return
   }
   if(![8,15,30].includes(op.seconds))throw Error('请选择灾害时长')
   const loc={x,y},storm={kind:k,...loc,r:radius(k,l,fly),level:l,start:w.t,end:w.t+op.seconds*hz(fly),exposure:0}
   h.storms=h.storms.filter(s=>s.kind!==k)
   h.storms.push(storm)
   confirm(L[k]+(k==='scarcity'?'':' · '+levels[l])+' · '+op.seconds+' 秒',k==='scarcity'?null:loc)
 }
 function finish(w,fly,log){
   const live=w.hand.storms
   for(let j=live.length-1;j>=0;j--){
     const s=live[j]
     if(w.t>=s.end){
       log(labels(fly)[s.kind]+'结束'+(s.kind==='scarcity'?'，恢复原有供给':' · 在影响区内 '+(s.exposure/hz(fly)).toFixed(1)+' 秒'))
       live.splice(j,1)
     }
   }
 }
 const find=(w,k)=>w.hand.storms.find(s=>s.kind===k)
 const strength=(q,x,y)=>q?Math.max(0,1-((x-q.x)**2+(y-q.y)**2)/(q.r*q.r))*(.32+.226*q.level):0
 function swirl(s,x,y){
   const a=strength(s,x,y)
   if(!a)return [0,0]
   const dx=(x-s.x)/s.r,dy=(y-s.y)/s.r
   return [(-dy-.17*dx)*a,(dx-.17*dy)*a]
 }
 return {initial,validate,view,apply,find,strength,swirl,finish,hz,radius,labels}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=Hand
