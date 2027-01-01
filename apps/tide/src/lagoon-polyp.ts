import {Patch,type Triple,random,limit,mix,ease,tint,tau,vase,lobe,shelf,porites,antler,fan,lash,kelp,shell} from './lagoon-shape.ts'
const {PI,min,max,sqrt,cos,sin,abs,pow,hypot,floor}=Math
type Rand=()=>number

export function massif(p:Patch,r:Rand,x:number,y:number,z:number,radius:number,c:number,detail=1,kind=lobe){
 const n=detail>1?20:detail?12:7,m=2*n
 const seed=r()*8,h=radius*(.701+.29*r())
 p.grid(kind,c,n,m,(u,v)=>{
  const a=PI*(u-.5),b=tau*v,t=sin(a)
  let px=cos(b)*cos(a),pz=sin(b)*cos(a)
  const q=1+.061*cos(px*5+seed)*sin(pz*7-seed)+.028*sin(14*t+5*px)+.089*cos(pz*3+seed)*sin(t*8)
  const rim=t+.117*sin(11*px+seed)*cos(4*pz)
  const col=tint(c,0xffdf9b,.42*ease(.43,.95,rim))
  return [x+radius*px*q,y+h*(.264+t*q),z+radius*pz*q,.794+.227*t,0,col,0]
 },true,true)
}

export function tables(p:Patch,r:Rand,x:number,y:number,z:number,size:number,c:number,detail:number,count:number,lean=0){
 const n=detail>1?15:detail?11:8,m=detail>1?39:detail?28:19
 const top=detail===2?0xffeda3:tint(0xffd2a1,0xfff2d8,r())
 const initial=27*r()
 for(let j=0;j<count;j++){
  const f=j/Math.max(1,count-1),a=initial+2.39996*j+.53*r()
  const rad=size*(.613+.385*r())*(1-.23*f)
  const cx=x+size*(.21+.34*r())*cos(a),cz=z+size*(.31+.338*r())*sin(a)
  const die=size*(.104+.15*r()+.179*j)
  const cy=y+die
  const pitch=lean+(r()-.5)*.37,bank=(r()-.5)*.237,seed=r()*tau
  const under=tint(c,0x70251f,.36),wax=tint(c,0xf6cf82,.27*r())
  p.tube(shelf,under,4,7,t=>[mix(x,cx,t),mix(y-size*.24,cy,t),mix(z,cz,t),size*(.155-.05*t+.079*t**4)])
  p.grid(shelf,c,n,m,(u,v)=>{
   // The lower surface funnels into the stalk and curls back across a light,
   // slightly undulating lip, with short scallops on top of longer folds.
   const t=tau*v,k=(u-.48)*PI
   const rim=sin(4*t+seed)+.51*cos(7*t-2.3)+.28*sin(13*t-seed)
   const hood=pow(Math.max(0,sin(PI*u)),.621)
   const L=hood*(.951+.088*rim+.019*cos(21*t+seed))
   const dx=cos(t)*L,dz=sin(t)*L
   const b=ease(-.38,.41,k)
   const height=(.133*hood**2-.11+.041*rim*hood+.029*cos(t*11+seed)*hood**2)
     +pitch*dx+bank*dz-.137*(1-b)*(1.01-hood)+.076*b+.018*b*cos(21*L+rim)
   const bright=ease(.914,.988,hood-.023*sin(12.3*L+5*t))
   const col=tint(tint(under,wax,b),top,bright*.96)
   return [cx+rad*dx,cy+rad*height,cz+rad*dz,.682+.253*b+.104*hood,0,col,(u<.49?-1:1)*hood]
  },true,true)
 }
}

export function sponge(p:Patch,r:Rand,x:number,y:number,z:number,size:number,c:number,detail:number,count:number){
 const rim=tint(c,0xbff9f0,.61)
 const jmp=tau*r()
 for(let i=0;i<count;i++){
  const a=jmp+2.39996*i,dist=sqrt(i/count)
  const h=size*(.41+.339*r()+.207*(1-dist))
  const w=size*(.086+.076*r())*(1-.13*dist),dx=dist*cos(a),dz=dist*sin(a)
  const drift=size*(.18+.134*r())
  const bx=x+dx*drift,bz=z+dz*drift
  const seed=tau*r(),dd=size*(.257+.131*r())
  const n=detail>1?23:detail?15:9,m=detail>1?16:detail?12:8
  p.grid(vase,c,n,m,(u,v)=>{
   let t=tau*v,l=min(1,u*1.61)
   const inner=u>.67?1:0
   const k=u<.667?min(1,l):1-.846*((u-.667)*3)**1.6
   const curl=.089*cos(3*t+seed)+.043*sin(6*t-seed)+.059*cos(k*16+t*4+seed)
   const dia=1-.429*sin(k*2.529+.153)+.121*cos(k*5-seed)+.178*k**8
   const rad=w*(dia+curl-(inner?.298:0))*(1-ease(.94,1,u))
   const lip=sin(2*t+seed)*.138+cos(t*3)*.064
   const flex=.91*k+.09*k**3
   const col=tint(c,rim,.9*ease(.916,.986,k))
   return [bx+dd*dx*flex+rad*cos(t),y+h*(k-.103)+w*(lip*k-.22*(1-ease(.4,.667,u))*.23),bz+dd*dz*flex+rad*sin(t),inner?mix(.039,.849,k**9):.651+.34*k,0,col,k]
  })
 }
}

export function stag(p:Patch,r:Rand,x:number,y:number,z:number,size:number,c:number,detail=1){
 // The primary scaffold leans outwards. Branchlets turn up toward the light.
 // The same radial gradients tint every convex end, never the fixed base.
 const root=tint(c,0x734e39,.56),light=tint(c,0xfff8e4,.781)
 const n=detail>1?10:detail?7:5,m=detail>1?7:detail?5:4
 const jmp=r()*tau,count=detail>1?13:detail?9:7
 function limb(pos:Triple,w:number,a:number,f:number,l:number,depth:number){
  const tx=cos(a),tz=sin(a),bow=r()*.21-.047,turn=r()*.37+.24
  const curve=(k:number):[number,number,number,number]=>{
   const t=k<.779?k*1.173:.914+.086*sin((k-.779)*7.107)
   const b=t*(1-turn*t)*l*f,sag=l*bow*sin(t*3.61)
   const r1=w*(1-.36*t+.115*sin(10*t+a))*cos(limit((k-.779)/.221)*PI*.5)
   return [pos[0]+tx*b+tz*sag,pos[1]+l*(.44+.519*turn)*t*(1-f*.37*(1-t)),pos[2]+tz*b-tx*sag,max(r1,w*.018)]
  }
  const stem=depth>0?root:tint(c,root,.17)
  p.tube(antler,c,n,m,curve,k=>[
   .782+.261*k-.123*depth,0,tint(tint(stem,c,ease(.098,.61,k)),light,ease(.601,.937,k)),k*k
  ])
  if(depth===0)return
  const twigs=depth===2?(detail>1?5:4):detail>1?3:1
  for(let j=0;j<twigs;j++){
   const q=.196+.506*(j+r()*.8)/twigs
   const here=curve(q)
   const bearing=a+(j%2?1:-1)*(.51+r()*1.427)
   limb([here[0],here[1],here[2]],w*(.501+.13*r()),bearing,.351+.617*r(),l*(.348+.238*r()),depth-1)
  }
 }
 for(let i=0;i<count;i++){
  const q=sqrt(i/count),a=jmp+i*2.39996
  const l=size*(.671+.26*r())*(1-.19*q)
  limb([x+size*q*cos(a)*.156,y-.121*size,z+size*q*sin(a)*.156],size*(.058+.037*r()),a,1.26*q,l,detail>1||detail&&i%3===1?2:1)
 }
}

export function plume(p:Patch,r:Rand,x:number,y:number,z:number,size:number,heading:number,c:number,detail=1){
 // A planar colony branches like a flattened tree. Laterals share a current
 // but grow back into the fan. The stem is thickest near the holdfast.
 const tx=cos(heading),tz=sin(heading),root=tint(c,0x7b2a24,.65)
 const div=detail>1?6:detail?5:4
 const pale=tint(c,0xffc38a,.55)
 function part(x0:number,y0:number,z0:number,a:number,l:number,w:number,d:number){
  const side=r()-.5,bend=r()*.67-.336
  function pos(t:number):Triple{
   const m=a+bend*t
   return [x0+l*(sin(m)*t+.044*sin(t*6.73+a)*t),y0+l*cos(m)*t,z0+l*side*(t+.46*sin(t*3.5))]
  }
  p.tube(fan,c,d>1?4:3,d>2?6:4,t=>{
   const [dx,dy,dz]=pos(t)
   const k=dz+.061*cos(dx*8+dy*4.1)*dy
   return [x+size*(dx*tx+k*tz),y+size*dy,z+size*(dx*tz-k*tx),w*size*(1-(d===0?.72:.347)*t)]
  },t=>{
   const v=pos(t)[1]
   return [.841+.176*v,.496*limit(v)**2,tint(tint(root,c,1-d/div),pale,d===0?t*t:.03*r())]
  })
  if(d<1)return
  const eyes=2+(d>2&&r()<.63?1:0)
  for(let i=0;i<eyes;i++){
   const f=i===0?.966:.54+.358*r()
   const start=pos(f)
   const da=i===0?-.382:i===1?.531:-.733
   const ang=limit(a*(.932-.052*r())+da*(.63+.71*r()),-1.442,1.442)
   part(...start,ang,l*(.59+.332*r()),w*(.552+.256*r()),d-1)
  }
 }
 for(let j=-1;j<=1;j++)part(.002,-.063,0,j*.694,.323+(j===0?.039:0),j===0?.043:.028,div)
}

export function thicket(p:Patch,r:Rand,x:number,y:number,z:number,size:number,n:number){
 for(let j=0;j<n;j++){
  const a=j*2.4+1,c=tint(0x387758,0x9ca13f,r()*.694)
  const tx=cos(a),tz=sin(a)
  const h=size*(.34+.87*r()),w=size*(.029+.041*r())
  const bend=.21+.48*r()
  p.grid(kelp,c,6,2,(u,v)=>{
   const span=w*(.7+.3*sin(PI*u))*(1-ease(.63,1,u))
   const q=h*(.114+u*u*bend+.046*sin(7*u))
   const b=v-.5,f=tx*cos(u*bend)-tz*sin(u*bend)
   return [x+tx*q+2*span*b*tz,y+h*(-.14+u-bend*u*u*.36)-w*abs(b)*.661,z+tz*q-2*span*b*f,.63+.38*u,u*u*.696,tint(c,0xb4d386,u*u*.625),v]
  },false)
 }
}
export function field(p:Patch,r:Rand,x:number,y:number,z:number,radius:number,c:number,detail=1){
 // Fields of bulb-tipped arms. A staggered spiral leaves room over the
 // disc. Phase depends on the attachment so the arms don't wave in unison.
 const n=detail>1?107:detail?68:39,m=detail>1?23:detail?16:12
 const light=tint(c,0xffdf9d,.653)
 const ink=tint(c,0x864931,.48)
 p.grid(11,ink,17,27,(u,v)=>{
  const a=tau*v,b=PI*(u-.5),d=cos(b)*radius*(.784+.109*sin(2*b)+.046*sin(6*a+3*b))
  return [x+d*cos(a),y+radius*(.024+.382*sin(b)+.017*cos(a*6)*cos(b)),z+d*sin(a),.761+.24*sin(b),0,tint(0x643138,c,.39+.37*sin(b)),v]
 },true,true)
 const offset=r()*tau
 for(let j=0;j<n;j++){
  const q=sqrt(j/n),a=offset+j*2.39996,tx=cos(a),tz=sin(a)
  const width=radius*(.038+.021*r())*(detail>1?.861:1.084)
  const lift=radius*(1.003-.434*q*q+r()*.347)
  const col=tint(0x763535,c,r()*.41+.58)
  const s=r()*tau,b=r()*.192-.072
  p.tube(lash,c,m,detail>1?9:7,u=>{
   // Resolve the spherical part with a quarter circle instead of tapering
   // a long linear segment. The outer arms swing out below the crown.
   const h=limit((u-.748)/.252)*PI*.5
   const t=.942*min(1,u/.748)+.058*sin(h)
   const l=radius*q*(.394+.714*(1-cos(t*1.441))+.07*sin(5.38*t+s))
   const size=(1.04-.576*t+.621*ease(.638,.924,t))*cos(h)
   const bow=t*radius*(b+.126*sin(s+6.13*t))
   return [x+tx*l+tz*bow,y+lift*t+radius*(-.036+.091*sin(s+4.53*t)),z+tz*l-tx*bow,width*max(.001,size)]
  },u=>{
   const open=ease(.309,.787,u)
   return [.387+.647*open,.83*ease(0,.772,u),tint(tint(col,c,open),light,ease(.596,.812,u)),open]
  })
 }
}

// A gorgonian grows new radial stems as its perimeter increases. Anastomosis
// joins adjacent stems into a lace rather than a cluster of disconnected Ys.
export function lace(p:Patch,r:Rand,x:number,y:number,z:number,size:number,heading:number,c:number,detail:number){
 const tx=cos(heading),tz=sin(heading)
 const map=(u:number,v:number):Triple=>{
  const t=1.354*v
  const h=.963+.041*sin(11*v)+.06*sin(19*v+2.43)+.024*cos(57*v)
  const a=t*(.636+.51*u)+.043*sin(6.7*u+v*8.434)
  const px=.817*sin(a)*u*h
  const py=cos(a)*u*h+.126*ease(0,.223,u)-.071+.085*abs(v)*u
  const k=u*(.081*sin(3.73*a-.53)+.051*cos(9.28*px+8.1*py)+.021*sin(22*py-27*px))
  return [x+size*(tx*px+tz*k),y+size*py,z+size*(tz*px-tx*k)]
 }
 const stem=tint(c,0x713025,.531)
 const breaks=detail>1?[1,3,5,7,11,15,21,28,33,39,44,50,55,59,63,68,72,77,81,84,86]:[1,3,6,10,14,18,23,29,35,40,44,49,52,53]
 type Tip=[Triple,number,number,number]
 let prev:Tip[]=[[map(0,0),.044,0,0]]
 function weave(from:Tip,to:Tip,wide:boolean,i:number){
  const [start,w,f]=from,[end,v,g]=to
  const col=tint(stem,c,.35+.67*sqrt(g)),top=tint(col,0xffb966,g*g*(.47+.369*r()))
  const curve=wide?.0038:.0096,depth=r()-.43
  p.tube(fan,col,wide&&g<.52?3:2,wide&&g<.44?6:4,s=>{
   const m=s*(1-s)*4
   const d=Math.max(.001,wide?mix(w,v,s):min(w,v)*.707)
   return [mix(start[0],end[0],s)+size*m*curve*tx,mix(start[1],end[1],s)-size*m*curve,mix(start[2],end[2],s)+size*.025*m*depth,size*d*(.89+.17*m)]
  },s=>[.946+.054*s,.29*mix(f,g,s)**2,top,g])
 }
 for(let i=1;i<breaks.length;i++){
  const k=breaks[i],arr:Tip[]=[]
  for(let n=0;n<k;n++){
   const pos=(n+(r()-.5)*.51)/(k-1),v=2*pos-1
   const g=(i+r()*.44)/(breaks.length-1)
   const a=Math.round((prev.length-1)*limit(pos))
   const near=prev[a]
   const d=.003+.034*limit(1-g)**4.1+.002*r()
   const s:Tip=[map(g,v),d,g,v]
   if(i>3&&n&&r()<.614&&i!==breaks.length-1)weave(arr[n-1],s,false,i)
   weave(near,s,true,i)
   arr.push(s)
  }
  prev=arr
 }
}
