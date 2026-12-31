/* 栖岛放映室 · civil observations, independent of each world's own clock. */
window.QiFilm=(()=>{
  'use strict';
  const DAY=86400000, tz=28800000;
  const node=(tag,cl='',text)=>{
    const el=document.createElement(tag);
    if(cl)el.className=cl;
    if(text!=null)el.textContent=text;
    return el;
  };
  const digits=n=>String(n).padStart(2,'0'), zh=n=>n.toLocaleString('zh-CN');
  const iso=t=>new Date(t+tz).toISOString().slice(0,10);
  const at=t=>new Date(t+tz).toISOString().slice(11,16);
  const short=t=>iso(t).slice(5).replace('-','.')+'　'+at(t);
  const label=t=>iso(t).replaceAll('-','.')+'　'+at(t);
  const diff=(n,u)=>n===0?'没有变化':(n>0?'多了 ':'少了 ')+zh(Math.abs(n))+' '+u;
  const hours=(a,b)=>{
    const min=Math.round((b-a)/60000);
    if(min<60)return min+' 分钟';
    const h=Math.floor(min/60),d=Math.floor(h/24);
    if(d)return d+' 天'+(h%24?' '+h%24+' 小时':'');
    return h+' 小时'+(min%60?' '+min%60+' 分钟':'');
  };
  const icons={
    bookmark:'M6 3h12v18l-6-4-6 4ZM9 10h6M12 7v6',mail:'M3 5h18v14H3zM3 6l9 7 9-7',left:'M14 5l-7 7 7 7',right:'M10 5l7 7-7 7',
    play:'M7 4 20 12 7 20Z',pause:'M8 5v14M16 5v14',prev:'M17 6 10 12 17 18M6 6v12',
    next:'M7 6 14 12 7 18M18 6v12',back:'M20 12H4m6-6-6 6 6 6',arrow:'M4 12h15m-6-6 6 6-6 6',
    expand:'M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4',
    shrink:'M4 8h4V4m12 4h-4V4M4 16h4v4m12-4h-4v4',
    save:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
    clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
    plate:'M4 5h16v14H4ZM4 15l4-4 4 4 3-3 5 5M15 9h.1',
    day:'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h2m4 0h2',
    compare:'M12 2v20M9 5H4v14h5m6 0h5V5h-5',
    film:'M3 4h18v16H3ZM7 4v16M17 4v16M3 9h4m-4 6h4m10-6h4m-4 6h4',
    close:'M6 6l12 12M6 18 18 6',check:'M5 12l5 5L19 7'
  };
  function glyph(k,size=18){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width',size);svg.setAttribute('height',size);
    svg.setAttribute('fill',k==='play'?'currentColor':'none');svg.setAttribute('stroke','currentColor');
    svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
    svg.setAttribute('stroke-width',k==='pause'?3:1.7);svg.setAttribute('aria-hidden','true');
    const path=document.createElementNS(svg.namespaceURI,'path');
    path.setAttribute('d',icons[k]);svg.append(path);return svg;
  }
  const button=(text,icon,fn,show=false)=>{
    const b=node('button','fl-btn');b.type='button';b.title=text;b.setAttribute('aria-label',text);
    if(icon)b.append(glyph(icon));if(!icon||show)b.append(node('span','',text));
    b.onclick=fn;return b;
  };
  const angles={
    ants:[['main','育幼室'],['portrait','看蚁后'],['wide','全巢']],
    tree:[['main','全树'],['portrait','近看'],['soil','根系']],
    firefly:[['main','芦苇湾'],['portrait','最亮的一只']],
    tide:[['main','浅湾'],['portrait','育幼区']],
    ciliate:[['main','跟随'],['portrait','显微'],['wide','全景']],
    flybrain:[['main','跟随'],['portrait','近看'],['wide','果园']],
    fungi:[['main','朽木'],['portrait','近看'],['under','伞下'],['map','菌丝图']]
  };
  const metrics={
    ants:[['eggs','卵','枚'],['larvae','幼虫','只'],['pupae','蛹','枚'],['workers','工蚁','只'],['temp','巢温','°C',1],['energy','蚁后储备','',1]],
    tree:[['leaves','叶片','片'],['height','株高','cm',1],['root','根深','cm',1],['water','表层水分','%']],
    firefly:[['sync','合拍度','%'],['lit','发光','只'],['link','透光','%'],['night','入夜次数','']],
    tide:[['young','幼鱼','尾'],['eggs','鱼卵','枚'],['oxygen','溶氧','%'],['quality','水质','%']],
    fungi:[['caps','子实体','朵'],['branches','分枝','处'],['decay','朽化','%'],['log','朽木编号','']],
    ciliate:[['energy','能量','%'],['west','西泉到访','次'],['east','东泉到访','次'],['pulses','收缩次数','次']],
    flybrain:[['bites','累计进食','次'],['spikes','当步放电','个']]
  };
  function civil(id,m){
    if(id==='tree')return '树历 '+iso(m.at)+'　'+at(m.at);
    if(id==='ants')return '模拟第 '+m.day+' 天　'+m.season+' · '+digits(m.time)+':00';
    if(id==='firefly')return '芦苇湾 · 第 '+m.night+' 夜';
    if(id==='tide')return '浅湾 · '+m.stage;
    if(id==='fungi')return '朽木 '+m.log;
    if(id==='ciliate')return m.zone;
    if(id==='flybrain')return '果园 · '+digits(Math.floor(m.phase*24))+' 时';
    return '';
  }
  const flyAct={flight:'短暂起飞',sleep:'睡着了',walk:'在枝叶间走动',seek:'循香而去',feed:'正在进食',
    scout:'在探索果园',rest:'停下休息',groom:'梳理触角',sip:'低头饮水',escape:'迅速避开',remember:'循着记忆转向'};
  function describe(id,m,prev=m){
    const first=prev===m;
    const reset=prev.serial!==m.serial;
    let title='',detail='';
    switch(id){
      case 'ants':{
        const any=m.eggs+m.larvae+m.pupae;
        title=m.workers?'地下已有 '+zh(m.workers)+' 只工蚁':
          m.pupae?m.pupae+' 枚蛹，等着羽化':m.larvae?'卵堆里有了幼虫':m.eggs?'蚁后守着 '+m.eggs+' 枚卵':m.stage;
        const out=m.born-prev.born;
        if(out>0)detail='这段时间里，'+out+' 只工蚁羽化了。';
        else if(m.laid>prev.laid)detail='从第一张留影到这里，蚁后又产下 '+(m.laid-prev.laid)+' 枚卵。';
        else if(m.larvae>prev.larvae)detail='和第一张相比，幼虫'+diff(m.larvae-prev.larvae,'只')+'。';
        else if(m.workers)detail='巢里有 '+m.rooms+' 间巢室，'+m.foragers+' 只工蚁正在外出。';
        else if(any)detail='这一窝有 '+m.eggs+' 枚卵、'+m.larvae+' 只幼虫和 '+m.pupae+' 枚蛹。';
        else detail='第 '+m.day+' 天，巢内温度 '+Number(m.temp).toFixed(1)+' °C。';
        break;
      }
      case 'tree':{
        const change=m.leaves-prev.leaves;
        title=m.leaves?'乌桕枝头，'+zh(m.leaves)+' 片叶':'乌桕 · '+m.stageLabel;
        if(change)detail='从第一张看到这里，枝头的叶子'+diff(change,'片')+'。';
        else if(m.height>prev.height+.04)detail='从第一张到这里，树梢抬高了 '+(m.height-prev.height).toFixed(1)+' cm。';
        else if(m.root>prev.root+.04)detail='这段时间，地下的根又伸长了 '+(m.root-prev.root).toFixed(1)+' cm。';
        else if(m.visitor)detail='枝头有位访客。仔细看，能找到'+m.visitor+'。';
        else detail=(m.days?'落种已有 '+zh(m.days)+' 天':'种子落下不满一天')+'，表层水分 '+m.water+'%。';
        break;
      }
      case 'firefly':{
        title=m.lit?'这一刻，'+m.lit+' 只萤火虫亮着光':'水面刚好暗了下来';
        detail=(m.link>72?'雾散了':m.link<24?'雾正浓':'薄雾浮在水面')+'，西岸合拍度 '+m.west+'%，东岸 '+m.east+'%。';
        break;
      }
      case 'tide':{
        const hatched=m.hatched-prev.hatched;
        title=hatched>0?zh(hatched)+' 尾小鱼破卵而出':m.young?'育幼区的 '+m.young+' 尾小鱼':m.eggs?m.eggs+' 枚卵，藏在珊瑚间':'浅湾的'+m.stage;
        detail='礁间有 '+m.fish+' 个常住生物。'+(hatched>0?'这一刻，育幼区共有 '+m.young+' 尾小鱼。':m.eggs?'还有 '+m.eggs+' 枚卵正在发育。':'水质指数为 '+m.quality+'%。');
        break;
      }
      case 'fungi':{
        title=m.caps?'林下撑起 '+m.caps+' 朵小伞':m.branches?'菌丝织进木纹':'孢子落在木头上';
        const n=m.branches-prev.branches;
        if(m.log!==prev.log)detail='从第 '+prev.log+' 块朽木到第 '+m.log+' 块，眼前是新的菌落。';
        else if(n>0)detail='比第一张多了 '+n+' 处分枝，朽木已有 '+m.decay+'% 分解。';
        else detail='第 '+m.log+' 块朽木上，菌丝已在 '+zh(m.branches)+' 处分枝。';
        break;
      }
      case 'ciliate':{
        const a=m.west-prev.west,b=m.east-prev.east;
        title=!m.alive?'这次观察已结束':'游到'+m.zone;
        if(!reset&&a>=0&&b>=0&&a+b)detail='从第一张算起，草履虫去过西泉 '+a+' 次，东泉 '+b+' 次。';
        else detail='西泉到访 '+zh(m.west)+' 次，东泉到访 '+zh(m.east)+' 次。';
        break;
      }
      case 'flybrain':{
        const meals=m.bites-prev.bites;
        title='果蝇'+(flyAct[m.mode]||'在果园里');
        detail=!reset&&meals>0?'这一段里，它又进食了 '+zh(meals)+' 次。':'累计进食 '+zh(m.bites)+' 次。';
        detail+='这一刻，'+zh(m.spikes)+' 个神经元放电。';
        break;
      }
    }
    if(m.running===false)detail='模拟暂停。'+detail;
    return {title,detail,clock:civil(id,m),first};
  }
  // Preserve the displayed frame's identity when crossing into a world.
  function treeLink(link,frame,label){
    const name=frame?.m?.visitor;
    const seen=Number.isSafeInteger(frame?.stamp)&&['白头鹎','乌鸫','食叶幼虫','访花蜂'].includes(name);
    const href='/apps/tree/'+(seen?'?treePhoto='+frame.stamp:'');
    if(link.getAttribute('href')===href)return;
    link.setAttribute('href',href);
    link.replaceChildren(document.createTextNode(seen?'近看'+name:label),glyph('arrow',16))
  }
  function groveLink(link,frame){
    if(!Number.isSafeInteger(frame?.tick)||frame.tick<0)return;
    const cap=frame.m.caps>0;
    const href='/apps/fungi/?moment='+frame.tick+(cap?'&cap=frame':'');
    if(link.getAttribute('href')===href)return;
    link.setAttribute('href',href);
    link.replaceChildren(document.createTextNode(cap?'去伞下看':'回到木头里'),glyph('arrow',16))
  }
  async function request(id,from,to,samples=36,signal,metricsOnly=false){
    const q=new URLSearchParams({app:id,from,to,samples});
    if(metricsOnly)q.set('metrics','1');
    const timeout=AbortSignal.timeout(18000);
    const r=await fetch('/api/island/film?'+q,{cache:'no-store',signal:signal?AbortSignal.any([timeout,signal]):timeout});
    if(r.status===401)location.reload();
    if(!r.ok)throw Error('Film unavailable');
    return r.json();
  }
  function compactText(c,text,x,y,width){
    const original=c.font;
    while(c.measureText(text).width>width){
      const px=Number(/(\d+)px/.exec(c.font)?.[1]);if(!px||px<=16)break;
      c.font=c.font.replace(px+'px',(px-1)+'px');
    }
    c.fillText(text,x,y,width);c.font=original;
  }
  function stamp(c,x,y,r,color) {
    c.save();c.translate(x,y);c.rotate(-.2);c.scale(r/50,r/50);
    c.lineCap='round';c.lineWidth=1.5;c.strokeStyle=color;
    for(const rad of [46,50]){
      c.beginPath();c.arc(0,0,rad,0,2*Math.PI);c.stroke();
    }
    c.fillStyle=color;c.textAlign='center';c.font='bold 18px "Songti SC",serif';
    c.fillText('栖 岛',0,31);
    c.beginPath();c.moveTo(-9,7);c.lineTo(-6,-17);c.lineTo(6,-17);c.lineTo(9,7);
    c.closePath();c.fill();
    c.beginPath();c.moveTo(-9,-26);c.lineTo(0,-34);c.lineTo(9,-26);
    c.closePath();c.fill();
    c.strokeRect(-6,-26,12,9);
    for(const side of [-1,1]){
      c.beginPath();c.moveTo(side*10,-22);c.lineTo(side*25,-26);c.lineTo(side*25,-18);c.fill();
    }
    for(let j=0;j<2;j++){
      c.beginPath();c.moveTo(-29,4+j*5);c.bezierCurveTo(-11,-5+j*5,10,14+j*5,29,4+j*5);c.stroke();
    }
    c.restore();
  }
  function postcard(image,title,when,line,idName) {
    const out=node('canvas');out.width=1800;out.height=1220;
    const c=out.getContext('2d');
    c.fillStyle='#fbf8ec';c.fillRect(0,0,out.width,out.height);
    const scale=Math.max(1692/image.width,908/image.height);
    c.save();c.beginPath();c.rect(54,54,1692,908);c.clip();
    c.drawImage(image,900-image.width*scale/2,508-image.height*scale/2,image.width*scale,image.height*scale);c.restore();
    c.fillStyle='#226657';c.font='600 27px "PingFang SC",sans-serif';
    c.fillText('栖 岛    /    '+idName+'      ·      '+when,60,1028);
    c.font='bold 54px "Songti SC","Noto Serif SC",serif';c.fillStyle='#143633';
    compactText(c,title,57,1105,1410);
    c.font='30px "PingFang SC",sans-serif';c.fillStyle='#48615c';
    compactText(c,line,60,1166,1420);
    stamp(c,1623,1095,88,'#a8472e');
    return out;
  }
  async function download(canvas,filename){
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if(!blob)throw Error('No image');
    const url=URL.createObjectURL(blob),a=node('a');
    a.href=url;a.download=filename+'.png';document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  const rangeKey=/^\d{4}-\d{2}-\d{2}$/;
  function spanOf(range,world,stamp){
    const now=Math.max(stamp,world.end);
    if(rangeKey.test(range)){
      const start=Date.parse(range+'T00:00:00+08:00');
      if(Number.isSafeInteger(start)&&start>0&&start<=now&&iso(start)===range){
        return {from:start,to:Math.min(now,start+DAY-1),range};
      }
    }
    const days=range==='week'?7:1;
    return {from:Math.max(0,now-DAY*days),to:now,range:days===7?'week':'day'};
  }
  function ribbon(world,points,current,metric){
    const vals=points.map(({m})=>m[metric[0]]);
    const lo=Math.min(...vals),hi=Math.max(...vals);
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 312 60');
    svg.classList.add('fl-plot');svg.setAttribute('aria-hidden','true');
    const path=(tag,attr)=>{
      const p=document.createElementNS(svg.namespaceURI,tag);
      for(const [k,v] of Object.entries(attr))p.setAttribute(k,v);
      svg.append(p);
    };
    const t0=points[0].stamp,length=points.at(-1).stamp-t0;
    const xy=i=>[6+(length?(points[i].stamp-t0)/length:.5)*300,hi===lo?30:49-39*(vals[i]-lo)/(hi-lo)];
    const [x,y]=xy(current);
    for(const y of [10,30,50])path('path',{d:'M6 '+y+'H306',stroke:'currentColor',opacity:.13,'stroke-dasharray':'2 4'});
    if(vals.length>1){
      let d='';
      for(let i=0;i<vals.length;i++){
        const gap=i>0&&points[i].stamp-points[i-1].stamp>Math.max(1440000,2.4*length/(points.length-1));
        const reset=i>0&&points[i].segment!==points[i-1].segment;
        const restart=i>0&&world==='fungi'&&points[i].m.log!==points[i-1].m.log;
        const [px,py]=xy(i);
        if(gap||reset||restart||!i)d+='M'+px+','+py;
        else if(['eggs','larvae','pupae','workers','caps','young','leaves','log'].includes(metric[0]))d+='H'+px+'V'+py;
        else d+='L'+px+','+py;
      }
      path('path',{d,fill:'none',stroke:'currentColor','stroke-linecap':'round','stroke-linejoin':'round','stroke-width':2});
    }
    path('path',{d:'M'+x+' 7V54',stroke:'currentColor',opacity:.38});
    path('circle',{cx:x,cy:y,r:4.5,fill:'currentColor',stroke:'var(--surface)','stroke-width':2});
    return svg;
  }
  function url(id,range){return '#film/'+id+'/'+range}
  function render(box,context,id,range){
    const {album,stamp:now,names,route,appLink,notice}=context;
    const world=album.find(w=>w.id===id);
    if(!world){
      box.append(node('p','qi-empty','这个世界暂时没有可回看的留影。'));
      return ()=>{};
    }
    const span=spanOf(range||'day',world,now);range=span.range;
    const ctrl=new AbortController(),{signal}=ctrl;
    const page=node('div','fl-film'),heading=node('div','fl-heading'),h1=node('h1','','时光放映室');
    const top=route('回到栖岛','#','fl-return');top.prepend(glyph('back',16));
    const dates=node('div','fl-dates');
    for(const [k,txt] of [['day','24 小时'],['week','近 7 天']]){
      const a=route(txt,url(id,k),'fl-time');
      if(range===k)a.setAttribute('aria-current','true');
      dates.append(a);
    }
    const selected=rangeKey.test(range);
    const cal=node('label','fl-time fl-picker',selected?range.slice(5).replace('-','.'):'选日期');
    if(selected)cal.setAttribute('aria-current','true');
    const date=node('input');date.type='date';date.min=iso(world.start);date.max=iso(now);
    date.value=selected?range:iso(world.end);date.setAttribute('aria-label','按上海日期选择留影');
    date.onchange=()=>{if(date.value&&date.validity.valid)location.hash=url(id,date.value)};
    date.onclick=()=>{try{date.showPicker?.()}catch{}};
    cal.prepend(glyph('day',15));cal.append(date);dates.append(cal);
    heading.append(top,h1,dates);
    const reels=node('nav','fl-reels');reels.setAttribute('aria-label','切换世界');
    const tiles=new Map();
    for(const w of album){
      const entry=route('',url(w.id,range),'fl-tab'),im=node('img');
      im.alt='';im.src='/apps/'+w.id+'/_thumb';entry.append(im,node('b','',names[w.id]));
      if(w.id===id)entry.setAttribute('aria-current','true');
      tiles.set(w.id,entry);reels.append(entry);
    }
    const inner=node('div','fl-main'),feed=node('div','fl-screen');
    const picture=node('div','fl-picture'),image=node('canvas','fl-image');
    const prior=node('canvas','fl-reference'),line=node('span','fl-line');
    const split=node('input','fl-split');
    split.type='range';split.min=0;split.max=100;split.value=50;
    split.setAttribute('aria-label','拖动比较第一张与当前留影');
    const left=node('span','fl-label fl-left'),right=node('span','fl-label fl-right');
    const older=node('div','fl-older');older.hidden=true;older.append(prior,line,left,right,split);
    const corner=node('div','fl-corner'),meta=node('span','fl-timecode'),topline=node('div','fl-overlay');
    const full=button('全屏','expand',()=>{
      if(document.fullscreenElement===feed){document.exitFullscreen().catch(()=>{});return}
      feed.requestFullscreen?.().catch(()=>notice('这个浏览器暂时不支持全屏。'));
    });
    full.hidden=!document.fullscreenEnabled;
    document.addEventListener('fullscreenchange',()=>{
      const active=document.fullscreenElement===feed;
      full.replaceChildren(glyph(active?'shrink':'expand'));full.title=active?'退出全屏':'全屏';full.setAttribute('aria-label',full.title);
    },{signal});
    const compare=button('前后对照','compare',()=>toggleCompare(),true);
    compare.setAttribute('aria-pressed','false');
    const save=button('存明信片','save',saveFrame,true);
    const insert=button('夹进手记','bookmark',()=>{
      if(loading||shown<0)return;
      stop();QiLeaves.compose(context,id,frames[shown],angle)
    },true);
    corner.append(compare,insert,save,full);topline.append(meta,corner);
    const status=node('div','fl-status','正在冲洗留影…');status.setAttribute('role','status');
    const meter=node('div','fl-meter'),control=node('div','fl-controls');
    const scrub=node('input','fl-range');scrub.type='range';scrub.min='0';scrub.step='1';
    scrub.setAttribute('aria-label','浏览留影');scrub.value='0';
    const prev=button('上一张','prev',()=>seek(index-1)),next=button('下一张','next',()=>seek(index+1));
    const play=button('播放','play',togglePlay);play.classList.add('fl-play');
    const rate=button('1×',null,()=>{speed=(speed+1)%rates.length;rate.textContent=rates[speed]+'×'});
    rate.title='切换播放速度';rate.setAttribute('aria-label',rate.title);
    const seq=node('span','fl-sequence'),scale=node('span','fl-span');
    meter.append(prev,play,next,seq,scale,rate);
    control.append(scrub,meter);
    picture.append(image,older,status,topline);feed.append(picture,control);
    const notes=node('div','fl-notes'),intro=node('div','fl-intro'),name=node('b','',names[id]),clock=node('span','fl-clock');
    intro.append(name,clock);
    const headline=node('h2','fl-story'),caption=node('p','fl-detail');
    const options=node('div','fl-angles'),chart=node('div','fl-chart'),metricsWrap=node('div','fl-measures');
    const more=node('div','fl-more');
    const open=appLink({app:id,target:'main'},'去'+names[id]+'看看','qi-act ink');
    open.append(glyph('arrow',15));
    const journal=route('看见闻','#journal/all/'+id,'qi-act ghost');more.append(open,journal);
    const log=node('p','fl-log');
    notes.append(intro,headline,caption,options,chart,metricsWrap,more);
    inner.append(feed,notes);
    const foot=node('div','fl-foot');
    if(window.QiScreen?.available(names)||id==='ants'&&window.QiScreen?.hasFilms(names)){
      const cinema=route('看短片',id==='ants'?'#screen/third':'#screen/'+id);
      if(!['genesis','evo7'].includes(id))foot.append(cinema)
    }
    const post=route('这一刻的邮票','#post');post.hidden=true;
    const flash=route('跟着这一只萤火','#flash');flash.hidden=true;
    if(id==='firefly')foot.append(flash);
    foot.append(log,post,route('自然手记','#notes'),route('时光档案馆','#archive'));
    page.append(heading,inner,reels,foot);box.append(page);
    const tab=tiles.get(id);
    if(reels.scrollWidth>reels.clientWidth)reels.scrollLeft=tab.offsetLeft-reels.offsetLeft-reels.clientWidth/2+tab.offsetWidth/2;

    let frames=[],index=0,shown=-1,angle='main',choice=0,timer=0,speed=0,playing=false,paired=false,loading=false,serial=0,refKey='',pending=false;
    const rates=[1,2,4,.5];
    const controls=[prev,play,next,scrub,compare,rate,save,insert];controls.forEach(el=>el.disabled=true);
    const lenses=[];
    for(const [k,label] of angles[id]||[]){
      const b=button(label,null,()=>{
        if(k===angle)return;
        angle=k;syncAngles();redraw();
      });
      b.disabled=true;b.dataset.key=k;options.append(b);lenses.push(b);
    }
    function syncAngles(){for(const b of lenses)b.setAttribute('aria-pressed',String(b.dataset.key===angle))}
    syncAngles();
    function divide(){
      picture.style.setProperty('--at',split.value+'%');
      split.setAttribute('aria-valuetext','第一张占 '+split.value+'%');
    }
    split.oninput=divide;divide();
    function toggleCompare(){
      if(!frames.length)return;
      stop();paired=!paired;
      if(paired&&index===anchor())index=frames.findLastIndex(f=>f.segment===frames[index].segment);
      compare.setAttribute('aria-pressed',String(paired));
      older.hidden=true;
      if(paired)split.value=50;
      divide();redraw();
    }
    function setPlay(b){
      playing=b;play.title=b?'暂停':'播放';
      play.setAttribute('aria-label',play.title);
      play.replaceChildren(glyph(b?'pause':'play'));
    }
    function stop(){clearTimeout(timer);setPlay(false)}
    function schedule(){
      clearTimeout(timer);
      if(!playing||signal.aborted||loading)return;
      if(index>=frames.length-1){stop();return}
      timer=setTimeout(()=>{
        if(document.hidden){stop();return}
        index++;redraw();
      },980/rates[speed]);
    }
    function togglePlay(){
      if(playing){stop();return}
      if(frames.length<2)return;
      if(index===frames.length-1)index=0;
      setPlay(true);redraw();
    }
    function seek(at){
      if(!frames.length)return;
      stop();index=Math.min(frames.length-1,Math.max(0,Number(at)));redraw();
    }
    scrub.oninput=()=>seek(scrub.value);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()},{signal});
    document.addEventListener('keydown',e=>{
      if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,button,a,summary,[contenteditable]')||document.querySelector('dialog[open]'))return;
      if(e.key==='ArrowLeft')seek(index-1);
      else if(e.key==='ArrowRight')seek(index+1);
      else if(e.code==='Space'&&!e.repeat)togglePlay();
      else return;
      e.preventDefault();
    },{signal});
    let series=[];
    function metricsForFrame(){
      if(!series.length)return;
      const {m}=frames[index];
      for(const [n,b] of Array.from(metricsWrap.children).entries()){
        const [key,txt,unit,dp=0]=series[n];
        const number=Number(m[key]).toLocaleString('zh-CN',{maximumFractionDigits:dp});
        b.setAttribute('aria-pressed',String(n===choice));
        b.replaceChildren(node('span','',txt),node('b','',number+(unit?' '+unit:'')));
      }
      chart.replaceChildren(ribbon(id,frames,index,series[choice]));
      chart.setAttribute('aria-label',series[choice][1]+'随时间变化');
      chart.title=series[choice][1]+'　'+short(frames[0].stamp)+' — '+short(frames.at(-1).stamp);
    }
    function anchor(i=index){return frames.findIndex(f=>f.segment===frames[i].segment)}
    function showData(){
      const f=frames[index],a=frames[anchor()],b=frames.at(-1);
      compare.disabled=frames.filter(x=>x.segment===f.segment).length<2;
      if(paired&&compare.disabled){
        paired=false;older.hidden=true;compare.setAttribute('aria-pressed','false')
      }
      if(id==='tree')treeLink(open,f,'去'+names[id]+'看看');
      if(id==='fungi')groveLink(open,f);
      const note=describe(id,f.m,a.m);
      headline.textContent=note.title;caption.textContent=note.detail;
      if(id==='fungi'&&angle==='under'&&!f.m.caps)caption.textContent='这时木面上没有小伞，镜头回到木头里的菌丝。';
      post.hidden=false;post.href='#post/'+f.stamp;
      if(id==='firefly'){flash.hidden=false;flash.href='#flash/'+f.stamp}
      meta.textContent=short(f.stamp);
      clock.textContent=id==='fungi'?note.clock+' · 第 '+(1+Math.floor(f.scene.h/24))+' 天':note.clock;
      seq.textContent=(index+1)+' / '+frames.length;
      scale.textContent=frames.length>1?'跨越 '+hours(frames[0].stamp,b.stamp):'首张留影';
      scrub.value=String(index);scrub.style.setProperty('--spot',100*index/Math.max(1,frames.length-1)+'%');
      scrub.setAttribute('aria-valuetext',label(f.stamp)+'，第 '+(index+1)+' 张');
      prev.disabled=index===0;next.disabled=index===frames.length-1;
      left.textContent=short(a.stamp);right.textContent=short(f.stamp);
      meta.hidden=paired;
      metricsForFrame();
    }
    const size=Math.min(1920,Math.max(1200,Math.round(picture.clientWidth*(devicePixelRatio||1))));
    const h=Math.round(size*.5625);
    async function saveFrame(){
      if(shown<0||loading)return;
      stop();save.disabled=true;
      const f=frames[shown],note=describe(id,f.m,frames[anchor(shown)].m);
      const time=f.scene.at&&id==='tide'?f.scene.at:f.stamp;
      try{
        const shot=await QiPlates.still(id,f,1800,1013,angle);
        const card=postcard(shot,note.title,label(time),note.detail,names[id]);
        shot.close?.();if(signal.aborted)return;
        await download(card,'栖岛-'+names[id]+'-'+iso(time)+'-'+at(time).replace(':',''));
        notice('明信片已生成。');
      }catch{notice('这次没能生成明信片，请重试。')}
      finally{save.disabled=loading}
    }
    function redraw(){
      serial++;showData();
      if(!loading)draw();
      else pending=true;
    }
    async function draw(){
      loading=true;pending=false;save.disabled=insert.disabled=true;
      const token=serial,i=index;
      const current=()=>!signal.aborted&&token===serial;
      try{
        const w=await QiPlates.still(id,frames[i],size,h,angle);
        if(!current()){w.close?.();return}
        QiPlates.copy(w,image);image.hidden=false;
        const ref=anchor(i),tag=angle+'/'+ref;
        if(paired&&refKey!==tag){
          const shot=await QiPlates.still(id,frames[ref],size,h,angle);
          if(!current()){shot.close?.();return}
          QiPlates.copy(shot,prior);refKey=tag;
        }
        shown=i;
        older.hidden=!paired;status.hidden=true;
        const f=frames[i];
        image.setAttribute('aria-label',names[id]+'，'+label(f.stamp)+' 的留影。'+headline.textContent);
        if(id==='tide')log.textContent=log.dataset.base+'　鱼群位置取自 '+short(f.scene.at)+' 的存档。';
        save.disabled=insert.disabled=false;
      }catch{
        if(!current())return;
        image.hidden=older.hidden=true;
        status.hidden=false;status.textContent='此刻的画面未能还原，记录仍可查看。';shown=-1;
      }finally{
        loading=false;
        if(!signal.aborted){if(pending)draw();else schedule()}
      }
    }
    async function start(){
      const roll=await request(id,span.from,span.to,48,signal);
      if(signal.aborted)return;
      const all=roll.frames;
      if(!all.length){
        status.textContent='这一天没有留影';
        headline.textContent='换个日子看看';
        caption.textContent='最早一张留影在 '+label(world.start)+'。';
        options.hidden=true;log.append(route('看最近一次留影',url(id,iso(world.end))));
        return;
      }
      frames=all;index=frames.length-1;
      series=(metrics[id]||[]).filter(([key])=>frames.every(f=>Number.isFinite(f.m[key])));
      const changing=series.findIndex(([key])=>frames.some(f=>f.m[key]!==frames[0].m[key]));
      choice=Math.max(0,changing);
      for(const [i,[,txt]] of series.entries()){
        const b=button(txt,null,()=>{choice=i;metricsForFrame()});
        b.setAttribute('aria-label','查看'+txt+'曲线');metricsWrap.append(b);
      }
      for(const b of lenses)b.disabled=false;
      for(const b of controls)b.disabled=frames.length===1;
      scrub.max=String(frames.length-1);
      log.dataset.base='上海时间　·　'+(roll.total===frames.length?'共 '+roll.total+' 张':'从 '+zh(roll.total)+' 张留影中选取 '+frames.length+' 张')+'，按记录重绘。'+(frames.at(-1).segment?'　模拟有重启，分段对照。':'');
      log.textContent=log.dataset.base;
      redraw();
    }
    start().catch(()=>{
      if(!signal.aborted){
        status.textContent='留影加载失败。';
        status.append(button('重试',null,()=>location.reload()));
      }
    });
    return ()=>{stop();ctrl.abort()};
  }
  return {render,describe,treeLink,groveLink,request,spanOf,short,iso,label,at,glyph,postcard,stamp,download,angles};
})();
