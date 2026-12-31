/* Original macro illustration, local coordinates facing right. The fly has
   one pair of membranous wings. Surface detail is drawn once per optical
   resolution, right down to the individual facets and the costal bristles. */
(function(root){
'use strict'
const {PI,sin,cos,floor,round,ceil,abs,sqrt,hypot,min,max,pow,exp,atan2}=Math,T=2*PI
const clamp=(v,a=0,b=1)=>max(a,min(b,v))
function random(seed){
 return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
}
function stops(g,a){
 for(const [i,shade] of a.entries())g.addColorStop(i/(a.length-1),shade)
 return g
}
const linear=(c,x,y,w,h,...a)=>stops(c.createLinearGradient(x,y,w,h),a)
const radial=(c,x,y,r,...a)=>stops(c.createRadialGradient(x-r*.12,y-r*.16,0,x,y,r),a)
function stroke(c,s,w){c.lineWidth=w;c.strokeStyle=s;c.stroke()}
function ink(c,f,s,w=1){
 if(f){c.fillStyle=f;c.fill()}
 if(s)stroke(c,s,w)
}
function oval(c,x,y,w,h,f,s,b=1,a=0){
 c.beginPath();c.ellipse(x,y,w,h,a,0,T);ink(c,f,s,b)
}
function dot(c,x,y,r,f,s,w=1){
 c.beginPath();c.arc(x,y,r,0,T);ink(c,f,s,w)
}
function line(c,s,w,x,y,...v){
 c.beginPath();c.moveTo(x,y)
 for(let i=0;i<v.length;i+=2)c.lineTo(v[i],v[i+1])
 stroke(c,s,w)
}
function arc(c,ink,w,x,y,...v){
 c.beginPath();c.moveTo(x,y)
 if(v.length===4)c.quadraticCurveTo(...v)
 else c.bezierCurveTo(...v)
 stroke(c,ink,w)
}
function leaf(c,f,s,w,x,y,...v){
 c.beginPath();c.moveTo(x,y)
 for(let i=0;i<v.length;i+=6)c.bezierCurveTo(...v.slice(i,i+6))
 c.closePath();ink(c,f,s,w)
}
function fleck(c,x,y,u,v,r,color,light){
 const d=hypot(u,v)||1,a=-r*v/d,b=r*u/d
 const midX=x+u*.37+a*1.14,midY=y+v*.37+b*1.14
 c.beginPath();c.moveTo(x-a,y-b);c.quadraticCurveTo(midX-a,midY-b,x+u,y+v)
 c.quadraticCurveTo(midX+a,midY+b,x+a,y+b);c.closePath();ink(c,color)
 if(light)arc(c,light,r*.29,x+a,y+b,midX+a,midY+b,x+u,y+v)
}
function bristle(c,x,y,u,v,w=1.25){
 oval(c,x,y,2*w,1.6*w,'#442014a0','#ffe1958a',w*.42)
 fleck(c,x,y,u,v,w,'#1a100eea','#ffe398ae')
}
function texture(c,rnd,rx,ry,n,short=false){
 for(let i=0;i<n;i++){
  const x=(rnd()-.5)*rx*2,y=(rnd()-.5)*ry*2,s=rnd(),r=.115+rnd()**2*.92
  oval(c,x,y,r*1.24,r,s<.54?'#3d120e58':'#ffebaf68',null,0,-.47)
  if(!short&&i%9===0){
   const h=rnd()**2
   fleck(c,x,y,-2.7-6.5*h,(1.2+3.51*h)*y/ry,.27+.25*h,'#512511a0','#ffeebf79')
  }
 }
}
function belly(c){
 const r=random(21)
 // The dark posterior bands follow the curved edges of successive plates.
 const col=linear(c,0,-79,0,78,'#391810','#9b4a18','#f8ad37','#ffd873','#f4a12f','#bd631b','#823313','#311619')
 const shell=()=>leaf(c,col,'#3b170d',2.35,105,0,102,-57,60,-76,-5,-74,-69,-72,-109,-31,-115,-4,-114,22,-75,73,-5,74,61,75,102,56,105,0)
 c.save();shell();c.clip()
 oval(c,-24,5,102,91,radial(c,-20,-4,102,'#ffdf9721','#ff9a0e15','#33131d62'))
 for(const [i,x] of [-91,-65,-30,7,45,80].entries()){
  const b=x*.048-4,k=1+13*(i/5),width=[19,14,13,12.5,11.8,13][i]
  const bend=27+i*2
  const edge=linear(c,0,-79,0,80,'#38190d','#332322','#36211c','#180f11','#34211a','#2d181a','#190f10')
  for(const s of [-1,1]){
   c.save();c.scale(1,s)
   c.beginPath();c.moveTo(x-width-b,0);c.lineTo(x+.4,0)
   c.bezierCurveTo(x+5,14,x+5,18,x+8,29)
   c.bezierCurveTo(x+b+11,50,x+17,64,x+bend+15,84)
   c.lineTo(x+bend-width-3,84);c.bezierCurveTo(x-3,65,x-width,36,x-width-b,0)
   c.closePath();ink(c,edge)
   arc(c,'#ffe69eab',1.34,x-width-b,0,x-width+1,41,x+1,67,x+bend-width-3,84)
   arc(c,'#38181945',2.1,x-width-3-b,0,x-width-3,36,x-3,65,x+bend-width-4,84)
   arc(c,'#df7327c4',.75,x+.75,1,x+10,39,x+12,66,x+bend+14,85)
   if(i===0)oval(c,-122,0,31,39,'#241615')
   c.restore()
  }
  for(let n=-9;n<=9;n++){
   const yy=7.4*n+(r()-.5)*3.1,xx=x+4+31*(yy/76)**2
   bristle(c,xx,yy,-7-r()*10,yy*.073,.48+r()*.26)
  }
 }
 texture(c,r,115,77,3600)
 for(const y of [-61,-47,-33,-17,8,19,49,64])arc(c,'#ffe59623',.72,-107,y*.5,-71,y,60,y,97,y*.6)
 oval(c,1,-31,98,24,radial(c,8,-29,84,'#fffbd169','#fff9ba31','#fee6cd00'),null,0,-.03)
 oval(c,-16,-25,69,7,'#ffeec825',null,0,-.054)
 oval(c,-39,-54,43,5,'#ffeda827',null,0,-.29)
 arc(c,'#fff0a37a',1.85,-115,-1,-99,-64,27,-99,84,-55)
 c.restore()
 for(const s of [-1,1]){
  for(let i=0;i<37;i++){
   const a=.92+2.11*(i/37),x=-5+109*cos(a),y=s*(73-7*abs(cos(a)))*sin(a)
   fleck(c,x,y,-6-13*r()**2,s*r()*9,.34+r()*.58,'#271309d0','#ffce63ab')
  }
 }
 oval(c,-113,0,6,9,linear(c,-113,-9,-113,9,'#ab672f','#211614','#130d0d'),'#241311',1)
}
function thorax(c){
 const r=random(777)
 // The scutellum projects backwards between the wing bases.
 leaf(c,linear(c,-108,-38,-73,41,'#34160b','#bb6427','#ffbd58','#9a5620','#362021'),'#381611',2.15,
  -43,-45,-134,-54,-136,48,-43,45,-31,15,-31,-15,-43,-45)
 for(const s of [-1,1]){
  for(const [x,y,d] of [[-87,27,27],[-105,12,34],[-97,20,22]])bristle(c,x,s*y,-d,s*(26-y*.42),1.74)
 }
 const shield=()=>leaf(c,linear(c,-23,-81,4,79,'#3e2416','#955020','#ef9b3e','#c87728','#e79c3c','#9b491b','#48200d'),
 '#381b10',2.3,94,0,95,-64,29,-86,-28,-75,-74,-66,-91,-35,-91,0,-91,39,-74,67,-27,75,38,85,96,63,94,0)
 for(const s of [-1,1]){
  oval(c,2,70*s,28,15,radial(c,2,s*65,24,'#f7b544','#914213','#362016'),'#482217',2.7)
  oval(c,49,60*s,24,17,radial(c,53,s*57,25,'#ffcc65','#88511f','#422315'),'#38150c',1.2,.43*s)
 }
 c.save();shield();c.clip()
 oval(c,-5,11,130,106,radial(c,2,1,106,'#fcb64e55','#803a1c45','#281918c4'))
 for(const s of [-1,1]){
  c.save();c.scale(1,s)
  leaf(c,'#451f1491',null,0,-88,16,-28,9,54,10,83,21,27,13,-11,29,-88,16)
  leaf(c,'#481b13a8','#ffe68544',1,-83,34,-40,28,29,28,69,36,44,41,-66,41,-83,34)
  leaf(c,'#24171088',null,0,-72,54,-39,44,25,49,42,54,19,58,-53,60,-72,54)
  arc(c,'#f3b54aa1',1.22,-80,46,-37,41,22,43,52,48)
  arc(c,'#36181899',1.6,26,28,22,57,6,64,5,78)
  arc(c,'#ffec949a',.76,27,28,24,58,9,64,7,76)
  c.restore()
 }
 arc(c,'#3c2218b0',1.26,-87,0,-69,-1,66,.8,95,0)
 texture(c,r,97,79,4370)
 for(let i=0;i<9;i++)for(let j=0;j<17;j++){
  const x=70-9*j+3*r(),y=(i-4)*11+2*r()
  bristle(c,x,y,-5-r()*6,y*.085,.36+r()*.38)
 }
 oval(c,1,-29,88,31,radial(c,21,-33,75,'#fff7cb7b','#fff7c63c','#ffe27f00'),null,0,.05)
 oval(c,38,-30,29,8,'#ffefb832',null,0,.20)
 arc(c,'#fff8c5b3',1.7,-80,-32,-54,-99,57,-89,86,-30)
 c.restore()
 for(const s of [-1,1]){
  for(const [x,y,k] of [[-52,28,36],[-23,28,29],[-57,51,19],[15,57,21],[55,51,14],[45,64,17],[-19,65,16],[-58,44,26],[-37,57,22],[-74,22,17]])
   bristle(c,x,y*s,-k,(7+y*.21)*s,1.48+r()*.43)
  for(let i=0;i<17;i++){
   const a=2.87*i/17+.1
   fleck(c,87*cos(a),71*sin(a)*s,-7-r()*6,s*11*r(),.4+r()*.54,'#211310d7','#ffdc8c80')
  }
 }
}
function eye(c,s){
 const r=random(42)
 c.save();c.scale(1,.75)
 oval(c,0,0,51,50,'#742012','#2d120c',2.3)
 oval(c,0,0,49,48,radial(c,12,-8,56,'#ff9a54','#ee401e','#c21d0e','#730d0e','#380a09'),'#ff8a39',1.15)
 c.save();c.clip()
 // A compressed hexagonal lattice fades into the dark rim of the eye.
 const R=2.16,dy=R*1.5
 for(let j=-21;j<=21;j++)for(let i=-19;i<=19;i++){
  const u=R*sqrt(3)*(i+(abs(j)%2)*.5),v=dy*j
  const d=hypot(u,v)
  if(d>59)continue
  const q=d/59,k=1-.15*q*q,x=u*k,y=v*k
  const high=exp(-((x-16)**2+(y+18)**2)/198)
  const low=exp(-((x-3)**2+(y-8)**2)/214)
  c.beginPath()
  for(let n=0;n<6;n++){
   const a=T*n/6+.523599,xx=u+R*cos(a),yy=v+R*sin(a)
   const t=1-.15*(xx*xx+yy*yy)/(59*59)
   c.lineTo(t*xx,t*yy)
  }
  c.closePath()
  const h=r()
  ink(c,low>.34?'rgba(79,4,7,'+low*.7+')':h>.38?'#ff791526':'#6b060932','#4a07087d',.42)
  oval(c,x-.3,y-.46,1.08*k,.97*k,'rgba(255,153,92,'+(.18*h+.24*(1-q))+')')
  oval(c,x+.54,y-.95,.56*k,.33*k,'rgba(255,241,193,'+(.12+h*.38+high*.32)+')',null,0,.26)
  if(j%3===0&&i%3===0)fleck(c,x,y,-1+q*3.5,y*.055,.19,'#260a05b2','#ffe381c3')
 }
 oval(c,16,-18,28,25,radial(c,16,-18,27,'#ffe3baba','#ff825b45','#ffb53b00'))
 oval(c,15,-18,9.4,3.7,'#fff9dee3',null,0,.42)
 oval(c,11,-13,6.9,2,'#fffbe7ad',null,0,.4)
 dot(c,24,-17,1.7,'#ffebe2')
 arc(c,'#ff9e71db',1.12,42,18,31,48,-14,53,-36,27)
 arc(c,'#ffa2518f',1.78,-47,-4,-37,-45,15,-61,38,-26)
 c.restore()
 for(let i=0;i<45;i++){
  const a=i*2.79/45*s
  fleck(c,49*cos(a),49*sin(a),cos(a)*r()*4.3,sin(a)*r()*6,.36,'#350f0cc8','#ffdd9d')
 }
 c.restore()
}
function head(c){
 const r=random(47)
 c.save()
 leaf(c,linear(c,0,-68,0,68,'#773117','#ffbd4b','#ed8323','#ffc76c','#bc5a15','#612610'),'#441c12',2.15,
  -57,0,-56,-62,-24,-81,18,-66,69,-46,70,45,18,67,-26,85,-57,60,-57,0)
 c.clip();texture(c,r,56,70,1100,true)
 oval(c,-19,0,27,22,radial(c,-16,-9,33,'#d48839','#764214','#321714'))
 arc(c,'#ffebad9b',2,-54,0,-25,-14,24,-3,59,0)
 c.restore()
 for(const s of [-1,1]){
  for(let i=0;i<15;i++){
   const a=2.4*(i+.25)/15
   bristle(c,-18+cos(a)*34,s*(33+32*sin(a)),-6-r()*15,s*(6+15*r()),.78+r()*.53)
  }
  c.save();c.translate(2,s*44);c.rotate(-.148*s);eye(c,s);c.restore()
 }
 for(const [x,y] of [[-28,9],[-28,-9],[-11,0]]){
  dot(c,x,y,6.9,radial(c,x+1,y,7.5,'#ffd973','#563012','#271610'),'#ffc66e',.79)
  dot(c,x,y,4.65,radial(c,x,y,5.5,'#b3bd96','#37271b','#110c0c'))
  dot(c,x+1.82,y-2.1,1.58,'#fff8eb')
 }
 for(const s of [-1,1]){
  bristle(c,-19,s*3.9,24,s*5,1)
  bristle(c,-36,s*16,-18,-s*12,1.38)
  bristle(c,11,s*14,-4,s*17,1.21)
  for(let i=0;i<9;i++)bristle(c,19+i*4.1,s*(8+i*.96),4*r()+1,s*6*r(),.38+.61*r())
 }
}

// Distinct leading and trailing margins. Translucent pigment on the wing
// membrane follows the ridges. The thin cross-veins end on a longitudinal one.
function wing(c){
 const g=linear(c,85,-42,87,63,'#d1efeee3','#b7f0ff76','#eeeeda80','#ffd59d4f','#eefffc83','#b2eafa7c','#afb9e98c')
 const outline=()=>leaf(c,g,'#452615db',2.38,0,0,
  14,-7,34,-29,76,-37,156,-53,253,-49,318,-23,
  342,-14,352,2,340,19,329,39,298,51,253,55,
  214,60,180,57,143,51,92,46,63,33,39,26,
  19,18,12,14,0,0)
 const r=random(9)
 c.save();outline();c.clip()
 const sheen=linear(c,45,-18,308,68,'#f6f4c174','#e1bfff39','#74dbff20','#bdffe842','#ffbbbd28','#ddcbff80','#9ce2ff6e','#e8ffc55c')
 c.fillStyle=sheen;c.fillRect(-2,-63,356,136)
 for(let i=0;i<7;i++){
  c.save();c.translate(r()*152+83,6-29*r());c.rotate(r()*.3-.12);c.scale(1,.041+.089*r())
  dot(c,0,0,165,radial(c,0,-24,162,['#fff6c952','#8deaf051','#fff9c97b','#e5fff17a'][i%4],'#dcefe11a','#f8ffce00'));c.restore()
 }
 for(let k=0;k<134;k++){
  const y=r()*111-47
  arc(c,k%3?'#ffecd541':'#67533925',.17+r()*.24,10,y*.16,142,y*.86,220,y,349,y*1.2)
 }
 for(let i=0;i<2190;i++){
  const x=r()*341,y=r()*108-46
  fleck(c,x,y,1.58+1.4*r(),y*.013,.19+r()*.092,'#513b2358','#fffed459')
 }
 const vein=(w,...v)=>{
  const z=a=>v.map((n,i)=>i%2?n+a:n)
  arc(c,'#fffcceaa',w+.75,...z(-w*.65))
  arc(c,'#301d13de',w,...v)
  arc(c,'#aa7c4aad',w*.54,...z(.2))
 }
 // Costa, subcosta, radial sector and medial, cubital and anal veins.
 vein(2.66,2,2,25,0,39,-28,93,-39)
 vein(1.59,20,0,58,-14,83,-18,118,-44)
 vein(1.94,2,3,52,-12,105,-25,176,-46)
 vein(1.63,71,-13,169,-31,250,-25,309,-27)
 vein(1.64,73,-13,168,-12,267,-4,344,6)
 vein(1.51,2,2,101,2,242,20,329,31)
 vein(1.48,13,6,51,11,106,31,255,55)
 vein(1.58,14,9,44,19,82,28,127,53)
 vein(1.05,33,9,56,12,70,15,98,23)
 vein(1.37,119,-12,123,-7,126,6)
 vein(1.32,207,16,202,30,195,45)
 vein(.94,89,6,86,15,84,20)
 arc(c,'#fff9ef8f',2.08,17,-3,118,-73,275,-41,315,-20)
 arc(c,'#fffcdfb4',1.27,248,51,309,50,332,27)
 c.restore()
 for(let i=0;i<106;i++){
  const u=i/106,v=1-u
  const x=76*v**3+3*156*v*v*u+3*253*v*u*u+318*u**3
  const y=-37*v**3-3*53*v*v*u-3*49*v*u*u-23*u**3
  fleck(c,x,y,r()*2.54+1.23,-1.79-2.4*r()**2,.4,'#251817b9','#fffbbc82')
 }
 for(let i=0;i<31;i++){
  const u=i/31
  bristle(c,24+51*u,-13-33*u+9*u*u,4+r()*6,-4*r(),.52)
 }
 oval(c,12,3,19,7,linear(c,8,-5,5,10,'#fbe6a6','#b18b50','#6b451f7d'),'#59391fe1',1,.17)
}
function tile(x,y,w,h,q,paint){
 const cv=document.createElement('canvas')
 cv.width=max(1,ceil(w*q));cv.height=max(1,ceil(h*q))
 const c=cv.getContext('2d')
 c.scale(cv.width/w,cv.height/h);c.translate(-x,-y)
 c.lineJoin=c.lineCap='round'
 paint(c)
 return {draw:c=>c.drawImage(cv,x,y,w,h),destroy(){cv.width=cv.height=1}}
}
function build(q){
 const parts={
  head:tile(-83,-92,158,184,q,head),
  body:tile(-147,-102,248,204,q,thorax),
  tail:tile(-142,-96,255,192,q,belly),
  wing:tile(-13,-57,369,123,q,wing)
 }
 return {...parts,q,destroy(){for(const layer of Object.values(parts))layer.destroy()}}
}
root.FlyShell={build,stops,linear,radial,oval,dot,line,arc,leaf,fleck,bristle,random,clamp,stroke,tile}
})(globalThis)
