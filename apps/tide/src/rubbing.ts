import {inks,paper,plateRect,printInk,plateAngle,mirror,centreX,centreY,type Block} from './ink.ts'
import {seaSpark} from './sea-spark.ts'
import {pressModel,specimen,legend,type Specimen} from './print-model.ts'

const $=(id:string)=>document.getElementById(id)!
const newCanvas=(width:number,height:number)=>{
 const c=document.createElement('canvas')
 c.width=width;c.height=height
 return c
}
const W=2160,H=1440
function layer(){
 return newCanvas(W,H).getContext('2d')!
}
function sponge(){
 const g=newCanvas(312,312).getContext('2d')!
 const fade=g.createRadialGradient(156,156,35,156,156,156)
 for(const [f,v] of [[0,.99],[.38,.91],[.67,.57],[.9,.16],[1,0]])
  fade.addColorStop(f,'rgba(0,0,0,'+v+')')
 g.fillStyle=fade
 g.fillRect(0,0,312,312)
 const pixels=g.getImageData(0,0,312,312)
 let r=177
 for(let j=3;j<pixels.data.length;j+=4){
  r=(Math.imul(r,1664525)+1013904223)>>>0
  pixels.data[j]*=.36+.64*r/4294967296
 }
 g.putImageData(pixels,0,0)
 return g.canvas
}
const listen=(id:string,call:()=>void)=>$(id).onclick=call

// No uploads or new inventory. The print, transfer mask and temporary
// render target live only while the visitor is at the press.
export function rubbing(renderer){
 const box=$('rubbing') as HTMLDialogElement
 const sheet=$('inkPaper') as HTMLCanvasElement
 const ctx=sheet.getContext('2d')!
 const work=$('handPrint'),save=$('inkSave') as HTMLButtonElement
 const status=$('inkNotice')
 let item:Specimen|null=null,model:Block|null=null,view='now',turn=false,ink=0,manual=false
 let tint:CanvasRenderingContext2D|null=null,pad:CanvasRenderingContext2D|null=null
 let dab:HTMLCanvasElement|null=null,drag=-1,latest=[0,0],queued=false,pending=0
 let actions=0
 function material(){
  if(item!.k===17){
   const spark=newCanvas(1440,896)
   seaSpark(spark.getContext('2d')!,inks[ink],item!.seed)
   return spark
  }
  const block=printInk(model!,ink,item!.k)
  const layer=newCanvas(block.w,block.h),brush=layer.getContext('2d')!
  const copy=brush.createImageData(block.w,block.h)
  copy.data.set(block.rgba);brush.putImageData(copy,0,0)
  return layer
 }
 function transfer(){
  if(!item||!model||!tint)return
  const c=tint,im=material(),r=plateRect(model)
  c.clearRect(0,0,W,H)
  c.save()
  c.scale(2,2)
  c.translate(r.x+r.w*.5,r.y+r.h*.5)
  c.rotate(plateAngle)
  if(turn)c.scale(-1,1)
  c.imageSmoothingQuality='high'
  c.globalAlpha=.064
  c.drawImage(im,-r.w*.5+1.68,-r.h*.5+.6,r.w,r.h)
  c.globalAlpha=.99
  c.drawImage(im,-r.w*.5,-r.h*.5,r.w,r.h)
  c.restore()
  im.width=im.height=1
 }
 function reveal(){
  queued=false
  if(!model||!item||!tint)return
  if(!manual){
   ctx.drawImage(tint.canvas,0,0)
  }else if(pad){
   // The guide is a very thin first pass. Each press exposes fresh
   // pigment, with a drier edge than the centre of the pad.
   ctx.globalCompositeOperation='copy'
   ctx.drawImage(tint.canvas,0,0)
   ctx.globalCompositeOperation='destination-in'
   ctx.save()
   if(turn){
    ctx.translate(2*centreX,2*centreY)
    ctx.rotate(plateAngle)
    ctx.scale(-1,1)
    ctx.rotate(-plateAngle)
    ctx.translate(-2*centreX,-2*centreY)
   }
   ctx.drawImage(pad.canvas,0,0)
   ctx.restore()
   ctx.globalCompositeOperation='destination-over'
   ctx.globalAlpha=.062;ctx.drawImage(tint.canvas,0,0);ctx.globalAlpha=1
  }
  ctx.globalCompositeOperation='destination-over'
  ctx.drawImage(base!.canvas,0,0)
  ctx.globalCompositeOperation='source-over'
 }
 let base:CanvasRenderingContext2D|null=null
 function refresh(newModel=false){
  if(!item)return
  try{
   if(newModel||!model)model=item.k===17?
    {w:1440,h:896,rgba:new Uint8ClampedArray(0)}:pressModel(renderer,item,view)
   updateButtons()
   if(!tint)tint=layer()
   if(!base)base=layer()
   paper(base,item,view,ink)
   transfer()
   ctx.clearRect(0,0,W,H)
   reveal()
   save.disabled=false
   status.textContent=manual?'在纸上来回轻擦，重叠处着色更深。':'可直接保存，也可以亲手拓一张。'
  }catch(error){
   status.textContent='这张拓片未能显影，请关闭后重试。'
   save.disabled=true
   console.warn('Cannot prepare print',error)
  }
 }
 function updateButtons(){
  const chips=$('inkColors').children
  Array.from(chips).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===ink)))
  const phases=$('inkAge').children
  Array.from(phases).forEach(b=>b.setAttribute('aria-pressed',String((b as HTMLElement).dataset.view===view)))
  $('flipPrint').setAttribute('aria-pressed',String(turn))
  $('inkAge').hidden=!item?.young
  work.textContent=manual?'一键拓满':'亲手拓'
  work.setAttribute('aria-pressed',String(manual))
  sheet.classList.toggle('dry',manual)
 }
 inks.forEach((p,i)=>{
  const b=document.createElement('button'),spot=document.createElement('i')
  spot.style.backgroundColor=['#2998a3','#cc5134','#e2edca'][i]
  b.append(spot,p.label)
  b.onclick=()=>{if(ink!==i){ink=i;refresh()}}
  $('inkColors').append(b)
 })
 for(const b of Array.from($('inkAge').children) as HTMLButtonElement[]){
  b.onclick=()=>{
   if(view===b.dataset.view)return
   view=b.dataset.view!
   manual=false;refresh(true)
  }
 }
 listen('flipPrint',()=>{
  turn=!turn
  drag=-1
  refresh()
 })
 listen('handPrint',()=>{
  manual=!manual
  if(manual){
   if(!pad)pad=layer()
   pad.clearRect(0,0,W,H)
   dab??=sponge()
   actions=0
  }
  updateButtons()
  ctx.clearRect(0,0,W,H);reveal()
  status.textContent=manual?'在纸上来回轻擦，重叠处着色更深。':'整张拓片已显影。'
 })
 const sweep=(e:PointerEvent,first=false)=>{
  if(!manual||!pad||!dab||drag!==e.pointerId)return
  const rect=sheet.getBoundingClientRect()
  const u=(e.clientX-rect.x)*(W/2)/rect.width,v=(e.clientY-rect.y)*(H/2)/rect.height
  const [a0,b0]=turn?mirror(u,v):[u,v]
  const x=2*a0,y=2*b0
  const radius=e.pointerType==='pen'?86+163*e.pressure:e.pointerType==='touch'?192:146
  const [a,b]=first?[x,y]:latest
  const count=Math.max(1,Math.min(75,Math.ceil(Math.hypot(x-a,y-b)/23)))
  for(let j=1;j<=count;j++){
   const r=radius*(1+.046*Math.cos(.371*actions++)),t=j/count
   pad.drawImage(dab,a+(x-a)*t-r,b+(y-b)*t-r,2*r,2*r)
  }
  latest=[x,y]
  if(!queued){queued=true;pending=requestAnimationFrame(reveal)}
 }
 sheet.onpointerdown=e=>{
  if(!manual||drag!==-1||e.button!==0)return
  drag=e.pointerId
  sheet.setPointerCapture(drag);sweep(e,true)
 }
 sheet.onpointermove=e=>sweep(e)
 sheet.onpointerup=sheet.onpointercancel=sheet.onlostpointercapture=e=>{
  if(drag===e.pointerId)drag=-1
 }
 listen('inkSave',()=>{
  if(!item||save.disabled)return
  const s=item,{date,stage}=legend(s,view)
  const suffix=['游光',s.common,s.code,stage,inks[ink].label,date].join('-')
  if(queued){cancelAnimationFrame(pending);reveal()}
  save.disabled=true
  status.textContent='正在装裱…'
  sheet.toBlob(blob=>{
   if(item===s)save.disabled=false
   if(!blob){if(item===s)status.textContent='未能生成拓片，请再试一次。';return}
   const link=document.createElement('a')
   link.href=URL.createObjectURL(blob);link.download=suffix+'.png'
   document.body.append(link);link.click();link.remove()
   setTimeout(()=>URL.revokeObjectURL(link.href),60000)
   if(item===s)status.textContent='已生成 2160 × 1440 像素的拓片。'
  },'image/png')
 })
 listen('inkClose',()=>box.close())
 box.onclose=()=>{
  if(box.open)return
  cancelAnimationFrame(pending)
  drag=-1;model=item=null;queued=manual=false
  for(const c of [pad,tint,base]){
   if(c)c.canvas.width=c.canvas.height=1
  }
  pad=tint=base=null;dab=null
  sheet.width=sheet.height=1
 }
 return {
  open(water,fish,lifeTarget,shoal){
   if(box.open)return
   item=specimen(water,fish,lifeTarget,shoal)
   if(!item)return
   model=null;manual=turn=false;view='now'
   save.disabled=true
   sheet.width=W;sheet.height=H
   $('inkTitle').textContent='浅湾拓印'
   $('inkSubject').textContent=item.common+'　'+item.code
   sheet.setAttribute('aria-label',item.common+'的拓片')
   status.textContent='正在取形…'
   updateButtons()
   box.showModal()
   pending=requestAnimationFrame(()=>{if(box.open)refresh(true)})
  }
 }
}
