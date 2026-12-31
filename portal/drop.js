// One drop of water. Wide and tracking views use the sampled map, rocks,
// sources and local food field. The micro view keeps the cell still and
// changes the illumination for study. It never moves an animal in the world.
(function(root){
'use strict'
const {PI,cos,sin,round,floor,max,min,abs,hypot,sqrt,atan2}=Math,T=2*PI
const lights=root.CellArt.lights
const points=[
 {id:'coat',name:'纤毛',x:69,y:-128,zoom:2.64,aim:[60,-106],tip:'沿边缘看。纤毛接力划水，受触后反向摆动，虫体会短暂后退。'},
 {id:'water',name:'伸缩泡',x:174,y:-6,zoom:3.35,tip:'前方这枚泡随模拟读数充盈。排水时会突然缩小，周围泛起一圈亮纹。'},
 {id:'throat',name:'口沟',x:63,y:41,zoom:2.35,aim:[43,49],tip:'短纤毛排成两列，沿凹槽扫向身体中部。左端的圆泡会显示当前是否有食物。'},
 {id:'nucleus',name:'大小核',x:-59,y:-27,zoom:2.57,aim:[-33,-24],tip:'大的核略弯，边上还有一颗小圆核。换一种光色看看边界。'},
 {id:'meal',name:'食物泡',x:-50,y:63,zoom:3.23,tip:'口沟末端的食物泡暂存食物。换能时，附近会出现一团短促的暖光。'}
]
const clamp=(x,l=0,h=1)=>min(h,max(x,l))
const alpha=(col,f)=>col+round(255*clamp(f)).toString(16).padStart(2,'0')
function rng(i){return ()=>{i=(Math.imul(i,1664525)+1013904223)>>>0;return i/4294967296}}
const make=(w,h)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv}
function stroke(c,p,w){c.lineWidth=w;c.strokeStyle=p;c.stroke()}
function dot(c,x,y,r,col,edge,width=.4){
 c.beginPath();c.arc(x,y,r,0,T)
 if(col){c.fillStyle=col;c.fill()}
 if(edge)stroke(c,edge,width)
}
function halo(c,x,y,r,center,edge,halo){
 const g=c.createRadialGradient(x,y,.01,x,y,r)
 g.addColorStop(0,center)
 if(halo)g.addColorStop(.49,halo)
 g.addColorStop(1,edge||center.slice(0,7)+'00')
 dot(c,x,y,r,g)
}
function layer(c,x,y,w,h,q){c.drawImage(q,x-w/2,y-h/2,w,h)}
const lightset=[
 ['#02131e','#093446','#235454','#125c6b','#020f1c'],
 ['#1a0f10','#522918','#6e4732','#8c592b','#190b13'],
 ['#030621','#14174b','#0a4674','#1c307e','#01061a']
]
// Faint concentric defocus discs, fibre fragments and an out-of-focus
// far plane. Keep the optical effects behind the anatomical drawing.
function slide(i,aspect){
 const w=aspect>1?1224:max(482,round(aspect*914)),h=aspect>1?max(522,round(w/aspect)):914
 const cv=make(w,h),c=cv.getContext('2d'),r=rng(72914)
 const P=lights[i],b=lightset[i]
 const g=c.createLinearGradient(w*.43,0,w*.56,h)
 b.forEach((v,i)=>g.addColorStop(i*.25,v))
 c.fillStyle=g;c.fillRect(0,0,w,h)
 for(let j=0;j<160;j++){
  const x=r()*w,y=r()*h,d=min(h,w)*(.029+r()**3*.42)
  halo(c,x,y,d,[b[4]+'6a',P.fine+'1c',b[0]+'62',P.low+'50',P.deep+'53'][j%5])
 }
 for(let j=0;j<128;j++){
  const a=(r()-.5)*2.1,x=r()*w,y=r()*h,z=3+r()**5*min(w,h)*.105
  const f=.03+r()*.083
  const h0=c.createRadialGradient(x,y,0,x,y,z)
  const k=j%3?P.fine:P.soul
  for(const [t,s] of [[0,.12],[.44,.43],[.74,.98],[1,0]])h0.addColorStop(t,alpha(k,f*s))
  dot(c,x,y,z,h0)
  if(j%3===0){
   c.beginPath();c.arc(x,y,z*.79,a-.45,a+.74);stroke(c,k+'16',1.95)
  }
 }
 for(let j=0;j<6938;j++){
  const x=r()*w,y=r()*h,d=r()
  c.fillStyle=(j%2?b[0]:P.fine)+(d>.83?'18':'0d')
  c.fillRect(x,y,d*2.19+.22,r()*2+.22)
 }
 return cv
}
function floaters(c,w,h,P,t){
 const r=rng(3452),f=min(w,h)/744
 c.save()
 for(let i=0;i<184;i++){
  const side=r(),d=(1.4+side**8*10)*f+.36
  const u=(r()*.998+sin(t*.196+i)*.015+i*2.711+t*(.005+.002*side))%1
  const v=(r()*.985+cos(i+7.13*side+t*.105)*.021+i*2.159+t*.001)%1
  const x=u*(w+84)-42,y=v*(h+80)-40
  const tint=i%11?P.fine:P.spark
  if(i<32){
   halo(c,x,y,d*4.8,tint+(i%2?'44':'21'));dot(c,x,y,d,tint+'51')
  }else if(i%9===2){
   c.save();c.translate(x,y);c.rotate(1.8*sin(i*.83+t*.24))
   c.beginPath();c.ellipse(0,0,2+d*1.32,d,0,0,T)
   c.fillStyle=tint+'36';c.fill();stroke(c,tint+'6f',.38*f)
   c.restore()
  }else dot(c,x,y,d,tint+'41',P.rim+'6d',.4*f)
 }
 c.restore()
}
function disc(c,P,m,s,u,i,t){
 c.save();c.translate(u[0],u[1])
 const lit=s.hab.active===i
 const tint=m===0?(i?'#87c4ff':'#74ffb0'):P.soul
 if(lit)halo(c,0,0,5.45,tint+'99',null,tint+'45')
 for(let j=0;j<33;j++){
  const a=T*j/33+.096*cos(j*19.21),d=.73+sin(j*2.901)*.19+.11*sin(t*1.5+j)
  c.save();c.rotate(a)
  c.beginPath();c.moveTo(.35,-.12);c.quadraticCurveTo(.68,-.18,d+.35,0)
  c.quadraticCurveTo(.65,.17,.35,.14)
  c.fillStyle=tint+(lit?'68':'23');c.fill()
  stroke(c,tint+(lit?'79':'4c'),.017);c.restore()
 }
 dot(c,0,0,.54,P.deep,P.fine+'d0',.06)
 dot(c,0,0,.27,lit?tint+'e2':P.low,tint+'6a',.04)
 if(lit){
  halo(c,0,0,1.84,tint+'ef',null,tint+'43')
  dot(c,0,0,.115,'#fffee1')
  for(let j=0;j<31;j++){
   const k=(t*.23+j*.6776)%1,angle=j*2.92+t*.33
   dot(c,cos(angle)*(k*2.9+.62),sin(angle)*(k*2.9+.62),.018+k*.024,alpha(tint,.85-.81*k))
  }
 }
 c.restore()
}
function mineral(P,idx){
 const cv=make(600,600),c=cv.getContext('2d'),r=rng(73113+idx*87)
 c.translate(300,300)
 halo(c,0,22,285,P.deep+'fb',null,P.deep+'ab')
 const rock=(x,y,size,j)=>{
  c.save();c.translate(x,y);c.rotate(r()*.64)
  const g=c.createLinearGradient(-size*.71,-size,size*.52,size)
  ;[P.rim+'cf',P.rock,P.low,P.deep].forEach((a,i)=>g.addColorStop(i/3,a))
  c.beginPath()
  for(let k=0;k<30;k++){
   const u=k*T/30,l=size*(.917+.092*cos(u*3+j)+.063*sin(u*9))
   c.lineTo(l*cos(u),l*sin(u))
  }
  c.closePath();c.fillStyle=g;c.fill();stroke(c,P.fine+'69',1.64);c.clip()
  for(let k=0;k<125;k++){
   const u=r()*T,l=r()*size,x=l*cos(u),y=l*sin(u),q=r()*size*.064
   dot(c,x,y,q,P.deep+'61',P.rim+'3b',.86)
  }
  for(let k=-10;k<5;k++){
   c.beginPath();c.moveTo(-size,k*size*.1+15)
   c.bezierCurveTo(-size*.5,-size*.23+k*size*.1,.4*size,.17*size+k*size*.1,size,k*size*.1)
   stroke(c,k%3?P.deep+'36':P.rim+'57',.4+r()**3*3)
  }
  c.restore()
 }
 for(let j=0;j<27;j++){
  const a=j*2.4487,v=r()*189
  rock(v*cos(a),v*sin(a),18+19*r()**3,j)
 }
 rock(0,0,155,4)
 for(let j=0;j<8;j++){
  const a=T*j/8+.12*r(),v=116
  rock(v*cos(a),v*sin(a),39+r()*29,j)
 }
 rock(-20,-14,93,6)
 return cv
}
function create(){
 const D=root.Diopter,art=root.CellArt.create()
 let glass,stone=[],prev=''
 function clear(){
  for(const a of [glass,...stone])if(a)a.width=a.height=1
  glass=null;stone=[];prev=''
 }
 // Draw from the same discretised food and hazard field the controller
 // sees. Speck count is bounded and represents concentration only.
 function concentration(c,s,q,t,P,wide){
  if(!s.pix)return
  const density=wide?1:3
  for(let i=0;i<1536;i++){
   const n=s.pix[i],x=i%48+.5,y=floor(i/48)+.5
   if(!wide&&(abs(x-q.x)>q.w||abs(y-q.y)>q.h))continue
   const food=(n>>>23&63)+(n>>>8&127),risk=n>>>15&127
   if(food>9||risk)halo(c,x,y,.75,alpha(risk?'#ff5689':P.soul,clamp(risk*.056+food*.003,0,.38)))
   const draw=risk||food>1
   if(!draw)continue
   for(let j=0;j<min(density,1+floor((risk+food)/10));j++){
    const h0=(Math.imul((i*5+j+183)^0x378787,0x45d9f3b))>>>0
    const h1=Math.imul((h0>>>16)^h0,0x45d9f3b)>>>0
    const u=h1%71417
    if(!risk&&9*(.5+.5*sin(u))>food)continue
    const px=x+cos(u+t*.061)*.44+.076*sin(u+t*.91),py=y+sin(u*5.39-t*.073)*.42+.091*cos(u*4.2+t*.66)
    const col=risk?'#ff97cc':P.soul
    dot(c,px,py,.028+.015*cos(u),col+'cf',P.rim+'cc',.008)
   }
  }
 }
 function place(c,f,wide,item,P,m,trail){
  const {s,p,t:tick}=item,t=tick/20,a=p.a
  const window=D.world(f,wide,false,p.x,p.y)
  c.save();window.apply(c)
  const sky=m===0?'#032b37':P.low
  c.beginPath();c.roundRect(0,0,48,32,1.12)
  c.fillStyle=sky+'a2';c.fill();stroke(c,P.rim+'7a',.075)
  c.save();c.clip()
  halo(c,7.5,22.1,9.1,'#ffae4066')
  halo(c,40.5,9.9,11.3,'#268cff69')
  for(const [j,[x,y,r]] of [[15.7,11.3,2.15],[32.3,20.7,2.15],[35.4,6,1.52],[12.6,26,1.52]].entries()){
   if(!(s.hab.mask&1<<j))continue
   stone[j]??=mineral(P,j)
   layer(c,x,y,r*3.33,r*3.33,stone[j])
  }
  for(const rock of s.hab.extra||[]){
   stone[4]??=mineral(P,4)
   layer(c,rock.x,rock.y,3.31*rock.r,3.31*rock.r,stone[4])
  }
  for(const [i,u] of [[8.7,8.6],[39.3,23.4]].entries())disc(c,P,m,s,u,i,t)
  for(const patch of s.life?.patches||[]){
   const color=({acid:'#ff8845',alkali:'#a19bff',salt:'#ff73c2',fresh:'#9fddff'})[patch.k]
   if(!color)continue
   halo(c,patch.x,patch.y,6.9,color+'83')
   dot(c,patch.x,patch.y,2.65+.11*sin(t),null,color+'90',.032)
  }
  for(const b of s.pulses||[]){
   const k=clamp((tick-b.t)/b.d)
   if(b.k==='light')halo(c,b.x,b.y,4.7+b.v*.75,'#fff8e1bf',null,'#fff8bf43')
   else dot(c,b.x,b.y,.23+k*(b.v+1.35),null,alpha(P.rim,1-k),.03)
  }
  const aw=(f.tall?c.canvas.height:c.canvas.width)/window.scale*.52,ah=(f.tall?c.canvas.width:c.canvas.height)/window.scale*.52
  concentration(c,s,{x:p.x,y:p.y,w:aw+1,h:ah+1},t,P,wide)
  if(s.cue){
   const hue=s.cue.id?'#fac268':'#52ebff'
   halo(c,s.cue.x,s.cue.y,3,hue+'b4')
   dot(c,s.cue.x,s.cue.y,1.64,null,hue,.055)
  }
  c.restore();c.restore()
  if(trail&&s.trail)D.trajectory(c,s.trail,window,P.spark)
  const [x,y]=window.project(p.x,p.y)
  const body=D.transform(x,y,window.scale/100,window.angle+a)
  if(wide&&p.alive){
   dot(c,x,y,window.scale*3.24,null,P.rim+'9d',1.26)
   c.save();c.translate(x,y);c.rotate(body.angle)
   const u=window.scale*3.61
   c.beginPath();c.moveTo(u,-4);c.lineTo(u+8.5,0);c.lineTo(u,4)
   stroke(c,P.spark,2);c.restore()
  }
  return {body,window}
 }
 function draw(c,frame,o={}){
  const {s,p,t:tick}=frame,t=tick/20
  const w=c.canvas.width,h=c.canvas.height,a=w/h
  const m=o.light||0,P=lights[m],f=D.frame(w,h,o.margin)
  const key=m+'-'+round(a*10)
  if(!glass||key!==prev){
   clear();prev=key;glass=slide(m,a)
  }
  c.save();c.setTransform(1,0,0,1,0,0)
  c.imageSmoothingQuality='high';c.drawImage(glass,0,0,w,h)
  floaters(c,w,h,P,t)
  const macro=(o.view||'macro')==='macro'&&p.alive,wide=o.view==='map'||!p.alive
  const ang=-.149+.046*sin(t*.64)+.01*cos(t*2.12)
  const {body,window}=macro?
   {body:D.subject(f,o.zoom,p,o.steady?-.14:ang,false)}:
   place(c,f,wide,frame,P,m,o.trail!==false)
  if(p.alive){
   c.save();body.apply(c)
   art.paint(c,p,t,m,body.scale)
   c.restore()
  }
  D.veil(c,w,h,.76)
  c.restore()
  return {body,window,f,P,macro,wide,scale:100*body.scale}
 }
 return {draw,destroy(){art.destroy();clear()}}
}
function describe(item,id){
 const {s,p}=item
 const k=s.cell,charge=Math.round(k.w/384)
 switch(id){
  case 'coat':return [s.label,k.mode==='back'?'反向摆动':['drift','reserve'].includes(k.mode)?'随水漂移':'向前推进']
  case 'water':return ['充盈 '+round(k.volume*100)+'%',typeof s.life.pulses==='number'?'已排水 '+s.life.pulses.toLocaleString('zh-CN')+' 次':'前泡随充盈量变化']
  case 'meal':case 'throat':return [k.store?(s.life.delay?'消化中':'待换能'):'食物泡空',s.stats?'已摄入 '+s.stats.absorbed.toLocaleString('zh-CN')+' 次':'模拟位置']
  case 'nucleus':return ['一大一小','形态示意']
  default:return [s.label||s.hab.zone,'可用能量 '+charge+'%']
 }
}
root.CellScope={create,lights,points,describe,unit:'格',views:['显微','随行','全景'],caption:'草履虫',station:'双泉岩湾',
 tagline:'点虫体的不同部位，看看里面的动静。',note:'位置、行为和充盈量取自模拟记录。光色、局部形态和纤毛摆动为示意。'}
})(globalThis)
