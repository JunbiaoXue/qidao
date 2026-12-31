import {controls} from '../burrow/gestures.js';
import {storePicture} from '../burrow/film.js';
import {rig,catalog,subjects,nextStep} from './views.js';
import {states} from './sun.js';
import {prepare} from './selection.js';
import {mount,sheetAt,icon} from './mount.js';

const nextPaint=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
const change=(el,value)=>{if(el.textContent!==value)el.textContent=value};
function relabel(el,txt){el.title=txt;el.setAttribute('aria-label',txt)}
function pressed(el,val){
  const target=String(!!val);
  if(el.getAttribute('aria-pressed')!==target)el.setAttribute('aria-pressed',target)
}
const nth=n=>String(n).padStart(2,'0');
const keys=['shots','water','leaves','help'];
const sizes=[.46,.58,.71,.87,1.03,1.27,1.5,1.76,2];
export function viewer(host,opts,create){
  const {doc,root,el,$,btn}=mount(host,opts);
  const collection=prepare(opts);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small=matchMedia('(pointer: coarse)').matches||navigator.deviceMemory<=4;
  const controller=new AbortController();
  const on=(target,event,cb)=>target.addEventListener(event,cb,{signal:controller.signal});
  let session=0,closed=false,raf=0,toastId=0,lastT,stage,rigging,actions;
  let saving=false,panel='',quiet=false,place=false,active=false;
  let leaf=collection.item,auto=opts.lens==='tour'&&!reduced;
  let lens=catalog.has(opts.lens)?opts.lens:'blade';
  let lamp=Object.hasOwn(states,opts.lamp)?opts.lamp:leaf.red?'dusk':'rain';
  let stamped='',marked='',still=false;
  let level=0,top=0,count=0,cost=0,cool=0;
  function toast(msg,ms=2700){
    clearTimeout(toastId);
    change($('toast'),msg);$('toast').hidden=false;
    toastId=setTimeout(()=>{$('toast').hidden=true},ms)
  }
  function invalidate(){
    if(!closed&&!raf&&!document.hidden&&active)raf=requestAnimationFrame(render)
  }
  function fit(reset=true){
    if(!rigging||closed)return;
    const width=Math.max(1,el.clientWidth),height=Math.max(1,el.clientHeight);
    const area=small?1340000:2770000;
    const max=Math.min(2,Math.max(1,devicePixelRatio||1),Math.sqrt(area/width/height),3724/Math.max(width,height));
    if(reset){
      composeSpace();
      top=Math.max(0,sizes.findIndex(v=>v>=max));
      level=top;cool=0;count=cost=0
    }
    const ratio=Math.min(max,sizes[level]);
    rigging.resize(Math.max(2,Math.round(width*ratio)),Math.max(2,Math.round(height*ratio)));
    invalidate()
  }
  function composeSpace(animate=false){
    if(!rigging||closed)return;
    if(panel!=='water')rigging.reserve(1,1,.5,.5,animate);
    else{
      const w=el.clientWidth,h=el.clientHeight;
      if(!w||!h)return;
      const box=$('water').getBoundingClientRect();
      const bar=doc.querySelector('.lights').getBoundingClientRect().bottom;
      if(box.left<.391*w&&box.top-bar>h*.269){
        const zone=Math.max(h*.25,box.top-bar);
        rigging.reserve(.99,zone/h,.5,(bar+.49*zone)/h,animate)
      }else{
        const left=Math.max(.309,box.left/w);
        rigging.reserve(left,.89,left*.487,.49,animate)
      }
    }
    invalidate()
  }
  const observer=new ResizeObserver(entries=>{
    if(entries.some(e=>e.target===el))fit();
    else if(panel==='water')composeSpace()
  });
  observer.observe(el);observer.observe($('water'));
  function adaptive(ms,now){
    if(!ms||ms>125||now<cool)return;
    count++;cost+=ms;
    if(count<46)return;
    const avg=cost/count;
    if(avg>46&&level>0){level--;fit(false);cool=now+1120}
    else if(avg<24&&level<top){level++;fit(false);cool=now+2800}
    count=cost=0
  }
  function settings(){
    const paused=still?manual:rigging.stopped();
    const walking=still?!manual:rigging.touring();
    btn('pause').innerHTML=icon(paused?'play':'pause');
    relabel(btn('pause'),paused?'继续播放':'暂停画面');
    pressed(btn('tour'),walking);pressed(btn('wander'),walking);
    for(const id in states)pressed(btn('sky-'+id),lamp===id);
    btn('cycle').innerHTML=icon(lamp);relabel(btn('cycle'),states[lamp].name+' · 切换光线');
    btn('low').hidden=lens!=='dew'||still;
    if(!still){
      const low=rigging.low();
      btn('low').innerHTML=icon('a')+'<span>'+(low?'抬高镜头':'贴近叶面')+'</span>';
      relabel(btn('low'),low?'抬高镜头':'贴近叶面');
      pressed(btn('slow'),rigging.setup.rate===.25);
      for(const k of ['angle','side']){
        const v=rigging.setup[k];
        $(k).value=v;change($(k+'Value'),v+'°')
      }
    }
  }
  function describe(id){
    lens=id;el.dataset.view=id;
    const info=catalog.get(lens);
    change($('title'),info.title);change($('note'),info.note);
    change($('whose'),still?'静态图鉴':collection.credit(leaf));
    change($('origin'),collection.sign(leaf,stage?.visitor(),still));
    change($('serial'),nth(info.i+1)+' / '+subjects.length);
    change(btn('shots').querySelector('span'),info.label);
    for(const {id} of subjects)pressed(btn('look-'+id),lens===id);
    for(const {key} of collection.sets){
      const b=btn('choose-'+key);if(b)pressed(b,key===leaf.key)
    }
    if(still)$('window').firstChild.style.backgroundPosition=sheetAt(info.i);
    settings()
  }
  function waterInfo(){
    const {joined,count,falling}=stage.liquid.drops.state();
    const state=count-falling+' 滴在叶面　·　汇合 '+joined+' 次';
    if(state===stamped)return;
    change($('dropCount'),state);stamped=state
  }
  function update(row){
    if(row.id!==lens)describe(row.id);
    const scale=Math.round(row.scale*10)/10;
    if(scale!==marked){
      marked=scale;change(btn('home').querySelector('span'),scale+'×');
      btn('plus').disabled=scale>=7;btn('minus').disabled=scale<=.63
    }
    const label=$('label');
    label.hidden=!row.dot;
    if(row.dot){
      const {x,y,label:name}=row.dot;
      label.style.left=x*100+'%';label.style.top=y*100+'%';
      label.classList.toggle('alt',x>.68);
      change(label.lastElementChild,name)
    }
    if(panel==='water')waterInfo()
  }
  let manual=true,stillTime=0,populated=false;
  function dropScene(){
    active=false;
    cancelAnimationFrame(raf);raf=0;lastT=undefined;
    actions?.abort();stage?.dispose();stage=rigging=actions=null
  }
  function gallery(){
    if(closed)return;
    session++;dropScene();still=true;manual=true;
    setPanel('');reveal(false);
    el.classList.add('still');el.dataset.busy='false';
    const album=document.createElement('div');album.className='album';
    album.setAttribute('role','img');album.setAttribute('aria-label','乌桕叶的微距图鉴');
    $('window').replaceChildren(album);$('label').hidden=true;
    btn('leaves').disabled=true;
    active=true;describe(lens);btn('shots').focus({preventScroll:true});
    if(auto){auto=false;play(false)}
    toast('三维显示不可用，已打开 11 张静态图鉴。',5100)
  }
  function render(t){
    raf=0;
    if(!active||closed||document.hidden||saving)return;
    const dt=lastT===undefined?0:Math.max(0,t-lastT);
    if(dt>0&&dt<15.5){invalidate();return}
    lastT=t;
    if(still){
      if(!manual){
        stillTime+=Math.min(120,dt);
        if(stillTime>6300){stillTime=0;describe(nextStep(lens,1))}
        invalidate()
      }
      return
    }
    try{
      const row=rigging.compose(Math.min(.099,dt/1000));
      update(row);
      if(row.moving){
        adaptive(dt,t);invalidate()
      }else lastT=undefined
    }catch(err){
      console.warn('叶片镜头无法继续',err);
      gallery()
    }
  }
  function stopTour(){
    if(still){manual=true;settings();return}
    if(rigging?.touring()){rigging.tour(false);settings()}
  }
  function reveal(on){
    quiet=on;
    el.classList.toggle('quiet',quiet);btn('reveal').hidden=!quiet;
    if(quiet){
      setPanel('');btn('reveal').focus({preventScroll:true});
      toast('按 H 或点右上角，恢复界面',1900)
    }else $('toast').hidden=true
  }
  function pipette(on){
    place=!!on;pressed(btn('pipette'),place);
    stage?.renderer.domElement.classList.toggle('placing',place);
    change($('waterHint'),place?'在叶面上轻点落水。再点一次「点叶滴水」就能重新对焦。':
      '把两滴水放得近一些，看它们汇成一滴。慢慢压低叶尖，哪一滴会先滑走？')
  }
  function setPanel(next,focus=false){
    const old=panel;
    if(panel==='water'&&next!=='water')pipette(false);
    panel=next;
    if(panel){
      stopTour();el.dataset.panel=panel;
      if(panel==='leaves'&&!populated){
        collection.populate($);populated=true;describe(lens)
      }
      if(panel==='water')waterInfo()
    }else delete el.dataset.panel;
    for(const key of keys){
      const ok=key===panel;
      btn(key).setAttribute('aria-expanded',String(ok));
      $(key).hidden=!ok
    }
    if((old==='water')!==(panel==='water'))composeSpace(true);
    if(focus){
      const target=panel?($(panel).querySelector('[aria-pressed="true"]')||btn('close'+panel)):old?btn(old):null;
      target?.focus({preventScroll:true});
      if(target&&panel)target.scrollIntoView({block:'nearest'})
    }
  }
  function go(next,{keep=false,low=false}={}){
    if(!catalog.has(next))return;
    if(!keep)setPanel('');
    stopTour();
    if(still){stillTime=0;describe(next)}
    else{
      rigging.go(next,false,low);
      describe(next);invalidate()
    }
  }
  function play(pausing){
    if(still){manual=pausing;stillTime=0}
    else rigging.pause(pausing);
    lastT=undefined;settings();invalidate()
  }
  function tour(){
    setPanel('');
    if(still)play(!manual);
    else{rigging.tour(!rigging.touring());settings();invalidate()}
  }
  function faucet(){
    stopTour();
    if(rigging.stopped())play(false);
    invalidate()
  }
  function dropAt(coords){
    const water=stage.liquid.drops;
    if(water.list.length>=40){toast('这片叶子已盛了 40 滴水，可以试试压低叶尖。');return}
    const bead=coords?rigging.place(...coords):water.newBead(.151);
    if(bead)faucet();
    else toast('请点叶片正面，避开访客与叶缘。')
  }
  function gesture(c,sig){
    const apply=(key,...p)=>{
      if(!active||saving)return;
      stopTour();rigging[key](...p);invalidate()
    };
    controls(c,{
      poke:()=>{
        if(!active||saving)return true;
        if(panel&&panel!=='water'){setPanel('');return true}
        return false
      },
      turn:(x,y)=>apply('turn',x,y),shift:(x,y)=>apply('shift',x,y),
      zoom:(s,x,y)=>apply('zoom',s,x,y),
      tap:(x,y,twice)=>{
        if(place){if(!twice)dropAt([x,y]);return}
        apply('pick',x,y,twice)
      }
    },sig)
  }
  async function openLeaf(target){
    const turn=++session;
    setPanel('');el.dataset.busy='true';$('label').hidden=true;
    dropScene();leaf=target;marked=null;
    const canvas=document.createElement('canvas');
    canvas.setAttribute('aria-label','乌桕微距 · 拖动旋转，轻点对焦，双击拉近');canvas.tabIndex=0;
    $('window').replaceChildren(canvas);
    await nextPaint();
    if(turn!==session||closed)return;
    try{
      actions=new AbortController();
      canvas.addEventListener('webglcontextlost',()=>{
        if(turn===session&&!closed)gallery()
      },{signal:actions.signal});
      stage=create(canvas,{lean:small,item:leaf,invalidate});
      rigging=rig(stage,{lens,lamp,reduced});
      fit();
      await stage.ready;
      if(closed||turn!==session)return;
      gesture(canvas,actions.signal);
      if(auto){auto=false;rigging.tour(true)}
      update(rigging.compose(0));describe(lens);
      active=true;el.dataset.busy='false';lastT=undefined;
      canvas.focus({preventScroll:true});
      invalidate()
    }catch(e){
      if(turn===session&&!closed){
        console.warn('无法打开三维微距',e);gallery()
      }
    }
  }
  async function photo(){
    if(!stage||saving)return;
    const turn=session;
    saving=true;
    btn('photo').disabled=true;
    toast('正在冲印这张照片…',30000);
    try{
      await nextPaint();
      if(closed||turn!==session)return;
      const image=stage.photo();
      await storePicture(image,'一木-'+catalog.get(lens).title+'-'+states[lamp].name);
      if(turn===session)toast('已生成原图　'+image.width+' × '+image.height)
    }catch{
      if(turn===session)toast('这次没能保存照片，试着缩小窗口后再拍。')
    }finally{
      saving=false;btn('photo').disabled=false;
      lastT=undefined;invalidate()
    }
  }
  function setSky(next){
    if(!Object.hasOwn(states,next))return;
    lamp=rigging.setup.lamp=next;
    settings();invalidate();
    if(btn('cycle').offsetWidth)toast(states[lamp].name,1200)
  }
  function incline(which,n){
    rigging.setup[which]=n;
    settings();faucet()
  }
  function click(k,keyboard=false){
    if(k==='leave'||k==='return'){opts.exit?.();return}
    if(!active||closed||saving)return;
    if(k==='reveal'||k==='hide'){reveal(!quiet);return}
    if(keys.includes(k)){setPanel(panel===k?'':k,keyboard);return}
    if(k.startsWith('close')){setPanel('',keyboard);return}
    if(k.startsWith('look-')){go(k.slice(5));if(keyboard)btn('shots').focus();return}
    if(k==='prev'||k==='next'){go(nextStep(lens,k==='next'?1:-1));return}
    if(k==='tour'||k==='wander'){tour();return}
    if(k==='pause'){play(!(still?manual:rigging.stopped()));return}
    if(still)return;
    if(k==='showLeaves'){setPanel('leaves',keyboard);return}
    if(k.startsWith('choose-')){
      const target=collection.sets.find(o=>o.key===k.slice(7));
      if(target&&target!==leaf)openLeaf(target);
      else setPanel('',keyboard);
      return
    }
    if(k.startsWith('sky-')){setSky(k.slice(4));return}
    if(k==='cycle'){
      const names=['rain','day','dusk','night'];
      setSky(names[(names.indexOf(lamp)+1)%names.length]);return
    }
    if(k==='home'||k==='clearView'){go(lens,{keep:panel==='water'});return}
    if(k==='plus'||k==='minus'){
      stopTour();rigging.zoom(k==='plus'?1.359:1/1.359);invalidate();return
    }
    if(k==='photo'){photo();return}
    if(k==='low'){go('dew',{low:!rigging.low()});return}
    if(k==='add'){dropAt();return}
    if(k==='pipette'){
      const on=!place;
      if(on&&(lens!=='blade'||rigging.level()!==1))go('blade',{keep:true});
      if(on)rigging.unpin();
      pipette(on);invalidate();return
    }
    if(k==='slow'){
      rigging.setup.rate=rigging.setup.rate===1?.25:1;
      faucet();settings();return
    }
    if(k==='tip'){incline('angle',33);return}
    if(k==='flat'||k==='reload'){
      if(k==='reload'){stage.liquid.drops.initial();rigging.unpin()}
      rigging.setup.angle=rigging.setup.side=0;
      settings();invalidate();return
    }
  }
  function keyboard(event){
    if(controller.signal.aborted||event.metaKey||event.ctrlKey||event.altKey)return;
    const key=event.key,elt=event.target;
    if(key==='Escape'){
      if(quiet)reveal(false);
      else if(panel)setPanel('',true);
      else if(opts.exit)opts.exit();
      else if(active&&!still)go(lens);
      event.preventDefault();event.stopPropagation();return
    }
    if(elt.localName==='input'||!active||saving)return;
    let command={ArrowLeft:'prev',ArrowRight:'next','-':'minus','=':'plus','+':'plus',
      h:quiet?'reveal':'hide',r:'home',' ':'pause',p:'photo',ArrowUp:'plus',ArrowDown:'minus'}[key.length===1?key.toLowerCase():key];
    if(!command||key===' '&&elt.localName==='button')return;
    event.preventDefault();event.stopPropagation();click(command,true)
  }
  on(doc,'keydown',keyboard);
  on(document,'keydown',event=>{
    // Keyboard focus can return to the dialog or body when a tray closes.
    if(!event.defaultPrevented&&event.target!==root&&
      (event.target===host||event.target===document.body))keyboard(event)
  });
  on(doc,'input',ev=>{
    const k=ev.target.id;
    if((k==='angle'||k==='side')&&rigging)incline(k,Number(ev.target.value))
  });
  on(doc,'click',ev=>{
    const key=ev.target.closest('button')?.dataset.act;
    if(key)click(key,!ev.detail)
  });
  on(document,'visibilitychange',()=>{
    lastT=undefined;
    if(document.hidden){cancelAnimationFrame(raf);raf=0}
    else invalidate()
  });
  openLeaf(leaf);
  return ()=>{
    if(closed)return;
    closed=true;session++;observer.disconnect();controller.abort();
    clearTimeout(toastId);dropScene();root.remove()
  }
}
