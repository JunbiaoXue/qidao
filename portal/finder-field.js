/* A purely local guide to the wells and orchard. An item is keyed by
   its real, persistent ID. A new berry cannot inherit an old readout. */
(function(root){
'use strict'
const {min,max,round,hypot,PI}=Math
const dist=(p,b)=>hypot(p.x-b.x,p.y-b.y)
const display=(p,a,fly)=>{
 const d=dist(p,a),k=fly?0:1
 return {...a,dist:d,distance:'相距 '+d.toFixed(k)+' 格'}
}
function list({s}){
 if(s.fly){
  return (s.items||[]).map(o=>{
   const water=o.kind===2,ripe=(o.rot||0)<.68
   const remaining=round(100*min(1,max(0,o.q/(water?90:115))))
   const title=['香蕉','莓果','水滴'][o.kind]
   const tint=['#fff099','#ffb4bc','#98f2ff'][o.kind]
   const more=water?'':ripe?' · 可食':' · 已腐坏'
   return display(s.f,{key:'food'+o.id,x:o.x,y:o.y,r:water?18:28,tint,title,
    value:'剩 '+remaining+'%'+more},true)
  }).sort((a,b)=>a.dist-b.dist)
 }
 return [[8.7,8.6],[39.3,23.4]].map(([x,y],i)=>{
  const n=s.hab.sites?.[i]?.visits
  const value=(s.hab.active===i?'供能中':'未供能')+(Number.isSafeInteger(n)?' · 到访 '+n.toLocaleString('zh-CN')+' 次':'')
  return display(s.cell,{key:'well'+i,title:i?'东泉':'西泉',x,y,r:2.26,tint:i?'#9edcff':'#9fffda',value},false)
 })
}
function pick(items,x,y,tolerance){
 let best=Infinity,found=null
 for(const a of items){
  const r=hypot(x-a.x,y-a.y)
  if(r<best&&r<max(a.r*1.23,tolerance)){best=r;found=a}
 }
 return found
}
function next(items,key){
 if(!items.length)return null
 // Use a stable order while cycling, even as two distances cross.
 if(!key)return items[0]
 const sorted=items.slice().sort((a,b)=>a.key.localeCompare(b.key))
 return sorted[(sorted.findIndex(b=>b.key===key)+1)%sorted.length]
}
function mark(c,result,target,dpr){
 if(!target||!result?.window)return
 const {window:w}=result,[x,y]=w.project(target.x,target.y)
 const r=max(14*dpr,target.r*w.scale*1.32),{f}=result
 const l=f.cx-f.w*.5+19*dpr,u=f.cx+f.w*.5-19*dpr,b=f.cy+f.h*.5-19*dpr,t=f.cy-f.h*.5+19*dpr
 const outside=x<l||x>u||y<t||y>b
 c.save();c.lineCap='round'
 if(outside){
  const dx=x-f.cx,dy=y-f.cy
  const k=min((u-f.cx)/max(.1,Math.abs(dx)),(b-f.cy)/max(.1,Math.abs(dy)))
  c.translate(f.cx+k*dx,f.cy+k*dy);c.rotate(Math.atan2(dy,dx))
  c.scale(dpr,dpr)
  c.beginPath();c.arc(0,0,13.5,0,2*PI)
  c.fillStyle='#061922cf';c.fill();c.lineWidth=1.15;c.strokeStyle=target.tint;c.stroke()
  c.beginPath();c.moveTo(-6,-5.4);c.lineTo(7,0);c.lineTo(-6,5.4);c.lineTo(-3,0)
  c.fillStyle=target.tint;c.fill()
 }else{
  c.translate(x,y)
  for(let j=0;j<4;j++){
   c.rotate(PI*.5);c.beginPath();c.arc(0,0,r,-.58,.58)
   c.strokeStyle='#021319b6';c.lineWidth=3*dpr;c.stroke()
   c.strokeStyle=target.tint;c.lineWidth=1.65*dpr;c.stroke()
  }
 }
 c.restore()
}
root.FinderField={list,pick,next,mark}
})(globalThis)
