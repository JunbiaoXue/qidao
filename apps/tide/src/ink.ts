// Three blocks on fibrous paper. Light and colour from the individual
// animal become ink load and a second, lightly misregistered pigment.
import {legend,type Specimen} from './print-model.ts'
export const inks=[
 {label:'花青',paper:'#f6efd9',key:'#183c47',tide:'#527f81',sun:'#db6942',rim:'#b58b4d',seal:'#b73e29',
  black:[12,36,46],middle:[19,93,108],wash:[61,145,137],accent:[202,112,33]},
 {label:'朱砂',paper:'#faf0db',key:'#562f31',tide:'#b4543b',sun:'#c79048',rim:'#a8684b',seal:'#ab3924',
  black:[49,28,38],middle:[152,41,40],wash:[227,95,45],accent:[48,90,104]},
 {label:'月白',paper:'#0d2d42',key:'#faebbd',tide:'#83d2cd',sun:'#76c2b6',rim:'#daba77',seal:'#d26144',
  black:[206,234,220],middle:[99,199,197],wash:[36,114,151],accent:[247,191,91]}
]
const {min,max,abs,floor,cos,sin,PI}=Math
const tau=2*PI
function rng(seed:number){
 let k=(seed+4915)>>>0
 return ()=>{k=(Math.imul(k,1664525)+1013904223)>>>0;return k/4294967296}
}
export type Block={rgba:Uint8ClampedArray,w:number,h:number}
const clip=(x:number)=>max(0,min(1,x))
export function printInk(model:Block,index:number,k:number){
 const {rgba,w,h}=model,ink=inks[index],night=index===2
 const src=new Float32Array(w*h),dryer=rng(k*171+1021)
 const stamp=new Uint8ClampedArray(rgba.length)
 const tissue=k===8||k===17
 // The transparent render target holds premultiplied colour.
 for(let i=0;i<src.length;i++){
  const p=i*4,alpha=rgba[p+3]
  if(alpha<4)continue
  src[i]=clip((.22*rgba[p]+.63*rgba[p+1]+.15*rgba[p+2])/alpha)
 }
 // Cut fine features across the grain. High contrast features include
 // the raised gill, caudal rays, suckers, turtle scutes and fin edges.
 const stride=w*4
 for(let y=2;y<h-2;y++){
  let fiber=0
  for(let x=2;x<w-2;x++){
   const i=y*w+x,p=i*4,alpha=rgba[p+3]
   if(alpha<4)continue
   const r=rgba[p]/alpha,g=rgba[p+1]/alpha,b=rgba[p+2]/alpha,L=src[i]
   const near=.25*(src[i+1]+src[i-1]+src[i+w]+src[i-w])
   const far=.25*(src[i+2]+src[i-2]+src[i+w*2]+src[i-w*2])
   const along=abs(src[i+1]-src[i-1])+abs(src[i+w]-src[i-w])
   const relief=clip((abs(L-near)+abs(L-far)*.7)*2.34+.63*along)
   const phase=((5*x+2*y+floor(12*L))%33)/33
   const hatch=phase<.13?.13:phase<.27?-.06:0
   const form=1-(L+(L-near)*1.61+(L-far)*.94)
   const hue=max(r,g,b)-min(r,g,b)
   // Warm bands carry a restrained second pigment on the blue blocks,
   // cool areas pick up a little slate on the cinnabar block.
   const offset=rgba[p-8-stride+3]||alpha
   let second=clip((rgba[p-8-stride]-rgba[p-8-stride+2])/offset*1.56-.15)
   if(index===1)second=clip((b-r)*1.87-.18)
   if(tissue)second=clip(.16+relief*.72)
   const t=clip((L-.18)*1.68),s=clip((L-.52)*2.26)
   const grain=dryer(),fleck=dryer()
   fiber=.75*fiber+.25*(grain-.48)
   const sheen=(grain-.5)*.25+fiber*.39+hatch*(.07+clip(1.-4*relief))
   const pressure=clip((tissue?.47:.049)+.94*form+.54*hue+.63*relief+sheen+(night?.13:0))
   // Occasional uninked fibres and embossed outlines stay transparent.
   const edge=clip((alpha-min(rgba[p+7],rgba[p-1],rgba[p+stride+3],rgba[p-stride+3]))/155)
   const opacity=clip(.113+.97*pressure+.30*edge)*(fleck<.037&&grain>.57?.16:.984)
   stamp[p+3]=255*opacity*(tissue?sqrtAlpha(alpha):clip(alpha/220))
   for(let c=0;c<3;c++){
    const a=ink.black[c]*(1-t)+ink.middle[c]*t
    const base=a+(ink.wash[c]-a)*s
    let color=base+(ink.accent[c]-base)*second*(.47+.49*L)
    if(night&&k===8)color+=(ink.black[c]-color)*(.34+.38*L)
    const outline=clip(edge*.58+.85*relief)
    stamp[p+c]=color*(1-outline)+ink.black[c]*outline+sheen*29
   }
  }
 }
 return {rgba:stamp,w,h}
}
const sqrtAlpha=(alpha:number)=>Math.min(1,Math.sqrt(alpha/115))
const brush='"STKaiti","Kaiti SC","KaiTi","Songti SC","Songti TC","Noto Serif CJK SC",serif'
const song='"Songti SC","STSong","SimSun","Noto Serif CJK SC",serif'
export function paper(c:CanvasRenderingContext2D,item:Specimen,view:string,index:number,scale=2){
 const tone=inks[index],night=index===2,r=rng(floor(item.seed*7907)+item.k*71)
 const {date,tag}=legend(item,view)
 const ink=tone.key
 const tilde=(d:number)=>d*(2*r()-1)
 const disk=(x:number,y:number,s:number,color:string)=>{
  c.beginPath();c.arc(x,y,s,0,tau);c.fillStyle=color;c.fill()
 }
 const stroke=(color:string,w:number)=>{c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 const text=(s:string,x:number,y:number,font:string,color:string,align:CanvasTextAlign='left')=>{
  c.textAlign=align;c.textBaseline='middle';c.font=font;c.fillStyle=color;c.fillText(s,x,y)
 }
 c.save();c.scale(scale,scale)
 c.fillStyle=tone.paper;c.fillRect(0,0,1080,720)
 const wash=c.createRadialGradient(432,263,83,523,331,649)
 wash.addColorStop(0,night?'#47b39b22':'#fffbe886')
 wash.addColorStop(.7,night?'#104f660d':'#ffeaca07')
 wash.addColorStop(1,night?'#021b3470':'#af74371f')
 c.fillStyle=wash;c.fillRect(0,0,1080,720)
 // A single hand-rolled solar block. Leave strips of bare paper as
 // cloudy breaks in the pigment and scatter gold leaf down the edge.
 const sx=688,sy=295,sr=179
 c.save();c.beginPath()
 for(let j=0;j<583;j++){
  const a=j*tau/582,u=sr+.56*tilde(1)+.43*cos(17*a)
  c.lineTo(sx+cos(a)*u,sy+sin(a)*u)
 }
 c.closePath();c.clip()
 const sun=c.createLinearGradient(0,sy-sr,0,sy+sr)
 sun.addColorStop(0,tone.sun+(night?'99':'ab'))
 sun.addColorStop(.58,tone.sun+(night?'39':'55'))
 sun.addColorStop(1,tone.sun+'04')
 c.fillStyle=sun;c.fillRect(sx-sr-3,sy-sr-3,sr*2+6,sr*2+6)
 for(let j=0;j<1936;j++){
  const x=sx+tilde(sr),y=sy+tilde(sr)
  c.fillStyle=r()<.73?tone.paper+'43':tone.seal+'17'
  c.fillRect(x,y,1+r()**4*24,tilde(.91))
 }
 for(let j=0;j<19;j++){
  const x=sx+tilde(sr),y=sy-sr*.82+1.6*sr*r()
  c.beginPath();c.ellipse(x,y,25+89*r(),.27+r()*1.7,-.035,0,tau);c.fillStyle=tone.paper+'b3';c.fill()
 }
 c.restore()
 // Woven tide lines, deliberately thin at the edges of the impression.
 c.save()
 const water=c.createLinearGradient(43,0,1035,0)
 for(const [u,opacity] of [[0,'00'],[.12,'58'],[.48,'18'],[.81,'43'],[1,'00']] as const)
  water.addColorStop(u,tone.tide+opacity)
 for(let j=0;j<26;j++){
  c.beginPath()
  for(let i=0;i<=128;i++){
   const a=i/128,x=48+980*a
   const y=489+j*3.3+19*sin(.013*x+j*.082)+7.6*cos(.0251*x-j*.039)+cos(x*.046)*2.6
   c.lineTo(x,y)
  }
  c.strokeStyle=water;c.lineWidth=j%4===0?1.13:.6;c.stroke()
 }
 c.restore()
 // A few hand-set golden flecks and narrow engraved wisps.
 for(let j=0;j<460;j++){
  const a=r()*tau,u=110+273*r()
  const x=530+1.16*cos(a)*u,y=342+.64*sin(a)*u
  disk(x,y,.18+1.97*r()**3,tone.rim+(r()>.46?'8c':'47'))
 }
 for(let j=0;j<3;j++){
  const x=213+71*j,y=173-19*j
  c.beginPath();c.moveTo(x-68,y)
  c.bezierCurveTo(x-54,y+3,x-7,y-4,x+8,y-2)
  c.bezierCurveTo(x+24,y-1,x+46,y-7,x+75,y-5)
  stroke(tone.rim+'59',.91)
 }
 // Letterpress cartouche, with one worn outer keyline.
 c.strokeStyle=tone.rim+'85';c.lineWidth=.83;c.strokeRect(28,28,1024,664)
 c.strokeStyle=tone.rim+'5d';c.lineWidth=.46;c.strokeRect(32,32,1016,656)
 for(const [x,y] of [[32,32],[1048,32],[1048,688],[32,688]]){
  c.beginPath();c.moveTo(x,y);c.lineTo(x+(x<50?25:-25),y);c.moveTo(x,y);c.lineTo(x,y+(y<50?25:-25))
  stroke(tone.rim,2)
 }
 c.save();c.translate(84,82)
 c.beginPath();c.arc(0,0,15.5,.27*PI,2.05*PI)
 stroke(ink,2.4)
 for(let j=0;j<3;j++){
  c.beginPath();c.moveTo(-15+j*2,-1+j*6)
  c.bezierCurveTo(-3,5+j*5,-3,-12+j*5,7,-5+j*5)
  c.lineTo(15,1+j*5);stroke(ink,1.89)
 }
 c.restore()
 text('游 光    ·    珊 瑚 浅 湾',117,82,'600 18px '+song,ink)
 const title=[...item.common],rows=title.length
 const gap=rows>=6?52:58,x=956,y=107
 title.forEach((s,i)=>text(s,x+tilde(.9),y+gap*i,'bold '+(gap-9)+'px '+brush,ink,'center'))
 const sealY=y+gap*(rows-1)+46
 c.save();c.translate(x,sealY);c.rotate(-.039)
 c.beginPath();c.roundRect(-21,-1,42,67,3.2);c.fillStyle=tone.seal;c.fill()
 c.strokeStyle=tone.seal;c.lineWidth=1.7;c.strokeRect(-23.7,-3.69,47.4,72)
 const pale=night?'#ffe1ae':'#ffedc7'
 text('栖',0,16,'bold 29px '+brush,pale,'center')
 text('岛',0,47,'bold 29px '+brush,pale,'center')
 for(let i=0;i<283;i++){
  c.fillStyle=(r()<.41?tone.paper:tone.seal)+'a8'
  c.fillRect(tilde(21),66*r(),r()*1.81,r()*1.74)
 }
 c.restore()
 c.beginPath();c.moveTo(67,600);c.lineTo(1014,600);stroke(tone.rim+'9d',.72)
 text(item.latin,68,638,item.k>=18?'23px '+song:'italic 27px Georgia,"Times New Roman",serif',ink)
 text(item.code+'    '+tag,624,637,'18px '+song,ink,'center')
 text(date,1012,637,'21px Georgia,serif',ink,'right')
 // Tiny fibres in the sheet remain visible in exported copies.
 for(let i=0;i<12438;i++){
  const x=r()*1080,y=r()*720
  c.fillStyle=(r()<.52?tone.rim:tone.key)+(r()<.9?'12':'18')
  c.fillRect(x,y,.38+5.61*r()**7,.25+.81*r())
 }
 c.restore()
}
export const plateAngle=-.041,centreX=510,centreY=336
// Reflect around the rotated subject in paper space. Applying this twice
// gives the original point. Keep brush marks at their source resolution.
export function mirror(x:number,y:number){
 const c=cos(plateAngle),s=sin(plateAngle)
 const d=2*((x-centreX)*c+(y-centreY)*s)
 return [x-c*d,y-s*d]
}
export function plateRect(model:Pick<Block,'w'|'h'>){
 const s=min(725/model.w,452/model.h)
 const w=s*model.w,h=s*model.h
 return {x:centreX-w/2,y:centreY-h/2,w,h}
}
