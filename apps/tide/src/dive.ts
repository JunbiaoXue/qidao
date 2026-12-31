import type * as T from 'three'
import {diveItem,diveLink,diveNames,diveStops,type Stop} from './dive-guide.ts'
import {lifeDial} from './dive-model.ts'
import {diveStage} from './dive-stage.ts'
import {specimen,type Specimen} from './print-model.ts'
const $=(id:string)=>document.getElementById('dive'+id)!
const button=(id:string)=>$(id) as HTMLButtonElement
const digits=(n:number)=>String(n).padStart(2,'0')

export function dive(renderer:T.WebGLRenderer,water,animals,wake){
 const box=$('') as HTMLDialogElement,windowPane=$('Glass')
 const select=$('Select') as HTMLSelectElement,dial=$('Dial') as HTMLInputElement
 const focal=Array.from($('Focus').querySelectorAll('button'))
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const speed=[1,.5,.25,.1]
 const fingers=new Map<number,{x:number,y:number}>()
 const hint=$('Notice')
 let timer,stage:ReturnType<typeof diveStage>|undefined
 let back:HTMLElement|null=null
 let subject:Specimen,turns:Stop[]=[],roster:Specimen[]=[]
 let spot=0,slot=0,rate=0,night=0,paused=false,clean=false
 let growth:ReturnType<typeof lifeDial>,early=false,saving=false
 function message(text:string){
  hint.textContent=text;hint.hidden=false;clearTimeout(timer)
  timer=setTimeout(()=>{hint.hidden=true},2450)
 }
 function chosen(index:number,instant=false){
  spot=index
  const s=turns[spot]
  focal.forEach((b,i)=>{
   b.textContent=turns[i].title
   b.setAttribute('aria-pressed',String(spot===i))
  })
  $('Story').textContent=s.caption
  stage?.view(s,instant||reduce.matches)
 }
 function time(x:number,initial=false){
  if(!growth)return
  dial.value=String(Math.round(10000*x))
  const atMoment=x===growth.now
  const f=x
  const age=growth.describe(f)
  $('AgeText').textContent=age.text
  dial.setAttribute('aria-valuetext',age.text)
  for(const [id,v] of [['Born',f===0],['Now',atMoment],['Adult',f===growth.adult]] as const)
   $(id).setAttribute('aria-pressed',String(v))
  stage?.setAge(age.at)
  if(early!==age.early||initial){
   early=age.early;turns=diveStops(subject,early);chosen(0,initial)
  }
 }
 function change(i:number){
  slot=(i+roster.length)%roster.length
  subject=roster[slot]
  growth=lifeDial(subject)
  early=!!growth&&growth.now<.5
  turns=diveStops(subject,early)
  stage!.subject(subject,turns[0])
  select.value=String(slot)
  $('Code').textContent=digits(1+slot)+' / '+digits(roster.length)
  $('Title').textContent=subject.common
  $('Latin').textContent=subject.latin
  $('Profile').textContent=subject.k===17?'单体放大示意':subject.k>=18?subject.code:
   subject.code+'　'+(subject.profile?'第 '+subject.profile.generation+' 代'+(growth?' · 入镜时为':' · ')+subject.stage:subject.stage)
  $('Age').hidden=!growth
  if(growth){
   dial.style.setProperty('--then',100*growth.now+'%')
   time(growth.now,true)
  }else chosen(0,true)
 }
 function freeze(on:boolean){
  paused=on
  const el=button('Freeze')
  el.setAttribute('aria-label',on?'继续动作':'暂停动作')
  el.title=el.getAttribute('aria-label')!
  el.querySelector('path')!.setAttribute('d',on?'M7 4v16l12-8Z':'M8 5v14M16 5v14')
 }
 function tone(i:number){
  night=i%3
  const name=['日光','月夜','琥珀'][night],el=$('Moon')
  el.querySelector('span')!.textContent=name
  el.title='当前光线 · '+name+'，点击切换'
  el.dataset.light=String(night)
  stage?.tone([0,-1,1][night])
 }
 function speedTo(i:number){
  rate=i%speed.length
  $('Rate').textContent=speed[rate]+'×'
  $('Rate').title='动作速度 · '+speed[rate]+'×'
 }
 function clearView(show:boolean){
  clean=show
  box.classList.toggle('clean',clean)
  $('Clean').setAttribute('aria-pressed',String(clean))
  windowPane.focus({preventScroll:true})
  if(show)message('轻点任意处，恢复按钮')
  else hint.hidden=true
 }
 function enter(item:Specimen|null){
  if(!item||box.open)return
  back=document.activeElement instanceof HTMLElement?document.activeElement:null
  stage?.dispose()
  stage=diveStage(renderer)
  const data=animals(),w=water()
  const baby=w.life.young.some(y=>y.id===item.id)
  roster=diveNames.map((_,k)=>k===item.k&&!baby?item:diveItem(w,data,k)).filter((a):a is Specimen=>!!a)
  // Use one selected model per kind, retaining the chosen individual for
  // every return. Nursery siblings remain separately selectable.
  for(const kid of w.life.young){
   const little=kid.id===item.id?item:specimen(w,null,{type:'young',id:kid.id},false)
   if(little)roster.push(little)
  }
  select.replaceChildren(...roster.map((s,i)=>{
   const o=document.createElement('option')
   o.textContent=s.common+(s.profile?'　'+s.code+' · '+s.stage:'')
   o.value=String(i);return o
  }))
  change(roster.indexOf(item))
  freeze(reduce.matches);speedTo(0);tone(item.k===17?1:0)
  bodyOn(true)
  box.showModal();clearView(false)
 }
 function bodyOn(on:boolean){
  document.body.classList.toggle('diving',on)
 }
 function leave(){
  if(box.open)return
  clearTimeout(timer);hint.hidden=true
  fingers.clear()
  stage?.dispose();stage=undefined;roster=[]
  bodyOn(false);wake()
  if(back&&back!==document.body&&back.isConnected&&back.getClientRects().length)back.focus({preventScroll:true})
  else document.querySelector<HTMLElement>('#album')?.focus({preventScroll:true})
  back=null
 }
 box.onclose=leave
 box.addEventListener('cancel',e=>{if(clean){e.preventDefault();clearView(false)}})
 button('Exit').onclick=()=>box.close()
 button('Clean').onclick=()=>clearView(!clean)
 button('Prev').onclick=()=>change(slot-1)
 button('Next').onclick=()=>change(slot+1)
 select.onchange=()=>change(Number(select.value))
 focal.forEach((b,i)=>b.onclick=()=>chosen(i))
 button('Freeze').onclick=()=>freeze(!paused)
 button('Rate').onclick=()=>{speedTo(rate+1);freeze(false)}
 button('Moon').onclick=()=>tone(night+1)
 button('In').onclick=()=>stage?.zoom(1.4)
 button('Out').onclick=()=>stage?.zoom(1/1.4)
 button('Reset').onclick=()=>chosen(spot)
 dial.oninput=()=>time(Number(dial.value)/10000)
 button('Born').onclick=()=>time(0)
 button('Now').onclick=()=>{if(growth)time(growth.now)}
 button('Adult').onclick=()=>{if(growth)time(growth.adult)}
 button('Launch').onclick=()=>enter(diveItem(water(),animals(),8))
 button('Photo').onclick=()=>{
  if(!stage||saving)return
  const id=subject.common+'-'+subject.code.replace('#','')
  const then=stage
  saving=button('Photo').disabled=true
  const ended=()=>{saving=button('Photo').disabled=false}
  try{
   const sheet=stage.photograph()
   const extent=sheet.width+' × '+sheet.height
   sheet.toBlob(blob=>{
    ended();sheet.width=sheet.height=1
    if(stage!==then)return
    if(!blob){message('照片未生成，请重试');return}
    const a=document.createElement('a')
    a.href=URL.createObjectURL(blob);a.download='游光-潜镜-'+id+'.png'
    document.body.appendChild(a);a.click();a.remove()
    setTimeout(()=>URL.revokeObjectURL(a.href),60000)
    message('已拍下　'+extent)
   },'image/png')
  }catch{ended();message('照片未生成，请试试较低画质或换个浏览器')}
 }
 let travel=0
 const dist=()=>{
  const [a,b]=fingers.values()
  return Math.hypot(a.x-b.x,a.y-b.y)
 }
 windowPane.onpointerdown=e=>{
  if(e.button!==0||fingers.size>=2)return
  windowPane.setPointerCapture(e.pointerId)
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  travel=fingers.size===1?0:9
 }
 windowPane.onpointermove=e=>{
  const p=fingers.get(e.pointerId)
  if(!p||!stage)return
  const before=fingers.size>1?dist():0
  const dx=e.clientX-p.x,dy=e.clientY-p.y
  p.x+=dx;p.y+=dy;travel+=Math.hypot(dx,dy)
  if(fingers.size>1){if(before>4)stage.zoom(dist()/before);return}
  const unit=Math.PI/Math.max(215,Math.min(472,innerWidth*.74,innerHeight*.7))
  stage.move(dx*unit,dy*unit)
 }
 windowPane.onpointerup=e=>{
  if(!fingers.delete(e.pointerId)||travel>=6)return
  if(clean)clearView(false)
  else if(subject.k===17){
   if(paused)message('已暂停 · 恢复动作后再轻点')
   else stage?.pulse()
  }
 }
 windowPane.onlostpointercapture=windowPane.onpointercancel=e=>{fingers.delete(e.pointerId)}
 windowPane.ondblclick=()=>chosen(spot)
 windowPane.addEventListener('wheel',e=>{
  e.preventDefault()
  stage?.zoom(Math.exp(-.00194*e.deltaY*(e.deltaMode===1?14:1)))
 },{passive:false})
 box.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.metaKey||e.altKey||e.ctrlKey||e.target===select||e.target===dial)return
  const key=e.key.toLowerCase()
  if(key==='h'){clearView(!clean);return}
  if(key===' '&&e.target instanceof HTMLButtonElement)return
  if(key===' ')freeze(!paused)
  else if(key==='arrowleft')stage?.move(-.25,0)
  else if(key==='arrowright')stage?.move(.25,0)
  else if(key==='arrowup')stage?.move(0,-.197)
  else if(key==='arrowdown')stage?.move(0,.197)
  else if(key==='='||key==='+')stage?.zoom(1.27)
  else if(key==='-')stage?.zoom(1/1.27)
  else if(key==='0')chosen(0)
  else return
  e.preventDefault()
 })
 return {
  get active(){return box.open},
  open(fish,target,shoal){enter(specimen(water(),fish,target,shoal))},
  launch(s:string){
   const item=diveLink(s,water(),animals())
   if(item)enter(item)
   return !!item
  },
  draw(dt:number){stage?.draw(dt,paused?0:speed[rate])}
 }
}
