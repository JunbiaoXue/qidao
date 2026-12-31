(()=>{
'use strict';
const $=id=>document.getElementById(id),root=$('world'),canvas=$('wood'),c=canvas.getContext('2d',{alpha:false}),box=$('panel'),ui=$('content');
const G=window.Grove,{clamp,names,colors,DURATION}=G,{min,max,hypot,round,floor,abs}=Math;
const icons={
 cap:'M2 12c1-4 5-9 10-9s9 5 10 9c-3-3-17-3-20 0zM2 12c2 3 18 3 20 0m-12 2c0 4-3 7-1 7h6c2 0-1-3-1-7m-8-3 4 2m8-2-4 2',
 next:'m9 5 7 7-7 7',locate:'M12 2v4m0 12v4M2 12h4m12 0h4M5 12a7 7 0 1 1 14 0 7 7 0 0 1-14 0M11 12h2',
 save:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',link:'m8 16 8-8m-9 3-1 1a4 4 0 0 0 6 6l1-1M11 7l1-1a4 4 0 0 1 6 6l-1 1',
 rub:'M3 12a9 9 0 1 1 18 0 9 9 0 0 1-18 0M12 3v6m0 6v6M3 12h6m6 0h6M6 6l4 4m4 4 4 4M6 18l4-4m4-4 4-4',
 sun:'M7 12a5 5 0 1 1 10 0 5 5 0 0 1-10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
 half:'M4 12a8 8 0 1 1 16 0 8 8 0 0 1-16 0M12 4v16m3-15v14m3-12v10',
 back:'M15 5 8 12l7 7',close:'M6 6l12 12M6 18 18 6',photo:'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 full:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.25Q12 12.6 12 14m0 3h.01',
 history:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 lab:'M6 20V9Q6 5 9 5h9m-4-4 4 4-4 4M6 10q0 5 5 5h7m-4-4 4 4-4 4',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',home:'M3 9V4h5M3 15v5h5m8 0h5v-5M16 4h5v5M15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
 forest:'M3 20q3-7 11-11M7 16C1 6 15 6 20 3Q21 22 7 16Z',
 flow:'M3 7h12a2.6 2.6 0 1 0-2.4-3M2 12h17a2.5 2.5 0 1 0-2-4M4 17h9a2.5 2.5 0 1 1-2.5 3',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
 decay:'M2 17c5-1 5 2 10 1s5-3 10-2M2 12q5-3 10-1t10-1M2 6q4-2 9 0t11-1M6 9h.01M17 14h.01',
 play:'M6 3v18l14-9z',pause:'M8 4v16M16 4v16',divide:'M9 7l-5 5 5 5m6-10 5 5-5 5'
};
function icon(el,k){
 el.querySelector('svg')?.remove();el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>')
}
document.querySelectorAll('[data-i]').forEach(el=>icon(el,el.dataset.i));
const forest=window.makeForest(),art=window.makeWoodland(forest),mobile=()=>innerWidth<=740&&innerHeight>540;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pct=n=>(n*100).toFixed(1)+'%',day=h=>'第 '+(1+floor(h/24))+' 天',pad=n=>String(n).padStart(2,'0');
const nowMs=()=>performance.now();
let live,w,archive,mode='live',panel='',layer='normal',playing=false,selection=null,traceStart=0,elapsed=0;
let lab=null,second=null,cut=.49,needs=true,last=0,rate=0,playClock=0,playingAt=0,msgTimer,loading=false,after=0;
const MAX_ZOOM=30;
let priorCamera=null;
let width,height,dpr,fit,cam={x:600,y:360,k:1},goal={...cam},legend='';
function tip(text,time=3100){
 clearTimeout(msgTimer);$('tip').textContent=text;$('tip').hidden=false;msgTimer=setTimeout(()=>$('tip').hidden=true,time)
}
function elem(tag,cls,text,parent=ui){
 const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;parent.append(el);return el
}
const para=(s,cls='')=>elem('p',cls,s),head=s=>elem('h3','',s);
function button(text,fn,cls='action',parent=ui){
 const el=elem('button',cls,text,parent);el.onclick=fn;return el
}
function row(name,v,k){
 const line=elem('div','row');const label=elem('span','',name,line);
 if(k!=null){const dot=elem('b','dot','',line);dot.style.backgroundColor=colors[k];line.prepend(dot);label.style.marginRight='auto'}
 elem('b','',v,line);return line
}
function title(name,sub){$('title').textContent=name;$('kicker').textContent=sub}
function limit(cam){
 cam.k=clamp(cam.k,1,MAX_ZOOM);
 const halfX=min(600,width/2/fit/cam.k),halfY=min(360,height/2/fit/cam.k);
 cam.x=clamp(cam.x,halfX,1200-halfX);
 cam.y=clamp(cam.y,halfY,720-halfY)
}
function home(immediate=false){
 const x=mobile()?655:600;
 goal={x,y:356,k:1};limit(goal);
 if(immediate||reduced)cam={...goal};needs=true
}
function resize(){
 width=innerWidth;height=lab&&mobile()?innerHeight-box.offsetHeight:innerHeight;
 // Use the display's physical pixels, with a fixed budget regardless of magnification.
 dpr=min(devicePixelRatio||1,3,4096/max(width,height),Math.sqrt(6300000/(width*height)));
 const cw=round(width*dpr),ch=round(height*dpr);
 if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
 canvas.style.height=height+'px';fit=max(width/1200,height/720);
 if(cam.k===1)home(true);limit(goal);limit(cam);needs=true
}
function zoom(q,x=width/2,y=height/2){
 const old=goal.k;goal.k=clamp(old*q,1,MAX_ZOOM);
 goal.x+=(x-width*.5)*(1/old-1/goal.k)/fit;goal.y+=(y-height*.5)*(1/old-1/goal.k)/fit;
 limit(goal);needs=true
}
function focus(x,y,k=2.28){
 const side=panel&&!mobile()?box.offsetWidth+22:0,low=panel&&mobile()?box.offsetHeight:0;
 goal={x:x+side/(2*fit*k),y:y+(low-58)/(2*fit*k),k};limit(goal);needs=true
}
function fraction(){
 return mode==='live'&&!reduced?clamp(live.portion+(nowMs()-after)/live.step):0
}
function draw(moving){
 const k=cam.k*fit;
 const view={x:cam.x-width/(2*k),y:cam.y-height/(2*k),w:width/k,h:height/k,px:k*dpr,moving:moving||playing,split:!!lab,cut:lab?cut:null};
 const label=(round(cam.k*10)/10)+'×';
 if($('mag').textContent!==label)$('mag').textContent=label;
 $('plus').disabled=goal.k>=MAX_ZOOM;
 $('minus').disabled=goal.k<=1;
 c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#15271f';c.fillRect(0,0,width,height);
 const opts={t:elapsed,sub:fraction(),scale:k,
  selected:selection,since:reduced?-9:traceStart,fast:playing,layer,view};
 function paint(world,renderer,x,span){
   c.save();c.beginPath();c.rect(x,0,span,height);c.clip();
   c.translate(width/2,height/2);c.scale(k,k);c.translate(-cam.x,-cam.y);
   renderer.draw(c,world,opts);
   if(lab?.kind==='drop'&&world===lab.result){
     const {x,y}=lab;
     c.lineWidth=1.45/k;c.strokeStyle='#ffdfed';c.beginPath();c.arc(x,y,(16+Math.sin(elapsed*3)*1.6)/k,0,Math.PI*2);c.stroke()
   }
   c.restore()
 }
 if(lab){paint(lab.ref,art,0,width*cut);paint(lab.result,second,width*cut,width*(1-cut))}
 else paint(w,art,0,width);
 needs=false
}
function maxHour(log){return log===live.log?live.h:DURATION-1}
function getHistory(log){return log===live.log?archive:G.compute(log,DURATION-1)}
const veil=window.Veil.create({icon,reduced,getHistory,latest:()=>live,closed:()=>{needs=true},notice:tip,
  locate(f,h){
    past(h,f.log);home(true);
    const fruit=G.caps(w).find(s=>s.seed===f.seed);
    if(fruit)detail(fruit.x,fruit.y-14,fruit)
  }
});
function under(f=null,log=w.log){
 pause();
 if(lab)finishLab();
 veil.open({log,at:f||mode==='past'&&log===w.log?w.h:null,seed:f?.seed})
}
function frame(ms){
 requestAnimationFrame(frame);
 if(!w||document.hidden||veil.active())return;
 const moving=cam.x!==goal.x||cam.y!==goal.y||cam.k!==goal.k;
 if(!moving&&!needs&&!playing&&(reduced||ms-last<(lab?66:39)))return;
 const dt=min(.12,max(0,(ms-last)/1000));last=ms;
 if(!reduced)elapsed+=dt;
 if(playing){
   playClock+=dt;
   const end=maxHour(w.log),h=min(end,playingAt+floor(rate*playClock));
   if(h>w.h){G.run(w,h);brief()}
   if(h>=end){
     pause();
     if(w.log===live.log)present();else brief()
   }
 }
 const easing=reduced?1:1-Math.exp(-dt*17);
 if(moving){
   // Interpolate the visible span so the feature under the pointer stays put.
   cam.x=G.mix(cam.x,goal.x,easing);cam.y=G.mix(cam.y,goal.y,easing);
   cam.k=1/G.mix(1/cam.k,1/goal.k,easing);
   if((abs(cam.x-goal.x)+abs(cam.y-goal.y))*fit*cam.k<.12&&abs(cam.k/goal.k-1)*max(width,height)<.12)cam={...goal}
 }
 limit(cam);
 draw(cam.x!==goal.x||cam.y!==goal.y||cam.k!==goal.k)
}
function brief(){
 if(!w)return;
 root.classList.toggle('past',mode==='past');root.classList.toggle('lab',!!lab);
 $('log').textContent='朽木 '+pad(w.log)+' · '+(w.sky.rain>.15?'林雨':w.sky.light<.23?'夜色':'晴林');
 $('time').textContent=G.clock(w.h);
 $('mode').textContent=lab?'独立推演':playing?'生长回放':mode==='past'?'时刻回看':'主世界 · 时间 30 倍速';
 $('now').hidden=mode==='live';
 $('mood').textContent=G.status(w)[0];
 $('numbers').replaceChildren();
 for(const [name,val] of [['分枝',w.branches],['合流',w.links.length],['菇',G.caps(w).length]]){
   $('numbers').append(name+' ');elem('strong','',val,$('numbers'));$('numbers').append('　')
 }
 $('numbers').lastChild?.remove();
 const end=maxHour(w.log);
 $('seek').max=String(end);$('seek').value=String(w.h);$('seek').style.setProperty('--pos',(end?w.h/end*100:0)+'%');
 $('seek').setAttribute('aria-valuetext',G.clock(w.h));
 $('when').textContent=day(w.h);
 $('play').disabled=!end;
 const label=playing?'暂停回放':mode==='past'&&w.h<end?'继续回放':'从落孢看起';
 if($('play').getAttribute('aria-label')!==label){
   $('play').querySelector('span').textContent=label;$('play').setAttribute('aria-label',label);icon($('play'),playing?'pause':'play')
 }
 const marks=w.log+'-'+end;
 if($('ticks').dataset.log!==marks){
   $('ticks').dataset.log=marks;$('ticks').replaceChildren();
   for(const e of getHistory(w.log).events)if(e.h&&e.h<end)elem('u','',null,$('ticks')).style.left=100*e.h/end+'%'
 }
 needs=true
}
function pause(){if(playing){playing=false;brief()}}
function dismiss(){
 priorCamera=null;panel='';box.hidden=true;root.classList.remove('open');selection=null;needs=true
}
function show(kind,content){
 pause();panel=kind;box.hidden=false;root.classList.add('open');
 ui.replaceChildren();ui.scrollTop=0;content();needs=true
}
function close(){
 if(lab){finishLab();return}
 const reset=panel==='object',saved=priorCamera;dismiss();
 if(reset&&saved){goal=saved;limit(goal)}else if(reset)home()
}
function present(){
 if(lab)setLayer(lab.layer,false);
 playing=false;lab=null;second?.dispose();second=null;$('split').hidden=true;dismiss();
 w=archive;mode='live';brief();resize();home()
}
function past(h,log=w.log){
 if(lab)finishLab();playing=false;dismiss();mode='past';
 w=G.compute(log,clamp(floor(h),0,maxHour(log)));brief()
}
function play(){
 if(playing)return pause();
 const end=maxHour(w.log);
 if(!end)return;
 if(mode!=='past'||w.h>=end)past(0);else dismiss();
 home();playingAt=w.h;playClock=0;rate=max(6,(end-w.h)/14);playing=true;brief()
}
function setLayer(k,announce=true){
 layer=k;
 document.querySelectorAll('[data-mode]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.mode===k)));
 legend={flow:'光点沿菌丝汇向生长中的蘑菇或起点，表示相对流量',map:'蜜金与雾青标出各自的领地，亮圈标记合流',rot:'青绿处还留有养分，越偏橙红，木质分解得越多',normal:'点一条菌丝，沿它回到最初的孢子'}[k];
 if(announce)tip(legend);needs=true
}
function detail(x,y,fruit=null){
 const f=fruit||window.CapShape.pick(G.caps(w,w.h+fraction()),x,y,elapsed,w.sky.rain,7/(fit*cam.k));
 let best=Infinity,p=f?w.nodes[f.source]:null;
 if(!f)for(const n of w.nodes){
   const d=hypot(n.x-x,n.y-y);if(d<best){best=d;p=n}
 }
 if(y<225&&!f){close();return}
 const tile=w.cells[G.cell(x,y)];
 if(!f&&best>max(8,16/(fit*cam.k)))p=null;
 if(panel!=='object')priorCamera=cam.k>1.05?{...cam}:null;
 selection=p?.id??null;traceStart=elapsed;
 show('object',()=>{
   if(!p){
     title('木纹深处','朽木 '+pad(w.log)+'   /   局部观察');
     para(tile.owner<0?'这片木头还没有菌丝经过。':'这片木头里已经有菌丝经过。');
     row('朽化程度',pct(tile.taken/tile.rich));row('剩余养分',pct(1-tile.taken/tile.rich));
     if(tile.first!=null)row('最早到达',G.clock(tile.first));
     button('在这里加入一颗孢子',()=>startLab('drop',{x,y}),'action main');return
   }
   const path=art.route(w,p.id);
   let length=0;
   for(let i=1;i<path.length;i++)length+=hypot(path[i].x-path[i-1].x,path[i].y-path[i-1].y);
   title((f?'小伞 '+pad(window.Gill.number(w,f)):p.parent<0?'起始孢子':'菌丝')+' · '+names[p.k],'朽木 '+pad(w.log)+'    /    '+(f?'林上':'木内'));
   if(f){
     button('钻到伞下看一看',()=>under(f),'action main');
     para('从这朵小伞的根部向下，可以找到它与地下菌丝的连接点。');
     row('此刻',window.Gill.acts(f.age));
     row('探出木面',G.clock(f.h+f.delay))
   }else para(p.parent<0?'这是这一片菌落最早的落点。':'亮线循着这条菌丝的生长顺序，往回指向最初的孢子。');
   row('首次到达',G.clock(p.h));row('沿途分枝点',path.filter(q=>q.parent>=0&&q.children>1).length+' 处');
   row('生长路径',round(length)+' 格');row('所属菌落',names[p.k],p.k);
   if(p.parent>=0)button('追溯到起始孢子',()=>{
     traceStart=elapsed;home();const r=path.at(-1);
     const reach=max(...path.map(n=>n.x))-min(...path.map(n=>n.x));
     if(mobile()&&reach*fit>width*.86)focus(r.x,r.y,1);else focus((p.x+r.x)/2,(p.y+r.y)/2,1)
   },'action main');
   button(f?'回到刚出菇时':'回到这条菌丝初生时',()=>{past(f?f.h+f.delay:p.h);focus(p.x,p.y,1.72);selection=p.id;traceStart=elapsed});
   para('色彩用于区分模拟菌落，格是画面距离单位。','muted')
 });
 const inspect=f?2.5:2.12;
 if(cam.k>inspect)focus(x,y,cam.k);
 else focus(f?f.x:p?.x??x,f?f.y-37:p?.y??y,inspect)
}
function overview(){
 selection=null;
 show('overview',()=>{
   title(G.status(w)[0],'朽木 '+pad(w.log)+'    /    网络观察');
   para(G.status(w)[1]);for(const r of w.roots)row(names[r.k],w.counts[r.k]+' 个生长点',r.k);
   row('分枝点',w.branches+' 处');row('合流',w.links.length+' 处');row('异色接触',w.touch+' 次');
   row('朽木分解',pct(w.decay));row('林下湿润度',pct(w.sky.wet));
   row('眼前的子实体',G.caps(w).length+' 朵');
   if(w.caps.length||w.log>1)button('走进伞下，翻看孢子印',()=>under(),'action main');
   head('近看');for(const r of w.roots)button('找到'+names[r.k]+'的起始孢子',()=>detail(r.x,r.y));
   for(const f of G.caps(w))button('观察'+names[f.k]+' · 小伞 '+pad(window.Gill.number(w,f)),()=>detail(f.x,f.y-5,f));
   button('查看生长纪事',()=>historyPanel(w.log),'action main')
 })
}
function historyPanel(log){
 selection=null;const hist=getHistory(log);
 show('archive',()=>{
   title('生长纪事','朽木 '+pad(log)+'    /    '+hist.events.length+' 个时刻');
   if(live.log>1){
     const sel=elem('select');sel.setAttribute('aria-label','选择朽木');
     for(let j=live.log;j>=1;j--){
       const o=elem('option','','朽木 '+pad(j)+(j===live.log?' · 正在观察':' · 已归档'),sel);o.value=j;o.selected=j===log
     }
     sel.onchange=()=>historyPanel(+sel.value)
   }
   if(hist.caps.length)button('朽木 '+pad(log)+' 的伞下记录',()=>under(null,log));
   button('从第一颗孢子看起',()=>{past(0,log);play()},'action main');
   for(const e of hist.events){
     const b=button('',()=>{past(e.h,log);home();if(e.x!=null)focus(e.x,e.y,1.35)},'entry');
     elem('small','',G.clock(e.h),b);elem('b','',e.title+'　›',b);elem('span','',e.detail,b)
   }
   para('每段朽木观察 30 个模拟日。完成后整段保留，可以重新播放。','muted')
 })
}
function help(){
 selection=null;
 show('help',()=>{
   title('观察手册','栖岛    /    林下观察站');
   head('从哪里看起');para('点一朵菇、一条菌丝，或一块尚未长出菌丝的木头。滚轮或双指可以放大到 30×，拖动画面移动。右下角显示镜头倍率，点倍率回到全景，按 Esc 返回。');
   head('伞下');para('点小伞或顶部的伞形图标。左右拖动旋转，上下拖动看伞顶和菌褶，双击、滚轮或双指可放大。点一道菌褶试试。散孢后能在棉纸或靛纸上看到对应的印痕。回放只到观察时刻，已退去的小伞也能在纪事里找到。');
   head('四种视角');para('林下能看见落雨、出菇和飘散的孢子。养分用流动的光点表示从木内到子实体或起点的路径。领地按局部优势着色。朽化里越偏橙红，木质分解得越多。');
   head('这块朽木走多快');para('左上角是模拟时间的流速，每 2 分钟走过 1 个模拟小时。首块从落孢预演到第 9 天 11:00，之后按共同的时钟推进。每段记录持续 30 个模拟日，完成后换一块新木，旧记录在「纪事」里。');
   head('你可以改变什么');para('推演会生成独立副本。下雨、少雨和投下新孢子只影响副本，离开推演后即丢弃。');
   head('关于这个模型');para('这是虚构的菌丝生态。形态、颜色、养分、天气与发育时间都经过简化。光点按网络连通关系和木内剩余养分估算，模型省略了真实真菌的配合等环节。不能据此鉴别物种或预测野外生长。','muted');
   button('打开纪事',()=>historyPanel(w.log))
 })
}
const scenarios={rain:'连续降雨',dry:'少雨',drop:'新孢子'};
function divider(n){
 const right=width-(lab&&panel&&!mobile()?box.offsetWidth+24:0);
 cut=clamp(n,Math.min(.12,52/width),max(.27,(right-86)/width));
 $('split').style.setProperty('--cut',cut*100+'%');needs=true
}
function startLab(kind='rain',pos=null){
 const from=lab?.start??min(w.h,599);
 const fromLog=w.log;
 const at=lab?.span??120;
 const x=clamp(pos?.x??lab?.x??326,34,1165);
 const y=clamp(pos?.y??lab?.y??410,265,643);
 pause();selection=null;
 if(!lab){
   lab={save:w,mode,layer};
   second=window.makeWoodland(forest,'fork');home(true)
 }
 Object.assign(lab,{kind,start:from,x,y,span:at});
 mode='lab';setLayer('normal',false);
 runLab(fromLog)
}
function runLab(log=w.log){
 const {start,kind,x,y,span}=lab;
 const end=start+span;
 lab.ref=G.compute(log,end);
 lab.result=G.compute(log,end,{kind,at:start,x,y});w=lab.result;
 $('tagR').textContent=scenarios[kind];$('split').hidden=false;brief();
 show('lab',()=>{
   title('五天之后','独立推演   /   朽木 '+pad(log));
   const group=elem('div','tabs');
   for(const [k,s] of Object.entries(scenarios)){
     const b=button(s,()=>startLab(k),k===kind?'active':'',group);b.setAttribute('aria-pressed',String(k===kind))
   }
   para(kind==='drop'?'点木头换一个落点，看看第三片菌落能占多大地方。':'左右拖动分界线，看同一处木纹的两种变化。','pin');
   const rows=[['', '原来',scenarios[kind]],['分枝点',lab.ref.branches,lab.result.branches],
   ['合流',lab.ref.links.length,lab.result.links.length],['朽化',pct(lab.ref.decay),pct(lab.result.decay)],['子实体',G.caps(lab.ref).length+' 朵',G.caps(lab.result).length+' 朵']];
   if(kind==='drop')rows.push(['蔷薇菌丝','—',lab.result.counts[2]+' 点']);
   for(const a of rows){
     const pair=elem('div','pair');a.forEach((s,i)=>elem(i===2?'b':'span','',s,pair))
   }
   const delta=lab.result.decay-lab.ref.decay;
   para('从'+G.clock(start)+' 起，分别推演 5 天。'+(abs(delta)<.0005?'两侧的朽化程度接近。':'副本朽化程度'+(delta>0?'高 ':'低 ')+(abs(delta)*100).toFixed(1)+' 个百分点。'),'muted');
   button('退出推演',finishLab,'action main')
 });
 resize();home(true);
 const available=width-(mobile()?0:box.offsetWidth+24);
 divider(available/width*.5);
 if(kind==='drop'){
   const zoom=max(mobile()?1.25:1.15,(min(52,width*.12)+26)/x/fit),scale=fit*zoom;
   goal={k:zoom,x:x+(width/2-available*.65)/scale,y:y-height*.125/scale};
   limit(goal);
   const point=width/2+(x-goal.x)*scale;
   divider(min(available*.45,point-55)/width)
 }
}
function finishLab(){
 if(!lab)return;
 w=lab.save;mode=lab.mode;setLayer(lab.layer,false);lab=null;second.dispose();second=null;
 $('split').hidden=true;dismiss();if(mode==='live')w=archive;brief();resize();home()
}
function menu(kind,fn){
 if(panel===kind)return close();
 if(lab)finishLab();selection=null;fn()
}
$('under').onclick=()=>{if(w){if(lab)finishLab();under()}};
$('archive').onclick=()=>menu('archive',()=>historyPanel(w.log));
$('lab').onclick=()=>menu('lab',()=>startLab());
$('stamp').onclick=$('caption').onclick=()=>menu('overview',overview);
$('help').onclick=()=>menu('help',help);
$('state').onclick=()=>lab?finishLab():playing?pause():mode==='past'?present():overview();
$('now').onclick=present;$('close').onclick=close;$('play').onclick=play;
$('seek').oninput=e=>{const h=+e.target.value;past(h);needs=true};
$('plus').onclick=()=>zoom(1.45);$('minus').onclick=()=>zoom(1/1.45);$('home').onclick=()=>{home();selection=null};
document.querySelectorAll('[data-mode]').forEach(el=>el.onclick=()=>setLayer(el.dataset.mode));
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen()}catch{tip('当前浏览器不支持全屏')}};
$('photo').onclick=()=>{
 if(!w)return;
 const pic=document.createElement('canvas');pic.width=canvas.width;pic.height=canvas.height;
 const ctx=pic.getContext('2d');ctx.drawImage(canvas,0,0);ctx.scale(dpr,dpr);
 ctx.font='500 '+min(18,width/29)+'px system-ui';ctx.fillStyle='#fff3ce';ctx.shadowColor='#0d0c07';ctx.shadowBlur=6;
 if(lab){
   ctx.strokeStyle='#ffecb5';ctx.beginPath();ctx.moveTo(width*cut,0);ctx.lineTo(width*cut,height-46);ctx.stroke();
   ctx.fillText('原来',15,28);ctx.fillText(scenarios[lab.kind],width*cut+9,28)
 }
 const title=$('name').textContent;
 ctx.fillText(title+'  /  朽木 '+w.log+'  ·  '+G.clock(w.h)+(lab?'  ·  独立推演':''),16,height-20);
 const a=document.createElement('a');a.download=title+'-朽木'+w.log+'-'+w.h+'.png';a.href=pic.toDataURL('image/png');a.click()
};
const contacts=new Map();
function center(){
 const [a,b]=contacts.values();
 return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:hypot(b.x-a.x,b.y-a.y)}:a
}
let tap=null;
canvas.onpointerdown=e=>{
 if(e.button!==0)return;
 canvas.setPointerCapture(e.pointerId);const p={x:e.clientX,y:e.clientY};
 contacts.set(e.pointerId,p);tap=contacts.size===1?p:null
};
canvas.onpointermove=e=>{
 if(!contacts.has(e.pointerId))return;
 if(tap&&hypot(tap.x-e.clientX,tap.y-e.clientY)<4)return;
 tap=null;const a=center();contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});const b=center();
 if(a.d&&b.d)zoom(b.d/a.d,b.x,b.y);
 goal.x-=(b.x-a.x)/fit/goal.k;goal.y-=(b.y-a.y)/fit/goal.k;limit(goal);needs=true
};
function release(e){
 if(!contacts.delete(e.pointerId))return;
 if(tap&&e.type==='pointerup'&&w){
   const x=(tap.x-width*.5)/(cam.k*fit)+cam.x,y=(tap.y-height*.5)/(cam.k*fit)+cam.y;
   if(lab){if(lab.kind==='drop'&&y>=240)startLab('drop',{x,y});else tip('拖动中间的箭头，比较同一处木纹。')}
   else detail(x,y)
 }
 tap=null
}
for(const e of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(e,release);
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?12:1)*.002,-.43,.43)),e.clientX,e.clientY)},{passive:false});
const handle=$('divide');handle.onpointerdown=e=>handle.setPointerCapture(e.pointerId);
handle.onpointermove=e=>{if(handle.hasPointerCapture(e.pointerId))divider(e.clientX/width)};
handle.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();divider(cut+(e.key==='ArrowRight'?.04:-.04))}};
addEventListener('resize',()=>{resize();if(lab)divider(cut)});
addEventListener('keydown',e=>{
 if(!w||veil.active())return;
 if(!panel&&e.target===document.body){
   if(e.key==='+'||e.key==='=')zoom(1.45);
   if(e.key==='-')zoom(1/1.45);
   if(e.key==='0')home()
 }
 if(e.key==='Escape'){if(panel)close();else if(playing)pause();else if(mode!=='live')present();else home()}
 if(e.target===document.body&&e.key===' '){e.preventDefault();if(!lab)play()}
});
async function sync(){
 if(loading||document.hidden)return;
 loading=true;
 try{
   const r=await fetch('api/state',{cache:'no-store',signal:AbortSignal.timeout(9500)});
   if(!r.ok)throw Error(r.status===401?'请返回栖岛重新登录':'林下暂时失去连接');
   const state=await r.json(),first=!w,changed=state.tick!==live?.tick;
   live=state;after=nowMs();
   if(changed)archive=G.compute(live.log,live.h);
   if(mode==='live'&&changed){
     const switched=w&&w.log!==live.log;
     w=archive;
     if(switched){dismiss();home();tip('新的朽木已经接入，上一段可在纪事中找回。')}
     brief();
     if(panel==='overview')overview()
   }
   if(first){
     $('boot').hidden=true;
     const q=new URLSearchParams(location.search);
     const moment=q.get('moment');
     if(moment!=null&&/^\d{1,12}$/.test(moment)&&+moment<=live.tick){
       const {log,h}=G.frame(+moment);past(h,log);
       const e=w.events.find(ev=>ev.h===h);
       if(e){tip(e.title);focus(e.x,e.y,1.45)}
     }else if(q.get('lab')==='1')startLab();
     else if(q.get('archive')==='1')historyPanel(w.log);
     else if(moment!=null)tip('这一刻还没有发生，先看看当前的朽木。');
     if(!lab)veil.launch(q,w.log,mode==='past'?w.h:null);
     if(q.has('moment')||q.has('lab')||q.has('archive')||q.has('cap'))history.replaceState(null,'',location.pathname)
   }
 }catch(err){
   if(!w){$('boot').querySelector('span').textContent=err.message;$('retry').hidden=false}
   else tip('连接中断，暂时保留上次的画面。')
 }finally{loading=false}
}
$('retry').onclick=sync;document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
resize();requestAnimationFrame(frame);sync();setInterval(sync,30000)
})();
