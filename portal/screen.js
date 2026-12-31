/* 微光之间 · a separate, on-demand film. It is not the island camera. */
window.QiScreen=(()=>{
 'use strict';
 const length=108,span=12;
 const scenes=[
  ['','灯塔','海鸟掠过晚霞，帆船正往灯塔的方向驶去。','天色暗了，岛上还有许多细小的动静。'],
  ['ants','蚁境','土层下，蚁后弯下触角，轻轻碰了碰卵。','借一点透过卵壳的光，看看里面的小生命。'],
  ['fungi','菌落','金色的小伞慢慢展开，露珠挂在伞缘。','绕到伞下，细小的孢子正从一道道菌褶间飘落。'],
  ['tree','一木','白头鹎停在乌桕枝上，低头衔起一颗白籽。','它一仰头，吞下种子。一片秋叶打着旋落下。'],
  ['flybrain','振翅','果蝇收起后翅，沿叶脉走向露珠。','它喝过水，梳理身体，又飞走了。镜头留在水滴前。'],
  ['ciliate','纤游','草履虫划动纤毛，身上一圈细浪依次荡开。','一枚伸缩泡渐渐充盈，忽然收缩。'],
  ['tide','游光','一尾蓝背金尾的小鱼迎面转身，穿过银色鱼群。','海月水母一收一放。长长的触手在身后舒展开。'],
  ['firefly','萤汀','一只萤火虫展开薄翅，尾端的光忽明忽暗。','月光洒在水上，两岸的萤火接连亮起。'],
  ['','归航','灯塔的光扫过夜海，一道流星划过天际。','明天，再来看看。']
 ];
 const has=names=>scenes.every(([app])=>!app||Object.hasOwn(names,app));
 const pad=n=>String(n).padStart(2,'0');
 const at=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60));
 const el=(tag,cls='',text)=>{
  const n=document.createElement(tag);
  if(cls)n.className=cls;
  if(text!=null)n.textContent=text;
  return n
 };
 const sprite=(node,index)=>{
  node.classList.add('sc-sprite');
  node.style.backgroundPosition=index%3*50+'% '+Math.floor(index/3)*50+'%';
 };
 let launch=null;
 function open(root,{names,album,appLink,route},id=''){
  if(!has(names)){
   root.append(route('← 回到栖岛','#','qi-act ghost'),el('p','qi-empty','短片里的部分应用已隐藏。'));
   return ()=>{}
  }
  const position=Math.max(0,scenes.findIndex(([app])=>app===id));
  const original=document.title;
  document.title='微光之间 · 栖岛';
  let current=-1,ready=false,pending=null,alive=true,attempt=0;
  const room=el('div','sc-room'),title=el('div','sc-title');
  const top=el('div','sc-top'),back=route('返回栖岛','#','sc-back');
  const h=el('h1','','微光之间');
  back.prepend(el('span','','←'));
  const label=el('span','sc-kicker','栖岛短片');
  title.append(h,label);
  const clock=el('span','sc-clock',at(position*span)+' / 01:48');
  top.append(back,title,clock);
  const stage=el('div','sc-stage'),projection=el('div','sc-film'),frame=el('div','sc-picture');
  const preview=el('button','sc-start'),video=el('video');
  video.playsInline=true;video.preload='none';
  video.setAttribute('aria-label','微光之间，栖岛自然短片');
  preview.type='button';
  const bulb=el('span','sc-glass');
  const big=el('strong','sc-name','微光之间');
  const prompt=el('span','sc-action','播放短片');
  const badge=el('span','sc-play');badge.setAttribute('aria-hidden','true');
  prompt.prepend(badge);
  bulb.append(big,prompt);preview.append(bulb);
  const bar=el('div','sc-line'),progress=el('i');
  bar.append(progress);bar.setAttribute('aria-hidden','true');
  frame.append(video,preview,bar);
  const ribbon=el('div','sc-under'),summary=el('div','sc-caption'),actions=el('div','sc-jump');
  const now=el('strong','sc-where'),sentence=el('span','sc-note');
  summary.append(now,sentence);
  ribbon.append(summary,actions);
  const status=el('p','sc-error');status.setAttribute('role','status');status.hidden=true;
  projection.append(frame,ribbon,status);
  const rail=el('nav','sc-list'),buttons=[];
  rail.setAttribute('aria-label','从任意一段播放');
  stage.append(projection,rail);
  const lower=el('div','sc-lower');
  const cc=el('button','sc-cc','画面描述');
  cc.type='button';cc.setAttribute('aria-pressed','false');
  const text=el('details','sc-read'),list=el('ol','');
  text.append(el('summary','','阅读分镜'),list);
  const fine=el('small','','全片为模拟动画，岛上的生长进度不会改变。');
  lower.append(text,cc,fine);
  let track;
  if(window.VTTCue&&typeof video.addTextTrack==='function'){
   track=video.addTextTrack('captions','中文 · 画面描述','zh');
   track.mode='hidden';
   cc.onclick=()=>{track.mode=track.mode==='showing'?'hidden':'showing';updateCC()};
   video.textTracks.addEventListener('change',updateCC)
  }else cc.hidden=true;
  function updateCC(){cc.setAttribute('aria-pressed',String(track?.mode==='showing'))}
  scenes.forEach(([app,place,line1,line2],index)=>{
   const stamp=at(index*span);
   const b=el('button','sc-chapter'),pic=el('span','sc-thumb');
   b.type='button';sprite(pic,index);pic.setAttribute('aria-hidden','true');
   b.append(pic,el('span','sc-place',place),el('time','',stamp));
   b.setAttribute('aria-label','从'+place+'开始播放，'+stamp);
   b.onclick=()=>play(index);
   buttons.push(b);rail.append(b);
   const entry=el('li'),jump=el('button','',stamp+'　'+place);
   jump.type='button';
   jump.onclick=()=>{play(index);frame.scrollIntoView({block:'center'})};
   entry.append(jump,el('span','',line1+line2));list.append(entry);
   if(!track)return;
   const a=index*span;
   track.addCue(new VTTCue(a+.74,a+5.66,line1));
   track.addCue(new VTTCue(a+6.02,a+11.37,line2))
  });
  function reveal(){
   if(!alive||current<0||rail.scrollWidth<=rail.clientWidth+1)return;
   const view=rail.getBoundingClientRect(),item=buttons[current].getBoundingClientRect();
   rail.scrollLeft+=item.left-view.left+(item.width-view.width)/2
  }
  const resize=window.ResizeObserver?new ResizeObserver(reveal):null;
  resize?.observe(rail);
  function mark(t,force=false){
   t=Math.min(length,Math.max(0,Number(t)||0));
   const i=Math.min(scenes.length-1,Math.floor(t/span));
   const [app,place,a,b]=scenes[i];
   const s=t-i*span<6?a:b;
   if(sentence.textContent!==s)sentence.textContent=s;
   clock.textContent=at(t)+' / 01:48';
   progress.style.transform='scaleX('+t/length+')';
   if(i===current&&!force)return;
   current=i;
   now.textContent=place;
   for(const [j,button] of buttons.entries()){
    if(i===j)button.setAttribute('aria-current','step');
    else button.removeAttribute('aria-current')
   }
   reveal();
   actions.replaceChildren();
   if(app){
    const link=app==='tide'?appLink({app,target:'main',dive:'jelly'},'潜镜看水母 ↗','sc-primary'):
      appLink({app,target:'main'},'去'+names[app]+' ↗','sc-primary');
    if(album.some(w=>w.id===app))actions.append(route('看留影','#film/'+app,'sc-secondary'));
    actions.append(link)
   }else if(i===8){
    actions.append(route('翻自然手记','#notes','sc-secondary'),route('读岛信  →','#letter','sc-primary'))
   }else actions.append(route('沿途留影',album.length?'#film':'#','sc-secondary'),route('登灯塔  →','#cape','sc-primary'))
  }

  function offer(index,retry=false){
   const title=scenes[index][1];
   const replay=index===0&&current===8&&video.ended;
   preview.className='sc-start';preview.style.backgroundPosition='';
   if(replay)preview.classList.add('sc-night');
   big.textContent='微光之间';
   prompt.lastChild.textContent=retry?'重新加载':replay?'再看一次':index?'从「'+title+'」开始':'播放短片';
   preview.setAttribute('aria-label',retry?'重新加载短片':replay?'再看一次':'播放短片，从'+title+'开始');
   preview.hidden=false;preview.disabled=false;preview.onclick=()=>play(index);
   video.controls=false;
  }
  function failed(message){
   if(!alive||!ready)return;
   attempt++;ready=false;pending=null;
   video.pause();status.hidden=false;status.textContent=message;
   offer(Math.max(0,current),true)
  }
  function seek(){
   if(!alive||!ready||pending==null||!video.readyState)return;
   const start=pending;pending=null;
   if(Math.abs(video.currentTime-start)>.07)video.currentTime=start
  }
  async function play(index){
   if(!alive)return;
   const action=++attempt;
   mark(index*span);
   status.hidden=true;
   if(!ready){
    ready=true;
    video.src='/coast.mp4';
    video.preload='auto'
   }
   video.controls=true;
   pending=index*span;
   if(!preview.hidden){
    prompt.lastChild.textContent='正在加载…';
    preview.disabled=true
   }
   try{
    seek();await video.play();
    if(!alive||action!==attempt)return;
    preview.hidden=true;preview.disabled=false;seek()
   }catch(e){
    if(!alive||action!==attempt)return;
    if(e.name==='AbortError'){
     if(!preview.hidden)offer(index);return
    }
    if(e.name==='NotAllowedError'){
     pending=null;offer(index);return
    }
    failed('暂时无法播放，请检查连接，或刷新页面后重试。')
   }
  }
  video.addEventListener('error',()=>failed('影片暂时无法加载，请重新登录或检查网络。'));
  video.addEventListener('loadedmetadata',seek);
  video.addEventListener('playing',()=>{
   if(!alive)return;
   const focus=document.activeElement===preview;
   preview.hidden=true;preview.disabled=false;seek();
   if(focus)video.focus({preventScroll:true})
  });
  function tick(){if(alive&&ready&&pending==null)mark(video.currentTime)}
  video.addEventListener('timeupdate',tick);video.addEventListener('seeked',tick);
  video.addEventListener('ended',()=>{if(alive){mark(length);offer(0)}});
  // A chapter link is a deliberate user gesture. Reloads and history
  // navigation always land on a silent poster.
  room.append(top,stage,lower);root.append(room);
  mark(position*span,true);offer(position);
  launch=()=>play(position);
  return ()=>{
   alive=false;launch=null;attempt++;resize?.disconnect();
   if(track)video.textTracks.removeEventListener('change',updateCC);
   video.pause();video.removeAttribute('src');video.load();
   document.title=original
  }
 }
 return {open,available:has,start(){launch?.()}};
})();
