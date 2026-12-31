/* Both films are on demand. The timeline never reads or advances a live simulation. */
window.QiScreen=(()=>{
 'use strict';
 const coast=[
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
 const burrow=[
  [0,'空巢','一线光掠过蚁后的复眼。','初生室已经封好，六只脚踩在松散的土粒上。'],
  [333,'第二枚卵','一根触角慢慢垂了下来。','右边那枚横着的卵就是三号。'],
  [592,'卵堆','巢里已有八枚卵。','蚁后弯下一根触角，碰了碰卵堆。'],
  [753,'孵化','挤在卵堆里的一小截身体长出了横纹。','三号先孵化了，二号还在卵壳里。'],
  [916,'幼虫','三号蜷着身体，弯起长着口器的一端。','旁边那枚浅褐色的茧里是七号。'],
  [1113,'结茧','三号也结了茧。','还没结茧的幼虫伏在茧上，身体微微起伏。'],
  [1284,'蛹期','八枚茧有些叠在一起，三号在下层。','镜头抬起来，蚁后在茧堆另一侧探出头。'],
  [1491,'羽化','三号刚羽化。浅褐色的身体上有两只黑眼睛。','它的触角慢慢伸开。'],
  [1704,'硬化','同一个位置，三十小时后。','褐色加深，腹部各节之间的边界更清楚了。'],
  [1815,'照料','三号接手照料幼体，体色已经很深。','顺着土坡看它走路，两组三足交替落地。'],
  [2099,'交哺','三号把采回的蜜露分给蚁后。','两副口器之间，一滴金色的液体微微拉长。'],
  [2345,'五十天','三号在巢室的一侧休息。','蚁后身边，三枚新卵紧挨着最后一枚茧。']
 ];
 // Projection of individual 3. Each row gives the incoming frame, overlap
 // and linear knots (relative frame, x and y in ten-thousandths). Occluded
 // centres use a visible tip of the same egg or cocoon. Never cross a cut.
 const path=[
  [333,0,[0,5965,6375,15,5967,6330,30,5968,6268,51,5963,6157,65,5954,6070,79,5939,5975,97,5911,5843,110,5885,5745,125,5850,5634,144,5807,5510]],
  [478,13,[0,4990,4994,47,4996,4985,113,5011,4966]],
  [592,8,[0,6487,5105,9,6502,5178,21,6526,5293,35,6557,5444,57,6606,5695,73,6638,5871,87,6663,6013,98,6680,6114,113,6699,6234,127,6713,6326,143,6724,6407,160,6731,6465]],
  [753,0,[0,5040,4950,36,5030,4951,71,5010,4957,100,4986,4971,162,4925,5020]],
  [916,17,[0,5035,4984,117,5000,5016,196,4986,5034]],
  [1113,20,[0,4963,4936,28,4955,4949,64,4940,4975,170,4880,5082]],
  [1284,18,[0,6088,5474,17,6044,5527,31,6002,5582,58,5918,5714,79,5855,5836,93,5816,5922,125,5738,6128,148,5693,6270,172,5656,6402,190,5636,6484,206,5622,6539]],
  [1491,0,[0,4628,4295,14,4608,4315,24,4586,4329,37,4549,4348,49,4507,4370,65,4442,4406,77,4388,4438,106,4249,4521,127,4152,4573,140,4097,4598,155,4039,4618,171,3985,4630,183,3950,4633,199,3910,4632,212,3883,4627]],
  [1704,18,[0,3988,4664,29,3929,4648,57,3881,4621,83,3854,4591,110,3839,4550]],
  [1815,15,[0,3948,4556,10,3929,4528,21,3909,4508,29,3899,4500,38,3892,4496,50,3891,4495,80,3904,4494,99,3905,4488]],
  [1915,0,[0,4269,3954,7,4266,3943,16,4262,3896,18,4263,3896,23,4266,3911,25,4266,3904,28,4265,3882,30,4265,3878,35,4271,3904,37,4271,3899,40,4270,3880,42,4270,3878,46,4275,3906,48,4276,3911,52,4275,3891,54,4275,3889,58,4278,3920,60,4279,3927,64,4278,3906,66,4278,3903,71,4282,3942,72,4283,3943,73,4283,3941,76,4283,3918,78,4283,3913,83,4289,3952,84,4289,3953,86,4290,3942,88,4291,3922,90,4293,3914,92,4296,3925,94,4299,3945,96,4302,3952,98,4304,3939,101,4308,3907,102,4310,3904,103,4311,3906,107,4320,3938,108,4322,3939,109,4324,3934,112,4329,3895,114,4333,3879,116,4337,3886,119,4345,3911,120,4348,3911,121,4350,3905,124,4355,3860,126,4359,3840,128,4365,3844,131,4373,3867,132,4375,3866,133,4377,3859,137,4383,3793,138,4385,3784,140,4389,3784,143,4396,3803,145,4399,3801,147,4401,3781,151,4403,3722,155,4404,3688,162,4403,3679,172,4387,3644,177,4375,3636,183,4356,3635]],
  [2099,0,[0,6082,6102,7,6103,6115,16,6139,6119,21,6161,6128,26,6183,6147,38,6240,6208,44,6275,6219,50,6316,6208,64,6424,6146,69,6464,6138,78,6537,6142,85,6600,6133,92,6669,6094,102,6775,6015,108,6839,5991,112,6882,5994,115,6913,6004,124,7007,6057,128,7048,6074,132,7088,6082,137,7137,6078]],
  [2237,12,[0,6952,5937,6,6994,5943,12,7042,5962,18,7095,5990,25,7164,6021,28,7196,6030,32,7242,6034,36,7290,6028,40,7342,6015,49,7467,5964,58,7602,5919,64,7695,5905,75,7870,5904,83,8003,5887,87,8072,5864,93,8175,5810,100,8294,5728,107,8402,5651]],
  [2345,13,[0,4409,725,6,4441,775,12,4477,831,24,4557,956,37,4654,1105,62,4852,1399,76,4960,1555,88,5047,1677,100,5127,1786,109,5182,1859,116,5221,1909,129,5284,1990,137,5317,2030,143,5338,2056,154,5369,2093]]
 ];
 function locate(time){
  const f=time*25;
  if(!(f>=path[0][0]&&f<2500))return null;
  const i=path.findLastIndex(row=>row[0]<=f);
  const [start,over,knots]=path[i],last=path[i+1]||[2500,0];
  const x=f-start;
  // The queen's near antenna crosses the egg for a fraction of a second.
  const visible=Math.min(1,(Math.abs(f-524)-2)/4);
  const fade=Math.min(visible,(x-over*.36)/5,(last[0]-f-last[1]*.36)/5);
  if(fade<1e-6)return null;
  let j=3;
  while(j+3<knots.length&&x>knots[j])j+=3;
  const p=Math.min(1,(x-knots[j-3])/(knots[j]-knots[j-3]));
  const axis=d=>knots[j+d-3]*(1-p)+knots[j+d]*p;
  return {x:axis(1)/100,y:axis(2)/100,fade}
 }
 const has=names=>coast.every(([app])=>!app||Object.hasOwn(names,app));
 const pad=n=>String(n).padStart(2,'0');
 const at=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60));
 const el=(tag,cls='',text)=>{
  const n=document.createElement(tag);
  if(cls)n.className=cls;
  if(text!=null)n.textContent=text;
  return n
 };
 const sprite=(node,index,third)=>{
  node.classList.add('sc-sprite');
  node.style.backgroundPosition=index%3*50+'% '+Math.floor(index/3)*(third?100/3:50)+'%';
 };
 let launch=null;
 function open(root,{names,album,appLink,route},id='',chapter=''){
  const third=id==='third';
  if(third?!names.ants:!has(names)){
   root.append(route('← 回到栖岛','#','qi-act ghost'),el('p','qi-empty','短片里的部分应用已隐藏。'));
   return ()=>{}
  }
  const titleText=third?'三号的五十天':'微光之间';
  const length=third?100:108;
  const scenes=third?burrow:coast;
  const startAt=i=>i>=scenes.length?length:third?scenes[i][0]/25:i*12;
  const position=third?(/^(?:[1-9]|1[012])$/.test(chapter)?Number(chapter)-1:0):
    Math.max(0,scenes.findIndex(([app])=>app===id));
  const original=document.title;
  document.title=titleText+' · 栖岛';
  let current=-1,ready=false,pending=null,alive=true,attempt=0;
  const room=el('div','sc-room'),title=el('div','sc-title');
  const top=el('div','sc-top'),back=route('返回栖岛','#','sc-back');
  const h=el('h1','',titleText);
  back.prepend(el('span','','←'));
  if(third)room.classList.add('sc-third');
  if(has(names)){
   const link=route(third?'微光之间':'三号的五十天',third?'#screen':'#screen/third','sc-switch');
   link.setAttribute('aria-label','切换短片，'+link.textContent);
   title.classList.add('sc-pair');
   h.setAttribute('aria-current','page');
   title.append(...(third?[link,h]:[h,link]))
  }else title.append(h,el('span','sc-kicker','栖岛短片'));
  const clock=el('span','sc-clock',at(startAt(position))+' / '+at(length));
  top.append(back,title,clock);
  const stage=el('div','sc-stage'),projection=el('div','sc-film'),frame=el('div','sc-picture');
  const preview=el('button','sc-start'),video=el('video');
  video.playsInline=true;video.preload='none';
  video.setAttribute('aria-label',titleText+'，栖岛自然短片');
  preview.type='button';
  const bulb=el('span','sc-glass');
  const big=el('strong','sc-name',titleText);
  const prompt=el('span','sc-action','播放短片');
  const badge=el('span','sc-play');badge.setAttribute('aria-hidden','true');
  prompt.prepend(badge);
  bulb.append(big,prompt);preview.append(bulb);
  const bar=el('div','sc-line'),progress=el('i');
  bar.append(progress);bar.setAttribute('aria-hidden','true');
  const matte=el('div','sc-matte'),pin=el('span','sc-locator');
  pin.setAttribute('aria-hidden','true');pin.hidden=true;
  matte.append(video);if(third)matte.append(pin);
  matte.append(preview,bar);frame.append(matte);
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
  const fine=el('small','',third?'十二幕来自同一座独立模拟蚁巢，主巢照常生长。':'全片为模拟动画，岛上的生长进度不会改变。');
  const expand=el('button','sc-expand','全屏');
  expand.type='button';expand.setAttribute('aria-pressed','false');
  // Keep the actual picture, captions and ant locator together, even in a
  // WebView that refuses element fullscreen. Never detach a playing video.
  const wideBar=el('div','sc-widebar'),shrink=el('button','sc-leave','退出大屏');
  const wideFind=el('button','sc-find','找三号'),wideCC=el('button','sc-switch-cc','画面描述');
  for(const b of [shrink,wideFind,wideCC])b.type='button';
  wideFind.setAttribute('aria-pressed','false');
  wideCC.setAttribute('aria-pressed','false');
  if(third)wideBar.append(wideFind);
  wideBar.append(wideCC,shrink);wideBar.hidden=true;frame.append(wideBar);
  frame.tabIndex=-1;
  let wide=false,local=false,timer=0,waiting=false;
  const quiet=[];
  function wake(){
   clearTimeout(timer);wideBar.classList.remove('sc-quiet');
   if(wide&&!video.paused&&preview.hidden)timer=setTimeout(()=>wideBar.classList.add('sc-quiet'),2600)
  }
  function resizeScreen(){
   const next=alive&&(local||document.fullscreenElement===frame);
   if(next===wide)return;
   wide=next;
   expand.setAttribute('aria-pressed',String(wide));
   frame.classList.toggle('sc-wide',wide);wideBar.hidden=!wide;
   if(wide){
    document.body.classList.add('sc-viewing');
    for(let child=frame;child&&child!==document.body;child=child.parentElement){
     for(const sibling of child.parentElement.children){
      if(child===sibling||sibling.inert||!(sibling instanceof HTMLElement))continue;
      sibling.inert=true;quiet.push(sibling)
     }
    }
    (preview.hidden?video:preview).focus({preventScroll:true})
   }else{
    document.body.classList.remove('sc-viewing','sc-no-top-layer');
    for(const node of quiet.splice(0))node.inert=false;
    if(alive)expand.focus({preventScroll:true})
   }
   wake()
  }
  async function leave(){
   if(local){
    local=false;
    if(frame.hasAttribute('popover')){
     if(frame.isConnected)frame.hidePopover();
     frame.removeAttribute('popover')
    }
    resizeScreen()
   }else if(document.fullscreenElement===frame){
    try{await document.exitFullscreen()}catch{}
   }
  }
  expand.onclick=async()=>{
   if(waiting||wide)return;
   waiting=true;
   try{
    if(document.fullscreenEnabled&&frame.requestFullscreen)await frame.requestFullscreen()
   }catch{}finally{waiting=false}
   if(!alive||!frame.isConnected)return;
   if(document.fullscreenElement!==frame){
    local=true;
    try{frame.setAttribute('popover','manual');frame.showPopover()}
    catch{frame.removeAttribute('popover');document.body.classList.add('sc-no-top-layer')}
   }
   resizeScreen()
  };
  shrink.onclick=leave;
  wideCC.onclick=()=>cc.click();
  const escape=e=>{
   if(local&&e.key==='Escape'){e.preventDefault();e.stopPropagation();leave()}
  };
  document.addEventListener('keydown',escape,true);
  document.addEventListener('fullscreenchange',resizeScreen);
  for(const event of ['pointermove','pointerdown','keydown','focusin'])frame.addEventListener(event,wake);
  video.addEventListener('pause',wake);video.addEventListener('playing',wake);
  const find=el('button','sc-find','找三号');
  find.type='button';find.setAttribute('aria-pressed','false');
  find.title='点亮标记，从第 2 幕开始跟随三号。全屏跟随请用画面下方的全屏键。';
  let trace=false,frameId=0;
  function spot(t){
   const point=trace&&preview.hidden?locate(t):null;
   pin.hidden=!point;
   if(point){
    pin.style.left=point.x+'%';pin.style.top=point.y+'%';
    pin.style.opacity=point.fade;
    pin.classList.toggle('sc-below',point.y<23)
   }
  }
  function follow(){
   if(!trace||!alive||!video.requestVideoFrameCallback||frameId)return;
   frameId=video.requestVideoFrameCallback((_,data)=>{
    frameId=0;
    if(!alive||!trace)return;
    spot(data.mediaTime);follow()
   })
  }
  function unwatch(){
   if(frameId)video.cancelVideoFrameCallback?.(frameId);
   frameId=0
  }
  if(third){
   actions.append(find);
   wideFind.onclick=()=>find.click();
   find.onclick=()=>{
    trace=!trace;
    find.setAttribute('aria-pressed',String(trace));wideFind.setAttribute('aria-pressed',String(trace));
    if(trace){
     follow();
     if(current===0&&(!preview.hidden||ready)){
      status.textContent='三号将在第 2 幕出现。';status.hidden=false
     }
    }else{
     unwatch();
     if(ready||status.textContent==='三号将在第 2 幕出现。')status.hidden=true
    }
    spot(video.currentTime)
   }
  }
  lower.append(text,cc,expand,fine);
  let track;
  if(window.VTTCue&&typeof video.addTextTrack==='function'){
   track=video.addTextTrack('captions','中文 · 画面描述','zh');
   track.mode='hidden';
   cc.onclick=()=>{track.mode=track.mode==='showing'?'hidden':'showing';updateCC()};
   video.textTracks.addEventListener('change',updateCC)
  }else cc.hidden=wideCC.hidden=true;
  function updateCC(){for(const b of [cc,wideCC])b.setAttribute('aria-pressed',String(track?.mode==='showing'))}
  scenes.forEach(([app,place,line1,line2],index)=>{
   const stamp=at(startAt(index));
   const b=el('button','sc-chapter'),pic=el('span','sc-thumb');
   b.type='button';sprite(pic,index,third);pic.setAttribute('aria-hidden','true');
   b.append(pic,el('span','sc-place',place),el('time','',stamp));
   b.setAttribute('aria-label','从'+place+'开始播放，'+stamp);
   b.onclick=()=>play(index);
   buttons.push(b);rail.append(b);
   const entry=el('li'),jump=el('button','',stamp+'　'+place);
   jump.type='button';
   jump.onclick=()=>{play(index);frame.scrollIntoView({block:'center'})};
   entry.append(jump,el('span','',line1+line2));list.append(entry);
   if(!track)return;
   const a=startAt(index),bEnd=startAt(index+1),middle=(a+bEnd)/2;
   for(const cue of [new VTTCue(a+.21,middle-.075,line1),new VTTCue(middle+.025,bEnd-.17,line2)]){
    if(third){cue.snapToLines=false;cue.line=index===11?68:index===7||index===8||index===9?11:15;cue.size=88}
    track.addCue(cue)
   }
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
   const i=scenes.findLastIndex((_,j)=>t+.0001>=startAt(j));
   const [app,place,a,b]=scenes[i];
   const s=t<(startAt(i)+startAt(i+1))/2?a:b;
   if(sentence.textContent!==s)sentence.textContent=s;
   clock.textContent=at(t)+' / '+at(length);
   progress.style.transform='scaleX('+t/length+')';
   if(i===current&&!force)return;
   current=i;
   now.textContent=place;
   for(const [j,button] of buttons.entries()){
    if(i===j)button.setAttribute('aria-current','step');
    else button.removeAttribute('aria-current')
   }
   reveal();
   if(third){
    if(ready&&!status.hidden)status.hidden=true;
    const old=actions.querySelector('a');
    const enter=old||route('进入这一幕 ↗','','sc-primary');
    enter.href='/apps/ants/?den=study&plate='+(i+1);
    enter.title='在新标签页观察第 '+(i+1)+' 幕 · '+place;
    enter.target='_blank';enter.rel='noopener';
    if(!old){
     const pause=()=>{if(ready)video.pause()};
     enter.addEventListener('click',pause);
     enter.addEventListener('auxclick',e=>{if(e.button===1)pause()});
     actions.append(enter)
    }
    return
   }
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
   const replay=index===0&&current===scenes.length-1&&video.ended;
   preview.className='sc-start';preview.style.backgroundPosition='';
   if(replay)preview.classList.add('sc-night');
   else if(third&&index)sprite(preview,index,true);
   big.textContent=titleText;pin.hidden=true;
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
   mark(startAt(index));
   status.hidden=true;
   if(trace&&index===0){
    status.textContent='三号将在第 2 幕出现。';status.hidden=false
   }
   if(!ready){
    ready=true;
    video.src=third?'/burrow.mp4':'/coast.mp4';
    video.preload='auto'
   }
   video.controls=true;
   pending=startAt(index);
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
  video.addEventListener('seeking',()=>{pin.hidden=true});
  video.addEventListener('error',()=>failed('影片暂时无法加载，请重新登录或检查网络。'));
  video.addEventListener('loadedmetadata',seek);
  video.addEventListener('playing',()=>{
   if(!alive)return;
   const focus=document.activeElement===preview;
   preview.hidden=true;preview.disabled=false;seek();
   if(focus)video.focus({preventScroll:true});
   wake()
  });
  function tick(){
   if(!alive||!ready||pending!=null)return;
   mark(video.currentTime);
   if(trace&&(!video.requestVideoFrameCallback||video.paused))spot(video.currentTime)
  }
  video.addEventListener('timeupdate',tick);video.addEventListener('seeked',tick);
  video.addEventListener('ended',()=>{if(alive){mark(length);offer(0)}});
  // A chapter link is a deliberate user gesture. Reloads and history
  // navigation always land on a silent poster.
  room.append(top,stage,lower);root.append(room);
  mark(startAt(position),true);offer(position);
  launch=()=>play(position);
  return ()=>{
   alive=false;launch=null;attempt++;resize?.disconnect();unwatch();
   document.removeEventListener('fullscreenchange',resizeScreen);
   document.removeEventListener('keydown',escape,true);
   if(wide){leave();resizeScreen()}
   clearTimeout(timer);
   if(track)video.textTracks.removeEventListener('change',updateCC);
   video.pause();video.removeAttribute('src');video.load();
   document.title=original
  }
 }
 return {open,available:has,hasFilms:names=>!!names.ants||has(names),start(){launch?.()}};
})();
