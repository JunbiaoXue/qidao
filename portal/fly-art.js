/* A walking tripod, a grooming pair of forelegs and the flight posture
   share the same joints. Stride phase depends on recorded travel, never on
   the display refresh rate. Wingbeat phase alone is deliberately slowed. */
(function(root){
'use strict'
const {cos,sin,abs,PI,atan2,min,max,sqrt,floor,hypot}=Math,T=2*PI
const {build,linear,radial,oval,dot,line,arc,leaf,fleck,bristle,random,clamp}=root.FlyShell
const mix=(a,b,t)=>a+(b-a)*t
const ease=x=>x*x*(3-2*x)
const airborne=p=>ease(clamp((p.z||0)/22))
function articulated(c,a,b,base,tip,fine,d=1,crust=false){
 const dx=b[0]-a[0],dy=b[1]-a[1],l=hypot(dx,dy)
 if(l<.2)return
 c.save();c.translate(...a);c.rotate(atan2(dy,dx));c.scale(1,d)
 const w=base*(crust?1.1:.97)
 const coat=linear(c,0,-w,0,w,'#21130c','#85441d','#e0973b','#f3b257','#a05a22','#4b2811','#180e0a')
 leaf(c,coat,'#2d1c11',1.06,-2,-base*.49,
  l*.33,-base*1.08,l*.61,-base*.8,l,-tip*.75,l+4,-1.25,l+4,tip*.82,l,tip*.79,
  l*.6,base*.94,l*.32,base*.96,-2,base*.59,-4,base*.48,-4,-base*.49,-2,-base*.49)
 arc(c,'#ffdd949c',.86,l*.06,-.42*w,.4*l,-.66*w,l*.96,-tip*.36)
 oval(c,l,0,tip*1.05,tip,'#281810','#edad59',.77)
 oval(c,l-.5,-.41*tip,tip*.57,tip*.27,'#e28336c7')
 if(fine){
  for(let j=0;j<8;j++){
   const v=(j+.33)/8
   const h=2+sin(j*3.92)*1.14,y=mix(base,tip,v)*.72
   fleck(c,v*l,y,2*h,1.6*h,.59,'#2f160a','#ffdb7682')
   fleck(c,(v+.03)*l,-y,2*h,-1.2*h,.36,'#321605d0','#fff3c584')
   oval(c,v*l,-y*.26,.75,.4,'#5f2d0d7b')
  }
  bristle(c,l*.82,-tip*.73,11,-5.1,.68)
  if(crust)bristle(c,l*.48,base*.65,10,7,.86)
 }
 c.restore()
}
function toes(c,x,y,angle,fine,shadow){
 c.save();c.translate(x,y);c.rotate(angle)
 const v=fine?[14,8,7,6,6]:[25,17]
 for(let i=0;i<v.length;i++){
  const d=v[i],b=3.7-i*.28
  line(c,shadow?'#060b0ab3':'#28160f',b*1.53,0,0,d,.25)
  if(!shadow){
   line(c,'#ac5d27',b*.82,.18,-.45,d-2,-.15)
   line(c,'#f7cc76',b*.27,1,-1,d-2,-.8)
   if(fine)fleck(c,d-3,1,6,4,.48,'#2c1b12','#ffcd78')
  }
  c.translate(d,.25);c.rotate(.085)
 }
 for(let i of [-1,1]){
  oval(c,1,i*1.7,3.24,2.25,shadow?'#0c1312c9':'#633a1c')
  if(!shadow)arc(c,'#21150f',1.27,0,i*1.5,7,i*8,10,i*3.6)
 }
 c.restore()
}
// Resolve the elbow of a two-link chain, projecting the lengths towards
// the viewer when the leg folds. Each foot first moves aft at a constant
// rate while planted, then swings forward along a shorter raised arc.
function elbow(x,y,dx,dy,l1,l2,bend){
 const dist=max(.01,hypot(dx,dy)),ux=dx/dist,uy=dy/dist
 const v=(dist*dist+l1*l1-l2*l2)/(2*dist)
 const h=sqrt(max(0,l1*l1-v*v))*bend
 return [x+v*ux-h*uy,y+v*uy+h*ux]
}
const base=[
 [61,34,186,107,92,84,1,.04],
 [10,47,6,154,69,76,-1,1.34],
 [-46,35,-178,151,106,98,-1,2.69]
]
function step(p,t,i,d,air){
 const [x,y,u,v,a,b,bend,yaw]=base[i]
 const clean=i===0&&p.s==='groom'&&air<.08
 const v0=clamp((p.v||0)*.53)
 const j=((p.travel||0)/12.6+(d<0?.5:0)+(i===1?.5:0))%1
 const stance=.61,swing=clamp((j-stance)/(1-stance))
 const lift=sin(PI*swing)*v0
 const slide=j<stance?.5-j/stance:ease(swing)-.5
 const high=sin(t*1.245+d*.35)
 let X=u+slide*41*v0,Y=v-lift*12+2.5*sin(t*.49+d+i)*v0
 let angle=yaw+.16*lift,fold=1
 if(clean){
  const k=cos(t*1.245+.35*d)
  X=143+24*high;Y=76+k*14;angle=-.83+.31*high-.26*k
  fold=.78
 }else if(air>0){
  X=mix(X,[104,-32,-181][i],air)
  Y=mix(Y,[92,91,69][i],air);angle=mix(angle,[1.16,2.24,2.92][i],air)
  fold=mix(1,.76,air)
 }else if(p.s==='sleep'||p.s==='rest'){
  X=mix(X,x,.128);Y=mix(Y,y,.085)
 }
 const k=fold*(1-.054*lift)
 const [px,py]=elbow(x,y,X-x,Y-y,a*k,b*k,bend)
 return {hip:[x,y],knee:[px,py],foot:[X,Y],lift,angle,clean,d,i}
}
function leg(c,m,fine,shade,over=false){
 const {hip:a,knee:b,foot:e,angle,clean,d,i,lift}=m
 c.save();c.scale(1,d)
 if(shade){
  c.translate(5+lift*7,d*(5+lift*6))
  c.globalAlpha*=clean?.22:.6-lift*.41
  line(c,'#0b100dd6',9.6,...a,...b,...e)
 }else{
  if(!over)articulated(c,a,b,i===2?9.4:7.4,4.7,fine,d,true)
  if(clean&&!over){c.restore();return}
  articulated(c,b,e,5.1,3.3,fine,d)
  dot(c,...b,5.7,radial(c,b[0]-1,b[1]-1,6,'#efb453','#51230f','#1e1209'),'#2d170c',.7)
  dot(c,b[0]+1,b[1]-2,1.19,'#ffeba6')
  if(fine)bristle(c,b[0]+2,b[1],-1,8,.74)
 }
 toes(c,...e,angle,fine,shade)
 c.restore()
}
function feeler(c,p,t,d,fine){
 const groom=p.s==='groom',sleep=p.s==='sleep'
 c.save();c.scale(1,d)
 c.translate(47,6)
 c.rotate((sleep?.25:.04)+(groom?.28:.081)*sin(t*.79+1.6*d)+clamp(p.turn||0,-.23,.23)*d)
 oval(c,4,2,8.5,5.3,radial(c,4,1,8.7,'#ac6c2e','#492514','#251408'),'#f9b457',.81,.86)
 oval(c,10,8,7.4,5.47,radial(c,8,5,9.7,'#fad782','#733216','#331708'),'#301305',1.03,.74)
 oval(c,16,13,11,5.88,linear(c,15,7,16,18,'#edb258','#8e4c17','#301811'),'#251507',1,.67)
 arc(c,'#21130cd4',2.12,14,12,31,17,42,32,60,33)
 arc(c,'#fee7a7de',.51,16,12,31,16,42,31,60,32)
 if(fine){
  for(let i=0;i<7;i++){
   const x=21+i*5.32,y=13+i*3.04
   fleck(c,x,y,4.2-i*.27,-11+i*.5,.67-i*.035,'#160c07','#f4cd80de')
   fleck(c,x,y,-1.5+.56*i,14-i*.8,.63-i*.03,'#271307','#fcd982dc')
  }
  for(let i=0;i<13;i++){
   const a=i*T/13
   fleck(c,10+5*cos(a),7+5*sin(a),3*cos(a),3*sin(a),.37,'#2e1a0a','#ffcb5a')
  }
 }
 c.restore()
}
function mouth(c,p,t,fine){
 const feeding=p.s==='feed'||p.s==='sip'
 c.save();c.translate(40,0)
 const extend=feeding?57+4*cos(t*1.05):16+1.7*sin(t*.3)
 line(c,'#341808',15,0,0,extend,0);line(c,'#ab5922',12,0,0,extend,0)
 line(c,'#fac45b',4,0,-3,extend,-3)
 for(let i=0;i<7;i++){
  const x=extend*i/7
  arc(c,'#632b0c',1.1,x,-6,x+2,0,x,6)
 }
 for(let d of [-1,1]){
  oval(c,extend,d*6,12,6.7,radial(c,extend+2,d*6,13,'#ffd476','#ab5724','#4d210d'),'#1f180f',1.2,.25*d)
  if(fine)for(let j=0;j<6;j++)line(c,'#451e0f96',1,extend+j*2.32-6,d*3,extend+j*2.21-7,d*10.5)
 }
 if(feeding){
  const tone=p.s==='sip'?'#c5f8ff':'#f4d54d'
  const x=extend+10,r=6+2*sin(t*1.05)
  dot(c,x,0,r,radial(c,x-1.2,-1,r,tone+'e7',tone+'7d',tone+'3f'),tone,1)
  dot(c,x+2,-2,1.37,'#fffdf2')
 }
 c.restore()
}
function balance(c,t,d,air){
 c.save();c.translate(-48,d*59);c.scale(1,d)
 c.rotate(-.31+air*.47*cos(t*4.7))
 line(c,'#482418',7,0,0,-39,24)
 line(c,'#e39c4c',4.54,0,-1,-39,23)
 oval(c,-40,24,12.1,7.8,radial(c,-41,21,12.6,'#fff6ba','#e4a73f','#6a330b'),'#67300c',1.11,-.53)
 c.restore()
}
function pose(p,t){
 const air=airborne(p),side=p.s==='sleep'?.01:.043
 const angle=.113+side*.28*sin(t*.12)+.016*cos(t*.33)
 const spread=angle+air*(1.05+.39*sin(t*3.76))
 const headAngle=clamp(p.turn||0,-.17,.17)*.39+side*sin(.6*t)
 const breath=p.s==='sleep'?.21:.38
 const pulse=1+.013*sin(breath*t)
 const stride=clamp((p.v||0)*.42)
 const bob=(1-air)*stride*2.23*sin(2*T*(p.travel||0)/12.6)
 const legs=[]
 for(let i=2;i>=0;i--)for(const d of [-1,1])legs.push(step(p,t,i,d,air))
 const b=legs[2].knee
 const pins=[
  {x:136+sin(headAngle)*42,y:-44+headAngle*5+bob},
  {x:213-24*sin(headAngle),y:23+80*headAngle+bob},
  {x:b[0],y:-b[1]},
  {x:17-212*cos(spread)+16*sin(spread),y:55+212*sin(spread)+16*cos(spread)+bob},
  {x:-168,y:-5+bob}
 ]
 return {air,legs,pulse,spread,bob,headAngle,pins}
}
// Both sides of the bilaterally symmetric fly are interactive. Resolve
// hits on the rendered pose, including a wing raised during take-off.
function pick(form,x,y){
 const d=y<0?-1:1
 y=abs(y-form.bob)
 const a=abs(x-137)
 if(hypot(a/57,(y-42)/43)<1.09||a<47&&y<26)return 'eye'
 if(x>165&&x<272&&y<62)return 'arista'
 for(const m of form.legs){
  if(m.d!==d)continue
  const [u,v]=m.foot
  if(hypot(x-u,y-v)<27||hypot(x-u-31*cos(m.angle),y-v-31*sin(m.angle))<20)return 'foot'
 }
 const q=17-x,h=y-55,c=cos(form.spread),s=sin(form.spread)
 const u=q*c+h*s,v=h*c-q*s
 if(u>0&&u<351&&abs(v-3)<min(59,15+u*.38,18+(351-u)*.61))return 'wing'
 if(hypot((x+151)/118,y/85)<1.08)return 'belly'
 if(x>-267&&x<245&&y>73&&y<219)return 'foot'
 return null
}
function create(){
 let parts
 function destroy(){parts?.destroy();parts=null}
 function paint(c,p,t,scale=1,form=pose(p,t)){
  const {air,bob,legs,headAngle,spread,pulse}=form
  // The raster cache only changes when crossing a useful detail threshold.
  // Hysteresis prevents oscillation while the camera gently rolls.
  const q=scale>3.22?5.6:scale>1.65?3.37:scale>.86?1.85:scale>.26?1.01:.56
  if(!parts||q>parts.q||q<parts.q&&scale<parts.q*.28){
   destroy();parts=build(q)
  }
  const fine=scale>.37
  c.save()
  c.lineCap=c.lineJoin='round'
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
  c.save();c.globalAlpha*=.84-.49*air
  c.translate(11+air*41,20+air*53)
  c.scale(1,.48)
  oval(c,-42,0,266,201,radial(c,-28,0,246,'#110d08ec','#0e0b07ab','#13090462','#06070100'))
  oval(c,118,0,127,156,radial(c,105,0,145,'#130c05cb','#06080100'))
  c.restore()
  if(air<.32)for(const m of legs)leg(c,m,fine,true)
  for(const m of legs)leg(c,m,fine,false)
  c.translate(0,bob)
  c.save();c.translate(-147,0);c.scale(pulse,1.017-.87*(pulse-1));parts.tail.draw(c);c.restore()
  for(const d of [-1,1])balance(c,t,d,air)
  parts.body.draw(c)
  for(const d of [-1,1]){
   c.save()
   c.translate(17,55*d);c.scale(-1,d)
   if(air>.32){
    for(let j=1;j<3;j++){
     c.save();c.rotate(spread-.087*j*cos(t*3.76));c.globalAlpha*=.16*air
     parts.wing.draw(c);c.restore()
    }
   }
   c.rotate(spread)
   c.save();c.translate(3,8*d)
   oval(c,165,5,158,43,'#2012091c',null,0,.02);c.restore()
   c.globalAlpha*=.901-.137*air
   parts.wing.draw(c)
   c.restore()
  }
  c.save();c.translate(135,0);c.rotate(headAngle)
  mouth(c,p,t,fine);parts.head.draw(c)
  for(const d of [-1,1])feeler(c,p,t,d,fine)
  c.restore()
  for(const m of legs)if(m.clean)leg(c,m,fine,false,true)
  if(fine&&(p.dust||0)>.18){
   const count=floor(55*p.dust),r=random(513)
   for(let j=0;j<count;j++){
    const x=r()*330-199,y=(r()-.5)*79
    dot(c,x,y,.67+r()**2*2,'#ffd85dbe','#713406ae',.31)
   }
  }
  c.restore()
  return form
 }
 return {paint,destroy}
}
root.FlyArt={create,pose,airborne,step,pick}
})(globalThis)
