/* Microscope, moving field of view and whole orchard. Only the latter
   two use true terrain geometry. The studio backdrop does not move, feed,
   touch or illuminate the simulated fly. */
(function(root){
'use strict'
const {sin,cos,hypot,round,floor,PI,min,max,atan2,sqrt}=Math,T=2*PI
const {linear,radial,oval,dot,line,arc,leaf,fleck,random,clamp}=root.FlyShell
const {lights,dew,glow,pinnate,garden,background}=root.OrchardFloor
const points=[
 {id:'eye',name:'复眼',x:137,y:-44,zoom:3.1,aim:[130,-31],tip:'看红色表面的小格子。两片复眼之间，那三颗亮点是单眼。梳理时，前足会扫到这里。'},
 {id:'arista',name:'触角',x:211,y:24,zoom:3.55,aim:[200,5],tip:'触角末端伸出羽毛状的触角芒。再往中间看，喝水或进食时，喙会从两根触角下伸出来。'},
 {id:'foot',name:'步足',x:56,y:-101,zoom:2.01,aim:[42,-102],tip:'盯住一侧的前足和后足，再看对侧的中足。行走时，它们交替落地。足尖的细节随步幅变化。'},
 {id:'wing',name:'翅脉',x:-195,y:97,zoom:2.16,aim:[-162,84],tip:'几条长脉从翅根向外散开。起飞时，翅膀向两侧打开，翅根后方还能看到棒状的平衡棒。'},
 {id:'belly',name:'腹节',x:-168,y:-5,zoom:2.52,aim:[-153,2],tip:'半透明的翅下是深浅相间的腹节。对照饥饿和进食记录，看它何时再次动身找果子。'}
]
const percent=n=>round(100*n)+'%'
function describe({s,p},id){
 const height=round(s.f.z*10)/10
 const amount=s.f.bites
 switch(id){
  case 'eye':return [s.label||'静看','果园亮度 '+percent(s.brightness)]
  case 'arista':return [p.s==='sip'?'正在喝水':p.s==='feed'?'正在进食':'口渴 '+percent(s.f.thirst),'积尘 '+percent(s.f.dust)]
  case 'foot':return [height>0?'离地':p.s==='groom'?'前足梳理':s.f.v>0?'步行':'停步','速度 '+s.f.v.toFixed(1)+' 格 / 步']
  case 'wing':return [height>0?'离地 '+height+' 格':'翅膀收拢','振翅为慢放示意']
  case 'belly':return ['饥饿 '+percent(s.f.h),Number.isFinite(amount)?'已进食 '+amount.toLocaleString('zh-CN')+' 次':'模拟腹节']
  default:return [s.label||'果园','本步放电 '+(s.spikes||0).toLocaleString('zh-CN')]
 }
}
function banana(c,r,rot){
 c.save();c.scale(r,r)
 oval(c,0,.07,1,.94,'#764119','#603616',.044)
 oval(c,0,0,1,.94,linear(c,.68,-.7,.21,.84,'#fffab3','#ffd76a','#c57818'),'#fff3c2',.034)
 oval(c,0,0,.91,.86,radial(c,.02,-.02,1,'#d6a85b','#ffed9b','#ffefb6','#ffda64'),'#e9aa44',.027)
 const rng=random(49)
 for(let i=0;i<3;i++){
  c.rotate(T/3)
  arc(c,'#ce843b98',.022,.09,0,.36,-.024,.68,.024,.84,0)
  for(const s of [-1,1]){
   oval(c,.218,.072*s,.091,.044,'#7d461bbe','#fff4c786',.013,.2*s)
   oval(c,.23,.076*s,.025,.015,'#583417')
   arc(c,'#db8c4070',.011,.08,0,.21,.27*s,.76,.15*s,.8,.32*s)
  }
 }
 for(let i=0;i<97;i++){
  const a=rng()*T,v=.46+.41*rng()
  oval(c,v*cos(a),v*sin(a),.011+.04*rng(),.01+rng()*.02,'#c47f1657',null,0,a)
 }
 c.restore()
}
function berry(c,r){
 const rng=random(55)
 c.save();c.scale(r,r)
 oval(c,0,0,1,.91,'#682036')
 for(let j=0;j<4;j++)pinnate(c,.63,.14,-.78,j*.73-1,lights[0],rng)
 for(let n of [13,7,1]){
  const h=n===13?.78:n===7?.41:0,R=n===13?.252:.282
  for(let j=0;j<n;j++){
   const x=h*cos(j*T/n),y=.91*h*sin(j*T/n)
   dot(c,x,y,R,radial(c,x-.027,y-.056,R*1.12,'#ffa475','#fb3a52','#a11434','#51122c'),'#73132d',.017)
   oval(c,x+.028,y-.125,.075,.032,'#ffe9bfcd',null,0,.38)
   fleck(c,x,y,.09,.041,.016,'#971231','#ffcba4')
  }
 }
 c.restore()
}
function resource(c,o,t,P){
 const thirst=o.kind===2,r=(thirst?18:28)*(.42+.58*sqrt(max(.001,o.q/110)))
 const rot=o.rot||0,water='#abedff',tint=thirst?water:o.kind===1?'#ff7497':'#ffdc54'
 c.save();c.translate(o.x,o.y)
 glow(c,0,0,r*2.86,tint+'8f')
 oval(c,1.74,3.12,r*1.18,r*1.09,radial(c,2,3,r*1.18,'#151a0ab4','#0f1008af','#0e140400'))
 if(thirst)dew(c,0,0,r,P,true)
 else{
  c.rotate(o.id*1.64)
  if(o.kind)berry(c,r)
  else banana(c,r,rot)
  if(rot>.12){
   const rnd=random(1897)
   c.save();c.globalAlpha=rot*.79
   oval(c,0,0,.92*r,.88*r,'#78451ce5')
   for(let j=0;j<140*rot;j++){
    const a=rnd()*T,v=r*rnd()*.94
    dot(c,cos(a)*v,sin(a)*v,r*(.021+rnd()*.1),j%3?'#402215':'#986737')
   }
   c.restore()
  }
 }
 for(let k=0;k<4;k++){
  const a=T*k/4+o.id+t*.003,h=(t*.018+k*.23)%1
  dot(c,(r+28*h)*cos(a),(r+28*h)*sin(a),1.35-.7*h,tint+'ae')
 }
 c.restore()
}
function obstacles(c,s,P,t){
 if(s.lightspot)glow(c,s.lightspot.x,s.lightspot.y,218,'#fffbbeda')
 for(const b of s.life?.blocks||[]){
  const {x,y,r}=b
  c.save();c.translate(x,y)
  dot(c,3,6,r+5,'#051808b3')
  dot(c,0,4,r+1,'#563a1e')
  dot(c,0,0,r,radial(c,0,-3,r*1.1,'#fee3a6','#dfa866','#8f6031'),'#4c2610',1.7)
  for(let j=1;j<11;j++)oval(c,j*.044-.86,j*.12,r*j/10.5,r*j/11,null,'#885021a5',.82,j*.31)
  line(c,'#6d3e1a',.91,-1,.6,r*.17,r*.43,r*.5,r*.93)
  c.restore()
 }
 for(const h of s.hazards||[]){
  c.save();c.globalAlpha=clamp(h.left/33)
  glow(c,h.x,h.y,127,'#ff288bdb')
  dot(c,h.x,h.y,15,'#6d2940','#fc88a5',1.8)
  for(const d of [-1,1])line(c,'#ffe6dd',2.4,h.x-6,h.y-6*d,h.x+6,h.y+6*d)
  c.restore()
 }
 const pulse=s.life?.pulse
 if(pulse){
  const ink=pulse.id?'#ffe176':'#76e8ff'
  glow(c,pulse.x,pulse.y,87,ink+'97')
  for(let j=0;j<2;j++)dot(c,pulse.x,pulse.y,25+((t-pulse.at+20*j)%40)*1.72,null,ink,2)
 }
 if(s.wind){
  c.save();c.translate(s.wind.x,s.wind.y);c.rotate(s.wind.a)
  for(let j=0;j<10;j++){
   const x=(t*13+j*11)%149-54,y=33*sin(j*4.27)
   line(c,'#f2ffffad',1.76,x,y,x+18,y)
  }
  c.restore()
 }
 if(s.touch)dot(c,s.touch.x,s.touch.y,53,null,'#ffd29ab9',2)
}
function rain(c,v,t,w,h){
 const sz=max(.45,min(w,h)/519)
 c.save();c.globalAlpha=.46
 for(let i=0;i<31*v;i++){
  const y=(t*(.079+.0047*(i%7))+i*.2165)%1
  const x=w*((.31*i-.116*y+1)%1)
  line(c,'#c7e7f776',1.19*sz,x,y*h,x-sz*3,y*h+sz*14)
 }
 c.restore()
}
function pollen(c,t,w,h,P){
 const q=min(w,h)/577
 for(let i=0;i<46;i++){
  const x=w*((i*.78131+t*.00046)%1),y=h*(.5+.51*cos(i*8+t*.0012))
  const v=q*(.9+1.8*(.5+.5*sin(i*4.06+t*.018)))
  if(i%4===1)glow(c,x,y,5*v,P.gold+'70')
  dot(c,x,y,v*.64,P.gold+'93')
 }
}
function create(){
 const D=root.Diopter,artist=root.FlyArt.create()
 let last=-1,sky=null,ground=null,rocksId='',blade=null
 function clear(){
  for(const layer of [sky,ground,blade])layer?.destroy()
  last=-1;sky=ground=blade=null;rocksId=''
 }
 function draw(c,frame,o={}){
  const {s,t,p}=frame
  const m=o.light||0,P=lights[m],w=c.canvas.width,h=c.canvas.height
  const f=D.frame(w,h,o.margin),macro=!o.view||o.view==='macro',wide=o.view==='map'
  const form=root.FlyArt.pose(p,t)
  if(m!==last){clear();last=m}
  c.save();c.setTransform(1,0,0,1,0,0)
  c.lineCap=c.lineJoin='round';c.imageSmoothingQuality='high'
  c.save();c.translate(.5*w,.5*h)
  const up=h>w*1.1
  if(up)c.rotate(-PI*.5)
  const k=max((up?h:w)/1560,(up?w:h)/980)*1.026
  c.scale(k,k)
  c.translate(-780,-490)
  if(macro){
   blade??=background(m,true)
   c.save()
   if(!o.steady)c.translate(9*sin(t*.0061),5*cos(t*.012))
   blade.draw(c);c.restore()
  }else{
   sky??=background(m,false)
   sky.draw(c)
   c.fillStyle='#010e16ab';c.fillRect(0,0,1560,980)
  }
  c.restore()
  let body,window
  if(macro){
   const z=o.zoom||{k:1,x:0,y:0},air=form.air
   const tilt=-.331+(o.steady?0:.033*sin(.051*t)+.02*cos(t*.031))
   const angle=(f.tall?-PI/2:0)+tilt
   const base=D.fit(f,627,388,angle)*.986
   const flight=min(f.w/862,f.h/866)
   const scale=base+(flight-base)*air*clamp(2-z.k)
   const dr=clamp(2-z.k)
   body=D.transform(f.cx,f.cy,scale*z.k,angle,z.x-29*dr,z.y)
   pollen(c,t,w,h,P)
  }else{
   const hp=p.y-.72*p.z
   window=D.world(f,wide,true,p.x,hp)
   const rocks=JSON.stringify(s.rocks||[])
   if(!ground||rocksId!==rocks){
    rocksId=rocks;ground?.destroy();ground=garden(m,s.rocks||[])
   }
   c.save();window.apply(c)
   c.beginPath();c.roundRect(0,0,1000,620,19);c.strokeStyle=P.rim+'ac';c.lineWidth=3.3;c.stroke()
   c.clip();ground.draw(c)
   obstacles(c,s,P,t)
   for(const o of s.items||[])resource(c,o,t,P)
   c.restore()
   if(s.trail&&o.trail!==false)D.trajectory(c,s.trail,window,P.gold)
   const [x,y]=window.project(p.x,hp)
   const size=window.scale*(wide?.171:.153)*(1+p.z*.005)
   body=D.transform(x,y,size,p.a+window.angle)
   if(wide){
    const radius=size*350
    dot(c,x,y,radius,null,P.gold+'aa',1.24)
    c.save();c.translate(x,y);c.rotate(body.angle)
    line(c,'#fff6c9',2,radius,-4,radius+8,0,radius,4);c.restore()
   }
  }
  c.save();c.globalAlpha=clamp(1-s.brightness)*.54
  c.fillStyle='#06122b';c.fillRect(0,0,w,h);c.restore()
  c.save();body.apply(c);artist.paint(c,p,t,body.scale,form);c.restore()
  if(m===2){
   c.fillStyle='#28518d24';c.fillRect(0,0,w,h)
  }
  if(s.life?.rain)rain(c,s.life.rain,t,w,h)
  D.veil(c,w,h,.78)
  c.restore()
  return {body,window,f,P,macro,wide,pins:form.pins,pick:(x,y)=>root.FlyArt.pick(form,x,y),air:form.air}
 }
 return {draw,destroy(){clear();artist.destroy()}}
}
root.FlyScope={create,points,lights,describe,unit:'格',views:['微距','跟随','全景'],caption:'果蝇',station:'林间果园',
 tagline:'点红色复眼看小眼，再到果园跟着它走。',note:'运动和放电数据取自模拟记录。微距背景、足部动作与翅膀开合为示意。'}
})(globalThis)
