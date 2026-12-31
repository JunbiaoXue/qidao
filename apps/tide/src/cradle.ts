import * as T from 'three'

// Paint once in reef units. The nursery shader supplies the moving
// caustics, shallow relief, reflective membrane and suspended particles.
const {PI,sin,cos,abs,max,min,sqrt}=Math
const tau=PI*2
export function paintShelf(c:CanvasRenderingContext2D,pixels=9){
 let state=742372
 const r=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}
 const pick=(a:string[])=>a[Math.floor(r()*a.length)]
 const fill=(color:string|CanvasGradient)=>{c.fillStyle=color;c.fill()}
 const line=(color:string|CanvasGradient,w:number)=>{c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 const dot=(x:number,y:number,a:number,b:number,col:string|CanvasGradient,tilt=0)=>{
  c.beginPath();c.ellipse(x,y,a,b,tilt,0,tau);fill(col)
 }
 const grad=(g:CanvasGradient,cols:string[])=>{
  cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));return g
 }
 const ly=(a:number,b:number,cols:string[])=>grad(c.createLinearGradient(0,a,0,b),cols)
 const shadow=(x:number,y:number,w:number,h:number,color='#001420c4')=>{
  c.save();c.translate(x,y);c.scale(w,h)
  dot(0,0,1,1,grad(c.createRadialGradient(0,0,0,0,0,1),[color,'#01102000']))
  c.restore()
 }
 const link=(x:number,y:number,x1:number,y1:number,x2:number,y2:number,x3:number,y3:number)=>{
  c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x1,y1,x2,y2,x3,y3)
 }
 c.save();c.scale(pixels,pixels);c.translate(70,46)
 c.lineJoin='round';c.lineCap='round'
 function seaFern(x:number,y:number,s:number,tilt:number,pink=false){
  c.save();c.translate(x,y);c.scale(s,s);c.rotate(tilt)
  function branch(h:number,angle:number,layer:number){
   c.save();c.rotate(angle)
   const w=.083+.023*h*layer
   const lean=(.5-r())*h*.31
   link(0,0,.05,-h*.44,lean*.6,-h*.58,lean,-h)
   line(pink?'#743d53':'#194e57',w)
   line(pink?'#f0927d':'#68bea7',w*.49)
   c.translate(lean,-h)
   if(layer){
    branch(h*(.59+.39*r()),.17+.56*r(),layer-1)
    branch(h*(.56+.38*r()),-.61+.42*r(),layer-1)
    if(r()<.32)branch(h*.72,.13*r(),layer-1)
   }else{
    dot(0,0,.31,.48,pink?'#f7a078':'#70d6c4')
    dot(-.1,-.18,.16,.18,'#ffeab1c4')
   }
   c.restore()
  }
  branch(8.3,0,4);c.restore()
 }
 function blade(x:number,y:number,h:number,s:number,tilt:number,dark:boolean){
  c.save();c.translate(x,y);c.rotate(tilt)
  const a=(r()-.5)*5
  link(0,0,a-s,-.5*h,-s-a,-.73*h,a,-h)
  c.bezierCurveTo(s-a,-h+.7,s+a,-h*.48,0,0)
  fill(ly(-h,0,dark?['#57a792','#24655d','#062e3e']:['#caaa69','#3e9475','#083846']))
  link(0,0,a,-.44*h,-a,-h*.75,a,-h)
  line('#fff6ae55',.155)
  c.restore()
 }
 for(const [x,y,s,a] of [[-44,35,1.2,-.29],[40,26,1.4,.34],[36,15,1,.16],[-29,10,.92,-.33]]){
  for(let j=0;j<10;j++)blade(x+(r()-.5)*10,y+5*r(),s*(9+22*r()),1+2*r(),a+r()-.5,r()<.7)
 }
 seaFern(-35,12,1.56,-.26,true)
 seaFern(36,17,1.63,.40)
 seaFern(27,10,1.27,-.10,true)
 seaFern(-32,21,1.08,.34)
 // A basalt ledge. Strata run down the entire cut face and rise at the
 // edges. Fractures and encrusting coralline algae break the silhouette.
 function reef(x:number,y:number,w:number,h:number,angle:number,deep=false){
  c.save();c.translate(x,y);c.rotate(angle)
  const phase=tau*r()
  const rim=(k:number)=>.13*sin(k*9+phase)+.076*sin(28*k+phase*1.7)+.07*cos(k*53+phase)+.054*sin(k*102+phase*3)
  const path=(offset:number,z=1)=>{
   c.beginPath()
   for(let i=-110;i<=110;i++){
    const t=i/110,xx=t*w*(.955+.031*cos(t*18)+.012*sin(t*163))
    const v=yTop(t)*z+offset*(1+.088*cos(13*t+offset*.04)+.05*cos(23*t+phase))+.19*rim(2.8*t)
    if(i===-110)c.moveTo(xx,v)
    else c.lineTo(xx,v)
   }
   c.lineTo(.85*w,h);c.lineTo(-.79*w,h);c.closePath()
  }
  const yTop=(t:number)=>4.1*rim(t)+min(1,h/27)*13*abs(t)**4.4
  path(0)
  fill(ly(-1,h,deep?['#487883','#23465b','#152b47','#0a233e']:['#e0c695','#aa8076','#365266','#0e3246','#0f354c']))
  c.clip()
  for(let j=12;j>0;j--){
   path(1.11*j+(r()-.5))
   fill(pick(['#0e345e29','#08304042','#63415c24','#bddfc615']))
  }
  for(let j=0;j<26;j++){
   const left=w*(r()*2-1),level=2+r()*h*.55
   link(left,level,left+2,level+4,left-11+r()*10,level+7,left-3+r()*5,level+19)
   line('#10283c23',.35+1.4*r())
  }
  for(let j=0;j<w*14;j++){
   const k=2*r()-1,s=.07+1.01*r()**2,xx=k*w,yy=yTop(k)+r()**1.8*min(30,h)
   dot(xx-.02,yy+.13,s,s*(.26+.64*r()),pick(['#391f3c38','#1120314a','#f0be9e33','#88b39f38']))
   if(r()<.56)dot(xx-.12,yy-s*.33,s*.56,.04+s*.14,'#e9f3ce30')
  }
  c.restore()
 }
 reef(-4,41,48,70,.06,true)
 reef(-33,14,24,85,-.29,true);reef(35,19,24,89,.28,true)
 reef(-29,11,20,58,-.21);reef(25,7,22,59,.11)
 reef(-1,5.35,26,64,.061)
 reef(17,26,22,57,-.16,true)
 reef(-28,22,22,49,.31,true)
 const crust=['#783d61','#a34e68','#b56479','#d2747b','#ed9e88','#f8c69e']
 function algae(x:number,y:number,w:number,d:number,tint=0){
  c.save();c.translate(x,y);c.scale(w,d)
  const m=tint?['#10515a','#2b756c','#3a8774','#62ab89','#a7d2a0','#e1e3a5']:crust
  const phase=tau*r()
  for(let layer=0;layer<6;layer++){
   const s=1-.126*layer
   c.beginPath()
   for(let j=0;j<82;j++){
    const a=tau*j/81,k=s*(1+.141*sin(5*a+phase)+.097*cos(a*16+phase)+.052*sin(32*a+phase)+r()*.061)
    const xx=cos(a)*k,yy=sin(a)*k
    if(!j)c.moveTo(xx,yy)
    else c.lineTo(xx,yy)
   }
   c.closePath()
   fill(m[layer%2===0?layer/2:layer<4?4:3])
   c.translate(-.025,-.076)
  }
  for(let j=0;j<27;j++){
   const a=tau*r(),s=.86*sqrt(r())
   dot(cos(a)*s,sin(a)*s,.015+.019*r(),.034,'#fffacc62')
  }
  c.restore()
 }
 for(const [x,y,w,d,t] of [[-24,12,7,3,0],[-18,11,6,2.3,0],[-21,15,8,3,0],[23,15,9,3.6,1],[28,12,6,2.5,1],[29,16,6,2,1],[2,17,4,1.8,0],[5,17,3.4,1.5,0],[-1,20,5,2.6,0],[-30,31,8,5,1],[21,30,9,4.6,0]])algae(x,y,w,d,t)
 // Coarse sand and shell fragments occupy a shallow depression.
 for(let i=0;i<493;i++){
  const x=(r()*2-1)*20.1,y=5.64+.07*x+.0094*x*x+r()**1.36*4.7
  const s=.028+r()**2*.49
  dot(x,y+.129,s*1.09,s*.72,'#38263a57')
  dot(x,y,s,s*.6,pick(['#7d6358','#baa182','#987578','#f0cca1','#e3b27e','#dac9ae','#8d9177']),r()-.5)
  if(s>.21)dot(x-.08,y-.12,.5*s,.063,'#fffbd1ba')
 }
 shadow(-6.4,5.9,9.1,1.62);shadow(6.8,6.99,9.1,1.42)
 for(let i=0;i<32;i++){
  const x=(r()-.5)*38,y=7.6+r()*6
  const s=.041+.048*r()
  dot(x,y,s,s*.72,'#fff4c6ae')
 }
 function fan(x:number,y:number,s:number,tilt:number,dark:boolean){
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(s,s)
  shadow(.4,1,3.6,1.2)
  link(-1.07,.32,-.62,-1.71,-1.38,-2.71,-.79,-4.99)
  c.lineTo(.83,-4.99);c.quadraticCurveTo(.42,-3.58,1.19,.18)
  fill(grad(c.createLinearGradient(-1,0,1,0),['#774853','#eeaf78','#e8d3ae','#654353']))
  for(let j=0;j<9;j++){
   const y=-.5*j-.67
   link(-.84,y-.08,-.44,y+.24,.17,y+.26,.86,y-.09)
   line('#62363b96',.12)
  }
  dot(0,-4.91,1.09,.36,'#f2d99a')
  dot(0,-4.98,.83,.23,'#481e2a')
  c.translate(0,-5.1)
  const fanColor=dark?'#a9efcc':'#ffbc80'
  for(let i=-16;i<=16;i++){
   const a=i/16*1.39
   c.save();c.rotate(a)
   const h=3.78+1.02*r()+cos(a)*1.08
   link(0,0,.56,-.27*h,.27,-.77*h,.65,-h)
   line(dark?'#28554e':'#8e4248',.25)
   line(fanColor,.116)
   for(let j=0;j<11;j++){
    const t=(j+.72)/12,k=.65*t+.17*sin(t*5.4)
    c.beginPath();c.moveTo(k-.168,-h*t-.18);c.lineTo(k,-h*t);c.lineTo(k+.20,-h*t-.17)
    line(j%3===0?'#fff1b992':fanColor,.1)
   }
   dot(.65,-h,.122,.205,'#ffefb6')
   c.restore()
  }
  c.restore()
 }
 function sponge(x:number,y:number,s:number,tilt:number){
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(s,s)
  shadow(0,1,3.1,2.2)
  link(-1.67,-1,-2.08,-3,-1.36,-4.1,-1.64,-7.1)
  c.lineTo(1.64,-7.1);c.bezierCurveTo(1.76,-5.6,2.04,-1.81,1.9,-1.23)
  c.bezierCurveTo(1.51,.19,-.8,.54,-1.67,-1)
  fill(grad(c.createLinearGradient(-1.87,0,1.87,.12),['#23545e','#93c4b2','#427d79','#205560','#092943']))
  for(let i=0;i<83;i++){
   const xx=-1.39+3*r(),yy=-6.56+5.63*r(),r0=.033+.137*r()**2
   dot(xx,yy+r0*.34,r0,r0*.74,'#caf7c077')
   dot(xx,yy,r0,r0*.9,'#0d3e4d87')
  }
  c.translate(0,-7.22);c.rotate((r()-.5)*.38)
  const top=grad(c.createLinearGradient(-1.51,-.5,1.63,.5),['#b5dfc7','#d6dfae','#91bbab','#357675'])
  dot(0,0,1.67,.70,top)
  dot(0,-.04,1.37,.503,ly(-.54,.42,['#397970','#0b3845','#052337']))
  dot(0,.07,1.01,.31,'#07253792')
  for(let k=0;k<18;k++){
   const a=tau*r()
   dot(1.52*cos(a),.61*sin(a),.027+.038*r(),.073,pick(['#173c46ac','#ffefcab3','#1d6a625e']))
  }
  c.restore()
 }
 for(let side of [-1,1]){
  for(let j=0;j<9;j++){
   const u=r()*16
   sponge(side*(28+u),15+j*.7,.94+r()**1.2*1.86,(.87*r()-.24)*side)
  }
  for(let j=0;j<(side<0?4:3);j++)sponge(side*(14.8+j*1.8),13.8+r()*2,.35+r()*.77,(r()*.63-.19)*side)
 }
 fan(21.3,8.5,.91,.31,false);fan(-21.67,10,.73,-.2,true)
 fan(-13.16,12.61,.56,-.33,false)
 fan(8.1,18.97,.69,.58,true);fan(12.8,20,.41,.4,false)
 for(let i=0;i<73;i++){
  const x=(i%2?1:-1)*(22+28*r())
  blade(x,32+37*r(),9+14*r(),1.21+2*r(),.87*r()-.44,r()<.72)
 }
 for(let i=0;i<23;i++)sponge(-18+r()*36,41+i,1.14+r()*1.45,(r()-.5)*1.32)
 for(const [x,y,s] of [[-13,19,1.21],[16,22,.71],[-9,13,.57],[26,26,1.19]]){
  c.save();c.translate(x,y);c.scale(s,s)
  shadow(.3,.66,3,2.05)
  c.beginPath();c.moveTo(-.3,.1)
  for(let i=0;i<142;i++){
   const a=i*.129,d=1.71*Math.exp(-a*.137)
   c.lineTo(d*cos(a),d*sin(a)*.823)
  }
  line('#512948',.72);line('#d4a281',.43);line('#f5dfb7',.23)
  c.restore()
 }
 for(let i=0;i<2340;i++){
  const x=(r()-.5)*95,y=9+26*r()+abs(x)*.31
  const s=.017+.13*r()**2
  dot(x,y,s,.9*s,r()<.54?'#fff8e249':'#0a26355b')
 }
 c.restore()
}

let shelf:T.Texture|undefined
export function reefTexture(){
 if(!shelf&&typeof document!=='undefined'){
  const canvas=document.createElement('canvas')
  const size=9
  canvas.width=140*size;canvas.height=148*size
  paintShelf(canvas.getContext('2d')!,size)
  shelf=new T.CanvasTexture(canvas)
  shelf.anisotropy=2
 }
 return shelf??null
}
