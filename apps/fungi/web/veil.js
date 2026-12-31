/* A self-contained viewer over the hours that have already elapsed in the
   grove. Opening, playing, tracing and printing it never write to the log. */
(function(root){
 'use strict';
 const {Grove:G,Gill,Prism,Mist,SporePress:P}=root;
 const {min,max,ceil,round,abs,hypot,atan2,PI,cos,sin,sqrt}=Math;
 const {clamp,mix}=G,TAU=2*PI,pad=x=>String(x).padStart(2,'0');
 const by=id=>document.getElementById('ve-'+id);
 const degrees={below:-.814,side:.05,top:1.136};
 const stage=age=>age<.26?0:age<.51?1:age<=.79?2:3;
 function create({icon,reduced,getHistory,latest,locate,closed,notice}){
   const dlg=document.getElementById('veil'),v=by('view'),stamp=by('print'),rail=by('slide');
   const controls=Array.from(dlg.querySelectorAll('[data-view]'));
   const actions=dlg.querySelector('.ve-events');
   const conn=location.protocol==='https:'||location.protocol==='http:';
   by('copy').hidden=!conn;
   let hist,rows,f,h,age,g,cam,hour,prints=false,night=false,finger=-1,viewing,crumbs=[];
   let resume=false,film=0,elapsed=0,raf=0,last=0,redraw=0,dirty=false,coarse=0,timer=0;
   let m=null,hi=null,low=null,depth=null,woods=null,back=null,field=null,ink=null,stock=null;
   let latestPrint='',sheetKey='',box=null,work=false;
   const active=()=>dlg.open;
   function note(message,delay=3000){
     clearTimeout(timer);const status=by('message');status.hidden=false;status.textContent=message;
     timer=setTimeout(()=>status.hidden=true,delay)
   }
   function mark(btn,on){btn.setAttribute('aria-pressed',String(on))}
   function source(log,seed,at,first=false){
     hist=getHistory(log);rows=Gill.catalog(hist);
     if(!rows.length&&first&&log>1){
       hist=getHistory(log-1);rows=Gill.catalog(hist)
     }
     if(!rows.length)return false;
     const act=at!=null&&log===hist.log?at:hist.h;
     const present=rows.filter(r=>r.begin<=act&&r.last>=act);
     const current=rows.find(r=>r.seed===seed)??Gill.preferred(present.length?present:rows.filter(r=>r.begin<=act),act)??Gill.preferred(rows,hist.h);
     const sel=by('flowers');
     sel.replaceChildren();
     for(const it of rows){
       const label=it.tag+'　'+(it.living?'已长出':'已退去')+'　'+G.clock(it.begin);
       sel.add(new Option(label,it.id))
     }
     by('log').value=hist.log;
     pick(current.id,at!=null&&log===hist.log&&act>=current.begin&&act<=current.last?act:null);
     return true
   }
   function clocks(log){
     const sel=by('log');sel.replaceChildren();
     for(let k=latest().log;k>=1;k--){
       sel.add(new Option('朽木 '+pad(k)+(k===latest().log?' · 本段':' · 归档'),k,false,k===log))
     }
   }
   function pick(id,at){
     stop();f=rows[id-1];if(!f)return;
     by('message').hidden=true;
     cam={angle:.15,elevation:degrees.below,zoom:1,focus:true,torch:0,light:.78,wet:.58,t:0};
     finger=-1;prints=false;
     night=f.k===1;clear(ink);clear(stock);stock=ink=null;sheetKey=latestPrint='';field=null;
     dlg.classList.remove('printing');
     by('flowers').value=f.id;
     by('name').textContent=f.tag;
     by('name').style.color=G.colors[f.k];
     by('date').textContent='共 '+rows.length+' 朵　·　同簇 '+f.siblings+' 朵';
     by('prev').disabled=by('next').disabled=rows.length<2;
     const end=f.last;
     rail.min=String(f.begin);rail.max=String(end);rail.disabled=f.begin===end;
     by('movie').disabled=rail.disabled;
     actions.replaceChildren();
     crumbs=['初生','展伞','散孢','衰退'].map((name,i)=>{
       const at=f.begin+[0,ceil(.26*f.span),ceil(.51*f.span),Math.floor(.79*f.span)+1][i];
       const b=document.createElement('button');b.textContent=name;
       b.disabled=at>f.last;b.title=b.disabled?'这份记录还没有到这里':G.clock(at);
       b.onclick=()=>{stop(at<f.last&&i>0);setTime(at)};actions.append(b);return b
     });
     const current=at??(f.living&&hist.log===latest().log&&f.last<=f.begin+f.span*.79?f.last:min(f.ripe,f.last));
     setTime(current);updateAngles()
   }
   function setTime(t){
     h=clamp(round(t),f.begin,f.last);age=(h-f.begin)/f.span;
     g=Gill.anatomy(f,age);m=hi=low=null;
     if(h<f.burst&&prints)prints=false;
     dlg.classList.toggle('printing',prints);
     if(!prints)by('solo').hidden=true;
     cam.wet=.29+.48*G.hash(f.seed+1978);
     rail.value=h;
     const stamp=G.clock(h);rail.setAttribute('aria-valuetext',stamp+' · '+Gill.acts(age));
     by('hour').textContent=stamp;
     by('status').textContent=h===hist.h&&f.living&&hist.log===latest().log?'此刻':'回看';
     by('phase').textContent=Gill.acts(age)+' · '+(h-f.begin)+' 小时';
     crumbs.forEach((btn,i)=>btn.classList.toggle('now',i===stage(age)));
     by('rub').setAttribute('aria-disabled',String(f.last<f.burst));
     by('rub').title=h>=f.burst?'对照菌褶与印痕':f.last>=f.burst?'去散孢时看印痕':'这朵小伞还没有留下印痕';
     story();request()
   }
   function story(){
     const label=by('sub'),story=by('story');
     const picked=finger>=0?'第 '+(finger+1)+' 道菌褶':'';
     by('note').textContent=picked||(prints?'点印痕，找菌褶':film?'生长回看':'拖动转一转');
     const phase=stage(age);
     label.textContent=picked||(prints?'纸上的纹路':[
       '木面探出一个小点','伞缘一点点抬起','伞下的一场细雪','伞沿卷了起来'][phase]);
     if(picked){
       const short=g.folds[finger].base>.2;
       story.textContent=(short?'这道短褶没有一直伸到菌柄，朝里追一段就断了。':'沿着这道长褶往里看，它一直伸到菌柄旁边。')+
         (h>=f.burst?'对照孢子印，找找它在纸上留下的线。':'点另一条褶线，比较它们的长短。')
     }else if(prints)story.textContent='每道褶线都投下一行细细的色点。点一道印痕，再去伞下看它是从哪里落下的。';
     else story.textContent=[
       '它在'+G.clock(f.begin)+' 探出木面。伞盖还紧贴着菌柄，菌褶缩在边缘下。',
       '菌柄抽高，伞盖向四周伸展。把视线移到伞沿，可以看到一道道褶线。',
       '这朵小伞有 '+g.segments+' 道菌褶。细小的孢子从褶间飘出，有些刚落下就被风带走。',
       '菌柄逐渐弯下去，伞缘的弧线也皱了起来。它最初的模样，仍留在这块朽木的记录里。'
     ][phase];
     mark(by('rub'),prints);
     by('solo').hidden=!prints;
     by('paper').lastChild.textContent=night?'换棉纸':'换靛纸';
   }
   function updateAngles(){
     const selected=cam.elevation<-.35?'below':cam.elevation>.61?'top':'side';
     controls.forEach(b=>mark(b,b.dataset.view===selected&&(!prints||v.clientWidth>0)));
     by('reset').textContent=(round(cam.zoom*10)/10)+'×';
     by('in').disabled=cam.zoom>=3.2;by('out').disabled=cam.zoom<=1;
     mark(by('bright'),cam.torch>0)
   }
   function request(moving=false){
     dirty=true;
     if(moving)coarse=performance.now()+149;
     if(!raf&&active()&&!document.hidden)raf=requestAnimationFrame(frame)
   }
   function resize(c,dpr=2.25,pixels=2330000){
     const w=c.clientWidth,height=c.clientHeight;
     if(!w||!height)return false;
     const d=min(devicePixelRatio||1,dpr,sqrt(pixels/(w*height)),3600/max(w,height));
     if(round(w*d)!==c.width||round(height*d)!==c.height){
       c.width=max(1,round(w*d));c.height=max(1,round(height*d))
     }
     return true
   }
   function clear(im){if(im)im.width=im.height=1}
   function photo(fine){
     if(!resize(v)){viewing=false;return}
     if(!back)back=P.surface(v.width,v.height);
     if(back.width!==v.width||back.height!==v.height){back.width=v.width;back.height=v.height}
     const c=back.getContext('2d');
     if(fine){if(!hi)hi=Gill.sculpt(g,true);m=hi}
     else{if(!low)low=Gill.sculpt(g,false);m=low}
     woods.air(c,g,cam);depth.draw(c,m,cam,fine);
     if(fine)woods.droplets(c,g,cam,depth);
     viewing=true
   }
   function compose(){
     if(!viewing||!back)return;
     const c=v.getContext('2d');
     c.drawImage(back,0,0);
     woods.flecks(c,g,cam,elapsed,depth);
     P.guide(c,g,finger,depth,cam)
   }
   function impression(){
     if(!prints||!resize(stamp,2,1740000))return;
     const c=stamp.getContext('2d'),w=stamp.width,height=stamp.height;
     const wide=min(w,height),r=wide*.424;
     const N=round(clamp(1.95*r,515,1030)),j=[f.seed,N].join(':');
     const inkId=[j,h,night].join(':'),baseKey=[w,height,night].join(':');
     if(!field||field.key!==j){
       const outline=Gill.anatomy(f,.62);
       field=P.rub(outline,N);field.key=j;field.outline=outline
     }
     if(inkId!==latestPrint){
       clear(ink);ink=P.stain(field,g,h,night);latestPrint=inkId
     }
     if(!stock||baseKey!==sheetKey){
       clear(stock);stock=P.surface(w,height);P.fiber(stock.getContext('2d'),w,height,night,f.seed);
       sheetKey=baseKey
     }
     c.drawImage(stock,0,0);P.rose(c,w/2,height/2,r,ink,cam.angle,night);
     if(finger>=0)P.trace(c,field.outline,finger,cam,w/2,height/2,r*2,night);
     box={x:w/2,y:height/2,r}
   }
   function frame(ms){
     raf=0;if(!active()||document.hidden)return;
     const dt=min(112,max(0,ms-last));last=ms;
     if(!reduced)elapsed+=dt*.001;
     if(film){
       hour+=dt*film;
       if(hour>=f.last){stop();setTime(f.last)}
       else if(round(hour)!==h)setTime(hour)
     }
     if(dirty||coarse&&ms>=coarse){
       const fine=!film&&ms>=coarse;
       if(fine)coarse=0;
       dirty=false;photo(fine);impression();
       compose();updateAngles();redraw=ms
     }else if(viewing&&!reduced&&ms-redraw>40){
       compose();redraw=ms
     }
     if(!raf&&(film||coarse||viewing&&!reduced))raf=requestAnimationFrame(frame)
   }
   function stop(continueHere=false){
     film=0;resume=continueHere;
     const label=continueHere?'继续回看小伞':'从这一朵刚长出时播放';
     icon(by('movie'),'play');by('movie').setAttribute('aria-label',label);by('movie').title=label
   }
   function play(){
     if(film){stop(h<f.last);story();request();return}
     if(f.last===f.begin)return;
     film=max(.0018,(f.last-f.begin)/14600);
     icon(by('movie'),'pause');by('movie').setAttribute('aria-label','暂停回看');by('movie').title='暂停回看';
     finger=-1;hour=resume&&h<f.last?h:f.begin;resume=false;
     prints=false;last=performance.now();
     setTime(hour)
   }
   function print(open){
     if(open&&f.last<f.burst){
       note(f.living&&hist.log===latest().log?'这朵还没散孢。可以选一朵较早的小伞。':'这段记录里，它还没长到散孢的时候。');
       return false
     }
     stop();
     if(open&&h<f.burst){
       setTime(min(f.last,f.ripe));note('已回到这朵小伞散孢的时候。')
     }
     prints=open;dlg.classList.toggle('printing',prints);
     if(prints){cam.zoom=1;cam.elevation=degrees.below;if(finger>=0)look(finger)}
     story();updateAngles();request();return true
   }
   function aim(name){
     if(prints)print(false);
     cam.zoom=1;cam.elevation=degrees[name];
     if(name==='below'&&finger>=0){
       look(finger)
     }else if(name!=='below')finger=-1;
     story();updateAngles();request()
   }
   function look(i){
     finger=i;
     if(i<0)return;
     // Roll the highlighted fold to the bright left edge. It remains
     // visible even if the stipe had been hiding its base.
     cam.angle=g.folds[i].turn(.72)-PI*.81;
     cam.elevation=-.945;cam.zoom=1
   }
   function zoom(scale){
     cam.zoom=clamp(cam.zoom*scale,1,3.2);request(true)
   }
   function choose(e,target){
     if(film)stop(true);
     const bounds=target.getBoundingClientRect(),w=target.width,H=target.height;
     const px=(e.clientX-bounds.left)*w/bounds.width,py=(e.clientY-bounds.top)*H/bounds.height;
     if(target===stamp){
       if(!box)return;
       const d=hypot(px-box.x,py-box.y);
       const i=d>.095*box.r&&d<=1.1*box.r?P.nearest(field?.outline||g,atan2(py-box.y,px-box.x)-cam.angle,d/(box.r*.912)):-1;
       finger=i===finger?-1:i;
       if(finger>=0&&viewing&&py>box.y&&abs(px-box.x)<box.r*.24)look(finger)
     }else if(cam.elevation>-.21){
       if(cam.elevation>.49)aim('side');else aim('below');
       return
     }else{
       const p=Prism.view(g,cam,w,H);
       let distance=max(16,min(w,H)*.037),hit=-1;
       for(const b of g.folds){
         for(let j=0;j<28;j++){
           const t=mix(max(b.base,.16),b.reach,j/27),[x,y,d]=p.put(...g.crest(t,b)),r=hypot(x-px,y-py);
           if(r<distance&&depth.visible(x,y,d,w,H,.035)){hit=b.j;distance=r}
         }
       }
       finger=hit===finger?-1:hit
     }
     story();request()
   }
   function drag(target){
     const fingers=new Map();
     let click=null;
     function middle(){
       const [a,b]=fingers.values();
       if(!b)return a;
       return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:hypot(a.x-b.x,a.y-b.y)}
     }
     target.onpointerdown=e=>{
       if(e.button!==0||!active())return;
       target.setPointerCapture(e.pointerId);
       const q={x:e.clientX,y:e.clientY};fingers.set(e.pointerId,q);click=fingers.size===1?q:null
     };
     target.onpointermove=e=>{
       if(!fingers.has(e.pointerId))return;
       if(click&&hypot(click.x-e.clientX,click.y-e.clientY)<4)return;
       click=null;
       const before=middle();fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});const now=middle();
       if(now.d&&before.d&&target===v)zoom(now.d/before.d);
       const k=PI/max(166,min(target.clientWidth,target.clientHeight));
       cam.angle=(cam.angle+k*(now.x-before.x)*1.42)%TAU;
       if(target===v)cam.elevation=clamp(cam.elevation+(now.y-before.y)*k,-1.214,1.49);
       request(true)
     };
     function up(e){
       if(!fingers.delete(e.pointerId))return;
       if(click&&e.type==='pointerup'&&active())choose(e,target);
       click=null
     }
     for(const key of ['pointerup','pointercancel','lostpointercapture'])target.addEventListener(key,up);
     target.ondblclick=e=>{e.preventDefault();finger=-1;if(target===v)cam.zoom=cam.zoom>1?1:1.87;story();request()};
     target.onkeydown=e=>{
       if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','=','Enter','Home'].includes(e.key))return;
       e.preventDefault();
       if(e.key==='Enter'){
         look((finger+1)%g.segments);story()
       }else if(e.key==='Home'){finger=-1;cam.angle=.15;aim('below');return}
       else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
         if(finger>=0){look((finger+(e.key==='ArrowLeft'?-1:1)+g.segments)%g.segments);story()}
         else cam.angle+=(e.key==='ArrowLeft'?-.123:.123)
       }else if(target===v){
         if(e.key==='ArrowUp'||e.key==='ArrowDown')cam.elevation=clamp(cam.elevation+(e.key==='ArrowUp'?.116:-.116),-1.214,1.49);
         else zoom(e.key==='-'?1/1.18:1.18)
       }
       request(true)
     }
   }
   function open({log,at,seed,id,face,ridge,blue=null}={}){
     const live=latest();if(!live)return;
     const target=Number.isInteger(log)&&log>=1&&log<=live.log?log:live.log;
     if(id)seed=Gill.catalog(getHistory(target))[id-1]?.seed;
     clocks(target);
     if(!source(target,seed,at,true)){
       notice('还没长出第一朵小伞，先看看木头里的菌丝。');return
     }
     if(!depth)depth=Prism.create();
     if(!woods)woods=Mist.create();
     if(!active())dlg.showModal();
     if(blue!=null)night=!!blue;
     if(face==='print')print(true);
     else if(Object.hasOwn(degrees,face))aim(face);
     if(ridge>=1&&ridge<=g.segments)look(ridge-1);
     if(id&&f.id!==id)note('没有找到这朵小伞，先看已记录的这一朵。');
     if(hist.log!==target)note('新木上还没有小伞，先回到上一段记录。',4800);
     elapsed=0;last=performance.now();story();request()
   }
   function close(){
     if(!active())return;
     dlg.close();
     cancelAnimationFrame(raf);clearTimeout(timer);by('message').hidden=true;
     raf=film=coarse=elapsed=last=0;
     clear(stamp);clear(v);clear(back);clear(stock);clear(ink);
     woods?.dispose();depth?.dispose();
     m=hi=low=depth=woods=back=stock=ink=field=hist=cam=rows=g=null;
     latestPrint=sheetKey='';dirty=false;closed()
   }
   function launch(q,log,at){
     const spec=q.get('cap');
     if(spec==null)return false;
     const id=/^(\d{1,8})\.(\d{1,3})$/.exec(spec);
     open({log:id?+id[1]:log,id:id?+id[2]:null,at,face:q.get('face'),ridge:Number(q.get('ridge')),
       blue:q.has('ink')?q.get('ink')==='blue':null});
     return true
   }
   async function copy(){
     if(film){stop();story();request()}
     const u=new URL(location.href);u.search='';u.hash='';
     u.searchParams.set('moment',String((f.log-1)*G.DURATION+h));
     u.searchParams.set('cap',f.log+'.'+f.id);
     u.searchParams.set('face',prints?'print':cam.elevation<-.35?'below':cam.elevation>.61?'top':'side');
     if(finger>=0)u.searchParams.set('ridge',String(finger+1));
     if(prints)u.searchParams.set('ink',night?'blue':'cream');
     try{await navigator.clipboard.writeText(u.href);note('已复制这朵小伞的观察链接。')}
     catch{note('浏览器未允许复制链接。可以直接保存图版。')}
   }
   async function save(single=false){
     if(work||single&&h<f.burst)return;
     stop();story();request();
     const sample=f,at=h,view={...cam,t:elapsed},paper=night;
     work=true;by('solo').disabled=by('save').disabled=true;
     note('正在绘制高清图版…',18000);
     await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
     let image;
     try{
       if(!active())return;
       image=root.FoldPortrait.paper(sample,at,view,paper,{single});
       const blob=await new Promise(done=>image.toBlob(done,'image/png'));if(!blob)throw Error();
       const a=document.createElement('a');
       a.download=(single?'孢子印':'伞下')+'-朽木'+pad(sample.log)+'-'+sample.tag.replace(' · ','')+'-'+at+'.png';
       a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
       if(active())note(single?'已绘制一枚独立的孢子印。':'图版已绘好，正在保存。')
     }catch{if(active())note('图版没能保存下来。请重试。')}
     finally{clear(image);work=false;by('solo').disabled=by('save').disabled=false}
   }
   by('log').onchange=e=>{
     if(!source(+e.target.value)){
       e.target.value=f.log;hist=getHistory(f.log);rows=Gill.catalog(hist);
       note('这段朽木上还没长出小伞。')
     }
   };
   by('flowers').onchange=e=>pick(+e.target.value);
   by('prev').onclick=()=>pick((f.id+rows.length-2)%rows.length+1);
   by('next').onclick=()=>pick(f.id%rows.length+1);
   by('exit').onclick=close;
   by('place').onclick=by('here').onclick=()=>{const record=f,n=h;close();locate(record,n)};
   by('movie').onclick=play;
   rail.oninput=e=>{stop(+e.target.value<f.last);setTime(+e.target.value);request(true)};
   by('in').onclick=()=>zoom(1.36);by('out').onclick=()=>zoom(1/1.36);
   by('reset').onclick=()=>{cam.angle=.15;finger=-1;aim('below')};
   by('bright').onclick=()=>{cam.torch=cam.torch?0:.24;updateAngles();request()};
   by('paper').onclick=()=>{night=!night;story();request()};
   by('rub').onclick=()=>print(!prints);
   by('save').onclick=()=>save(false);by('solo').onclick=()=>save(true);
   by('copy').onclick=copy;
   controls.forEach(b=>b.onclick=()=>aim(b.dataset.view));
   v.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?15:1)*.002,-.42,.42)))},{passive:false});
   drag(v);drag(stamp);
   dlg.oncancel=e=>{e.preventDefault();close()};
   dlg.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}});
   document.addEventListener('visibilitychange',()=>{if(active()&&!document.hidden){last=performance.now();request()}});
   addEventListener('resize',()=>{if(active())request(true)});
   return {open,active,launch,close}
 }
 root.Veil={create}
})(globalThis);
