import * as T from 'three'
import {pursuit,duration} from './pursuit.ts'
import {nursery} from './nursery.ts'
import {sampleFilm,type Film} from './story.ts'
import {species} from './fish.ts'
import {clockCN} from './sky.ts'
const $=(id:string)=>document.getElementById(id)!
const smooth=(x:number)=>{const t=Math.min(1,Math.max(0,x));return t*t*(3-2*t)}
const pad=(v:number)=>String(Math.floor(v)).padStart(2,'0')
const put=(id:string,value:string)=>{if($(id).textContent!==value)$(id).textContent=value}
export function cinema(scene,light,close,photo){
 const player=$('cinema'),slider=$('seek') as HTMLInputElement
 const group=new T.Group()
 const clock={value:0}
 const play=$('play')
 let item:Film,stage=null,playing=false,s=0,auto=false,chase=false,length=0
 const set=(on:boolean)=>{
  playing=on
  play.setAttribute('aria-label',playing?'暂停':s>=length?'重新播放':'播放')
  $('playIcon').setAttribute('d',playing?'M8 5v14m8-14v14':'M7 4l12 8-12 8Z')
 }
 function toggle(){
  if(s>=length)s=0
  set(!playing)
 }
 play.onclick=toggle
 $('photo').appendChild($('snapshot').firstElementChild!.cloneNode(true))
 $('photo').onclick=photo
 $('exitFilm').onclick=()=>close(true)
 $('backLive').onclick=()=>close(false)
 slider.onpointerdown=()=>{auto=playing;set(false)}
 slider.oninput=()=>{s=Number(slider.value);set(false)}
 slider.onpointerup=()=>{if(auto&&s<length)set(true);auto=false}
 slider.onpointercancel=()=>{auto=false}
 function start(total:number){
  s=0;auto=false;length=total
  player.hidden=false;document.body.classList.add('watching')
  slider.max=String(total);slider.value='0';slider.style.setProperty('--progress','0%')
  $('chaseTools').hidden=!chase
  set(true);play.focus({preventScroll:true})
 }
 $('showWide').onclick=()=>{if(chase)$('showWide').setAttribute('aria-pressed',String(stage.toggleAngle()))}
 $('showTrails').onclick=()=>{if(chase)$('showTrails').setAttribute('aria-pressed',String(stage.toggleTrail()))}
 function openChase(web){
  chase=true;stage=pursuit(group,light,web);scene.add(group)
  $('filmTitle').textContent='银鳞水道 · 一尾之距'
  $('filmType').textContent='追逐慢镜　/　模拟画面'
  $('showWide').setAttribute('aria-pressed','false')
  $('showTrails').setAttribute('aria-pressed','false')
  start(duration)
 }
 function open(f:Film,data){
  item=f;chase=false
  const n=f.nest
  stage=nursery(group,clock,light)
  stage.update({nests:[n],young:f.young,now:n.laid},data)
  scene.add(group)
  $('filmTitle').textContent=(n.k===2?'小丑鱼':species[n.k][0])+' · 第 '+n.id+' 窝'
  $('filmType').textContent=f.preview?'孵化预演　/　模拟画面':'成长回看　/　根据记录重现'
  $('filmHint').textContent=f.preview?'仅在当前页面预演，鱼缸按上海时间运行':'重现生长过程，鱼缸继续运行'
  start(f.length)
 }
 function end(){
  if(!stage)return
  stage.dispose();scene.remove(group);stage=null;chase=false
  player.hidden=true;document.body.classList.remove('watching')
 }
 function draw(dt:number,width:number,height:number,scale:number){
  if(playing)s=Math.min(s+dt,length)
  if(playing&&s>=length)set(false)
  put('filmLength',pad(s)+' / '+pad(length)+'s')
  slider.value=String(s)
  slider.style.setProperty('--progress',(s/length*100).toFixed(2)+'%')
  clock.value=s
  if(chase){
   const f=stage.frame(s,width,height,scale)
   put('filmPhase',f.phase);put('filmDate',f.caption);put('filmHint',f.note)
   return f
  }
  const {at,phase,progress}=sampleFilm(item,s),n=item.nest
  const day=new Date((at+28800)*1000).toISOString().slice(5,10).replace('-','/')
  const label=at<n.hatch?(s<8?'孵化 '+Math.floor(progress*100)+'%':'破壳前 '+Math.ceil(n.hatch-at)+' 秒'):
   at-n.hatch<60?'出生 '+Math.floor(at-n.hatch)+' 秒':at-n.hatch<3600?'出生 '+Math.floor((at-n.hatch)/60)+' 分钟':at-n.hatch<86400?'出生 '+Math.floor((at-n.hatch)/3600)+' 小时':'出生 '+Math.floor((at-n.hatch)/86400)+' 天'
  put('filmDate',day+' '+clockCN(at)+' · '+label)
  put('filmPhase',phase)
  stage.animate(s*15,null,at)
  // Keep the shell large enough to see the eyes before both fry move away.
  const emerge=smooth((s-9.8)/5.5)
  const grow=smooth((s-21)/9)
  const w=102-19*smooth(s/8)+emerge*133+grow*292
  const h=86-17*smooth(s/8)+emerge*103+grow*160
  const z=Math.max(1,Math.min(13,width/(scale*w),height/(scale*h*1.38)))
  return {x:n.x,y:n.y-4-31*emerge-34*grow+Math.min(28,height*.046)/(z*scale),z}
 }
 return {get active(){return !!stage},get chasing(){return chase},open,openChase,end,draw,toggle,
  get filename(){return chase?'一尾之距-'+s.toFixed(1)+'s':(item.preview?'孵化预演':'成长回看')+'-第'+item.nest.id+'窝-'+s.toFixed(1)+'s'}}
}
