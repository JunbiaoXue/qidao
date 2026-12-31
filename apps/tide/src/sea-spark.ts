// The dots in the bay stand in for a swarm. Only the press gives one a
// magnified, engraved portrait. Positions in this miniature are illustrative.
// Form reference: Smithsonian NMNH, Dinoflagellates / Noctiluca scintillans.
export function seaSpark(c:CanvasRenderingContext2D,tone,seed:number){
 const {PI,sin,cos}=Math,tau=PI*2
 const key=tone.key,glow=tone.tide,amber=tone.rim,pale=tone.paper
 let v=(seed*77131+401)>>>0
 function r(){v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296}
 function dot(x:number,y:number,d:number,col:string){
  c.beginPath();c.arc(x,y,d,0,tau);c.fillStyle=col;c.fill()
 }
 function stroke(width:number,col:string){
  c.lineWidth=width;c.strokeStyle=col;c.stroke()
 }
 function circle(x:number,y:number,radius:number,rot:number,small=false){
  const scale=radius/145
  c.save()
  c.translate(x,y);c.rotate(rot);c.scale(scale,scale)
  const disc=()=>{
   c.beginPath();c.moveTo(95,25)
   c.bezierCurveTo(100,6,148,12,144,-31)
   c.bezierCurveTo(135,-117,27,-168,-57,-131)
   c.bezierCurveTo(-162,-88,-182,62,-78,128)
   c.bezierCurveTo(12,181,136,134,138,54)
   c.bezierCurveTo(140,29,99,48,95,25);c.closePath()
  }
  // A translucent film, denser at its edge. Shallow rings in the film
  // are cut out of a second printing block.
  disc()
  const dye=c.createRadialGradient(-35,-22,0,0,0,155)
  for(const [at,s] of [[0,glow+'12'],[.36,glow+'29'],[.81,glow+'6d'],[.93,key+'d5'],[.952,glow+'85'],[.996,key+'9c']] as const)dye.addColorStop(at,s)
  c.fillStyle=dye;c.fill()
  stroke(2.1,key+'df')
  c.save();c.clip()
  for(let i=0;i<8;i++){
   const a=1-i*.014
   c.save();c.translate(3*r(),-2*r());c.scale(a,a);disc()
   stroke(i===1?2.6:.82,(i%2?pale:key)+'ac');c.restore()
  }
  const hx=59,hy=14
  // Delicate branching threads sweep out from an off-centre knot.
  for(let j=0;j<(small?35:85);j++){
   const a=.23+(j+r())/(small?35:85)*(tau-.43),x=148*cos(a),y=148*sin(a)
   const ax=(hx+x)*.5+16*sin(3*a)+r()*8,ay=(hy+y)*.5-17*cos(a)+16*r()
   c.beginPath();c.moveTo(hx,hy)
   c.bezierCurveTo(hx+29*cos(a),hy+32*sin(a),ax,ay,x,y)
   stroke(.47+r()**4*2,key+(j%4?'7d':'dc'))
   if(!small){
    const ex=148*cos(a+.07+r()*.14),ey=148*sin(a+.07+r()*.14)
    c.beginPath();c.moveTo((ax+x)/2,(ay+y)/2)
    c.quadraticCurveTo((ax+ex)*.57,(ay+ey)*.57,ex,ey)
    stroke(.59,key+'73')
   }
  }
  for(let i=0;i<(small?130:1213);i++){
   const a=r()*tau,b=148*(1-r()**2),u=2.57*r()**3+.29
   dot(b*cos(a),b*sin(a),u,(i%7===0?amber:i%3?pale:key)+(i%7?'b3':'ea'))
  }
  for(let i=0;i<13;i++){
   const a=r()*tau,b=93*r(),u=2+r()**2*16
   dot(b*cos(a)-12,b*sin(a),u,glow+'71');stroke(.76,key+'a4')
   dot(b*cos(a)-13-u*.28,b*sin(a)-u*.4,u*.34,pale+'cb')
  }
  dot(hx,hy,26,key+'72');stroke(1.2,key+'bf')
  dot(hx,hy,21,pale+'b3')
  dot(hx+1,hy-1,15.3,amber+'f7');stroke(1.31,key+'c4')
  dot(hx+2,hy,7,key+'e5')
  dot(hx-2,hy-6,4.6,pale+'d8')
  c.beginPath();c.ellipse(-48,-72,70,33,-.73,PI+.29,1.92*PI)
  stroke(2.9,pale+'cb')
  c.restore()
  // A gently curling, striated tentacle. Sample one continuous curve so
  // the engraver's hatch marks turn with it.
  const limit=small?184:265
  const route=(t:number)=>[78+limit*t,
   23+50*t+sin(t*6.39)*(9+62*t)+t*t*4+13*sin(t*3.4),6.4*(1-t**.83)+.32]
  c.beginPath()
  for(let j=0;j<=150;j++){
   const [u,z,w]=route(j/150)
   c.lineTo(u,z-w)
  }
  for(let j=150;j>=0;j--){
   const [u,z,w]=route(j/150)
   c.lineTo(u,z+w)
  }
  c.closePath();c.fillStyle=glow+'d9';c.fill();stroke(.93,key)
  for(let j=0;j<125;j++){
   const [u,z,w]=route(j/125)
   c.beginPath();c.moveTo(u,z-w);c.lineTo(u-1.1,z+w)
   stroke(.73,j%2?key:pale)
  }
  c.beginPath();c.moveTo(97,23);c.bezierCurveTo(121,2,160,39,181,-15)
  c.bezierCurveTo(207,-73,241,-13,282,-63);stroke(1.2,key+'dd')
  c.restore()
 }
 c.save()
 c.scale(c.canvas.width/720,c.canvas.height/448)
 c.lineCap='round';c.lineJoin='round'
 for(let i=0;i<256;i++){
  const a=i*tau/256,d=r()*39,m=r()*tau,g=1.7+r()**4*5.2
  const x=342+290*cos(a)+d*cos(m),y=224+179*sin(a*2-.44)*(.6+.3*r())+d*sin(m)
  dot(x,y,g*2.3,glow+'10')
  dot(x,y,g*.57,(i%4?glow:amber)+(i%3?'b8':'82'))
 }
 circle(513,93,50,-.57,true)
 circle(107,329,32,.42,true)
 circle(572,341,21,.75,true)
 circle(263,210,181,-.13)
 c.restore()
}
