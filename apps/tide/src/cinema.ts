import * as T from 'three'
import {pursuit,duration} from './pursuit.ts'
import {nursery,stagger} from './nursery.ts'
import {sampleFilm,type Film} from './story.ts'
import {species} from './fish.ts'
import {larvalAge,earlyCaption} from './fry.ts'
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
 let focus=0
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
 let dragging=false
 slider.onpointerdown=e=>{
  dragging=true;auto=playing;set(false)
  slider.setPointerCapture(e.pointerId)
 }
 slider.oninput=()=>{s=Number(slider.value);set(false)}
 slider.onpointerup=()=>{
  s=Number(slider.value);dragging=false
  if(auto&&s<length)set(true)
  auto=false
 }
 slider.onpointercancel=()=>{dragging=auto=false}
 slider.onlostpointercapture=()=>{dragging=auto=false}
 function start(total:number){
  s=0;dragging=auto=false;length=total
  player.hidden=false;document.body.classList.add('watching')
  slider.max=String(total);slider.value='0';slider.style.setProperty('--progress','0%')
  $('chaseTools').hidden=!chase
  const rail=$('fryTools')
  focus=0;rail.hidden=chase;rail.replaceChildren()
  if(!chase){
   const buttons=[0,...item.young.map(v=>v.id)]
   for(const id of buttons){
    const b=document.createElement('button')
    b.textContent=id?'#'+id:'同窝'
    b.setAttribute('aria-pressed',String(id===0))
    b.onclick=()=>{
     focus=id
     Array.from(rail.children).forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
    }
    rail.append(b)
   }
  }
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
  if(!dragging&&Math.abs(Number(slider.value)-s)>=.004)slider.value=String(s)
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
  // The film follows the actual poses, even during the second hatch.
  // Before emergence, the selected fish is still inside its own shell.
  const selected=item.young.filter(f=>focus===0||f.id===focus)
  const siblings=n.count
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity,extent=0
  const hatch=smooth((s-9.56)/2.11)
  for(const kid of selected){
   const i=kid.id%2
   const head=stage.position({type:'young',id:kid.id})
   const x0=n.x+(i-(siblings-1)*.5)*13.4,y0=n.y-4+2*i
   const a=head?.visible?smooth((at-n.hatch-stagger*i+.019)/.66):0
   const x=a?x0+(head.x-x0)*a:x0
   const y=a?y0+(head.y-y0)*a:y0
   const len=a?18+(head.length-18)*a:18
   left=Math.min(left,x-.55*len);right=Math.max(right,x+.55*len)
   top=Math.min(top,y-.53*len);bottom=Math.max(bottom,y+.53*len)
   extent=Math.max(extent,len)
  }
  const close=focus>0
  const dw=right-left,dh=bottom-top
  const w=Math.max(close?43:73,dw+(close?.61:.79)*extent)+16*(1-smooth(s/7))
  const h=Math.max(close?29:37,dh+extent*(close?.19:.27))+(close?6:11)*(1-smooth(s/7))
  const room=Math.max(.41,Math.min(.71,1-232/height))
  const z=Math.max(1,Math.min(24,width/(scale*w),height*room/(scale*h)))
  const y=(top+bottom)*.5+Math.min(39,height*(width<=450?.011:.047))/(z*scale)
  const age=larvalAge(selected[0],at)
  const tip=s<8?'随孵化进度重现，留意膜内逐渐变深的眼点。':
   s<10?'卵膜轻轻震动，卷着的尾端开始松开。':
   s<14&&siblings>1?'两尾错开约一秒破膜。试着单独跟一尾。':
   earlyCaption(age)
  put('filmHint',tip)
  return {x:(left+right)*.5,y:y+1.4*(1-hatch),z}
 }
 return {get active(){return !!stage},get chasing(){return chase},open,openChase,end,draw,toggle,
  get filename(){return chase?'一尾之距-'+s.toFixed(1)+'s':(item.preview?'孵化预演':'成长回看')+'-第'+item.nest.id+'窝-'+s.toFixed(1)+'s'}}
}
