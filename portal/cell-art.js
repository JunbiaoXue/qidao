// Hand-drawn optics. The simulated cell is 5.66 grid units long.
// Common local coordinates put the anterior pole at (+283, 10). Filaments,
// refractive colours and transient particles are an illustration.
(function(root){
'use strict'
const {PI,cos,sin,sqrt,max,min,hypot,abs,acos,exp,floor,round}=Math,T=PI*2
const clip=u=>max(0,min(1,u))
function rng(v){
 return ()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296}
}
const lights=[
 {name:'暗场',deep:'#012531',low:'#064253',rim:'#c8fff7',fine:'#6cdfd7',spark:'#ffffcf',soul:'#7affa5',rock:'#78af96',
  nucleus:['#fce4ee','#d898f4','#884093','#401c54'],core:['#4cd4ef','#0e405d','#249fbd','#b9ffff'],
  body:['#b1ffeced','#3a9d9bbb','#125666ba','#15536bc7','#3fa39ab9','#9bdabfd8','#b6fdebfe'],atmos:'#0a9991'},
 {name:'琥珀',deep:'#3b2212',low:'#6e3527',rim:'#ffedb0',fine:'#ffc56d',spark:'#fffde2',soul:'#abfdc3',rock:'#d49d48',
  nucleus:['#d4ffff','#70bbba','#2e737e','#123346'],core:['#fff5a7','#80342c','#d37346','#fcffae'],
  body:['#ffecadfe','#f2a15abc','#a54a2db5','#812019ad','#c67f27bf','#eba352d9','#ffebceee'],atmos:'#db933a'},
 {name:'荧色',deep:'#08092d',low:'#101054',rim:'#8ffffb',fine:'#5eb3ff',spark:'#ffd5bb',soul:'#ffee62',rock:'#e46fa5',
  nucleus:['#fff6de','#ec74bd','#ad1b80','#4c1261'],core:['#afe8fc','#19105e','#7e62ff','#fedffc'],
  body:['#99ebffed','#425acf94','#23235e92','#0a0d42ba','#1b2e85a7','#026cbfab','#80fffaeb'],atmos:'#6141ea'}
]
function stops(g,a){a.forEach((s,i)=>g.addColorStop(i/(a.length-1),s));return g}
function dot(c,x,y,r,col,outline,w){
 c.beginPath();c.arc(x,y,r,0,T)
 if(col){c.fillStyle=col;c.fill()}
 if(outline)stroke(c,outline,w)
}
function radial(c,x,y,r,...a){
 return stops(c.createRadialGradient(x-.17*r,y-.24*r,.01,x,y,r),a)
}
function stroke(c,color,w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function glow(c,x,y,r,col){dot(c,x,y,r,radial(c,x,y,r,col,col.slice(0,7)+'00'))}
function sheet(W,H,Q){
 const cv=document.createElement('canvas')
 cv.width=round(W*Q);cv.height=round(H*Q)
 const c=cv.getContext('2d')
 c.translate(cv.width/2,cv.height/2);c.scale(cv.width/W,cv.height/H)
 c.lineCap='round';c.lineJoin='round'
 return c
}
function edge(a,f=1){
 const u=cos(a),v=sin(a),groove=exp(-((u-.26)**2)*7)
 const x=283*u,y=v*(120+23*u-.27*100*groove*(v>0?1:0))+11*u-3.7*(1-u*u)
 return [f*x,f*y]
}
function outline(c,f=1){
 c.beginPath()
 for(let i=0;i<240;i++){
  const a=i*T/240,p=edge(a,f*(1+.00098*sin(57*a)+.0006*cos(107*a)))
  c.lineTo(p[0],p[1])
 }
 c.closePath()
}
const uniform=(u,d)=>{const a=acos(max(-1,min(1,u))),v=edge(-a)[1];return v+d*(edge(a)[1]-v)}
function cytoplasm(Q,P){
 const c=sheet(602,290,Q),r=rng(145957)
 outline(c)
 const g=stops(c.createLinearGradient(14,-122,-11,119),P.body)
 c.fillStyle=g;c.fill();c.clip()
 for(let j=0;j<24;j++){
  const x=(r()-.5)*610,y=(r()-.5)*258
  glow(c,x,y,28+90*r(),[P.fine+'6d',P.deep+'c9',P.soul+'39',P.rim+'47'][j%4])
 }
 // Dense cortex with a layer of radially aligned extrusomes.
 for(let layer=0;layer<2;layer++){
  for(let i=0;i<239;i++){
   const a=(i+layer*.5)*T/239,[x,y]=edge(a,.975-.038*layer)
   const [x0,y0]=edge(a-.01),[x1,y1]=edge(a+.01)
   c.save();c.translate(x,y);c.rotate(Math.atan2(y1-y0,x1-x0)+.09*(r()-.5))
   const d=5+r()*7+layer*1.2
   c.beginPath();c.moveTo(-1.1,0);c.quadraticCurveTo(-1.55,d*.43,.32,d)
   c.quadraticCurveTo(1,d*.4,1.3,.24)
   c.fillStyle=(i%4?P.low:P.soul)+(layer?'4b':'b7');c.fill()
   stroke(c,layer?P.fine+'5e':P.rim+'85',.38)
   c.restore()
  }
 }
 // Fine internal granulation, oil-like inclusions and their specular rims.
 for(let i=0;i<4114;i++){
  const a=r()*T,[x,y]=edge(a,sqrt(r())*.936)
  const d=.24+1.86*r()**4
  if(i<310){
   c.beginPath();c.ellipse(x,y,d*1.35+2,d+.23,cos(a*.71)+r(),0,T)
   c.fillStyle=i%3?P.deep+'76':P.fine+'9a';c.fill();stroke(c,P.rim+'66',.42)
  }else dot(c,x,y,d,(i%6===1?P.deep:i%5?P.fine:P.spark)+(i%11?'73':'cb'))
 }
 for(let j=0;j<106;j++){
  const a=T*r(),d=1.6+7*r()**3,[x,y]=edge(a,sqrt(r())*(.8+r()*.117))
  const tint=j%6?P.low:P.soul
  dot(c,x,y,d,radial(c,x,y,d,P.deep+'a1',tint+'ac',P.rim+'b5',P.deep+'a1'),P.rim+'7f',.68)
  dot(c,x-d*.36,y-d*.36,d*.19,P.spark+'bf')
  c.beginPath();c.arc(x,y,d*.82,1.07*PI,1.63*PI);stroke(c,P.rim+'aa',.7)
 }
 return c.canvas
}
function membrane(Q,P){
 const c=sheet(602,290,Q),r=rng(675686)
 for(const [f,w,t] of [[1.008,4,P.fine+'52'],[1,2.5,P.deep],[.997,1.4,P.rim],[.982,2.95,P.low+'cb'],[.971,.96,P.rim+'de'],[.954,1.6,P.fine+'a6'],[.92,.64,P.rim+'60']]){
  outline(c,f);stroke(c,t,w)
 }
 c.save();outline(c,.987);c.clip()
 // Tapered longitudinal kineties and surface pits.
 const point=(t,j)=>{
  const u=t/52-1,d=.5+.479*sin((j/23-.5)*PI)
  const x=u*283,y=uniform(u,d)
  const mid=sin(d*PI)*(1-u*u)
  return [x+sin(d*5.2+u*2.1)*mid*9.2,y+mid*(10*cos(u*2.6+d*3.8)-9)]
 }
 for(let j=0;j<=23;j++){
  c.beginPath()
  for(let i=0;i<=104;i+=.5)c.lineTo(...point(i,j))
  stroke(c,P.fine+'3f',.48)
  for(let i=1;i<103;i+=2){
   const [x,y]=point(i+(j%2?.57:0),j),[nx,ny]=point(i+.32+(j%2?.57:0),j)
   const size=(.74+.24*r())*(.85+.15*sin(PI*i/104))
   c.save();c.translate(x,y);c.rotate(Math.atan2(ny-y,nx-x))
   const ry=(.88+1.8*sin(j/23*PI))*(.42+.58*sin(i/104*PI))
   c.beginPath();c.ellipse(0,0,3.85*size,ry,0,0,T)
   c.fillStyle=P.deep+'1f';c.fill()
   stroke(c,P.rim+'36',.45)
   dot(c,-.27,0,.81,P.deep+'69')
   dot(c,-.53,-.31,.68,P.rim+(j%3?'86':'bf'))
   c.restore()
  }
 }
 c.restore()
 for(let i=0;i<498;i++){
  const a=i*T/498,[x,y]=edge(a,.993),col=i%2?P.fine:P.rim
  dot(c,x,y,.63+.54*r(),col+'de')
  if(i%3===2){
   const [u,v]=edge(a,.931)
   dot(c,u,v,1.3,P.deep+'b3',P.rim+'dc',.57)
  }
 }
 for(let j=0;j<26;j++){
  const a=T*r(),span=.03+r()**3*.42
  c.beginPath()
  for(let i=0;i<=20;i++)c.lineTo(...edge(a+span*i/20,.986+r()*.0025))
  stroke(c,(j%3?P.rim:P.spark)+(j%4?'d4':'88'),r()**3+1.06)
 }
 return c.canvas
}
function nuclei(Q,P){
 const c=sheet(218,162,Q),r=rng(89192)
 c.save();c.rotate(-.255)
 const [milk,rose,violet,blue]=P.nucleus
 c.save();c.scale(1,.72);glow(c,0,0,99,blue+'f3');c.restore()
 function macro(){
  c.beginPath()
  c.moveTo(-78,-9)
  c.bezierCurveTo(-75,-49,-18,-51,15,-43)
  c.bezierCurveTo(50,-37,80,-25,77,5)
  c.bezierCurveTo(75,31,49,40,17,20)
  c.bezierCurveTo(-10,3,-30,31,-54,24)
  c.bezierCurveTo(-66,21,-80,12,-78,-9)
 }
 macro()
 c.fillStyle=stops(c.createLinearGradient(9,-44,-6,31),[milk,rose,violet,blue,rose]);c.fill()
 stroke(c,blue,3.9);stroke(c,milk,1.71)
 c.save();c.clip()
 for(let j=0;j<23;j++){
  const x=(r()-.5)*160,y=(r()-.58)*80
  glow(c,x,y,10+r()*43,(j%2?rose:blue)+'96')
 }
 for(let i=0;i<356;i++){
  const x=(r()-.5)*158,y=(r()-.55)*86
  const d=.8+r()**4*4.3
  c.beginPath();c.moveTo(x-d,y+.22)
  c.bezierCurveTo(x-d*.32,y-d,x+d,y-1,x+2.2*d,y+d*1.4)
  stroke(c,(i%2?blue:milk)+'86',.34)
  if(i%3===0)dot(c,x,y,d,blue+'8e',milk+'94',.5)
 }
 for(let j=0;j<1740;j++){
  const x=(r()-.5)*166,y=(r()-.56)*101
  dot(c,x,y,.24+1.51*r()**3,(j%3===0?milk:j%2?blue:rose)+(j%7?'85':'d1'))
 }
 for(let i=0;i<18;i++){
  const x=(r()-.5)*152,y=(r()-.6)*62,d=1.9+r()**2*5.4
  dot(c,x,y,d,radial(c,x,y,d,milk+'fb',rose+'c1',violet+'6b'),milk+'a5',.53)
 }
 c.beginPath();c.moveTo(-73,-12);c.bezierCurveTo(-64,-43,-22,-45,8,-41)
 stroke(c,milk+'c7',1.7)
 c.scale(.967,.94);macro();stroke(c,milk+'9f',.78)
 c.restore()
 const x=-5,y=34,d=12.9
 glow(c,x,y,22,blue)
 dot(c,x,y,d,radial(c,x,y,d,milk,rose,violet,blue,rose),milk,1.23)
 dot(c,x+1,y,7.1,violet+'e9',rose,.64)
 for(let j=0;j<78;j++){
  const a=T*r(),s=sqrt(r())*10.6
  dot(c,x+s*cos(a),y+s*sin(a),.3+r()*.5,(j%2?blue:milk)+'c4')
 }
 dot(c,-10,27,1.96,milk)
 c.restore()
 return c.canvas
}
function vacuole(c,x,y,P,scale,level,pulse,index,t){
 c.save();c.translate(x,y);c.scale(scale,scale)
 const q=10+17*sqrt(clip(level)),pull=(index?-.12:.14)+.048*cos(t*.32)
 c.rotate(pull);glow(c,0,0,65,P.deep+'ed')
 // Radiating canals taper into a ring of fine collecting branches.
 for(let j=0;j<8;j++){
  const a=j*PI/4+.085*cos(j*3.15+index),reach=44+6*cos(4.2*j+index)+3*sin(.66*t+j*19)
  c.save();c.rotate(a)
  const swell=1+.26*cos(j*.66+t*.97)+.2*pulse
  const w=(3.8+1.24*cos(j*17))*swell
  c.beginPath();c.moveTo(6,.41)
  c.bezierCurveTo(21,-.83,27,-2*w,reach,0)
  c.bezierCurveTo(34,w*1.54,22,1.7,6,.41)
  c.fillStyle=stops(c.createLinearGradient(20,-w,20,w),[P.deep,P.core[0]+'e8',P.core[1]+'d2',P.fine+'ef',P.rim]);c.fill()
  stroke(c,P.rim+'c1',.7)
  for(let k=-1;k<=1;k++){
   c.beginPath();c.moveTo(reach-4,.51)
   c.bezierCurveTo(reach+2,k*2,reach+2,k*7-1,reach+10+3*cos(j),k*(7+4*sin(j)))
   stroke(c,P.fine+'cb',.84)
  }
  const u=(t*.76+j*.27)%1
  dot(c,reach-u*(reach-q*.77),.3,.93+.18*cos(j),P.spark+'e7')
  c.restore()
 }
 glow(c,0,0,q+10,P.deep)
 dot(c,0,0,q+1.78,P.deep,P.fine+'bf',.82)
 dot(c,0,0,q,radial(c,0,0,q,...P.core),P.rim,1.26)
 c.beginPath();c.arc(0,0,q*.89,1.14*PI,1.64*PI);stroke(c,P.spark+'c4',.79)
 c.beginPath();c.arc(0,0,q*.7,.13*PI,.57*PI);stroke(c,P.core[0],1)
 dot(c,-.32*q,-.37*q,q*.19,P.rim+'e5')
 dot(c,-.51*q,-.12*q,q*.07,P.spark)
 if(pulse>.009){
  c.globalAlpha=clip(pulse)
  glow(c,0,0,52,P.core[0])
  dot(c,0,0,25+36*(1-pulse),null,P.rim,1.44)
  dot(c,0,0,20+31*(1-pulse),null,P.core[0],.65)
 }
 c.restore()
}
function throat(c,P,t,store,active){
 c.save();c.translate(34,41)
 glow(c,24,9,65,P.deep+'b4')
 c.beginPath();c.moveTo(-71,12)
 c.bezierCurveTo(-48,-14,-3,-26,37,-20)
 c.bezierCurveTo(68,-17,88,11,133,19)
 c.bezierCurveTo(96,34,46,.75,8,11)
 c.bezierCurveTo(-17,17,-56,40,-71,12)
 c.closePath()
 c.fillStyle=stops(c.createLinearGradient(0,-16,-.5,22),[P.rim+'9b',P.low,P.deep,P.core[1],P.fine+'e2'])
 c.fill();stroke(c,P.rim+'c6',1.45)
 c.beginPath();c.moveTo(-74,7);c.bezierCurveTo(-45,-21,4,-34,46,-22)
 c.bezierCurveTo(74,-13,102,10,131,12);stroke(c,P.fine+'cc',1.25)
 for(let k=0;k<2;k++)for(let j=0;j<59;j++){
  const u=j/59,x=126-189*u,o=sin(u*PI)
  const y=18-(k?12:33)*o**.76-9*sin(u*7.3),ph=43*u+t*12.4
  c.beginPath();c.moveTo(x,y)
  c.quadraticCurveTo(x-3+cos(ph)*3.7,y+(k?-3:6),x-7+5*sin(ph),y+(k?-1:1)*o*(9+4*cos(ph)))
  stroke(c,k?P.rim+'b5':P.fine+'e0',k?.73:1.07)
 }
 const u=(t*.27+.5)%1
 if(active)for(let i=0;i<6;i++){
  const f=(u+.131*i)%1
  dot(c,121-182*f,19-20*sin(f*PI)-7*sin(f*7.3)+3*cos(i*2.13),1.28+i%3*.72,P.soul,P.spark+'c9',.61)
 }
 c.translate(-84,22)
 const d=store?15.6:9.7
 if(store)glow(c,0,0,29,P.soul+'cc')
 dot(c,0,0,d,radial(c,0,0,d,P.deep,P.low+'de',P.fine,P.rim),P.rim,.92)
 if(store)for(let j=0;j<13;j++){
  dot(c,cos(j*21.78)*sqrt(j/13)*11,sin(j*21.78)*sqrt(j/13)*11,j%2?3.1:1.8,P.soul,P.spark,.45)
 }
 dot(c,-d*.48,-d*.48,d*.16,P.rim)
 c.restore()
}
// The power stroke sweeps towards the posterior. In recovery the hair
// bends, staying closer to the pellicle. Contact mode reverses the wave.
function hairs(c,P,p,t,density,front){
 const reverse=p.mode==='back',glide=p.mode==='reserve'||p.mode==='drift'
 const rate=glide?3.45:reverse?-14.5:11.7,aspect=reverse?1:-1,drive=glide?.28:1
 const draw=(x,y,u,v,dx,dy,phase,reach)=>{
  const q=sin(phase),a=cos(phase),hinge=cos(phase-.98)
  const low=.59+.28*drive*q
  const sweep=aspect*(.39+.53*a)*drive
  const x1=x+u*reach*.49,y1=y+v*reach*.49
  const x2=x+u*reach*low+dx*reach*sweep*.64,y2=y+v*reach*low+dy*reach*sweep*.64
  const x3=x2+u*reach*.21*q+dx*reach*.38*(sweep+drive*hinge)
  const y3=y2+v*reach*.21*q+dy*reach*.38*(sweep+drive*hinge)
  c.moveTo(x,y);c.bezierCurveTo(x1,y1,x2,y2,x3,y3)
 }
 if(front){
  for(let j=0;j<7;j++){
   c.beginPath()
   for(let i=0;i<=40;i+=density){
    const u=(i-20.5+j%2*.55)/21,x=281*u,y=uniform(u,.048+.9*j/6)
    const line=i*.69+t*rate-.9*j
    const l=6+7*Math.abs(.97*sin(j*.51+.01)-.53)
    draw(x,y,u*.35,.27*cos(j*.53),1,u*.17,line,l)
   }
   stroke(c,P.rim+(j%3?'64':'50'),.59)
  }
  return
 }
 for(let k=0;k<3;k++){
  c.beginPath()
  for(let i=k;i<300;i+=3*density){
   const a=T*(i+.13*sin(i*2.73))/300
   const [x,y]=edge(a,.993),[x2,y2]=edge(a+.001,.993)
   const l=hypot(x2-x,y2-y)
   const tx=(x2-x)/l,ty=(y2-y)/l
   const phase=t*rate+14*a+sin(a*7)*1.37
   const w=19+2.19*cos(i*3.6)+4.6*cos(a*3.1)+12.5*max(0,-cos(a))**26
   draw(x,y,ty,-tx,tx*(tx<0?-1:1),ty*(tx<0?-1:1),phase,w,k)
  }
  stroke(c,[P.fine+'a5',P.rim+'d0',P.rim+'98'][k],(density===1?.82:1.47)+.24*cos(k*4))
 }
}
function create(){
 let index=-1,q=0,field,inside,dome
 function destroy(){
  for(const layer of [field,inside,dome])if(layer)layer.width=layer.height=1
  field=inside=dome=null;index=-1
 }
 function paint(c,p,t,i=0,detail=2){
  const P=lights[i]
  const quality=detail>3.05?3.9:detail>1.72?2.6:1.72
  if(index!==i||q<quality){
   destroy();q=quality
   field=cytoplasm(q,P);inside=nuclei(q*1.08,P);dome=membrane(q,P)
   index=i
  }
  c.save();c.lineCap='round';c.lineJoin='round'
  const fine=detail>.61,active=p.mode==='feed'||p.mode==='returning'
  c.save();c.scale(1,.512);glow(c,0,0,385,P.atmos+'96');c.restore()
  hairs(c,P,p,t,fine?1:2,false)
  c.drawImage(field,-301,-145,602,290)
  c.save()
  outline(c,.954);c.clip()
  for(let j=0;j<(fine?124:48);j++){
   const r=.4+.48*sin(j*1.76),a=j*3.84+.084*sin(j)+t*(.042+r*.021)
   const [x,y]=edge(a,r)
   const w=.89+4.7*(.5+.5*sin(j*3.49))**4
   dot(c,x,y,w,(j%6?P.deep:P.soul)+'9b',P.rim+'94',.78)
   if(w>2)dot(c,x-.32*w,y-.42*w,.21*w,P.rim+'cb')
  }
  // Vacuoles in the underlayer circulate on the same closed path.
  for(let j=0;j<8;j++){
   const a=t*.092+j*PI*.25,[x,y]=edge(a,.712)
   const r=7+4.3*(.52+.5*cos(3.7*j))
   dot(c,x,y,r,radial(c,x,y,r,P.deep+'65',P.low+'9b',P.rim+'86',P.deep+'ad'),P.rim+'95',.82)
   dot(c,x-r*.35,y-r*.48,.19*r,P.spark+'ac')
  }
  if(p.power>.002)glow(c,-86,43,65,P.spark+round(224*p.power).toString(16).padStart(2,'0'))
  c.drawImage(inside,-31-109+sin(.73*t)*1.42,-23-81+2*cos(.51*t),218,162)
  throat(c,P,t,p.store,active)
  const vol=clip(p.volume??.4),pump=clip(p.pump||0)
  vacuole(c,-176,-21,P,.87,.37+.22*sin(t*1.33),0,1,t)
  vacuole(c,174,-6,P,1,vol,pump,0,t)
  c.restore()
  c.save();c.globalAlpha=.77;c.drawImage(dome,-301,-145,602,290);c.restore()
  if(fine)hairs(c,P,p,t,1,true)
  if(pump>.05){
   c.globalAlpha=.64*pump
   for(let j=0;j<3;j++){
    const a=21+51*(1-pump)+j*10
    dot(c,174,-6,a,null,P.rim,.88)
   }
  }
  c.restore()
 }
 return {paint,destroy}
}
root.CellArt={create,lights,edge}
})(globalThis)
