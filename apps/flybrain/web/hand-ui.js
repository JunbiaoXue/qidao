'use strict'
const HandUI=(()=>{
 function create(fly,send,say,dirty){
  const $=id=>document.getElementById(id)
  const put=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t}
  const press=(e,on)=>e.setAttribute('aria-pressed',String(on))
  const ext=['move','block','erase',...(fly?[]:['acid','alkali','salt','fresh'])]
  const cv=$(fly?'garden':'slide')
  const act=['take','put','vortex','climate',...ext],aux=['back','scarcity','stop']
  const name=Hand.labels(fly)
  let open=false,k='take',level=2,seconds=15,s=null,locked=true,hover=null
  const tips={
    move:'拖动到空地后松手，也可以直接点击目的地。移动会保留记忆。',
    block:fly?'点地面放置木桩，改变行走路径。':'点水面添加岩礁，小分子可以通过，虫体需要绕行。',
    erase:'点选自己添加的障碍即可移除。',acid:'点水面放置酸性水团，持续 90 个模拟秒。',
    alkali:'点水面放置碱性水团，持续 90 个模拟秒。',salt:'点水面放置高渗水团。',fresh:'点水面放置低渗水团。',
    take:fly?'点水果或水滴拿走。自然补给会继续，可临时停止。':'点水面取走圈内游离的 B★，包括自然和投放营养。绿色越亮，食物越多。',
    put:'点新位置放下最后拿走的一份，或按「原位放回」。',
    vortex:fly?'点击果园生成龙卷风，卷动果蝇、食物和水滴。':'点水面生成漩涡，改变草履虫和周围物质的运动。',
    climate:fly?'点击果园施加热浪，水滴蒸发加快，果蝇更易口渴。':'点击水面施加寒潮。持续极端低温可能损伤细胞膜。'
  }
  function select(action){
    k=action;hover=null;cv.classList?.toggle('catch',open&&k==='move')
    act.forEach(a=>press($('ht-'+a),a===k))
    put('hand-guide',tips[k]);dirty()
  }
  function enter(on){
    open=on;hover=null;cv.classList?.remove('catch')
    press($('hand-tab'),on);$('hand-panel').hidden=!on
    if(on)select('take')
    dirty()
  }
  function refresh(state,online){
    s=state;const h=s?.hand
    locked=!s?.admin||!online||!h
    $('hand-tab').hidden=!!s&&(!s.admin||!h);$('hand-tab').disabled=locked
    if(!h)return
    const list=h.storms
    $('hand-alert').hidden=!list.length
    $('hand-stop').hidden=!s.admin
    $('hand-stop').disabled=locked||!list.length
    put('hand-live',list.map(e=>name[e.kind]+' '+Math.ceil((e.end-s.t)/Hand.hz(fly))+' 秒').join(' · ')+(s.run?'':' · 已暂停'))
    put('hand-cargo',h.top?'暂存 '+h.count+' / 8 · '+h.top.label:'暂存盘为空')
    for(const a of [...act,...aux])$('ht-'+a).disabled=locked||
      ((a==='put'||a==='back')&&!h.top)||(a==='stop'&&!list.length)||(a==='take'&&h.count>=8)
    if(k==='put'&&!h.top)select('take')
    if(k==='take'&&h.count===8)select('put')
    for(const l of [1,2,3])$('hl'+l).disabled=locked
    for(const n of [8,15,30])$('hs'+n).disabled=locked
    put('ht-scarcity',name.scarcity+' '+seconds+' 秒')
  }
  function apply(action,point){
    if(locked)return
    if(ext.includes(action))return send({type:'life',key:action,...point})
    const op={type:'hand',action,level,seconds,...point}
    if(['back','put'].includes(action))op.token=s.hand.top?.id
    if(fly&&action==='take'){
      const d=o=>Math.hypot(o.x-point.x,o.y-point.y)
      const best=s.items.filter(o=>d(o)<=42).sort((a,b)=>d(a)-d(b))[0]
      if(!best)return say('请点中一块水果或一颗水滴')
      op.target=best.id
    }
    send(op)
  }
  for(const a of act)$('ht-'+a).onclick=()=>select(a)
  for(const a of aux)$('ht-'+a).onclick=()=>apply(a)
  $('hand-stop').onclick=()=>apply('stop')
  for(const l of [1,2,3])$('hl'+l).onclick=()=>{level=l;for(const j of [1,2,3])press($('hl'+j),j===l);dirty()}
  for(const n of [8,15,30])$('hs'+n).onclick=()=>{seconds=n;for(const j of [8,15,30])press($('hs'+j),j===n);put('ht-scarcity',name.scarcity+' '+n+' 秒')}
  select('take')
  return {enter,refresh,get moving(){return open&&k==='move'},get active(){return open},get food(){return open&&k==='take'},click:p=>apply(k,p),
     move:p=>{hover=p;dirty()},get hover(){return hover},
     cursor(p){return open&&p?{x:p.x,y:p.y,r:ext.includes(k)?(fly?39:1.72):k==='put'?(fly?22:1):Hand.radius(k,level,fly),k}:null}}
 }
 function paint(g,s,fly,cursor){
   const h=s.hand;if(!h)return
   const t=s.t/Hand.hz(fly),T=Math.PI*2
   const circle=(r,color,width)=>{g.beginPath();g.arc(0,0,r,0,T);g.strokeStyle=color;g.lineWidth=width;g.stroke()}
   for(const e of h.storms){
     if(e.kind==='scarcity')continue
     const cold=e.kind==='climate',r=e.r,phase=t*(1+e.level*.35)
     const ink=cold?(fly?'#ff995a':'#a9e6ff'):'#9cdbff'
     g.save();g.translate(e.x,e.y);g.scale(r,r)
     const color=g.createRadialGradient(0,0,0,0,0,1)
     color.addColorStop(0,ink+(cold?'64':'22'));color.addColorStop(.66,ink+'37');color.addColorStop(1,ink+'00')
     g.fillStyle=color;g.fillRect(-1,-1,2,2)
     circle(.99,ink+'79',.008)
     g.beginPath();g.arc(0,0,.99,-Math.PI/2,-Math.PI/2+T*(e.end-s.t)/(e.end-e.start));g.strokeStyle=ink;g.lineWidth=.017;g.stroke()
     if(!cold){
       for(let m=0;m<4;m++){
         g.beginPath()
         for(let a=0;a<=42;a++){
           const u=a/42,ang=m*T/4+phase*1.65-4.4*u
           g.lineTo((.055+.9*u)*Math.cos(ang),(.055+.9*u)*Math.sin(ang))
         }
         g.strokeStyle=ink+(m%2?'83':'ad');g.lineWidth=m%2?.011:.018;g.stroke()
       }
       for(let i=0;i<22;i++){
         const u=.085+.8*((i*37%23)/23),a=phase*2.17+i*5.2
         g.fillStyle='#e2faffbd';g.beginPath();g.arc(u*Math.cos(a),u*Math.sin(a),.012+i%3*.005,0,T);g.fill()
       }
     }else if(fly){
       for(let j=-3;j<=3;j++){
         const offset=j*.22,len=.67-Math.abs(j)*.085
         g.beginPath()
         for(let i=0;i<26;i++){
           const y=len*(2*i/25-1)
           g.lineTo(offset+.043*Math.sin(phase*3.2+8*y+j),y)
         }
         g.strokeStyle='#ffe49ba6';g.lineWidth=.021;g.stroke()
       }
     }else{
       for(let i=0;i<18;i++){
         const a=i*3.51,z=.12+(i*13%19)/24
         g.save();g.translate(z*Math.cos(a),z*Math.sin(a)+.045*Math.sin(t*2+i));g.rotate(a+phase*.3)
         g.beginPath();for(let j=0;j<3;j++){g.moveTo(-.049,0);g.lineTo(.049,0);g.rotate(T/6)}
         g.strokeStyle='#e3faffc7';g.lineWidth=.011;g.stroke();g.restore()
       }
     }
     g.restore()
   }
   const e=h.last
   if(e&&Number.isFinite(e.x)&&['take','put','back'].includes(e.k)){
     const u=(s.t-e.t)/Hand.hz(fly)/1.5
     if(u<1){
       g.save();g.translate(e.x,e.y);g.globalAlpha=.95-u*.85
       circle((fly?36:2.4)*(.8+.7*u),'#fff2bf',fly?2.5:.11);g.restore()
     }
   }
   if(cursor){
     g.save();g.translate(cursor.x,cursor.y)
     const w=fly?2:.07
     g.setLineDash([w*3,w*2]);circle(cursor.r,'#fff0accc',w)
     g.restore()
   }
 }
 return {create,paint}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=HandUI
