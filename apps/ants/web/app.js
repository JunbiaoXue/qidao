(()=>{
'use strict';
const $=id=>document.getElementById(id),ui=$('content'),box=$('drawer'),root=$('world');
const icons={
 back:'M15 5l-7 7 7 7',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.8 2.4C12.4 12.4 12 13 12 14M12 17h.01',
 camera:'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 full:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
 mute:'M11 4L5 9H2v6h3l6 5z M16 10l5 5m0-5-5 5',sound:'M11 4L5 9H2v6h3l6 5z M15 8q4 4 0 8M18 5q7 7 0 14',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',fit:'M3 9V5h4M17 5h4v4m0 6v4h-4M7 19H3v-4 M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 x:'M6 6l12 12M6 18L18 6',down:'M5 9l7 7 7-7',
 queen:'M3 6l5 5 4-7 4 7 5-5-2 11H5zM6 20h12',
 colony:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 branch:'M5 21v-9c0-5 10-1 10-7V2M5 5v-2M12 5l3-3 3 3M5 13c0-5 13 2 13-3V8m-3 3 3-3 3 3'
};
function icon(el,key){el.querySelector('svg')?.remove();el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg>')}
document.querySelectorAll('[data-ic]').forEach(e=>icon(e,e.dataset.ic));
const fmt=n=>Number(Number(n||0).toFixed(2)).toLocaleString('zh-CN'),pct=n=>Math.round((n||0)*100)+'%',pad=n=>String(n).padStart(2,'0'),day=h=>'第 '+(1+Math.floor(h/24))+' 天',clock=h=>day(h)+' · '+pad((h+14)%24)+':00';
const get=(url,opts={})=>fetch(url,{cache:'no-store',signal:AbortSignal.timeout(16000),...opts}).then(r=>{if(!r.ok)throw Error(r.status===401?'登录已过期，请返回栖岛。':'连接暂时中断，请稍后再试。');return r.json()});
const labels={queen:'蚁后',egg:'卵',larva:'幼虫',pupa:'蛹',worker:'工蚁',gyne:'有翅雌蚁',male:'有翅雄蚁'};
let live=null,v=null,mode='live',panel='',picked=1,layer='normal',bee=null,copied=null,viewRef=false,oldCopy=false;
let busy=false,opid=0,notice,polling=false,opened=false,currentHour,focusDetails=null,folded=localStorage.getItem('ant.fold')==='y',journalTab='first',archive=null;
const roleColors={callow:'#e9d392',nurse:'#a2d39f',dig:'#bf7e53',outside:'#76d6ce',home:'#dfab7e',winter:'#acc4ea',rest:'#b0a696',sick:'#d89294'};
let macroId=null;
let nearby=null;
const scene=window.createScene($('field'),pick,roleColors,lensChanged,(text,who)=>{
 if(macroId!==1)return;
 $('lensAction').textContent=text||activity(v.queen);
 if(who&&v.firstBrood.some(m=>m.id===who))nearby=who
});
const nursery=window.createNursery({
 pick,follow(id){spot(id);observe(id)},
 closed(){scene.pause?.(mode==='past'||v.ended||mode==='live'&&!live.running)}
});
function seeBrood(id){
 if(!v?.firstBrood?.length||busy)return;
 stopPlay();
 const copy=mode==='copy'||mode==='past'&&oldCopy;
 scene.pause?.(true);
 nursery.open({id,family:v.firstBrood,hour:v.hour,source:mode==='past'?(copy?'副本回看':'主巢回看'):mode==='copy'?(viewRef?'对照':'推演'):'主巢',
  start:copy?copied.start:undefined,inputs:copy&&!viewRef?copied.inputs:[]})
}
$('seeBrood').onclick=()=>seeBrood(typeof scene.getSelection()==='number'?scene.getSelection():null);
const den=$('den'),under=$('under');
let denLibrary,denDispose,denFrom,denVisit=0;
function readyRoom(){
 return v?.queen?.alive&&!v.ended&&v.queen.room&&v.rooms.some(r=>r.id===v.queen.room&&r.progress>=1)
}
function denSubject(a){
 return a?.alive&&a.room===v.queen.room&&['queen','worker','egg','larva','pupa'].includes(a.stage)
}
function library(){
 if(window.QiBurrow?.open)return Promise.resolve(window.QiBurrow);
 if(!denLibrary)denLibrary=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='burrow.js';
  const failed=()=>{script.remove();denLibrary=null;reject(Error('burrow'))};
  script.onerror=failed;
  script.onload=()=>window.QiBurrow?.open?resolve(window.QiBurrow):failed();
  document.head.append(script)
 });
 return denLibrary
}
function leaveDen(){
 ++denVisit;
 denDispose?.();denDispose=null;
 if(den.open)den.close();
 under.className='';under.replaceChildren();
 scene.pause?.(nursery.isOpen()||mode==='past'||v.ended||mode==='live'&&!live.running);
 (denFrom?.isConnected&&denFrom!==document.body?denFrom:$('enterDen')).focus({preventScroll:true});
 denFrom=null
}
async function openDen(lens,subject,plate=0,delivery){
 if(!v||busy||den.open||nursery.isOpen())return;
 const study=lens==='study';
 if(!study&&!readyRoom()){toast(v.ended?'主巢已封存，可以从纪事回到更早的巢室。':'等蚁后落脚、巢室完工，就能进入三维巢室了。');return}
 clearTimeout(notice);$('toast').hidden=true;
 stopPlay();
 const state={...v,queen:{...v.queen,action:activity(v.queen)}};
 if(delivery?.hour===v.hour&&delivery?.ant===subject?.id)state.lastTrip=delivery;
 if(denSubject(subject)&&!v.ants.some(a=>a.id===subject.id))state.ants=v.ants.concat(subject);
 const source=mode==='copy'?(viewRef?'对照':'推演'):mode==='past'?(oldCopy?'副本回看':'主巢回看'):'主巢';
 const visit=++denVisit;
 denFrom=document.activeElement;
 under.className='denWait';
 element('strong','',study?'三号的五十天':'入巢',under);
 const line=element('p','',study?'正在打开独立推演…':'正在照亮'+(v.rooms.find(r=>r.id===v.queen.room)?.name||'巢室')+'…',under);
 line.setAttribute('role','status');
 btn('回到巢穴',leaveDen,under,'');
 den.showModal();scene.pause?.(true);
 try{
  const api=await library();
  await new Promise(next=>requestAnimationFrame(()=>requestAnimationFrame(next)));
  if(!den.open||visit!==denVisit)return;
  denDispose=api.open(under,{state,lens,study,plate,pick:denSubject(subject)?subject.id:undefined,source,close:leaveDen,
   follow(id){leaveDen();pick(id)},
   brood(id){leaveDen();seeBrood(id)}
  })
 }catch{
  if(visit!==denVisit)return;
  under.replaceChildren();under.className='denWait';
  element('p','','暂时无法打开这间巢室，还可以在巢穴剖面选择「微距」。',under);
  btn('回到巢穴',leaveDen,under,'').focus()
 }
}
den.oncancel=e=>{e.preventDefault();leaveDen()};
den.onclose=()=>{if(!den.open&&denFrom)leaveDen()};
$('enterDen').onclick=()=>openDen();
function activity(a){
 if(a.action!=='整理卵堆'||!a.room)return a.action;
 const room=v.rooms.find(q=>q.id===a.room);
 if(!room?.brood)return '巡视巢室';
 const same=v.ants.filter(q=>q.room===a.room&&['egg','larva','pupa'].includes(q.stage));
 if(same.length<room.brood)return '照看幼体';
 if(same.every(q=>q.stage==='pupa'))return '检查蛹茧';
 if(same.every(q=>q.stage==='larva'))return '照看幼虫';
 return same.every(q=>q.stage==='egg')?'整理卵堆':'照看幼体'
}
function lensChanged(id){
 macroId=id;$('lensBar').hidden=id==null;
 root.classList.toggle('macro',id!=null);
 if(id==null)return;
 const a=v.ants.find(item=>item.id===id)||focusDetails||v.firstBrood.find(item=>item.id===id);
 $('lensSubject').textContent='微距 · '+(a?.label||'个体')+' #'+id;
 $('lensAction').textContent=a?activity(a):'';
 const lens=$('inspectBrood');
 lens.hidden=!v.firstBrood?.length||id!==1&&!v.firstBrood.some(m=>m.id===id);
 nearby=id===1?null:id;
}
$('inspectBrood').onclick=()=>seeBrood(nearby);
function observe(id){
 if(!v)return;
 if(!scene.macro(id)){toast('这只蚂蚁已离开当前画面。');return}
 close();$('leaveLens').focus({preventScroll:true})
}
$('lens').onclick=()=>{
 if(!v)return;
 const selected=scene.getSelection();
 const id=typeof selected==='number'?selected:v.queen.alive?1:v.ants[0]?.id;
 if(id==null)return toast('画面里暂时没有可以跟拍的个体。');
 observe(id)
};
$('leaveLens').onclick=()=>{scene.home();$('lens').focus({preventScroll:true})};
function toast(msg,duration=3300){clearTimeout(notice);$('toast').textContent=msg;$('toast').hidden=false;notice=setTimeout(()=>$('toast').hidden=true,duration)}
function resize(){
 let right=0,bottom=0;
 if(panel){const rect=box.getBoundingClientRect();if(rect.width>innerWidth*.85)bottom=innerHeight-rect.top;else right=innerWidth-rect.left}
 scene.inset?.(right,bottom)
}
window.addEventListener('resize',resize);
function element(t,cl,text,parent=ui){const n=document.createElement(t);n.className=cl;if(text!=null)n.textContent=text;parent.append(n);return n}
const para=(text,cl)=>element('p',cl||'',text),head=s=>element('h3','',s),grid=()=>element('div','grid'),rule=()=>element('hr','');
function btn(s,fn,t=ui,cl='act',disabled=false){const b=element('button',cl,s,t);b.type='button';b.onclick=fn;b.disabled=disabled;return b}
function stat(k,val){const d=element('div','stat');element('span','',k,d);element('b','',val,d)}
function row(title,detail,small,on){const b=btn(null,on,ui,'record'); if(small)element('small','',small,b);element('b','',title,b);if(detail)element('span','',detail,b);return b}
function setHeader(name,mark){$('drawerTitle').textContent=name;$('eyebrow').textContent=mark}
function close(){panel='';box.hidden=true;root.classList.remove('open');document.querySelectorAll('[data-pan]').forEach(el=>el.setAttribute('aria-pressed','false'));resize()}
function show(kind,keep=false){
 if(!keep)stopPlay();
 if(macroId!=null)scene.focus(null);
 if(!v)return;
 panel=kind;box.hidden=false;root.classList.add('open');const top=keep?ui.scrollTop:0;
 document.querySelectorAll('[data-pan]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.pan===kind)));
 ui.replaceChildren();({individual,nest,earth,diary,fork,settings,help,place,journey,atlas})[kind]();ui.scrollTop=top;resize()
}
function pick(id){
 if(id!=null)stopPlay();
 if(!v)return;
 if(id==null){close();return}
 picked=id;focusDetails=null;show(typeof id==='number'?'individual':'place');
 spot(id);
 if(typeof id==='number'&&id!==1&&!v.ants.some(a=>a.id===id)&&!v.firstBrood.some(a=>a.id===id)){
  if(mode==='live')loadDetail(id);
  if(mode==='copy')bee.postMessage({cmd:'detail',id,ref:viewRef})
 }
}
function spot(id){
 const a=focusDetails?.id===id?focusDetails:v.firstBrood?.find(a=>a.id===id);
 if(a?.alive&&!v.ants.some(t=>t.id===id))scene.update({...v,ants:[...v.ants.slice(0,399),a]});
 if(!scene.focus(id))scene.focus(null)
}
async function loadDetail(id){
 const tick=v.hour;
 const item=await get('api/detail?id='+id).catch(()=>null);
 if(picked!==id||panel!=='individual'||mode!=='live'||v.hour!==tick)return;
 if(!item||item.id!==id){toast('当前档案没有该编号。');return}
 focusDetails=item;show('individual');spot(id)
}
function brief(){
 const c=v.counts,w=v.weather;
 root.dataset.mode=mode;
 $('season').textContent=v.season+' · '+w.label+' '+fmt(Math.round(w.temp))+'°C';
 $('clock').textContent=clock(v.hour);
 $('modeText').textContent=mode==='copy'?(playing?'Ⅱ 暂停播放':viewRef?'对照 · 原始条件':copied.grove?'树下 · 独立推演':'推演 · 独立副本'):mode==='past'?(oldCopy?'副本回看':'主巢回看'):'主巢 · '+(v.ended?'已封存':live.running?live.speed+'×':'已暂停');
 $('backNow').hidden=mode==='live';$('backNow').textContent=mode==='past'&&oldCopy?'返回推演 ↗':'返回主巢 ↗';
 $('seeBrood').hidden=!v.firstBrood?.length;
 $('enterDen').hidden=!readyRoom();
 $('note').hidden=false;$('stage').textContent=v.stage;$('question').textContent=v.question;$('answer').textContent=v.answer;
 $('counts').replaceChildren();for(const [k,n] of [['卵',c.eggs],['幼虫',c.larvae],['蛹',c.pupae],['工蚁',c.workers]]){const s=element('span','',k,$('counts'));element('b','',fmt(n),s)}
 $('miniCounts').hidden=false;$('miniCounts').textContent=v.stage+'　·　'+(c.eggs+c.larvae+c.pupae+c.workers>0?'卵 '+c.eggs+'　幼虫 '+c.larvae+'　蛹 '+c.pupae+'　工蚁 '+c.workers:'蚁后 '+c.queen+' 只');
 $('story').hidden=!v.events.length;$('story').textContent=v.events.length?'◌　'+v.events[0].title+'　›':'';
}
function update(next,reset=false){
 v={...next,sceneId:mode+(viewRef?'Ref':''),fastPlay:playing};scene.update(v);if(macroId!=null)lensChanged(macroId);scene.pause?.(den.open||nursery.isOpen()||mode==='past'||v.ended||mode==='live'&&!live.running);
 if(reset){if(v.hour<48)scene.home();else scene.reset()}
 brief();if(panel&&panel!=='help')show(panel,true);
 if(mode==='live'&&panel==='individual'&&v&&picked!==1&&!v.ants.some(a=>a.id===picked)){
  if(v.firstBrood?.some(a=>a.id===picked))spot(picked);else loadDetail(picked)
 }
}
function back(){
 stopPlay();clearTimeout(notice);$('toast').hidden=true;
 if(mode==='past'&&oldCopy&&copied){mode='copy';oldCopy=false;viewRef=false;update(copied.view,true);show('fork');return}
 stepIndex=-1;memberId=0;quickGoal=false;opid++;bee?.terminate();bee=null;busy=false;$('wait').hidden=true;copied=null;oldCopy=false;viewRef=false;mode='live';focusDetails=null;archive=null;close();update(live.view,true);poll()
}
let sandboxPins=[],trip=null,traceStep=-1;
let following=null,followRequest=0,followBusy=false;
async function readFollows(){
 if(followBusy)return;
 const req=++followRequest;
 try{
  const data=await get('/api/island');
  if(req!==followRequest||!Array.isArray(data.personal?.following))return;
  const ids=new Set(data.personal.following.filter(o=>o.app==='ants'&&/^ant:[1-9]\d{0,8}$/.test(o.target)).map(o=>Number(o.target.slice(4))));
  if(following&&Array.from(ids).join()===Array.from(following).join())return;
  following=ids;
  if(mode==='live'&&v&&['nest','individual'].includes(panel)&&!ui.contains(document.activeElement))show(panel,true)
 }catch{}
}
async function syncFollow(id){
 if(followBusy||!following||mode!=='live')return;
 const on=!following.has(id);followRequest++;followBusy=true;
 try{
  const response=await get('/api/island/personal',{method:'POST',headers:{'Content-Type':'application/json','X-Portal':'1'},body:JSON.stringify({op:'follow',app:'ants',target:'ant:'+id,on})});
  if(!response.ok)throw Error();
  if(on)following.add(id);else following.delete(id);
  toast('#'+id+(on?' 已加入栖岛的「我的牵挂」。':' 已从栖岛关注中移除。'))
 }catch{toast('栖岛暂时无法保存关注，请稍后再试。')}
 finally{followBusy=false;if(mode==='live'&&panel==='individual'&&picked===id)show('individual',true)}
}
function pinKey(){return 'ant-pins-'+live.createdMs}
function pins(){
 if(mode!=='live')return sandboxPins;
 try{return JSON.parse(localStorage.getItem(pinKey())||'[]').filter(p=>Number.isInteger(p.id)).slice(0,12)}catch{return []}
}
function pinButton(a){
 const list=pins(),i=list.findIndex(p=>p.id===a.id);
 if(mode==='live'&&following)btn(following.has(a.id)?'★ 已在栖岛关注 · 取消':'☆ 在栖岛关注这个编号',()=>syncFollow(a.id),ui,'act yellow',followBusy);
 btn(mode==='live'?(i===-1?'仅在本机标记':'移除本机标记'):(i===-1?'☆ 关注这个编号':'★ 取消关注'),()=>{
  if(i===-1){
   if(list.length>=12)return toast('最多关注 12 个编号。请先取消一个。');
   list.unshift({id:a.id,label:a.label,hour:v.hour})
  }else list.splice(i,1);
  if(mode==='live'){try{localStorage.setItem(pinKey(),JSON.stringify(list))}catch{return toast('浏览器未开放本地存储。')}}
  else sandboxPins=list;
  show('individual',true);toast(i<0?(mode==='live'?'已保存在本机的「蚁群」中。':'本次推演中可在「蚁群」找到它。'):'已取消关注。')
 })
}
function tripLink(t,label){
 if(!t||!Number.isFinite(t.out)||mode==='past'||viewRef||mode==='copy'&&t.out<copied.start)return;
 btn(label+'  ·  '+t.name+'  ↗',()=>{trip=t;traceStep=-1;show('journey')},ui,'act yellow')
}
function journey(){
 const t=trip;
 setHeader(t.name+'的归途','FORAGER  /  #'+t.ant);
 const steps=[['出巢',t.out],['发现食物',t.collect],['进入巢道',t.hour-1],['交付',t.hour]];
 const g=grid();
 steps.forEach(([label,h],i)=>btn((i+1)+'　'+label,()=>{if(busy)return;traceStep=i;past(h,t.ant,true)},g,'act'+(traceStep===i?' active':'')));
 if(traceStep>=0){
  const a=v.ants.find(a=>a.id===t.ant);
  para(clock(v.hour)+'　'+(a?.action||steps[traceStep][0]),'lead');
  para(a?.why||'');
  if(traceStep<3)btn('下一刻 →',()=>{if(!busy){traceStep++;past(steps[traceStep][1],t.ant,true)}},ui,'act yellow');
  if(traceStep===3&&readyRoom()&&t.recipient===v.queen.id&&a?.action==='巢内交哺'&&
    a.room===v.queen.room&&t.hour===v.hour&&t.room===a.room&&(t.queenE>0||t.queenP>0))
   btn('入巢 · 看这次交哺',()=>openDen('share',a,0,t),ui,'act yellow');
  btn(oldCopy?'回到推演':'回到主巢',back)
 }else para('点上面的四个时刻，看工蚁 #'+t.ant+' 怎样把食物从地表送回第 '+t.room+' 室。');
 head('交付结算 · '+clock(t.hour));
 stat('送达',fmt(t.energy)+' E · '+fmt(t.protein)+' P');
 stat('蚁后所得',fmt(t.queenE)+' E · '+fmt(t.queenP)+' P');
 stat('公共储备增加',fmt(t.storedE)+' E · '+fmt(t.storedP)+' P');
 para('只在交付时入账。食物进入公共储备后混合使用，显示数值经过四舍五入。','muted')
}
function individual(){
 const a=focusDetails?.id===picked?focusDetails:picked===1?v.queen:v.ants.find(q=>q.id===picked)||v.firstBrood?.find(q=>q.id===picked);
 if(!a){
  setHeader('个体 #'+picked,'FIELD RECORD');
  para('它没有出现在当前画面中。可尝试查找个体档案，或回看上次关注时的样子。');
  const m=pins().find(p=>p.id===picked);
  if(m){if(m.hour<=v.hour&&mode!=='past'&&!viewRef)btn('回到关注时刻',()=>past(m.hour,picked));pinButton(m)}
  if(mode==='live')btn('读取个体档案',()=>loadDetail(picked));
  if(mode==='copy')btn('读取副本档案',()=>bee.postMessage({cmd:'detail',id:picked,ref:viewRef}));
  return
 }
 setHeader(a.label+'  #'+a.id,a.id===1?'LASIUS NIGER  /  01':'LIFE HISTORY');
 para(a.alive?activity(a):a.action+' · '+clock(a.died),'lead');para(a.why||'');
 if(a.alive)btn('微距观察',()=>observe(a.id),ui,'act yellow');
 if(readyRoom()&&denSubject(a)){
  btn('入巢 · 三维观察',()=>openDen(null,a));
  if(a.action==='巢内交哺'&&v.lastTrip?.ant===a.id&&v.lastTrip.hour===v.hour&&v.lastTrip.recipient===v.queen.id)
   btn('看这次交哺',()=>openDen('share',a))
 }
 if(v.firstBrood?.some(x=>x.id===a.id))btn('用育幼镜回看',()=>seeBrood(a.id));
 else if(a.id===1&&v.firstBrood?.length)btn('育幼镜 · 第一窝',()=>seeBrood());
 stat(a.id===1?'建群时长':'自卵期起',fmt(a.age)+' 天');stat('所在位置',a.room?'巢室 '+a.room:'地面或通道');
 if(a.stage==='queen'){stat('体内能量',fmt(a.energy)+' E');stat('生长材料',fmt(a.protein)+' P');stat('累计产卵',fmt(v.stats.laid)+' 枚')}
 else {stat('发育进度',pct(a.progress));stat('累计外出',fmt(a.trips)+' 次')}
 stat('水分状态',pct(a.water));if(a.carry)stat('携带',a.carry);
 if(mode!=='past'&&!viewRef)pinButton(a);
 if(a.stage==='worker'){
  stat('首次送达',a.firstCargo||'尚无记录');stat('成功送达 / 总外出',fmt(a.deliveries)+' / '+fmt(a.trips)+' 次');
  stat('参与育幼 / 扩巢',fmt(a.nurseHours)+' / '+fmt(a.digHours)+' 小时');
  stat('转移幼体',fmt(a.moves)+' 次');
  if(a.alive&&v.work.specialised){
   stat('出巢体力系数',pct(a.readiness));stat('采集经验加成','+'+pct(a.practice*.18));
   para('能量和水分不足会降低出巢倾向。成功交付会提升采集倾向，育幼经历会提升照料倾向。','muted')
  }
  if(a.cue)stat('这次出巢',a.cue);
  if(a.memory)stat('熟悉的食源',v.food.find(f=>f.id===a.memory)?.name||'暂无')
 }
 if(v.firstBrood?.some(m=>m.id===a.id))btn('查看同窝的成长对照',()=>{memberId=a.id;openAtlas()});
 if(a.id===1)atlasLink();
 if(a.id!==1)btn('跟随蚁后',()=>pick(1));
 if(a.room&&v.rooms.some(r=>r.id===a.room))btn('查看第 '+a.room+' 室',()=>pick('room:'+a.room));
 if(a.contacts?.length){head('最近接触');a.contacts.forEach(t=>para(t,'muted'))}
 head('一生中的时刻');
 for(const text of a.history||[])para(text,'muted');
 const times=Object.entries(a.marks||{}).filter(([k,h])=>Number.isFinite(h)&&h<=v.hour).sort((x,y)=>x[1]-y[1]);
 if(times.length){
  const g=grid();
  for(const [k,h] of times){
   const b=btn(null,()=>past(h,a.id),g,'act record',!inRange(h));
   element('small','',clock(h),b);element('b','',(stageName[k]||k)+(inRange(h)?' ↗':''),b)
  }
 }
 para('E 和 P 为模拟中的相对单位，年龄按模拟日累计。','muted')
}
function place(){
 const [what,s]=String(picked).split(':'),id=+s,a=what==='room'?v.rooms.find(f=>f.id===id):v.food.find(f=>f.id===id);
 if(!a){show('earth');return}
 if(what==='room'){
  setHeader(a.name,'CHAMBER  /  '+pad(id));stat('开挖进度',pct(a.progress));stat('局部温度',fmt(a.temp)+' °C');stat('湿度指数',pct(a.humidity));stat('积水',pct(a.water));stat('幼体',fmt(a.brood));stat('成体',fmt(a.ants));
  if(a.built!=null)stat('开挖记录',clock(a.built));
  if(a.finished!=null)stat('完工记录',clock(a.finished));
  if(a.firstBrood)btn('首个入住的幼体 #'+a.firstBrood,()=>pick(a.firstBrood));
  btn('回到巢穴考古',()=>openAtlas('rooms'));
  if(a.by)btn('追踪开挖者 #'+a.by,()=>pick(a.by));
  head('室内观察');const q=grid();v.ants.filter(t=>t.room===id).slice(0,12).forEach(t=>btn(t.label+' #'+t.id,()=>pick(t.id),q))
 }else{
  setHeader(a.name,'FORAGING  /  '+pad(id));stat('剩余资源',fmt(a.amount)+' / '+fmt(a.capacity));stat('来访',fmt(a.visits)+' 次');stat('送回巢内',fmt(a.returned)+' 次');stat('气味强度',pct(a.trail));
  para(a.type==='sugar'?'液体由工蚁装在嗉囊里。它要走完返程，巢里才会有这笔能量。':'工蚁搬回昆虫碎片，为幼虫的生长提供材料。');
  if(a.lastTrip)tripLink(a.lastTrip,'追踪上次送达');
  btn('看地表的气味痕迹',()=>useLayer('trails'))
 }
}
function chart(){
 const hist=v.history.slice(-60);
 if(hist.length<2)return;
 head('近 '+hist.length+' 天 · 工蚁与幼体');
 const c=element('canvas','timeline');c.width=620;c.height=160;const h=c.getContext('2d');
 const lines=[hist.map(d=>d.workers),hist.map(d=>d.eggs+d.larvae+d.pupae)],max=Math.max(1,...lines.flat());
 lines.forEach((a,i)=>{h.lineWidth=4;h.strokeStyle=i?'#a4dcae':'#efc484';h.setLineDash(i?[9,6]:[]);h.beginPath();a.forEach((y,j)=>h.lineTo(3+j*614/(a.length-1),155-146*y/max));h.stroke()});
 para('实线为工蚁，虚线为卵、幼虫与蛹。最高 '+max+' 只。','muted')
}
function nest(){
 setHeader('蚁群观察','COLONY');atlasLink();
 const g0=grid();btn('工蚁分工',()=>openAtlas('jobs'),g0);btn('气味与觅食',()=>openAtlas('scent'),g0);
 if(mode==='live'&&following?.size){
  head('栖岛 · 我的牵挂');const targets=grid();
  for(const id of following)btn((v.ants.find(q=>q.id===id)?.label||v.firstBrood?.find(q=>q.id===id)?.label||'个体')+' #'+id,()=>pick(id),targets)
 }
 para(v.question,'lead');para(v.answer);const c=v.counts,n=v.nest;
 for(const [l,x] of [['蚁后',c.queen],['卵 / 幼虫 / 蛹',[c.eggs,c.larvae,c.pupae].join(' / ')],['工蚁（含初羽化）',c.workers],['其中正在外出',c.foragers],['有翅繁殖蚁',c.alates],['存活总计（含幼体）',c.total]])stat(l,x);
 const saved=pins();
 if(saved.length&&mode!=='past'&&!viewRef){head(mode==='live'?'本机标记':'我关注的个体');const f=grid();for(const pin of saved)btn((v.ants.find(q=>q.id===pin.id)?.label||pin.label)+' #'+pin.id,()=>pick(pin.id),f)}
 chart();
 head('巢内收支');stat('公共储备',fmt(n.energy)+' E · '+fmt(n.protein)+' P');stat('外采累计',fmt(v.stats.energyIn)+' E · '+fmt(v.stats.proteinIn)+' P');
 stat('外出 / 送达',fmt(v.stats.trips)+' / '+fmt(v.stats.deliveries));stat('累计死亡',fmt(v.stats.deaths));
 if(v.lastTrip){
  const t=v.lastTrip;
  tripLink(t,'追踪这次送达');
  if(v.firstSweet&&v.firstSweet.hour!==t.hour)tripLink(v.firstSweet,'跟随第一滴甜食');
  row('工蚁 #'+t.ant+' 送回'+t.name,'带回 '+fmt(t.energy)+' E 和 '+fmt(t.protein)+' P。'+(t.recipient?'接收者 #'+t.recipient+'。':''),clock(t.hour),()=>pick(t.ant))
 }
 head('跟随个体');const g=grid();
 for(const t of Object.keys(labels)){const a=v.ants.find(o=>o.stage===t);if(a)btn(a.label+' #'+a.id,()=>pick(a.id),g)}
 const f=element('div','flex');const input=element('input','',null,f);input.type='number';input.min=1;input.max=999999999;input.placeholder='个体编号';input.setAttribute('aria-label','输入个体编号');input.style.width='54%';
 const go=()=>{if(input.reportValidity()&&+input.value>0)pick(+input.value)};
 btn('查找',go,f,'pill');input.onkeydown=e=>{if(e.key==='Enter')go()};
 if(c.total>400)para('大群落画面抽样显示，统计包含全部个体。','muted');
 if(v.rooms.length){head('已经挖出的巢室');const g=grid();for(const r of v.rooms)btn(r.name,()=>pick('room:'+r.id),g)}
}
const layers={normal:'自然',water:'水分',temperature:'温度',traffic:'拥挤',care:'照料',soil:'挖掘',trails:'气味',work:'分工'};
function useLayer(k){rememberLayer='';layer=k;scene.layer(k);show('earth',true)}
function earth(){
 setHeader('土壤与地表','CUTAWAY');const g=grid();
 for(const [k,l] of Object.entries(layers))btn(l,()=>useLayer(k),g,'act'+(layer===k?' active':''));
 if(layer==='work')btn('查看每一组在做什么',()=>openAtlas('jobs'),ui,'act yellow');
 if(layer==='trails')btn('读懂觅食的方向',()=>openAtlas('scent'),ui,'act yellow');
 if(layer==='soil')btn('巢穴考古',()=>openAtlas('rooms'),ui,'act yellow');
 const n=v.nest;stat('巢口',n.open?'已打开':n.sealed?'已封闭':'开挖中');stat('巢温',fmt(n.temp)+' °C');stat('局部湿度',pct(n.humidity));stat('积水',pct(n.water));stat('挖土量',fmt(n.soil)+' 份');
 head('地面上的食物');para('资源会被耗尽。只有外出的工蚁能把它带回来。','muted');
 for(const f of v.food)row(f.name,'还剩 '+fmt(f.amount)+' 份 · 成功送回 '+fmt(f.returned)+' 次',null,()=>pick('food:'+f.id));
}
// The archive is a projection of the selected world only. No preview data from future or other branches.
let atlasPage='first',memberId=0,stepIndex=-1,quickGoal=false,rememberLayer='';
const stageName={...labels,queen:'落地',egg:'产卵',larva:'孵化',pupa:'结茧',worker:'羽化',nurse:'首次育幼',transfer:'首次搬运幼体',dig:'首次扩巢',leave:'首次出巢',trail:'首次铺路',delivery:'首次送达',death:'最后记录',flight:'婚飞'};
const firstKeys=['egg','larva','pupa','worker','delivery'];
const firstTitles=['第一枚卵','第一只幼虫','第一枚茧','第一只工蚁','第一份食物'];
const firstIcons=[
 '<ellipse cx="22" cy="16" rx="9" ry="14" fill="#eed6a3" transform="rotate(-28 22 16)"/><ellipse cx="19" cy="12" rx="5" ry="8" fill="#fff5d8" transform="rotate(-28 19 12)"/>',
 '<path d="M12 8C6 22 20 34 32 20" fill="none" stroke="#f3dda4" stroke-width="11" stroke-linecap="round"/><path d="M9 9l6 2M6 16l8-2m-4 9 6-5m1 10 2-7m6 7-2-7m9 4-5-6" stroke="#b49865" stroke-width="1.4"/><circle cx="15" cy="8" r="5" fill="#bf8d4b"/><circle cx="17" cy="7" r="1.2" fill="#423022"/>',
 '<g transform="rotate(-27 22 16)"><rect x="4" y="7" width="36" height="18" rx="9" fill="#e5c48a"/><path d="M9 17l6-8-3 13L21 9l-3 14L28 9l-4 13L32 9l-2 13 6-10" stroke="#fff0c2" stroke-width="1.2"/></g>',
 '<g fill="#cc8e59" stroke="#e6a76b" stroke-width="1.6"><ellipse cx="9" cy="16" rx="7" ry="5"/><ellipse cx="22" cy="16" rx="5" ry="3.8"/><circle cx="32" cy="15" r="5"/><path d="M17 15l-5-8-5 1m13 6-1-10m6 10 5-9m-13 12-6 9-6 1m15-9-2 10m6-10 4 8 6 1m0-14 5-5 2-6m-7 14 6-1 2 4" fill="none"/></g><circle cx="33" cy="14" r="1.5" fill="#23150c"/>',
 '<path d="M22 1C19 10 11 14 11 20a11 11 0 0 0 22 0C33 14 25 9 22 1" fill="#efa443"/><path d="M16 19q-1 5 4 7" stroke="#fff2ce" stroke-width="3" stroke-linecap="round"/>'
];
function art(parent,box,parts){
 const n=document.createElementNS('http://www.w3.org/2000/svg','svg');
 n.setAttribute('viewBox',box);n.setAttribute('aria-hidden','true');n.innerHTML=parts;parent.append(n);return n
}
function openAtlas(page='first'){
 const target={rooms:'soil',scent:'trails',jobs:'work'}[page];
 if(target&&target!==layer){rememberLayer ||= layer;layer=target;scene.layer(layer)}
 else if(!target&&rememberLayer){layer=rememberLayer;scene.layer(layer);rememberLayer=''}
 atlasPage=page;show('atlas')
}
function atlasLink(){
 const c=v.firstBrood||[],n=c.filter(a=>a.marks.worker!=null).length;
 const text=c.length?'同窝 '+c.length+' 枚卵 · 已羽化 '+n+' 只':'从蚁后落地到第一只工蚁出巢';
 const b=btn(null,()=>openAtlas(),ui,'record atlas-link');
 element('b','','第一窝　/　巢穴考古',b);element('span','',text,b)
}
function atlas(){
 const pages={first:['第一窝','同一窝的五个第一次','FIRST CLUTCH'],rooms:['巢史','巢穴考古','UNDERGROUND'],jobs:['分工','这一刻，谁在忙？','AT WORK'],scent:['气味','从气味里读路','SCENT TRAILS']};
 const [,heading,sub]=pages[atlasPage];
 setHeader(heading,sub+'  /  '+(mode==='live'?'主巢':mode==='past'?'回看':viewRef?'对照巢':'实验巢'));
 const t=element('div','atlas-tabs');
 for(const [key,[name]] of Object.entries(pages)){
  const b=btn(name,()=>openAtlas(key),t,'pill'+(key===atlasPage?' active':''));b.setAttribute('aria-pressed',String(key===atlasPage))
 }
 if(mode==='past')btn(oldCopy?'回到推演':'回到主巢',()=>{back();openAtlas(atlasPage)},ui,'act yellow');
 ({first:clutch,rooms:survey,jobs:roles,scent:scent})[atlasPage]();
 if(mode!=='past')btn('巢中纪事　↗',()=>show('diary'))
}
function inRange(h){
 return Number.isFinite(h)&&mode!=='past'&&!viewRef&&h<=(v.hour)&&h>=(mode==='copy'?copied.start:0)
}
function familyPick(id){
 const member=v.firstBrood?.find(a=>a.id===id);
 if(member)memberId=id
 pick(id)
}
function clutch(){
 const family=v.firstBrood||[],timeline=firstKeys.map((k,i)=>{
  const e=v.milestones.filter(m=>i===4?['sugar','protein'].includes(m.type):m.type===['egg','hatch','pupa','eclose'][i]).sort((a,b)=>a.hour-b.hour||a.id-b.id)[0];
  return e?{hour:e.hour,id:e.ant,text:e.text}:null
 });
 const available=timeline.filter(Boolean);
 const sel=stepIndex>=0&&timeline[stepIndex]?stepIndex:timeline.findLastIndex(Boolean);
 const active=timeline[sel];
 const chips=element('div','atlas-steps');
 timeline.forEach((e,i)=>{
  const b=btn(null,()=>{stepIndex=i;memberId=e.id;show('atlas',true);spot(e.id)},chips,'act'+(i===sel?' active':''),!e);
  b.setAttribute('aria-pressed',String(i===sel));
  b.setAttribute('aria-label',firstTitles[i]+(e?' · #'+e.id+' · '+clock(e.hour):' · 暂无记录'));
  element('small','',e?day(e.hour).replaceAll(' ',''):'未记录',b);
  art(b,'0 0 44 32',firstIcons[i]);element('span','',['产卵','孵化','结茧','羽化','送达'][i],b);element('b','',e?'#'+e.id:'—',b)
 });
 if(!family.length){
  para(v.ended?'这一巢没有留下第一枚卵。':v.nest.sealed?'入口封好了，蚁后正在等待产卵。':'蚁后正在寻找一处能安心产卵的地方。','lead');
  if(!v.ended)para('第一枚卵出现后，这里会逐只记下同窝的成长。谁会最先羽化，要等它们自己长大。');
  if(!v.ended&&mode==='live')btn('在独立副本里看到首次送达',()=>startCopy(false,v.hour,true),ui,'act yellow');
  else if(mode==='copy'&&!viewRef&&!v.ended)btn('快进实验巢至首次送达',()=>{quickGoal=true;task({cmd:'step',n:3600,target:'firstFood'})},ui,'act yellow');
  if(!v.ended&&mode!=='past'&&!viewRef)para('只推进副本，最多 150 天，未必能等到工蚁出巢。','muted');
  if(mode!=='past')btn('看看开挖到哪了',()=>openAtlas('rooms'));return
 }
 btn('育幼镜 · 同窝对照',()=>seeBrood(memberId),ui,'act yellow');
 if(active){
  const t=element('div','atlas-result');
  element('b','',firstTitles[sel]+' · #'+active.id,t);
  element('div','',clock(active.hour)+'，'+active.text,t);
  const g=grid();
  if(inRange(active.hour))btn('回看这一刻',()=>past(active.hour,active.id),g,'act yellow');
  btn('个体 #'+active.id+' 的一生',()=>familyPick(active.id),g);
  if(sel===4&&v.firstTrip)tripLink(v.firstTrip,'沿途回看')
 }
 if(!v.ended&&mode!=='past'&&available.length<5&&!viewRef){
  if(mode==='live')btn('在独立副本里看到首次送达',()=>startCopy(false,v.hour,true));
  else btn('快进实验巢至首次送达',()=>{quickGoal=true;task({cmd:'step',n:3600,target:'firstFood'})})
 }
 head('同窝对照 · 共 '+family.length+' 枚卵');
 const pioneers=new Set([timeline[0]?.id,timeline[1]?.id,timeline[3]?.id].filter(Boolean));
 if(timeline[3])para(pioneers.size===1?'第一枚卵也最先完成了孵化和羽化。':'最早产下、最早孵化和最早羽化的，分别是 #'+timeline[0].id+'、#'+timeline[1].id+'、#'+timeline[3].id+'。');
 const table=element('div','clutch');
 const header=element('div','',null,table);
 for(const s of ['编号','产卵','孵化','结茧','羽化','送达'])element('span','',s,header);
 const focus=memberId||active?.id;
 for(const a of family){
  const line=btn(null,()=>familyPick(a.id),table,'');
  line.setAttribute('aria-pressed',String(focus===a.id));
  line.setAttribute('aria-label','#'+a.id+' '+a.label+' · '+a.action+' · 打开个体记录');
  element('span',a.alive?'':'farewell','#'+a.id+(a.alive?'':'†'),line);
  firstKeys.forEach((k,i)=>{
   const h=a.marks[k],cell=element('span',timeline[i]?.id===a.id?'pioneer':'',h==null?'—':1+Math.floor(h/24),line);
   if(h!=null)cell.title=clock(h)
  })
 }
 para('数字是模拟天数。金色下划线标出全巢最早的记录，† 表示已死亡。点一行可看完整履历。','muted')
}
function survey(){
 const n=v.nest,rooms=v.rooms;
 para(rooms.length?'从第一条竖井到第 '+rooms.length+' 室':'最初的竖井','lead');
 const fig=element('figure','nest-plate');
 const cap=element('figcaption','',null,fig);
 const draw=h=>{
  const old=h<v.hour;
  const visible=rooms.filter(a=>a.built<=h);
  let lines='<path d="M0 15H300" stroke="#b7b477" stroke-width="3"/>';
  const x=t=>3*t.x,y=t=>16+2.1*(t.y-30);
  if(visible.length)lines+='<path d="M'+x(n)+' 15V'+y(visible[0])+'" stroke="#d5ab70" stroke-width="3"/>';
  else if(!old&&n.depth>0)lines+='<path d="M'+x(n)+' 15v'+n.depth*2.1+'" stroke="#d5ab70" stroke-width="3"/>';
  visible.forEach(r=>{
   const origin=rooms[r.from-1];if(!origin)return;
   lines+='<path d="M'+x(origin)+' '+y(origin)+' L'+x(r)+' '+y(r)+'" stroke="#bf8e59" stroke-width="2.6"/>'
  });
  visible.forEach(r=>{
   const done=r.finished<=h||(!old&&r.progress===1);
   lines+='<ellipse cx="'+x(r)+'" cy="'+y(r)+'" rx="13" ry="10" fill="'+(done?'#d9b47f':'#5c402b')+'" stroke="#f2d698" stroke-width="1" '+(done?'':'stroke-dasharray="2 2"')+'/>';
   lines+='<text x="'+x(r)+'" y="'+(y(r)+3.7)+'" fill="'+(done?'#23170b':'#ffdfad')+'" font-size="11" font-weight="600" text-anchor="middle">'+r.id+'</text>'
  });
  fig.querySelector('svg')?.remove();
  art(fig,'0 0 300 '+Math.max(90,...rooms.map(r=>y(r)+18)),lines);fig.append(cap);
  cap.textContent=clock(h)+' · 已动工 '+visible.length+' 室'+(visible.length?' · 虚线表示在建':'')
 };
 const start=mode==='copy'?copied.start:0;
 draw(v.hour);
 if(inRange(v.hour)&&v.hour>start){
  const range=element('input','pathinput');range.type='range';range.min=start;range.max=v.hour;range.step=1;range.value=v.hour;
  range.setAttribute('aria-label','巢室动工时间');range.oninput=()=>draw(+range.value);
  btn('回看剖面与室内成员',()=>past(+range.value),ui,'act yellow');
  para('图中按各室开工、完工时刻显示位置。进入回看可看当时的开挖进度。','muted')
 }
 stat('累计搬土',fmt(v.stats.soilMoved)+' 份');stat('已完工',rooms.filter(r=>r.progress===1).length+' / '+rooms.length+' 室');
 if(!rooms.length)stat('初生室工程',pct(n.progress));
 for(const r of [...rooms].reverse()){
  row(r.name+' · '+(r.progress===1?'完工':pct(r.progress)),(r.from?'起于第 '+r.from+' 室，':'')+'由 #'+r.by+' 开挖。'+(r.finished!=null?'完成于'+clock(r.finished)+'。':''),clock(r.built)+' 动工',()=>pick('room:'+r.id));
  if(inRange(r.built))btn('回到第 '+r.id+' 室动工时',()=>past(r.built,r.by))
 }
 if(inRange(0))btn('回到蚁后落地时',()=>past(0,1))
}
function roles(){
 const {roles:r}=v.work;
 const labels={callow:'刚羽化',nurse:'照料与转移',dig:'扩巢',outside:'外出',home:'巢务与交付',winter:'越冬',rest:'休息',sick:'休养'};
 if(!v.counts.workers)para(v.ended?'这一巢的活动已经结束。':v.queen.alive?'此刻还没有工蚁，蚁后正在'+activity(v.queen)+'。':'巢内已没有工蚁。','lead');
 else{
  para('共 '+v.counts.workers+' 只工蚁 · '+clock(v.hour),'lead');
  const bar=element('div','rolebar');bar.setAttribute('aria-hidden','true');
  Object.entries(labels).forEach(([key,name])=>{
   if(!r[key])return;
   element('i','',null,bar).style.cssText='background:'+roleColors[key]+';flex:'+r[key];
   const row=element('div','stat');
   const label=element('div','rolekey',null,row);element('i','',null,label).style.backgroundColor=roleColors[key];element('span','',name,label);
   element('b','',r[key]+' 只',row)
  });
  para('画面中工蚁头顶的色点与上方分工对应。大群落画面为抽样，计数涵盖所有工蚁。','muted');
  para('年轻工蚁更常照料幼体。巢内食物需求、天气和年龄都影响出巢选择。成蚁达到 8 只后，工作经历、能量和水分也会影响分工。','muted')
 }
 head('从建群到今天');
 stat('蚁后喂食 / 工蚁喂食',fmt(v.stats.care)+' / '+fmt(v.stats.workerCare)+' 次');
 stat('越冬 / 婚飞',fmt(v.stats.winters)+' 次 / '+fmt(v.stats.flights)+' 只');
 stat('外出未归 / 全部死亡',fmt(v.stats.lost)+' / '+fmt(v.stats.deaths)+' 只');
 chart();
 if(v.years?.length){
  head('建群年鉴');
  para('从落地起每 365 天一页，每个模拟日末记录一次。点开可回看当年的工蚁数量峰值。','muted');
  for(const p of [...v.years].reverse()){
   const label='第 '+p.year+' 年 · '+fmt(p.workers)+' 只工蚁 · '+p.rooms+' 室';
   const text='工蚁羽化 '+fmt(p.born)+' 只，死亡共 '+fmt(p.deaths)+' 只，婚飞 '+fmt(p.flights)+' 只，送达 '+fmt(p.deliveries)+' 次。';
   const small='截至第 '+Math.ceil(p.until/24)+' 天 · 日末峰值 '+fmt(p.peak)+' 只';
   const stamp=p.peak?p.peakAt:p.until;
   if(inRange(stamp))row(label,text,small+' ↗',()=>past(stamp));
   else{const item=element('div','record');element('small','',small,item);element('b','',label,item);element('span','',text,item)}
  }
 }
 const keys=['winter','awake','spring','wing','flight','orphan','end'];
 for(const e of v.milestones.filter(e=>keys.includes(e.type)))row(e.title,e.text,clock(e.hour),()=>inRange(e.hour)?past(e.hour,e.ant):toast('请在对应世界中回看。'));
 if(mode!=='past')btn('去推演中改变分工条件',()=>show('fork'))
}
function scent(){
 const {left,right,leftChance,persistence,cues}=v.work;
 para(v.trails.length?'地表有 '+v.trails.length+' 段气味痕迹。':v.nest.open?'地表还没有明显的气味痕迹。':'巢口尚未打开，地表暂无引路气味。','lead');
 const strip=element('figure','nest-plate');
 const nx=v.nest.x*3;
 let svg='<path d="M0 52H300" stroke="#7a684e" stroke-width="1"/>';
 for(const seg of v.trails){
  const h=4+34*seg.strength;
  svg+='<rect x="'+(seg.x1*3)+'" y="'+(51-h)+'" width="5.8" height="'+h+'" fill="#94edbd" opacity="'+(.35+.65*seg.strength)+'"/>';
 }
 for(const f of v.food){
  svg+='<circle cx="'+f.x*3+'" cy="57" r="2.8" opacity="'+(f.amount>0.12?1:.25)+'" fill="'+(f.type==='sugar'?'#ffc976':'#d89294')+'"/>';
 }
 svg+='<path d="M'+nx+' 20V52" stroke="#fdf1cc" stroke-width="1.4" stroke-dasharray="3 2"/><text x="'+nx+'" y="14" fill="#fff0ce" text-anchor="middle" font-size="11">巢口</text>';
 art(strip,'0 0 300 66',svg);
 element('figcaption','','绿柱是气味强度，金点是甜食，粉点是虫体。',strip);
 stat('左 / 右感受到的强度',fmt(left)+' / '+fmt(right));
 stat('不靠记忆时向左 / 向右',pct(leftChance)+' / '+pct(1-leftChance));
 stat('按当前雨量每小时保留',pct(persistence));
 para('绿线越粗，留下的气味越强。雨会加速气味消退。记得食物位置的工蚁有机会沿熟悉的方向出发。','muted');
 head('正在外出的工蚁');
 stat('按记忆 / 受气味影响 / 探索',cues.memory+' / '+cues.trail+' / '+cues.explore);
 for(const a of v.ants.filter(a=>a.cue).slice(0,8))row('#'+a.id+' · '+a.action,a.why,'离巢依据 · '+a.cue,()=>pick(a.id));
 const first=v.milestones.find(m=>m.type==='trail');
 if(first&&inRange(first.hour))btn('回到第一次铺路',()=>past(first.hour,first.ant),ui,'act yellow');
 if(mode==='copy'&&!viewRef&&!v.ended&&v.trails.length)btn('只洗去实验巢的气味',()=>task({cmd:'act',op:'wash',value:1}));
 if(mode!=='past')btn('查看地表食源',()=>useLayer('trails'))
}

function diary(){
 setHeader('巢中纪事','FIELD JOURNAL');atlasLink();
 const tabs=element('div','flex');
 for(const [k,text] of [['first','第一次'],['recent','近况'],...(mode==='live'?[['all','档案']]:[])]){
  btn(text,async()=>{journalTab=k;if(k==='all')archive=await get('api/journal').catch(()=>null);if(panel==='diary')show('diary')},tabs,'pill'+(journalTab===k?' active':''))
 }
 if(mode==='live'||mode==='copy'&&!viewRef){
  const start=mode==='copy'?copied.start:0;
  const title=para('回看至 '+clock(v.hour));const range=element('input','');
  range.type='range';range.setAttribute('aria-label','选择回看时间');range.min=start;range.max=v.hour;range.value=v.hour;
  range.oninput=()=>title.textContent='回看至 '+clock(+range.value);
  btn('看这一刻',()=>past(+range.value))
 }
 if(mode==='past')btn(oldCopy?'返回推演':'回到现在',back,ui,'act yellow');
 const list=journalTab==='first'?v.milestones:journalTab==='all'&&mode==='live'?archive||v.events:v.events;
 if(!list.length)para('还没有新的记录。');
 for(const e of list){
  const available=mode!=='past'&&!viewRef&&(mode!=='copy'||e.hour>=copied.start);
  row(e.title,e.text||e.detail,clock(e.hour)+(available?'　回看 ↗':''),()=>{if(available)past(e.hour,e.ant);else if(e.ant)pick(e.ant);else toast('这是已有记录。')})
 }
}
let playing=false,playTimer=null,until=0;
function stopPlay(){
 if(!playing)return;
 clearTimeout(playTimer);playing=false;brief()
}
function nextFrame(){
 if(!playing)return;
 if(mode!=='copy'||busy||document.hidden||v.ended||v.hour>=until){stopPlay();return}
 playTimer=setTimeout(()=>{if(playing)task({cmd:'step',n:1,play:true})},1150)
}
function play(){
 if(busy)return;
 close();viewRef=false;update(copied.view);scene.home();playing=true;until=v.hour+168;brief();nextFrame()
}
let focusAfter=null,traceAfter=false,goal='',firstStep=false,autoFrame=false;
function presentPast(frame,ant,copy,trace=false){
 close();mode='past';oldCopy=copy;viewRef=false;focusDetails=null;update(frame,true);
 if(trace)show('journey');
 if(ant&&frame.ants.some(a=>a.id===ant))scene.focus(ant);
 if(!trace)toast('回看 · '+clock(frame.hour)+'　'+(frame.events.find(e=>e.hour===frame.hour)?.title||'时间已停驻'))
}
async function past(hour,ant,trace=false){
 if(busy||mode==='past'&&!trace)return;
 clearTimeout(notice);$('toast').hidden=true;
 if(mode==='copy'||oldCopy){focusAfter=ant;traceAfter=trace;task({cmd:'look',hour,ant});return}
 const t=++opid;
 try{const frame=await get('api/frame?hour='+hour+'&ant='+(ant||0));if(t===opid)presentPast(frame,ant,false,trace)}catch(e){toast(e.message)}
}
function wait(text){busy=true;$('wait').querySelector('span').textContent=text;$('wait').hidden=false}
function clearWait(){busy=false;$('wait').hidden=true}
function task(data){
 if(!bee||busy)return;
 if(data.cmd==='reset')sandboxPins=[];if(data.play)busy=true;else wait(data.cmd==='look'?'复原这一刻…':'正在推演…');goal=data.target||'';autoFrame=!!data.play;
 bee.postMessage(data)
}
function fail(){clearWait();back();toast('推演中断，已回到主巢。')}
async function startCopy(grove=false,at=v.hour,fast=false){
 if(busy)return;
 clearTimeout(notice);$('toast').hidden=true;const token=++opid;
 wait('正在复制这一刻…');
 try{
  const world=await get('api/copy?hour='+(grove?0:at));if(token!==opid)return;
  bee?.terminate();bee=new Worker('lab.js');quickGoal=fast;stepIndex=-1;memberId=0;bee.onerror=fail;sandboxPins=[];firstStep=true;autoFrame=false;
  bee.onmessage=({data:d})=>{
   if(token!==opid)return;
   if(d.error)return fail();
   if(d.progress)return wait('已推演至第 '+d.days+' 天…');
   if('detail' in d){if(!d.detail)toast('当前档案没有该编号。');else if(picked===d.id&&panel==='individual'){focusDetails=d.detail;show(panel);spot(d.id)}return}
   clearWait();
   if(d.frame){presentPast(d.frame,focusAfter,true,traceAfter);return}
   const reset=firstStep||d.view.hour<v.hour||d.view.day-v.day>=5;
   if(firstStep)close();
   journalTab='first';focusDetails=null;copied=d;viewRef=viewRef&&!firstStep&&!goal&&!autoFrame;oldCopy=false;mode='copy';update(viewRef?d.ref:d.view,reset);
   if(quickGoal&&firstStep&&!v.ended&&!v.stats.deliveries){
    firstStep=false;task({cmd:'step',n:3600,target:'firstFood'});return
   }
   if(quickGoal){quickGoal=false;openAtlas()}
   else if(!autoFrame&&(firstStep||panel!=='fork'))show('fork');
   if(autoFrame&&playing){
    const event=v.milestones.find(e=>e.hour===v.hour);
    if(event||v.ended||v.hour>=until){stopPlay();toast(event?.title||'播放已暂停')}else nextFrame()
   }
   if(firstStep&&grove)toast('来自一木的一滴花蜜，落在了推演中的巢口。',4500);
   if(goal){
    const e=v.milestones.find(e=>goal==='firstFood'?['sugar','protein'].includes(e.type):e.type===goal);
    if(e){toast(e.title+'　·　'+clock(e.hour));if(e.ant)scene.focus(e.ant)}
    else toast(v.ended?'这一巢结束了。':'150 天内尚未发生，试着再往前走。')
   }
   firstStep=false;goal='';
  };
  bee.postMessage({cmd:'init',world,grove})
 }catch(e){clearWait();toast(e.message)}
}
const aims=[['sealed','封巢'],['egg','第一枚卵'],['hatch','幼虫孵化'],['pupa','结茧'],['eclose','首只工蚁'],['open','打开巢口'],['firstFood','首次送达'],['expand','开挖新室']];
function fork(){
 if(mode!=='copy'){
  setHeader('从这一刻分岔','WHAT IF');
  if(oldCopy){para('正在回看副本中的一刻。');btn('回到推演',back,ui,'act yellow');return}
  para('一场雨，会改变这一窝的命运吗？','lead');
  para('复制同一刻的蚁群和天气，让两份副本一起往前走。你可以改变其中一份，再对照另一份。');
  btn('从此刻推演',()=>startCopy(),ui,'act yellow',v.ended);
  if(v.hour>0)btn('从蚁后落地开始',()=>startCopy(false,0));
  para('副本只在这个页面里运行。回到主巢或刷新页面时会丢弃副本，栖岛上的主巢不受影响。','muted');
  if(mode==='live')btn('调整主巢的时钟',()=>show('settings'));
  return
 }
 setHeader('平行的巢','DAY '+v.day+'  /  分岔于 '+day(copied.start));
 const a=copied.view,b=copied.ref;
 const tabs=element('div','flex');
 for(const [i,l] of [[false,'实验巢'],[true,'对照巢']])btn(l,()=>{viewRef=i;focusDetails=null;update(i?b:a)},tabs,'pill'+(viewRef===i?' active':'')); 
 if(!a.ended){
  const next=aims.filter(([k])=>k==='firstFood'?!a.stats.deliveries:!a.milestones.some(m=>m.type===k));
  if(next.length){
   const g=grid();for(const [k,name] of next.slice(0,1).concat(next.filter(([k])=>['eclose','firstFood'].includes(k)&&k!==next[0][0])).slice(0,3))btn('到'+name,()=>task({cmd:'step',n:3600,target:k}),g,'act yellow')
  }
  btn('▷ 逐时播放 · 遇到大事暂停',play);
  const g=grid();for(const [n,l] of [[1,'1 小时'],[6,'6 小时'],[24,'1 天'],[240,'10 天'],[2160,'90 天'],[8760,'1 年']])btn('＋ '+l,()=>task({cmd:'step',n}),g);
  if(!viewRef){
   head('只改变实验巢');const f=grid();
   for(const [op,val,name] of [['rain',1,'暴雨 12 小时'],['tree',0,'切断蜜露'],['sugar',.5,'加一滴花蜜'],['protein',.5,'添一块虫体']])btn(name,()=>task({cmd:'act',op,value:val}),f);
   if(v.nest.open){
    btn('清除气味痕迹',()=>task({cmd:'act',op:'wash',value:1}),f,'act',!v.trails.length);
    btn('地表断粮 7 天',()=>task({cmd:'act',op:'scarcity',value:1}),f);
    btn('疾病休养 3 天',()=>task({cmd:'act',op:'illness',value:1}),f,'act',!v.counts.workers);
    para('疾病只模拟暂时减员。按编号让约半数工蚁在巢内暂停工作，不模拟具体病原或传播。','muted')
   }
   if(v.shortage)stat('食源恢复倒计时',v.shortage+' 小时');
   if(v.sick)stat('休养剩余',v.sick+' 小时');
   if(copied.inputs.some(i=>i.op==='tree'))btn('恢复蜜露补给',()=>task({cmd:'act',op:'tree',value:1}));
  }else para('当前查看对照巢。切回实验巢即可改变环境。','muted');
 }else para('实验巢已经结束。可回看纪事或重来一次。');
 if(copied.inputs.length){
  const i=copied.inputs.at(-1);para(clock(i.at)+' · '+({rain:'暴雨',tree:i.value?'恢复蜜露':'切断蜜露',sugar:copied.grove&&copied.inputs.length===1?'来自一木的花蜜':'补充花蜜',protein:'补充虫体',wash:'洗去气味',illness:'部分工蚁休养',scarcity:'暂停地表补给'})[i.op],'muted')
 }
 atlasLink();head('实验巢  /  对照巢');
 for(const [l,f] of [['工蚁',s=>s.counts.workers],['正在照料',s=>s.work.roles.nurse],['外出',s=>s.counts.foragers],['气味路段',s=>s.trails.length],['婚飞',s=>s.stats.flights],['幼体',s=>s.counts.eggs+s.counts.larvae+s.counts.pupae],['食物送达',s=>s.stats.deliveries],['积水',s=>pct(s.nest.water)],['死亡',s=>s.stats.deaths],['公共能量',s=>fmt(s.nest.energy)]])stat(l,f(a)+'  /  '+f(b));
 para('两巢从同一份存档出发。各自的行动会影响后续随机结果。逐时播放一次最多 7 天，点左上角暂停。跳到事件一次最多推演 150 天。','muted');
 btn('回到分岔时刻',()=>task({cmd:'reset'}));btn('丢弃副本，返回主巢',back)
}
let editing=false;
async function control(action,value){
 if(editing||mode!=='live'||!live.admin)return;
 editing=true;
 try{live=await get('api/control',{method:'POST',headers:{'Content-Type':'application/json','X-EvoWorld':'1'},body:JSON.stringify({action,value})});update(live.view);toast('主巢时钟已更新')}catch(e){toast(e.message)}finally{editing=false}
}
function settings(){
 setHeader('时间的流速','CLOCK');stat('模拟日期','第 '+v.year+' 年 '+v.month+' 月 '+v.date+' 日');stat('累计时间',fmt(v.hour)+' 小时');
 if(mode!=='live'){btn('回到'+(oldCopy?'推演':'主巢'),back);return}
 para('现实中的一小时，主巢度过 '+live.speed+' 小时。关掉页面，主巢仍由小主机照管。');
 if(!live.admin){para('管理员可以调整主巢时钟。你也可以自己推演。');btn('试试推演',()=>show('fork'));return}
 if(v.ended){para('这一巢已经结束。可在纪事中回看。');return}
 head('主巢设置 · 所有访客共享');const f=grid();
 for(const n of [1,6,24,72,144])btn(n+'×'+(n===24?' · 默认':''),()=>control('speed',n),f,'act'+(live.speed===n?' active':''));
 btn(live.running?'暂停主巢':'继续主巢',()=>control('running',!live.running),f);
 para('一个模拟小时结算一次。加快后已发生的事无法撤销。','muted');btn('只快进一份副本',()=>show('fork'))
}
function help(){
 setHeader('在泥土之下','LASIUS NIGER');
 para('先找那只刚落地的蚁后。','lead');para('点她，看她为什么停下，为什么搬土。沿时间线回看一枚卵，直到它第一次自己走出巢穴。');
 head('怎么观察');para('拖动剖面，滚轮或双指缩放。点击个体、食物或巢室查看详情。关注的编号可从「蚁群」找回，栖岛关注跟随账号同步，本机标记仅保存在当前浏览器。右侧取景框回到全景，顶部相机保存此刻。按 Esc 合上面板。');
 head('入巢 · 三维观察');
 para('蚁后在完工的巢室里时，点左上角「入巢」就能贴着土面看她。试试拖动环视、轻点跟焦，或者打开「巡镜」。这里读取进入时的模拟记录，重建一小块巢室。定格、慢放和拍照不会改变蚁群的生长。需要支持 WebGL 2 的浏览器。');
 if(readyRoom())btn('入巢 · 自动巡镜',()=>openDen('tour'));
 btn('三号的五十天 · 独立推演',()=>openDen('study'));
 head('微距观察');para('点右侧「微距」跟拍蚁后，也可以先点选一只工蚁或幼体，再从个体档案进入微距。拖动画面可自由取景，按 Esc 或「回到巢穴」退出。微距会补画整理卵堆时的探触和停顿。看蚁后照料幼体时，点底部「育幼镜」可以对照刚刚探过的同窝个体。');
 head('第一窝 · 育幼镜');para('等蚁后产下第一枚卵，点左上角的育幼镜。拖动时间轴，按小时回看。点同窝对照，在同一时刻比较两只的发育进度。透光和局部放大仅改变插图，镜头打开后记录停在打开时的一刻，主巢照常运行。');
 if(v.firstBrood?.length)btn('打开育幼镜',()=>seeBrood());
 head('想先看工蚁？');para('打开推演，在副本中快进。第一次运回的食物会记下采集者和接收者。');btn('进入推演',()=>show('fork'),ui,'act yellow');
 head('关于这个模型');para('以黑园蚁的独立封闭建群为原型。蚁后消耗自身储备养育第一窝，后续受气候、食物、照料和拥挤影响。主巢选用了能观察到多代更替的随机种子。');
 para('天气为季节模拟。收支单位、寿命与群落规模经过简化，巢室和个体大小经过调整，落脚、转身和探触是依据逐时记录补画的动作，微距呈现的是模拟细节。画面最多同时显示约 400 只，数量上限约两千。开局与统计均不能用于预测野外种群。','muted')
}
async function poll(){
 if(polling||editing||document.hidden)return;
 polling=true;
 try{
  const r=await get('api/state');
  if(editing||live&&r.updated<live.updated)return;
  const changed=!live||r.tick!==live.tick||r.running!==live.running||r.speed!==live.speed||r.admin!==live.admin;
  live=r;
  if(mode==='live'&&changed){focusDetails=null;update(live.view)}
  if(!opened){
   opened=true;const q=new URLSearchParams(location.search);
   if(q.get('den')==='study'){
    history.replaceState(null,'',location.pathname);openDen('study',null,Number(q.get('plate'))-1)
   }else if(q.has('den')){
    history.replaceState(null,'',location.pathname);
    const id=/^[1-9]\d{0,9}$/.test(q.get('ant'))?Number(q.get('ant')):0;
    if(q.has('moment')){
     const hour=Number(q.get('moment'));
     if(!/^\d+$/.test(q.get('moment'))||hour>v.hour){toast('这段巢室记录还不可用。');return}
     await past(hour,id);
     if(mode!=='past'||v.hour!==hour)return
    }
    const subject=v.ants.find(a=>a.id===id)||v.firstBrood?.find(a=>a.id===id);
    openDen(q.get('den'),subject)
   }else if(q.has('brood')&&/^\d{1,5}$/.test(q.get('brood'))){
    const id=+q.get('brood');
    if(id>1&&!v.firstBrood?.some(a=>a.id===id))pick(id);
    else if(v.firstBrood?.length)seeBrood(id);else openAtlas('first');
    history.replaceState(null,'',location.pathname)
   }else if(['1','rooms','jobs','scent'].includes(q.get('archive'))){
    openAtlas(q.get('archive')==='1'?'first':q.get('archive'));history.replaceState(null,'',location.pathname);
   }else if(q.get('lab')==='1'){show('fork');history.replaceState(null,'',location.pathname)}
   else if(q.get('grove')==='1')startCopy(true);
   else if(q.has('moment')&&/^\d+$/.test(q.get('moment'))&&+q.get('moment')<=v.hour)past(+q.get('moment'),+q.get('ant'));
   else if(!q.has('moment')&&/^[1-9]\d{0,9}$/.test(q.get('ant'))){pick(+q.get('ant'));history.replaceState(null,'',location.pathname)}
   if(q.has('moment')||q.has('grove'))history.replaceState(null,'',location.pathname)
  }
 }catch(e){if(!v)$('clock').textContent='等待重新连接';toast(e.message)}finally{polling=false}
}
function toggle(p){if(panel===p)close();else show(p)}
document.querySelectorAll('[data-pan]').forEach(b=>b.onclick=()=>{if(!v)return;stopPlay();const p=b.dataset.pan;if(p==='individual'&&(picked!==1||panel!==p))pick(1);else toggle(p)});
document.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>scene.zoom(+b.dataset.zoom));
$('reset').onclick=()=>scene.reset();$('close').onclick=close;
$('cancel').onclick=()=>{back();toast('已停止推演，副本已丢弃。')};
$('story').onclick=()=>{journalTab='recent';toggle('diary')};$('miniCounts').onclick=()=>toggle('nest');
$('help').onclick=()=>toggle('help');$('when').onclick=()=>toggle('settings');$('clockMode').onclick=()=>playing?stopPlay():toggle(mode==='live'?'settings':'fork');$('backNow').onclick=back;
function fold(){$('noteBody').hidden=folded;$('fold').setAttribute('aria-expanded',String(!folded))}
$('fold').onclick=()=>{folded=!folded;localStorage.setItem('ant.fold',folded?'y':'n');fold()};fold();
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen()}catch{toast('这个浏览器暂不支持全屏。')}};
$('snapshot').onclick=()=>{
 if(!v)return;
 const c=document.createElement('canvas'),s=scene.canvas;c.width=s.width;c.height=s.height;
 const x=c.getContext('2d');x.drawImage(s,0,0);const z=Math.max(12,Math.min(c.width/30,c.height/23));
 x.font='500 '+z+'px serif';x.fillStyle='#fff4da';x.shadowColor='#221307';x.shadowBlur=7;
 x.fillText('蚁境  /  '+clock(v.hour)+'  ·  '+(mode==='live'?'主巢':mode==='copy'?'推演':'回看'),z,c.height-z);
 const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='蚁境-'+mode+'-'+v.hour+'.png';a.click()
};
let audio=null,sound=false;
async function listen(){
 try{if(sound&&!document.hidden){if(!audio){audio=new Audio('meadow.mp3');audio.loop=true;audio.volume=.22}await audio.play()}else audio?.pause()}catch{sound=false;toast('未能播放环境音。')}
 $('sound').setAttribute('aria-pressed',String(sound));icon($('sound'),sound?'sound':'mute')
}
$('sound').onclick=()=>{sound=!sound;listen()};
document.addEventListener('visibilitychange',()=>{listen();if(!document.hidden){poll();readFollows()}else stopPlay()});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!den.open&&!nursery.isOpen()){if(macroId!=null)scene.home();else if(playing)stopPlay();else if(panel)close();else if(mode!=='live'&&!busy)back()}});
readFollows();poll();setInterval(poll,14000);
})();
