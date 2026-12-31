/* 蚁境 · 育幼镜. The plate stays on the hour at which it was opened. */
(function(root){
'use strict';
const stages=['egg','larva','pupa','worker'],noun=['卵','幼虫','蛹','工蚁'],events=['产下','孵化','结茧','羽化'];
const {min,max,round}=Math;
const pad=n=>String(n).padStart(2,'0'),clip=(x,a,b)=>min(b,max(a,x));
const pct=a=>(round(a.progress*1000)/10).toFixed(1)+'%';
const name=a=>noun[stages.indexOf(a.stage)]||a.label;
const day=h=>'第 '+(1+Math.floor(h/24))+' 天',clock=h=>day(h)+' · '+pad((h+14)%24)+':00';
const age=h=>(h>=24?Math.floor(h/24)+' 天 ':'')+(h%24||h<24?h%24+' 小时':'');
const index=a=>stages.indexOf(a.stage)*2+a.progress;
const atEnd=(a,to)=>min(to,a.died??to);
function sample(a,h,reel){
 if(!a||h<a.born)return null;
 if(!reel)return a;
 const i=atEnd(a,h)-reel.from,code=reel.tracks[a.id]?.[i]-1;
 if(!Number.isFinite(code)||code<0)return null;
 return {...a,stage:stages[Math.floor(code/1001)],progress:(code%1001)/1000,alive:h<a.died||a.died==null}
}
function first(family){
 const living=family.filter(a=>a.alive),pool=living.length?living:family;
 return [...pool].sort((a,b)=>index(b)-index(a)||(a.marks.worker??Infinity)-(b.marks.worker??Infinity)||a.born-b.born)[0]
}
// First unambiguous reversal; exact ties in the stored thousandths do not count.
function passing(a,b,reel){
 if(!a||!b||!reel)return null;
 let sign=0;
 const top=min(atEnd(a,reel.until),atEnd(b,reel.until));
 for(let h=max(a.born,b.born);h<=top;h++){
  const i=h-reel.from,one=reel.tracks[a.id][i],two=reel.tracks[b.id][i];
  if(!(one&&two)||one===two||h===a.died||h===b.died)continue;
  const direction=Math.sign(one-two);
  if(sign&&direction!==sign)return {h,id:direction>0?a.id:b.id};
  sign=direction
 }
 return null
}
function explain(a,b,others,h){
 if(!a.alive)return '记录停在'+clock(a.died)+'。'+(a.why||'它的一生到这里结束了。');
 if(b){
  if(!b.alive)return '#'+b.id+' 的记录停在'+clock(b.died)+'。图上保留了它最后的样子。';
  let early=a.born<b.born?a:b,late=a===early?b:a;
  const lead='#'+early.id+' 先被产下，相隔 '+age(late.born-early.born).trim()+'。';
  if(a.stage===b.stage){
   if(a.stage==='worker'){
    const left=a.marks.worker<=b.marks.worker?a:b;
    return lead+(a.marks.worker===b.marks.worker?'它们在同一小时羽化。':'先羽化的是 #'+left.id+'，两只工蚁相隔 '+age(Math.abs(a.marks.worker-b.marks.worker)).trim()+'。')
   }
   const d=round((a.progress-b.progress)*1000)/10;
   if(!d)return lead+'眼下两只在'+name(a)+'期的进度一样。';
   const ahead=d>0?a:b;
   return lead+'眼下 #'+ahead.id+' 在'+name(a)+'期领先 '+Math.abs(d).toFixed(1)+' 个百分点。'
  }
  return lead+'在同一时刻，#'+a.id+' 是'+name(a)+'，#'+b.id+' 是'+name(b)+'。两边的进度各自从进入这一阶段起算。'
 }
 const laid=others.filter(x=>x&&x.alive&&x.stage==='egg').sort((x,y)=>x.born-y.born);
 if(a.stage==='egg'){
  const earliest=laid[0],leader=first(laid);
  if(earliest&&leader&&leader.id===a.id&&earliest.id!==a.id&&a.progress>earliest.progress){
   return '比 #'+earliest.id+' 晚 '+age(a.born-earliest.born).trim()+'才被产下，却是此刻发育最快的一枚卵。试试把它们并排放在透光镜下。'
  }
  if(leader&&a.id!==leader.id&&leader.born>a.born&&leader.progress>a.progress)
   return '它比 #'+leader.id+' 更早来到巢里，发育进度却稍慢一些。同一间巢室里，每枚卵需要的时间也不一样。';
  return a.progress<.18?'蚁后把新卵拢在身边。胚胎最初的养分来自卵内，眼下还用不着喂食。':
   a.progress<.7?'透过卵壳，一道浅浅的弧线正沿着卵黄展开。把时间拉回刚产下那一刻，看看它从哪里开始。':
   '弯曲的胚体几乎贴住了卵壳。再往前一步，它就要离开卵黄，靠成蚁喂食了。'
 }
 if(a.stage==='larva')return '经过 '+age(a.marks.larva-a.born).trim()+'的卵期，它孵化了。现在每长大一点，都要靠巢里送来的食物。';
 if(a.stage==='pupa')return '幼虫期持续了 '+age(a.marks.pupa-a.marks.larva).trim()+'。丝茧里的它不再进食。把透光调高，可以看见折起的足和触角。';
 return '从一枚卵到一只工蚁，用了 '+age(a.marks.worker-a.born).trim()+'。'+(a.progress<1?'刚羽化时体色浅，外骨骼还在慢慢硬化。':'工蚁体色已经加深，可以回到巢室里跟着它走一会儿。')
}
function createNursery(actions){
 const $=id=>document.getElementById('br'+id),dialog=document.getElementById('brood');
 const play=$('Play'),time=$('Time'),pair=$('Pair'),light=$('Light'),prints=$('Print'),group=$('Family');
 const paint=root.BroodPlate.draw;
 const slides=[$('A'),$('B')].map(el=>({el,c:el.getContext('2d',{alpha:false}),image:document.createElement('canvas'),key:'',pos:null,sample:null}));
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let members=[],a=null,b=null,record=null,end=0,openedAt=0,now=0,source='',reader,delay,playing=false,run=0,finish,session=0;
 let chipKey='',loupe=false,playingAt=0,pending=0,lastMove=0,renderId=0,cross=null;
 const names=new Map();
 function updateInfo(s){
  $('Info').textContent=s
 }
 function point(s,x=.52,y=.54){
  const {width:w,height:h}=s.el.getBoundingClientRect();
  s.pos={x:clip(x,0,1),y:clip(y,0,1),w,h}
 }
 function showSlide(s){
  let {c,el,image,pos}=s;
  const w=el.width,h=el.height;
  c.drawImage(image,0,0,w,h);
  if(loupe){
   if(!pos){point(s);pos=s.pos}
   const k=w/max(1,pos.w),r=min(h*.29,w*.27,111*k);
   const x=clip(pos.x*w,r+3,max(r+3,w-r-3)),y=clip(pos.y*h,r+3,max(r+3,h-r-3));
   c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);
   c.shadowColor='#061214ab';c.shadowBlur=18*k;c.lineWidth=k*7;c.strokeStyle='#1b2e2b';c.stroke();c.shadowBlur=0;
   c.lineWidth=k*1.55;c.strokeStyle='#ffebb7';c.stroke();c.clip();
   const q=r/2.38;
   c.drawImage(image,clip(pos.x*w,q,w-q)-q,clip(pos.y*h,q,h-q)-q,2*q,2*q,x-r,y-r,r*2,r*2);
   const g=c.createRadialGradient(x,y,r*.58,x,y,r);g.addColorStop(0,'#f3ffff00');g.addColorStop(.87,'#f3ffff05');g.addColorStop(1,'#fffde467');c.fillStyle=g;c.fill();
   c.beginPath();c.arc(x,y,r-5*k,-2.5,-1.53);c.strokeStyle='#ffffeef0';c.lineWidth=k*2.5;c.stroke();
   c.restore()
  }
 }
 function render(s,fast=false,move=0){
  if(!dialog.open||!s.sample||s.el.parentElement.hidden)return;
  const g=s.el.getBoundingClientRect();
  if(!g.width||!g.height)return;
  const k=min(loupe?max(2.5,devicePixelRatio):max(1.4,devicePixelRatio),2350/g.width,1670/g.height);
  const w=round(g.width*k),h=round(g.height*k);
  if(s.el.width!==w||s.el.height!==h){
   s.el.width=s.image.width=w;s.el.height=s.image.height=h;s.pos=s.pos?{...s.pos,w:g.width,h:g.height}:null
  }
  const x=s.sample,key=[x.id,x.stage,x.progress,x.alive,w,h,light.value,fast,move].join('/');
  if(key!==s.key){
   s.key=key;
   paint(s.image.getContext('2d',{alpha:false}),x,{light:light.valueAsNumber/100,motion:move,fast})
  }
  showSlide(s)
 }
 function redraw(fast=false){
  for(const s of slides)render(s,fast);
  clearTimeout(finish);
  if(fast&&!playing)finish=setTimeout(()=>redraw(false),160);
  if(!fast)wriggle()
 }
 function wriggle(){
  cancelAnimationFrame(renderId);
  if(!dialog.open||reduced.matches||playing||loupe||document.hidden||!slides.some(s=>s.sample?.stage==='larva'&&s.sample.alive))return;
  renderId=requestAnimationFrame(ms=>{
   if(ms-lastMove>95){
    lastMove=ms;
    for(const s of slides)if(s.sample?.stage==='larva'&&s.sample.alive){
     const t=ms/1900+s.sample.id*.74,flex=round(14*Math.max(0,Math.sin(t))**4*(.7+.3*Math.cos(t*6)))/14;
     if(s.flex!==flex){s.flex=flex;render(s,false,flex)}
    }
   }
   wriggle()
  })
 }
 function setLoupe(show){
  loupe=show;$('Loupe').setAttribute('aria-pressed',String(show));$('Slides').classList.toggle('enlarged',show);
  if(show)stop();redraw();
 }
 for(const s of slides){
  const n=s.el;
  let grab=null,travel=0;
  function track(e){const box=n.getBoundingClientRect();point(s,(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height);showSlide(s)}
  n.onpointermove=e=>{
   if(grab!=null)travel+=Math.abs(e.movementX)+Math.abs(e.movementY);
   if(loupe)track(e)
  };
  n.onpointerdown=e=>{if(e.button!==0)return;grab=e.pointerId;travel=0;if(loupe){n.setPointerCapture(grab);track(e)}};
  n.onpointercancel=()=>{grab=null};
  n.onpointerup=e=>{if(grab!==e.pointerId)return;grab=null;if(travel<6){track(e);setLoupe(!loupe)}}
 }
 $('Loupe').onclick=()=>setLoupe(!loupe);
 light.oninput=()=>{stop();redraw(true)};
 light.onchange=()=>redraw(false);
 new ResizeObserver(()=>{if(dialog.open)redraw()}).observe($('Slides'));
 function bounds(){
  const hi=min(atEnd(a,end),b?atEnd(b,end):end);
  return {lo:max(a.born,b?.born??0),hi}
 }
 function change(id){
  stop();
  const item=members.find(q=>q.id===id);
  if(!item)return;
  if(!b)a=item;
  else if(item===a){a=b;b=item}
  else b=item;
  const {lo,hi}=bounds();
  if(lo>hi){b=null;a=item}
  select(true)
 }
 function select(go=false){
  const {lo,hi}=bounds();
  now=go?hi:clip(now,lo,hi);
  chipKey='';
  const valid=!!record&&hi>lo;
  cross=passing(a,b,record);
  if(record)updateInfo((hi>lo?'可回看 '+age(hi-lo).trim()+' · 拖动时间轴逐时查看':'首次记录')+(hi<end?' · 末次观察':end<openedAt?' · 育幼期':''));

  time.min=lo;time.max=hi;
  time.disabled=play.disabled=$('End').disabled=!valid;
  $('Clock').title=clock(lo)+' 至 '+clock(hi);
  $('Slides').classList.toggle('paired',!!b);
  slides[1].el.parentElement.hidden=!b;
  pair.setAttribute('aria-pressed',String(!!b));
  pair.textContent=b?'单独看 #'+a.id:'同窝对照';
  pair.hidden=members.length<2||!record&&members.some(a=>!a.alive);
  $('Hint').textContent=b?'换对照':'同窝';
  for(const [id,n] of names){
   n.setAttribute('aria-pressed',String(id===a.id||id===b?.id));
   n.classList.toggle('brOther',id===b?.id);
  }
  const focus=names.get(b?.id??a.id);
  if(focus){
   const box=focus.getBoundingClientRect(),g=group.getBoundingClientRect();
   if(box.right>g.right||box.left<g.left)group.scrollLeft+=box.left-g.left+.5*(box.width-g.width);
  }
  draw()
 }
 pair.onclick=()=>{
  stop();
  if(b)b=null;
  else{
   const pool=members.filter(q=>q.id!==a.id&&q.born<=atEnd(a,end)&&a.born<=atEnd(q,end));
   const alive=pool.filter(x=>x.alive);
   b=(alive.length?alive:pool).find(q=>q.born<a.born)||first(pool)||null;
   if(!b){updateInfo('两份记录的时间没有重合。');return}
  }
  select(false)
 };
 function setMarks(x,other){
  const key=[x.id,x.stage,other?.id,!!record].join('/');
  if(key===chipKey)return;
  chipKey=key;
  const group=$('Marks'),{lo,hi}=bounds();
  group.replaceChildren();
  if(!record)return;
  for(const [i,k] of stages.entries()){
   const h=x.marks[k];
   if(h==null||h>hi||h<lo)continue;
   const btn=document.createElement('button');btn.type='button';btn.textContent=events[i]+' · '+day(h).replaceAll(' ','');
   btn.title=clock(h);btn.setAttribute('aria-current',String(k===x.stage));btn.onclick=()=>seek(h,false);group.append(btn)
  }
  if(cross){
   const btn=document.createElement('button');btn.type='button';btn.className='brPass';
   btn.textContent='#'+cross.id+' 反超 · '+day(cross.h).replaceAll(' ','');
   btn.title='第一次反超 · '+clock(cross.h);btn.onclick=()=>seek(cross.h);group.append(btn)
  }
 }

 function draw(fast=false){
  const x=sample(a,now,record),y=sample(b,now,record);
  if(!x)return;
  [x,y].forEach((m,i)=>{
   const s=slides[i];s.sample=m;if(!m)return;
   const text='#'+pad(m.id)+'　'+name(m)+' · '+pct(m)+(m.alive?'':' · 末次');
   s.el.setAttribute('aria-label',text+'，发育示意图');
   s.el.nextElementSibling.textContent=text
  });
  time.value=now;time.setAttribute('aria-valuetext',clock(now));
  $('Clock').textContent=clock(now)+'　+'+now+' h';
  $('Serial').textContent=y?'#'+pad(x.id)+'　与　#'+pad(y.id):'黑园蚁　/　#'+pad(x.id);
  $('Title').firstElementChild.textContent=name(x);
  $('Pct').textContent=pct(x);$('Meter').style.setProperty('--value',pct(x));
  $('Age').textContent=(x.stage==='worker'?'羽化后 ':'产下后 ')+age(now-(x.stage==='worker'?x.marks.worker:x.born)).trim()+'　·　'+(x.alive?(x.stage==='worker'?'体表硬化':'本阶段进度'):'记录终止');
  const cohort=members.map(m=>sample(m,now,record));
  $('Read').textContent=cross?.h===now?'#'+x.id+' 到了 '+pct(x)+'，#'+y.id+' 是 '+pct(y)+'。这是 #'+cross.id+' 第一次领先。往回拨一格，看上一小时的读数。':explain(x,y,cohort,now);
  $('Locate').hidden=!a.alive;
  $('Locate').textContent='跟随 #'+a.id+' ↗';
  $('Optic').style.visibility=[x,y].some(m=>m&&m.stage!=='worker')?'visible':'hidden';
  setMarks(x,y);
  for(const [i,m] of cohort.entries()){
   const n=names.get(members[i].id);
   const text=m?(m.alive?name(m)+' '+pct(m).replace('.0%','%'):'已离世'):'未产下';
   if(n.lastElementChild.textContent!==text)n.lastElementChild.textContent=text
  }
  redraw(fast)
 }
 function stop(){
  if(!playing)return;
  playing=false;cancelAnimationFrame(run);
  play.title='播放发育过程';play.setAttribute('aria-label',play.title);
  play.querySelector('path').setAttribute('d','m6 4 13 8-13 8Z');
  redraw()
 }
 function seek(h,fast=false){
  stop();if(!record)return;
  const {lo,hi}=bounds();now=clip(round(h),lo,hi);draw(fast)
 }
 function start(){
  if(playing)return stop();
  if(!record)return;
  const {lo,hi}=bounds();if(now>=hi)now=lo;
  const origin=now,duration=clip((hi-lo)*47,6800,24000)*(hi-origin)/max(1,hi-lo);
  playing=true;playingAt=performance.now();play.title='暂停播放';play.setAttribute('aria-label',play.title);
  play.querySelector('path').setAttribute('d','M5 4H10V20H5ZM14 4H19V20H14Z');
  let stamp=-1000;draw(true);
  function step(t){
   if(document.hidden||!dialog.open||!playing)return stop();
   const u=clip((t-playingAt)/max(1,duration),0,1);
   if(t-stamp>65||u>=1){
    stamp=t;
    const next=round(origin+(hi-origin)*u);
    if(now!==next){now=next;draw(u<1)}
   }
   if(u>=1)return stop();
   run=requestAnimationFrame(step)
  }
  run=requestAnimationFrame(step)
 }
 play.onclick=start;
 time.oninput=()=>{const h=time.valueAsNumber;cancelAnimationFrame(pending);pending=requestAnimationFrame(()=>{if(dialog.open)seek(h,true)})};
 time.onchange=()=>{cancelAnimationFrame(pending);seek(time.valueAsNumber)};
 $('End').onclick=()=>seek(bounds().hi);
 document.addEventListener('visibilitychange',()=>{if(dialog.open){if(document.hidden)stop();else redraw()}});
 dialog.addEventListener('keydown',e=>{
  if(e.key==='Escape')e.stopPropagation();
  if(e.target.tagName==='INPUT'||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();seek(now+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?24:1),true)
  }
 });
 function dismiss(){
  session++;stop();
  reader?.terminate();reader=null;clearTimeout(delay);clearTimeout(finish);
  cancelAnimationFrame(pending);cancelAnimationFrame(renderId);
  for(const s of slides){s.sample=s.pos=null;s.key='';s.image.width=s.el.width=1;s.image.height=s.el.height=1}
  record=null;members=[];names.clear();group.replaceChildren();a=b=null;actions.closed()
 }
 $('Close').onclick=()=>dialog.close();
 dialog.onclose=dismiss;
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const box=dialog.getBoundingClientRect();
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()
 });
 $('Locate').onclick=()=>{const id=a.id;dialog.close();actions.follow(id)};
 $('Card').onclick=()=>{const id=a.id;dialog.close();actions.pick(id)};
 prints.onclick=()=>{
  stop();const visit=session;
  const p=plate(a,b,now,record,source,light.valueAsNumber/100);
  p.toBlob(blob=>{
   if(!blob||session!==visit)return;
   const link=document.createElement('a');
   link.href=URL.createObjectURL(blob);link.download='蚁境-'+a.id+'号'+(b?'与'+b.id+'号':'')+'-'+day(now).replaceAll(' ','')+'.png';
   dialog.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),45000)
  },'image/png')
 };
 function open(opts){
  if(dialog.open||!opts.family.length)return;
  const visit=++session;
  members=opts.family;
  a=members.find(x=>x.id===opts.id)||first(members);
  b=null;record=null;end=openedAt=opts.hour;
  source=opts.source;
  $('Origin').textContent=source+' · 第一窝';
  names.clear();group.replaceChildren();
  for(const m of members){
   const n=document.createElement('button'),key=document.createElement('b'),small=document.createElement('span');
   key.textContent='#'+pad(m.id);n.type='button';n.append(key,small);n.onclick=()=>change(m.id);
   group.append(n);names.set(m.id,n)
  }
  dialog.showModal();dialog.scrollTop=group.scrollLeft=0;
  loupe=false;$('Loupe').setAttribute('aria-pressed','false');$('Slides').classList.remove('enlarged');
  updateInfo('正在从存档还原每个小时…');
  select(true);
  function done(data){
   if(visit!==session||!dialog.open||!reader)return;
   clearTimeout(delay);reader?.terminate();reader=null;
   if(!data?.tracks){
    updateInfo('逐时记录暂不可用，当前显示的是个体档案。');pair.hidden=members.some(a=>!a.alive)||members.length<2;return
   }
   record=data;end=record.until;
   select(true)
  }
  try{
   reader=new Worker('brood-history.js');
   reader.onmessage=e=>done(e.data);reader.onerror=()=>done(null);
   delay=setTimeout(()=>done(null),19000);
   const start=min(...members.map(m=>m.born),opts.start??Infinity);
   reader.postMessage({family:members,hour:opts.hour,start,inputs:opts.inputs})
  }catch{updateInfo('逐时回放不可用，已显示当前档案。')}
 }
 return {open,isOpen:()=>dialog.open}
}

// Export has its own layout and resolution, independent of screen size and zoom.
function plate(a,b,h,record,source,light,create=()=>document.createElement('canvas')){
 const p=create();p.width=1920;p.height=1536;
 const c=p.getContext('2d'),serif='"Songti SC","Noto Serif CJK SC","STSong",serif',sans='"PingFang SC","Microsoft YaHei",sans-serif';
 const ink='#1b3430',gold='#9d673a',paper='#f6f2e5';
 const text=(s,x,y,q,col=ink,font=sans,weight=400,align='left',width=1670)=>{
  c.fillStyle=col;c.textAlign=align;c.font=weight+' '+q+'px '+font;c.fillText(s,x,y,width)
 };
 c.fillStyle=paper;c.fillRect(0,0,1920,1536);
 const rule=(x,y,w,t=1.5)=>{c.fillStyle='#80918588';c.fillRect(x,y,w,t)};
 rule(108,99,1704,3);
 text('栖 岛　 /　 蚁 境',108,178,31,gold,sans,600);
 text('Lasius niger　·　'+source+'　/　第一窝',1812,178,32,ink,serif,400,'right');
 text(b?'同窝的两只黑园蚁':'黑园蚁 #'+pad(a.id)+' 的成长记录',108,320,81,ink,serif,600);
 text(clock(h),1812,319,36,ink,sans,400,'right');
 const x=sample(a,h,record),y=sample(b,h,record);
 const data=b?[[x,h],[y,h]]:record&&h>a.born+1?[[sample(a,a.born,record),a.born],[sample(a,round((a.born+h)/2),record),round((a.born+h)/2)],[x,h]]:[[x,h]];
 const gap=48,w=(1704-gap*(data.length-1))/data.length;
 for(const [i,[m,stamp]] of data.entries()){
  const tx=108+i*(w+gap),ty=410,im=create();im.width=w*2;im.height=1160;
  root.BroodPlate.draw(im.getContext('2d'),m,{light});
  c.drawImage(im,tx,ty,w,580);
  text('#'+pad(m.id)+'　'+name(m)+(m.alive?'':' · 末次'),tx,1074,45,ink,serif,600,'left',w*.7);
  text(pct(m),tx+w,1074,42,gold,'Georgia,serif',400,'right');
  text(clock(stamp),tx,1142,30,ink);
  rule(tx,1188,w);
  im.width=im.height=1
 }
 const life=stages.map((k,i)=>[x.marks[k],events[i]]).filter(row=>row[0]!=null&&row[0]<=h);
 const note=y?'#'+x.id+' 产于'+clock(x.born)+'　　 #'+y.id+' 产于'+clock(y.born):life.map(([when,title])=>title+'　'+clock(when)).join('　　 ');
 const cross=passing(a,b,record);
 const caption=cross&&cross.h<=h?clock(cross.h)+'，#'+cross.id+' 的发育进度第一次超过了 #'+(cross.id===x.id?y.id:x.id)+'。':
  record&&!b&&h>x.born?'从产下这枚卵到图中最后一刻，过了 '+age(h-x.born).trim()+'。':'';
 text(note,108,caption?1269:1293,34,ink,serif,500);
 if(caption)text(caption,108,1335,33,gold,serif,500);
 rule(108,1389,1704);
 text('育幼镜　·　取自模拟记录，内部结构与大小为示意',108,1453,28,ink);
 text('图版　/　'+pad(x.id)+(b?' + '+pad(b.id):''),1812,1453,28,gold,sans,500,'right');
 return p
}
root.createNursery=createNursery;
root.QiBrood={sample,explain,first,plate,passing};
})(globalThis);
