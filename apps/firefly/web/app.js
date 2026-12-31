/* 萤汀 · watching is read-only. A visitor can answer a light without changing
 * anyone else's night. The next server sample replaces that local copy. */
(()=>{
  'use strict';
  const S=QiSwarm, R=QiShore, $=id=>document.getElementById(id);
  const lake=$('lake'),view=lake.getContext('2d',{alpha:false}),scene=QiMarsh.create();
  const offline=!!globalThis.QiFieldKit, q=new URLSearchParams(location.search);
  const icons={
    back:'M20 12H4m7-7-7 7 7 7',left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',
    close:'m6 6 12 12M18 6 6 18',
    audio:'M4 9h3l5-5v16l-5-5H4zM16 8q4 4 0 8M19 5q7 7 0 14',
    muted:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',
    camera:'M3 8q0-2 2-2h3l2-3h4l2 3h3q2 0 2 2v10q0 2-2 2H5q-2 0-2-2zM8 13a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
    full:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',collapse:'M3 8h5V3m13 5h-5V3M8 21v-5H3m13 5v-5h5',
    book:'M12 6v15q-4-3-10-2V4q6-1 10 2 5-3 10-2v15q-6-1-10 2',
    eye:'M2 12q10-15 20 0-10 15-20 0ZM8.75 12a3.25 3.25 0 1 0 6.5 0a3.25 3.25 0 1 0-6.5 0',
    mist:'M2 13h12a3 3 0 1 0-3-3M4 8h2a2 2 0 1 0-2-2M4 17h15a2 2 0 1 1-2 2M18 10h4',
    return:'M7 5 2 10l5 5M3 10h11a6 6 0 1 1 0 12h-3',
    sliders:'M5 3v9m0 4v5m7-18v3m0 4v11m7-18v10m0 4v4M2 12h6v4H2zM9 6h6v4H9zM16 13h6v4h-6z',
    lantern:'M8 6c0-5 8-5 8 0M6 6h12l1 11H5ZM4 20h16M12 11v3',
    flash:'m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z',
    inspect:'M16 16l5 5M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0M7 10h6m-3-3v6',
    path:'M2 17C7 4 15 8 11 13s-7-1-3-5 9-4 13-6M17 18l2-2m-2 2-2 2m2-2 2 2m-2-2-2-2',
    network:'M2 16a3 3 0 1 0 6 0a3 3 0 1 0-6 0M10 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0M16 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0M7 14l4-6m4 0 3 7M8 17l8 1',
    album:'M5 6h16v15H5zM3 17H2V3h15M5 17l5-5 4 4 3-3 4 4M14 10h.1',
    pause:'M8 5v14m8-14v14',play:'m6 4 13 8-13 8Z',
    shuffle:'M3 6h3c5 0 7 12 12 12h3M3 18h3q2 0 4-3m4-6q2-3 4-3h3M18 3l3 3-3 3m0 6 3 3-3 3',
    save:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'
  };
  function icon(el,key,label) {
    el.querySelector('svg')?.remove();
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
    svg.innerHTML='<path stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7" fill="none" d="'+icons[key]+'"/>';
    el.prepend(svg);
    if(label){el.title=label;el.setAttribute('aria-label',label)}
  }
  for(const el of document.querySelectorAll('[data-i]'))icon(el,el.dataset.i);
  const toggle=(id,on)=>$(id).setAttribute('aria-pressed',String(on));
  const is=id=>$(id).getAttribute('aria-pressed')==='true';
  const pct=r=>Math.round(100*r)+'%';
  const tag=id=>(id<S.HALF?'西岸':'东岸')+' · '+String(1+id%S.HALF).padStart(2,'0')+' 号';
  const name=$('name').textContent, study=QiStudy.init({$,icon,save});
  let w,frame,anchor,origin,projection,selected=null,active=null,signals=[],echo=[],track=[];
  let first=true, fork=false, busy=false, lost=false, visibility=0,tipTimer,camTimer,hideTimer,nextPoll=0;
  let then=0,lastGlow=0,updated=-1,chartAt=0,lastTouch=[],secret=-33, lastCue=0;
  const userReduce=matchMedia('(prefers-reduced-motion:reduce)');
  $('slow').checked=userReduce.matches;
  userReduce.addEventListener?.('change',e=>{$('slow').checked=e.matches});
  const now=()=>performance.now()*.001;
  function tip(text,delay=3100) {
    clearTimeout(tipTimer);$('tip').textContent=text;$('tip').hidden=false;
    tipTimer=setTimeout(()=>{$('tip').hidden=true},delay);
  }
  function resize() {
    const width=lake.clientWidth,height=lake.clientHeight;
    if(!width||!height)return;
    const scale=Math.min(devicePixelRatio||1,2.5,Math.sqrt(4100000/(width*height)));
    lake.width=Math.round(width*scale);lake.height=Math.round(height*scale);then=0;
  }
  addEventListener('resize',()=>{clearTimeout(camTimer);camTimer=setTimeout(resize,164)});
  function clean() {echo=[];track=[];signals=[];updated=-1;lastTouch=[];secret=-33}
  function follow(id) {
    selected=(id+S.N)%S.N;show('watch');
  }
  function show(key) {
    if(!w)return;
    const change=(active==='watch')!==(key==='watch');
    active=key;
    $('bay').classList.toggle('watching',key==='watch');
    if(change&&matchMedia('(max-width:710px), (orientation:landscape) and (max-height:590px)').matches)resize();
    if(key!=='watch')selected=null;
    for(const id of ['guide','watch','about'])$(id).hidden=id!==key;
    $('panel').hidden=!key;
    $('tip').hidden=true;
    $('bay').classList.toggle('panelOpen',!!key);
    toggle('inspect',key==='watch');
    $('panel').classList.toggle('left',key==='watch'&&frame?.flies[selected]?.x>.55);
    $('panel').scrollTop=0;
    if (!key)return;
    $('kicker').textContent=key==='guide'?'芦苇湾 · 入夜之后':key==='watch'?'近看一只 · 第 '+w.night+' 夜':'芦苇湾 · 第 '+w.night+' 夜';
    $('heading').textContent=key==='guide'?'夜观手册':key==='watch'?tag(selected):'两岸的节奏';
    if(key==='watch'&&is('lantern'))switchLamp(false);
    chartAt=0;
  }
  function branch() {
    $('branch').hidden=!fork&&!lost;
    $('fork').textContent=lost?'离线推演':'我的微光';
    $('back').lastChild.textContent=lost?'重新连接':'回到水湾';
  }
  async function sample() {
    if(offline) {
      const p=S.at(globalThis.QiFieldKit,Date.now());
      return {...p,...S.snapshot(S.advance(S.create(globalThis.QiFieldKit.seed,p.night),p.k))};
    }
    const req=await fetch('api/state',{cache:'no-store',signal:AbortSignal.timeout(8500)});
    if(!req.ok)throw Error('Unavailable');
    return req.json();
  }
  async function sync(explicit=false) {
    if(busy||(!explicit&&fork))return;
    busy=true;
    try {
      $('retry').hidden=true;
      const start=now(), data=await sample(), end=now();
      if(fork&&!explicit)return;
      if(!Array.isArray(data.pulses)||data.pulses.length!==S.N||!Number.isSafeInteger(data.tick))throw Error('Data');
      const fresh=S.restore(data);
      anchor=end-data.frac-Math.min(.35,(end-start)*.5);
      origin=data.tick;
      const changed=w&&w.night!==data.night;
      const was=fork||lost;
      if(changed||was||w&&Math.abs(w.k-fresh.k)>S.FPS*2)clean();
      w=fresh;frame=S.frame(w);fork=false;lost=false;branch();
      if(changed&&active==='watch')show(null);
      if(was&&explicit)tip(offline?'回到这一夜。':'已回到全岛共享的水湾。');
      nextPoll=end+63;
      if(first){
        first=false;$('boot').hidden=true;
        resize();
        if (q.has('lab'))study.open(w);
        else if (q.has('guide'))show('guide');
        else if (q.has('archive'))show('about');
        else if (q.has('quiet'))quiet(true);
        else tip('点一只萤火虫近看，轻点水面回应它',6100);
        requestAnimationFrame(draw);
      }
    } catch {
      if(first){
        $('loading').textContent='水湾暂时连不上';$('retry').hidden=false;
      } else {
        lost=true;branch();nextPoll=now()+18;
        if(explicit)tip('水湾暂时连不上，先在这里继续看。');
      }
    } finally {busy=false}
  }
  // The shared clock is only observed. Nothing on this page writes to it.
  function tick(t) {
    const target=origin+Math.max(0,(t-anchor)*S.FPS), k=Math.floor(target);
    const night=1+Math.floor(k/S.END), step=k%S.END;
    if(w.night!==night){
      clean();
      if (active==='watch')show(null);
      w=S.create(w.seed,night);
      if(fork){fork=false;branch();sync()}
      if(!document.hidden)tip('第 '+night+' 夜，另一群萤火虫飞进了芦苇湾。');
      if(active==='about')show('about');
    }
    if(k!==updated) {
      S.advance(w,step);
      if(updated>0&&(k-updated>3*S.FPS||k<updated-2))clean();
      if(k>updated) {
        updated=k;
        const current=S.frame(w), r=S.measure(w);
        frame=current;
        echo.push(current);
        if(echo.length>S.FPS*8+2)echo.shift();
        if(!track.length||current.t-track.at(-1).t>.135) {
          track.push({t:current.t,r});
          if(track.length>183)track.shift();
        }
        if(t-lastGlow>.172) {
          lastGlow=t;
          $('night').textContent=(offline?'离线 · ':'')+'第 '+w.night+' 夜';
          $('sync').textContent=pct(r.sync);
          $('glow').textContent=r.lit+' 只发光';
          $('fog').textContent=(r.link>.74?'雾散':r.link<.27?'起雾':'薄雾')+' · 透光 '+pct(r.link);
          ring($('meter'),r);
        }
      }
    }
    frame=S.frame(w,(target-k)/S.FPS);
  }
  function ring(im,r) {
    const c=im.getContext('2d'),a=im.width/2;
    c.clearRect(0,0,im.width,im.height);
    c.save();c.translate(a,a);c.scale(a,a);
    c.lineWidth=.111;c.lineCap='round';
    for(const [b,k,col] of [[.81,1,'#caeef531'],[.81,r.sync,'#ffe69c'],[.497,r.west,'#c5ee9d'],[.276,r.east,'#9edcec']]) {
      c.strokeStyle=col;c.beginPath();c.arc(0,0,b,-Math.PI/2,k*S.TAU-Math.PI/2);c.stroke();
    }
    c.restore();
  }
  function dial() {
    const c=$('dial').getContext('2d');
    c.clearRect(0,0,416,416);c.save();c.translate(208,208);
    for(const d of [143,186]) {
      c.lineWidth=2;c.strokeStyle='#b8d6de47';c.beginPath();c.arc(0,0,d,0,S.TAU);c.stroke();
    }
    R.line(c,0,-207,0,-117,3,'#ffe7a4');
    for(const a of frame.flies){
      const d=a.id<S.HALF?186:143,k=a.phase*S.TAU;
      c.globalAlpha=.65+.35*a.level;
      const r=5.6+4.2*a.level;
      R.oval(c,d*Math.sin(k),-d*Math.cos(k),r,r,a.id<S.HALF?'#c7eda4':'#8cdeef');
    }
    c.restore();
  }
  function plot(el,samples,dur,fn,col) {
    const c=el.getContext('2d'),W=el.width,H=el.height;
    c.clearRect(0,0,W,H);
    c.save();c.lineWidth=3.5;c.lineCap='round';c.strokeStyle=col;
    for(let i=1;i<=7;i++)R.line(c,W*i/8,0,W*i/8,H,1,'#def7ff29');
    c.strokeStyle=col;c.lineWidth=3.25;
    c.beginPath();
    let last;
    for(const v of samples) {
      const x=W-W*(frame.t-v.t)/dur, y=H-9-(H-18)*fn(v);
      if(last==null||v.t-last>.48)c.moveTo(x,y);else c.lineTo(x,y);
      last=v.t;
    }
    c.stroke();c.restore();
  }
  function focus(t) {
    if(!active||active==='guide')return;
    if (selected!=null&&frame.flies[selected]) {
      QiLamp.paint($('macro').getContext('2d'),frame.flies[selected],frame.t,$('slow').checked);
    }
    if (t-chartAt<.099)return;
    chartAt=t;
    const r=S.measure(w);
    if(active==='watch'){
      const a=w.flies[selected];
      $('period').textContent=a.previous===null?'—':(a.last-a.previous).toFixed(2)+' 秒';
      $('beats').textContent=a.beats+' 次';
      $('seen').textContent=(w.near[selected]+(r.link>0?w.seen[selected]:0))+' 只';
      plot($('trace'),echo,8,x=>x.flies[selected].level,'#ffe49a');
    } else if(active==='about'){
      $('west').textContent=pct(r.west);$('east').textContent=pct(r.east);
      $('water').textContent=pct(r.link);
      $('dTotal').textContent=r.lit+' / '+S.N;
      $('air').textContent=r.link<.2?'河中央雾很浓，先比较一下各自岸边的节奏。':
        r.link>.7?'两岸能清楚地看见彼此。合拍度是亮暗节奏的一致程度。':'雾正在河面飘动，透过的光越少，隔岸的影响越弱。';
      dial();plot($('trend'),track,30,x=>x.r.sync,'#a8f3da');
    }
  }
  function neighbours() {
    if(!is('network')||selected===null)return;
    const a=[];
    for(let i=0;i<w.edges.length;i+=3) {
      const j=w.edges[i],k=w.edges[i+1],v=w.edges[i+2];
      if(v<0&&frame.link===0)continue;
      if(j===selected)a.push(k);
      if(k===selected)a.push(j);
    }
    return a;
  }
  function draw(ms) {
    requestAnimationFrame(draw);
    if(!w||document.hidden||$('study').open||$('picture').open)return;
    const t=ms*.001;
    if(t-then<($('slow').checked?.081:.026))return;
    then=t;
    if(t>nextPoll&&!fork)sync();
    tick(t);
    while(signals.length&&t-signals[0].born>3)signals.shift();
    projection=scene.paint(view,frame,{ripples:signals,time:t,selected,mark:neighbours(),secret:t-secret,
      reduced:$('slow').checked,trails:is('path')||selected!==null?echo:null,all:is('path')});
    focus(t);
  }
  function cue(x,y) {
    if (!frame||now()-lastCue<.115)return;
    lastCue=now();
    if(!fork) {
      fork=true;branch();
      tip(offline?'这里的微光会影响附近的节奏。':'已在自己的水湾回应，其他人看到的夜晚不变。');
    }
    S.send(w,x,y);
    signals.push({x,y,born:now()});
    const p=projection;
    if(p&&Math.hypot(x*p.W-p.towerX,y*p.H-(p.lake+1-95*p.s))<30*p.s+13) {
      lastTouch=lastTouch.filter(t=>now()-t<4);
      if (!lastTouch.length||now()-lastTouch.at(-1)>.27)lastTouch.push(now());
      if(lastTouch.length>=3&&now()-secret>22){
        lastTouch=[];secret=now();tip('远处的守灯人看见了你。',4800);
      }
    }
  }
  function switchLamp(on) {
    toggle('lantern',on);$('bay').classList.toggle('light',on);
    if(on){show(null);tip('按住并划过水面，留下一道光。')}
  }
  function spot(e) {
    const rect=lake.getBoundingClientRect();
    const x=S.clamp((e.clientX-rect.left)/rect.width), y=S.clamp((e.clientY-rect.top)/rect.height);
    const range=e.pointerType==='touch'?30:20;
    const id=QiMarsh.pick(frame,x,y,rect.width,rect.height,range);
    return {x,y,id};
  }
  let stroke=null;
  lake.addEventListener('pointerdown',e=>{
    if(!w||e.button!==0||!e.isPrimary)return;
    if($('bay').classList.contains('quiet')){quiet(false);return}
    const p=spot(e);
    stroke={...p,pointer:e.pointerId,moved:false};
    lake.setPointerCapture(e.pointerId);
    if(is('lantern'))cue(p.x,p.y);
  });
  lake.addEventListener('pointermove',e=>{
    const p=spot(e);
    if(!stroke){lake.classList.toggle('over',p.id!=null&&!is('lantern'));return}
    if(stroke.pointer!==e.pointerId)return;
    const d=Math.hypot((stroke.x-p.x)*lake.clientWidth,(stroke.y-p.y)*lake.clientHeight);
    if(d>10)stroke.moved=true;
    if (is('lantern')&&stroke.moved)cue(p.x,p.y);
  });
  lake.addEventListener('pointerup',e=>{
    if(!stroke||stroke.pointer!==e.pointerId)return;
    const {x,y,id,moved}=stroke;stroke=null;
    if(is('lantern')||moved)return;
    if(id!==null){follow(id);return}
    if(active){show(null);return}
    if(y>.47){cue(x,y);return}
    if(projection&&Math.hypot(x*projection.W-projection.towerX,y*projection.H-projection.lake+95*projection.s)<36*projection.s+13){
      cue(x,y);
    }
  });
  lake.addEventListener('lostpointercapture',()=>{stroke=null});
  function inspect() {
    if (!frame)return;
    if(selected!==null){show(null);return}
    const best=frame.flies.slice().sort((a,b)=>b.level+b.z*.54-a.level-a.z*.54)[0];
    follow(best.id);
  }
  $('inspect').onclick=inspect;
  $('next').onclick=()=>follow(selected+1);
  $('prev').onclick=()=>follow(selected-1);
  $('response').onclick=()=>{
    const a=frame?.flies[selected];if(a)cue(a.x,a.y);
  };
  $('network').onclick=()=>toggle('network',!is('network'));
  $('close').onclick=()=>{show(null);lake.focus({preventScroll:true})};
  $('place').onclick=$('status').onclick=$('weather').onclick=()=>show(active==='about'?null:'about');
  $('lantern').onclick=()=>switchLamp(!is('lantern'));
  $('path').onclick=()=>{
    const on=!is('path');
    toggle('path',on);
    if(on)tip('拖在光点后面的，是它刚刚飞过的四秒。');
  };
  $('back').onclick=()=>{switchLamp(false);sync(true)};
  $('help').onclick=()=>show(active==='guide'?null:'guide');
  $('lab').onclick=$('try').onclick=()=>{if(w)study.open(w)};
  $('retry').onclick=()=>sync(true);
  function restore() {
    $('bay').classList.remove('dormant');
    clearTimeout(hideTimer);hideTimer=setTimeout(()=>$('bay').classList.add('dormant'),4200);
  }
  function quiet(on) {
    $('bay').classList.toggle('quiet',on);$('show').hidden=!on;
    if(on){show(null);$('tip').hidden=true;restore()}
  }
  $('hide').onclick=()=>quiet(true);
  $('show').onclick=()=>quiet(false);
  addEventListener('pointermove',()=>{if(!$('show').hidden)restore()});
  $('full').onclick=async()=>{
    try {
      if(document.fullscreenElement)await document.exitFullscreen();
      else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
      else quiet(true);
    } catch{quiet(true)}
  };
  document.addEventListener('fullscreenchange',()=>{
    const full=!!document.fullscreenElement;
    icon($('full'),full?'collapse':'full',full?'退出全屏':'全屏');
  });
  addEventListener('keydown',e=>{
    if(!w||e.ctrlKey||e.metaKey||e.altKey||$('study').open||$('picture').open)return;
    if(e.key==='Escape') {
      if(!$('show').hidden)quiet(false);else if(active)show(null);else if(is('lantern'))switchLamp(false);
      return;
    }
    if(e.target.matches('input,details,summary'))return;
    if(e.key.toLowerCase()==='f')$('full').click();
    if(e.key.toLowerCase()==='h')quiet($('show').hidden);
    if(e.key.startsWith('Arrow')){
      if($('show').hidden===false)quiet(false);
      if(e.key==='ArrowUp'||e.key==='ArrowDown'){if(selected!==null)follow(selected+S.HALF);return}
      e.preventDefault();follow(selected===null?0:selected+(e.key==='ArrowLeft'?-1:1));
    }
    if(e.key===' '&&!e.target.closest('button,a')){
      e.preventDefault();
      if(selected===null)cue(.5,.61);else $('response').click();
    }
  });
  // The track is loaded only on request. Hide and restore suspend it along with the view.
  let context,loop,desired=false,loading=false;
  async function audio() {
    if(loading)return;
    desired=!desired;
    const btn=$('audio');
    try {
      if (desired) {
        context??=new (window.AudioContext||window.webkitAudioContext)();
        await context.resume();
        if(!loop) {
          loading=true;btn.disabled=true;
          const bytes=offline?Uint8Array.from(atob(globalThis.QiFieldKit.river),x=>x.charCodeAt(0)).buffer
            :await fetch('river.mp3',{signal:AbortSignal.timeout(14000)}).then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()});
          const sample=await context.decodeAudioData(bytes);
          const gain=context.createGain();
          gain.gain.value=.52;gain.connect(context.destination);
          loop=context.createBufferSource();loop.buffer=sample;
          loop.loop=true;loop.connect(gain);loop.start();
          if(document.hidden)await context.suspend();
        }
      } else await context?.suspend();
    } catch {desired=false;tip('水岸声暂时无法播放。')}
    finally {
      loading=false;btn.disabled=false;toggle('audio',desired);
      icon(btn,desired?'audio':'muted',desired?'关闭水岸声':'打开水岸声');
    }
  }
  $('audio').onclick=audio;
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){visibility=now();if(context)context.suspend().catch(()=>{})}
    else {
      if(now()-visibility>1.2)clean();
      if(!fork)sync();
      then=0;
      if(desired)context?.resume().catch(()=>{});
    }
  });
  addEventListener('pageshow',e=>{if(e.persisted&&!fork)sync()});
  // A postcard is taken at the instant of the shutter. Exposures use the
  // sampled trail already on this device, including an interrupted first visit.
  let shutter,printScene;
  const date=ms=>new Date(ms+8*3600e3).toISOString().slice(0,19).replace('T','  ');
  function save(canvas,label) {
    canvas.toBlob(blob=>{
      if(!blob){tip('没能保存这张图片。');return}
      const url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download=name+'-'+label+'-'+date(Date.now()).replace(/[ :]+/g,'-')+'.png';
      document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
    },'image/png');
  }
  function expose() {
    const {still,trail,note,stamp,age}=shutter;
    const long=is('exposure')&&age>=.2;
    const out=$('print'),c=out.getContext('2d'),W=out.width,H=out.height;
    printScene.paint(c,still,{trails:long?trail:null,all:true,plain:true,secret:shutter.secret});
    const size=Math.min(W,H)/900;
    c.save();c.scale(size,size);
    const w=W/size,h=H/size;
    c.fillStyle=R.grad(c,h-136,136,'#01162900','#011626cd');c.fillRect(0,h-136,w,136);
    c.font='600 30px "Songti SC",serif';c.fillStyle='#fff5cc';c.fillText(name+'　芦苇湾',43,h-44);
    c.font='500 17px sans-serif';c.textAlign='right';c.fillStyle='#e6f3eb';
    c.fillText('第 '+still.night+' 夜　·　'+note+(long?'　·　萤迹 '+age.toFixed(1)+' 秒':''),w-43,h-62);
    c.fillStyle='#b8d3dd';c.fillText(stamp,w-43,h-34);c.restore();
    $('shutter').textContent=long?'收进了快门前 '+age.toFixed(1)+' 秒的微光。':'按下快门的瞬间，'+note+'。';
  }
  $('exposure').onclick=()=>{toggle('exposure',!is('exposure'));expose()};
  $('photo').onclick=()=>{
    if(!frame)return;
    const trail=echo.filter(f=>frame.t-f.t<=4.25&&f.t<=frame.t);
    const age=trail.length?frame.t-trail[0].t:0;
    const count=frame.flies.filter(a=>a.level>.36).length;
    const note=count+' 只发光　·　合拍度 '+pct(S.measure(w).sync);
    shutter={still:frame,trail,note,age,stamp:(offline?'离线':fork?'个人水湾':'栖岛')+'　/　'+date(Date.now()),secret:now()-secret};
    const out=$('print'), ratio=Math.min(2.19,Math.max(.5,lake.width/lake.height));
    out.width=ratio>=1?2400:Math.round(2280*ratio);out.height=ratio>=1?Math.round(2400/ratio):2280;
    printScene=QiMarsh.create();
    toggle('exposure',false);$('exposure').disabled=age<.2;
    expose();$('picture').showModal();
  };
  $('save').onclick=()=>save($('print'),is('exposure')?'萤迹':'芦苇湾');
  $('drop').onclick=()=>$('picture').close();
  $('picture').addEventListener('close',()=>{
    printScene?.drop();shutter=null;$('print').width=1;
  });
  for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  });
  if (offline) {
    $('copyNote').textContent='离线版从同一片水湾出发，进度只在这次打开期间延续。选择「回到水湾」会撤去你的回应。';
    $('film').hidden=true;
  }
  sync();
})();
