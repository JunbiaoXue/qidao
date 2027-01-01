import * as T from 'three'
import {hash,random,limit,mix,tau} from './lagoon-shape.ts'
const {floor,sin,cos,sqrt,abs}=Math

function noise(x:number,y:number,n:number){
 const a=x*n,b=y*n,i=floor(a),j=floor(b),k=(i+1)%n,l=(j+1)%n
 let u=a-i,v=b-j
 u*=u*(3-2*u);v*=v*(3-2*v)
 return mix(mix(hash(i+j*3471),hash(k+j*3471),u),mix(hash(i+l*3471),hash(k+l*3471),u),v)
}
function tile(N:number,buf:Uint8Array){
 const tex=new T.DataTexture(buf,N,N,T.RGBAFormat)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.generateMipmaps=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter
 tex.needsUpdate=true
 return tex
}
export function plank(){
 // One periodic tissue atlas: billows, grit, corallite centre and septal distance.
 const W=256,n=21,buf=new Uint8Array(W*W*4)
 for(let j=0,w=0;j<W;j++)for(let i=0;i<W;i++){
  const x=i/W,y=j/W
  const cloud=noise(x,y,4)*.46+noise(x,y,8)*.257+noise(x,y,16)*.149+noise(x,y,32)*.091+noise(x,y,64)*.043
  const u=n*x+.31*(cloud-.5),v=n*y+.28*(noise(x,y,8)-.5)
  const a=floor(u),b=floor(v)
  let r=3,d=3
  for(let tx=a-1;tx<=a+1;tx++)for(let ty=b-1;ty<=b+1;ty++){
   const id=(tx+n)%n+(ty+n)%n*n
   const dx=u-(tx+.07+.86*hash(id*2+1)),dy=v-(ty+.07+.86*hash(id*2+2))
   const f=dx*dx+dy*dy
   if(f<r){d=r;r=f}else if(f<d)d=f
  }
  const s=sqrt(r)
  buf[w++]=255*limit(.51+1.51*(cloud-.5))
  buf[w++]=255*hash(i*119+j*8317)
  buf[w++]=255*limit(s*1.5);buf[w++]=255*limit(2.63*(sqrt(d)-s))
 }
 return tile(W,buf)
}
export function waves(){
 // Splat a toroidal lattice of refracted rays. Where the mapping folds over
 // itself a narrow cusp appears. Keep the local slope and independent wave
 // height as well, for the underside of the moving air / water interface.
 const W=256,M=3*W,buf=new Uint8Array(W*W*4),dots=new Float32Array(W*W)
 const rng=random(67921)
 const bank=Array.from({length:23},(_,i)=>{
  const d=rng()*tau,f=2.74+i*.398
  const a=Math.round(f*cos(d)),b=Math.round(f*sin(d)),k=sqrt(a*a+b*b)
  const cx=new Float32Array(M),sx=new Float32Array(M),cy=new Float32Array(M),sy=new Float32Array(M)
  const s=tau*rng()
  for(let j=0;j<M;j++){
   cx[j]=cos(tau*j*a/M+s);sx[j]=sin(tau*j*a/M+s)
   cy[j]=cos(tau*j*b/M);sy[j]=sin(tau*j*b/M)
  }
  return {cx,sx,cy,sy,scale:.45/(k+.8)**1.51,a,b}
 })
 for(let j=0;j<M;j++)for(let i=0;i<M;i++){
  let nx=0,ny=0,h=0
  for(let z=0;z<bank.length;z++){
   const p=bank[z],g=(p.cx[i]*p.cy[j]-p.sx[i]*p.sy[j])*p.scale
   nx+=p.a*g;ny+=p.b*g
   h+=(p.sx[i]*p.cy[j]+p.cx[i]*p.sy[j])*p.scale
  }
  const x=W*(i/M+nx*.056),y=W*(j/M+ny*.056)
  const a=floor(x),b=floor(y),u=x-a,v=y-b
  const x0=a&(W-1),x1=(a+1)&(W-1),y0=W*(b&(W-1)),y1=W*((b+1)&(W-1))
  dots[x0+y0]+=(1-u)*(1-v);dots[x0+y1]+=(1-u)*v;dots[x1+y0]+=u*(1-v);dots[x1+y1]+=u*v
  if(i%3===0&&j%3===0){
   const w=4*(i/3+W*(j/3))
   buf[w]=255*limit(.5+.59*nx);buf[w+1]=255*limit(.5+.59*ny)
   buf[w+2]=255*limit(.51+2.63*h)
  }
 }
 for(let i=0;i<dots.length;i++)buf[i*4+3]=255*limit(sqrt(dots[i]/9)*.40)
 return tile(W,buf)
}
