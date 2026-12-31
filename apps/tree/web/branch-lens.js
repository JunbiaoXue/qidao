/* A small, self-contained film viewer for each resident. No network requests,
 * world mutations, global playback state, or storage permissions are needed. */
'use strict';
window.TreeLens=function({view,mode,halt,visitors,motion}){
 const $=id=>document.getElementById(id),put=(id,v)=>$(id).textContent=v;
 const modal=$('lens'),frame=$('branchFrame'),canvas=$('branchGlass'),ctx=canvas.getContext('2d');
 const {data,order,story,choose}=window.TreeRecord,{create,target}=window.BoughArt,{limit,ease}=window.Twig;
 const slide=$('lensSlider'),play=$('lensPlay'),duration=12,rate=$('lensRate'),picker=$('species');
 let painter=null,report=null,frozen=null,kind='',watching=false,prev=0,time=0,speed=1,lastPaint=0,playId=0;
 let focus='wide',pan=null,cam=null,glide=null,dirty=false,fromAlbum=false,serial=0,exporting=false;
 const pressed=(el,a)=>el.setAttribute('aria-pressed',String(a));
 const keyFor=(k,v)=>v.visitor===data[k].name||k==='moss'&&v.moss>.12;
 const title=(b,s)=>{b.setAttribute('aria-label',s);b.title=s};
 function painterRatio(){
   const width=frame.clientWidth;
   return Math.min(2.4,Math.max(1.46,width*(devicePixelRatio||1)/700))
 }
 function layout(){
   if(!modal.open)return;
   const {width,height}=frame.getBoundingClientRect();
   const d=Math.min(3,Math.max(1.25,devicePixelRatio||1),2304/Math.max(1,width));
   const w=Math.max(2,Math.round(width*d)),h=Math.max(2,Math.round(height*d));
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;refresh()}
 }
 function request(){
   if(!playId&&!document.hidden&&modal.open)playId=requestAnimationFrame(step)
 }
 function refresh(){dirty=true;request()}
 new ResizeObserver(layout).observe(frame);
 const setClock=()=>{
   slide.value=time;
   slide.setAttribute('aria-valuetext',time.toFixed(2)+' 秒');
   put('lensTime',time.toFixed(2)+' s');
   for(const el of $('lensSteps').children)pressed(el,Math.abs(time-Number(el.dataset.time))<.01);
 };
 function playback(on){
   watching=on;prev=0;
   title(play,watching?'暂停动作':time>=duration?'重看动作':'播放动作');
   play.dataset.play=watching?'pause':time>=duration?'replay':'play';
   if(on)request()
 }
 function step(now){
   playId=0;
   if(!modal.open||!painter||document.hidden)return;
   if(watching&&prev)time=Math.min(duration,time+speed*Math.min(.1,(now-prev)/1000));
   prev=now;
   if(dirty||glide||watching&&(now-lastPaint>=31||time>=duration)){
     let aim=target(kind,time,focus);
     if(glide){
       const t=ease((now-glide.since)/302);
       aim=aim.map((v,i)=>glide.from[i]+(v-glide.from[i])*t);
       if(t>=1)glide=null
     }
     cam=painter.paint(ctx,time,aim);
     dirty=false;lastPaint=now;setClock();
   }
   if(time>=duration&&watching)playback(false);
   if(watching||glide)request()
 }
 function setFocus(id,smooth=true){
   if(smooth&&cam&&motion()){
     const old=[cam.x,cam.y,cam.k/Math.max(canvas.width/1000,canvas.height/902)];
     glide={from:old,since:performance.now()}
   }else glide=null;
   focus=id;
   for(const b of $('lensView').children)pressed(b,b.dataset.detail===focus);
   frame.dataset.zoomed=String(focus!=='wide');
   title($('overview'),focus==='wide'?'放大画面':'返回全景');
   refresh()
 }
 function seek(t){
   playback(false);time=limit(t,0,duration);glide=null;refresh()
 }
 function select(id){
   kind=id;
   const v=frozen.view,d=data[kind];
   report=story(v,frozen.mode,id);
   for(const b of picker.children){
     pressed(b,b.dataset.species===id);
     b.classList.toggle('onTree',keyFor(b.dataset.species,v))
   }
   frame.dataset.kind=id;
   $('lensLeaf').hidden=id!=='larva';
   $('lensLeaf').textContent=report.present?'三维看幼虫 ↗':'三维幼虫图鉴 ↗';
   put('branchSource',report.source.replaceAll('　',' '));
   put('branchCaption',d.title);
   put('branchNote',(report.at?report.sentence:'')+d.text);
   canvas.setAttribute('aria-label',d.name+'，'+d.title+'。'+d.text);
   $('lensView').replaceChildren();
   for(const [what,txt] of [['wide','全景'],...d.views]){
     const b=document.createElement('button');
     b.dataset.detail=what;b.textContent=txt;
     b.onclick=()=>setFocus(what);$('lensView').append(b)
   }
   $('lensSteps').replaceChildren();
   d.steps.forEach(([name,sec,what],i)=>{
     const b=document.createElement('button'),s=document.createElement('span');
     s.textContent='0'+(i+1);b.append(s,name);
     b.title='跳至 '+sec+' 秒，查看'+name;b.dataset.time=sec;
     b.onclick=()=>{seek(sec);setFocus(what)};
     $('lensSteps').append(b)
   });
   playback(false);pan=glide=cam=null;
   time=motion()?0:d.steps[1][1];setClock();
   setFocus('wide',false);
   painter=null;
   // Only the selected animal allocates close-up artwork. Dropping the old
   // painter releases its off-screen canvases when the observer switches.
   layout();
   painter=create(id,report.seed,painterRatio());
   cam=painter.paint(ctx,time,'wide');
   playback(motion());
 }
 for(const s of order){
   const el=document.createElement('button');
   el.dataset.species=s;el.textContent=data[s].name;
   el.onclick=()=>{if(kind!==s)select(s)};
   picker.append(el)
 }
 function open(requested,archive,origin='archive'){
   const v=archive||view();if(!v)return;
   halt();serial++;fromAlbum=!!archive;
   frozen={view:v,mode:archive?origin:mode()};
   speed=1;rate.textContent='1×';
   put('lensLog',archive?origin==='film'?'回到主树':'返回日影':'来访记录');
   $('lensSave').disabled=false;
   $('lensSave').querySelector('span').textContent='保存图版';
   modal.showModal();modal.scrollTop=0;
   select(choose(v,requested));
   picker.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 }
 function end(){
   playback(false);cancelAnimationFrame(playId);playId=0;
   painter=frozen=report=cam=glide=pan=null;serial++;
   canvas.width=canvas.height=1;exporting=false
 }
 $('lensLeaf').onclick=()=>{
   const resume=watching,stamp=serial;
   playback(false);
   const present=report.present&&frozen.view.branches?.length;
   const args=window.TreeBough.capture({
     view:present?frozen.view:null,mode:frozen.mode,branch:present?frozen.view.perch:0,
     lens:focus==='head'?'bite':focus==='foot'?'feet':'larva'
   });
   window.TreeBough.open(args,()=>{
     if(modal.open&&stamp===serial&&resume)playback(true)
   })
 };
 $('lensX').onclick=()=>modal.close();
 modal.addEventListener('close',()=>{if(!modal.open)end()});
 modal.addEventListener('click',e=>{
   if(e.target!==modal)return;
   const {left,top,right,bottom}=modal.getBoundingClientRect();
   if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)modal.close()
 });
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){prev=0;cancelAnimationFrame(playId);playId=0}
   else if(modal.open)refresh()
 });
 $('lensLog').onclick=()=>{modal.close();if(!fromAlbum)visitors()};
 $('lensSave').onclick=async()=>{
   if(!painter||exporting)return;
   const s=serial,snap=report,btn=$('lensSave'),span=btn.querySelector('span');
   exporting=true;btn.disabled=true;span.textContent='生成中…';
   const current=time,look=focus,art=painter;
   playback(false);
   try{
     const plate=window.ResidentPrint(art,snap,current,look);
     const file=await new Promise((ok,fail)=>plate.toBlob(b=>b?ok(b):fail(),'image/png'));
     if(s!==serial)return;
     const link=document.createElement('a'),url=URL.createObjectURL(file);
     link.download='一木-'+snap.d.name+'-'+snap.tag+'.png';link.href=url;link.click();
     setTimeout(()=>URL.revokeObjectURL(url),60000);
     span.textContent='已生成图版'
   }catch{if(s===serial)span.textContent='重试保存'}
   finally{if(s===serial){
     exporting=false;btn.disabled=false;
     setTimeout(()=>{if(s===serial&&!exporting)span.textContent='保存图版'},1800)
   }}
 };
 play.onclick=()=>{if(time>=duration)time=0;playback(!watching);refresh()};
 slide.oninput=()=>seek(Number(slide.value));
 rate.onclick=()=>{speed=speed===1?.5:speed===.5?.25:1;rate.textContent=speed+'×';prev=0};
 $('overview').onclick=()=>setFocus(focus==='wide'?[500,280,2.14]:'wide');
 modal.addEventListener('keydown',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.target===slide)return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault();seek(time+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?.04:.5))
   }
   if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();play.click()}
 });
 canvas.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||!cam)return;
   canvas.setPointerCapture(e.pointerId);
   pan={id:e.pointerId,x:e.clientX,y:e.clientY,original:cam,moved:false}
 };
 canvas.onpointermove=e=>{
   if(!pan||pan.id!==e.pointerId||focus==='wide')return;
   const u=e.clientX-pan.x,v=e.clientY-pan.y;
   if(!pan.moved&&Math.hypot(u,v)<5)return;
   pan.moved=true;
   const {k,x,y}=pan.original,s=canvas.width/canvas.getBoundingClientRect().width/k;
   setFocus([x-u*s,y-v*s,k/Math.max(canvas.width/1000,canvas.height/902)],false)
 };
 canvas.onpointercancel=()=>pan=null;
 canvas.onpointerup=e=>{
   if(!pan||e.pointerId!==pan.id||!cam)return;
   const moved=pan.moved||Math.hypot(e.clientX-pan.x,e.clientY-pan.y)>6;
   pan=null;
   if(moved)return;
   if(focus!=='wide')return setFocus('wide');
   const {left,top,width,height}=canvas.getBoundingClientRect();
   const x=((e.clientX-left)*canvas.width/width-cam.dx)/cam.k;
   const y=((e.clientY-top)*canvas.height/height-cam.dy)/cam.k;
   const choices=data[kind].views.map(([id])=>{
     const [a,b]=target(kind,time,id);return {id,dist:Math.hypot(x-a,y-b)}
   }).sort((a,b)=>a.dist-b.dist);
   setFocus(choices[0].dist<89?choices[0].id:[x,y,2.45])
 };
 return {open}
};
