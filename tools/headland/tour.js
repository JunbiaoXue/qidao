import {times,skyNames,names,route,frame,placeName,base,targets,deskRoute} from './look.js';
import {crossing} from './sail.js';
import {PI,min,max,exp,clamp,hypot} from './stone.js';
import {decode,mark} from './postmark.js';
import {icon} from './icons.js';
import {seaside} from './sound.js';

const el=(tag,cls='',text)=>{
  const n=document.createElement(tag);
  if(cls)n.className='cp-'+cls;
  if(text)n.textContent=text;
  return n
};
const div=cls=>el('div',cls);
function setLabel(b,label){
  b.title=label;b.setAttribute('aria-label',label);
}
function button(k,caption,run,kind='tool',word=false){
  const b=el('button',kind);
  b.type='button';setLabel(b,caption);
  if(k)b.append(icon(k));
  if(word||!k)b.append(el('span','',caption));
  b.onclick=run;return b
}
function link(href,text,k,style='entry'){
  const a=el('a',style);
  a.href=href;if(k)a.append(icon(k));
  a.append(el('span','',text));return a
}
function group(tag,cls,label){
  const n=el(tag,cls);
  if(tag==='div')n.setAttribute('role','group');
  n.setAttribute('aria-label',label);return n
}
function active(b,pressed){b.setAttribute('aria-pressed',String(pressed))}
const presets={
  sail:'邮船升起两面帆，绕过西岸，在岛的背面看见长椅和松林。',
  aboard:'站在邮船的尾舵边，一阵风把前面的帆吹满。',
  bay:'海风从栈桥吹来。白帆和海鸥从岛前经过。',
  pier:'灯下放着一只木箱，石阶一路通到守塔人小屋。',
  house:'灰蓝的门边立着邮筒，屋顶升起一缕炊烟。',
  pine:'坐在松树下，望向两座山之间的水道。',
  lamp:'透镜一圈圈套在灯芯外，光束缓缓扫过海面。',
  flight:'跟着一只戴青色足环的海鸥，飞越灯室，回到栈桥。',
  book:'长椅上摊着守塔人的手记，右页画了三只海鸥。',
  chair:'松树下有张木椅，热茶放在手记旁边。',
  skiff:'两条绳子系着小艇。海浪托起船身，缆绳有时松，有时紧。',
  rail:'站在灯塔的护栏边。往下看岛，往上看天。'
};
const distance=([a,b],[x,y])=>hypot(x-a,y-b);
const dayIndex=id=>times.indexOf(id);
const seaward=place=>place==='sail'||place==='aboard';
const routeTime=place=>seaward(place)?crossing:75;
const flightStart=7.4;
const bow=place=>place==='flight'?flightStart:place==='sail'||place==='aboard'?35.75:3.09;
const pad=t=>String(Math.floor(t)).padStart(2,'0');
const hms=t=>pad(t/60)+':'+pad(t%60);
const zero=()=>({yaw:0,rise:0,zoom:1});

export function openCape(engine,root,options={}){
  const settings={home:false,album:[],fly:false,screen:false,sound:'/cape.mp3',...options};
  const {home,album,screen}=settings;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const bookmark=decode(settings.take);
  let live=true,paused=!!bookmark||reduced.matches,place=placeName(settings.place);
  let light=times.includes(settings.light)?settings.light:'dusk';
  let clock=bookmark?.clock??bow(place),rate=1;
  let last=0,raf=0,w=0,h=0,ratio=1,quality=1;
  let graph,broken=false,quiet=false,shifting=false,swipe=false,drag=null,caught=false;
  let vision=zero(),dest=zero(),change=1,loading=true,menu=false;
  let tipTimer,noteTimer,doorTimer,hideTimer,markTimer;
  const touch=new Map(),events=new AbortController(),listen=(n,kind,fn,details={})=>{
    n.addEventListener(kind,fn,{...details,signal:events.signal})
  };
  const lean=innerWidth<700&&innerHeight<1100||navigator.hardwareConcurrency<=4;
  const controls=div('ui'),top=div('top'),tools=group('div','tools','观景工具');
  const alerts=div('toast');alerts.setAttribute('role','status');alerts.hidden=true;
  const note=(label,delay=2500)=>{
    if(!live)return;
    alerts.textContent=label;alerts.hidden=false;
    clearTimeout(noteTimer);noteTimer=setTimeout(()=>alerts.hidden=true,delay)
  };
  const veil=div('veil'),canvas=el('canvas','world');canvas.tabIndex=0;
  canvas.setAttribute('role','img');
  const title=el('h1','title','灯塔岬');title.tabIndex=-1;
  const caption=el('span','caption'),brand=div('brand');
  const back=home?link('#','栖岛','back','back'):button('flat','回到海湾',()=>go('bay'),'back');
  setLabel(back,home?'返回栖岛':'回到海湾');
  brand.append(back,title,caption);
  const lighting=group('div','light','天色'),sky=[];
  for(let i=0;i<times.length;i++){
    const b=button(times[i],skyNames[i],()=>weather(times[i]),'weather',true);
    sky.push(b);lighting.append(b)
  }
  const mute=button('mute','打开海声',()=>audio.toggle());
  const audio=seaside(settings.sound,(on,busy)=>{
    active(mute,on);
    mute.replaceChildren(icon(on?'sound':'mute'));
    mute.classList.toggle('cp-busy',busy);
    setLabel(mute,busy?'正在听海，点按取消':on?'关闭海声':'打开海声')
  },note);
  const photo=button('photo','保存高清风景',save);
  const full=button('full','全屏',fullscreen),canFill=!!(document.fullscreenEnabled&&root.requestFullscreen);
  full.hidden=!canFill;
  const hide=button('eye','隐藏界面',()=>hideUI(true));
  const more=button('more','更多观景工具',()=>menuOpen(!menu),'tool cp-menu');
  more.setAttribute('aria-expanded','false');more.setAttribute('aria-controls','cp-extra');
  const extra=div('extra');extra.id='cp-extra';
  const guide=button('way','漫游指南',()=>{menuOpen(false);guideOpen(true)});
  extra.append(hide,full,guide);
  tools.append(mute,photo,extra,more);
  top.append(brand,lighting,tools);
  const dial=group('nav','places','海岬去处'),stations=[];
  for(const id of route){
    const b=button(id,names[id],()=>go(id),'place',true);
    stations.push(b);dial.append(b)
  }
  const dock=div('dock'),left=div('shore'),actions=div('stops');
  const play=button('pause','暂停画面',()=>freeze(!paused),'tool cp-onoff');
  const pitch=group('div','zoom','调整镜头');
  const far=button('minus','拉远',()=>adjust(1/1.224));
  const restore=button(null,'1×',()=>{reset();note('已回到原来的视角',1350)},'restore');
  setLabel(restore,'还原视角');
  const near=button('plus','拉近',()=>adjust(1.224));pitch.append(far,restore,near);
  left.append(play,actions);dock.append(left,dial,pitch);
  const hint=div('hint'),pointer=div('pointer');pointer.hidden=true;
  const timeline=group('div','time','海鸥航线'),scrub=el('input','seek');
  scrub.type='range';scrub.min=0;scrub.step=.05;
  const endTime=el('span','end');
  const readout=el('span','elapsed');
  const slow=button(null,'1×',()=>{
    setRate(rate===1?(seaward(place)?2:.5):1);
    note(rate===1?'恢复原速':seaward(place)?'两倍速绕岛':'半速跟飞',1100)
  },'rate');
  function setRate(n){
    rate=n;
    slow.textContent=n+'×';setLabel(slow,n===1?(seaward(place)?'两倍速绕岛':'半速跟飞'):'恢复原速')
  }
  const replay=button(null,'离桩',()=>{
    clock=seaward(place)?35.75:9.56;freeze(false);reset();dirty()
  },'start');
  timeline.append(replay,readout,scrub,endTime,slow);
  const restoreUI=button('restore','显示界面',()=>hideUI(false),'tool cp-unhide');
  restoreUI.hidden=true;
  const help=el('dialog','guide');
  help.setAttribute('aria-label','漫游指南');
  const exitHelp=button('close','关闭指南',()=>guideOpen(false));
  help.append(exitHelp,el('h2','','在灯塔岬散步'));
  const tips=[
    ['way','看四周','拖动画面环顾，用双指、滚轮或加减键调节远近。点倍数可以回正。'],
    ['lamp','上岸','试着点画面里的灯塔、栈桥和小屋。换一处落脚，再看看四周。'],
    ['bay','随船','在海湾点白帆，跟邮船绕岛。也可以上船，从尾舵边回望灯塔。'],
    ['flight','跟飞','每圈 75 秒。拖动时间条，可以停在离桩、掠过灯塔或回港的一刻。'],
    ['photo','留一张照片',home?'相机只拍风景。暂停画面，复制地址栏里的链接，下次就能接着看。':'相机只拍风景。工具栏和提示都会留在画外。']
  ];
  for(const [id,head,copy] of tips){
    const row=div('row'),body=div('copy');
    body.append(el('strong','',head),el('p','',copy));row.append(icon(id),body);help.append(row)
  }
  help.append(el('small','','方向键环顾　空格暂停　H 清屏　M 海声　Esc 返回'));
  help.addEventListener('close',()=>{last=0;dirty()});
  help.addEventListener('click',e=>{if(e.target===help){
    const r=help.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)guideOpen(false)
  }});
  controls.append(top,dock,timeline,hint);
  root.classList.add('cp-warming');
  root.append(canvas,veil,controls,pointer,alerts,restoreUI,help);
  const hover=matchMedia('(hover:hover)');

  function menuOpen(on){
    menu=on;tools.classList.toggle('cp-expand',on);
    more.setAttribute('aria-expanded',String(on))
  }
  function guideOpen(on){
    if(on){help.showModal();stopLoop()}
    else help.close()
  }
  function hideUI(on){
    quiet=on;root.classList.toggle('cp-quiet',on);controls.inert=on;
    menuOpen(false);hidePointer();
    restoreUI.hidden=!on;restoreUI.classList.remove('cp-fade');
    if(on){canvas.focus({preventScroll:true});retire()}
  }
  function retire(){
    if(!quiet)return;
    clearTimeout(hideTimer);restoreUI.classList.remove('cp-fade');
    hideTimer=setTimeout(()=>restoreUI.classList.add('cp-fade'),2400)
  }
  function hidePointer(){
    pointer.hidden=true;canvas.classList.remove('cp-point')
  }
  function freeze(v){
    paused=v;
    play.replaceChildren(icon(v?'play':'pause'));
    setLabel(play,v?'播放画面':'暂停画面');
    last=0;dirty();
    if(!loading)stamp()
  }
  function stamp(){
    clearTimeout(markTimer);
    if(!home||!live||!/^#cape(?:\/|$)/.test(location.hash))return;
    const hash='#cape/'+place+'/'+light+(paused?'/'+mark(clock,dest):'');
    if(location.hash!==hash){
      try{history.replaceState(history.state,'',hash)}catch{/* An embedded reader may forbid history writes. */}
    }
  }
  function remember(){
    if(!paused||!home)return;
    clearTimeout(markTimer);markTimer=setTimeout(stamp,185)
  }
  function weather(k,write=true){
    light=k;
    for(let i=0;i<sky.length;i++)active(sky[i],times[i]===k);
    graph?.choose(k);root.dataset.sky=k;
    change=reduced.matches?1:0;dirty();
    if(write){
      if(place==='house'&&home)renderPlace();
      stamp()
    }
  }
  function reset(){
    dest=zero();
    if(paused||reduced.matches)vision={...dest};
    dirty();remember()
  }


  function switchTo(id){
    const old=place;place=placeName(id);
    if(place==='flight'&&old!=='flight')clock=flightStart;
    if(!(seaward(old)&&seaward(place)))setRate(1);
    dest=zero();vision=zero();renderPlace();stamp();last=0;
    draw(0,true);dirty()
  }
  function go(id){
    if(!live||broken||loading)return;
    if(id.startsWith('#')){
      if(home)location.hash=id==='#glimmer'?(settings.fly?'#flash':'#'):id;
      return
    }
    menuOpen(false);hidePointer();clearTimeout(doorTimer);
    if(id===place){
      shifting=false;root.classList.remove('cp-moving');
      reset();
      if(place==='flight')clock=flightStart;
      return
    }
    if(reduced.matches||quiet){switchTo(id);return}
    shifting=true;root.classList.add('cp-moving');
    doorTimer=setTimeout(()=>{
      if(!live)return;
      switchTo(id);shifting=false;root.classList.remove('cp-moving');
    },153)
  }
  function renderPlace(){
    root.dataset.spot=place;
    caption.textContent=names[place];
    canvas.setAttribute('aria-label',names[place]+'。'+presets[place]);
    document.title='灯塔岬 · '+names[place]+' · 栖岛';
    for(let i=0;i<route.length;i++)active(stations[i],route[i]===base(place));
    timeline.hidden=place!=='flight'&&!seaward(place);
    if(!timeline.hidden){
      const sea=seaward(place),length=routeTime(place);
      timeline.setAttribute('aria-label',sea?'邮船航线':'海鸥航线');
      scrub.setAttribute('aria-label',sea?'绕岛进度':'跟飞进度');
      scrub.max=String(length-.05);endTime.textContent=hms(length);
      readout.textContent='';replay.textContent=sea?'迎风':'离桩';
      setLabel(replay,sea?'回到南岸迎风处':'回到海鸥起飞前');
      setRate(rate);
    }
    const more=(label,to)=>{
      const action=to.startsWith('#')?link(to,label):button(null,label,()=>go(to),'entry');
      action.append(icon('arrow'));actions.append(action)
    };
    actions.replaceChildren();hint.hidden=true;
    if(place==='bay')more('随船绕岛','sail');
    if(place==='sail')more('上帆船','aboard');
    if(place==='aboard')more('船外看帆','sail');
    if(place==='pier')more('看看小艇','skiff');
    if(place==='skiff')more('上岸','pier');
    if(place==='house'){
      if(home)more('进屋',deskRoute(light));
      if(home&&album.length)more('取岛信','#letter');
      if(!home)more('上灯塔','lamp')
    }
    if(place==='lamp')more('凭栏看海','rail');
    if(place==='rail')more('回灯室','lamp');
    if(place==='pine')more('看看长椅','chair');
    if(place==='chair')more('翻开手记','book');
    if(place==='book')more(home?'写自然手记':'坐下看海',home?'#notes':'pine');
    if(place==='flight')more('回栈桥','pier');
    if(place==='bay'||place==='pine'||place==='flight'||place==='rail'||seaward(place)){
      clearTimeout(tipTimer);
      hint.textContent=place==='bay'?(hover.matches?'拖动环看　·　滚轮拉近　·　点灯塔登顶':'拖动环看　·　双指拉近　·　点灯塔登顶'):
        place==='pine'?'坐一会儿，看看松枝间的海。':place==='rail'?'拖动视角，看看栏杆外的海。':
        place==='sail'?'绕岛一圈 2 分 30 秒　·　点白帆上船':
        place==='aboard'?'拖动环看　·　从船上点灯塔登顶':
        '青色足环　·　跟着海鸥绕岛一圈';
      hint.hidden=false;tipTimer=setTimeout(()=>hint.hidden=true,place==='bay'?5500:3900)
    }
  }
  function layout(hires=false){
    if(!graph||!live||broken)return;
    w=Math.max(1,Math.round(root.clientWidth));
    h=Math.max(1,Math.round(root.clientHeight));ratio=w/h;
    const long=Math.max(w,h);
    const scale=hires?Math.min((lean?2560:3840)/long,Math.sqrt((lean?4160000:8294400)/(w*h))):
       Math.min(devicePixelRatio||1,2.2,(lean?1590:2460)/long,Math.sqrt((lean?1330000:3540000)/(w*h)))*quality;
    graph.resize(Math.max(1,Math.round(scale*w)),Math.max(1,Math.round(scale*h)));
    dirty()
  }
  function viewAt(dest){
    return frame(place,clock,ratio,dest.yaw,dest.rise,dest.zoom)
  }
  function fit(next,immediate=false){
    const q=viewAt(next);
    dest={yaw:q.yaw,rise:q.rise,zoom:q.zoom};
    if(dest.yaw-vision.yaw>PI)vision.yaw+=2*PI;
    if(dest.yaw-vision.yaw<-PI)vision.yaw-=2*PI;
    if(paused||immediate||reduced.matches)vision={...dest};
    dirty();remember()
  }
  function pan(dx,dy,immediate=false){
    const orbit=place==='bay'||place==='lamp';
    const k=viewAt(dest).fov/54/max(242,h);
    const next={...dest,yaw:dest.yaw+dx*k*(orbit?-1.85:1.292),rise:dest.rise+dy*k*(orbit?1.309:.964)};
    fit(next,immediate)
  }
  function adjust(speed,immediate=false){
    fit({...dest,zoom:dest.zoom*speed},immediate);
    restore.textContent=Number(dest.zoom.toFixed(2))+'×';
    hint.hidden=true
  }
  function draw(dt=0,force=false){
    if(!live||!graph||broken)return;
    if(!paused&&!shifting&&!caught&&dt>0)clock+=dt*rate;
    let motion=false;
    for(const k of ['yaw','rise','zoom']){
      const diff=dest[k]-vision[k];
      if(Math.abs(diff)>.0001&&dt>0&&!reduced.matches){
        vision[k]+=diff*(1-exp(-dt*18));motion=true
      }else vision[k]=dest[k]
    }
    if(change<1)change=Math.min(1,change+dt*1.29);
    const view=viewAt(vision);
    try{
      graph.draw(clock,view.eye,view.target,{fov:view.fov,blend:change===1?1:1-exp(-dt*6.874),force});
    }catch{fail();return}
    audio.position(view.eye);
    if(!timeline.hidden){
      const q=clock%routeTime(place);
      if(!caught)scrub.value=String(q);
      const label=hms(q);
      if(readout.textContent!==label){
        readout.textContent=label;scrub.setAttribute('aria-valuetext',label)
      }
    }
    const text=Number(dest.zoom.toFixed(2))+'×';
    if(restore.textContent!==text)restore.textContent=text;
    lastView=view;
    return motion||change<1||(!paused&&!caught)
  }
  let lastView=null,slowSteps=0,stableSteps=0;
  function animate(ms){
    raf=0;
    if(!live||broken||!graph||document.hidden||help.open)return;
    const dt=last?clamp((ms-last)/1000,0,.086):0;
    last=ms;
    const keep=draw(dt);
    // Hysteresis prevents the scale hunting up and down on slower displays.
    if(!paused&&dt>.041&&quality>.59){
      slowSteps++;stableSteps=0;
      if(slowSteps>29){quality=Math.max(.58,quality*.814);slowSteps=0;layout()}
    }else if(dt<.022){
      slowSteps=Math.max(0,slowSteps-1);stableSteps++;
      if(stableSteps>621&&quality<1){quality=Math.min(1,quality+.08);stableSteps=0;layout()}
    }
    if(keep)dirty()
  }
  function dirty(){
    if(live&&graph&&!broken&&!raf&&!document.hidden&&!help.open)raf=requestAnimationFrame(animate)
  }
  function stopLoop(){
    last=0;cancelAnimationFrame(raf);raf=0;
  }
  function visibility(){
    if(document.hidden)stopLoop();
    else{last=0;dirty()}
    audio.visibility()
  }
  async function fullscreen(){
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else await root.requestFullscreen({navigationUI:'hide'})
    }catch{note('此窗口暂时不能全屏，可以用清屏看海。')}
  }
  async function save(){
    if(!graph||broken||!live||photo.disabled)return;
    photo.disabled=true;
    try{
      layout(true);draw(0,true);
      const still=document.createElement('canvas');
      still.width=canvas.width;still.height=canvas.height;
      still.getContext('2d',{alpha:false}).drawImage(canvas,0,0);
      const tag='栖岛-灯塔岬-'+names[place]+'-'+skyNames[dayIndex(light)];
      layout();draw(0,true);
      const blob=await new Promise(resolve=>still.toBlob(resolve,'image/png'));
      if(!blob||!blob.size)throw Error();
      if(!live)return;
      const a=el('a');a.download=tag+'.png';
      a.href=URL.createObjectURL(blob);
      root.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),44000);
      note('风景已拍下　'+still.width+' × '+still.height)
    }catch{
      layout();dirty();note('这次没拍下来，稍后再试。')
    }finally{photo.disabled=false}
  }


  function hit(x,y){
    if(!graph||!lastView||shifting||quiet||broken)return null;
    let best=null,score=2;
    const f=.5*h/Math.tan(lastView.fov*PI/360);
    for(const [p,r,id,label] of targets(place,clock,light,settings)){
      if(id===place)continue;
      const pt=graph.project(p);
      if(!pt||pt.z>1||pt.z<0||pt.depth<.11)continue;
      const a=(pt.x+1)*.5*w,b=(1-pt.y)*.5*h;
      const radius=max(hover.matches?17:25,min(f*r/pt.depth,min(w,h)*.27));
      const d=hypot(a-x,b-y)/radius;
      if(d<score&&d<1&&graph.visible(p,r)){best={id,label};score=d}
    }
    return best
  }
  function xy(e){
    const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]
  }
  function pointerdown(e){
    if(e.button!==0||shifting)return;
    hidePointer();menuOpen(false);hint.hidden=true;
    const p=xy(e);touch.set(e.pointerId,p);
    canvas.setPointerCapture(e.pointerId);
    if(touch.size===1){
      drag=p;swipe=false;canvas.classList.add('cp-drag')
    }else{
      swipe=true;drag=null;
    }
  }
  function pointermove(e){
    const p=xy(e);
    if(!touch.has(e.pointerId)){
      if(touch.size||e.pointerType!=='mouse')return;
      if(quiet){retire();return}
      const pick=hit(...p);
      if(!pick){hidePointer();return}
      if(pointer.textContent!==pick.label)pointer.textContent=pick.label;
      pointer.hidden=false;canvas.classList.add('cp-point');
      pointer.style.transform='translate3d('+clamp(p[0]+13,6,w-pointer.offsetWidth-6)+'px,'+max(p[1]-44,7)+'px,0)';
      return
    }
    const last=touch.get(e.pointerId);
    if(touch.size===1){
      if(drag&&distance(drag,p)>4)swipe=true;
      if(swipe)pan(p[0]-last[0],p[1]-last[1],true);
    }else if(touch.size===2){
      const other=Array.from(touch.entries()).find(([key])=>key!==e.pointerId)[1];
      const a=distance(other,last),b=distance(other,p);
      if(a>2&&b>2)adjust(b/a,true)
    }
    touch.set(e.pointerId,p);
  }
  function pointerup(e){
    if(!touch.delete(e.pointerId))return;
    const tap=e.type==='pointerup'&&drag&&!swipe&&distance(drag,xy(e))<7;
    drag=null;
    if(!touch.size)canvas.classList.remove('cp-drag');
    if(!tap)return;
    if(quiet){hideUI(false);return}
    const pick=hit(...xy(e));
    hidePointer();
    if(pick)go(pick.id);
  }
  function keydown(e){
    if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||!live||help.open||broken||loading)return;
    if(e.target===scrub&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
    const k=e.key.toLowerCase();
    if(k==='escape'){
      if(menu)menuOpen(false);
      else if(quiet)hideUI(false);
      else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
      else if(home)back.click();else go('bay')
    }
    else if(k==='h')hideUI(!quiet);
    else if(k==='m')audio.toggle();
    else if(k==='f'&&canFill)fullscreen();
    else if(k==='p')save();
    else if(k==='0'||k==='home')reset();
    else if(k==='+'||k==='=')adjust(1.161);
    else if(k==='-'||k==='_')adjust(1/1.161);
    else if(k===' '){
      if(e.target?.closest('button,a,input'))return;
      freeze(!paused)
    }
    else if(k==='arrowleft'||k==='arrowright')pan((k==='arrowleft'?1:-1)*max(h,320)*.0476,0);
    else if(k==='arrowup'||k==='arrowdown')pan(0,(k==='arrowup'?1:-1)*max(h,320)*.0476);
    else return;
    e.preventDefault()
  }
  const endScrub=()=>{if(caught){caught=false;last=0;dirty()}};
  listen(canvas,'pointerdown',pointerdown);listen(canvas,'pointermove',pointermove);
  for(const kind of ['pointerup','pointercancel','lostpointercapture'])listen(canvas,kind,pointerup);
  listen(canvas,'pointerleave',hidePointer);
  listen(canvas,'wheel',e=>{
    e.preventDefault();
    const scale=e.deltaMode===1?13:e.deltaMode===2?h:1;
    adjust(exp(-clamp(e.deltaY*scale*(e.ctrlKey?.008:.00137),-.256,.256)))
  },{passive:false});
  listen(scrub,'pointerdown',()=>{caught=true});
  for(const kind of ['pointerup','pointercancel','blur'])listen(window,kind,endScrub);
  listen(scrub,'input',()=>{
    clock=Number(scrub.value);last=0;draw(0,true);dirty();remember()
  });
  listen(document,'visibilitychange',visibility);
  listen(document,'fullscreenchange',()=>{
    full.replaceChildren(icon(document.fullscreenElement?'shrink':'full'));
    setLabel(full,document.fullscreenElement?'退出全屏':'全屏');
    layout();
  });
  listen(root,'pointerdown',e=>{if(!tools.contains(e.target))menuOpen(false)});
  listen(document,'keydown',keydown);
  listen(window,'resize',()=>{menuOpen(false);hidePointer();layout()});
  if(reduced.addEventListener)listen(reduced,'change',()=>{if(reduced.matches)freeze(true)});
  listen(canvas,'webglcontextlost',e=>{
    e.preventDefault();fail('图形连接已中断，重新打开就能回到灯塔。')
  });
  function fail(reason='这里需要 WebGL 2。请打开浏览器的图形加速，或换一个窗口试试。'){
    if(!live||broken)return;
    broken=true;stopLoop();audio.dispose();events.abort();
    graph?.dispose();graph=null;
    const state=div('loading');
    const retry=button(null,'重新打开',()=>location.reload(),'return');
    state.append(el('h1','','灯塔岬'),el('p','',reason),retry);
    if(home){
      state.append(link('#','返回栖岛','back','return'));
      if(screen)state.append(link('#screen','看栖岛短片','play','return'))
    }
    root.replaceChildren(state);
    root.classList.remove('cp-warming','cp-moving','cp-quiet')
  }
  const boot=()=>{
    if(!live||broken)return;
    try{
      graph=engine(canvas,{lean,light});
      layout();
      if(bookmark)fit(bookmark,true);
      weather(light,false);renderPlace();freeze(paused);
      if(bookmark)hint.hidden=true;
      draw(0,true);
      if(broken)return;
      loading=false;
      root.querySelector('.cp-loading')?.remove();
      root.classList.remove('cp-warming');
      title.focus({preventScroll:true});
      dirty();
    }catch{fail()}
  };
  const start=requestAnimationFrame(boot);
  return ()=>{
    live=false;stopLoop();cancelAnimationFrame(start);audio.dispose();events.abort();
    for(const timer of [tipTimer,noteTimer,doorTimer,hideTimer,markTimer])clearTimeout(timer);
    if(help.open)help.close();
    if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});
    graph?.dispose();graph=null;
    root.replaceChildren();
  }
}
