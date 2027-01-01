import {voyage} from './lagoon-voyage.ts'
import {soundings} from './soundings.ts'
import {families} from './story.ts'
import {clockCN} from './sky.ts'
import {dartMesh} from './dart.ts'
import {shoal} from './shoal.ts'
import {cinema} from './cinema.ts'
import {rubbing} from './rubbing.ts'
import {dive} from './dive.ts'
import {portraitStudio} from './portraits.ts'
import * as T from 'three'
import {fauna,reefGuide} from './fauna.ts'
import {currents,reefFloor} from './surf.ts'
import {visibleFish,pellets} from './feeding.ts'
import {knock} from './knock.ts'
import {diagnostics} from './diagnostics.ts'
import {Playback,nextPaint} from './playback.ts'
import {nursery} from './nursery.ts'
import {journal} from './journal.ts'
import {observatory} from './observatory.ts'
import {disturbances} from './seabed.ts'
import {monitorLoad,resetLoad,renderScale,renderLevel,lighting,conditions,sunArc,updateSky,detail,hearTap,skyMix,glow,focus,note,rate,eco,sizeLimit,initialize,pop,ambience} from './view-options.ts'
import {applyGenes,fishPixelScale,makeFish,species} from './fish.ts'
import {makeJelly,jellyHit} from './jelly.ts'
import {sea,plankton,blades,reefWeather,reefDetail,reefWater} from './ocean.ts'
const $=(id:string)=>document.getElementById(id)!,body=document.body,view=$('view') as HTMLCanvasElement
const clamp=(n,min,max)=>Math.min(Math.max(n,min),max)
let renderer,scene,camera,clock={value:0},light={value:1},pixels={value:1},width=0,height=0,dpr=1,scale=1
let zoom=1,cx=800,cy=450,target=1,gx=800,gy=450,follow=-1
let actors=[],data=[],playback=new Playback(),connected=false,ws,failTimer,fadeTimer,started=false
species.push(...reefGuide)
let wrap=0,tick=0,active=[],armed='',tour=false,tourTime=0,tourIndex=0,due=0,particles,fx,shade,plumes,permitted=false
let shoals,focusShoal:string|false=false,brood,focusLife=null,studio,player,albumNest=0
const residents=new T.Group(),liveFX=new T.Group(),nurseryGroup=new T.Group()
let press,lens,sub:ReturnType<typeof voyage>|undefined
let courtesy=-1
function seeParent(id){
 const i=data.findIndex(f=>f.id===id)
 if(i<0)return
 release(false)
 // On low settings exchange one member of the same species for the selected
 // parent only while following. The server population stays unchanged.
 if(!actors[i].obj.visible){courtesy=i;budget()}
 select(i)
}
function playFilm(f){
 shotAfter=0
 albumNest=f.nest.id
 release(false);indexOpen(false)
 liveFX.visible=nurseryGroup.visible=residents.visible=false
 player.open(f,data)
}
let chaseOrigin='hunter'
function playChase(){
 if(!lab.water?.web||player.active)return
 shotAfter=0;chaseOrigin=focusShoal||'hunter'
 release(false);indexOpen(false)
 liveFX.visible=nurseryGroup.visible=residents.visible=false
 player.openChase(lab.water.web)
}
function finishFilm(back){
 const chasing=player.chasing
 player.end()
 liveFX.visible=nurseryGroup.visible=residents.visible=true
 release()
 if(back&&chasing)trackShoal(chaseOrigin)
 else if(back){lab.open(true);book.openAlbum(albumNest)}
 wake()
}
let taking=false
function photo(){
 if(!renderer||!connected||taking)return
 const name=player.active?player.filename:'珊瑚浅湾'
 taking=true
 // Read the current frame while the WebGL drawing buffer is still valid.
 // No extra renderer or persistent framebuffer is needed between photos.
 requestAnimationFrame(()=>{
  try{
   renderer.render(scene,camera)
   view.toBlob(blob=>{
    taking=false
    if(!blob){note('照片未生成，请稍后重试');return}
    const link=document.createElement('a')
    link.href=URL.createObjectURL(blob)
    link.download='潮汐-'+name+'-'+new Date(Date.now()+28800000).toISOString().slice(0,19).replace(/[T:]/g,'-')+'.png'
    document.body.append(link);link.click();link.remove()
    setTimeout(()=>URL.revokeObjectURL(link.href),60000)
    note('照片已生成 · '+view.width+' × '+view.height)
   },'image/png')
  }catch{taking=false;note('当前浏览器无法保存这张照片')}
 })
}
const book=journal(observeFamily,note,playFilm,(f,mark,y,g,when)=>studio(f,mark,y,g,when),seeParent)
const lab=observatory(i=>{lab.open(false);select(i)},i=>actors[i]?.obj.visible,book)
let readyLink=false,cardStamp='',currentUid=null,shotAfter=0
const library=soundings({
 water:()=>lab.water,animals:()=>data,wake,notify:note,inspect:uid=>lens.launch(String(uid)),
 portrait:p=>studio(lab.water?.life.young.find(f=>f.id===p.uid)??p,p.marking,['仔鱼','幼鱼'].includes(p.stage),p.genes,lab.water?.life.now),
 go(uid){
  const life=lab.water.life
  const slot=Object.keys(life.fish).find(s=>life.fish[s].uid===uid)
  if(slot)seeParent(+slot)
  else if(life.young.some(y=>y.id===uid))observeFamily({type:'young',id:uid})
  else note('这条鱼已离开浅湾，可在族谱查看')
 },
 showNest:id=>{release(false);lab.open(true);book.openAlbum(id)}
})
function pedigreeButton(uid=null){
 currentUid=uid;$('pressEntry').hidden=focusLife?.type==='nest';$('lineButton').hidden=uid===null
}
function shoalCard(){
 const g=lab.water?.web
 if(!g||!focusShoal)return
 const hunting=focusShoal==='hunter',stamp=focusShoal+':'+lab.water.lastUpdate
 if(stamp===cardStamp)return
 cardStamp=stamp
 const pct=v=>Math.round(v*100)+'%'
 $('name').textContent=hunting?'蓝背金尾猎鱼':'银鳞小鱼群'
 $('latin').textContent='礁间食物网'
 $('mood').textContent=hunting?'捕食者':'饵鱼'
 $('which').textContent='跟随种群'
 $('switchShoal').textContent=hunting?'看银鳞鱼群':'看猎鱼'
 const n=document.createElement('strong')
 n.textContent=hunting?'猎鱼丰度 '+pct(g.hunters)+'　捕食强度 '+pct(g.hunt):'饵鱼丰度 '+pct(g.forage)+'　草礁庇护 '+pct(g.refuge)
 const explain=hunting?'它沿鱼群边缘追逐掉队的银鳞小鱼。常驻鱼、幼鱼和鱼卵都不在它的食谱里。':'它们以浮游生物为食，借海草和珊瑚躲避猎鱼。画面中的鱼数会随画质调整。'
 const small=document.createElement('small')
 small.textContent='模拟种群，无个体编号'+(g.lastCatch?' · 最近捕食 '+clockCN(g.lastCatch):'')
 $('shoalInfo').replaceChildren(n,explain,document.createElement('br'),small)
}
function trackShoal(kind){
 release(false);indexOpen(false)
 focusShoal=kind;cardStamp='';body.classList.add('tracking')
 $('card').classList.remove('lifted');$('card').classList.add('shoalCard')
 $('card').hidden=false;shoalCard()
 target=kind==='hunter'?(width<height?2.74:3.94):(width<height?1.42:2.93)
 wake()
}
function opening(){
 if(readyLink)return
 readyLink=true
 const query=new URLSearchParams(location.search)
 const arg=k=>query.getAll(k).length===1?query.get(k):''
 const nest=arg('nest'),fish=arg('fish')
 const reef=arg('reef')
 if(reef&&sub?.launch(reef))return
 const diveId=arg('dive')
 if(diveId){
  if(lens.launch(diveId))return
  if(/^-?[1-9][0-9]{0,12}$/.test(diveId)){library.family(+diveId);return}
 }
 if(arg('shoal')==='chase')playChase()
 else if(arg('shoal')==='hunter'||arg('shoal')==='school')trackShoal(arg('shoal'))
 else if(arg('lab')==='1')library.compare()
 else if(arg('archive')==='photos')library.gallery()
 else if(fish&&/^-?[1-9][0-9]{0,12}$/.test(fish))library.family(+fish)
 else if(arg('archive')==='1')library.family()
 else if(nest&&/^[1-9][0-9]{0,14}$/.test(nest)){
  const life=lab.water.life,id=+nest
  if(families(life).some(f=>f.id===id)){lab.open(true);book.openAlbum(id)}
  else{
   const index=[...life.events].reverse().findIndex(e=>e.nest===id)
   if(index<0){library.family(undefined,id);return}
   lab.open(true);book.tab(true)
   const el=$('lifeEvents').children[index] as HTMLElement
   if(el){el.style.outline='2px solid #8feade';el.scrollIntoView({block:'center'})}
  }
 }
}
function vista(x:number,y:number,z:number){
 release(false);gx=x;gy=y;target=z;limits()
}
$('coralView').onclick=()=>vista(1414,529,width<height?2.05:2.85)
$('grassView').onclick=()=>vista(121,771,width<height?2.16:2.8)
$('watchChase').onclick=playChase
$('huntView').onclick=()=>trackShoal('school')
$('seeHunter').onclick=()=>trackShoal('hunter')
$('switchShoal').onclick=()=>trackShoal(focusShoal==='hunter'?'school':'hunter')
$('openPedigree').onclick=()=>library.family()
$('openPhotos').onclick=library.gallery
$('testWater').onclick=()=>{if(lab.water)library.compare()}
$('lineButton').onclick=()=>{if(currentUid!==null)library.family(currentUid)}
function observeFamily(item){
 release(false);indexOpen(false);body.classList.add('tracking')
 focusLife=item;$('card').classList.toggle('eggCard',item.type==='nest');book.observe(item);pedigreeButton(item.type==='young'?item.id:null)
 $('card').hidden=false
 target=item.type==='young'?clamp(width/(scale*154),3.2,6.4):clamp(width/(scale*209),1.73,5.8)
 wake()
}
function familyView(){
 if(!focusLife)return
 const p=brood.position(focusLife)
 if(!p){
  const kid=lab.water?.life?.young?.find(f=>f.nest===focusLife.id)
  if(focusLife.type==='nest'&&kid){observeFamily({type:'young',id:kid.id});note('鱼卵已孵化，正在跟随新生仔鱼');return}
  const m=focusLife.type==='nest'?'求偶结束，亲鱼暂缓繁殖':'这条鱼已迁往外礁'
  release();note(m);return
 }
 gx=p.x;gy=p.y+Math.min(height*.19,$('card').offsetHeight*.58)/(target*scale)
 $('card').classList.remove('lifted')
}
function updateFamily(eco){
 if(follow>=0&&lab.water){
  const id=data[follow]?.id
  if(lab.water.life.fish[id]?.uid!==eco.life.fish[id]?.uid){
   release();note('浅湾迎来新一代，可在家族相册查看')
  }
 }
 brood.update(eco.life,data)
 book.update(eco,permitted)
 for(let i=0;i<data.length;i++){
  const f=data[i],profile=eco.life.fish[f.id]
  if(profile){f.genes=profile.genes;applyGenes(actors[i],profile,eco.life.now)}
 }
}
function showSky(sky){updateSky(sky);reefWeather(sky)}
const make=(f)=>f.k>=9?fauna(f,clock,light,glow):f.k===8?makeJelly(f,clock,light):makeFish(f,clock,light)
function budget(){

 let n=0
 const swap=courtesy>=0&&!visibleFish(data[courtesy],courtesy,detail())?
  data.findIndex((f,i)=>f.k===data[courtesy].k&&visibleFish(f,i,detail())):-1
 actors.forEach((a,i)=>{
  a.obj.visible=i!==swap&&(i===courtesy||visibleFish(data[i],i,detail()))
  if(a.obj.visible)n++
 })
 brood.setLevel(detail())
 $('count').textContent='18 类 · '+n+' 个'+(brood.count?' + '+brood.count+' 尾子代':'')
 if(follow>=0)$('next').hidden=eco()||data.filter((f,i)=>f.k===data[follow].k&&actors[i].obj.visible).length<2
 reefDetail(renderLevel())
 particles.geometry.setDrawRange(0,[300,540,780][renderLevel()])
}
function disarm(){
 armed='';note();body.classList.remove('aiming')
 for(const id of ['feed','tap','wave'])$(id).setAttribute('aria-pressed','false')
}
function stopTour(){
 tour=false;$('tour').setAttribute('aria-pressed','false');$('tourCaption').hidden=true;routeTarget=-1
}
function arm(id){
 const off=armed===id
 lab.open(false);pop();stopTour();disarm()
 if(off||!permitted)return
 armed=id;$(id).setAttribute('aria-pressed','true');body.classList.add('aiming')
 note(id==='wave'?'点一下鱼群附近，向它们招手':id==='tap'?'点一下水面，轻敲缸壁':'点一下水面，撒下鱼食',0);wake()
}
async function interact(e){
 const type=armed,x=clamp(cx+(e.clientX-width/2)/(scale*zoom),0,1600),y=clamp(cy+(e.clientY-height/2)/(scale*zoom),0,900)
 disarm()
 if(type==='tap'&&hearTap()&&!knock(e.clientX/width*2-1))note('当前浏览器无法播放敲击声')
 try{
  const r=await fetch('./interact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type,x,y,tier:detail()})})
  if(r.status===429)note('稍等片刻，让鱼群缓一缓')
  else if(r.status===409&&type==='feed')note('浅湾正在换水增氧，水质恢复后再投喂')
  else if(!r.ok)note('互动未生效，请检查栖岛登录状态')
  else if(type==='wave'){
   const {count}=await r.json()
   note(count?count+' 条鱼注意到了你':'附近没有鱼回应，试试靠近游动的鱼群')
  }
 }catch{note('连接中断，互动未送达')}
}
const route=['nest',9,'silver',1,'fan',8,'pearl',10,'grass',3,11,0,12,6,4,14,2,16,7]
let routeTarget=-1,cycle=0,showCaption=true
try{showCaption=localStorage.getItem('tide-subtitles')!=='0'}catch{}
function findSubject(kind){
 const current=lab.water?.life
 const visible=(f,i)=>actors[i]?.obj.visible
 const rare=kind==='pearl'?data.findIndex((f,i)=>visible(f,i)&&current?.fish[f.id]?.genes?.rare):-1
 if(rare>=0)return rare
 const list=[]
 for(let i=0;i<data.length;i++)if(visible(data[i],i)&&data[i].k===kind)list.push(i)
 return list[cycle%list.length]??-1
}
function cruise(dt){
 if(!tour||!actors.length)return
 tourTime+=dt
 if(tourTime>22){
  tourTime=0;tourIndex=(tourIndex+1)%route.length;routeTarget=-1
  if(!tourIndex)cycle++
 }
 const kind=route[tourIndex],life=lab.water?.life
 const nest=life?.nests.find(n=>n.laid<=life.now),fry=life?.young[0]
 const u=clamp(Math.min(tourTime/6,(22-tourTime)/5),0,1),mix=u*u*(3-2*u)
 let x=800,y=450,z=1.35,title='',caption=''
 if(kind==='nest'&&(nest||fry)){
  const h=nest||fry
  x=h.x;y=h.y-(nest?10:55);z=width<height?1.9:3.05
  title=nest?'守在卵旁':'新生的浅湾'
  caption=nest?'第 '+h.id+' 窝 · '+h.count+' 枚'+species[h.k][0]+'卵':'第 '+h.nest+' 窝 · '+species[h.k][0]+'幼鱼'
 }else if(kind==='silver'){
  x=shoals.x;y=330;z=width<height?1.28:2.12
  title='银鳞水道';caption='留意鱼群边缘的追逐'
 }else if(kind==='fan'||kind==='grass'){
  const fan=kind==='fan'
  x=fan?1414:128;y=fan?529:772;z=width<height?1.77:2.36
  x+=Math.sin(tourTime*.16)*26
  title=fan?'海扇礁':'海草湾';caption=fan?'枝梢随海流舒展':'气泡正从海草间升起'
 }else{
  if(routeTarget<0||!actors[routeTarget]?.obj.visible){
   routeTarget=findSubject(kind==='nest'?2:kind)
   if(routeTarget<0)routeTarget=findSubject(6)
  }
  const a=actors[routeTarget],f=data[routeTarget]
  if(!a||!f)return
  const p=life?.fish[f.id],o=a.obj
  x=o.position.x;y=900-o.position.y
  z=clamp(Math.min(width*.37,height*.34)/(scale*f.L),1.15,2.6)
  title=lab.water.names?.[f.id]||species[f.k][0]
  caption=(p?.genes?.rare?'珍珠异色 · ':p?'第 '+p.generation+' 代 · ':'')+species[f.k][1]
 }
 gx=x;gy=y
 target=1+(z-1)*mix
 const el=$('tourCaption'),visible=showCaption&&tourTime>4&&tourTime<12
 if(el.hidden===visible)el.hidden=!visible
 if(visible&&$('tourTitle').textContent!==title)$('tourTitle').textContent=title
 if(visible&&$('tourDesc').textContent!==caption)$('tourDesc').textContent=caption
}
function warn(msg=''){$('warning').textContent=msg;$('warning').hidden=!msg}
function wake(){
 body.classList.remove('quiet');clearTimeout(fadeTimer)
 fadeTimer=setTimeout(()=>{if($('catalog').hidden&&$('settings').hidden&&$('ecoPanel').hidden&&!armed)body.classList.add('quiet')},4500)
}
function resize(){
 width=innerWidth;height=innerHeight
 dpr=Math.min(window.devicePixelRatio||1,Math.sqrt(sizeLimit()/(width*height)),2)*renderScale()
 renderer.setDrawingBufferSize(width,height,dpr)
 scale=Math.max(width/1600,height/900)
}
function applyCamera(){
 const hw=width/(2*zoom*scale),hh=height/(2*zoom*scale)
 cx=clamp(cx,hw,1600-hw);cy=clamp(cy,hh,900-hh)
 camera.left=cx-hw;camera.right=cx+hw;camera.top=900-cy+hh;camera.bottom=900-cy-hh
 camera.updateProjectionMatrix();pixels.value=zoom*scale*dpr;fishPixelScale(pixels.value)
}
function limits(){
 const hw=width/(2*target*scale),hh=height/(2*target*scale)
 gx=clamp(gx,hw,1600-hw);gy=clamp(gy,hh,900-hh)
}
function zoomTo(newZoom,x=width/2,y=height/2){
 stopTour();pop()
 const z=clamp(newZoom,1,focusLife?8:4.5)
 if(follow===-1){
 gx+=(x-width/2)*(1/target-1/z)/scale;gy+=(y-height/2)*(1/target-1/z)/scale
 }
 target=z;limits();wake()
}
function full(){
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 else if(body.requestFullscreen)body.requestFullscreen().catch(()=>warn('当前浏览器不支持全屏'))
 else if(body.webkitRequestFullscreen)body.webkitRequestFullscreen()
 else {warn('请用浏览器的全屏模式观看');setTimeout(()=>warn(),3200)}
}
function indexOpen(show){
 lab.open(false);pop();disarm()
 if(show&&!$('list').childElementCount)album()
 $('catalog').hidden=!show;body.classList.toggle('browsing',show);wake()
}
function release(reset=true){
 if(courtesy>=0){courtesy=-1;budget()}
 focusShoal=false;focusLife=null;$('card').classList.remove('shoalCard','eggCard');pedigreeButton();book.end();lab.open(false);lab.selected(-1);stopTour();pop();disarm();follow=-1;body.classList.remove('tracking');$('card').hidden=true
 if(reset){target=1;gx=800;gy=450}
 wake()
}
function select(i){
 if(i<0||!actors[i])return
 if(courtesy>=0&&i!==courtesy){courtesy=-1;budget()}
 focusShoal=false;focusLife=null;$('card').classList.remove('shoalCard','eggCard');pedigreeButton();book.end();stopTour();indexOpen(false);follow=i;body.classList.add('tracking')
 const f=data[i],k=f.k,sp=species[k]
 $('name').textContent=sp[0];$('latin').textContent=sp[1];$('desc').textContent=sp[2]
 const family=data.filter((a,j)=>a.k===k&&actors[j].obj.visible)
 $('next').hidden=eco()||family.length===1
 $('which').textContent=$('next').hidden?'跟随中':'跟随中  ·  '+(family.indexOf(f)+1)+' / '+family.length
 lab.selected(i);pedigreeButton(lab.water?.life.fish[f.id]?.uid??null);$('card').hidden=false;target=clamp(Math.min(width*.35,height*.32)/(scale*f.L),1.58,4.35)
 wake()
}
function album(){
 renderer.setDrawingBufferSize(192,132,1);renderer.setClearColor(0,0)
 for(let k=0;k<species.length;k++){
 const sc=new T.Scene(), cam=new T.OrthographicCamera(-.68,.68,.47,-.47,.1,4400)
 cam.position.set(0,0,1900);const f={k,L:1,seed:.55}
 const a=make(f)
 a.pose(0,900,122,0,0,.09,k===10?.65:k===9?.45:k===12?.89:0,.23)
 a.obj.position.set(k===13?-.14:k===10?.18:0,k===8?.17:k===3?-.09:0,0)
 a.obj.scale.setScalar(({8:.64,3:.94,9:1.03,10:.87,11:.86,13:.81,15:.9})[k]||1.07)
 sc.add(a.obj)
 renderer.render(sc,cam)
 const img=new Image();img.alt='';img.src=view.toDataURL('image/png')
 const b=document.createElement('button');b.append(img,document.createTextNode(species[k][0]));$('list').appendChild(b)
 b.onclick=()=>{let best=Infinity,id=-1;data.forEach((f,i)=>{if(f.k!==k||!actors[i].obj.visible)return;const p=actors[i].obj.position,d=Math.abs(p.x-800)+Math.abs(p.y-450)*.65-p.z*.2;if(d<best){best=d;id=i}});select(id)}
 a.obj.material.dispose()
 }
 const mini=new T.Scene(),lens=new T.OrthographicCamera(-56,56,38.5,-38.5,.1,4000)
 lens.position.z=1500
 const model=dartMesh({value:1},4)
 mini.add(model.school)
 for(const [kind,title] of [['hunter','蓝背金尾猎鱼'],['school','银鳞小鱼群']]){
  const b=document.createElement('button'),tag=document.createElement('small')
  b.className='podLink';tag.textContent='食物网 · 跟随种群 ›'
  const single=kind==='hunter',img=new Image()
  const poses=single?[[0,0,47,.05]]:[[9,24,18,.05],[-27,5,17,-.12],[16,-5,22,.12],[-15,-24,15,.08]]
  model.mesh.instanceCount=poses.length
  poses.forEach(([x,y,r,p],i)=>{
   model.coords.setXYZW(i,x,900-y,r,p)
   model.swim.setXYZW(i,.09,i*2.18,single?1:0,.14)
  })
  model.coords.needsUpdate=model.swim.needsUpdate=true
  renderer.render(mini,lens)
  img.alt='';img.src=view.toDataURL('image/png')
  b.append(img,title,tag);b.onclick=()=>trackShoal(kind);$('list').append(b)
 }
 model.school.material.dispose();model.mesh.dispose()
 resize()
}
function connect(){
 if(document.hidden)return
 const socket=new EventSource('./live')
 ws=socket
 socket.addEventListener('lagoon',(e)=>{
 if(socket!==ws)return
  const cfg=JSON.parse(e.data);playback=new Playback(cfg.dt*1000);data=cfg.fish
  routeTarget=-1;wrap=cfg.tickBase||0;showSky(cfg.sky);active=cfg.events;permitted=cfg.canTouch
  $('feed').hidden=$('tap').hidden=$('wave').hidden=!permitted
  $('hoverOption').hidden=!permitted||!matchMedia('(any-hover: hover)').matches
  if(!permitted&&armed)disarm()
  for(const a of actors){residents.remove(a.obj);a.obj.material.dispose()}
  actors=data.map(f=>{const a=make(f);residents.add(a.obj);return a})
  updateFamily(cfg.eco);$('foodLeft').hidden=true;budget()
  lab.initial(data,cfg.eco,cfg.behavior);reefWater(cfg.eco);shoals.sync(cfg.eco,tick,true)
 })
 socket.addEventListener('sky',e=>{if(socket===ws)showSky(JSON.parse(e.data))})
 socket.addEventListener('ecology',e=>{
  if(socket!==ws)return
  const snapshot=JSON.parse(e.data)
  const childrenBefore=brood.count
  if(!player.active&&!lens?.active&&!sub?.active&&lab.water){
   const e=snapshot.life.events.at(-1)
   if(e&&e.at>lab.water.life.now)library.request('第 '+e.nest+' 窝 · '+e.type+'时的浅湾')
   else if(snapshot.web.captures>lab.water.web.captures)shotAfter=performance.now()+1850
  }
  updateFamily(snapshot);lab.readings(snapshot);reefWater(snapshot);shoals.sync(snapshot,tick)
  if(brood.count!==childrenBefore)budget()
 })
 socket.addEventListener('names',e=>{
  if(socket!==ws||!lab.water)return
  const update={...lab.water,names:JSON.parse(e.data)}
  book.update(update,permitted);lab.readings(update)
 })
 socket.addEventListener('behavior',e=>{if(socket===ws)lab.movement(JSON.parse(e.data))})
 socket.addEventListener('bites',e=>{
  if(socket!==ws)return
  for(const {serial,bite} of JSON.parse(e.data)){
   const feed=active.find(a=>a.serial===serial)
   if(feed&&!feed.bites.some(b=>b.i===bite.i))feed.bites.push(bite)
  }
 })
 socket.addEventListener('wave',e=>{
  if(socket!==ws||player.active||document.hidden)return
  greeting=JSON.parse(e.data)
  greeting.until=performance.now()+1750
  const ring=$('greeting')
  ring.hidden=false
  for(const anim of ring.getAnimations({subtree:true}))anim.currentTime=0
 })
 socket.addEventListener('action',e=>{
  if(socket!==ws)return
  const action=JSON.parse(e.data)
  if(action.type==='feed'&&action.ids.length===0)note('附近的鱼已吃饱，残饵会进入分解循环')
  active=active.filter(d=>d.expires>action.start&&(action.type==='feed'||d.type!=='tap')).concat(action)
 })
 socket.onmessage=(e)=>{
 if(socket!==ws)return
 const raw=atob(e.data),bytes=new Uint8Array(raw.length)
 for(let i=0;i<bytes.length;i++)bytes[i]=raw.charCodeAt(i)
 const packet=Array.from(new Float32Array(bytes.buffer))
 if(playback.frames.length&&packet[0]+wrap<playback.frames.at(-1).packet[0]-4194304)wrap+=8388608
 packet[0]+=wrap
 if(packet.length!==1+actors.length*8)return
 if(!connected){connected=true;warn();clearTimeout(failTimer);body.classList.add('ready');wake();opening()}
 playback.push(packet,performance.now())
 }
 socket.onerror=async()=>{
  if(socket!==ws||document.hidden)return
  connected=false;warn('正在重连栖岛…')
  try{const r=await fetch('./health',{cache:'no-store'})
    if(r.status===401||r.status===403){socket.close();location.replace('/');return}
  }catch{}
  if(socket.readyState===2)setTimeout(()=>{if(ws===socket)connect()},2400)
 }
}
let last=0,prevD=0,raf=0,clockOrigin=0
let greeting=null
function draw(now:number){
 if(document.hidden){raf=0;return}
 raf=requestAnimationFrame(draw)
 const next=nextPaint(now,due,rate())
 if(!next)return
 due=next
 if(connected&&monitorLoad(now)){resize();budget()}
 const dt=last?clamp((now-last)/1000,0,.1):0;last=now;clock.value=(now-clockOrigin)*.001
 if(sub?.active){sub.draw(dt);return}
 if(playback.frames.length){
 const pose=playback.read(now,rate())
 tick=pose[0]
 if(active.length){
  active=active.filter(e=>e.expires>tick)
  let left=0
  for(const e of active)if(e.type==='feed'){
   let eaten=0
   for(const b of e.bites||[]){
    if(tick>=b.at)eaten++
    if(tick>=b.at&&tick-b.at<5){
     const actor=actors[data.findIndex(f=>f.id===b.by)]
     if(actor)actor.lastBite=b.at
    }
   }
   left+=pellets-eaten
  }
  const count=$('foodLeft')
  count.hidden=!left
  if(left&&count.textContent!==String(left))count.textContent=String(left)
 }
 for(let i=0;i<actors.length;i++){
  if(!actors[i].obj.visible)continue
  if(actors[i].lastBite){
   const a=actors[i],v=clamp((tick-a.lastBite)/5,0,1)
   a.obj.material.uniforms.gulp.value=Math.sin(v*Math.PI)
   if(v===1)a.lastBite=0
  }
  const j=i*8+1
  if(data[i].k===8)actors[i].quality(data[i].L*pixels.value)
  actors[i].pose(pose[j],pose[j+1],pose[j+2],pose[j+3]%(2*Math.PI),pose[j+4],pose[j+5]%(200*Math.PI),pose[j+6],pose[j+7])
 }
 brood.animate(tick,focusLife)
 }
 if(player.active){
  const lens=player.draw(dt,width,height,scale)
  gx=lens.x;gy=lens.y;target=lens.z
 }else{
  shoals.move(tick,renderLevel(),dt)
  if(focusShoal){
   const p=shoals.focus(focusShoal)
   if(p){
    gx=p.x
    const card=$('card'),low=p.y>(card.classList.contains('lifted')?638:700)
    card.classList.toggle('lifted',low)
    gy=p.y+(low?-1:1)*Math.min(height*.22,card.offsetHeight*.6)/(target*scale)
   }
   shoalCard()
  }
  familyView()
  cruise(dt)
 }
 if(follow!==-1&&actors[follow]){
  const o=actors[follow].obj
  gx=o.position.x
  const card=$('card')
  const low=900-o.position.y>(card.classList.contains('lifted')?637:687)
  card.classList.toggle('lifted',low)
  const inset=Math.min(card.offsetHeight*.58,height*.21)/(target*scale)
  gy=900-o.position.y+(low?-inset:inset)+(data[follow].k===8?.22*o.scale.x:0)
 }
 limits()
 const anim=1-Math.exp(-dt*(player.active?8:tour?.89:follow===-1?6:3.7))
 zoom+=(target-zoom)*anim;cx+=(gx-cx)*anim;cy+=(gy-cy)*anim
 const text=(Math.round(zoom*10)/10)+'×'
 if($('home').textContent!==text)$('home').textContent=text
 applyCamera()
 if(greeting){
  const el=$('greeting')
  if(now>=greeting.until||player.active){greeting=null;el.hidden=true}
  else el.style.transform='translate('+(width*.5+(greeting.x-cx)*scale*zoom)+'px,'+(height*.5+(greeting.y-cy)*scale*zoom)+'px)'
 }
 if(playback.frames.length){
  lighting(dt,light,zoom)
  if(player.active)light.value=Math.max(.88,light.value)
  else{
   fx(tick,active,actors,data,eco())
   shade(actors,data,renderLevel())
   plumes(tick,actors,data,lab.states,renderLevel(),dt)
  }
 }
 if(lens.active){lens.draw(dt);return}
 renderer.render(scene,camera)
 if(!player.active&&connected){
  if(shotAfter&&now>shotAfter){shotAfter=0;library.request('银鳞水道 · 捕食时的浅湾')}
  if(!shotAfter&&now>nextMemory){
   nextMemory=now+120000
   const modes=Object.values(lab.states) as any[]
   const cue=modes.find(p=>/护卵|求偶|结伴并游/.test(p.mode))
   if(cue)library.request(cue.mode+'时的浅湾')
  }
  library.capture(view)
 }
}
let nextMemory=9000
const pts=new Map()
let movement=0
function dist(){const [a,b]=Array.from(pts.values());return Math.hypot(a.x-b.x,a.y-b.y)}
function pickSchool(e){
  return shoals.hit(cx+(e.clientX-width/2)/(scale*zoom),cy+(e.clientY-height/2)/(scale*zoom),(e.pointerType==='touch'?18:11)/(scale*zoom))
}
function events(){
 diagnostics(()=>playback)
 initialize((reset=true)=>{if(reset)release();due=0;resize();budget();pop(true)},wake,()=>{lab.open(false);disarm()})
 $('habitat').onclick=()=>{
  const on=$('ecoPanel').hidden
  release(false);indexOpen(false);lab.open(on);wake()
 }
 $('familyBack').onclick=()=>{release();lab.open(true);book.tab(true);wake()}
 $('closeEco').onclick=()=>{lab.open(false);wake()}
 $('bioDetails').ontoggle=()=>{wake()}
 $('wave').onclick=()=>arm('wave')
 $('feed').onclick=()=>arm('feed')
 $('tap').onclick=()=>arm('tap')
 const titles=$('titles')
 titles.setAttribute('aria-checked',String(showCaption))
 titles.onclick=()=>{
  showCaption=!showCaption
  titles.setAttribute('aria-checked',String(showCaption))
  try{localStorage.setItem('tide-subtitles',showCaption?'1':'0')}catch{}
 }
 $('tour').onclick=()=>{
  const on=!tour;release();tour=on;tourTime=0;tourIndex=0;cycle=0
  $('tour').setAttribute('aria-pressed',String(tour));if(tour)note('自动巡游中 · 轻触画面即可停止')
 }
 $('album').onclick=()=>{release(false);indexOpen(true)}
 $('dismiss').onclick=()=>indexOpen(false)
 $('screen').onclick=full
 $('snapshot').onclick=photo
 $('diveEntry').onclick=()=>lens.open(data[follow],focusLife,focusShoal)
 $('pressEntry').onclick=()=>press.open(lab.water,data[follow],focusLife,focusShoal)
 $('out').onclick=()=>zoomTo(target/1.4)
 $('in').onclick=()=>zoomTo(target*1.4)
 $('home').onclick=()=>release()
 $('next').onclick=()=>{for(let j=1;j<=data.length;j++){const t=(j+follow)%data.length;if(actors[t].obj.visible&&data[t].k===data[follow].k){select(t);return}}}
 $('stop').onclick=()=>release()
 addEventListener('resize',resize)
 addEventListener('keydown',e=>{
  if(sub?.active||lens?.active||($('soundings') as HTMLDialogElement).open||($('rubbing') as HTMLDialogElement).open)return
  if(e.target===$('nick')){if(e.key==='Escape')$('renameForm').hidden=true;return}
  if(player.active){
   if(e.key==='Escape')finishFilm(true)
   if(e.key===' '&&!(e.target instanceof HTMLButtonElement)){e.preventDefault();player.toggle()}
   if(e.key.toLowerCase()==='f')full()
   return
  }
  wake();if(e.key==='Escape'){if(!$('ecoPanel').hidden)lab.open(false);else if(!$('catalog').hidden)indexOpen(false);else if(!$('settings').hidden)pop();else release()}
  if(e.key.toLowerCase()==='f')full()
  if(e.key==='+'||e.key==='=')zoomTo(target*1.35)
  if(e.key==='-')zoomTo(target/1.35)
 })
 let curious=false,hoverTimer,lastLook=-Infinity
 try{curious=localStorage.getItem('tide-curiosity')==='1'}catch{}
 const toggle=$('curious')
 toggle.setAttribute('aria-checked',String(curious))
 toggle.onclick=()=>{
  curious=!curious;toggle.setAttribute('aria-checked',String(curious))
  try{localStorage.setItem('tide-curiosity',curious?'1':'0')}catch{}
 }
 const free=()=>curious&&permitted&&connected&&!document.hidden&&!tour&&!armed&&!player.active&&follow<0&&!focusLife&&!focusShoal&&!pts.size&&$('catalog').hidden&&$('ecoPanel').hidden&&$('settings').hidden
 // No pointer stream. A single optional pause can attract one fish.
 view.addEventListener('pointermove',e=>{
  clearTimeout(hoverTimer)
  if(e.pointerType!=='mouse'||e.buttons||!free()||performance.now()-lastLook<12000)return
  const {clientX,clientY}=e
  hoverTimer=setTimeout(()=>{
   if(!free()||document.elementFromPoint(clientX,clientY)!==view)return
   const x=clamp(cx+(clientX-width/2)/(scale*zoom),0,1600),y=clamp(cy+(clientY-height/2)/(scale*zoom),0,900)
   lastLook=performance.now()
   fetch('./interact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type:'hover',tier:detail(),x,y})}).catch(()=>{})
  },1400)
 })
 for(const event of ['pointerleave','pointerdown','wheel'])view.addEventListener(event,()=>clearTimeout(hoverTimer))
 view.addEventListener('wheel',e=>{e.preventDefault();if(player.active)return;zoomTo(target*Math.exp(-.0019*e.deltaY),e.clientX,e.clientY)},{passive:false})
 view.addEventListener('pointerdown',e=>{
  if(player.active)return
  if(!$('ecoPanel').hidden){lab.open(false);wake()}
  if(!$('settings').hidden){pop();wake();movement=25;return}
  if(tour){release();movement=25;return}
  view.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY,pod:pickSchool(e)});movement=0
  if(pts.size===2){prevD=dist();movement=20}
  wake()
 })
 addEventListener('pointermove',e=>{
  wake();const p=pts.get(e.pointerId);if(!p)return
  let dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;movement+=Math.hypot(dx,dy)
  if(pts.size===2){const d=dist();zoomTo(target*d/Math.max(1,prevD));prevD=d;movement=30}
  else if(movement>4&&follow===-1&&!focusShoal){gx-=dx/(scale*zoom);gy-=dy/(scale*zoom);limits()}
 })
 view.addEventListener('pointercancel',e=>pts.delete(e.pointerId))
 view.addEventListener('pointerup',e=>{
  const atDown=pts.get(e.pointerId);pts.delete(e.pointerId);if(!atDown||player.active||pts.size||movement>6)return
  if(!$('catalog').hidden){indexOpen(false);return}
  if(armed){interact(e);return}
  if(!brood)return
  const hit=brood.hit(cx+(e.clientX-width/2)/(scale*zoom),cy+(e.clientY-height/2)/(scale*zoom),15/(scale*zoom))
  if(hit){observeFamily(hit);return}
  let best=1,id=-1
  actors.forEach(({obj},i)=>{
   if(!obj.visible)return
   const x=(obj.position.x-cx)*scale*zoom+width/2,y=(900-cy-obj.position.y)*scale*zoom+height/2
   const len=obj.scale.x*scale*zoom
   const d=data[i].k===8?jellyHit(e.clientX-x,e.clientY-y,len,obj.rotation.z):
    Math.hypot((x-e.clientX)/Math.max(17,len*.51),(y-e.clientY)/Math.max(16,len*(data[i].k===11?.54:.30)))
   if(d<best){id=i;best=d}
  })
  const pod=atDown.pod||pickSchool(e)
  if(pod&&pod.score<best)trackShoal(pod.kind)
  else if(id>=0)select(id);else if(follow>=0||focusLife||focusShoal)release()
 })
 view.addEventListener('webglcontextlost',e=>{e.preventDefault();warn('画面恢复中…')})
 view.addEventListener('webglcontextrestored',()=>location.reload())
}
async function boot(){
 renderer=new T.WebGLRenderer({canvas:view,alpha:true,antialias:true,powerPreference:'low-power'})
 scene=new T.Scene();camera=new T.OrthographicCamera(0,1600,900,0,.1,4000);camera.position.z=1500
 const init=sea(scene,clock,light,skyMix,focus,conditions,sunArc);resize()
 blades(scene,clock,light);particles=plankton(scene,clock,light,pixels)
 scene.add(liveFX,residents,nurseryGroup)
 shoals=shoal(liveFX,light)
 studio=portraitStudio(renderer)
 press=rubbing(renderer)
 lens=dive(renderer,()=>lab.water,()=>data,wake)
 sub=voyage(renderer,{
  water:()=>lab.water,animals:()=>data,wake,report:note,online:()=>connected,
  exit(){last=0;resetLoad();resize();budget()},
  album:id=>{release(false);lab.open(true);book.openAlbum(id)},
  inspect:ref=>{if(!lens.launch(ref))note('这位住客暂时不在浅湾')},
  sound:()=>$('sound').getAttribute('aria-checked')==='true',toggleSound:()=>$('sound').click()
 })
 $('descend').onclick=()=>{if(player.active||lens.active)return;release(false);indexOpen(false);pop();sub?.launch()}
 player=cinema(scene,light,finishFilm,photo)
 fx=currents(liveFX,glow,pixels);shade=reefFloor(liveFX,clock,light);plumes=disturbances(liveFX,clock,light)
 brood=nursery(nurseryGroup,clock,light);events();await init
 function sleep(){
  ws?.close();ws=null;connected=false;playback=new Playback()
  cancelAnimationFrame(raf);raf=0;ambience(false);clearTimeout(failTimer)
 }
 function resume(){
  if(document.hidden)return
  if(!ws)connect()
  if(!raf){if(performance.now()-clockOrigin>7200000)clockOrigin=performance.now();resetLoad();resize();budget();last=due=0;raf=requestAnimationFrame(draw)}
  ambience(true)
  clearTimeout(failTimer)
  failTimer=setTimeout(()=>{if(!connected)warn('正在连接小主机…')},6100)
 }
 document.addEventListener('visibilitychange',()=>document.hidden?sleep():resume())
 addEventListener('pagehide',sleep)
 addEventListener('pageshow',e=>{if(e.persisted)resume()})
 resume()
}
boot().catch(e=>{console.error(e);body.classList.add('ready');warn('场景加载失败，请刷新或使用支持 WebGL 2 的浏览器')})
