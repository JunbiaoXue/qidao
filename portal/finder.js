/* A reversible, read-only front to the two research desks. The camera has
   no command channel. Only copies of frames already sampled by each app
   reach it, and stopping the film never pauses either shared world. */
(function(root){
'use strict'
const previous='qidao.finder.2.'
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const timeLabel=ms=>(ms/1000).toFixed(1)+'″'
const param=new URLSearchParams(location.search)
const labQuery=['lab','archive','clip','neuro','entry','side'].some(k=>param.has(k))
function start(fly,restore){
 const desk=fly?root.FlyScope:root.CellScope
 if(!desk||!root.FinderPanel||!root.FinderRecord||!root.Diopter||!root.FinderPlate)return null
 const UI=root.FinderPanel,{setText:text,press}=UI,R=root.FinderRecord,field=root.FinderField
 const capture=R.create(fly),screen=desk.create()
 const {main,$,name,entry,tab,views,spot,jumps}=UI.mount(document,desk,fly)
 const sky=$('sky'),c=sky.getContext('2d',{alpha:false}),meter=$('meter').querySelector('canvas').getContext('2d')
 const range=$('rail').querySelector('input')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const readSetting=(k,defaultValue)=>{
  try{return localStorage.getItem(previous+(fly?'f.':'p.')+k)??defaultValue}catch{return defaultValue}
 }
 function saveSetting(k,value){
  try{localStorage.setItem(previous+(fly?'f.':'p.')+k,String(value))}catch{}
 }
 const isMacro=()=>view==='macro',isClosed=()=>!main.open
 let light=clamp(parseInt(readSetting('light','0'),10)||0,0,desk.lights.length-1)
 let view=views.includes(param.get('lens'))?param.get('lens'):'macro'
 let point=-1,labels=readSetting('labels','true')==='true',trace=true,quiet=false
 let z={k:1,x:0,y:0},aim={...z},ratio=1,w=0,h=0,margin=[],deferred=0,dirty=true
 let lastPaint=0,past=0,anim=0,tip=0,down=null,moving=false,infoTime=-1,memo=null,shown=null,result=null
 let film=null,play=false,rate=1,offset=0,span=0,origin=0,latestAt=0,recordGen=0
 let alive=true,loss=false,prevTime=0,shooting=false,warm=true
 let resource='',target=null
 function notify(msg,ms=2700){
  clearTimeout(tip)
  text($('toast'),msg);$('toast').hidden=!msg
  if(msg)tip=setTimeout(()=>$('toast').hidden=true,ms)
 }
 function setLight(i){
  light=i
  const title=desk.lights[i].name
  text($('light').querySelector('span'),title)
  const lab=fly?'切换镜头光色':'切换光色'
  $('light').title=lab+' · '+title
  $('light').setAttribute('aria-label',$('light').title)
  $('light').style.setProperty('--chip',desk.lights[i].chip||desk.lights[i].fine)
  saveSetting('light',i);dirty=true
 }
 function resize(){
  if(isClosed())return
  const r=sky.getBoundingClientRect()
  w=Math.max(1,Math.round(r.width));h=Math.max(1,Math.round(r.height))
  ratio=Math.max(.5,Math.min(devicePixelRatio||1,2.5,3300/Math.max(w,h),Math.sqrt(4850000/w/h)))
  if(sky.width!==Math.round(w*ratio))sky.width=Math.round(w*ratio)
  if(sky.height!==Math.round(h*ratio))sky.height=Math.round(h*ratio)
  const vert=w<=744&&h>500
  const tray=$('tray').getBoundingClientRect(),a=$('call').getBoundingClientRect()
  const top=$('head').getBoundingClientRect().bottom
  const reserve=!isMacro()&&vert?68:h<510?12:vert?42:20
  const inset=quiet?Math.max(4,h*.04):top+reserve
  const bottom=quiet?h*.036:h-(point>=0&&vert?a.top:tray.top)+(h<510?6:15)
  const left=w<460?4:w<810?10:25
  const right=point>=0&&!quiet&&!vert?w-a.left+12:left
  margin=[inset,right,bottom,left].map(x=>x*ratio)
  dirty=true
 }
 const layout=()=>{
  if(deferred)return
  deferred=requestAnimationFrame(()=>{deferred=0;resize()})
 }
 const observer=new ResizeObserver(layout)
 for(const a of [sky,$('head'),$('call'),$('tray')])observer.observe(a)
 function fail(error){
  console.warn('Could not start viewfinder',error)
  entry.hidden=true;hide(false);observer.disconnect()
 }
 function open(remember=true){
  if(main.open||document.querySelector('dialog[open]'))return
  try{
   if(remember)saveSetting('view','finder')
   main.showModal();sky.focus({preventScroll:true})
   quiet=false;past=0;warm=true;lastPaint=0;infoTime=-1
   updateButtons();resize()
   cancelAnimationFrame(anim)
   anim=requestAnimationFrame(paint)
  }catch(e){fail(e)}
 }
 function hide(remember=true){
  if(remember)saveSetting('view','desk')
  if(main.open)main.close()
  cancelAnimationFrame(anim)
  screen.destroy()
  sky.width=sky.height=1
  shown=result=film=memo=down=null
  touches.clear();play=quiet=moving=false;offset=0;rate=1
  clearTimeout(tip)
  $('toast').hidden=true
  restore()
  if(!entry.hidden)entry.focus({preventScroll:true})
 }
 function setQuiet(b){
  quiet=b;main.classList.toggle('sc-zen',b)
  $('wake').hidden=!b
  if(b)notify('')
  sky.focus({preventScroll:true});resize()
 }
 function reset(){
  aim={x:0,y:0,k:1};point=-1;moving=false;resource='';target=null
 }
 function updateButtons(){
  tab.forEach((b,i)=>{press(b,view===views[i]);b.disabled=!alive&&i<2})
  press($('review'),!!film);$('review').disabled=!film&&capture.duration<350
  const showMarks=isMacro()&&labels&&point<0&&aim.k<=1.02
  press($('labels'),isMacro()?labels:trace)
  $('labels').querySelector('span').textContent=isMacro()?'标注':'轨迹'
  const icon=isMacro()?'label':'path'
  if($('labels').dataset.icon!==icon){
   $('labels').querySelector('svg').outerHTML=UI.icon(icon)
   $('labels').dataset.icon=icon
  }
  const title=isMacro()?'标注':'轨迹'
  $('labels').setAttribute('aria-label',title);$('labels').title=title
  $('film').hidden=!film;main.classList.toggle('sc-review',!!film)
  main.classList.toggle('sc-zen',quiet);$('wake').hidden=!quiet
  $('route').hidden=!field||isMacro()
  $('read').hidden=!!field&&!isMacro()
  $('flags').hidden=!showMarks
  $('call').hidden=point<0;main.classList.toggle('sc-detail',point>=0)
  $('nav').hidden=!(isMacro()&&aim.k>1.02)
  $('plus').disabled=aim.k>=5.99
  $('minus').disabled=aim.k<=1.01
  if(point>=0){
   const pt=desk.points[point]
   text($('sect'),desk.caption+'　·　结构示意')
   text($('heading'),pt.name);text($('prose'),pt.tip)
   if(shown)describe(shown,pt.id)
   jumps.forEach((b,i)=>press(b,i===point))
  }
  infoTime=-1;memo=null;resize()
 }
 function change(next){
  if(!alive&&next!=='map')return
  const keep=!isMacro()&&next!=='macro'?resource:''
  view=next;reset();resource=keep;updateButtons()
 }
 function focus(i){
  if(!alive||!Number.isInteger(i))return
  view='macro';resource='';target=null;point=(i+desk.points.length)%desk.points.length
  const pin=desk.points[point]
  aim={x:pin.aim?.[0]??pin.x,y:pin.aim?.[1]??pin.y,k:pin.zoom||2.6}
  $('call').scrollTop=0;moving=false
  updateButtons()
 }
 function fit(){
  reset();updateButtons();sky.focus({preventScroll:true})
 }
 function local(x,y){
  return result.body.inverse(x*ratio,y*ratio)
 }
 function manual(x,y,k){
  k=clamp(k,1,6)
  if(k<=1.021){fit();return}
  if(point!==-1)point=-1
  aim={x:clamp(x,-275,275),y:clamp(y,-142,142),k}
  updateButtons()
 }
 function toggleLabel(){
  if(!isMacro())trace=!trace
  else if(point!==-1||aim.k>1.02){reset();labels=true}
  else labels=!labels
  if(isMacro())saveSetting('labels',labels)
  updateButtons()
 }
 function bar(){
  const end=offset>=span-.1
  const phrase=play?'暂停回看':end?'重新播放':'播放回看'
  if($('go').title!==phrase){
   $('go').innerHTML=UI.icon(play?'pause':'play');$('go').setAttribute('aria-label',phrase);$('go').title=phrase
  }
  text($('rate'),rate+'×');$('rate').title='改变回看速度'
  $('rate').setAttribute('aria-label','回看速度 '+rate+'×')
  text($('elapsed'),timeLabel(offset))
  $('prior').disabled=offset<.00001;$('later').disabled=span-offset<.00001
  range.value=String(Math.round(offset));range.setAttribute('aria-valuetext',timeLabel(offset))
 }
 function jump(k,autoplay=false){
  offset=clamp(k,0,span);play=autoplay;prevTime=performance.now()
  dirty=true;memo=null;bar()
 }
 function stepFrame(direction){
  if(film)jump(R.adjacent(film,origin+offset,direction).at-origin)
 }
 function togglePlay(){
  if(!film)return
  jump(!play&&offset>=span-.1?0:offset,!play)
 }
 function exitFilm(){
  film=null;play=false;rate=1;offset=0;lastPaint=0
  updateButtons()
 }
 function review(prefix){
  if(film){exitFilm();return}
  if(capture.duration<350){notify('再看一会儿，镜头正在记录。');return}
  film=capture.copy();origin=film[0].at;span=film[film.length-1].at-origin
  const events=R.moments(film)
  $('cues').replaceChildren();$('events').replaceChildren()
  const hint=document.createElement('span')
  hint.textContent=events.length?'跳到':'本页的最近片段 · 拖动时间轴回看'
  $('cues').append(hint)
  range.max=String(Math.ceil(span))
  for(const e of film){
   if(!e.events.length)continue
   const mark=document.createElement('i')
   mark.style.left=(100*(e.at-origin)/span)+'%';$('events').append(mark)
  }
  for(const {name,at} of events){
   const b=document.createElement('button')
   b.textContent=name+' '+timeLabel(at-origin)
   b.onclick=()=>jump(at-origin)
   $('cues').append(b)
  }
  text($('length'),timeLabel(span))
  const wanted=events.find(a=>a.name===prefix)
  jump(wanted?wanted.at-origin:span)
  updateButtons()
 }
 function locate(key){
  resource=key||'';memo=null;dirty=true
 }
 function nearby(frame){
  if(!field||isMacro())return
  const items=field.list(frame)
  target=items.find(o=>o.key===resource)||null
  if(resource&&!target){
   if(!quiet&&!film)notify('这一处补给已经消失。')
   resource=''
  }
  const b=$('resource'),label=fly?'找补给':'看双泉'
  const lead=b.querySelector('strong'),sub=b.querySelector('span'),dist=b.querySelector('b')
  b.disabled=!items.length
  text(lead,target?.title||(!items.length?'暂无补给':label))
  text(sub,target?.value||'')
  text(dist,target?.distance||'')
  b.title=target?'定位下一处':fly?'定位最近的水果或水滴':'定位供能点'
  $('forget').hidden=!target
  b.style.setProperty('--mark',target?.tint||'var(--hot)')
 }
 function events(){
  $('light').onclick=()=>setLight((light+1)%desk.lights.length)
  $('labels').onclick=toggleLabel
  $('lab').onclick=()=>hide()
  $('resource').onclick=()=>{if(shown)locate(field.next(field.list(shown),resource)?.key)}
  $('forget').onclick=()=>locate('')
  $('zen').onclick=()=>setQuiet(true)
  $('wake').onclick=()=>setQuiet(false)
  $('review').onclick=()=>review()
  $('live').onclick=exitFilm
  $('go').onclick=togglePlay
  $('prior').onclick=()=>stepFrame(-1)
  $('later').onclick=()=>stepFrame(1)
  range.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();stepFrame(e.key==='ArrowRight'?1:-1)
   }
  }
  $('rate').onclick=()=>{
   const r=[1,.5,.25,.1,2]
   rate=r[(r.indexOf(rate)+1)%r.length];bar()
  }
  range.oninput=()=>jump(+range.value)
  $('prev').onclick=()=>focus(point-1)
  $('next').onclick=()=>focus(point+1)
  $('fit').onclick=$('unpin').onclick=fit
  $('minus').onclick=()=>manual(aim.x,aim.y,aim.k/1.44)
  $('plus').onclick=()=>manual(aim.x,aim.y,aim.k*1.36)
  $('meter').onclick=()=>{
   if(fly)review()
   else if(alive)focus(desk.points.findIndex(p=>p.id==='water'))
  }
  tab.forEach((b,i)=>b.onclick=()=>change(views[i]))
  spot.forEach((b,i)=>b.onclick=jumps[i].onclick=()=>focus(i))
  entry.onclick=()=>open()
  main.oncancel=e=>{
   e.preventDefault()
   if(quiet)setQuiet(false)
   else if(resource)locate('')
   else if(film)exitFilm()
   else if(aim.k>1.02)fit()
   else hide()
  }
  main.onkeydown=e=>{
   if(e.ctrlKey||e.altKey||e.metaKey||e.target.tagName==='INPUT')return
   if(e.key===' '&&e.target===sky){e.preventDefault();if(film)togglePlay();else review()}
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    const step=e.key==='ArrowRight'?1:-1
    if(film){e.preventDefault();stepFrame(step)}
    else if(point>=0){e.preventDefault();focus(point+step)}
   }
   if(e.key==='h'||e.key==='H')setQuiet(!quiet)
   if(!quiet&&/^[123]$/.test(e.key))change(views[Number(e.key)-1])
  }
}
 // Touch and mouse share the same inverse projection. A stationary tap
 // picks the nearest labelled organ. Two fingers can inspect any other area.
 const touches=new Map()
 function gesture(){
  const [a,b]=touches.values()
  if(!b)return
  const center=[(a[0]+b[0])/2,(a[1]+b[1])/2]
  const distance=Math.hypot(a[0]-b[0],a[1]-b[1])
  return {distance:Math.max(10,distance),center}
 }
 function pointer(){
  sky.onpointerdown=e=>{
   if(!result||e.button!==0)return
   sky.setPointerCapture(e.pointerId)
   touches.set(e.pointerId,[e.clientX,e.clientY])
   const m=gesture()
   const [x,y]=local(...(m?m.center:[e.clientX,e.clientY]))
   let item
   if(field&&result.window&&shown){
    const map=result.window,[sx,sy]=map.inverse(e.clientX*ratio,e.clientY*ratio)
    item=field.pick(field.list(shown),sx,sy,16*ratio/map.scale)
   }
   down={x,y,m,item,u:e.clientX,v:e.clientY,z:{...z},skip:false}
  }
  sky.onpointermove=e=>{
   if(!down||!result||!touches.has(e.pointerId))return
   const {u,v,x,y}=down
   touches.set(e.pointerId,[e.clientX,e.clientY])
   if(Math.hypot(e.clientX-u,e.clientY-v)<6&&touches.size===1&&!down.skip)return
   down.skip=true
   if(!isMacro())return
   const m=gesture()
   if(m&&down.m){
    moving=true
    const k=clamp(down.z.k*m.distance/down.m.distance,1.04,6)
    manual(x,y,k);return
   }
   if(!down.m&&aim.k>1.02){
    const [a,b]=local(e.clientX,e.clientY)
    moving=true
    const dx=x-a,dy=y-b
    aim={k:aim.k,x:clamp(z.x+dx,-275,275),y:clamp(z.y+dy,-142,142)}
    z={...aim};dirty=true
   }
  }
  sky.onpointerup=e=>{
   touches.delete(e.pointerId)
   if(!down)return
   const {skip,x,y,m,item}=down
   down=null;moving=false
   if(m||skip)return
   if(quiet){setQuiet(false);return}
   if(!isMacro()){
    if(item){locate(item.key===resource?'':item.key);return}
    if(resource){locate('');return}
    if(!alive)return
    if(Math.hypot(x,y)<340)change('macro')
    else if(view==='map')change('walk')
    else change('map')
    return
   }
   if(aim.k>1.02){fit();return}
   const picked=result.pick?.(x,y)
   if(picked){focus(desk.points.findIndex(p=>p.id===picked));return}
   let near=Infinity,id=0
   desk.points.forEach((p,i)=>{
    const pin=result.pins?.[i]||p
    const d=Math.hypot(x-pin.x,y-pin.y)
    if(d<near){near=d;id=i}
   })
   if(near<123)focus(id)
   else if(Math.hypot(x/326,y/147)<1.08)manual(x,y,2.66)
   else toggleLabel()
  }
  sky.onpointercancel=sky.onlostpointercapture=e=>{
   if(touches.delete(e.pointerId)){down=null;moving=false}
  }
  sky.addEventListener('wheel',e=>{
   if(!isMacro()||!result||!alive)return
   e.preventDefault()
   const [x,y]=local(e.clientX,e.clientY)
   const k=clamp(aim.k*Math.exp(clamp(-e.deltaY*.0029,-.53,.53)),1,6)
   manual(x+(aim.x-x)*aim.k/k,y+(aim.y-y)*aim.k/k,k)
  },{passive:false})
 }
 function describe(frame,id){
  const desc=desk.describe(frame,id)
  text($('values').querySelector('strong'),desc[0]);text($('values').querySelector('span'),desc[1])
 }
 function stamp(frame){
  const {s}=frame
  const state=film?'回看':loss?'画面已停 · 重连中':s.run?'实时':'世界暂停'
  text($('status'),s.slotName+' · '+state)
  text($('clock'),s.clock)
  const id=fly?'F-01':'P-'+String(s.serial).padStart(2,'0')
  text($('read'),id+'　'+(isMacro()?'结构示意':s.detail))
  text($('mode').querySelector('strong'),s.label)
  text($('mode').querySelector('span'),s.reason||s.detail)
  $('mode').title=desk.note
  text($('meter').querySelector('small'),fly?'模拟放电':'伸缩泡充盈')
  text($('meter').querySelector('b'),fly?s.spikes.toLocaleString('zh-CN'):Math.round(100*s.cell.volume)+'%')
  $('meter').title=fly?(film?'回现场':'回看本页的放电变化'):'近看前方的伸缩泡'
  $('meter').disabled=fly?!film&&capture.duration<350:!alive
  if(point>=0)describe(frame,desk.points[point].id)
  nearby(frame)
  const rows=film||capture.copy()
  UI.meter(meter,rows,frame)
  $('review').disabled=!film&&capture.duration<350
  $('shoot').disabled=shooting||!shown
  $('splash').hidden=true
  if(warm){
   warm=false
   if(!film&&!quiet&&labels&&isMacro()&&readSetting('intro','')!=='done'){
    notify(desk.tagline,3300);saveSetting('intro','done')
   }
  }
 }
 function setTime(t){
  if(film&&play){
   offset=Math.min(span,offset+Math.min(180,t-prevTime)*rate)
   if(offset>=span)play=false
   bar()
  }
  prevTime=t
  return film?R.read(film,origin+offset):capture.current(t,loss)
 }
 function annotate(item){
  if(!result?.macro||quiet||$('flags').hidden)return
  const marks=UI.layout(desk.points,item,result,ratio)
  for(const [i,p] of marks.entries()){
   const b=spot[i],x=(p.tx/ratio).toFixed(1)+'px',y=(p.ty/ratio).toFixed(1)+'px'
   if(b.style.left!==x)b.style.left=x
   if(b.style.top!==y)b.style.top=y
   UI.lead(c,p,ratio,'#e5fff7')
  }
 }
 function render(t){
  const dt=clamp(t-past,0,90);past=t
  const latest=capture.last
  const stalled=!latest||t-latestAt>2200
  if(stalled!==loss){
   loss=stalled;main.classList.toggle('sc-lost',loss);memo=null;dirty=true
  }
  if(!latest){
   if(t>3500)text($('splash'),'等待主世界连接，可以切回操控台查看状态。')
   return
  }
  if(fly&&point>=0&&desk.points[point].id==='wing'&&!moving&&result?.macro&&result?.pins){
   const wing=result.pins[point]
   const target=desk.points[point]
   aim.x=target.aim[0]+.89*(wing.x-target.x)
   aim.y=target.aim[1]+.89*(wing.y-target.y)
  }
  const smoothness=reduced||moving?1:1-Math.exp(-dt/98)
  for(const key of ['k','x','y'])if(aim[key]!==z[key]){
   const d=aim[key]-z[key]
   z[key]=Math.abs(d)<(key==='k'?.002:.035)?aim[key]:z[key]+d*smoothness
   dirty=true
  }
  if(!dirty&&t-lastPaint<(reduced?76:fly?23:26))return
  const frame=setTime(t)
  if(!frame)return
  const living=fly||frame.p.alive
  if(alive!==living){
   alive=living
   if(!alive)change('map')
   else change('macro')
  }
  if(!dirty&&frame.t===shown?.t&&frame.s===shown?.s&&!(film&&play))return
  shown=frame
  const freeze=!!film&&!play||!frame.s.run||loss&&!film
  result=screen.draw(c,frame,{view,light,zoom:z,trail:trace,margin,steady:point>=0||moving||reduced})
  annotate(frame)
  if(memo!==frame.s||t-infoTime>470||freeze&&dirty){
   stamp(frame);memo=frame.s;infoTime=t
  }
  if(!quiet&&target&&!isMacro())field.mark(c,result,target,ratio)
  dirty=false;lastPaint=t
 }
 function paint(t){
  if(!main.open)return
  try{if(!document.hidden)render(t)}
  catch(error){fail(error);return}
  anim=requestAnimationFrame(paint)
 }
 function add(state){
  try{
   latestAt=performance.now();capture.add(state,latestAt)
   if(recordGen!==capture.generation){
    recordGen=capture.generation
    if(capture.changed){
     const closed=!!film
     film=shown=result=null;play=false;rate=1;offset=0
     reset();z={...aim};touches.clear();down=null;infoTime=-1;dirty=true
     if(main.open){
      updateButtons()
      $('shoot').disabled=true
      if(closed)notify('世界或时间已切换，从当前画面重新记录。')
     }
    }else if(!film&&main.open){dirty=true;memo=null}
   }
  }catch(e){if(main.open)fail(e)}
 }
 events();pointer();setLight(light)
 $('shoot').disabled=true
 $('shoot').onclick=()=>{
  if(!shown||shooting)return
  shooting=true
  const metadata={view,light,zoom:{...z},point,resource:target,trail:trace,labels:!$('flags').hidden,film:!!film,name}
  const done=()=>{shooting=false;$('shoot').disabled=!shown}
  $('shoot').disabled=true
  try{
   const canvas=root.FinderPlate.draw(desk,shown,metadata)
   const file=[name,shown.s.slotName,metadata.film?'回看':'观察',desk.views[views.indexOf(view)],shown.s.t].join('-')
   canvas.toBlob(b=>{
    done()
    if(!b){notify('生成图片失败，请重试。');return}
    const a=document.createElement('a')
    a.href=URL.createObjectURL(b);a.download=file+'.png';document.body.append(a);a.click();a.remove()
    setTimeout(()=>URL.revokeObjectURL(a.href),60000)
    notify('已生成 '+canvas.width+' × '+canvas.height+' 的观察图版。')
    canvas.width=canvas.height=1
   },'image/png')
  }catch(e){
   console.warn('Cannot print view',e)
   notify('本次没有生成图版。')
   done()
  }
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){past=0;prevTime=0;if(film)jump(offset)}
  else {dirty=true;resize()}
 })
 if(!labQuery&&param.get('lens')!=='desk'&&(param.has('lens')||readSetting('view','finder')!=='desk')){
  open(false)
  const i=desk.points.findIndex(p=>p.id===param.get('lens'))
  if(i>=0)focus(i)
 }
 return {add,get open(){return main.open}}
}
root.QiFinder={
 attach(fly,restore){
  try{return start(fly,restore)}
  catch(error){
   console.warn('Cannot attach viewfinder',error)
   document.getElementById('scoper')?.remove();document.getElementById('sc-entry')?.remove()
   return null
  }
 }
}
})(globalThis)
