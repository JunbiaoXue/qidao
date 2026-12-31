import {rig} from './rig.js';
import {controls} from './gestures.js';
import {isBrood} from './clutch.js';
import {icon,button,el,check,symbol,pad,clock,playOnIsland} from './key.js';
import {report,optics,presets,subject,chapterBar} from './cards.js';
import {storePicture} from './film.js';
import css from './room.css';

const mode=['1×','½×','¼×'];
const leanDevice=()=>matchMedia('(pointer:coarse)').matches||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;
const focus=el=>el?.isConnected&&el.focus({preventScroll:true});
const on=(el,key,fn,signal)=>el.addEventListener(key,fn,{signal});

export function mount(host,options,create){
  const {state,lens,pick,close,offline,chapter,preferences}=options;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const discard=new AbortController(),sig=discard.signal;
  const canvas=el('canvas','scene');canvas.tabIndex=0;
  canvas.setAttribute('aria-label','三维巢室，拖动环视，点选跟焦。左右键切换镜位，上下键缩放。');
  const style=el('style',null,css),screen=el('div','frame');
  el('div','shade',null,screen);
  host.replaceChildren(style,canvas,screen);
  host.className=chapter?'dn-body dn-inStudy':'dn-body';
  const observe=el('div','panel',null,host);observe.hidden=true;
  const reticle=el('div','target',null,screen);reticle.hidden=true;
  const compass=el('div','corner',null,screen);
  const notice=el('div','notice',null,screen);
  notice.setAttribute('role','status');notice.hidden=true;
  const tools=el('div','tools',null,screen);
  const deck=el('div','deck',null,screen);
  const dot=el('div','anchor',null,screen);
  const zoomPad=el('div','zoom',null,screen);
  const curtain=el('div','loading','正在调焦…',host);
  let b,guide,graph,disposed=false,quality=1,halt=false,raf=0,last=0,flap='',returnTo;
  let width=0,height=0,px=0,py=0,shots=0,prompt=0,slow=0,steady=0;
  let title='',speeds=0,ui=true,watch=null;
  const lean=options.lean??leanDevice();
  const S=()=>{
    if(!raf&&!disposed&&!halt&&!document.hidden)raf=requestAnimationFrame(draw)
  };
  function hint(text,ms=3130){
    clearTimeout(prompt);
    notice.hidden=!text;notice.textContent=text;
    if(text)prompt=setTimeout(()=>notice.hidden=true,ms)
  }
  function idle(){
    guide.touring(false);hint('');sync();S()
  }
  function dismiss(){
    if(!flap)return false;
    flap='';observe.hidden=true;observe.replaceChildren();
    screen.classList.remove('extra');sync();
    focus(returnTo);returnTo=null;return true
  }
  function change(id,immediate){
    dismiss();guide.touring(false);guide.go(id,immediate);hint('');
    sync();S()
  }
  function presentation(){
    dismiss();guide.touring(!guide.tour());sync();S();
    if(guide.tour())hint('自动巡镜 · 拖动可停留在这一处')
  }
  function togglePause(){
    guide.freeze();sync();S();
    hint(guide.paused()?'已定格 · 仍可环视和调焦':'继续观察',1710)
  }
  function tempo(){
    speeds=(speeds+1)%mode.length;
    guide.settings.speed=[1,.5,.25][speeds];sync();
    hint('动作回放 '+mode[speeds]+(guide.paused()?' · 已定格':''),1730)
  }
  function resize(){
    if(!graph||halt||disposed)return;
    const box=host.getBoundingClientRect();
    width=Math.max(1,Math.round(box.width));height=Math.max(1,Math.round(box.height));
    const ratio=Math.min(Math.max(1,devicePixelRatio||1),lean?1.76:2.225,
      (lean?1632:2616)/Math.max(width,height),
      Math.sqrt((lean?1296000:3380000)/(width*height)))*quality;
    const w=Math.max(2,Math.round(width*ratio)),h=Math.max(2,Math.round(height*ratio));
    if(w!==px||h!==py){px=w;py=h;graph.size(w,h);guide.resize(width/height)}
    S()
  }
  function conceal(v){
    dismiss();ui=!v;screen.hidden=v;
    if(v){
      focus(canvas);
      canvas.setAttribute('aria-label','纯净取景。轻点画面或按 H 显示工具。')
    }else{
      canvas.setAttribute('aria-label','三维巢室，拖动环视，点选跟焦');
      focus(b.clean)
    }
    hint('')
  }
  function back(){
    if(dismiss())return;
    if(!ui){conceal(false);return}
    if(close)close();else if(guide.tour()){guide.touring(false);sync();S()}
  }
  function zoom(f,x=.5,y=.5){
    guide.touring(false);
    guide.dolly(f,x,y);sync();hint('取景放大 '+Number(guide.zoom().toFixed(2))+'×',710);S()
  }
  function flip(n){
    guide.touring(false);guide.step(n);hint('');sync();S()
  }
  function reset(){
    guide.touring(false);guide.reset();sync();hint('已回到「'+guide.active().name+'」镜位',1350);S()
  }
  function spot(x,y,double){
    if(!ui){conceal(false);return}
    idle();
    const ok=guide.inspect(x,y,double);
    if(ok){
      const s=subject(guide,graph);
      hint(s.sign+(s.item&&isBrood(s.item)?' · '+s.status:' · 已跟焦'),2200)
    }
    sync();S()
  }
  function pickSubject(record){
    if(isBrood(record)){
      idle();dismiss();
      const pod=graph.brood.pods.find(p=>p.item.id===record.id);
      const visible=pod&&guide.pick(pod);
      sync();
      hint(record.label+' #'+record.id+(visible?'':' · 在下层，拖动换个角度'));
      S()
    }else change(record.stage==='worker'?'nurse':'room')
  }
  async function take(){
    if(!guide||disposed||halt||b.camera.disabled)return;
    const n=++shots;
    b.camera.disabled=true;
    try{
      const out=graph.photo(lean?2560:3840);
      if(disposed)return;
      const title=['蚁境',chapter?chapter.title:'入巢',chapter?pad(chapter.n+1)+chapter.label:options.source,'第'+state.day+'天',guide.active().name,pad(n)].join('-');
      await storePicture(out,title);
      if(!disposed)hint('已导出照片 · '+out.width+' × '+out.height)
    }catch(err){
      if(!disposed)hint('暂时无法生成高清照片，请稍后重试。')
    }finally{if(!disposed)b.camera.disabled=false;last=0;S()}
  }
  function sync(){
    if(!guide||!b)return;
    const p=guide.active(),f=subject(guide,graph);
    const stamp=[p.id,f.sign,f.status,speeds,flap,guide.tour(),guide.paused(),guide.selected()?.item?.id].join('|');
    if(stamp===title)return;
    title=stamp;
    b.who.textContent=f.sign;
    b.doing.textContent=f.status;
    b.cap.textContent=p.name;
    b.index.textContent=pad(guide.menu.list.indexOf(p)+1)+' / '+pad(guide.menu.list.length);
    b.rate.textContent=mode[speeds];
    b.rate.setAttribute('aria-label','动作速度 '+mode[speeds]+'，点按切换');
    b.next.title='下一镜';b.prev.title='上一镜';
    icon(b.pause,guide.paused()?'play':'pause',guide.paused()?'继续观察':'定格');
    check(b.tour,guide.tour());check(b.card,flap==='card');check(b.optic,flap==='optic');
    b.choose.setAttribute('aria-expanded',String(flap==='menu'));
    b.choose.setAttribute('aria-label','选择镜位，当前'+p.name);
    b.signature.setAttribute('aria-label',f.sign+'，查看观察卡');
    b.signature.classList.toggle('pin',!!guide.selected());
    b.tour.title=guide.tour()?'停止巡镜':'自动巡镜';
    b.tour.setAttribute('aria-label',b.tour.title)
  }
  function open(which,who,repeat=false){
    if(flap===which&&!repeat){dismiss();return}
    if(!repeat){returnTo=who;idle()}
    flap=which;
    observe.replaceChildren();observe.hidden=false;
    screen.classList.add('extra');observe.dataset.type=flap;
    const top=el('div','panelTop',null,observe);
    el('h2','heading',({menu:'选择镜位',optic:'光与镜头',card:'观察卡',examples:chapter?.title})[flap],top);
    const cancel=button(top,'round',null,'收起',dismiss,'close');
    const body=el('div','panelBody',null,observe);
    if(flap==='optic')optics(body,guide,()=>{sync();S()},()=>open(which,who,true));
    if(flap==='card')report(body,guide,graph,options,pickSubject);
    if(flap==='menu')presets(body,guide,change);
    if(flap==='examples')options.scenes(body);
    sync();
    if(!repeat)focus(cancel)
  }
  function build(){
    screen.removeAttribute('aria-hidden');
    if(close)button(compass,'back',null,options.previous||'返回巢穴剖面',()=>close(),'back');
    if(chapter)chapterBar(screen,chapter,open);
    const lab=el('div','location',null,compass);
    const name=el('div','title',null,lab);
    el('b','',chapter?chapter.title:'入巢',name);
    if(!chapter)el('span','',graph.floor.room?.name||'蚁后所在室',name);
    el('div','meta',options.source+' · '+(chapter?.date||clock(state.hour)),lab);
    const card=button(tools,'round',null,'观察卡',e=>open('card',e.currentTarget),'book');
    const optic=button(tools,'round',null,'光与镜头',e=>open('optic',e.currentTarget),'optics');
    const camera=button(tools,'round',null,'保存高清照片',take,'photo');
    const clean=button(tools,'round',null,'纯净取景',()=>conceal(true),'full');
    const signature=button(dot,'who',null,null,e=>open('card',e.currentTarget));
    const line=el('div','subject',null,signature);
    const who=el('strong','',null,line);line.insertAdjacentHTML('beforeend',symbol('expand'));
    const doing=el('div','doing',null,signature);
    const pause=button(deck,'pause',null,'定格',togglePause,'pause');
    const rate=button(deck,'rate',null,'切换动作速度',tempo);
    el('i','rail',null,deck);
    const prev=button(deck,'round',null,'上一镜',()=>flip(-1),'left');
    const choose=button(deck,'center',null,'选择镜位',e=>open('menu',e.currentTarget));
    const cap=el('b','',null,choose),index=el('small','',null,choose);
    choose.insertAdjacentHTML('beforeend',symbol('up'));
    const next=button(deck,'round',null,'下一镜',()=>flip(1),'right');
    el('i','rail',null,deck);
    const tour=button(deck,'tour','巡镜','自动巡镜',presentation,'tour');
    const minus=button(zoomPad,'round',null,'缩小',()=>zoom(1/1.29),'minus');
    const home=button(zoomPad,'round',null,'重置当前镜位',reset,'flat');
    const plus=button(zoomPad,'round',null,'放大',()=>zoom(1.29),'plus');
    b={card,optic,camera,clean,signature,who,doing,pause,rate,prev,choose,cap,index,next,tour,minus,home,plus};
    sync()
  }


  function key(e){
    if(disposed||e.metaKey||e.altKey||e.ctrlKey)return;
    const k=e.key.toLowerCase();
    if(k==='escape'){
      e.preventDefault();e.stopPropagation();
      if(halt){close?.();return}
      back();return
    }
    if(!guide||halt)return;
    if(flap||e.target?.matches('input,textarea,select'))return;
    if(k===' '&&e.target?.matches('button')&&e.target.matches(':focus-visible'))return;
    if(chapter&&(k==='pageup'||k==='pagedown')){
      e.preventDefault();chapter.flip(Math.max(0,chapter.n+(k==='pageup'?-1:1)));return
    }
    const fn={
      arrowleft:()=>flip(-1),arrowright:()=>flip(1),arrowup:()=>zoom(1.178),arrowdown:()=>zoom(.849),
      '=':()=>zoom(1.218),'+':()=>zoom(1.218),'-':()=>zoom(1/1.218),
      '0':reset,h:()=>conceal(ui),p:take,t:presentation,' ':togglePause,
      w:()=>guide.turnBy(0,.021),a:()=>guide.turnBy(-.021,0),
      s:()=>guide.turnBy(0,-.021),d:()=>guide.turnBy(.021,0)
    }[k];
    if(typeof fn==='function'){
      e.preventDefault();e.stopPropagation();
      if(/^[wasd]$/.test(k))idle();
      fn();S()
    }
  }
  function draw(ms){
    raf=0;
    if(disposed||halt||document.hidden||!graph)return;
    const dt=last?Math.max(0,(ms-last)/1000):0;
    last=ms;
    try{
      const {animating,dot}=guide.compose(dt);
      const track=ui&&dot&&dot.age<2.126&&Math.abs(dot.z)<1&&dot.x>0&&dot.x<1&&dot.y>0&&dot.y<1;
      reticle.hidden=!track;
      if(track){
        reticle.style.left=dot.x*100+'%';reticle.style.top=dot.y*100+'%';
        reticle.style.opacity=String(Math.min(1,(2.126-dot.age)*2.156))
      }
      if(!curtain.hidden){curtain.hidden=true;focus(canvas)}
      sync();
      if(dt&&animating&&dt<.233){
        if(dt>.042&&quality>.589){
          slow++;steady=0;
          if(slow>28){quality=Math.max(.58,quality*.801);slow=0;resize()}
        }else if(dt<.028){
          slow=Math.max(0,slow-1);steady++;
          if(steady>645&&quality<1){quality=Math.min(1,quality+.073);steady=0;resize()}
        }
      }
      if(animating)S();
      else last=0
    }catch(e){fallback()}
  }
  function fallback(){
    if(halt||disposed)return;
    halt=true;cancelAnimationFrame(raf);
    curtain.replaceChildren();curtain.hidden=false;
    el('b','','这里需要 WebGL 2',curtain);
    el('p','hint',offline?'用支持硬件加速的浏览器重开巢室。':'巢穴剖面和原有的微距观察仍可使用。',curtain);
    if(!offline){
      const link=playOnIsland(curtain,chapter?.n);
      if(link&&!chapter)link.textContent='看短片《三号的五十天》 ↗'
    }
    if(close)button(curtain,'pill','回到巢穴',null,close,'back');
    else button(curtain,'pill','重新打开',null,()=>location.reload(),'homeView');
    focus(curtain.querySelector('button'))
  }
  function dispose(){
    if(disposed)return;
    disposed=true;cancelAnimationFrame(raf);clearTimeout(prompt);
    discard.abort();watch?.disconnect();
    if(preferences&&guide){
      const {lamp,angle,gain,iris}=guide.settings;
      Object.assign(preferences,{lamp,angle,gain,iris})
    }
    try{graph?.dispose();graph?.renderer?.forceContextLoss()}catch{}
    graph=guide=b=null;
    host.replaceChildren()
  }
  on(document,'keydown',key,sig);
  on(canvas,'webglcontextlost',e=>{e.preventDefault();fallback()},sig);
  on(document,'visibilitychange',()=>{last=0;if(!document.hidden)S()},sig);
  on(window,'pagehide',e=>{if(!e.persisted)dispose()},sig);
  on(window,'pageshow',()=>{last=0;S()},sig);
  on(window,'resize',resize,sig);
  try{
    graph=create(canvas,{state,lean,pick,share:lens==='share'});
    guide=rig(graph,state,{lens,reduced});
    if(preferences)Object.assign(guide.settings,preferences);
    if((!guide.menu.map.has(lens)||lens==='brood'||lens==='nurse')&&lens!=='tour'&&pick>1){
      const target=graph.brood.pods.find(v=>v.item.id===pick);
      if(target&&lens!=='nurse'){guide.resize(host.clientWidth/Math.max(1,host.clientHeight));guide.pick(target)}
      else if(graph.nurse?.item.id===pick&&lens!=='brood')guide.go('nurse',true)
    }
    if(lens==='tour'&&!reduced)guide.touring(true);
    build();resize();
    controls(canvas,{
      poke:dismiss,
      turn(x,y){idle();guide.turnBy(x,y)},shift(x,y){idle();guide.shiftBy(x,y)},
      zoom,tap:spot
    },sig);
    if(typeof ResizeObserver!=='undefined'){watch=new ResizeObserver(resize);watch.observe(host)}
    if(!chapter&&(!pick||pick===1))hint(matchMedia('(pointer:coarse)').matches?'拖动环视 · 双指缩放 · 点选跟焦':'拖动环视 · 滚轮缩放 · 点选跟焦',4586);
    if(lens==='share'&&!graph.exchange)hint('这个时刻没有同室交哺记录，已回到巢室。');
    if(reduced&&!chapter)hint('按你的动态效果设置，镜头从静止开始。',3761);
    S()
  }catch(e){fallback()}
  return dispose
}
