/* Daily plates and experiments intentionally have separate data flows.
 * This notebook reads the shared archive. Its forks live in memory only. */
'use strict';
window.TreeNotebook=function({open,close,main,compare,lens}){
 const $=id=>document.getElementById(id),all=sel=>Array.from(document.querySelectorAll(sel)),P=window.YimuPaint,E=window.Yimu,T=window.TreeTwins;
 const date=at=>E.cal(at).date.replaceAll('-','.'),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hour=at=>new Date(at+28800000).toISOString().slice(11,16);
 const put=(id,v)=>{$(id).textContent=v};
 let play=0,job=0,request=0,session=0;
 function halt(){
  session++;clearTimeout(play);play=0;
  if($('movie'))put('movie','播放')
 }
 function leave(){
  halt();job++;request++;$('modal').classList.remove('bookwide')
 }
 $('modal').addEventListener('close',leave);
 function start(title,html){
  leave();$('modal').classList.add('bookwide');open(title,html)
 }
 const get=async path=>{
  const r=await fetch('./api/'+path,{cache:'no-store',signal:AbortSignal.timeout(10000)});
  if(!r.ok)throw Error('读取失败');
  return r.json()
 };
 const camera=frames=>{
  const h=Math.max(9,...frames.map(f=>f.height)),span=Math.max(12,...frames.flatMap(f=>f.branches.map(b=>Math.abs(b.x))));
  return {scale:Math.min(7.6,299/h,301/span),dx:425,dy:352,rootScale:clamp(228/Math.max(8,...frames.map(f=>f.root)),2,32)}
 };
 const draw=async(el,f,angle,camera,token)=>{
  const sky=await P.sky(P.season(f),P.night(f));
  if(job!==token||!el.isConnected)return false;
  P.draw(el.getContext('2d'),f,angle,0,f.climate,sky,camera);return true
 };
 function radio(selector,attribute,selected){
   for(const b of all(selector))b.setAttribute('aria-pressed',String(b.dataset[attribute]===selected))
 }
 function movieBtn(step){
   $('movie').onclick=()=>{
     if(play){halt();return}
     put('movie','暂停');const current=++session;
     function advance(){
       if(current!==session||!play||!$('movie'))return;
       if(document.hidden){halt();return}
       const slider=$('folio');
       slider.value=+slider.value+1;
       const then=performance.now();Promise.resolve(step()).then(()=>{if(current!==session||!play)return;
         if(+slider.value>=+slider.max){halt();return}
         play=setTimeout(advance,Math.max(40,(+slider.max>120?165:270)-(performance.now()-then)))
       }).catch(halt)
     }
     const slider=$('folio');
     if(+slider.value>=+slider.max)slider.value=slider.min;
     play=setTimeout(advance,260);
     step()
   }
 }
 function slider(min,max,value){
  return '<div class="filmrow"><button class="subtle" id="movie">播放</button><button class="step" id="prevDay" aria-label="前一天">‹</button><input type="range" aria-label="观察日" id="folio" min="'+min+'" max="'+max+'" value="'+value+'"><button class="step" id="nextDay" aria-label="后一天">›</button><span id="counter"></span></div>'
 }
 function hookSlide(step){
   $('folio').oninput=()=>{halt();step()};
   for(const [id,d] of [['prevDay',-1],['nextDay',1]])$(id).onclick=()=>{halt();$('folio').value=+$('folio').value+d;step()};
   movieBtn(step)
 }
 function refreshArrows(){
   const m=$('folio');
   $('prevDay').disabled=+m.value<=+m.min;$('nextDay').disabled=+m.value>=+m.max;
   $('movie').disabled=m.min===m.max;m.disabled=m.min===m.max
 }
 function angleButtons(){
  return '<div class="choices"><button data-shot="tree">树下</button><button data-shot="soil">土里</button></div>'
 }
 async function archive(year=0,firstTick=null,angle='tree'){
  if(!main())return;
  start('每日一影','<p id="waiting">正在取回主树的日影…</p>');const req=++request;
  let index;
  try{index=await get('archive'+(year?'?year='+year:''))}
  catch{if(req===request)put('waiting','暂时取不到日影，请稍后再试。');return}
  if(req!==request||!$('waiting'))return;
  const {list}=index;
  if(!list.length){put('waiting','还没有这一年的日影。');return}
  const locate=list.findIndex(o=>typeof firstTick==='string'?E.cal(o.at).date===firstTick:o.tick===firstTick);
  const label=firstTick!==null&&locate<0?'这一天的日影尚未收录，先看本年最新一帧。':'第一天保留落种时刻，之后';
  const camera={scale:Math.min(7.6,299/Math.max(9,index.height),301/Math.max(12,index.spread)),dx:425,dy:352,rootScale:clamp(228/Math.max(8,index.root||main().view.root),2,32)};
  $('content').innerHTML='<div class="notetop"><select id="plateYear" aria-label="日影年份">'+index.years.map(y=>'<option value="'+y+'" '+(y===index.year?'selected':'')+'>'+y+' 年</option>').join('')+'</select>'+angleButtons()+'</div>'+
   '<div class="windowwood"><canvas id="sheet" width="1470" height="615" aria-label="日影回放"></canvas><span id="sheetDate"></span></div>'+
   slider(0,list.length-1,locate===-1?list.length-1:locate)+'<p id="sheetState" role="status"></p>'+
   '<div class="links"><button class="primary" id="showPast">与主树对照</button><button id="saveImage">下载这一帧</button><button id="archiveLens" hidden>枝头手镜</button></div>'+
   '<p class="small">全岛共享 · 共 '+index.count+' 日。'+label+'每个生长日的中午自动记录一次。跨设备回看时从当日状态重建画面，整段回放共用同一比例，种子单独放大。个人照片与手记仍留在原浏览器。</p>';
  $('plateYear').onchange=e=>archive(+e.target.value,null,angle);
  const cache=new Map();let current;
  async function frame(){
   const token=++job,item=list[+$('folio').value];
   put('counter',(+$('folio').value+1)+' / '+list.length);refreshArrows();
   $('saveImage').disabled=$('showPast').disabled=true;$('archiveLens').hidden=true;
   put('sheetState','读取中…');radio('[data-shot]','shot',angle);
   try{
    const f=cache.get(item.tick)||await get('plate?tick='+item.tick);
    if(token!==job||!$('sheet'))return;
    if(!cache.has(item.tick)&&cache.size>=15)cache.delete(cache.keys().next().value);
    cache.set(item.tick,f);
    if(!await draw($('sheet'),f,angle,camera,token))return;
    current=f;put('sheetDate',date(f.at)+'　'+hour(f.at)+' · '+f.stageLabel);
    put('sheetState','树高 '+f.height+' cm　·　根深 '+f.root.toFixed(2)+' cm　·　表层含水 '+f.water+'%'+(f.visitor?'　·　'+f.visitor+'来过':''));
    $('archiveLens').hidden=!(f.visitor||f.moss>.12);
    $('archiveLens').textContent='近看'+(f.visitor||'苔藓');
    $('saveImage').disabled=$('showPast').disabled=false
   }catch{if(token===job&&$('sheetState')){halt();put('sheetState','这一天暂时读取失败，重新选择日期即可重试。')}}
  }
  all('[data-shot]').forEach(b=>b.onclick=()=>{halt();angle=b.dataset.shot;frame()});
  $('archiveLens').onclick=()=>{halt();if(current)lens.open(null,current)};
  $('saveImage').onclick=()=>{
    halt();if(!current)return;
    const a=document.createElement('a');a.href=$('sheet').toDataURL('image/jpeg',.94);
    a.download='乌桕-'+date(current.at)+(angle==='tree'?'-树下':'-土里')+'.jpg';a.click()
  };
  $('showPast').onclick=()=>{halt();if(current){close();compare(current,angle)}};
  hookSlide(frame);frame()
 }
 function laboratory(){
  if(!main())return;
  start('平行春天','<div class="notetop"><div class="choices"><button data-origin="spring">七日雨</button><button data-origin="clone">复制主树</button></div>'+angleButtons()+'</div>'+
  '<p id="premise" class="labintro"></p><div class="duet">'+['甲 · 首日下完','乙 · 七天均分'].map((name,j)=>'<section><div class="windowwood"><canvas width="980" height="410" id="twin'+j+'" aria-label="'+name+'"></canvas><span id="tag'+j+'">'+name+'</span></div><div id="observation'+j+'" class="observation"></div></section>').join('')+'</div>'+
  slider(0,21,21)+'<p id="result" role="status"></p>'+
  '<div class="labrules"><label>首周总雨量<select id="mm"><option value="0">0 mm</option><option value="14">14 mm</option><option value="35" selected>35 mm</option><option value="70">70 mm</option><option value="105">105 mm</option></select></label>'+
  '<label>乙的降雨安排<select id="timing"><option value="daily">七天均分</option><option value="late">第七天下完</option><option value="early">首日下完</option></select></label>'+
  '<label id="duration" hidden>推演跨度<select id="days"><option value="21">21 天</option><option value="90">90 天</option><option value="365">365 天</option></select></label></div>'+
  '<details id="climateTune"><summary>调整乙的气温与云量</summary><div class="labrules">'+
  '<label>相对甲的气温<select id="shift">'+[-6,-3,0,3,6].map(n=>'<option '+(n===0?'selected':'')+' value="'+n+'">'+(n>0?'+':'')+n+' °C</option>').join('')+'</select></label>'+
  '<label>额外云量<select id="shade"><option value="0">0</option><option value="20">20 个百分点</option><option value="45">45 个百分点</option></select></label></div></details>'+
  '<p class="small" id="labFoot"></p><div class="links"><button id="again">恢复初始条件</button><button id="latest" hidden>重新复制主树</button></div>');
  let kind='spring',angle='soil',startTree,seek;
  const drawPair=async()=>{
    if(!seek)return;
    const token=++job,day=+$('folio').value;refreshArrows();put('counter','第 '+day+' 天');
    radio('[data-shot]','shot',angle);
    put('tag1','乙 · '+$('timing').selectedOptions[0].textContent);
    $('twin1').setAttribute('aria-label',$('tag1').textContent);
    const frames=seek(day),ref=camera(frames);
    const painted=await Promise.all(frames.map((f,j)=>draw($('twin'+j),f,angle,ref,token)));
    if(painted.some(ok=>!ok)||job!==token)return;
    const [a,b]=frames;
    for(const [j,f] of frames.entries()){
     $('observation'+j).innerHTML='<b>'+f.stageLabel+'</b><span>根深 '+f.root.toFixed(2)+' cm</span><span>表层 '+f.water+'%</span><span>树高 '+f.height+' cm</span><span>累计雨量 '+f.rainTotal+' mm</span>'
    }
    const delta=(n,unit)=>Math.abs(n)<.005?'相同':(n>0?'多 ':'少 ')+Math.abs(n).toFixed(2)+' '+unit;
    const story=!day?'两份副本从同一刻出发。':a.stage!==b.stage?'甲处在「'+a.stageLabel+'」阶段，乙处在「'+b.stageLabel+'」阶段。':
      '乙与甲相比，根深'+delta(b.root-a.root,'cm')+'，树高'+delta(b.height-a.height,'cm')+'。';
    const first=f=>f.milestones.find(e=>e.title==='幼芽破土');
    put('result',story+(first(a)||first(b)?' 破土日　甲 '+(first(a)?.sim||'未破土')+' · 乙 '+(first(b)?.sim||'未破土'):''))
  };
  function prepare(){
    halt();if(!startTree)return;
    const spring=kind==='spring',days=spring?21:+$('days').value;
    if(+$('folio').max!==days){$('folio').max=days;$('folio').value=days}
    $('duration').hidden=$('latest').hidden=spring;
    $('labFoot').textContent=(spring?'假设春季气温 19 ± 5 °C，云量 28%，风速 10 km/h。':'基于主树副本和季节估算，第 22 天起恢复相同的季节降雨。')+'第 8 至 21 天均无雨。模型推演不写入主树。';
    put('premise',spring?'同一粒乌桕种子的两个副本，从 3 月 1 日开始。两边首周总雨量相同。':'复制于 '+date(startTree.createdMs+startTree.tick*3600000)+' '+hour(startTree.createdMs+startTree.tick*3600000)+'。比较未来不同天气下的两棵树。');
    seek=T.run(startTree,{days,mm:+$('mm').value,shift:+$('shift').value,shade:+$('shade').value,rain:$('timing').value,spring});
    drawPair()
  }
  async function origin(newKind){
    const pending=++request;job++;halt();kind=newKind;
    const spr=kind==='spring';startTree=seek=null;
    radio('[data-origin]','origin',kind);
    $('latest').hidden=spr;$('duration').hidden=spr;
    for(const id of ['movie','folio','prevDay','nextDay'])$(id).disabled=true;
    for(const id of ['twin0','twin1'])$(id).style.visibility='hidden';
    for(const id of ['result','observation0','observation1'])put(id,'');
    put('premise','正在复制主树的土壤、树形和生长记录…');
    try{
      const source=spr?T.spring():await get('copy');
      if(pending!==request||!$('premise'))return;
      startTree=source;
      angle=source.branches.length?'tree':'soil';
      for(const id of ['twin0','twin1'])$(id).style.visibility='visible';
      $('days').value=spr?21:365;$('folio').value=$('folio').max;prepare()
    }catch{if(pending===request&&$('premise'))put('premise','未能读取主树，点「重新复制主树」再试。')}
  }
  all('[data-shot]').forEach(b=>b.onclick=()=>{halt();angle=b.dataset.shot;drawPair()});
  all('[data-origin]').forEach(b=>b.onclick=()=>origin(b.dataset.origin));
  for(const id of ['mm','timing','shift','shade','days'])$(id).onchange=prepare;
  $('again').onclick=()=>{$('mm').value=35;$('timing').value='daily';$('shift').value=$('shade').value=0;$('days').value=kind==='spring'?21:365;$('folio').value=$('folio').max;prepare()};
  $('latest').onclick=()=>origin('clone');
  hookSlide(drawPair);origin('spring')
 }
 return {archive,laboratory}
};
