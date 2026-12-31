'use strict';
const $=id=>document.getElementById(id), fmt=n=>n.toLocaleString('zh-CN');
const labels=['A–D','C','B★'],colors=['#6ce7c8','#c0abff','#ffbf6f'],need=[8,8,3],biomes=['外海','浅海','潮间带','陆地'];
const {clamp,palettes}=OceanMap;
const map=$('map'),ctx=map.getContext('2d'),tile=document.createElement('canvas');
tile.width=tile.height=128;
const buffer=tile.getContext('2d');
let atlas,frame,state,focusIndex,layer='terrain',metric=2,zoom=1,originX=0,originY=0;
let selected=null, days=[], animation=null, revision=0, busy=false, pending='', timer, toastTimer, hover=null;
let connected=false, commandVersion=0;
const info=(id,text)=>$(id).textContent=text;
const activeButtons=(container,key,value)=>$(container).querySelectorAll('button').forEach(b=>{
  const on=String(value)===b.dataset[key];
  b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));
});
function toast(text){
  info('toast',text);$('toast').hidden=false;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3000);
}
function warning(message){
  $('warning').hidden=!message; info('warning',message||'');
}
function led(text,css){
  info('state',text);$('state').className='badge '+css;
}
function icon(button,id,text){
  $(button).querySelector('use').setAttribute('href','#i-'+id);
  $(button).querySelector('span').textContent=text;
}
const decompress=typeof DecompressionStream==='function';
async function request(url,packed=false,options={}){
  if(packed&&!decompress)url+=(url.includes('?')?'&':'?')+'plain=1';
  const controller=new AbortController(), guard=setTimeout(()=>controller.abort(),18000);
  try{
    const res=await fetch(url,{signal:controller.signal,cache:'no-store',...options});
    if(res.status===401 || res.redirected)throw Error('登录已过期，请返回门户重新登录。');
    if(res.status===403)throw Error('当前账号没有操作权限。');
    if(res.status===409)throw Error('另一条操作正在执行，请稍候。');
    if(res.status===404)throw Error('这一天已移出回放范围，请返回实时。');
    if(!res.ok)throw Error('小主机暂未响应，正在重新连接。');
    return await (packed&&decompress?new Response(res.body.pipeThrough(new DecompressionStream('gzip'))):res).json();
  }finally{clearTimeout(guard)}
}
function updateControls(){
  const locked=!connected || !state?.admin || !state?.ready || !!state.fault || !!pending;
  $('startSim').disabled=locked || state.running;
  $('stopSim').disabled=locked || !state.running;
  $('actions').querySelectorAll('button').forEach(b=>b.disabled=locked);
  $('runControls').setAttribute('aria-busy',String(!!pending));
  if(!connected)return led('未连接','bad');
  if(state.fault)return led('异常','bad');
  if(!state.ready)return led('启动中','');
  if(pending==='pause')return led('正在存档','');
  if(pending==='run')return led('正在启动','');
  led(state.running?'运行中':'已停止',state.running?'ok':'');
}
function clock(){
  const s=state;
  $('actions').hidden=!s.admin;$('readonly').hidden=s.admin;
  updateControls();
  info('day','第 '+(Math.floor(s.tick/1200)%100+1)+' 日');
  info('year','第 '+fmt(Math.floor(s.tick/120000)+1)+' 年');
  $('dayBar').style.width=(s.tick%1200/12)+'%';
  info('ticks',fmt(s.tick)+' 步');
  info('tps',s.fault?'等待同步':s.running?(s.tps?Number(s.tps).toFixed(1)+' 步/秒':'计速中'):'0 步/秒');
  info('saved','已存至 '+fmt(s.saved)+' 步');
  activeButtons('speeds','speed',s.speed);
  days=s.points.map(p=>p[0]);
  $('range').max=days.length;
  $('range').disabled=false;
  $('playback').disabled=days.length===0;
  if(selected!==null&&!days.includes(selected)){
    stopFilm();selected=null;revision++;frame=null;
    toast('该日快照已轮换，已回到实时');
  }
  syncSlider();
}
function syncSlider(){
  const past=selected!==null;
  $('range').value=past?days.indexOf(selected):days.length;
  $('live').disabled=!past;info('live',past?'回到实时':'实时');
  info('lastDay',(state.tick/1200).toFixed(1)+' 天');
  info('timeNote',days.length>11&&days[11]>13200?'最初 10 天 + 最近 100 天':'逐日快照');
  info('when',past?'已过 '+selected/1200+' 天 · 回看':'已过 '+(state.tick/1200).toFixed(2)+' 天');
}
async function poll(){
  clearTimeout(timer);
  if(busy || pending)return;
  busy=true;
  const version=commandVersion;
  try{
    const s=await request('api/state');
    if(version!==commandVersion)return;
    state=s;connected=true;warning(s.fault);
    if(!s.ready){updateControls();if(s.fault)info('ticks','暂无模拟数据');return}
    clock();
    if(!atlas){atlas=await request('api/atlas',true);focusIndex=atlas.site}
    if(selected===null && (!frame||frame.status.tick<s.tick||frame.status.tick>s.tick+1200)){
      await showFrame(null);
    }
  }catch(e){
    if(version!==commandVersion)return;
    connected=false;updateControls();
    warning(e.message.includes('登录')?e.message:'连接中断，显示上一次收到的画面。正在重连小主机。');
  }finally{
    busy=false;
    timer=setTimeout(poll,document.hidden?12000:state?.running&&selected===null?1500:3000);
  }
}
async function control(action,value){
  if(pending||!connected||!state?.admin||!state.ready||state.fault)return;
  if((action==='run' && state.running)||(action==='pause' && !state.running))return;
  commandVersion++;
  pending=action;updateControls();
  try{
    const res=await request('api/control',false,{method:'POST',headers:{'Content-Type':'application/json','X-Evoworld':'1'},body:JSON.stringify({action,value})});
    if(!res.ok || (action==='pause' && (res.running || res.saved!==res.tick)) || (action==='run' && !res.running))throw Error('操作尚未确认，正在同步小主机状态。');
    Object.assign(state,res);clock();
    toast(action==='save'?'已保存至第 '+fmt(res.saved)+' 步':action==='speed'?'目标速度已调至 '+value+' 步/秒':action==='pause'?'已停止并保存至第 '+fmt(res.saved)+' 步':'已从第 '+fmt(res.tick)+' 步继续模拟');
  }catch(e){connected=false;toast(e.name==='AbortError'?'请求超时，正在同步小主机状态。':e.message)}
  finally{pending='';updateControls();poll()}
}
async function showFrame(t){
  const key=++revision;
  const f=await request('api/frame'+(t===null?'':'?tick='+t),true);
  if(revision!==key || selected!==t)return;
  if(f.grid.length!==16384 || (t!==null && f.status.tick!==t))throw Error('快照不完整');
  frame=f;render();
}
async function select(t){
  if(!atlas || !state)return;
  selected=t;syncSlider();
  try{await showFrame(t)}
  catch(e){stopFilm();toast(e.message);selected=null;frame=null;syncSlider();poll()}
}
function stopFilm(){
  clearTimeout(animation);animation=null;icon('playback','replay','回放');
}
async function advanceFilm(){
  const index=selected===null?0:days.indexOf(selected)+1;
  if(index>=days.length){stopFilm();await select(null);return}
  await select(days[index]);
  if(animation!==null)animation=setTimeout(advanceFilm,880);
}
$('playback').onclick=()=>{
  if(animation!==null){stopFilm();return}
  if(!atlas||!days.length)return;
  icon('playback','pause','停回放');animation=-1;
  if(selected===days.at(-1))selected=null;
  advanceFilm();
};
$('range').oninput=e=>{stopFilm();select(days[+e.target.value]??null)};
$('live').onclick=()=>{stopFilm();select(null)};
$('startSim').onclick=()=>control('run');
$('stopSim').onclick=()=>control('pause');
$('save').onclick=()=>control('save');
$('speeds').onclick=e=>{if(e.target.dataset.speed)control('speed',+e.target.dataset.speed)};
$('help').onclick=()=>$('guide').showModal();
$('layers').onclick=e=>{
  if(!e.target.dataset.layer)return;
  layer=e.target.dataset.layer;activeButtons('layers','layer',layer);
  $('shadeLabel').hidden=layer!=='terrain';
  if(layer==='ad'||layer==='c'||layer==='b')setMetric(['ad','c','b'].indexOf(layer));
  legend();raster();draw();
};
$('metrics').onclick=e=>{if(e.target.dataset.metric!==undefined)setMetric(+e.target.dataset.metric)};
function setMetric(index){metric=index;activeButtons('metrics','metric',index);chart()}
$('shade').onchange=()=>{raster();draw()};
$('markers').onchange=draw;
$('home').onclick=()=>{if(atlas){focusIndex=atlas.site;center();detail();draw()}};
$('plus').onclick=()=>magnify(zoom*2);
$('minus').onclick=()=>magnify(zoom/2);
$('zoom').onclick=()=>magnify(1);
function center(){
  const size=128/zoom;
  originX=clamp(focusIndex%128-size/2,0,128-size);
  originY=clamp((focusIndex>>7)-size/2,0,128-size);
}
function magnify(k){
  if(!frame)return;
  zoom=clamp(k,1,8);center();
  $('plus').disabled=zoom===8;$('minus').disabled=zoom===1;
  info('zoom',zoom+'×');draw();
}
function cell(event){
  const b=map.getBoundingClientRect(),n=128/zoom;
  const x=clamp(Math.floor((event.clientX-b.left)*n/b.width),0,n-1);
  const y=clamp(Math.floor((event.clientY-b.top)*n/b.height),0,n-1);
  return originX+x+128*(originY+y);
}
map.onclick=e=>{
  if(!frame)return;
  focusIndex=cell(e);hover=focusIndex;detail();draw();
};
map.onpointermove=e=>{if(frame&&e.pointerType==='mouse'){hover=cell(e);inspect()}};
map.onpointerleave=()=>{hover=null;inspect()};
map.addEventListener('wheel',e=>{
  if(!frame||e.ctrlKey||(!e.shiftKey&&zoom===1&&e.deltaY>0))return;
  e.preventDefault();magnify(e.deltaY<0?zoom*2:zoom/2);
},{passive:false});
map.onkeydown=e=>{
  if(!frame)return;
  const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(!dir)return;
  e.preventDefault();
  focusIndex=clamp((focusIndex%128)+dir[0],0,127)+128*clamp((focusIndex>>7)+dir[1],0,127);
  center();detail();draw();
};
function inspect(){
  $('inspect').hidden=hover===null||!frame;
  if(hover===null||!frame)return;
  const r=frame.grid[hover];
  const p=palettes[layer];
  const v=p? p.title+' '+(r[p.col]/p.scale).toFixed(p.scale===1?0:3):biomes[atlas.terrain[hover]]+' · 温度 '+(r[4]/1000).toFixed(3);
  info('inspect','('+hover%128+', '+(hover>>7)+')　'+v);
}
function legend(){
  const el=$('legend');el.replaceChildren();
  if(layer==='terrain'){
    for(const [name,color] of [['外海','#226a9e'],['浅海','#3ab6b3'],['潮间带','#ddd389'],['陆地','#739361'],['热泉','#ffac6a'],['原点','#f5f8ff']]){
      const span=document.createElement('span'),i=document.createElement('i');
      i.style.background=color;
      if(name==='热泉')i.style.transform='rotate(45deg)';
      if(name==='原点'){i.style.background='transparent';i.style.border='2px solid white';i.style.borderRadius='50%'}
      span.append(i,name);el.append(span);
    }
  }else{
    const p=palettes[layer],line=document.createElement('em');
    line.style.background='linear-gradient(90deg,'+p.stops.map(x=>'#'+x.toString(16).padStart(6,'0')).join(',')+')';
    el.append(p.title+'　0',line,p.max+' 及以上');
  }
}
function raster(){
  if(!frame)return;
  const data=OceanMap.image(atlas,frame.grid,frame.status.tick,layer,$('shade').checked);
  buffer.putImageData(new ImageData(data,128,128),0,0);
}
function dimensions(canvas,c){
  const w=canvas.clientWidth,h=canvas.clientHeight,ratio=Math.min(window.devicePixelRatio||1,2);
  const W=Math.round(w*ratio),H=Math.round(h*ratio);
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h);
  return [w,h];
}
function draw(){
  if(!frame)return;
  const [w,h]=dimensions(map,ctx),n=128/zoom,u=w/n;
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(tile,originX,originY,n,n,0,0,w,h);
  ctx.lineWidth=1;
  ctx.strokeStyle=zoom>=4?'#04142044':'#d7faff12';
  for(let j=0;j<=n;j+=zoom>=4?1:16){
    ctx.beginPath();ctx.moveTo(j*u,0);ctx.lineTo(j*u,h);
    ctx.moveTo(0,j*u);ctx.lineTo(w,j*u);ctx.stroke();
  }
  const pos=i=>[(i%128+.5-originX)*u,((i>>7)+.5-originY)*u];
  if($('markers').checked){
    for(const i of atlas.vents){
      const [x,y]=pos(i);const r=zoom>=4?5:3.5;
      ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r,y);ctx.lineTo(x,y+r);ctx.lineTo(x-r,y);ctx.closePath();
      ctx.strokeStyle='#71361e';ctx.fillStyle='#ffc178';ctx.lineWidth=1.25;ctx.fill();ctx.stroke();
    }
  }
  function reticle(i,color,r){
    const [x,y]=pos(i);
    ctx.save();ctx.translate(x,y);
    ctx.shadowColor='#032039';ctx.shadowBlur=4;ctx.lineWidth=1.7;ctx.strokeStyle=color;
    ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();
    for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(r-3,0);ctx.lineTo(r+5,0);ctx.stroke();ctx.rotate(Math.PI/2)}
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(0,0,2,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  if($('markers').checked && focusIndex!==atlas.site)reticle(atlas.site,'white',7);
  reticle(focusIndex,focusIndex===atlas.site?'white':'#ffdf89',Math.max(9,u*.54));
  inspect();
}
function detail(){
  if(!frame)return;
  const i=focusIndex,r=frame.grid[i];
  info('biome',biomes[atlas.terrain[i]]);
  info('coords','('+i%128+', '+(i>>7)+')');
  const tags=[i===atlas.site?'原始装配点':'自由选点'];
  if(atlas.vents.includes(i))tags.push('热泉上方');
  if(atlas.deposits[i])tags.push('矿床 '+atlas.deposits[i]);
  tags.push(OceanMap.sun(i,frame.status.tick)>0?'昼侧':'夜侧');
  info('spot',tags.join(' · '));
  info('temp',(r[4]/1000).toFixed(3));info('water',r[3]>0&&r[3]<500?'<0.001':(r[3]/1e6).toFixed(3));
  for(let j=0;j<3;j++){
    info('v'+j,r[j]+' / '+need[j]);
    $('fill'+j).style.width=(100*clamp(r[j]/need[j]))+'%';
  }
}
function stocks(){
  for(let j=0;j<3;j++){
    const item=document.createElement('div');item.className='quantity';
    const name=document.createElement('span');name.textContent=labels[j];name.style.color=colors[j];
    const bar=document.createElement('div');bar.className='meter';
    const fill=document.createElement('b');fill.id='fill'+j;fill.style.background=colors[j];bar.append(fill);
    const value=document.createElement('span');value.id='v'+j;value.textContent='— / '+need[j];
    item.append(name,bar,value);$('stock').append(item);
  }
}
function chart(){
  if(!frame)return;
  const s=frame.status,v=s.inventory.surface[metric],t=s.tick;
  let points=state.points.filter(p=>p[0]<t).map(p=>[p[0],p[1+metric]]);
  const last=points.at(-1),delta=v-(last?.[1]||0);
  points.push([t,v]);
  points=points.slice(-30);
  // Leave out the unsupported interval between the initial and rolling windows.
  const gap=points.findIndex((p,i)=>i>0&&p[0]-points[i-1][0]>1200);
  if(gap>0)points=points.slice(gap);
  const start=points[0][0];
  info('total',fmt(v));
  info('chartPeriod',selected===null?'实时':'回看');
  info('change',last&&t-last[0]<=1200?'较前一日末 '+(delta>0?'+':'')+fmt(delta):'');
  info('chartLeft',start===0?'起点':start/1200+' 天');
  info('chartRight',t===0?'初始值':+(t/1200).toFixed(2)+' 天');
  const canvas=$('chart'),c=canvas.getContext('2d'),[w,h]=dimensions(canvas,c);
  const max=Math.max(1,...points.map(p=>p[1])),color=colors[metric];
  const xy=([x,val])=>[4+(w-9)*(x-start)/Math.max(1,t-start),h-5-(h-13)*val/max];
  c.strokeStyle='#2c4451';c.lineWidth=1;c.setLineDash([3,4]);
  for(let i=0;i<3;i++){const y=8+i*(h-13)/2;c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
  c.setLineDash([]);c.beginPath();
  for(const p of points)c.lineTo(...xy(p));
  c.lineWidth=2;c.strokeStyle=color;c.lineJoin='round';c.stroke();
  const [x,y]=xy(points.at(-1));
  c.lineTo(x,h);c.lineTo(4,h);c.closePath();
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,color+'45');g.addColorStop(1,color+'00');c.fillStyle=g;c.fill();
  c.beginPath();c.arc(x,y,3.4,0,2*Math.PI);c.fillStyle=color;c.fill();
}
function render(){
  const s=frame.status;
  info('types',fmt(s.dictionary));info('joins',fmt(s.counts.joins));info('breaks',fmt(s.counts.breaks));info('life',fmt(s.life));
  let count=0;
  for(let i=0;i<frame.grid.length;i++){
    const r=frame.grid[i];
    if(atlas.terrain[i]<3 && r[3]>0 && r[0]>=8 && r[1]>=8 && r[2]>=3)count++;
  }
  info('qualified',fmt(count));
  const inv=s.inventory,ok=inv.difference===0&&inv.water===20531000000&&inv.atoms.join(',')==='3500000,1500000,2000000,800000,800000,1400000';
  info('audit',ok?'物质 · 水 · 能量 ✓':'存在异常');$('audit').classList.toggle('bad',!ok);
  const past=selected!==null;
  document.querySelector('.frameTime').textContent=past?'回看 · '+s.tick/1200+' 天':'当前';
  info('mapLabel',(past?'回看':'实时')+' · '+fmt(s.tick)+' 步');
  $('mapLabel').classList.toggle('past',past);
  raster();draw();detail();chart();
}
stocks();legend();
$('plus').disabled=false;$('minus').disabled=true;$('playback').disabled=true;
new ResizeObserver(()=>{draw();chart()}).observe($('map'));
new ResizeObserver(chart).observe($('chart'));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)poll();else stopFilm()});
poll();
