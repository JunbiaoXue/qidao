(()=>{
'use strict';
const E=window.Yimu,P=window.YimuPaint,$=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s)),
    put=(id,t)=>$(id).textContent=t,show=(id,on)=>$(id).hidden=!on,DAY=86400000;
const tempo=window.TreeTempo,seasons=window.YimuSeasons,leafRoom=window.TreeBough;
const ctx=$('view').getContext('2d'),oldCtx=$('before').getContext('2d'),fx=$('motion').getContext('2d');
const esc=str=>String(str).replace(/[&<>"']/g,m=>({'&':'&amp;','>':'&gt;','<':'&lt;','"':'&quot;',"'":'&#39;'}[m]));
const dayText=t=>E.cal(t).date.replaceAll('-','.'),pad=n=>('0'+n).slice(-2),field=(a,b)=>'<div>'+a+'<b>'+esc(b)+'</b></div>';
let response=null,mode='live',angle='tree',v=null,selected=0,marks=null,weather=null,moving=!matchMedia('(prefers-reduced-motion: reduce)').matches,
    flash=0,session=0,compareId=0,timer=null,toastTimer=0,preview=null,previewFirst=null,painting=false,lastRequest=0;
function toast(msg){clearTimeout(toastTimer);put('toast',msg);show('toast',true);toastTimer=setTimeout(()=>show('toast',false),4100)}
function halt(){clearInterval(timer);timer=null;put('play','▶ 播放')}
function open(title,html){
  halt();put('modalTitle',title);$('content').innerHTML=html;
  if(!$('modal').open)$('modal').showModal();
  $('modal').scrollTop=0;
}
function close(){$('modal').close()}
$('dismiss').onclick=close;$('modal').onclick=e=>{if(e.target===$('modal')){const q=$('modal').getBoundingClientRect();if(e.clientX<q.left||e.clientX>q.right||e.clientY<q.top||e.clientY>q.bottom)close()}};
function active(selector,val,attr){all(selector).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[attr]===val)))}
function hideCompare(){compareId++;show('before',false);show('divide',false);show('sliding',false);put('compare','同机位对照');hotspots()}
$('closeCompare').onclick=hideCompare;
function mapping(){
  const box=$('land').getBoundingClientRect(),k=Math.max(box.width/980,box.height/410);
  return {k,dx:(box.width-980*k)*.43,dy:(box.height-410*k)/2,box}
}
function hotspots(){
  if(!marks)return;
  show('lensHere',!!v?.visitor&&!marks.soil&&$('before').hidden);
  if(v?.visitor)put('hereName','近看'+v.visitor);
  const {k,dx,dy,box}=mapping(),tower=$('tower'),h=$('honey'),tip=marks.honey;
  const x=dx+819*k;
  show('tower',!marks.soil&&!marks.close&&x<box.width-10&&$('before').hidden);
  tower.style.left=x-22+'px';tower.style.width='45px';tower.style.top=dy+177*k+'px';tower.style.height=70*k+'px';
  show('honey',!!tip&&mode==='canopy'&&!marks.soil&&v.leaf>.62&&v.red<.5&&$('before').hidden);
  if(tip){h.style.left=dx+tip.x*k+'px';h.style.top=dy+tip.y*k+'px'}
}
function resolution(){
 const {k}=mapping(),ratio=Math.min(3,Math.max(1.5,Math.ceil(k*(devicePixelRatio||1)*4)/4));
 if($('view').width===Math.round(980*ratio)){hotspots();return}
 const overlay=!$('before').hidden;
 for(const target of [$('view'),$('before'),$('motion')]){
  const keep=overlay&&target===$('before')?document.createElement('canvas'):null;
  if(keep){keep.width=target.width;keep.height=target.height;keep.getContext('2d').drawImage(target,0,0)}
  target.width=Math.round(980*ratio);target.height=Math.round(410*ratio);
  if(keep)target.getContext('2d').drawImage(keep,0,0,target.width,target.height)
 }
 if(v)paint();
}
new ResizeObserver(resolution).observe($('land'));
function animButton(){put('animate',moving?'Ⅱ':'▶');let a=moving?'暂停风景':'播放风景';$('animate').title=a;$('animate').setAttribute('aria-label',a)}
$('animate').onclick=()=>{moving=!moving;animButton();if(!moving)fx.clearRect(0,0,980,410)};
animButton();let last=0;
function animate(t){
  requestAnimationFrame(animate);
  if((moving||flash>t)&&!document.hidden&&!$('lens').open&&!$('modal').open&&!$('leafRoom').open&&$('before').hidden&&t-last>55){
    if(moving&&!painting)marks?.wind?.(t/1000,weather);
    P.motion(fx,marks,t/1000,weather,flash-t);last=t;
    if(!moving&&flash<=t+61)fx.clearRect(0,0,980,410)
  }
}
requestAnimationFrame(animate);
$('tower').onclick=()=>{flash=performance.now()+5200;toast(marks.night?'远处的灯扫过水面，像是回了一封信。':'那边的守塔人看见你了。')};
$('honey').onclick=()=>open('叶柄旁的一滴蜜','<p>一只小虫啃过嫩叶，叶柄旁的花外蜜腺可能分泌糖液。树下的工蚁要走多远才能找到它？</p><p>「树下」是独立推演，观察两种生物相遇的可能，不写入主树和主巢。</p><a class="primary" href="../ants/?grove=1">沿蜜滴去树下 ↗</a>');
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if($('scene').requestFullscreen)await $('scene').requestFullscreen();else throw Error()}catch{$('scene').classList.toggle('wide')}};
function birthClock(x){
  const n=Math.floor((x.at-x.createdMs)/3600000);
  return n<24?'落种 '+Math.max(0,n)+' 小时':'落种 '+Math.floor(n/24)+' 天'
}
function skyAt(state){
  return state.weather||(state.view.climate?{...state.view.climate,estimate:true}:null)
}
const goals={root:'胚根出现',sprout:'幼芽破土',month:'再长 30 天',year:'再长 365 天',dead:'生长结束'};
const speedText=n=>n.toLocaleString('zh-CN')+'×';
const accelerated=()=>mode==='live'&&response.speed>1;
const daylight=()=>accelerated()&&response.speed>=8640;
let syncedAt=performance.now();
function clockText(){
 if(!v||mode!=='live'||document.hidden)return;
 // The hourly model stores its creation minute. The fractional part of the
 // clock carries the time since that state across slow and fast views.
 const extra=response.speed<8640?Math.min(22000,performance.now()-syncedAt)*response.speed:0;
 const at=v.at+response.portion*3600000+extra;
 const text=dayText(at)+'　'+pad(E.cal(at).hour)+':'+pad(new Date(at).getUTCMinutes())+'　'+v.stageLabel;
 if($('date').textContent!==text)put('date',text)
}
setInterval(clockText,1000);
function paceInfo(){
 const live=mode==='live',fast=accelerated();
 show('pace',live);
 show('resume',fast&&response.admin);
 put('ratio',fast?speedText(response.speed):'生长倍速  1×');
 $('speed').title=tempo.label(response.speed)+' · '+(response.run?'到'+goals[response.run.goal]+'时恢复 1×':'设置主树生长倍速');
 $('speed').setAttribute('aria-label','生长倍速 '+speedText(response.speed));
 $('pace').classList.toggle('active',fast)
}
let updating=false;
async function changeSpeed(value,goal){
 if(updating||!response?.admin||mode!=='live')return;
 updating=true;lastRequest++;
 const send=$('confirmPace');if(send)send.disabled=true;
 $('resume').disabled=true;
 try{
  const res=await fetch('./api/control',{method:'POST',headers:{'Content-Type':'application/json','X-EvoWorld':'1'},body:JSON.stringify({action:'speed',value,goal}),signal:AbortSignal.timeout(9500)});
  if(!res.ok)throw Error();
  response=await res.json();syncedAt=performance.now();
  if(send?.isConnected)close();
  if(mode==='live'){hideCompare();v=response.view;weather=skyAt(response);await paint()}
  toast(value===1?'已恢复 1×，从当前日期继续生长。':tempo.label(value)+'，'+goals[goal]+'后恢复 1×。')
 }catch{
  const msg='未能同步倍速，请检查权限或重新选择终点。';
  if($('rateNote'))put('rateNote',msg);else toast(msg)
 }finally{updating=false;$('resume').disabled=false;if(send)send.disabled=false;schedule(250)}
}
$('resume').onclick=()=>changeSpeed(1);
$('speed').onclick=()=>{
 if(!response||mode!=='live')return;
 const {speed,run,admin}=response;
 const options=['root','sprout','month','year'].filter(k=>k==='root'?v.stage==='seed':k==='sprout'?!v.branches.length:true);
 if(!admin||v.stage==='dead'){
  open('主树生长倍速','<h3>'+speedText(speed)+'　'+tempo.label(speed)+'</h3><p>'+(v.stage==='dead'?'这棵树已停止生长，可以在「每日一影」里重看。':'这棵树由全岛共享，只有管理员可以改变生长速度。'+(run?'本次加速将在「'+goals[run.goal]+'」后恢复 1×。':'')+'在「试过一年」和「成年四季」里，你可以自由调整播放速度。')+'</p>');return
 }
 const initial=run?.goal||(v.branches.length?'month':'sprout');
 let value=speed;
 open('主树生长倍速','<p class="rateIntro">全岛共享这棵乌桕。生长日期只向前走，恢复 1× 会从新日期继续。</p>'+
  '<div class="rates">'+tempo.rates.map(n=>'<button data-rate="'+n+'" aria-pressed="'+(n===speed)+'"><strong>'+speedText(n)+'</strong><span>'+tempo.label(n)+'</span></button>').join('')+
  '</div><div id="limit"><label for="endAt">什么时候恢复 1×</label><select id="endAt">'+options.map(g=>'<option value="'+g+'" '+(g===initial?'selected':'')+'>'+goals[g]+'</option>').join('')+'</select></div>'+
  '<p id="rateNote" class="small" role="status"></p><button class="primary" id="confirmPace">开始加速</button>');
 const intent=()=>{
  const g=$('endAt').value,unchanged=value===speed&&(value===1||g===run?.goal);
  show('limit',value>1);
  put('rateNote',value===1?(response.simulated?'日期已领先现实，气温与降雨按季节估算。':'当前按上海时间生长，使用浦东天气。'):
    '关闭页面后仍继续生长，天气按季节估算。'+((g==='sprout'||g==='root')?'如未等到，满 365 天自动恢复。':'')+(value>=8640?'快速生长时画面保留日光，昼夜照常计算。':''));
  put('confirmPace',unchanged?'完成':value===1?'恢复 1×':'开始 '+speedText(value)+' 生长');
  $('confirmPace').onclick=()=>unchanged?close():changeSpeed(value,g)
 };
 for(const el of all('[data-rate]'))el.onclick=()=>{value=Number(el.dataset.rate);active('[data-rate]',String(value),'rate');intent()};
 $('endAt').onchange=intent;intent()
};
function info(){
  const main=mode==='live',c=E.cal(v.at),condition=weather?.condition||((weather?.rainMM||0)>.1?'下雨':(weather?.cloud||0)>60?'多云':'晴间多云');
  paceInfo();show('rename',main&&response.admin);show('preview',!main);active('[data-mode]',mode,'mode');active('[data-angle]',angle,'angle');
  put('leafHint',v.leaves?'转动叶片 · 试试滴水':'叶片图鉴 · 试试滴水');
  put('guest',v.visitor?v.visitor+'来访':v.moss>.12?'苔丛手镜':'打开枝头手镜');
  put('title',v.name==='乌桕'?'岸边的乌桕':v.name);
  $('land').dataset.angle=angle;
  if(main)clockText();else put('date','推演　'+c.m+' 月 '+c.day+' 日　'+v.stageLabel);
  put('era','乌桕　/　Triadica sebifera');
  put('macro',v.branches.length?'枝头':'种皮');put('follow',v.branches.length?'枝条档案':'查看种子');
  const tag=main?(response.simulated?'生长历':'上海时间')+'　·　'+birthClock(v)+(accelerated()?'　·　'+tempo.label(response.speed):''):mode==='year'?'种子的第一年　·　模拟第 '+(c.doy)+' 天':'成年推演　·　第 '+v.seasons+' 个生长季';
  const goal=main&&response.run?response.run.goal:'';
  const end=goal==='month'||goal==='year'?'剩 '+Math.ceil((response.run.until-response.tick)/24)+' 天':goals[goal];
  put('label',tag+(goal?'　·　'+end+(goal==='month'||goal==='year'?'':'后恢复 1×'):''));
  show('clockMark',angle!=='tree'||!v.branches.length||daylight());
  put('clockMark',angle==='soil'?'土层剖面 · 示意':angle==='close'?(v.branches.length?'枝头近景':'种皮近景'):daylight()?'日光观察':v.stage==='seed'?'种子放大观察':'胚根放大观察');
  let h=v.stageLabel,text=v.caption;
  if(v.stage==='seed'){h=c.m===12||c.m<3?'在泥土里等一个春天':'等待种皮开裂';text='一粒乌桕种子落在水边。土壤湿度、回暖积温和昼夜温差都会改变它破土的时机。'+(main?(accelerated()?'适宜条件已积累 '+Math.floor(v.phase*100)+'%。':response.admin?'点画面右下角的「生长倍速」，可以直接等到幼芽破土。':'点「试过一年」可以提前看看春天。'):'适宜条件已积累 '+Math.floor(v.phase*100)+'%。')}
  if(v.stage==='root'){h='胚根先醒了';text='种皮已经裂开，长约 '+v.root.toFixed(1)+' 厘米的胚根在寻找水分。幼芽还没有见到阳光。'}
  if(v.stage==='tree'){h=v.born&&v.at-v.born<DAY?'幼芽刚刚破土':v.visitor?v.visitor+'来访':v.seeds?'枝头的白籽':v.flowers?'一串细小的花':v.fruit?'树梢结了青果':v.leaf<.05?'叶落之后':v.red>.15?'叶子开始变色':v.seasons===1?'幼苗迎着光长大':'新叶在枝头铺开';
    text=v.born&&v.at-v.born<DAY?'种皮留在泥土里。两片子叶刚露头，第一批真叶还在等阳光。':v.visitor==='食叶幼虫'?'第 '+v.perch+' 号枝条上少了一片叶。食叶幼虫在这里留下一处缺口。':v.visitor&&v.visitor!=='访花蜂'?'一只'+v.visitor+'带走了一粒乌桕籽。枝头还剩 '+v.seeds+' 粒，种子飞向了视野之外。':v.seeds?'黑色蒴果裂开后，枝头留下 '+v.seeds+' 粒包着白色蜡层的种子。':v.flowers?'枝头有 '+v.flowers+' 串花序。访花昆虫、雨水和树的储备都会影响结果。':v.fruit?'有 '+v.fruit+' 枚果实在枝梢继续生长。':v.caption;
    text+=(mode==='canopy'&&v.leaf>.62&&v.red<.5&&angle!=='soil'?' 叶柄旁亮着一滴蜜，试着碰一下。':' 点一下树枝，可以查看它从哪里长出来。');
  }
  if(angle==='soil'){h='雨水去了哪里';text='表层存水 '+v.top+' 毫米，深层存水 '+v.lower+' 毫米。'+(v.root>0?'根系向下延伸约 '+v.root.toFixed(1)+' 厘米。':'种皮还没裂开，水分会影响胚根出现的时机。')+' 点剖面查看水的去向，细根形状为示意。'}
  put('headline',h);put('caption',text);
  put('meteo',weather?(weather.estimate?'季节估算　':'上海 · 浦东　')+Number(weather.temp).toFixed(1)+' °C　'+condition:'上海 · 浦东　等候天气更新');
  const arr=[['表层含水',v.water,'%'],v.branches.length?['树高',v.height>=100?(v.height/100).toFixed(2):v.height,v.height>=100?'m':'cm']:['胚根',v.root.toFixed(1),'cm'],v.branches.length?['叶片',v.leaves,'片']:['种子储备',v.carbon.toFixed(1),'单位']];
  $('stats').innerHTML=arr.map(a=>'<div><dt>'+a[0]+'</dt><dd>'+a[1]+' <small>'+a[2]+'</small></dd></div>').join('');
  put('source',main?(response.simulated?'生长历 · 按季节估算天气':weather&&!weather.estimate?'Open-Meteo · 浦东网格天气':'暂无实时天气 · 断档按季节估算')+'　每小时结算'+(v.estimated?' · 累计估算 '+v.estimated+' 小时':''):'季节气候估算 · 独立副本不写入主树');
  if(!main){put('simLabel',mode==='year'?'试过一年':'成年四季');put('simDate',c.m+' 月 '+c.day+' 日');all('#months button').forEach((b,i)=>b.classList.toggle('now',c.m===i+1))}
}
async function paint(){
  if(!v||wantSeason)return;info();const uid=++session;painting=true;
  const bg=await P.sky(P.season(v),!daylight()&&P.night(v));if(uid!==session)return;
  marks=P.draw(ctx,v,angle,selected,weather,bg,null,true);marks.at=v.at;hotspots();painting=false;
}
let wantSeason='',chooseBranch=true;
function frameTip(){
  if(!v.branches.length)return 0;
  const tips=v.branches.filter(b=>!b.children&&!b.off&&b.len>1);
  const withFruit=(v.flowers||v.seeds||v.fruit)&&tips.length?tips[1%tips.length]:null;
  return (v.branches.find(b=>v.visitor&&b.i===v.perch&&!b.off)||withFruit||v.branches.findLast(x=>!x.off))?.i||0
}
function revealScene(){
  const panel=$('scene');
  if(panel.getBoundingClientRect().top<-10)panel.scrollIntoView({block:'start',behavior:moving?'smooth':'instant'})
}
function setDate(row){
  halt();hideCompare();angle=row.angle;selected=row.branch;chooseBranch=true;
  $('month').value=row.day;seek();revealScene()
}
function setMarkers(){
  for(const el of all('#momentsInYear [data-moment]')){
    if(+el.dataset.moment===+$('month').value)el.setAttribute('aria-current','date');
    else el.removeAttribute('aria-current')
  }
}
function collectMarkers(first,days){
  const bar=$('momentsInYear');
  bar.hidden=true;bar.replaceChildren();show('saveYear',false);
  seasons.collect(first,mode,days,rows=>{
    if(mode==='live'||previewFirst!==first)return;
    for(const row of rows){
      const el=document.createElement('button'),date=document.createElement('time');
      el.textContent=row.title;el.dataset.key=row.key;el.dataset.moment=row.day;
      el.setAttribute('aria-label',row.title+'，'+row.label);
      date.textContent=row.label;date.dateTime=row.date;el.append(date);
      el.onclick=()=>setDate(row);bar.append(el)
    }
    bar.hidden=!rows.length;show('saveYear',!!rows.length);
    $('saveYear').onclick=()=>printYear(first,mode,rows);
    if(wantSeason){
      const chosen=rows.find(row=>row.key===wantSeason);wantSeason='';
      if(chosen)setDate(chosen);
      else{seek();toast('这棵乌桕的推演里没有出现这一幕。可以选另一天。')}
    }
    setMarkers()
  })
}
async function printYear(first,mode,rows){
  const heading=YimuPrint.names[mode];
  open(heading,'<p id="printMsg" role="status">正在绘制四季图版…</p><progress id="printProgress" max="'+rows.length+'"></progress>');
  const bar=$('printProgress'),active=()=>$('modal').open&&bar.isConnected;
  try{
    const job=await YimuPrint.sheet(first,mode,rows,async(i,n)=>{
      if(!active())return false;
      bar.value=i;put('printMsg','正在绘制第 '+(i+1)+' 幅，共 '+n+' 幅。');
      await new Promise(go=>setTimeout(go,20));return active()
    });
    if(!job||!active())return;
    bar.value=rows.length;put('printMsg','正在装裱图版…');
    const blob=await new Promise(go=>job.image.toBlob(go,'image/jpeg',.96));
    if(!active())return;
    if(!blob)throw Error();
    const url=URL.createObjectURL(blob),filename=job.name+'.jpg';
    open(heading,'<img id="printPreview" alt="乌桕的独立推演四季图版"><a class="primary" id="printDownload">保存图版 · '+job.image.width+' × '+job.image.height+'</a>');
    const reader=new FileReader(),img=$('printPreview');
    reader.onload=()=>{if(img.isConnected)img.src=reader.result};
    reader.readAsDataURL(blob);
    $('printDownload').href=url;$('printDownload').download=filename;
    job.image.width=job.image.height=1;
    $('modal').addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(url),2000),{once:true})
  }catch{if(active())open(heading,'<p>这次未能画完，请关闭后重试。也可以点「留影」单独保存这一天。</p>')}
}
function makePreview(chosenYear){
  let year=E.cal(response.createdMs).y;
  while(E.cal(Date.UTC(year,11,31,4)).doy!==365)year++;
  const start=chosenYear||(mode==='year'?year:year+7);
  let w=E.create(response.view.seed,Date.UTC(year,0,1,4));
  if(start!==year)E.advance(w,(Date.UTC(start,0,1,4)-w.createdMs)/DAY*24,null);
  w.name=response.view.name;previewFirst=structuredClone(w);preview=w;
  const days=E.cal(Date.UTC(start,11,31,4)).doy;
  $('month').max=days-1;
  $('months').innerHTML=Array.from({length:12},(_,m)=>'<button data-day="'+(E.cal(Date.UTC(start,m,m===11?21:15,4)).doy-1)+'">'+(m+1)+'月</button>').join('');
  all('#months button').forEach(b=>b.onclick=()=>{halt();$('month').value=b.dataset.day;seek();revealScene()});
  collectMarkers(previewFirst,days);
}
function seek(){
  wantSeason='';setMarkers();hideCompare();
  let target=previewFirst.tick+Number($('month').value)*24;
  if(target<preview.tick)preview=structuredClone(previewFirst);
  E.advance(preview,target-preview.tick,null);
  v=E.view(preview);weather=v.climate||E.weatherAt(preview,v.at);
  if(!v.branches.find(b=>b.i===selected&&!b.off)){selected=0;chooseBranch=true}
  if(chooseBranch)selected=angle==='close'?frameTip():0;
  paint()
}
$('month').oninput=()=>{halt();seek()};
let playRate=1;
$('playRate').onclick=()=>{playRate=playRate===4?1:playRate*2;put('playRate',playRate+'×')};
$('play').onclick=()=>{
  if(timer){halt();return}
  if(+$('month').value>=+$('month').max){$('month').value=0;seek()}
  put('play','Ⅱ 暂停');
  timer=setInterval(()=>{if(document.hidden)return;$('month').value=+$('month').value+2*playRate;seek();if(+$('month').value>=+$('month').max)halt()},330)
};
function switchMode(next,season=''){
  if(!response)return;halt();hideCompare();seasons.stop();wantSeason=season;chooseBranch=true;
  mode=next;schedule(300);selected=0;angle='tree';
  if(mode==='live'){v=response.view;weather=skyAt(response);preview=previewFirst=null;paint();if(!updating)load()}
  else{
    $('month').value=mode==='year'?158:313;
    if(season){put('date','正在查找这一天…');active('[data-mode]',mode,'mode')}
    makePreview();if(!season)seek()
  }
}
all('[data-mode]').forEach(b=>b.onclick=()=>switchMode(b.dataset.mode));
all('[data-angle]').forEach(b=>b.onclick=()=>{
  if(!v)return;wantSeason='';hideCompare();angle=b.dataset.angle;
  if(angle==='close'&&(!selected||chooseBranch))selected=frameTip();
  else if(chooseBranch)selected=0;
  paint()
});
$('split').oninput=()=>{$('before').style.clipPath='inset(0 '+(100-+$('split').value)+'% 0 0)';$('divide').style.left=$('split').value+'%'};
function showCompare(lbl){
  show('before',true);show('sliding',true);show('divide',true);show('honey',false);show('lensHere',false);show('tower',false);put('earlier',lbl);
  fx.save();fx.resetTransform();fx.clearRect(0,0,fx.canvas.width,fx.canvas.height);fx.restore();
  put('compare','收起对照');$('split').value=49;$('split').oninput()
}
$('compare').onclick=async()=>{
  if(!v)return;halt();
  if(!$('before').hidden){hideCompare();hotspots();return}
  const uid=++compareId;
  let f=v.frames.find(x=>x.at<=v.at-55*DAY)||v.frames.at(-1),label='左 · '+dayText(f.at);
  if(mode==='live'&&v.tick<24*25){
    const w=E.create(v.seed,v.createdMs);E.advance(w,24*365,null);f=E.frame(w);label='左 · 一年后推演'
  }else if(mode!=='live')label='左 · '+E.cal(f.at).m+' 月 '+E.cal(f.at).day+' 日';
  const bg=await P.sky(P.season(f),P.night(f));if(uid!==compareId)return;
  P.draw(oldCtx,f,angle,selected,null,bg,marks?.camera);showCompare(label)
};
function inspectLeaf({choice,branch,lens,lamp,specimen}={}){
  halt();
  const frame=marks?.at===v?.at&&!painting?marks:null;
  leafRoom.open(leafRoom.capture({view:v,marks:frame,mode,choice,branch,lens,lamp,specimen}))
}
$('leafZoom').onclick=()=>inspectLeaf({branch:angle==='close'?selected:0});
function branchPanel(i,choice=null){
  halt();if(!v)return;
  if(!v.branches.length){
    open('种子档案','<p>乌桕　<i>Triadica sebifera</i></p><div class="pair">'+field('落种日',dayText(v.createdMs))+field('阶段',v.stageLabel)+field('表层存水',v.top+' / 35 mm')+field('种子储备',v.carbon+' 单位')+'</div><p>'+(v.stage==='dead'?'这粒种子的记录已封存。':v.stage==='seed'?'适宜条件已积累约 '+Math.floor(v.phase*100)+'%。湿润的土壤和回暖带来的昼夜温差有助于推进进度。积累比例表示模型进度，并非发芽概率。':'胚根先伸向土中。种子的储备还要支持幼芽破土。')+'</p><button id="rootView" class="primary">看看土里</button>');
    $('rootView').onclick=()=>{close();document.querySelector('[data-angle="soil"]').click()};return
  }
  const b=v.branches.find(z=>z.i===i)||v.branches[0];selected=b.i;chooseBranch=false;hideCompare();paint();
  const ids=v.branches.filter(z=>z.parent===b.i);
  open('枝条档案','<select id="shoot" aria-label="切换枝条">'+v.branches.map(z=>'<option value="'+z.i+'" '+(z.i===b.i?'selected':'')+'>第 '+z.i+' 号 · '+(z.off?'已折断':z.parent?'从 '+z.parent+' 号枝长出':'主干')+'</option>').join('')+'</select><div class="pair">'+field('长出日期',dayText(b.birth))+field('枝长',b.len.toFixed(1)+' cm')+field('相对受光',Math.round(b.light*100)+'%')+field('枝上叶片',b.n+' 片')+'</div><p>'+(b.off?'这根枝在 '+dayText(b.crack)+' 断裂，保留折断前的枝长。':ids.length?'从这根枝条上长出了 '+ids.length+' 根新枝。':'这是末端的枝梢。')+'</p><div class="links"><button id="near">移到枝头</button><button id="fav"></button></div>');
  if(!b.off&&b.n>0){
    const examine=document.createElement('button');
    examine.type='button';
    examine.textContent=choice?'近看第 '+(choice.index+1)+' 片叶':'近看叶片';
    examine.onclick=()=>{
      close();
      inspectLeaf({branch:b.i,choice})
    };
    $('near').after(examine)
  }
  const route=[];let ancestor=b;
  while(ancestor&&route.length<=v.branches.length){route.unshift(ancestor);ancestor=v.branches.find(z=>z.i===ancestor.parent)}
  const node=z=>'<button data-reach="'+z.i+'" '+(b===z?'aria-current="step"':'')+'>#'+z.i+(z.off?' · 折':'')+'</button>';
  $('shoot').insertAdjacentHTML('afterend','<div class="eyebrow">从主干到这根枝</div><div class="kinwood">'+route.map(node).join('<span>›</span>')+'</div>'+
    (ids.length?'<div class="eyebrow">子枝</div><div class="kinwood">'+ids.map(node).join('')+'</div>':'')+
    (b.bites?'<p>曾有幼虫在这根枝上取食 '+b.bites+' 次。</p>':''));
  for(const el of all('[data-reach]'))el.onclick=()=>branchPanel(+el.dataset.reach);
  if(marks.clusters?.some(o=>o.i===b.i)){
    $('shoot').insertAdjacentHTML('beforebegin','<p class="small">'+(v.flowers?'枝梢开着一串小花。':v.fruit?'枝梢挂着尚未开裂的青果。':'蒴果裂开了。种子外面裹着一层白色的蜡。')+'</p>')
  }
  $('shoot').onchange=()=>branchPanel(+$('shoot').value);
  $('near').onclick=()=>{angle='close';close();paint()};
  const key='onewood-pin-'+response.createdMs+'-'+mode;
  if(mode==='live'){cloudPin(b,key);return}
  const label=()=>{try{put('fav',+localStorage.getItem(key)===b.i?'取消本机标记':'在本机标记')}catch{put('fav','在本机标记')}};label();
  $('fav').onclick=()=>{try{if(+localStorage.getItem(key)===b.i)localStorage.removeItem(key);else localStorage.setItem(key,String(b.i));label()}catch{put('fav','浏览器未开放储存')}}
}
async function cloudPin(b,key){
  const btn=$('fav'),target='branch:'+b.i;
  btn.disabled=true;btn.textContent='同步中…';
  try{
    const r=await fetch('/api/island',{cache:'no-store',signal:AbortSignal.timeout(8000)});
    if(!r.ok)throw Error();
    let on=(await r.json()).personal.following.some(f=>f.app==='tree'&&f.target===target);
    if(!btn.isConnected)return;
    const mark=()=>{btn.textContent=on?'取消栖岛关注':'在栖岛关注';btn.setAttribute('aria-pressed',String(on));btn.disabled=false};
    mark();
    btn.onclick=async()=>{
      btn.disabled=true;
      try{
        const res=await fetch('/api/island/personal',{method:'POST',headers:{'Content-Type':'application/json','X-Portal':'1'},
          body:JSON.stringify({op:'follow',app:'tree',target,on:!on}),signal:AbortSignal.timeout(12000)});
        if(!res.ok)throw Error();
        on=!on;mark();
        try{if(!on&&+localStorage.getItem(key)===b.i)localStorage.removeItem(key)}catch{}
      }catch{btn.textContent='同步失败，重试';btn.disabled=false}
    }
  }catch{btn.textContent='重新同步关注';btn.disabled=false;btn.onclick=()=>cloudPin(b,key)}
}
$('follow').onclick=()=>{let i=selected;try{i=i||Number(localStorage.getItem('onewood-pin-'+response.createdMs+'-'+mode))}catch{}branchPanel(i)};
$('view').onclick=e=>{
  if(!marks||!v||painting)return;const {box,dx,dy,k}=mapping(),x=(e.clientX-box.left-dx)/k,y=(e.clientY-box.top-dy)/k;
  if(!$('before').hidden&&e.clientX-box.left<box.width*Number($('split').value)*.01){
    toast('左侧是旧照。请点右侧画面查看现在的记录。');return
  }
  if(marks.soil){visits.soil();return}
  if(YimuPerch.hit(marks.perch,x,y,k)){lens.open();return}
  const cluster=marks.clusters?.findLast(p=>Math.hypot(p.x-x,p.y-y)<p.r+4/k);
  if(cluster){branchPanel(cluster.i);return}
  const blade=leafRoom.locate(marks.blades,x,y);
  if(blade){branchPanel(blade.branch,blade);return}
  let points=(marks.hits||marks.points).map(p=>{
    const dx=p.x-p.fromX,dy=p.y-p.fromY;
    const t=Math.max(0,Math.min(1,((x-p.fromX)*dx+(y-p.fromY)*dy)/(dx*dx+dy*dy||1)));
    return {i:p.i,d:Math.hypot(p.fromX+t*dx-x,p.fromY+t*dy-y)}
  }).sort((a,b)=>a.d-b.d);
  if(!points.length||points[0].d<38/k)branchPanel(points[0]?.i);
  else if(x>652&&y>258&&y<323)toast('风从江面吹来。');
};
function log(){
  if(!v)return;
  open('生长记录','<p class="small">'+(mode==='live'?'主树 · 生长历':'独立推演 · 假设气候')+'　最近 31 天</p><div class="pair">'+field('表层存水',v.top+' / 35 mm')+field('深层存水',v.lower+' / 120 mm')+field('相对储备',v.carbon+' 单位')+field('根系深度',v.root.toFixed(1)+' cm')+'</div>'+
    (v.log.length?'<table><thead><tr><th>日期</th><th>均温</th><th>降水</th><th>表层</th><th>储备</th></tr></thead><tbody>'+v.log.map(d=>'<tr><td>'+dayText(d.at-3600000).slice(5)+(d.est?' *':'')+'</td><td>'+d.t.toFixed(1)+'°</td><td>'+d.rain.toFixed(1)+'</td><td>'+d.water.toFixed(1)+'</td><td>'+d.carbon.toFixed(1)+'</td></tr>').join('')+'</tbody></table><p class="small">* 包含估算时段。降水与表层存水以毫米计。首日按落种后的时段统计。</p>':'<p>第一个自然日结束后，这里会出现第一行记录。</p>')+
    '<h3>这棵树的经历</h3>'+v.events.map(e=>'<article class="row"><time>'+dayText(e.at)+'</time>　<strong>'+esc(e.title)+'</strong><p>'+esc(e.detail)+'</p></article>').join(''))
}
$('checkLog').onclick=log;
function requestDB(){
  return new Promise((resolve,reject)=>{
    const r=indexedDB.open('qidao-wood-v1',1);
    r.onupgradeneeded=()=>r.result.createObjectStore('album',{keyPath:'id'});
    r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
  })
}
async function db(op,val){
  const store=await requestDB();try{return await new Promise((resolve,reject)=>{
    const txn=store.transaction('album',op==='getAll'?'readonly':'readwrite'),bucket=txn.objectStore('album'),r=op==='getAll'?bucket.getAll():bucket[op](val);
    txn.oncomplete=()=>resolve(r.result);txn.onabort=()=>reject(txn.error)
  })}finally{store.close()}
}
let storageStatus='仅存于本机此浏览器，同一浏览器的使用者可见。可将图片下载留存。';
function capture(pic){
  if(!v)return;halt();
  const item=pic||{id:Date.now(),world:response.createdMs,at:v.at,note:'',title:(mode==='live'?'主树':'推演')+' · '+(angle==='tree'?'树下':angle==='close'?'近景':'土里'),angle,data:$('view').toDataURL('image/jpeg',.91)};
  open(pic?'手记':'今日留影','<img id="capture" alt="同机位照片"><div class="line"><b>'+esc(item.title)+'</b><time>'+dayText(item.at)+'</time></div><textarea id="note" maxlength="450" placeholder="给未来的自己留一句话…" aria-label="照片手记"></textarea><div class="links"><button class="primary" id="save">保存手记</button><a id="download" download="一木-'+dayText(item.at)+'.jpg">下载照片</a></div><p id="hint" class="small">'+storageStatus+'</p>');
  $('capture').src=item.data;$('download').href=item.data;$('note').value=item.note;
  $('save').onclick=async()=>{item.note=$('note').value.trim();try{await db('put',item);close();toast('照片和手记已保存在这台设备上。')}catch{put('hint','未能写入浏览器，请下载照片后保留。')}}
}
$('photo').onclick=()=>{if(!painting)capture()};
async function album(){
  if(!v)return;
  open('我的手记','<p>'+storageStatus+'</p><div id="gallery">正在取回照片…</div>');
  let shots=[];try{shots=(await db('getAll')).filter(a=>a.world===response.createdMs&&/^data:image\/jpeg;base64,/.test(a.data)).reverse()}catch{put('gallery','浏览器没有开放本地储存。');return}
  if(!$('gallery'))return;
  if(!shots.length){$('gallery').innerHTML='<h3>第一张会拍在哪里？</h3><p>落种的土面、未来的树冠，或是藏在地下的根。此刻的景色会连同日期保存在这里。</p><button class="primary" id="first">留一张影</button>';$('first').onclick=()=>capture();return}
  $('gallery').innerHTML=shots.map((a,i)=>'<article class="row"><img loading="lazy" alt="照片 '+(i+1)+'"><time>'+dayText(a.at)+'</time>　<b>'+esc(a.title)+'</b><p>'+esc(a.note)+'</p><div class="links"><button data-edit="'+i+'">写手记</button><button data-overlay="'+i+'">与当前对照</button><button class="danger" data-remove="'+i+'">删除</button></div></article>').join('');
  all('#gallery img').forEach((img,i)=>img.src=shots[i].data);
  all('[data-edit]').forEach(b=>b.onclick=()=>capture(shots[+b.dataset.edit]));
  all('[data-remove]').forEach(b=>b.onclick=async()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='确认删除';return}await db('delete',shots[+b.dataset.remove].id);album()});
  all('[data-overlay]').forEach(b=>b.onclick=async()=>{
    const item=shots[+b.dataset.overlay],im=new Image();im.src=item.data;await im.decode();
    angle=item.angle;selected=0;close();await paint();oldCtx.setTransform(1,0,0,1,0,0);oldCtx.drawImage(im,0,0,oldCtx.canvas.width,oldCtx.canvas.height);showCompare('左 · '+dayText(item.at))
  })
}
$('journal').onclick=$('moments').onclick=album;
$('about').onclick=$('aboutFoot').onclick=()=>open('观察一棵乌桕','<h3>主树</h3><p>同一粒种子和所有人共享。默认按上海时间生长。每个生长小时结算土壤水分，每天结束后更新根、芽、叶和枝条。管理员可以从画面右下角调整倍速，选定终点后自动恢复 1×，也能随时提前结束。日期不会倒退，快进后的天气按季节估算。等候、落叶、死亡都属于这棵树的经历。</p><h3>试过一年 · 成年四季</h3><p>同一随机种子从一个完整公历年的元旦开始，在假设气候中推演。成年四季显示连续运行约七年后的下一年。拖动月份可以往返看各个阶段。推演与主树分开保存，关闭页面后副本重置。</p><h3>从树下到土里</h3><p>点树梢查看枝条档案。早期种子与幼苗会放大，树下机位随树高调整。土层剖面、细根路径、昆虫与风景为示意。同机位对照使用已存画面。主树落种不足 25 天时，先在左侧展示一年后的推演。拖动滑块比较两边。</p><h3>一叶之间</h3><p>点叶片进枝条档案，可以近看选中的那片叶。或直接从观察室打开「一叶之间」，在左上角换叶。拖动旋转，点击对焦，双击拉近。雨水、光线和访客动作仅在镜头内推演，图鉴中的访客不会写入主树。</p><h3>记录与数据</h3><p>取名会更改整座岛上这棵树的名字，只有管理员可以操作。「每日一影」在生长日的中午自动记录，整座岛共享。主树枝条可经栖岛账户跨设备关注。个人留影、手记和推演标记只保存在当前浏览器，清理网站数据后会消失。</p><p>浦东网格天气来自 <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>（<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>）。断档按季节估算。光照、储备与根系采用简化模型，参数未经当地校准。乌桕形态参考<a href="https://shflora.ibiodiversity.cn/Pages/Triadica_sebifera.html" rel="noopener" target="_blank">上海数字植物志</a>。</p>');
$('rename').onclick=()=>{
  if(!response?.admin||mode!=='live')return;
  open('为主树取名','<form id="renameForm"><label for="treeName">栖岛上的所有人都将看见这个名字。</label><input type="text" maxlength="12" id="treeName" required autocomplete="off"><button class="primary" type="submit">保存名字</button><p id="nameWarn"></p></form>');
  $('treeName').value=v.name;$('renameForm').onsubmit=async e=>{
    e.preventDefault();const name=$('treeName').value.trim();if(!name)return;
    try{const result=await fetch('./api/control',{method:'POST',headers:{'Content-Type':'application/json','X-EvoWorld':'1'},body:JSON.stringify({action:'name',name})});
      if(!result.ok)throw Error();response=await result.json();syncedAt=performance.now();lastRequest++;close();switchMode('live');toast('主树的名字已保存。')
    }catch{if($('nameWarn'))put('nameWarn','未能保存，请检查权限与名称。')}
  }
};
const lens=window.TreeLens({view:()=>v,mode:()=>mode,halt,motion:()=>moving,visitors:()=>visits.visitors()});
const book=window.TreeNotebook({open,close,lens,main:()=>response,compare:async(f,viewAngle)=>{
  halt();hideCompare();mode='live';selected=0;angle=viewAngle;
  v=response.view;weather=skyAt(response);preview=previewFirst=null;const uid=compareId;
  await paint();
  const bg=await P.sky(P.season(f),P.night(f));if(uid!==compareId)return;
  P.draw(oldCtx,f,angle,0,f.climate,bg,marks?.camera);showCompare('左 · '+dayText(f.at));
  $('scene').scrollIntoView({block:'nearest'})
}});
const visits=window.TreeVisits({open,lens,archive:book.archive,view:()=>v,mode:()=>mode,branchPanel,close,replay:e=>{
  if(!previewFirst)return;
  const given=E.cal(e.at),year=E.cal(previewFirst.createdMs+previewFirst.tick*3600000).y;
  if(given.y!==year)makePreview(given.y);
  close();$('month').value=given.doy-1;angle='tree';selected=e.branch||0;seek()
}});
$('daily').onclick=()=>book.archive();
$('lab').onclick=()=>book.laboratory();
$('neighbors').onclick=$('lensHere').onclick=()=>lens.open();
// Retrieve one exact, still-retained observation before opening the hand lens.
async function revisit(stamp){
  if(!/^\d{1,15}$/.test(stamp||'')){toast('这张留影的时间有误。');return}
  try{
    const query=new URLSearchParams({app:'tree',from:stamp,to:stamp,samples:2});
    const r=await fetch('/api/island/film?'+query,{cache:'no-store',signal:AbortSignal.timeout(9500)});
    if(!r.ok)throw Error();
    const frame=(await r.json()).frames?.[0];
    if(frame?.stamp!==Number(stamp)||!frame.scene?.visitor)throw Error();
    if(mode==='live'&&!$('modal').open&&!$('lens').open&&!$('leafRoom').open)lens.open(null,frame.scene,'film')
  }catch{toast('这张留影暂时无法读取。眼前是主树。')}
}
let initial=true;
function route(){
  if(!initial)return;initial=false;
  const q=new URLSearchParams(location.search);
  if(seasons.modeFor(q.get('season'))){
    switchMode(seasons.modeFor(q.get('season')),q.get('season'))
  }
  else if(q.has('leaf'))inspectLeaf({lens:q.get('leaf'),lamp:q.get('sky'),specimen:q.get('specimen')});
  else if(q.has('treePhoto'))revisit(q.get('treePhoto'));
  else if(q.has('resident'))lens.open(q.get('resident'));
  else if(q.get('lab')==='1')book.laboratory();
  else if(q.get('archive')==='1'){
    const day=q.get('day');
    if(/^\d{4}-\d{2}-\d{2}$/.test(day||'')&&+day.slice(0,4)>=E.cal(v.createdMs).y&&+day.slice(0,4)<=E.cal(v.at).y)book.archive(+day.slice(0,4),day);
    else book.archive()
  }
  else if(q.has('branch')){
    const id=Number(q.get('branch'));
    if(v.branches.some(z=>z.i===id)){angle='close';branchPanel(id)}
    else toast(v.branches.length?'主树没有这根枝条。':'主树还没有长出枝条。可以在「成年四季」里先看分枝。')
  }
}
let syncTimer,fetching=false;
function schedule(ms){
 clearTimeout(syncTimer);
 if(document.hidden)return;
 const speed=response?.speed||1;
 const delay=mode!=='live'?30000:speed>=43200?660:speed>=8640?1200:speed>=1440?2200:speed>=240?5000:speed>1?15000:20000;
 syncTimer=setTimeout(load,ms??delay)
}
async function load(){
 if(fetching||updating)return;
 const id=++lastRequest;fetching=true;
 try{
  const res=await fetch('./api/state?light=1',{cache:'no-store',signal:AbortSignal.timeout(9500)});if(!res.ok)throw Error();
  const data=await res.json();if(id!==lastRequest)return;
  const previous=response;
  response=data;syncedAt=performance.now();show('error',false);
  if(mode==='live'){
   v=data.view;weather=skyAt(data);
   if(initial&&seasons.modeFor(new URLSearchParams(location.search).get('season'))){route();return}
   if(previous&&previous.speed!==data.speed&&data.reached&&previous.speed>1)toast(goals[data.reached.goal]+'，已恢复 1×。');
   if(!previous||previous.tick!==data.tick||previous.speed!==data.speed||previous.admin!==data.admin||previous.view.name!==v.name||previous.weather?.observed!==data.weather?.observed){
    if(!$('before').hidden&&previous?.view.stage!==v.stage)hideCompare();
    await paint()
   }else info();
   route()
  }
 }catch{if(id===lastRequest){show('error',true);put('error','暂时连不上主树，将自动重试。也可以从栖岛重新进入。')}}
 finally{fetching=false;if(!updating)schedule(response?undefined:4000)}
}
load();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)load();else clearTimeout(syncTimer)});
})();
