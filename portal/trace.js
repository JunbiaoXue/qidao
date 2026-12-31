/* A two-plate field notebook. Only the visitor's choice of subject and
 * playhead live in the fragment. The shared night is never altered. */
window.QiTrace=(()=>{
  'use strict';
  const F=QiFilm,el=(tag,cls='',text)=>{
    const n=document.createElement(tag);if(cls)n.className='fg-'+cls;
    if(text!=null)n.textContent=text;
    return n
  };
  const div=(cls,text)=>el('div',cls,text);
  const label=(n,name)=>{n.title=name;n.setAttribute('aria-label',name)};
  const pressed=(n,value)=>n.setAttribute('aria-pressed',String(value));
  const btn=(cls,text,fn,glyph,size=18,hide=false)=>{
    const n=el('button',cls);n.type='button';label(n,text);
    if(glyph)n.append(F.glyph(glyph,size));
    if(!hide)n.append(el('span','',text));
    n.onclick=fn;return n
  };
  const link=(cls,text,to,icon)=>{
    const n=el('a',cls);n.href=to;
    if(icon)n.append(F.glyph(icon,17));
    n.append(el('span','',text));return n
  };
  const go=(cls,action,words,fn)=>btn(cls,words,fn,action,19,true);
  const pad=n=>String(n).padStart(2,'0');
  const newDay=year=>Date.UTC(year,0,1)-28800000;
  const newYear=(v,album)=>{
    const f=album.find(a=>a.id==='firefly');
    return f&&f.start<newDay(v)&&f.end>=newDay(v)
  };
  const recentKey=stamp=>String(stamp);
  let library;
  function fetchLibrary(){
    const read=src=>new Promise((resolve,reject)=>{
      const s=document.createElement('script');
      s.src=src;s.async=false;s.onload=resolve;
      s.onerror=()=>{s.remove();reject(Error('Could not load '+src))};
      document.head.append(s)
    });
    if(!library)library=Promise.all([QiPlates.load('firefly'),read('/afterglow.js')])
      .then(()=>read('/trace-art.js')).catch(e=>{library=null;throw e});
    return library
  }
  async function origin(signal){
    try{
      const r=await fetch('/apps/firefly/api/state',{cache:'no-store',signal:AbortSignal.any([signal,AbortSignal.timeout(9000)])});
      if(!r.ok)return null;
      return (await r.json()).seed
    }catch{return null}
  }
  function verify(rows,seed,signal){
    if(rows.length<2)return Promise.resolve({error:'missing'});
    if(!Number.isSafeInteger(seed))return Promise.resolve({error:'offline'});
    if(signal.aborted)return Promise.resolve(null);
    return new Promise(resolve=>{
      let job,timer,done=false;
      const finish=p=>{
        if(done)return;
        done=true;clearTimeout(timer);job?.terminate();signal.removeEventListener('abort',leave);resolve(p)
      };
      const leave=()=>finish(null);
      const fallback=()=>{
        if(done||signal.aborted)return leave();
        try{finish(QiAfterglow.build(QiSwarm,seed,rows))}
        catch{finish({error:'model'})}
      };
      signal.addEventListener('abort',leave,{once:true});
      try{
        job=new Worker('/afterglow-worker.js',{name:'栖岛 · 萤火复演'});
        job.onmessage=e=>finish(e.data);
        job.onerror=e=>{e.preventDefault();fallback()};
        job.onmessageerror=fallback;
        timer=setTimeout(()=>finish({error:'offline'}),15000);
        job.postMessage({rows,seed})
      }catch{fallback()}
    })
  }
  function open(parent,env,key,who,where){
    const stage=el('article','root'),wrap=div('wrap');
    const old=document.title,book=env.bound;
    const ctl=new AbortController(),{signal}=ctl;
    const listener=(n,k,fn,options={})=>n.addEventListener(k,fn,{...options,signal});
    const entry=env.album.find(a=>a.id==='firefly');
    const available=!!env.names.firefly&&!!entry;
    const now=Number(F.iso(env.stamp).slice(0,4));
    const annual=[now,now-1].find(y=>newYear(y,env.album));
    const year=/^[1-9]\d{3}$/.test(key)&&+key>=1971&&+key<=now?+key:(!key?annual:null);
    const pick=/^[1-9]\d{11,12}$/.test(key)&&+key<=env.stamp?+key:null;
    const heading=year?'零点的萤火':'一只萤火虫的光迹';
    const top=el('header','header');
    if(book)stage.classList.add('fg-bound');
    const home=link('back','栖岛','#','back');label(home,'回到栖岛');
    const title=el('h1','title',heading);title.id='fg-title';title.tabIndex=-1;
    const kicker=el('span','kicker');
    const reset=btn('back','回到开头',()=>{select(first);goto(0)},'back',16);
    reset.disabled=true;
    const info=btn('info','怎么看',()=>guide.showModal());
    const save=btn('save','保存观测卡',()=>download(),'save',17);
    const actions=div('actions');save.hidden=info.hidden=true;
    if(book)actions.append(el('span','local','离线收藏'));
    else if(available&&year)actions.append(link('return','跨年信','#letter/'+year,'mail'));
    else if(available&&annual)actions.append(link('return','看零点','#flash/'+annual,'clock'));
    actions.append(info,save);top.append(book?reset:home,title,kicker,actions);
    const main=div('content'),intro=div('loading','正在找两张留影…');
    intro.setAttribute('role','status');main.append(intro);
    const tips=el('p','notice');tips.setAttribute('role','status');tips.hidden=true;
    const guide=el('dialog','dialog'),chooser=el('dialog','dialog fg-collection');
    guide.setAttribute('aria-label','留影与复演');
    chooser.setAttribute('aria-label','选择萤火虫');
    wrap.append(top,main,tips);stage.append(wrap,guide,chooser);
    stage.setAttribute('aria-labelledby',title.id);
    parent.append(stage);document.body.classList.add('fg-reading');
    document.title=heading+' · 栖岛';title.focus({preventScroll:true});
    let model,rows,A,S,T,marsh,id,first,zero,subject,projector,chart,background;
    let u=0,playing=false,rate=10,mode='bay',last=null,raf=0,pending=0,drag=false,stable=false;
    let tip,observer,refresh=()=>{},finish=()=>{},lastScene;
    const target=matchMedia('(prefers-reduced-motion:reduce)');
    const note=msg=>{
      if(signal.aborted)return;
      tips.textContent=msg;tips.hidden=false;clearTimeout(tip);
      tip=setTimeout(()=>tips.hidden=true,2900)
    };
    const retry=()=>location.reload();
    const failed=(msg,reload=true)=>{
      const box=div('empty');box.append(el('h2','',msg));
      if(reload)box.append(btn('again','重新读取',retry));
      if(!book&&available)box.append(link('again','回放映室','#film/firefly','film'));
      if(!book)box.append(link('again','回到栖岛','#','back'));
      main.replaceChildren(box)
    };
    const fold=btn('fold','离线收藏',()=>archive(),'save',15);
    const footer=()=>{
      const n=div('foot');
      const line=el('p','', '两张模拟留影之间为模型复演。全页用上海时间。');
      n.append(line);
      const nav=el('nav','links');
      if(book){n.append(el('span','local','栖岛　/　'+A.date(rows[0].stamp).replaceAll('-','.')));return n}
      nav.append(fold);
      if(available)nav.append(link('','到芦苇湾','/apps/firefly/'),link('','放映室','#film/firefly'));
      if(year)nav.append(link('','跨年邮票','#post/'+year));
      if(!year&&pick)nav.append(link('','最近一夜','#flash/recent'));
      n.append(nav);return n
    };
    function stills(why){
      const box=div('stills');
      const copy=why==='change'?'两张留影没有记录同一群萤火虫，分别看看两夜的芦苇湾。':
        why==='missing'?'这里只留下了一张模拟留影。':
        why==='offline'?'暂时无法读取复演需要的夜间记录，先看原来的两张留影。':
        '复演未通过两端校验，只展示存下来的留影。';
      box.append(el('p','explain',copy));
      const pics=div('pairs');
      const g=QiMarsh.create();
      try{
        for(const r of rows){
          const f=el('figure','record'),x=T.surface(1328,849);
          g.paint(x.getContext('2d'),r.scene,{plain:true});
          const date=A.date(r.stamp)+'  '+A.clock(r.stamp);
          const alt=date+'  ·  第 '+r.m.night+' 夜  ·  '+r.m.lit+' 只发亮';
          x.setAttribute('role','img');x.setAttribute('aria-label',alt);f.append(x,el('figcaption','',alt));pics.append(f)
        }
      }finally{g.dispose()}
      const nav=div('options');
      nav.append(link('again','回放映室','#film/firefly','film'));
      if(year||pick)nav.append(link('again','看看最近的萤火','#flash/recent'));
      else nav.append(link('again','去芦苇湾','/apps/firefly/'));
      if(why==='offline')nav.append(btn('again','重试',retry));
      box.append(pics,nav);main.replaceChildren(box)
    }
    async function load(){
      if(!available){failed('这里还没有可以打开的留影。',false);return}
      const t=year?newDay(year):pick||entry.end;
      const from=year||pick?t-600000-(pick?600000:0):t-3660000;
      const to=Math.min(env.stamp,t+(year?599999:pick?1200000:0));
      const [roll,seed]=book?[{frames:book.rows}]:await Promise.all([F.request('firefly',Math.max(0,from),to,12,signal),
        origin(signal),fetchLibrary()]);
      if(signal.aborted)return;
      A=QiAfterglow;T=QiTraceArt;S=QiSwarm;
      rows=book?book.rows:A.select(roll.frames,year,pick);
      if(!rows.length){failed('这个时段没有找到留影。',false);return}
      intro.textContent='正在核对两岸的 96 只萤火虫…';
      model=book?book.model:await verify(rows,seed,signal);
      if(signal.aborted)return;
      if(!model||model.error){stills(model?.error);return}
      first=A.preferred(...rows);
      id=/^\d{1,2}$/.test(who)&&+who<A.count?+who:first;
      zero=year?A.elapsed(rows,model,A.midnight(year)):-1;
      const pos=A.resolve(model,id,where,zero,S.FPS,pick===rows[1].stamp?model.seconds:0);
      u=pos.s;
      if(pos.chart)mode='path';
      reset.disabled=false;
      marsh=QiMarsh.create();
      kicker.textContent=env.names.firefly+'　·　第 '+rows[0].m.night+' 夜';
      drawPage();
    }
    async function archive(){
      if(!stable||book||fold.disabled||signal.aborted)return;
      freeze(true);fold.disabled=true;
      const props={year,rows,model,id,moment:A.anchor(model,id,u,zero,S.FPS,mode==='path')};
      const filename='栖岛-'+heading+'-'+A.date(rows[0].stamp);
      try{
        if(!window.QiTraceBook)await new Promise((ok,reject)=>{
          const s=document.createElement('script');s.src='/trace-book.js';
          s.onload=ok;s.onerror=()=>{s.remove();reject(Error('Missing book'))};document.head.append(s)
        });
        if(signal.aborted)return;
        await QiTraceBook.save(props,filename,AbortSignal.any([signal,AbortSignal.timeout(18000)]));
        note('已生成离线网页，下载后可在浏览器中打开。')
      }catch{note('离线收藏未完成，请重试。')}
      finally{fold.disabled=false}
    }
    async function download(){
      if(!stable||save.disabled||signal.aborted)return;
      freeze(true);save.disabled=true;
      try{
        await new Promise(resolve=>setTimeout(resolve,0));
        if(signal.aborted)return;
        const chosen=id;
        const picture=T.card(rows,model,chosen,year,env.names.firefly);
        await F.download(picture,heading+'-'+A.date(rows[0].stamp)+'-'+A.name(chosen).replaceAll(' ',''));
        picture.width=picture.height=1;
        note('已生成观测卡　1720 × 2416')
      }catch{note('这次没能生成观测卡，请重试。')}
      finally{save.disabled=false}
    }
    function remember(){
      if(signal.aborted||(!book&&!/^#flash(?:\/|$)/.test(location.hash))||playing)return;
      const here=year||recentKey(rows[0].stamp);
      const moment=A.anchor(model,id,u,zero,S.FPS,mode==='path');
      const hash='#flash/'+here+'/'+id+'/'+moment;
      if(hash!==location.hash){
        try{history.replaceState(history.state,'',hash)}catch{/* May be embedded. */}
      }
    }
    function freeze(v){
      if(!stable||signal.aborted)return;
      playing=!v;last=null;
      if(playing&&u>=model.seconds)u=0;
      if(!playing)remember();
      refresh()
    }
    function run(ms){
      raf=0;
      if(!stable||signal.aborted||!playing||drag||document.hidden||guide.open||chooser.open)return;
      if(last==null)last=ms;
      const dt=(ms-last)*.001;
      if(dt<1/36){raf=requestAnimationFrame(run);return}
      last=ms;
      u=Math.min(model.seconds,u+Math.min(.2,dt)*rate);
      if(u>=model.seconds)freeze(true);
      else refresh()
    }
    const awake=()=>{
      if(playing&&!raf&&!document.hidden&&!guide.open&&!chooser.open)raf=requestAnimationFrame(run)
    };
    function goto(s,play=false){
      if(s==null)return;
      u=Math.min(model.seconds,Math.max(0,s));freeze(!play)
    }
    function select(next){
      if(next<0||next>=A.count)return;
      id=next;subject=null;
      freeze(true)
    }

    function dialogHead(d,text){
      const n=div('caption');
      n.append(el('h2','',text),go('round','close','关闭',()=>d.close()));
      d.append(n);
      listener(d,'click',e=>{
        if(e.target!==d)return;
        const b=d.getBoundingClientRect();
        if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()
      })
    }
    function buildDialogs(){
      dialogHead(guide,'两次快门之间');
      const a=rows[0].stamp,b=rows[1].stamp;
      const notes=[
        ['哪两张是留影',A.date(a)+' '+A.clock(a)+' 和 '+A.date(b)+' '+A.clock(b)+'，栖岛各存下一张芦苇湾的模拟留影。下方的时间都是上海时间。'],
        ['怎样复演',S.FPS+' 步为一秒，从这一夜的起点重新计算。只有两端 96 只萤火虫的位置、亮度、相位等都与留影相符时，才播放中间的过程。复演时刻按两次快门间隔估算。'],
        ['两种计数','湾景数的是此刻亮度高于 '+Math.round(A.lit*100)+'% 的萤火虫。下方每一竖线标出一小段里最多有几只同时亮着。每只萤火虫的闪光次数则数它越过亮度峰值的次数。'],
        ['沿着光迹走','光迹放大了这只萤火虫飞过的区域。点一个亮点就会停在那一闪。'+(year?'金色标出零点前的闪光，薄荷绿是零点之后。':'每一个金色的点，都是一次闪光。')],
        ['播放和停留','快速播放时拉长曝光，柔化频闪。暂停或选 1× 看这一刻的亮度。空格控制播放，左右键逐闪查看。切换页面时会暂停，和芦苇湾的时钟各自独立。']
      ];
      for(const [title,t] of notes)guide.append(el('h3','',title),el('p','',t));
      if(!book)guide.append(el('h3','','离线收藏'),el('p','','保存为一份交互网页，带上两张留影、96 只萤火虫的复演和你选的时刻。在电脑浏览器里打开即可。文件包含这段观察，请妥善保管。'));
      guide.append(btn('again','回到水边',()=>guide.close()));
      dialogHead(chooser,'跟着哪一只');
      const key=el('p','key');
      key.append(el('i','gold'),document.createTextNode(year?'岁末亮着':'前一张亮着'),el('i','mint'),document.createTextNode(year?'元日亮着':'后一张亮着'));
      const follow=j=>{select(j);chooser.close()};
      const reset=btn('reset','最初那一只　'+A.name(first),()=>follow(first),'back',16);
      const banks=div('banks');
      chooser.append(key,banks,reset);
      const choices=[];
      for(let k=0;k<2;k++){
        const bank=div('bank'),grid=div('grid');
        bank.append(el('h3','',k?'东 岸':'西 岸'),grid);banks.append(bank);
        for(let j=0;j<48;j++){
          const q=j+48*k,old=rows[0].scene.flies[q].level>A.lit,recent=rows[1].scene.flies[q].level>A.lit;
          const n=btn('number',pad(j+1),()=>follow(q));
          const hint=old?(recent?'两张都亮着':'前一张亮着'):(recent?'后一张亮着':'两张都没有发亮');
          label(n,A.name(q)+'，'+hint+'，闪光 '+model.peaks[q].length+' 次');
          if(old)n.append(el('i','gold'));
          if(recent)n.append(el('i','mint'));
          choices.push(n);grid.append(n)
        }
      }
      return ()=>{
        freeze(true);
        choices.forEach((b,j)=>pressed(b,j===id));
        chooser.showModal();
        choices[id].focus({preventScroll:true});
        choices[id].scrollIntoView({block:'nearest'})
      }
    }
    function drawPage(){
      const choose=buildDialogs();
      const ends=year?['岁末留影','元日留影']:['前一张留影','后一张留影'];
      const hero=div('hero'),field=el('canvas','field'),glass=div('glass');
      field.setAttribute('role','img');
      const badge=div('badge'),when=el('time','clock'),date=el('span','date');
      const kind=el('span','kind'),caption=div('moment');caption.append(date,kind);badge.append(when,caption);
      const views=div('views');
      const view=(x,txt)=>{
        const b=btn('view',txt,()=>{mode=x;remember();refresh()});
        views.append(b);return b
      };
      const bay=view('bay','湾景'),path=view('path','光迹');
      const count=div('count'),counter=el('strong'),hint=div('hint');
      count.append(counter,el('span','','  /  96 只发亮'));
      const legend=div('legend');
      legend.append(el('i','gold'),el('span','',year?'零点前':'闪光峰值'));
      if(year)legend.append(el('i','mint'),el('span','','零点后'));
      glass.append(badge,views,count,legend,hint);hero.append(field,glass);
      const side=div('side'),subjectBar=div('subject'),specimen=div('specimen'),lamp=el('canvas','lamp');
      lamp.setAttribute('aria-hidden','true');
      const focus=btn('subjectName','',choose),who=el('span','identity'),chev=F.glyph('right',17);
      focus.replaceChildren(who,chev);focus.setAttribute('aria-haspopup','dialog');
      const prevFly=go('round','left','上一只',()=>select((id+A.count-1)%A.count));
      const nextFly=go('round','right','下一只',()=>select((id+1)%A.count));
      const body=div('body'),total=el('strong','total'),line=el('p','sentence');
      const detail=el('p','detail'),reading=div('reading');
      const direction=(x)=>goto(A.event(model.peaks[id],u,x));
      const prev=btn('step','上一闪',()=>direction(-1),'prev',14),next=btn('step','下一闪',()=>direction(1),'next',14);
      const position=el('span','position');
      line.append(el('span','',T.duration(model.seconds)+'里，闪了 '),total,el('span','',' 次'));
      body.append(line,detail);reading.append(prev,position,next);
      subjectBar.append(prevFly,focus,nextFly);
      specimen.append(lamp);side.append(subjectBar,specimen,body,reading);
      const strip=div('strip'),play=go('play','play','播放',()=>freeze(playing)),rates=div('rates');
      rates.setAttribute('role','group');rates.setAttribute('aria-label','播放速度');
      const speeds=[1,10,30];
      const options=speeds.map(n=>btn('speed',n+'×',()=>{rate=n;last=null;refresh()}));
      rates.append(...options);
      const chartBox=div('recording'),bars=el('canvas','signal'),player=el('input','slider'),needle=el('i','needle');
      player.type='range';player.min=0;player.max=model.seconds;player.step='.001';player.value=u;
      player.setAttribute('aria-label','拖动浏览整湾亮度');
      bars.setAttribute('aria-hidden','true');
      const axis=div('axis');
      axis.append(el('span','',A.clock(rows[0].stamp)),el('span','measure','同时发亮的只数'),el('span','',A.clock(rows[1].stamp)));
      chartBox.append(bars,needle,axis,player);strip.append(play,chartBox,rates);
      const stops=div('stops'),entries=[];
      const stop=(s,label,type='',act=()=>goto(s))=>{
        const n=btn('stop'+(type?' fg-'+type:''),label,act);
        entries.push([n,s]);n.title=label+'　'+A.clock(A.at(rows,model,s));stops.append(n)
      };
      const crest=model.crest/S.FPS,maximum=model.lights[model.crest];
      const points=[[crest,maximum+' 只同时亮','crest']];
      if(year){
        if(zero>10)points.push([zero-10,'零点前 10 秒','slow',()=>{rate=1;goto(zero-10,!target.matches)}]);
        points.push([zero,'零点','midnight'])
      }
      stop(0,ends[0]);points.sort((a,b)=>a[0]-b[0]).forEach(x=>stop(...x));
      stop(model.seconds,ends[1]);
      const panel=div('panel');panel.append(hero,side,strip,stops);
      main.replaceChildren(panel,footer());
      save.hidden=info.hidden=false;
      info.setAttribute('aria-haspopup','dialog');
      info.onclick=()=>{freeze(true);guide.showModal()};
      const g=field.getContext('2d',{alpha:false}),insect=lamp.getContext('2d'),wave=bars.getContext('2d');
      let ratio=1,priorPlaying,prevMode,prevRate,prevId,prevDescription;
      function rebuild(){
        const {width:w,height:h}=field;
        if(!background){
          background=T.surface(w,h);
          marsh.paint(background.getContext('2d'),rows[0].scene,{plain:true})
        }
        projector=T.layout(model,id,w,h);
        if(!chart)chart=T.surface(w,h);
        T.chart(chart.getContext('2d'),projector,zero,ratio,background);
        subject=id
      }
      function sceneAt(t){
        const scene=A.frame(S,rows,model,t);
        const smooth=playing&&rate>1;
        const still=smooth||target.matches;
        const shown=smooth?A.exposure(S,model,scene,t,2.28):scene;
        const here=shown.flies[id];
        if(mode==='bay'){
          marsh.paint(g,shown,{plain:true,reduced:still});
          T.focus(g,shown,id);
          T.trail(g,model,id,u);T.marker(g,here,ratio);
        }else{
          if(subject!==id||!chart)rebuild();
          g.drawImage(chart,0,0);
          T.onChart(g,projector,scene,id,u,zero,ratio)
        }
        QiLamp.paint(insect,here,shown.t,still);
        lastScene=scene;
        return scene.flies.reduce((n,p)=>n+(p.level>A.lit),0)
      }
      const swap=(el,v)=>{if(el.textContent!==v)el.textContent=v};
      refresh=()=>{
        if(!stable||signal.aborted)return;
        if(playing!==priorPlaying||(!playing&&play.title!==(u>=model.seconds?'重播':'播放'))){
          priorPlaying=playing;
          play.replaceChildren(F.glyph(playing?'pause':'play',24));
          label(play,playing?'暂停':u>=model.seconds?'重播':'播放');
        }
        if(prevRate!==rate){
          prevRate=rate;
          options.forEach((b,i)=>pressed(b,speeds[i]===rate))
        }
        if(prevMode!==mode){
          prevDescription=null;
          prevMode=mode;
          const map=mode==='path';
          pressed(bay,!map);pressed(path,map);legend.hidden=!map;count.hidden=map;
          hero.classList.toggle('fg-showing',map);
          hint.textContent=map?'点亮点，回到那一闪':'点萤火，换一只跟随';
        }
        if(prevId!==id){
          prevId=id;
          who.textContent=A.name(id);label(focus,'选择萤火虫，当前为'+A.name(id));
          detail.textContent=T.summary(rows,id);
          total.textContent=model.peaks[id].length
        }
        const n=sceneAt(u),ms=A.at(rows,model,u),clock=A.clock(ms);
        const list=model.peaks[id],k=A.ordinal(list,u);
        const type=u===0?ends[0]:u>=model.seconds?ends[1]:playing&&rate>1?'复演 · 长曝光':'模型复演';
        swap(counter,String(n));swap(when,clock);swap(date,A.date(ms).replaceAll('-','.'));swap(kind,type);
        swap(position,k+' / '+list.length);
        const description=A.name(id)+'，'+type+' '+clock+'，'+n+' 只发亮，已闪 '+k+' 次';
        if(prevDescription!==description){
          prevDescription=description;
          field.setAttribute('aria-label',(mode==='bay'?'芦苇湾':'闪光位置')+'，'+description);
          player.setAttribute('aria-valuetext',description)
        }
        prev.disabled=A.event(list,u,-1)==null;next.disabled=A.event(list,u,1)==null;
        const v=100*u/model.seconds;
        T.histogram(wave,model,u,zero);
        needle.style.left=v+'%';
        if(!drag)player.value=String(u);
        entries.forEach(([b,s])=>pressed(b,Math.abs(s-u)<.002));
        if(playing)awake()
      };

      function fit(){
        pending=0;
        if(signal.aborted)return;
        const factor=Math.max(1,Math.min(2.5,window.devicePixelRatio||1));
        const resolve=(el,max)=>{
          const r=el.getBoundingClientRect();
          const scale=Math.min(max/Math.max(r.width,r.height,1),factor);
          const w=Math.max(2,Math.round(r.width*scale)),h=Math.max(2,Math.round(r.height*scale));
          if(el.width===w&&el.height===h)return false;
          el.width=w;el.height=h;return true
        };
        if(resolve(field,2220)){
          for(const c of [background,chart])if(c)c.width=c.height=1;
          subject=projector=background=chart=null
        }
        ratio=field.width/Math.max(1,field.getBoundingClientRect().width);
        resolve(lamp,800);resolve(bars,2400);
        refresh()
      }
      function refit(){
        if(!pending&&!signal.aborted)pending=requestAnimationFrame(fit)
      }
      if(window.ResizeObserver){
        observer=new ResizeObserver(refit);
        for(const el of [field,lamp,bars])observer.observe(el)
      }
      listener(window,'resize',refit);
      listener(field,'click',e=>{
        const r=field.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        if(mode==='path'){
          const point=T.nearest(projector,x*field.width,y*field.height,16*ratio);
          if(point)goto(point.s);
          else note('试试光迹上的金色'+(year?'或绿色':'')+'亮点。')
        }else{
          const q=QiMarsh.pick(lastScene,x,y,r.width,r.height,23);
          if(q!=null)select(q);
          else note('靠近萤火轻点，或点编号挑一只。')
        }
      });
      listener(player,'pointerdown',()=>{drag=true;playing=false;last=null;refresh()});
      listener(player,'input',()=>{playing=false;u=Number(player.value);refresh()});
      const release=()=>{
        if(!drag)return;
        drag=false;freeze(true)
      };
      for(const k of ['pointerup','pointercancel','blur'])listener(window,k,release);
      listener(player,'change',()=>{drag=false;freeze(true)});
      listener(document,'visibilitychange',()=>{if(document.hidden){drag=false;freeze(true)}});
      listener(window,'pagehide',()=>{drag=false;freeze(true)});
      listener(target,'change',()=>freeze(true));
      listener(document,'keydown',e=>{
        if(guide.open||chooser.open||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
        if(e.target.closest('input,textarea,select,[contenteditable]'))return;
        if(e.key==='ArrowRight')direction(1);
        else if(e.key==='ArrowLeft')direction(-1);
        else if(e.code==='Space'&&!e.target.closest('a,button'))freeze(playing);
        else if(e.key==='Escape'&&playing)freeze(true);
        else return;
        e.preventDefault()
      });
      finish=()=>{
        for(const c of [lamp,bars,field,background,chart])if(c)c.width=c.height=1
      };
      stable=true;
      fit()
    }
    load().catch(()=>{if(!signal.aborted)failed('读取萤火时断开了，再试一次。')});
    return ()=>{
      stable=playing=false;ctl.abort();
      cancelAnimationFrame(raf);cancelAnimationFrame(pending);
      observer?.disconnect();clearTimeout(tip);
      if(chooser.open)chooser.close();
      if(guide.open)guide.close();
      marsh?.dispose();finish();stage.remove();
      document.body.classList.remove('fg-reading');document.title=old;
      rows=model=chart=projector=background=lastScene=null
    }
  }
  // Keep a short, verified brightness track in the keeper's room. Discard
  // the positions, the swarm model, the replay seed and both source plates.
  async function excerpt(env,signal){
    if(signal.aborted||!env.names.firefly)return null;
    const y=Number(F.iso(env.stamp).slice(0,4));
    const year=[y,y-1].find(k=>newYear(k,env.album));
    if(!year)return null;
    const day=newDay(year);
    const [roll,seed]=await Promise.all([
      F.request('firefly',Math.max(0,day-600000),Math.min(day+599999,env.stamp),12,signal),
      origin(signal),fetchLibrary()
    ]);
    if(signal.aborted)return null;
    const A=QiAfterglow,S=QiSwarm,rows=A.select(roll.frames,year);
    const model=await verify(rows,seed,signal);
    if(signal.aborted||!model||model.error)return null;
    return A.strip(S,rows,model,year)
  }
  return {open,newYear,excerpt}
})();
