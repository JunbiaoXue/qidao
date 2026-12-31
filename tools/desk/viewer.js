import {skies} from './shop.js';
import {listening} from './ear.js';
import {targets} from './pick.js';
import {motions} from './motion.js';
import {gestures} from './gesture.js';
import {sequence} from './walkthrough.js';
import {order,appNames,headings,title,closer} from './guide.js';
import {instruments} from './instruments.js';
import {gallery} from './album.js';
import {panels} from './panels.js';
import {tick,div,el,anchor,icon} from './kit.js';
import {storePicture} from '../burrow/film.js';
import {max,min,abs,mix,exp} from './lathe.js';
import css from './paper.css';

const levels=[.52,.63,.76,.91,1,1.16,1.37,1.6,1.81,2];
const maxArea=3732480;
const canFill=()=>!!document.fullscreenEnabled;
function limits(w,h,lean){
  const dpr=window.devicePixelRatio||1;
  const ceiling=min(2,max(1,dpr),Math.sqrt((lean?2359296:maxArea)/max(1,w*h)));
  return Math.max(0,levels.findLastIndex(n=>n<=ceiling+.003))
}
export function open(host,opt,room){
  const {home=false,names=appNames,place='desk',lens='',light='amber',expose=()=>{},
    sound,readFish,readLight,postmarks=[]}=opt;
  const list=order.filter(k=>names[k]),stations=[...list,'window','post'];
  const vis=[...stations,'desk'];
  const entry=vis.includes(place)?place:'desk';
  const sky=Object.hasOwn(skies,light)?light:'amber';
  const quietMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const root=div('room'),style=el('style','',css);
  const canvas=el('canvas','scene'),loading=div('warming');
  const ready=el('p','','正在擦亮玻璃…');
  const titleText=el('h1','',title);
  const ctl=new AbortController(),{signal}=ctl;
  const listen=(n,key,fn,o)=>n.addEventListener(key,fn,{signal,...o});
  canvas.setAttribute('aria-label','守塔人的书桌。点击物件走近。可拖移、双指缩放，按问号查看操作。');
  canvas.tabIndex=0;
  loading.setAttribute('role','status');
  loading.append(icon('lamp',48),titleText,ready);
  if(home)loading.append(anchor('回栖岛','#','back','pill'));
  root.append(style,canvas,loading);
  host.replaceChildren(root);
  const prev=document.title;
  document.title=title+' · 栖岛';
  document.body.classList.add('ds-visited');
  const cache=new Map(),stamped=new Set((Array.isArray(postmarks)?postmarks:[]).filter(k=>list.includes(k)));
  const reduce=quietMotion.matches;
  const lean=opt.lean??(navigator.hardwareConcurrency<=4||matchMedia('(max-width: 619px)').matches);
  let s,pt,m,ui,audio,walk,paper,raf=0,observer,loaded=false,failed=false;
  let w=0,h=0,quality=-1,maxQ=0,adapting=true,count=0,sum=0,streak=0;
  let now=0,last=-1,still=reduce,hidden=false,shift=0,signed=false;
  let readyAt=0,busy=false,first=false,pending='',shade='';
  let medium='auto',leaveAlbum;
  function exposeHere(){
    if(!home||!m||walk.active())return;
    const {station,lens,sky}=m.ink;
    expose(station,sky,lens,[...stamped])
  }
  const draw=()=>{
    if(!(raf||signal.aborted||failed||busy||!loaded||paper?.isOpen()||document.hidden))
      raf=requestAnimationFrame(frame)
  };
  function measure(){
    const q=levels[Math.max(quality,0)],factor=min(q,Math.sqrt(maxArea/(w*h)),4096/max(w,h));
    s.size(max(2,Math.round(w*factor)),max(2,Math.round(h*factor)));
    m.dolly.size(w,h);count=sum=0;last=-1
  }
  function size(){
    if(!s||failed||signal.aborted)return;
    const width=max(1,root.clientWidth),height=max(1,root.clientHeight);
    if(w===width&&h===height)return;
    w=width;h=height;
    maxQ=limits(w,h,lean);
    quality=medium==='fine'?maxQ:medium==='light'?min(maxQ,2):min(maxQ,lean?5:7);
    measure();draw()
  }
  function scale(){
    ui.zoom(m.dolly.zoom());draw()
  }
  function qualityMode(value){
    medium=value;adapting=medium==='auto';
    quality=medium==='fine'?maxQ:medium==='light'?min(maxQ,2):min(maxQ,lean?5:7);
    measure();draw()
  }
  function adjust(dt){
    if(still||!adapting||dt<.005||dt>.4||now<1.04)return;
    count++;sum+=dt;
    if(sum<1.43)return;
    const fps=count/sum;
    streak=fps>47?streak+1:0;
    let next=quality;
    if(fps<27&&quality>0)next=max(0,quality-(fps<16?2:1));
    if(streak>=2&&quality<maxQ)next=quality+1;
    if(next!==quality){
      quality=next;streak=0;measure()
    }
    count=sum=0
  }
  function pause(value=!still){
    still=!!value;
    last=-1;
    m.paused(still);
    audio.pause(still||document.hidden);
    ui.pause(still);draw()
  }
  function quiet(){
    hidden=!hidden;ui.quiet(hidden);
    if(hidden)canvas.focus({preventScroll:true});
    if(!hidden)ui.focus.focus({preventScroll:true});
    if(still)shift=+hidden;
    draw()
  }
  function end(restore=true){
    if(walk.active())walk.stop(false);
    if(restore&&hidden)quiet()
  }
  function weather(k){
    m.weather(k);ui.sky(k);
    audio.place(k,m.ink.station==='window'?1:.044);
    update();exposeHere();draw()
  }
  function update(){
    ui.actionBar(s,m.ink,stations);
    ui.zoom(m.dolly.zoom())
  }
  function change(key,lens,instant=false){
    if(!vis.includes(key))return;
    ui.hover('');
    pending=key;
    readyAt=m.change(key,lens,instant)+(!instant&&!still?.187:0);
    audio.place(m.ink.sky,key==='window'?1:.044);
    update();exposeHere();
    draw()
  }
  function arrive(key,lens){
    end();
    if(key==='lamp'){
      if(still)pause(false);
      m.action('lamp');draw();ui.show(m.ink.lit?'灯亮了':'灯灭了');return
    }
    change(key,lens)
  }
  function act(id,num,auto=false){
    if(!auto)end();
    if(id==='write'){present('write');return}
    if(id==='sky'){weather(num);return}
    if(id==='say'||id==='crossing')return;
    if(still&&['wash','wind','leap','bubbles','cap','seal','lamp'].includes(id))pause(false);
    if(id==='mist'&&m.ink.lens!=='pane'&&m.ink.sky!=='shower'){
      shade=m.ink.sky;weather('shower')
    }else if((id==='mist'||id==='sea')&&m.ink.lens==='pane'&&shade){
      const old=shade;shade='';weather(old)
    }
    const ok=m.action(id,num);
    if(!ok)return;
    if(id==='cap'&&num){
      const selected=s.dome.mushrooms.find(f=>f.id===num);
      if(selected&&selected.maturity!=='散孢')ui.show(selected.name+' '+num+' 号还小，伞下暂时没有孢子。')
    }
    if(id==='wind'&&m.ink.record&&!auto)ui.show('跨年夜 · '+m.ink.record.label+'。留意飞到半途时的钟点。');
    update();exposeHere();draw()
  }
  function step(d){
    if(walk.active()){walk.jump(now,d);draw();return}
    const {station}=m.ink;
    if(station==='desk'){
      if(w/h<1.35)slide(d);
      else arrive(stations[d<0?stations.length-1:0]);
      return
    }
    arrive(stations[(stations.indexOf(station)+d+stations.length)%stations.length])
  }
  function slide(d){
    const v=m.dolly.span(),target=d<0?(v>.04?0:-1):(v<-.04?0:1);
    m.dolly.slide(target);draw()
  }
  function zoom(k){
    if(m.ink.station==='desk')return;
    m.dolly.scroll(k);scale()
  }
  function events(){
    m.dolly.scroll(.01);scale()
  }
  function signs(){signed=!signed;ui.signs(signed)}
  function back(){
    if(paper.isOpen()){paper.close();return}
    if(hidden){quiet();return}
    if(walk.active()){end();return}
    if(m.ink.station!=='desk'){
      arrive('desk');ui.focus.focus({preventScroll:true})
    }else if(home)location.hash='';
    else present('help')
  }
  function begin(){
    if(!list.length){arrive('window');return}
    if(still)pause(false);
    if(!m.ink.lit)m.action('lamp');
    m.reset();walk.begin(now);
    ui.focus.focus({preventScroll:true});
    draw()
  }
  function present(key){
    last=-1;
    paper.show(key)
  }
  function fullscreen(){
    if(!canFill())return;
    const p=document.fullscreenElement?document.exitFullscreen():root.requestFullscreen();
    p?.catch(()=>ui.show('设备没有切换到全屏。'))
  }
  function copy(cap=1380){
    const frame=el('canvas');
    const factor=min(1,cap/max(canvas.width,canvas.height));
    frame.width=max(1,Math.round(canvas.width*factor));frame.height=max(1,Math.round(canvas.height*factor));
    frame.getContext('2d',{alpha:false}).drawImage(canvas,0,0,frame.width,frame.height);
    return frame
  }
  function remember(key,caption,img){
    const prior=cache.get(key);
    if(prior){prior.img.width=prior.img.height=1}
    cache.set(key,{key,caption,img,sky:m.ink.sky,station:m.ink.station})
  }
  function collect(){
    if(!pending||busy||!m.dolly.resting()||!still&&now<readyAt)return;
    const key=pending;pending='';
    if(key==='desk'&&!cache.has(key))remember(key,title,copy(1664));
    if(!list.includes(key))return;
    if(!stamped.has(key)){
      stamped.add(key);
      ui.ink(stamped,walk.active()?null:key);exposeHere()
    }
    remember(key,closer(s,m.ink),copy());
  }
  async function photo(){
    if(busy||!loaded||failed||paper.isOpen())return;
    busy=true;audio.play('camera',0);ui.show('正在冲印照片…');
    try{
      await tick();
      if(signal.aborted||failed)return;
      // A paused state change may still have a pending animation frame.
      // Sample once at the frozen playhead before starting the tile pass.
      m.update(now,0,shift);
      let pic;
      try{pic=s.photo(3840)}
      catch{pic=s.photo(2048)}
      const key=m.ink.station,caption=key==='desk'?title:closer(s,m.ink);
      const target=headings[key]+'-'+skies[m.ink.sky].title;
      await storePicture(pic,'栖岛-'+target);
      if(signal.aborted)return;
      remember('photo',caption,pic);
      ui.show('已取景 '+pic.width+' × '+pic.height+'，可用作明信片。')
    }catch{
      ui.show('照片没能存下来，仍可继续观察。')
    }finally{last=-1;busy=false;draw()}
  }
  function frame(ms){
    raf=0;
    if(signal.aborted||document.hidden||!loaded||busy||failed||paper?.isOpen())return;
    try{
      const elapsed=last>=0?max(0,(ms-last)*.001):0;
      last=ms;
      const dt=still?0:min(.138,elapsed);
      if(!still){
        now+=dt;shift=mix(shift,+hidden,1-exp(-dt*10.92))
      }
      if(abs(shift-(+hidden))<.002)shift=+hidden;
      walk.tick(now);
      const {dirty}=m.update(now,dt,shift);
      if(dirty)update();
      if(m.ink.station==='desk')ui.locate(pt,w,h,m.dolly);
      ui.live(s,m.ink);
      collect();
      if(!first){
        first=true;loading.remove();ui.focus.focus({preventScroll:true});
        root.classList.add('ds-here')
      }
      adjust(elapsed);
      if(!still)draw()
    }catch(err){fallback(err)}
  }

  function keydown(e){
    if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.defaultPrevented||failed||!loaded||busy)return;
    if(paper.isOpen())return;
    const k=e.key.toLowerCase(),hasAction=e.target?.closest?.('button,a,summary,input,select,textarea');
    if(hasAction&&(k===' '||k==='enter'))return;
    const go=()=>{
      const n=m.ink.station;
      if(n==='desk')signs();
      else if(n==='window'&&m.ink.painting)act('mist');
      else{
        const id={tree:m.ink.lens==='lift'?'flip':'lift',ants:'third',firefly:'wind',tide:'fish',ciliate:m.ink.lens==='eye'?'zoom':'look',fungi:m.ink.lens==='bell'?'lid':'cap',flybrain:'wash',post:'write',window:'mist'}[n];
        act(id,['zoom','fish'].includes(id)?1:undefined)
      }
    };
    const keys={
      'escape':back,'?':()=>present('help'),h:quiet,' ':()=>pause(),m:()=>audio.toggle(),
      c:photo,f:fullscreen,arrowleft:()=>step(-1),arrowright:()=>step(1),enter:go,
      arrowup:()=>zoom(1.23),arrowdown:()=>zoom(1/1.23),'+':()=>zoom(1.23),
      '=':()=>zoom(1.23),'-':()=>zoom(1/1.23),'0':events,'home':()=>arrive('desk'),
      l:()=>arrive('lamp'),p:()=>present('write'),g:()=>present('list')
    };
    if(!Object.hasOwn(keys,k)||e.repeat&&!['-','+','=','arrowup','arrowdown'].includes(k))return;
    e.preventDefault();keys[k]()
  }
  function free(){
    cancelAnimationFrame(raf);raf=0;
    observer?.disconnect();
    audio?.destroy();
    try{s?.dispose()}catch{}
    s=null;
    for(const {img} of cache.values())img.width=img.height=1;
    cache.clear();
    paper?.destroy();
    ui?.destroy()
  }
  function fallback(err){
    if(signal.aborted||failed)return;
    failed=true;
    if(err)console.warn('守塔人的书桌',err?.message||'暂时不能显示');
    free();
    root.replaceChildren(style);
    leaveAlbum=gallery(root,{...opt,names,list,stamped,expose,listen,failed:!!err})
  }
  function activity(){
    last=-1;
    if(failed)return;
    audio?.pause(document.hidden||still||paper?.isOpen());
    if(!document.hidden)draw()
  }
  async function boot(){
    try{
      const fish=typeof readFish==='function'?readFish(signal):Promise.resolve(null);
      const rows=await Promise.race([fish.catch(()=>null),new Promise(ok=>setTimeout(ok,591))]);
      await tick();
      if(signal.aborted||failed)return;
      s=room(canvas,{lean,fish:rows||opt.fish,visible:list});
      m=motions(s,{flat:reduce,sky,sound:(...args)=>audio.play(...args)});
      pt=targets(s);
      const hooks={sound:()=>audio.toggle(),photo,slide,fit:events,step,zoom,arrive,act,signs,quiet,back,
        hover:key=>ui.hover(key),pause:()=>pause(),wake:()=>ui.silent(hidden),hidden:()=>hidden,
        turn:v=>{m.action('turn',v);draw()},sky:k=>{shade='';weather(k)},
        album:()=>opt.switchMode({place:'album',light:m.ink.station,lens:m.ink.lens,postmarks:[...stamped]}),
        guiding:()=>walk.active(),dirty:draw,begin,end:()=>end(),panel:present,full:fullscreen};
      ui=instruments(root,list,names,home,hooks);
      audio=listening({...sound,changed:ui.audio,message:ui.show});
      paper=panels(root,{s,m,list,names,home,hooks,cache,stamped,activity,
        memo:opt.memo,letter:opt.letter,notify:ui.show,qualityMode,choice:()=>medium,sound:audio,stamp:opt.stamp,
        current:edge=>s.photo(edge),lighting:()=>m.ink.sky,listen});
      walk=sequence(list,{
        start:(key,light,verse)=>{
          ui.auto(true,verse);
          change(key);weather(light)
        },
        act:(id,num,line)=>{
          act(id,num,true);
          const r=m.ink.record;
          if(r?.gap&&id==='crossing')
            line='零点前后，它的两次闪光隔了 '+r.gap.toFixed(2)+' 秒。';
          ui.verse(line)
        },
        progress:ui.progress,
        stop:finished=>{
          ui.auto(false);update();exposeHere();
          if(finished)present('write')
        }
      });
      ui.full.hidden=!canFill();
      ui.full.dataset.full='';
      ui.guide(walk.duration);ui.signs(signed);ui.quiet(false);ui.auto(false);
      ui.sky(m.ink.sky);ui.audio(false);ui.ink(stamped);
      listen(document,'keydown',keydown);
      listen(document,'fullscreenchange',()=>{ui.screen(!!document.fullscreenElement);size()});
      listen(document,'visibilitychange',activity);
      listen(window,'pageshow',activity);
      listen(window,'pagehide',()=>audio.pause(true));
      listen(canvas,'webglcontextlost',event=>{event.preventDefault();fallback(new Error('图形上下文中断'))});
      listen(quietMotion,'change',()=>{
        m.flat(quietMotion.matches);
        if(quietMotion.matches)pause(true)
      });
      gestures(canvas,s,m,pt,[...stations,'lamp'],hooks,listen);
      observer=new ResizeObserver(size);observer.observe(root);size();
      loaded=true;
      pause(still);
      change(entry,lens,true);
      if(place==='tour'&&!still)begin();
      if(opt.record||opt.memo?.record)m.record(opt.record||opt.memo.record);
      else if(list.includes('firefly')&&typeof readLight==='function')
        readLight(signal).then(record=>{
          if(!record||signal.aborted||failed)return;
          m.record(record);if(opt.memo)opt.memo.record=record;update();draw()
        }).catch(()=>{});
      draw()
    }catch(e){fallback(e)}
  }
  if(place==='album')fallback(null);else boot();
  return ()=>{
    if(signal.aborted)return;
    ctl.abort();
    if(!failed)free();
    leaveAlbum?.();
    document.body.classList.remove('ds-visited');document.title=prev;root.remove()
  }
}
