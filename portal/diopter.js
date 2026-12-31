/* Shared camera geometry in backing pixels. No stretching on tall screens.
   Projection is invertible so a drag or a click always lands on the drawing. */
(function(root){
'use strict'
const {cos,sin,min,max,hypot,abs,PI}=Math
const clamp=(v,l,h)=>max(l,min(v,h))
function transform(cx,cy,scale,angle,x=0,y=0){
 const c=cos(angle),s=sin(angle)
 const cx0=cx-scale*(c*x-s*y),cy0=cy-scale*(s*x+c*y)
 function project(x,y){
  return [cx0+scale*(x*c-y*s),cy0+scale*(x*s+y*c)]
 }
 function inverse(u,v){
  return [((u-cx0)*c+(v-cy0)*s)/scale,((v-cy0)*c-(u-cx0)*s)/scale]
 }
 function apply(ctx){
  ctx.transform(scale*c,scale*s,-scale*s,scale*c,cx0,cy0)
 }
 return {project,inverse,apply,scale,angle,cx,cy,x,y}
}
function frame(w,h,margin=[0,0,0,0]){
 const [a,b,c,d]=margin
 const W=max(w*.35,w-b-d),H=max(h*.33,h-a-c)
 return {w:W,h:H,cx:clamp(d+W/2,W/2,w-W/2),cy:clamp(a+H/2,H/2,h-H/2),tall:H>W*1.13}
}
function fit(f,w,h,ang){
 return min(f.w/(w*abs(cos(ang))+h*abs(sin(ang))),f.h/(h*abs(cos(ang))+w*abs(sin(ang))))
}
function subject(f,zoom,p,angle,fly){
 const {x=0,y=0,k=1}=zoom||{}
 const mount=f.tall?-PI*.5:0
 // An oblique seat shows both the anterior rim and the relative lengths of
 // the wings. The lens rotates independently of the world at close range.
 const tilt=angle??(fly?-.33:-.155)
 const scale=fit(f,fly?621:662,fly?376:314,mount+tilt)*.978
 return transform(f.cx,f.cy,scale*k,mount+tilt,x,y)
}
function trajectory(c,rows,map,color){
 if(!rows||rows.length<2)return
 c.save();c.lineCap='round';c.lineWidth=clamp(.3*map.scale,1.35,3.2)
 for(let i=1;i<rows.length;i++){
  const a=rows[i-1],b=rows[i]
  const [x,y]=map.project(...a),[u,v]=map.project(...b)
  const k=i/(rows.length-1)
  if(hypot(x-u,y-v)<.32)continue
  c.globalAlpha=.062+.68*k*k;c.strokeStyle=color;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
  if(i%7===0){
   c.fillStyle=color;c.beginPath();c.arc(u,v,1.8+c.lineWidth*.49,0,2*PI);c.fill()
  }
 }
 c.restore()
}
function world(f,wide,fly,px,py){
 const width=fly?1000:48,height=fly?620:32
 const roll=f.tall?-PI/2:0
 const k=wide?.974*fit(f,width,height,roll):min(f.w,f.h)/(fly?237:11.3)
 const x=wide?width/2:px,y=wide?height/2:py
 return transform(f.cx,f.cy,k,roll,x,y)
}
// Keep the full original extent at 1×. At higher powers, include as much
// of the surrounding world as fits, avoiding both stretching and black bands.
function size(width,height,ratio,zoom,fly){
 const a=fly?1000/620:1.5
 const ratio0=width/max(1,height)
 // The orchard's follow control has no fixed magnification. Fit very tall
 // phone viewports as well, leaving exact 2× and 3.5× slide settings intact.
 const frameRatio=fly&&zoom>1?ratio0:clamp(ratio0,a/zoom,a*zoom)
 const x=min(width,height*frameRatio),y=x/frameRatio
 const k=min(2.5,max(1,ratio),2880/max(1,x,y),Math.sqrt(4200000/max(x*y,1)))
 return {x,y,width:max(1,Math.round(x*k)),height:max(1,Math.round(y*k))}
}
function fitDesk(cv,zoom,fly){
 const box=cv.parentElement
 const r=size(box.clientWidth,box.clientHeight,devicePixelRatio||1,zoom,fly)
 if(r.x<1||r.y<1)return false
 cv.style.width=r.x+'px';cv.style.height=r.y+'px'
 if(cv.width===r.width&&cv.height===r.height)return false
 cv.width=r.width;cv.height=r.height
 return true
}
function veil(c,w,h,strength){
 const r=hypot(w,h)*.57
 const v=c.createRadialGradient(.5*w,.5*h,.08*r,.5*w,.5*h,r)
 v.addColorStop(0,'#01091800');v.addColorStop(.51,'#01071712');v.addColorStop(1,'#010914')
 c.save();c.globalAlpha=strength;c.fillStyle=v;c.fillRect(0,0,w,h);c.restore()
}
root.Diopter={transform,frame,fit,subject,trajectory,world,veil,size,fitDesk}
})(globalThis)
