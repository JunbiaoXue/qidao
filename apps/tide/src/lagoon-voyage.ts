import * as T from 'three'
import {instruments,icon} from './lagoon-console.ts'
import {lagoonScene,landing,type Shot} from './lagoon-stage.ts'
import {occupants,pickMark,dedupe,approach,type Mark} from './lagoon-point.ts'
import {scenes,openingAt,reelAt,tourLength,bathymetry} from './lagoon-pilot.ts'
import {cradleSite} from './lagoon-young.ts'
import type {Catch,LagoonWater} from './lagoon-cast.ts'
import {limit,type Triple} from './lagoon-shape.ts'
import {families} from './story.ts'
import {species} from './fish.ts'
import {reefGuide} from './fauna.ts'
import {earlyCaption,larvalAge} from './fry.ts'

const {max,min,hypot,sin,cos,atan2,asin,atan,PI,tan,exp}=Math
const label=(s:number)=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0')
const num=(id:number)=>id<0?'外礁 '+(-id):'#'+String(id).padStart(3,'0')
const clockOf=(t:number)=>new Date((t+28800)*1000).toISOString().slice(5,16).replace('-',' 月 ').replace('T',' 日 ')
const triple=(v:T.Vector3)=>v.toArray() as Triple
const day=(t:number)=>Math.floor(t/86400)
const actions=['读水纹','掠过珊瑚','绕着海葵','转身','觅食','小群巡游','穿过礁枝','随群游动','舒张','滑行','波动胸鳍','轻摆背鳍','伸展腕足','挥动触须','背壳行走','沿沙面移动','触手随流','浮游','沿鱼群边缘','结群']
type System={
 water:()=>LagoonWater,animals:()=>Catch[],wake:()=>void,exit:()=>void,
 inspect:(ref:string)=>void,album:(id:number)=>void,sound:()=>boolean,
 toggleSound:()=>void,report:(s:string)=>void,online:()=>boolean
}
type Model=ReturnType<typeof lagoonScene>
type Kind='tour'|'free'|'watch'|'family'
type Tray='spots'|'list'|'nests'|'help'
const V=T.Vector3
const description=(k:number)=>k<9?species[k]?.[2]:k<18?reefGuide[k-9]?.[2]:k===18?'蓝背、银腹，金色条纹接到叉尾。它只追逐银鳞鱼群。':'遇到猎鱼时，鱼群向两侧分流，再从后方合拢。'
const explanatory=[
 ['环顾四周','在画面上拖动，滚轮或双指调焦。点鱼或鱼卵跟拍，再点空白回到水中。'],
 ['自己游','按住左下角的方向盘游动，旁边的按钮控制深浅。键盘用 W A S D 移动，R 上浮，F 下潜，方向键转头。'],
 ['水下摄影','空格暂停，H 隐藏按钮，P 拍照。照片没有界面，长边最多 3840 像素。'],
 ['这片浅湾','住客身份、体色、亲缘和育幼进度来自游光。水下地形、尺度和游动路线为观赏重建。猎鱼与银鳞鱼属于模拟种群。'],
 ['独立的镜头','调速、暂停、月色和导览只改变这个视角。不会加速孵化、改变水质或增加捕食记录。']
]
export function voyage(renderer:T.WebGLRenderer,sys:System){
 const {box,btn,one,pane,strip}=instruments()
 const card=one('.aCard'),shade=one('.aShade'),panel=one('.aBody')
 const msg=one('.aFlash'),hint=one('.aHint'),veil=one('.aVeil')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const buffer=new T.Vector2()
 const keys=new Set<string>()
 const fingers=new Map<number,{x:number,y:number}>()
 const drive=new T.Vector2()
 const eye=new V(),aim=new V(),axis=new V(),arm=new V(),temp=new V()
 let yaw=0,pitch=0,fov=54,zoom=1,level=0
 let mode:Kind='free',tray:Tray|null=null
 let t=.636,position=0,scene=-1,paused=false,rate=1,night=0,nightOverride:number|null=null
 let stage:Model|null=null,grid:ReturnType<typeof bathymetry>|null=null
 let marks:Mark[]=[],choices:Mark[]=[],picked:Mark|null=null
 let observer:HTMLElement|null=null
 let noteTimer:number,howTimer:number
 let changed=true,saving=false,clean=false,closing=false,first=true
 let stamp='',stampCard='',family=0
 let source:LagoonWater,lastRows:ReturnType<typeof families>=[]
 let onExit:(()=>void)|undefined
 let drag=false,pressed:string|null=null,lastShot:Shot=landing
 const put=(q:string,s:string)=>{const e=one(q);if(e.textContent!==s)e.textContent=s}
 function say(text:string){
  msg.textContent=text;msg.hidden=false
  clearTimeout(noteTimer);noteTimer=window.setTimeout(()=>msg.hidden=true,2840)
 }
 function how(text:string){
  hint.hidden=false;hint.textContent=text
  clearTimeout(howTimer);howTimer=window.setTimeout(()=>hint.hidden=true,5470)
 }
 function hide(on:boolean){
  box.classList.toggle('aBare',clean=on)
  changed=true
  btn('hide').setAttribute('aria-pressed',String(on))
  if(on){hint.hidden=true;say('轻点画面或按 H 恢复')}
  pane.focus({preventScroll:true})
 }
 function key(id:string,key:Parameters<typeof icon>[0],title:string){
  const el=btn(id)
  if(el.title===title)return
  el.innerHTML=icon(key);el.title=title;el.setAttribute('aria-label',title)
 }
 function switches(){
  const audio=sys.sound()
  key('audio',audio?'audio':'silent',audio?'关闭水下声音':'开启水下声音')
  btn('audio').setAttribute('aria-pressed',String(audio))
  key('tone',night>.51?'sun':'moon',night>.51?'切换到日光':'切换到月色')
  key('pause',paused?'play':'pause',paused?mode==='tour'&&position>=tourLength?'重播导览':'继续播放':'暂停画面')
  btn('rate').textContent=rate+'×'
 }
 function freeze(on:boolean){
  if(!on&&mode==='tour'&&position>=tourLength)jump(0)
  paused=on;switches();changed=true
 }
 function layout(){
  box.dataset.mode=mode
  const guided=mode==='tour'
  card.hidden=mode!=='watch'&&mode!=='family'
  one('.aTimeline').hidden=one('.aStory').hidden=btn('prev').hidden=btn('next').hidden=!guided
  btn('sail').hidden=mode==='free';btn('reel').hidden=guided
  one('.aFins').hidden=mode!=='free'
  one('.aTag').hidden=guided
  one('.aGears').hidden=guided
  hint.hidden=true
  if(!guided)veil.style.opacity='0'
  scene=-1;stampCard='';changed=true;switches()
 }
 function story(){
  const clip=reelAt(position)
  const {segment:r,index:i,clock,shot}=clip
  t=clock;night=nightOverride??clip.night
  if(i!==scene){
   scene=i
   put('.aStory small',String(i+1).padStart(2,'0')+'  /  12　'+r.name)
   put('.aStory strong',r.line)
   put('.aStory p',r.voice)
  }
  strip.value=String(position)
  strip.setAttribute('aria-valuetext',label(position)+' · '+r.name)
  put('.aTimeline time',label(position))
  strip.style.setProperty('--play',100*position/tourLength+'%')
  veil.style.opacity=String(clip.veil*.926)
  return shot
 }
 function jump(q:number){
  if(mode!=='tour'){mode='tour';picked=null;family=0;nightOverride=null;rate=1;layout()}
  zoom=1;position=limit(q,0,tourLength)
  story();changed=true
 }
 function steer(p:Shot){
  eye.fromArray(p.eye);aim.fromArray(p.to)
  axis.subVectors(aim,eye).normalize()
  yaw=atan2(axis.x,-axis.z);pitch=asin(limit(axis.y,-1,1))
  fov=p.fov;zoom=1
 }
 function sail(s=lastShot){
  mode='free';family=0;picked=null;nightOverride=null
  steer(s);layout()
  how('拖动环顾　·　轻点跟拍　·　方向盘或 WASD 游动')
  pane.focus({preventScroll:true})
 }
 function go(index:number){
  const r=scenes[index],f=index===0?0:.317
  t=r.t+f*r.rate*r.seconds
  night=r.night
  sail(r.shot(f,t))
 }
 function watch(mark:Mark){
  if(mark.ref.startsWith('egg-')&&mark.nest){atNest(mark.nest);return}
  const canonical=mark.ref==='school'?choices.find(c=>c.ref==='school')||mark:mark
  picked=canonical;mode='watch';family=mark.nest??0
  const seat=approach(canonical)
  if(canonical.item.k<8&&canonical.center.x>1.16)seat.x=-.56*seat.z
  if(canonical.item.k<8&&canonical.center.x< -1.16)seat.x=.55*seat.z
  arm.copy(seat)
  level=seat.length();yaw=atan2(seat.x,seat.z);pitch=asin(seat.y/level)
  fov=canonical.item.k===19?54:canonical.item.k===8?49:39.6
  if(canonical.item.k===19)level=1.698
  zoom=1;layout();pane.focus({preventScroll:true})
  about()
 }
 function about(){
  if(!picked||mode!=='watch')return
  const m=picked.item,k=m.k
  const part=m.profile
  put('.aCard small',m.code+'　·　'+m.stage)
  put('.aCard h2',m.common)
  put('.aCard em',m.latin)
  let copy=description(k)
  const f=source.life.young.find(f=>f.id===m.id)
  if(f)copy=earlyCaption(larvalAge(f,source.life.now))
  put('.aCard p',copy)
  const line=part?'第 '+part.generation+' 代　·　'+part.sex+'　·　'+max(0,day(m.now-part.born))+' 日龄':k>=18?'没有个体编号　·　镜头重建':actions[k]+'　·　浅湾常驻'
  put('.aLine',line)
  btn('family').hidden=!family
  btn('peer').hidden=false;btn('detail').hidden=false
  put('[data-reef=detail] span','潜镜');btn('detail').setAttribute('aria-label','打开潜镜')
  put('[data-reef=peer] span','下一位')
  btn('peer').setAttribute('aria-label','换一位住客')
  btn('back').setAttribute('aria-label','结束跟拍')
 }
 function atNest(id:number){
  const f=lastRows.find(v=>v.id===id)
  if(!f){say('这窝小鱼已离开育幼区');return}
  const c=new V(...cradleSite(f.k,f.mother))
  const baby=!!f.kids.length
  aim.copy(c);if(baby)aim.y+=.125
  const dir=-Math.sign(c.x)
  arm.set(...(baby?[dir*.584,.241,.38]:[dir*.283,.096,.162]) as Triple)
  level=arm.length();yaw=atan2(arm.x,arm.z);pitch=asin(arm.y/level)
  mode='family';family=id;fov=baby?46:34;zoom=1;picked=null
  layout();pane.focus({preventScroll:true});nestCard()
 }
 function nestCard(){
  const f=lastRows.find(v=>v.id===family)
  if(!f)return
  const a=f.nest,b=f.kids[0],p=a||b
  const key=family+'/'+source.life.now
  if(stampCard===key)return
  stampCard=key
  const familyName='第 '+family+' 窝'
  put('.aCard small',familyName+'　·　'+(a?source.life.now<a.laid?'结对中':'孵化中':'育幼中'))
  put('.aCard h2',species[f.k][0])
  put('.aCard em',p.kin?'母鱼 '+num(p.kin.mother.uid)+'　/　父鱼 '+num(p.kin.father.uid):'育幼区')
  put('.aCard p',a?source.life.now<a.laid?'亲鱼刚刚结对，卵还没有出现。':a.count+' 枚卵，预计 '+clockOf(a.hatch)+' 孵化。':f.kids.length+' 尾小鱼，'+clockOf(b.born)+' 孵化。')
  const delta=a?max(0,a.hatch-source.life.now):0
  put('.aLine',a?'距预计孵化 '+Math.floor(delta/3600)+' 小时 '+Math.floor(delta%3600/60)+' 分':f.kids.map(q=>num(q.id)).join('　·　'))
  btn('family').hidden=true
  btn('detail').hidden=false;btn('peer').hidden=!b&&lastRows.length<2
  put('[data-reef=detail] span','浅湾相册');btn('detail').setAttribute('aria-label','回浅湾查看这一窝')
  put('[data-reef=peer] span',b?'跟拍仔鱼':'下一窝')
  btn('peer').setAttribute('aria-label',b?'跟拍这窝小鱼':'下一窝')
  btn('back').setAttribute('aria-label','离开育幼区')
 }
 function restock(){
  const live=sys.water()
  if(!stage||!live?.life||live===source&&stamp)return
  const old=source
  source=live
  const life=source.life
  const key=[Math.floor(life.now/120),life.serial,life.hatched,life.departed,
   life.succession?.deaths,...life.nests.map(a=>a.id*2+Number(a.laid<=life.now))].join('/')
  if(stamp!==key){
   stamp=key
   const older=picked?.ref
   stage.stock(live,sys.animals())
   marks=occupants(stage,source,sys.animals());choices=dedupe(marks)
   lastRows=families(life).filter(f=>f.nest||life.young.some(k=>k.nest===f.id))
   if(old&&mode==='watch'&&older){
    const found=choices.find(m=>m.ref===older)
    if(found){picked=found;about()}
    else{sail();say('这位住客已离开镜头')}
   }
   if(old&&mode==='family'){
    const f=lastRows.find(q=>q.id===family)
    if(!f){sail();say('这窝小鱼已离开育幼区')}
    else if(f.kids.length&&old.life.nests.some(p=>p.id===family)){atNest(family);say('这窝小鱼刚刚孵化了')}
   }
   changed=true
  }
  if(mode==='family')nestCard()
 }
 function cleanup(){
  keys.clear();drive.set(0,0);fingers.clear();pressed=null;drag=false
  one('.aStick i').style.transform=''
 }
 function endTray(){
  shade.hidden=true;tray=null;pane.focus({preventScroll:true});changed=true
 }
 function show(which:Tray){
  cleanup();hint.hidden=true;tray=which
  shade.hidden=false
  one('.aSwitch').hidden=which==='help'
  put('.aPanel h2',which==='help'?'如何下潜':which==='spots'?'珊瑚浅湾':which==='nests'?'育幼区':'浅湾住客')
  for(const [id,k] of [['spots','spots'],['list','list'],['nests','nests']])btn(id).setAttribute('aria-pressed',String(which===k))
  panel.replaceChildren();panel.dataset.view=which
  function row(label:string,name:string,info:string,cb?:()=>void){
   const el=document.createElement(cb?'button':'div')
   const small=document.createElement('small'),bold=document.createElement('b'),extra=document.createElement('span')
   small.textContent=label;bold.textContent=name;extra.textContent=info
   el.append(small,bold,extra)
   if(cb)el.onclick=()=>{endTray();cb()}
   panel.append(el)
  }
  if(which==='spots'){
   row('02:16','完整导览','跟着镜头穿过十二处潜点',()=>{jump(0);freeze(false)})
   scenes.forEach((s,i)=>row(String(i+1).padStart(2,'0'),s.name,s.line,()=>go(i)))
  }else if(which==='list'){
   const order=[...choices].filter(v=>!v.ref.startsWith('egg-')).sort((a,b)=>b.item.k-a.item.k)
   for(const m of order)row(m.item.code,m.item.common,m.item.stage+(m.nest?' · 第 '+m.nest+' 窝':''),()=>watch(m))
  }else if(which==='nests'){
   if(!lastRows.length)row('浅湾','育幼区暂时空着','有新的家庭入住后，它们会出现在这里。')
   for(const f of lastRows){
    const n=f.nest,k=f.kids[0]
    const info=n?n.laid>source.life.now?'刚刚结对':n.count+' 枚卵 · 预计 '+clockOf(n.hatch)+' 孵化':
     f.kids.length+' 尾 · '+clockOf(k.born)+' 孵化'
    row('第 '+f.id+' 窝',species[f.k][0],info,()=>atNest(f.id))
   }
  }else explanatory.forEach(([a,b])=>row('',a,b))
  panel.scrollTop=0;btn('close').focus({preventScroll:true})
 }
 function next(){
  if(mode==='family'){
   const f=lastRows.find(q=>q.id===family)
   const baby=f?.kids[0]
   const subject=baby&&choices.find(m=>m.item.id===baby.id)
   if(subject)watch(subject)
   else if(f)atNest(lastRows[(lastRows.indexOf(f)+1)%lastRows.length].id)
  }else if(picked){
   const lineup=choices.filter(m=>!m.ref.startsWith('egg-'))
   if(lineup.length)watch(lineup[(lineup.indexOf(picked)+1)%lineup.length])
  }
 }
 function scale(v:number){
  if(mode==='tour')sail(lastShot)
  zoom=limit(zoom*v,.641,4.2);changed=true
 }
 function view(dt:number){
  if(mode==='tour')return story()
  const axisKeys=(a:string,b:string)=>Number(keys.has(a))-Number(keys.has(b))
  yaw+=axisKeys('arrowright','arrowleft')*dt*1.37
  pitch=limit(pitch+axisKeys('arrowup','arrowdown')*dt*.916,-1.413,1.413)
  const h=cos(pitch),x=sin(yaw),z=cos(yaw)
  let lens=fov
  if(mode==='free'){
   axis.set(x*h,sin(pitch),-z*h);arm.set(z,0,x)
   const spd=(keys.has('shift')?2.427:1.09)*dt
   temp.copy(axis).multiplyScalar(axisKeys('w','s')-drive.y).addScaledVector(arm,axisKeys('d','a')+drive.x)
   temp.y+=axisKeys('r','f')+Number(pressed==='rise')-Number(pressed==='sink')
   if(temp.lengthSq()>0&&grid){
    temp.clampLength(0,1).multiplyScalar(spd)
    grid.walk(eye,temp);changed=true
   }
   aim.copy(eye).add(axis)
  }else{
   if(mode==='watch'&&picked){
    aim.copy(picked.center)
    if(picked.item.k===8)aim.y-=.11
   }
   arm.set(x*h,sin(pitch),z*h).multiplyScalar(level)
   const n=mode==='family'&&!drag?level:grid?.follow(aim,arm)??level
   if(mode==='watch'&&n<level*.72&&!drag){
    // Prefer a clear line of sight over an excursion through a reef wall.
    const option=new V(arm.x*.4,level*.93,arm.z*.68).setLength(level)
    if(grid!.follow(aim,option)>n+.24*level)arm.copy(option)
   }
   const free=mode==='family'&&!drag?level:grid?.follow(aim,arm)??level
   const desired=max(free,min(.127,level*.82))
   arm.setLength(min(level,desired))
   eye.copy(aim).add(arm);eye.y=limit(eye.y,.062,6.413)
   lens=limit(fov*level/max(.077,eye.distanceTo(aim)),fov,76)
  }
  put('.aScale',(Math.round(zoom*10)/10)+'×')
  return {eye:triple(eye),to:triple(aim),fov:limit(lens/zoom,11,89)}
 }
 function orient(s:Shot,w:number,h:number):Shot{
  const ratio=w/h,portrait=ratio<1.15
  let lens=s.fov
  if(portrait||mode==='family'||mode==='watch'){
   const family=mode==='family',follow=mode==='watch'
   const minWidth=mode==='tour'&&[0,6,9,11].includes(scene)?1.05:family?1.237:mode==='free'?.776:1.012
   // Frame the whole subject in the clear space next to the index card.
   const gap=(family||follow)&&innerWidth>595?min(.46,(family?328:359)/innerWidth):0
   const boost=max(1,min(3.29,minWidth/(ratio*(1-gap))))
   lens=min(104,360/PI*atan(boost*tan(PI*lens/360)))
  }
  return {...s,fov:lens}
 }
 function paint(s:Shot,w:number,h:number,photo=false){
  if(!stage)return
  stage.pose(orient(s,w,h),w,h)
  if(!photo&&!clean&&(mode==='watch'||mode==='family')){
   // Shift the lens instead of moving the camera through neighbouring coral.
   // Ray picking, depth and lighting share the same projection.
   const camera=stage.camera
   if(innerWidth>595)camera.projectionMatrix.elements[8]-=min(.38,258/innerWidth)
   else camera.projectionMatrix.elements[9]-=.119
   camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  }
  stage.render(t,w,h,night)
 }
 let markTime=0,lastWidth=0,lastHeight=0,streaming=true
 function draw(dt:number){
  if(!stage)return
  renderer.getDrawingBufferSize(buffer)
  const w=buffer.x,h=buffer.y
  if(!w||!h)return
  if(streaming!==sys.online()){
   streaming=!streaming
   say(streaming?'已重新连上浅湾':'正在重连，暂用上次的浅湾记录')
  }
  if(lastWidth!==w||lastHeight!==h){lastWidth=w;lastHeight=h;changed=true}
  restock()
  if(tray&&!changed)return
  if((paused||tray)&&!changed&&!keys.size&&!pressed&&!drive.lengthSq())return
  const elapsed=paused||tray?0:dt*rate
  if(mode==='tour'){
   position=min(tourLength,position+elapsed)
   if(position===tourLength&&!paused){freeze(true);say('导览结束。可以自己游，或重新出发。')}
  }else t+=elapsed
  if(mode==='watch')stage.arrange(t,h)
  lastShot=view(dt)
  paint(lastShot,w,h)
  changed=false
  if(mode!=='tour'){
   put('.aTag span',mode==='family'?'育幼区':mode==='watch'?'跟拍中':'自由潜')
   put('.aTag small',Math.max(.1,6.6-lastShot.eye[1]).toFixed(1)+' m')
  }
  if(markTime<=0||first||paused){switches();markTime=.381;first=false}
  markTime-=dt
 }
 function picture(){
  if(saving||!stage)return
  const canvas=renderer.domElement,w=renderer.getSize(new T.Vector2()),dpr=renderer.getPixelRatio()
  const edge=min(3840,renderer.capabilities.maxTextureSize,renderer.getContext().getParameter(renderer.getContext().MAX_RENDERBUFFER_SIZE))
  const a=Math.round(w.x*edge/max(w.x,w.y)),b=Math.round(w.y*edge/max(w.x,w.y))
  const filename='游光-礁林之间-'+(mode==='tour'?scenes[scene]?.name:mode==='family'?'第'+family+'窝':picked?.item.common||'自由潜')+'-'+Math.round(t*1000)+'.png'
  saving=true;say('正在冲印照片…')
  try{
   renderer.setDrawingBufferSize(a,b,1)
   paint(lastShot,a,b,true)
   canvas.toBlob(blob=>{
    saving=false
    if(!blob){say('照片未生成，请再试一次');return}
    const url=URL.createObjectURL(blob),link=document.createElement('a')
    link.href=url;link.download=filename;document.body.append(link);link.click();link.remove()
    setTimeout(()=>URL.revokeObjectURL(url),30000)
    if(box.open)say('已生成 '+a+' × '+b+' 的无界面照片')
   },'image/png')
  }catch{saving=false;say('照片未生成，请稍后重试')}
  finally{
   renderer.setDrawingBufferSize(w.x,w.y,dpr);changed=true
   renderer.getDrawingBufferSize(buffer)
   if(buffer.x&&buffer.y)paint(lastShot,buffer.x,buffer.y)
  }
 }
 function leave(cb?:()=>void){
  if(!box.open)return
  onExit=cb;closing=true;box.close()
 }
 box.onclose=()=>{
  cleanup()
  clearTimeout(noteTimer);clearTimeout(howTimer)
  msg.hidden=hint.hidden=true;shade.hidden=true;tray=null;stamp=''
  document.body.classList.remove('snorkel')
  stage?.dispose();stage=null;grid=null;marks=[];choices=[];lastRows=[];picked=null
  first=true;closing=false;sys.exit()
  if(observer?.isConnected&&observer.getClientRects().length)observer.focus({preventScroll:true})
  observer=null
  const cb=onExit;onExit=undefined
  cb?.();sys.wake()
 }
 box.oncancel=e=>{
  e.preventDefault()
  if(tray)endTray()
  else if(clean)hide(false)
  else if(picked||mode==='family')sail()
  else leave()
 }
 function launch(route='swim'){
  if(box.open||closing||!sys.water()?.life)return false
  const chosen=scenes.findIndex(s=>s.key===route)
  if(chosen<0&&!['swim','tour','nests','family'].includes(route)&&!/^nest-[1-9]\d{0,10}$/.test(route))return false
  observer=document.activeElement instanceof HTMLElement?document.activeElement:null
  try{
   const mobile=innerWidth<626||renderer.capabilities.maxTextureSize<5192
   stage=lagoonScene(renderer,mobile)
   grid=bathymetry(stage.chunks)
   mode='free';picked=null;family=0;night=0;zoom=1;rate=1;position=0;nightOverride=null
   document.body.classList.add('snorkel')
   box.showModal()
   streaming=sys.online()
   restock();hide(false)
   paused=reduce.matches&&route!=='tour'
   if(route==='tour')jump(0)
   else go(max(0,chosen))
   if(route==='family'||route==='nests')show('nests')
   if(route.startsWith('nest-')){
    const id=Number(route.slice(5))
    if(lastRows.some(r=>r.id===id))atNest(id)
    else{say('这窝小鱼已经离开育幼区');show('nests')}
   }
   draw(0);return true
  }catch(error){
   console.warn('水下视角初始化未完成',error instanceof Error?error.name:'')
   if(box.open)leave()
   else{stage?.dispose();stage=null;grid=null;document.body.classList.remove('snorkel')}
   sys.report('暂时无法开启水下视角，已回到浅湾')
   return false
  }
 }
 function trigger(id:string){
  if(id==='exit')leave()
  else if(id==='tone'){nightOverride=night>.5?0:1;night=nightOverride;changed=true;switches()}
  else if(id==='audio'){sys.toggleSound();switches()}
  else if(id==='photo')picture()
  else if(id==='hide')hide(true)
  else if(id==='help')show('help')
  else if(id==='close')endTray()
  else if(id==='map'||id==='spots')show('spots')
  else if(id==='list')show('list')
  else if(id==='brood'||id==='nests')show('nests')
  else if(id==='pause')freeze(!paused)
  else if(id==='rate'){
   rate=rate===1?.5:rate===.5?.25:rate===.25?2:1
   freeze(false)
  }else if(id==='reel'){jump(0);freeze(false)}
  else if(id==='prev'||id==='next'){
   const i=scene+(id==='next'?1:-1)
   jump(openingAt((i+scenes.length)%scenes.length))
  }else if(id==='sail'||id==='back')sail()
  else if(id==='in')scale(1.231)
  else if(id==='out')scale(1/1.231)
  else if(id==='detail'){
   if(mode==='family'){const n=family;leave(()=>sys.album(n))}
   else if(picked){const ref=picked.ref;leave(()=>sys.inspect(ref))}
  }else if(id==='peer')next()
  else if(id==='family'&&family)atNest(family)
 }
 box.querySelectorAll<HTMLButtonElement>('[data-reef]').forEach(b=>{
  const name=b.dataset.reef!
  b.onclick=()=>trigger(name)
 })
 strip.max=String(tourLength)
 strip.addEventListener('input',()=>{jump(+strip.value);if(position===tourLength)freeze(true)})
 shade.addEventListener('click',e=>{if(e.target===shade)endTray()})
 const stick=one('.aStick')
 function deflect(e:PointerEvent){
  const b=stick.getBoundingClientRect()
  drive.set((e.clientX-b.left-b.width*.5)/(.319*b.width),(e.clientY-b.top-b.height*.5)/(.319*b.height)).clampLength(0,1)
  one('.aStick i').style.transform='translate('+drive.x*b.width*.31+'px,'+drive.y*b.height*.31+'px)'
 }
 stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);deflect(e)}
 stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))deflect(e)}
 stick.onlostpointercapture=()=>{drive.set(0,0);one('.aStick i').style.transform=''}
 for(const id of ['rise','sink']){
  const b=btn(id)
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);pressed=id}
  b.onlostpointercapture=()=>pressed=null
  b.onclick=e=>{if(e.detail===0&&grid){grid.walk(eye,temp.set(0,id==='rise'?.344:-.344,0));changed=true}}
 }
 function select(x:number,y:number,touch:boolean){
  if(clean){hide(false);return}
  if(!stage)return
  const p=pickMark(x,y,innerWidth,innerHeight,stage,marks,touch)
  if(p)watch(p)
  else if(mode==='family'||mode==='watch')sail()
  else if(mode==='tour')freeze(!paused)
  else if(night>.53)how('夜光虫　·　水流扰动时，会有蓝绿色的微光。')
  else how('轻点住客跟拍　·　从「潜点」里找它们')
 }
 const distance=()=>{const [a,b]=Array.from(fingers.values());return a&&b?hypot(a.x-b.x,a.y-b.y):0}
 let pixel=0
 pane.onpointerdown=e=>{
  if(e.button!==0)return
  pane.focus({preventScroll:true})
  pane.setPointerCapture(e.pointerId)
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  pixel=0;drag=fingers.size>1
 }
 pane.onpointermove=e=>{
  const old=fingers.get(e.pointerId)
  if(!old)return
  const d=distance(),dx=e.clientX-old.x,dy=e.clientY-old.y
  old.x=e.clientX;old.y=e.clientY
  pixel+=hypot(dx,dy);if(pixel<4&&!drag)return
  drag=true;hint.hidden=true
  if(fingers.size>1){if(d>6)scale(distance()/d);return}
  if(mode==='tour')sail()
  const gain=2.53/innerHeight/Math.max(1,zoom)
  yaw-=dx*gain
  pitch=limit(pitch+dy*gain,-1.404,1.404)
  changed=true
 }
 pane.onpointerup=e=>{
  if(!fingers.delete(e.pointerId))return
  if(!fingers.size&&!drag)select(e.clientX,e.clientY,e.pointerType!=='mouse')
  if(!fingers.size)drag=false
 }
 pane.onpointercancel=pane.onlostpointercapture=(e:PointerEvent)=>{fingers.delete(e.pointerId)}
 pane.onwheel=e=>{e.preventDefault();scale(exp(-.0017*e.deltaY*(e.deltaMode===1?13:1)))}
 pane.ondblclick=e=>e.preventDefault()
 box.onkeydown=e=>{
  e.stopPropagation()
  if(e.metaKey||e.ctrlKey||e.altKey||e.key==='Escape'||tray)return
  const k=e.key.toLowerCase()
  if(e.target===strip&&['arrowleft','arrowright','home','end'].includes(k))return
  if(k==='h'&&!e.repeat)hide(!clean)
  else if(k==='p'&&!e.repeat)picture()
  else if(k===' '&&!(e.target instanceof HTMLButtonElement)&&!e.repeat)freeze(!paused)
  else if(['w','s','a','d','r','f','shift','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){
   if(mode==='tour'||(mode!=='free'&&!k.startsWith('arrow')))sail()
   keys.add(k);hint.hidden=true;changed=true
  }else if(k==='='||k==='+')scale(1.21)
  else if(k==='-')scale(1/1.21)
  else if(k==='0')go(0)
  else return
  e.preventDefault()
 }
 box.onkeyup=e=>keys.delete(e.key.toLowerCase())
 window.addEventListener('blur',cleanup)
 window.addEventListener('resize',()=>{changed=true})
 return {
  launch,
  get active(){return box.open},
  draw(dt:number){
   if(!box.open)return
   try{draw(dt)}
   catch{
    leave(()=>sys.report('水下画面暂时无法显示，已返回浅湾'))
   }
  }
 }
}
