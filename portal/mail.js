/* A letter is a temporary reading of visible, dated observations. It never
 * marks articles as read, changes a clock or persists images in the browser. */
window.QiMail=(()=>{
  'use strict';
  const L=QiLetters,F=QiFilm;
  const node=(tag,cl='',text)=>{
    const n=document.createElement(tag);
    if(cl)n.className=cl;
    if(text!=null)n.textContent=text;
    return n;
  };
  const surface=(w,h)=>{
    const c=node('canvas');c.width=w;c.height=h;return c;
  };
  function btn(label,cls,key,handler,hiddenText=false) {
    const b=node('button',cls);
    b.type='button';b.title=label;b.setAttribute('aria-label',label);
    if(key)b.append(F.glyph(key));
    if(!hiddenText)b.append(node('span','',label));
    b.onclick=handler;return b;
  }
  const pad=x=>String(x).padStart(2,'0');
  const night=(p,stamp)=>!!p.year&&!p.eve||Number(L.hour(stamp).slice(0,2))>=19||Number(L.hour(stamp).slice(0,2))<6;
  let opened;
  const welcome=stamp=>opened!==L.iso(stamp);
  function open(box,env,pick) {
    const {stamp,names,album,route,appLink,notice}=env;
    const periods=L.periods(stamp,album), period=periods.find(p=>p.key===pick)||periods[0];
    const controller=new AbortController(),{signal}=controller;
    const wrap=node('section','mail');
    const bar=node('div','postbar');
    const back=route('回到栖岛','#','postback');
    back.prepend(F.glyph('back',16));bar.append(back,node('h1','','灯塔来信'));
    const tabs=node('nav','postperiods');tabs.setAttribute('aria-label','信件日期');
    for (const p of periods) {
      const a=route(p.label,'#letter/'+p.key);
      if(p===period)a.setAttribute('aria-current','page');
      tabs.append(a);
    }
    const save=btn('保存长图','postsave','save',download);
    save.disabled=true;bar.append(tabs,save);
    const status=node('p','poststatus','正在整理岛上的留影…');
    status.setAttribute('role','status');wrap.append(bar,status);box.append(wrap);
    const cache=new Map(),navs=[];
    let documentData,pages,n=0,current,timer,playing=false,destroyed=false,firstX=null;
    const book=node('div','postbook'),folio=node('article','folio'),foot=node('div','postfoot');
    const prev=btn('上一页','turn','left',()=>turn(n-1),true);
    const next=btn('下一页','turn','right',()=>turn(n+1),true);
    const sequence=node('span','postseq');
    const auto=btn('自动翻页','auto','play',()=>playing?stop():start());
    const index=node('nav','postindex');index.setAttribute('aria-label','章节');
    const announcer=node('span','postsr');announcer.setAttribute('aria-live','polite');
    function stop() {
      playing=false;clearTimeout(timer);
      auto.replaceChildren(F.glyph('play',15),node('span','','自动翻页'));
      auto.setAttribute('aria-label','自动翻页');auto.title='自动翻页';
    }
    function start() {
      if(n===pages.length-1)turn(0);
      playing=true;
      auto.replaceChildren(F.glyph('pause',15),node('span','','暂停翻页'));
      auto.setAttribute('aria-label','暂停翻页');auto.title='暂停翻页';
      advance();
    }
    function advance() {
      clearTimeout(timer);
      if(!playing)return;
      timer=setTimeout(()=>{
        if(!playing||destroyed)return;
        if(document.hidden){stop();return}
        if(n===pages.length-1){stop();return}
        turn(n+1,true);
      },8900);
    }
    function photo(page,s) {
      const id=page.id,key=id+'-'+s.stamp;
      if(!cache.has(key)){
        const picture=(async()=>{
          const {frames}=await F.request(id,s.stamp,s.stamp,2,signal);
          if(!frames.length||signal.aborted)throw Error('No photograph');
          const im=await QiPlates.still(id,frames[0],1250,850,page.angle);
          if(signal.aborted){im.close?.();throw Error('Cancelled')}
          const c=surface(1,1);QiPlates.copy(im,c);return c;
        })();
        cache.set(key,picture);
        picture.catch(()=>cache.delete(key));
        if(cache.size>9)cache.delete(cache.keys().next().value);
      }
      return cache.get(key);
    }
    function mark() {
      const ink=surface(306,238);ink.className='postmark';ink.setAttribute('aria-hidden','true');
      const c=ink.getContext('2d');c.scale(2,2);
      const rust='#9f3828';
      F.stamp(c,95,60,49,rust);
      c.lineWidth=1.6;c.strokeStyle=rust;
      for(let i=0;i<4;i++){
        const y=47+i*8;c.beginPath();c.moveTo(7,y+9);c.bezierCurveTo(29,y+12,29,y-3,58,y);c.stroke();
      }
      return ink;
    }
    function titlePage(leaf,letter) {
      const print=node('div','postprint');
      const im=QiPostage.block(surface(1440,1029),night(period,documentData.to));
      im.setAttribute('role','img');im.setAttribute('aria-label','栖岛灯塔与海湾，双色套印插画');
      const legend=node('div','caption');
      legend.append(node('b','','栖岛　·　灯塔'),node('span','',documentData.label));
      print.append(im,legend);
      const pair=period.year&&!period.eve&&documentData.from<QiEdition.midnight(period.year)&&documentData.to>=QiEdition.midnight(period.year);
      const stamps=route(pair?'翻开零点的两版邮票':'看这一刻的纪念邮票','#post/'+(pair?period.year:documentData.to),'pt-open');
      stamps.prepend(F.glyph('mail',16));stamps.append(F.glyph('arrow',16));
      leaf.append(print);
      if(pair&&names.firefly&&QiTrace.newYear(period.year,album)){
        const links=node('div','fg-enclosure');
        const fire=route('零点的萤火','#flash/'+period.year,'pt-open');
        fire.prepend(F.glyph('clock',16));fire.append(F.glyph('arrow',16));
        links.append(stamps,fire);leaf.append(links)
      }else leaf.append(stamps);
      const tag=node('div','postdate');
      const signed=node('div','postscript');
      tag.append(node('span','','寄给回岛的你'),node('time','',L.iso(documentData.to).replaceAll('-','.')));
      letter.append(tag,node('h2','',period.headline));
      const body=node('div','postlines');
      body.append(node('p','',documentData.lead));
      for(const line of documentData.body)body.append(node('p','',line));
      const first=btn('往下翻','postturn',null,()=>turn(1));
      first.append(F.glyph('arrow',17));
      const size=node('span','postsizes');
      size.append(node('span','',L.count(documentData.total)+' 张留影'),node('span','',documentData.pages.length+' 个世界'));
      signed.append(first,size,mark());
      letter.append(body,signed);
    }
    function entry(page,leaf,letter,pageNumber) {
      const surround=node('figure','postprint postphoto');
      const holder=node('div','postholder');
      const caption=node('figcaption','caption');
      const label=node('span'),clock=node('span');
      caption.append(label,clock);
      const switches=node('div','posttimes');
      const buttons=new Map();
      let token=0,chosen=page.focus;
      async function find(f) {
        const now=++token;chosen=f;keep.disabled=true;
        for(const [x,b] of buttons)b.setAttribute('aria-pressed',String(x===f.stamp));
        const at=f.m.checkpoint||f.stamp;
        label.textContent=F.short(at);
        reel.href='#film/'+page.id+'/'+L.iso(f.stamp);
        if(page.id==='tree')F.treeLink(live,f,page.open);
        if(page.id==='fungi')F.groveLink(live,f);
        stats.setAttribute('aria-label',F.label(at)+' 的数据');
        stats.replaceChildren(...L.readings(page.id,f.m).map(([heading,value])=>{
          const d=node('div');d.append(node('dt','',heading),node('dd','',value));return d;
        }));
        clock.textContent=F.describe(page.id,f.m).clock;
        holder.setAttribute('aria-busy','true');
        try {
          const picture=await photo(page,f);
          if(now!==token||destroyed||current!==page)return;
          const out=surface(picture.width,picture.height);
          out.getContext('2d').drawImage(picture,0,0);
          out.setAttribute('role','img');out.setAttribute('aria-label',names[page.id]+'，'+F.label(at)+' 的模拟留影');
          holder.replaceChildren(out);keep.disabled=false;
        } catch {
          if(now!==token||destroyed||current!==page)return;
          const retry=btn('重新显影','reopen',null,()=>find(f));
          holder.replaceChildren(retry);
        } finally{
          if(now===token)holder.removeAttribute('aria-busy');
        }
      }
      for (const {label,frame} of page.entries) {
        const b=btn(label,'',null,()=>{stop();find(frame)});
        buttons.set(frame.stamp,b);switches.append(b);
      }
      switches.hidden=page.entries.length<2;
      surround.append(holder,caption);leaf.append(surround,switches);
      const head=node('div','postdate');
      head.append(node('span','',pad(pageNumber)+'　/　'+names[page.id]),node('span','',L.count(page.n)+' 张留影'));
      const lines=node('div','postlines');
      for(const s of page.body)lines.append(node('p','',s));
      if(page.note)lines.append(node('small','',page.note));
      const stats=node('dl','postdata');
      stats.setAttribute('aria-live','polite');
      const choices=node('div','postscript');
      const subject=page.individual?{app:page.id,target:'ant:'+page.individual,brood:true}:{app:page.id,target:'main'};
      const live=appLink(subject,page.open,'postturn');live.append(F.glyph('arrow',16));
      const reel=route('看当天留影','#film/'+page.id+'/'+L.iso(page.focus.stamp),'postclip');
      reel.prepend(F.glyph('film',16));
      const keep=btn('夹进手记','postclip','bookmark',()=>{
        stop();QiLeaves.compose(env,page.id,chosen.stamp,page.angle)
      });
      choices.append(live,reel,keep);letter.append(head,node('h2','',page.title),lines,stats,choices);
      find(page.focus);
    }
    function turn(i,timed=false) {
      if(!pages||i<0||i>=pages.length||destroyed)return;
      if(!timed)stop();
      const direction=i>=n?'forward':'backward';
      n=i;current=pages[i];
      const leaf=node('div','leaf'),letter=node('div','pageletter');
      folio.replaceChildren(leaf,letter);
      folio.className='folio'+(i===0?' jacket':'');
      leaf.classList.add(direction);
      if(!i)titlePage(leaf,letter);
      else entry(current,leaf,letter,i);
      navs.forEach((b,j)=>{
        b.setAttribute('aria-pressed',String(i===j));
        if(i===j&&index.scrollWidth>index.clientWidth)
          index.scrollTo({left:b.offsetLeft-index.clientWidth/2+b.clientWidth/2,behavior:'instant'});
      });
      prev.disabled=n===0;next.disabled=n===pages.length-1;
      sequence.textContent=pad(n+1)+' / '+pad(pages.length);
      announcer.textContent=(i?names[current.id]+'，'+current.title:period.headline)+'，第 '+(i+1)+' 页';
      if(playing&&i===pages.length-1)stop();else advance();
      if(i||direction==='backward'){
        const compact=window.matchMedia('(max-width:800px)').matches;
        const target=compact?book:wrap,top=target.getBoundingClientRect().top;
        if(top<-25||compact&&top>85)target.scrollIntoView({block:'start',behavior:'instant'});
      }
    }
    function keys(e) {
      if(e.metaKey||e.altKey||e.ctrlKey||e.defaultPrevented||e.target.closest('input,textarea,dialog,details[open]'))return;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();turn(n+(e.key==='ArrowRight'?1:-1));
      }
    }
    async function download() {
      if(!pages||save.disabled)return;
      stop();save.disabled=true;
      let busy=save.querySelector('span');
      try{
        const out=await print(documentData,period,names,async(page,i)=>{
          busy.textContent='整理 '+i+' / '+(pages.length-1);
          return photo(page,page.focus);
        },signal);
        if(!destroyed)await F.download(out,'栖岛-'+period.headline+'-'+L.iso(documentData.to));
      }catch{
        if(!destroyed)notice('有留影未能读出，请稍后再试。');
      }finally{
        busy.textContent='保存长图';save.disabled=false;
      }
    }
    function install(data) {
      if(!data.pages.length){status.textContent='这段时间没有留影。可以换一个时段。';return}
      if(period.year)opened=L.iso(stamp);
      documentData=data;
      pages=[null,...data.pages];
      pages.forEach((item,i)=>{
        const link=btn(i===0?'序':names[item.id],'',i===0?'mail':null,()=>turn(i));
        navs.push(link);index.append(link);
      });
      const control=node('div','postnav');
      control.append(prev,sequence,next);
      foot.append(control,index,auto);
      status.remove();book.append(folio);wrap.append(book,foot,announcer);
      save.disabled=false;
      turn(0);
      document.addEventListener('keydown',keys);
      document.addEventListener('visibilitychange',stop);
      book.addEventListener('touchstart',e=>{
        firstX=e.touches.length===1&& !e.target.closest('a,button')?[e.touches[0].clientX,e.touches[0].clientY]:null;
      },{passive:true});
      book.addEventListener('touchend',e=>{
        if(!firstX)return;
        const dx=e.changedTouches[0].clientX-firstX[0],dy=e.changedTouches[0].clientY-firstX[1];
        firstX=null;
        if(Math.abs(dx)>48&&Math.abs(dx)>1.7*Math.abs(dy))turn(n+(dx>0?-1:1));
      },{passive:true});
    }
    async function request() {
      status.textContent='正在整理岛上的留影…';
      try{
        const r=await fetch('/api/island/letter?from='+period.from+'&to='+period.to,
          {cache:'no-store',signal:AbortSignal.any([signal,AbortSignal.timeout(12000)])});
        if(r.status===401)location.reload();
        if(!r.ok)throw Error('No letter');
        const data=await r.json();
        if(!destroyed)install(L.write(period,data));
      }catch{
        if(!destroyed){
          status.textContent='暂时读不到这封信。';
          status.append(btn('再试一次','',null,request));
        }
      }
    }
    request();
    return ()=>{
      destroyed=true;stop();controller.abort();cache.clear();
      document.removeEventListener('keydown',keys);
      document.removeEventListener('visibilitychange',stop);
    };
  }
  async function print(data,period,names,read,signal) {
    const W=1440,H=830+data.pages.length*498;
    const out=surface(W,H),c=out.getContext('2d');
    const green='#173e38',sepia='#925437',gray='#57716b',edge='#d7cfb6';
    const serif='"Songti SC","STSong","Noto Serif SC",serif',sans='"PingFang SC","Microsoft YaHei",sans-serif';
    function text(v,x,y,size,col,font=sans,weight=400,width) {
      c.fillStyle=col;c.font=weight+' '+size+'px '+font;
      if(width)c.fillText(v,x,y,width);else c.fillText(v,x,y);
    }
    function para(lines,x,y,width,fontsize=27,step=47) {
      c.font=fontsize+'px '+serif;
      for(const line of lines) {
        let current='';
        for(const ch of line) {
          if(current&&c.measureText(current+ch).width>width&&!/[，。！、%；]/.test(ch)){
            text(current,x,y,fontsize,green,serif);y+=step;current='';
          }
          current+=ch;
        }
        if(current){text(current,x,y,fontsize,green,serif);y+=step}
      }
      return y;
    }
    c.fillStyle='#fcf7e7';c.fillRect(0,0,W,H);
    c.strokeStyle=edge;c.lineWidth=2;c.strokeRect(30,30,W-60,H-60);
    for(let i=0;i<69;i++){
      c.fillStyle=i%2?'#24675f':'#ae5337';
      const x=39+i*20;
      for(const y of [40,H-51]){
        c.beginPath();c.moveTo(x,y);c.lineTo(x+11,y);c.lineTo(x+5,y+11);c.lineTo(x-6,y+11);c.fill();
      }
    }
    const graphic=QiPostage.block(surface(960,686),night(period,data.to));
    c.drawImage(graphic,82,136,578,413);
    text('栖 岛　 /　 灯 塔 来 信',85,108,24,green,sans,600);
    text(data.label+'　·　'+L.count(data.total)+' 张留影',83,605,25,gray);
    text(period.headline,708,169,51,green,serif,650,640);
    para([data.lead,...data.body],710,241,615,27,45);
    F.stamp(c,1248,563,71,'#9c402f');
    let y=671;
    for(const [j,page] of data.pages.entries()){
      if(signal.aborted)throw Error('Cancelled');
      const picture=await read(page,j+1);
      c.fillStyle=edge;c.fillRect(83,y,1274,1.8);
      c.save();
      c.shadowColor='#71573525';c.shadowOffsetY=7;c.shadowBlur=12;
      c.fillStyle='#fffef8';c.fillRect(83,y+42,561,416);c.restore();
      c.drawImage(picture,96,y+55,535,364);
      text(F.label(page.focus.m.checkpoint||page.focus.stamp),105,y+446,19,gray);
      c.textAlign='right';
      text(F.describe(page.id,page.focus.m).clock,625,y+446,19,gray,sans,400,275);
      c.textAlign='left';
      text(pad(j+1)+'　　 '+names[page.id],696,y+84,23,sepia,sans,600,534);
      text(page.title,695,y+158,44,green,serif,650,647);
      const bottom=para(page.body,696,y+222,645,26,43);
      if(page.note&&bottom<y+392)text(page.note,697,bottom,20,gray);
      const stats=page.stats.map(s=>s.join(' ')).join('　　');
      text(stats,697,y+438,23,gray,sans,450,637);
      y+=498;
    }
    text('栖岛自然观察站　·　模拟世界留影',84,H-81,22,gray);
    c.textAlign='right';text(F.label(data.to)+'　收笔',W-84,H-81,22,gray);
    return out;
  }
  return {open,welcome,print};
})();
