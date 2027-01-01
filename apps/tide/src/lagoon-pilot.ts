import * as T from 'three'
import type {Shot} from './lagoon-stage.ts'
import {ease,limit,mix,type Triple} from './lagoon-shape.ts'
import {strike} from './lagoon-silver.ts'
import {swim} from './lagoon-current.ts'

type Reel={
 key:string,name:string,line:string,voice:string,seconds:number,t:number,rate:number,night:number,
 shot:(f:number,t:number)=>Shot
}
const still=(eye:Triple,to:Triple,fov:number,bank=0):Shot=>({eye,to,fov,bank})
const v=(p:T.Vector3)=>p.toArray() as Triple
function moving(a:Triple,b:Triple,f:number):Triple{
 return [mix(a[0],b[0],f),mix(a[1],b[1],f),mix(a[2],b[2],f)]
}
export const scenes:Reel[]=[
 {key:'bay',name:'日光水道',line:'第一道光',voice:'海龟游过头顶，沙地上还有一对眼睛。',seconds:10,t:.322,rate:.529,night:0,
  shot:f=>still(moving([.063,1.42,5.836],[-.182,1.59,4.719],f),moving([-.092,1.871,-.23],[.436,2.028,-.67],f),54.1-f*2,.011*f)},
 {key:'turtle',name:'绿海龟',line:'借一程水流',voice:'前肢划出一道弧线。停下来的时候，它还在往前滑。',seconds:13,t:.774,rate:.76,night:0,
  shot:(f,t)=>{
   const p=swim(9,0,t,1.282).p
   return still(v(p.clone().add(new T.Vector3(1.076-1.602*f,.206+.581*f,1.613+.142*f))),v(p),38.4+4*f,-.052*sin(f*3.14))
  }},
 {key:'host',name:'海葵湾',line:'藏在触手里',voice:'白带一闪，小丑鱼又从海葵的另一边钻了出来。',seconds:12,t:15.0,rate:.71,night:0,
  shot:f=>still(moving([.572,1.718,2.502],[1.377,1.589,3.072],f),[1.829,1.27,1.949],36.21+3.4*f)},
 {key:'stag',name:'鹿角礁',line:'细枝旁的卷尾',voice:'金黄色的海马在枝头轻晃。看看它背上那一小片鳍。',seconds:11,t:2.47,rate:.582,night:0,
  shot:(f,t)=>{const p=swim(11,0,t,.217).p
   return still(moving([-1.194,1.367,-1.222],[-1.648,1.338,-1.367],f),v(p),33.61-f*4.14)}},
 {key:'hunter',name:'金尾猎鱼',line:'蓝背，金尾',voice:'记住这道金线。它要去追前面那群银鳞小鱼了。',seconds:10,t:35.38,rate:.46,night:0,
  shot:(f,t)=>{const p=strike(t)
   return still(v(p.clone().add(new T.Vector3(-.132+f*.823,.163+f*.287,.776+.19*f))),v(p),39+9*f)}},
 {key:'shoal',name:'银鳞水道',line:'鱼群开了一扇门',voice:'先是中间的鱼转向，接着两侧的水道又合拢了。',seconds:10,t:5.27,rate:.668,night:0,
  shot:(f,t)=>{const p=strike(t)
   return still(moving([.026,2.003,.537],[-.566,2.691,-3.639],f),v(p),51.5+4*f,-.038*f)}},
 {key:'arch',name:'石拱门',line:'跟到门的另一边',voice:'从拱下穿过去，回头能看见整条沙路。',seconds:12,t:12.216,rate:.721,night:0,
  shot:f=>still(moving([.81,1.276,-5.512],[.94,1.461,-10.816],f),[.912,1.606,-12.672],64-9*f)},
 {key:'ray',name:'蓝点鳐',line:'飞得最低的翅膀',voice:'胸鳍边缘的波纹从头传到尾，影子掠过沙纹。',seconds:12,t:.021,rate:.772,night:0,
  shot:(f,t)=>{
   const p=swim(10,0,t,.986).p
   return still(v(p.clone().add(new T.Vector3(.536+.36*f,1.47-.897*f,.919+.086*f))),v(p),45.6+3*f,.073*(1-f))
  }},
 {key:'octopus',name:'沙地浅窝',line:'八条手臂',voice:'一条腕弯起来时，其他几条还安安静静地搭在沙上。',seconds:10,t:12,rate:.743,night:0,
  shot:(f,t)=>{const p=swim(12,0,t,.567).p
   return still(moving([.113,.476,3.991],[.47,.618,4.365],f),v(p),41+2*f,-.04*f)}},
 {key:'window',name:'水面之窗',line:'向上看',voice:'水面把天光揉碎。留意海龟游向亮处的那一刻。',seconds:11,t:37.542,rate:.915,night:0,
  shot:(f,t)=>{const p=swim(9,0,t,1.282).p
   return still(moving([-.548,3.126,-1.162],[.616,3.763,.862],f),v(p),52-f*12,.04*f)}},
 {key:'moon',name:'月下水母',line:'一小轮月亮',voice:'伞缘先收紧，再张开。薄膜里浮着四片淡淡的花瓣。',seconds:13,t:.213,rate:.67,night:1,
  shot:(f,t)=>{const p=swim(8,0,t,.563).p
   return still(v(p.clone().add(new T.Vector3(-1.106+.83*f,-.586+.463*f,.855+.281*f))),v(p.clone().add(new T.Vector3(0,-.133,0))),42+6*f)}},
 {key:'return',name:'回到浅湾',line:'水道里的星光',voice:'最小的灯，藏在夜光虫随水漂动的轨迹里。',seconds:12,t:19.52,rate:.713,night:1,
  shot:f=>still(moving([.489,1.961,3.05],[.019,1.371,5.414],f),[.049,1.983,.339],51+4*f)}
]
const {sin,cos,abs,floor,min,max,sqrt}=Math
export const tourLength=scenes.reduce((a,r)=>a+r.seconds,0)
export function openingAt(index:number){return scenes.slice(0,index).reduce((a,r)=>a+r.seconds,0)}
export function reelAt(time:number){
 const full=limit(time,0,tourLength)
 let cursor=0,j=0
 while(j<scenes.length-1&&cursor+scenes[j].seconds<=full)cursor+=scenes[j++].seconds
 const segment=scenes[j],elapsed=full-cursor,clock=segment.t+segment.rate*elapsed
 const ratio=elapsed/segment.seconds
 const shot=segment.shot(.388*ratio+.612*ease(0,1,ratio),clock)
 const veil=1-min(!j?1:ease(0,.461,elapsed),j===scenes.length-1?1:ease(0,.412,segment.seconds-elapsed))
 const night=segment.key==='window'?ease(.524,.993,ratio)*.888:segment.night
 return {index:j,segment,elapsed,clock,night,shot,veil}
}

// A conservative surface grid for the diver's eye. This is rebuilt from the
// generated terrain at entry, so the guide cannot walk through a ledge when
// a colony changes. Only the unoccupied water between marks is traversable.
export function bathymetry(blocks:T.BufferGeometry[]){
 const W=168,H=88,D=251,s=11,ox=83,oy=9,oz=174
 const mask=new Uint8Array(W*D*H)
 function fill(x:number,y:number,z:number){
  const a=Math.round(x*s)+ox,b=Math.round(y*s)+oy,c=Math.round(z*s)+oz
  if(a<0||a>=W||b<0||b>=H||c<0||c>=D)return
  mask[(c*H+b)*W+a]=1
 }
 for(const g of blocks){
  const pos=g.getAttribute('position').array,idx=g.index!.array
  for(let k=0;k<pos.length;k+=3)fill(pos[k],pos[k+1],pos[k+2])
  for(let k=0;k<idx.length;k+=3){
   const a=idx[k]*3,b=idx[k+1]*3,c=idx[k+2]*3
   const x=pos[a],y=pos[a+1],z=pos[a+2]
   if(abs(x)>11||z< -19||z>10)continue
   const ux=pos[b]-x,uy=pos[b+1]-y,uz=pos[b+2]-z
   const vx=pos[c]-x,vy=pos[c+1]-y,vz=pos[c+2]-z
   const m=max(abs(ux),abs(uy),abs(uz),abs(vx),abs(vy),abs(vz))
   if(m<.092)continue
   const d=min(45,Math.ceil(m*12.3))
   for(let i=1;i<=d;i++)for(let j=0;j<=i;j++){
    const f=(i-j)/d,t=j/d
    fill(x+ux*f+vx*t,y+uy*f+vy*t,z+uz*f+vz*t)
   }
  }
 }
 function clear(p:T.Vector3,r=.129){
  const x=ox+p.x*s,y=oy+p.y*s,z=oz+p.z*s,t=s*r
  if(x<4||x>=W-5||y<oy+.058*s||p.y>=6.42||z<4||z>=D-4)return false
  const x0=floor(x-t),y0=floor(y-t),z0=floor(z-t)
  for(let a=z0+1;a<=z+t;a++)for(let b=y0+1;b<=y+t;b++){
   const base=(a*H+b)*W
   for(let c=x0+1;c<=x+t;c++)if(mask[base+c]&&(z-a)**2+(y-b)**2+(x-c)**2<t*t)return false
  }
  return true
 }
 const candidate=new T.Vector3()
 function walk(p:T.Vector3,delta:T.Vector3){
  const n=max(1,Math.ceil(delta.length()/.046))
  for(let j=0;j<n;j++)for(let k=0;k<3;k++){
   candidate.copy(p).setComponent(k,p.getComponent(k)+delta.getComponent(k)/n)
   if(clear(candidate))p.copy(candidate)
  }
 }
 function follow(p:T.Vector3,d:T.Vector3){
  const len=d.length(),n=Math.ceil(len/.052)
  for(let j=1;j<=n;j++){
   const q=candidate.copy(p).addScaledVector(d,j/n)
   if(j*.052<.119)continue
   if(!clear(q,.093))return max(.166,len*max(.1,(j-1.57)/n))
  }
  return len
 }
 return {walk,follow,clear}
}
