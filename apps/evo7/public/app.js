'use strict';
const $=id=>document.getElementById(id);
const icons={help:'M12 17v.2M9 9a3 3 0 1 1 4 3q-1 .5-1 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',pause:'M8 5v14M16 5v14',play:'M6 4l13 8-13 8Z',plus:'M12 5v14M5 12h14',minus:'M5 12h14',expand:'M9 4H4v5m16 0V4h-5M4 15v5h5m6 0h5v-5',drop:'M12 2Q5 11 5 14a7 7 0 1 0 14 0Q19 11 12 2ZM9 14q0 2 2 3',tune:'M3 6h3m4 0h11M3 12h11m4 0h3M3 18h6m4 0h8M6 4h4v4H6zM14 10h4v4h-4ZM9 16h4v4H9z',scan:'M9 3H3v6m18 0V3h-6M3 15v6h6m6 0h6v-6M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',tree:'M12 8v5M4 16v-3h16v3M9 2h6v6H9zM2 16h5v5H2zM17 16h5v5h-5Z',pulse:'M2 12h5l3-9 4 18 3-9h5',close:'M5 5l14 14M19 5 5 19'};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='pause'?3:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
for(let el of document.querySelectorAll('[data-i]'))el.innerHTML=icon(el.dataset.i);
const oldMorph=['均衡型','流线型','尖齿型','拾荒型','厚甲型'];
let animals=[],morph=[],mc=[],signalView=false;
const W=1440,H=900,D=120,P=Math.PI*2,colors=['#b3ed77','#66c7ff','#b49aff','#ffb86b','#ff8bad','#54e8c0'],names=['青柠','海蓝','紫藤','琥珀','蔷薇','薄荷'];
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),day=t=>Math.floor(t/D)+1;
const map=$('map'),ctx=map.getContext('2d'),tank=$('tank');
let world,series=[],chosen=0,follow=false,feeding=false,stream,online=false,tipTimer,zoom=1,cx=W/2,cy=H/2,sw=0,sh=0,scale=1;
let autoMode=false,subject=0,trackedRound=0,trails=new Map(),filmTick=-1;
let last=new Map(),previous=new Map(),newAt=0,oldAt=0,paintCells=[],hover=0,ratio=1;
const active=(id,v)=>$(id).classList.toggle('active',v);
function hint(){
 $('hint').textContent=feeding?'点击水域投放食物 · 再点按钮退出':chosen?'#'+chosen+(follow?' · 跟随中':' · 虚线标记当前目标'):'点选个体，查看它的神经网络';
 $('follow').textContent=follow?'取消跟随':'跟随';active('follow',follow);active('feed',feeding);
}
function toast(m){clearTimeout(tipTimer);$('toast').hidden=false;$('toast').textContent=m;tipTimer=setTimeout(()=>$('toast').hidden=true,2600)}
function connection(ok){
 online=ok;$('status').classList.toggle('live',ok&&!world.paused);
 $('status').textContent=ok?((world.paused?'已暂停':'实时运行')+(world.write?'':' · 只读')):'重连中';
 document.querySelectorAll('.edit').forEach(b=>b.disabled=!ok||!world.write);
}
function connect(){
 if(stream)stream.close();
 stream=new EventSource('./stream?id='+chosen);
 stream.onerror=async()=>{
  connection(false);
  try{if((await fetch('/api/me',{cache:'no-store'})).status===401){stream.close();location.replace('/')}}catch{}
 };
 stream.onmessage=e=>{
  let w=JSON.parse(e.data);
  if(w.animals){animals=w.animals;morph=animals.map(a=>a.name);mc=animals.map(a=>a.color);lastBar=''}
  if(!w.evo||!animals.length)return;
  previous=last;last=new Map(w.cells.map(b=>[b[0],b]));oldAt=newAt;newAt=performance.now();
  world=w;
  if(w.history)series=w.history;
  if(chosen&&!w.detail){
   const kid=w.cells.find(b=>b[0]===chosen);
   if(!kid&&autoMode){if(relay(w))return}
   if(!kid){toast('#'+chosen+' 已死亡，返回全景');select(0);return}
  }
  if(autoMode&&trackedRound!==w.round.index&&last.has(chosen)){subject=last.get(chosen)[17];trackedRound=w.round.index}
  trace(w);connection(true);renderInfo();
 };
}
async function send(op,value,xy){
 if(!world?.write||!online)return;
 try{let r=await fetch('./control',{method:'POST',headers:{'Content-Type':'application/json','X-EvoWorld':'1'},body:JSON.stringify({op,value,...xy})});
 if(!r.ok)throw Error();return true}catch{toast('操作未确认，请检查连接');return false}
}
function select(id,track=false,keep=false){
 if(!keep)stopFilm();
 chosen=id;follow=track;feeding=false;
 $('inspect').hidden=!id;$('population').hidden=!!id;active('overview',!id);active('individual',!!id);
 if(id){$('who').textContent='#'+id;if(track)zoom=Math.max(zoom,2)}
 else{zoom=1;cx=W/2;cy=H/2}
 hint();connect();
}
function pick(){if(!world)return;const group=world.cells.filter(b=>b[0]!==chosen&&b[7]>46);select((group.length?group:world.cells)[Math.floor(Math.random()*(group.length||world.cells.length))][0],true)}
$('overview').onclick=()=>select(0);$('individual').onclick=()=>{if(!chosen)pick()};
$('another').onclick=pick;$('pick').onclick=pick;$('follow').onclick=()=>{stopFilm();follow=!follow;if(follow)zoom=Math.max(zoom,2);hint()};
$('feed').onclick=()=>{feeding=!feeding;hint()};$('pause').onclick=()=>send('pause',!world.paused);
document.querySelectorAll('.rate').forEach(b=>b.onclick=()=>send('speed',parseInt(b.textContent)));
function changeZoom(v,x=sw/2,y=sh/2){
 const old=zoom;zoom=clamp(v,1,6);
 if(!follow&&scale){cx+=(x-sw/2)/scale*(1-old/zoom);cy+=(y-sh/2)/scale*(1-old/zoom)}
}
$('plus').onclick=()=>changeZoom(zoom*1.45);$('minus').onclick=()=>changeZoom(zoom/1.45);
$('home').onclick=()=>{stopFilm();zoom=1;cx=W/2;cy=H/2;follow=false;hint()};
$('expand').onclick=()=>document.body.classList.toggle('big');
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.body.classList.remove('big');feeding=false;hint()}});
const pos=e=>{const r=map.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
let drag=null;
map.onwheel=e=>{e.preventDefault();changeZoom(zoom*Math.exp(-e.deltaY*.0014),...pos(e))};
function near(x,y){
 let d=22,best=0;
 for(const b of paintCells){
  const dist=Math.hypot((b[1]-cx)*scale+sw/2-x,(b[2]-cy)*scale+sh/2-y);
  if(dist<d){best=b[0];d=dist}
 }
 return best;
}
map.onpointerdown=e=>{let [x,y]=pos(e);drag={x,y,cx,cy,m:false,id:near(x,y)};map.setPointerCapture(e.pointerId)};
map.onpointermove=e=>{
 const [x,y]=pos(e);
 if(!drag){hover=near(x,y);map.style.cursor=feeding?'crosshair':hover?'pointer':zoom>1?'grab':'crosshair';return}
 if(Math.hypot(x-drag.x,y-drag.y)>5)drag.m=true;
 if(drag.m){stopFilm();follow=false;cx=drag.cx-(x-drag.x)/scale;cy=drag.cy-(y-drag.y)/scale;hint()}
};
map.onpointerleave=()=>hover=0;map.onpointercancel=()=>drag=null;
map.onpointerup=e=>{
 if(!drag)return;
 const d=drag;drag=null;
 if(d.m||!world)return;
 const [x,y]=pos(e),u=(x-sw/2)/scale+cx,v=(y-sh/2)/scale+cy;
 if(feeding){if(u>=0&&v>=0&&u<W&&v<H)send('feed',0,{x:u,y:v});return}
 const id=d.id||near(x,y);if(id)select(id);else if(chosen)select(0)
};
function canvasSize(canvas){
 const dpr=Math.min(2,window.devicePixelRatio||1),w=canvas.clientWidth,h=canvas.clientHeight;
 const c=canvas.getContext('2d');canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);c.setTransform(dpr,0,0,dpr,0,0);return [c,w,h];
}
function resize(){[,sw,sh]=canvasSize(map);ratio=Math.min(2,window.devicePixelRatio||1);if(world)renderInfo()}
new ResizeObserver(resize).observe(tank);
function dot(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,P);c.fillStyle=fill;c.fill()}
function line(c,x,y,u,v,color,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function surface(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function sea(){
 const cv=surface(W,H),c=cv.getContext('2d');c.fillStyle='#071722';c.fillRect(0,0,W,H);
 let s=357;const rand=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
 for(const [x,y,r,k] of [[120,105,610,'#0d4947'],[1350,200,575,'#123b4a'],[740,550,470,'#07323b'],[1240,880,410,'#064344'],[145,930,475,'#12344b']]){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,k);g.addColorStop(1,k+'00');c.fillStyle=g;c.fillRect(0,0,W,H)
 }
 for(let i=0;i<5500;i++)dot(c,W*rand(),H*rand(),rand()**3*1.6+.2,'rgba(131,224,216,'+rand()*.24+')');
 for(let x=20;x<W;x+=40)for(let y=10;y<H;y+=40)dot(c,x,y,1,'#86c1d22b');
 for(const [x,y] of [[-40,140],[1410,930],[980,-100],[160,1010]]){
  for(let j=0;j<18;j++){
   c.beginPath();
   for(let i=0;i<=180;i++){
    const a=i*P/180,r=(155+10*j)*(1+.09*Math.sin(4*a+j*.06)+.05*Math.cos(7*a)+.025*Math.sin(13*a));
    c.lineTo(x+Math.cos(a)*r*1.26,y+Math.sin(a)*r)
   }
   c.strokeStyle='#6ee8e012';c.lineWidth=1.2;c.stroke();
  }
 }
 return cv;
}
const bg=sea();
const foodSprite=surface(40,40);
{const c=foodSprite.getContext('2d'),g=c.createRadialGradient(20,20,0,20,20,20);g.addColorStop(0,'#89fb86aa');g.addColorStop(1,'#88de7100');dot(c,20,20,20,g);dot(c,18,21,4,'#cafc8d');dot(c,23,16,3,'#86e888')}
function render(t){
 requestAnimationFrame(render);if(!world||!sw||!sh||document.hidden)return;
 if(t-(render.last||0)<20)return;render.last=t;
 const blend=world.paused?1:clamp((t-newAt)/clamp(newAt-oldAt,65,220),0,1);
 paintCells=world.cells.map(b=>{
  const a=previous.get(b[0]);
  if(!a||Math.abs(a[1]-b[1])>W/2||Math.abs(a[2]-b[2])>H/2)return b;
  const x=b.slice();x[1]=a[1]+(b[1]-a[1])*blend;x[2]=a[2]+(b[2]-a[2])*blend;
  x[3]=a[3]+Math.atan2(Math.sin(b[3]-a[3]),Math.cos(b[3]-a[3]))*blend;return x
 });
 const chosenCell=paintCells.find(b=>b[0]===chosen);
 if(chosenCell&&follow){cx=chosenCell[1];cy=chosenCell[2]}
 scale=Math.min(sw/W,sh/H)*zoom;
 const hw=sw/2/scale,hh=sh/2/scale;
 cx=hw>=W/2?W/2:clamp(cx,hw,W-hw);cy=hh>=H/2?H/2:clamp(cy,hh,H-hh);
 const label=Number(zoom.toFixed(1))+'×';if($('home').textContent!==label)$('home').textContent=label;
 ctx.setTransform(ratio,0,0,ratio,0,0);ctx.fillStyle='#07141d';ctx.fillRect(0,0,sw,sh);
 ctx.save();ctx.translate(sw/2,sh/2);ctx.scale(scale,scale);ctx.translate(-cx,-cy);
 ctx.drawImage(bg,0,0);
 drawOcean(world.sea);drawBeds(t,world.bio);drawReefs(world);
 paintTracks();
 const fscale=clamp(.83/scale,1,1.95),bs=clamp(.78/scale,1,1.75);
 for(const [x,y,id,end] of world.remains){
  ctx.save();ctx.translate(x,y);ctx.scale(fscale,fscale);ctx.rotate(id);ctx.globalAlpha=clamp((end-world.tick)/55,.25,1);
  ctx.fillStyle='#cc7952';ctx.strokeStyle='#ffbf8c';ctx.lineWidth=.9;ctx.beginPath();
  for(let j=0;j<9;j++){let t=j*P/9,k=j%2?3.3:5.8;ctx.lineTo(k*Math.cos(t),k*Math.sin(t))}
  ctx.closePath();ctx.fill();ctx.stroke();dot(ctx,1,-1,1.6,'#6b443c');ctx.restore()
 }
 for(const [tick,x,y,u,v,type] of world.flashes){
  let age=world.tick-tick,col=type==='scrap'?'#ffc078':type==='kill'?'#ff6379':'#fea5ad';
  ctx.save();ctx.globalAlpha=(10-age)/10;ctx.lineWidth=1.8/scale;ctx.strokeStyle=col;
  if(Math.hypot(x-u,y-v)<50)line(ctx,x,y,u,v,col,3/scale);
  ctx.beginPath();ctx.arc(u,v,8+age*2.2,0,P);ctx.stroke();ctx.restore();
 }
 for(let [x,y,id,kind] of world.food)drawMeal(x,y,id,kind,fscale);
 if(chosenCell){
  const [,x,y]=chosenCell;ctx.fillStyle='#87deff0d';ctx.strokeStyle='#8edcff70';ctx.lineWidth=1.2/scale;ctx.setLineDash([6/scale,5/scale]);ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,chosenCell[13],chosenCell[3]-Math.PI*chosenCell[16],chosenCell[3]+Math.PI*chosenCell[16]);ctx.closePath();ctx.fill();ctx.stroke();
  const hunter=last.get(world.detail?.attack);
  const target=hunter?hunter.slice(1,3):world.detail?.target<0?world.remains.find(f=>f[2]===-world.detail.target):world.food.find(f=>f[2]===world.detail?.target);
  if(target&&Math.hypot(target[0]-x,target[1]-y)<185)line(ctx,x,y,target[0],target[1],hunter?'#ff7083':'#ffe999',1.3/scale);
  ctx.setLineDash([]);
 }
 for(const [id,x,y,a,v,c,g,e,r,birth,kids,type,pace,vision,fang,hp,fov,clan,pid,kills,branch,fin,state,genes,mode,nodes,covered] of paintCells){
  if(Math.abs(x-cx)>hw+70||Math.abs(y-cy)>hh+70)continue;
  const s=clamp(r,7,10)*Math.max(1,Math.min(2.35,1.04/scale)),k=mc[type];
  if(autoMode&&last.get(id)?.[17]===subject){
   ctx.strokeStyle='#ffe5a4bb';ctx.lineWidth=1.4/scale;ctx.beginPath();ctx.arc(x,y,s*1.94,0,P);ctx.stroke()
  }
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1,fin);
  const phase=world.tick*(type===4?.47:type===3?.72:.21)+id;
  body3(ctx,type,phase,c,s*3.9,genes);ctx.restore();
  if(chosen===id){
   const cv=$('portrait'),p=cv.getContext('2d');
   p.clearRect(0,0,cv.width,cv.height);p.save();p.translate(85,60);p.scale(1,fin);body3(p,type,phase,c,154,genes);p.restore()
  }
  if(state){
   if(state&1)dot(ctx,x+s,y-s,.36*s,'#fe7ca3');
   if(state&2)dot(ctx,x-s,y+s,.35*s,'#dba5ff');
   if(state&4)dot(ctx,x-s,y-s,.38*s,'#8ffadb')
  }
  if(hp<.94){ctx.strokeStyle='#ff7388';ctx.lineWidth=2/scale;ctx.beginPath();ctx.arc(x,y,s*1.52,-Math.PI/2,(1-hp)*P-Math.PI/2);ctx.stroke()}
  const age=world.tick-birth;
  if(age<10&&g>1){ctx.globalAlpha=1-age/10;ctx.strokeStyle=k;ctx.lineWidth=1.3/scale;ctx.beginPath();ctx.arc(x,y,s*1.5+age*1.8,0,P);ctx.stroke();ctx.globalAlpha=1}
  if(id===chosen||id===hover){
   ctx.strokeStyle='#e2fff6';ctx.lineWidth=1.6/scale;ctx.beginPath();ctx.arc(x,y,Math.max(13/scale,s*1.7),0,P);ctx.stroke();
   ctx.fillStyle='#fff';ctx.font='600 '+12/scale+'px monospace';ctx.textAlign='center';ctx.shadowColor='#000';ctx.shadowBlur=5;ctx.fillText('#'+id,x,y-Math.max(20/scale,s*2+6/scale));ctx.shadowBlur=0;
  }
 }
 ctx.restore();
}
function plot(){
 const [c,w,h]=canvasSize($('chart'));if(!w||!series.length)return;
 const data=series.slice(-59).map(b=>b[1]).concat(world.n);
 let max=Math.max(...data),low=Math.min(...data),min=Math.max(0,Math.floor((low-8)/10)*10);
 max=Math.ceil((max+8)/10)*10;
 const x=i=>36+(w-45)*i/(data.length-1),y=v=>10+(max-v)/(max-min)*(h-26);
 c.font='11px monospace';c.textAlign='left';c.fillStyle='#8aa0b0';
 for(const i of [min,(min+max)/2,max]){line(c,33,y(i),w-3,y(i),'#233640');c.fillText(i,0,y(i)+4)}
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#51edbf4a');g.addColorStop(1,'#51edbf02');
 c.beginPath();data.forEach((v,i)=>c.lineTo(x(i),y(v)));c.strokeStyle='#57e8c3';c.lineWidth=2;c.stroke();
 c.lineTo(x(data.length-1),h-12);c.lineTo(x(0),h-12);c.closePath();c.fillStyle=g;c.fill();
 dot(c,x(data.length-1),y(world.n),3.6,'#57e8c3');
 $('days').textContent='第 '+day(series.slice(-59)[0][0])+' 天至今';
}
function drawBrain(b){
 const [c,w,h]=canvasSize($('brain'));if(!w)return;
 const labels=['目标前向','目标侧向','目标邻近','同伴前向','同伴侧向','拥挤程度','自身能量','上次转向','上次加速','随机信号','环境信号'];
 const layers=[[...b.z,b.site],[...b.h,...b.trace3],b.o],xx=[61,w/2+4,w-43],yy=(j,i)=>j===2?h*(.21+.29*i):12+(h-24)*i/(layers[j].length-1);
 c.font='11px sans-serif';
 for(let j=0;j<2;j++)layers[j+1].forEach((v,k)=>layers[j].forEach((a,i)=>{
  const extra=j?i>=8:k>=8,node=extra?b.nodes[(j?i:k)-8]:null;
  if(extra&&(j?node[1]!==k:node[0]!==i))return;
  const weight=extra?node[j?3:2]:b.w[j?88+9*k+i:i===10?123+k:11*k+i];
  c.globalAlpha=Math.min(.65,.09+Math.abs(weight*a)*.43);
  line(c,xx[j],yy(j,i),xx[j+1],yy(j+1,k),weight*a>=0?'#56dfbb':'#c09dff',.75+Math.min(1.3,Math.abs(weight*a)));
 }));
 c.globalAlpha=1;
 layers.forEach((layer,j)=>layer.forEach((v,i)=>{
  const x=xx[j],y=yy(j,i);dot(c,x,y,5.5,j===1&&i>=8?'#bb7132':'#172d39');dot(c,x,y,2.1+Math.abs(v)*3.5,v>=0?'#5de3bf':'#c8a1ff');
  c.fillStyle='#b6c9d3';if(j===0)c.fillText(labels[i],0,y+4);if(j===2)c.fillText(['转向','推进','咬合'][i],x+10,y+4);
 }));
 $('mem').innerHTML=b.mem.map((v,i)=>'<i title="记忆 '+(i+1)+' · '+v.toFixed(3)+'" style="background:'+(v<0?'#bc99ec':'#5de3bf')+';opacity:'+(.15+.85*Math.abs(v))+'"></i>').join('');
 $('memval').textContent='短期记忆 · 8 维　环境信号 '+b.site.toFixed(2);
 const deg=Math.round(b.o[0]*b.tr[2]*180/Math.PI);
 $('outputs').textContent=(deg===0?'直行':(deg>0?'右转 ':'左转 ')+Math.abs(deg)+'°')+'　推进 '+Math.round((b.o[1]+1)*50)+'%　咬合信号 '+b.o[2].toFixed(2)+' · 群体修正 '+Math.round((b.signal||0)*180/Math.PI)+'°';
}
let lastNews='',lastBar='';
function renderInfo(){
 const w=world;if(!w)return;
 const text=(id,value)=>{let a=$(id);if(a.textContent!==String(value))a.textContent=value};
 refreshBio(w,text);text('day','第 '+day(w.tick).toLocaleString('zh-CN')+' 天');
 const seconds=Math.floor(w.tick%D/D*1440);text('hour',String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0'));
 if($('pause').dataset.paused!==String(w.paused)){
  $('pause').innerHTML=icon(w.paused?'play':'pause');$('pause').dataset.paused=w.paused;
  $('pause').title=w.paused?'继续模拟':'暂停模拟';
 }
 document.querySelectorAll('.rate').forEach(b=>b.classList.toggle('active',parseInt(b.textContent)===w.speed));
 if(!chosen){
  text('count',w.n);text('peak',w.peak.toLocaleString());text('mean',(w.cells.reduce((t,b)=>t+b[4],0)/w.n).toFixed(2));text('born',w.born.toLocaleString());text('dead',w.deaths.toLocaleString());
  const ct=morph.map(()=>0);w.cells.forEach(b=>ct[b[11]]++);
  text('pred',w.predation?'捕食开启':'捕食暂停');
  const m=w.metrics;
  $('webstats').innerHTML=[['采食',m.plant],['食腐',m.scavenge],['击杀',m.hunt],['耗尽',m.energy],['寿终',m.age],['残骸',w.remains.length]].map(([k,v])=>'<div>'+k+'<b>'+v.toLocaleString()+'</b></div>').join('');
  if(ct.join()!==lastBar){lastBar=ct.join();$('stack').innerHTML=ct.map((v,i)=>v?'<div style="flex:'+v+';background:'+mc[i]+'"></div>':'').join('');
   if(!$('colors').childElementCount){
    $('colors').innerHTML=animals.map((a,i)=>'<button data-icon="'+i+'"><canvas width="96" height="68"></canvas><span>'+a.name+'</span><b id="count'+i+'"></b></button>').join('');
    $('colors').querySelectorAll('button').forEach(btn=>{
     const i=+btn.dataset.icon;mini(btn.querySelector('canvas'),i);
     btn.onclick=()=>spot(i)
    })
   }
   ct.forEach((n,i)=>text('count'+i,n))}
  plot();
 }else if(w.detail&&w.detail.id===chosen){
  const b=last.get(chosen),d=w.detail;
  text('who',names[b[5]]+' #'+chosen);$('who').style.color=colors[b[5]];
  text('bio','第 '+b[6]+' 代　·　已存活 '+((w.tick-b[9])/D).toFixed(1)+' 天　·　'+(d.p?'亲代 #'+d.p:'初代'));
  text('formName',(d.nick||morph[b[11]])+' · '+(d.sex?'♀':'♂')+' · '+activity[d.mode]);
  renderGenome(d);
  text('special',morph[b[11]]+' · '+foodRole(d.genes)+' · 迁徙 '+d.crossings+' 次 · L'+d.line+' · '+condition(b[22]));
  text('feeding',w.sea.zones[region(w.sea,b[1],b[2])][0]+' · '+morph[b[11]]+' · 生命 '+Math.round(d.hp*100)+'% · 击杀 '+d.kills+' · 食腐 '+d.scraps);
  text('power',b[7]+' / '+Math.round(d.tr[4]));$('fill').style.width=Math.min(100,b[7]*100/d.tr[4])+'%';text('velo',b[4].toFixed(2));text('eats',d.eaten);text('kids',b[10]);drawBrain(d);
 }
 showClimate(w,text);showRace(w);showIsles(w,text);
 text('runno','第 '+w.runs+' 批种群');
 let s=w.events.slice(0,3).map(([t,m])=>'<div><span>D'+day(t)+'</span>'+m+'</div>').join('');
 if(s!==lastNews){$('events').innerHTML=s;lastNews=s}
}
const modal=$('dialog');
function show(name,html){modal.classList.remove('wide');$('dialogTitle').textContent=name;$('content').innerHTML=html;if(!modal.open)modal.showModal()}
$('close').onclick=()=>modal.close();
$('help').onclick=()=>show('生命演化 · 玩法说明',
 '<p>这片水域里的每个小生物，都由一张独立的小型神经网络控制。它们没有预设的觅食路线，网络输出转向、推进和咬合。红色连线代表攻击，橘色碎片是残骸。岛间由礁脊隔开，只有潮道开启时才能跨岛。</p>'+
 '<p><b>家族榜</b>　每 48 个模拟日开启一轮。轮初每个存活个体单独标记，后代沿用同一个编号，以存活数量排名。换轮只更新标记，历史家谱不变。</p>'+
 '<p><b>自动跟拍</b>　优先跟随选中个体或领先支系。死亡后依次寻找直接后代、同支系成员和新的领先者。金圈标出同支系成员。拖动地图或点选其他个体退出跟拍。</p>'+
 '<p><b>记忆</b>　8 个隐藏单元保留活动的指数移动平均，每步更新 6%。个体能感知当前水域的能耗变化。群体信号还可修正转向。后代继承并变异连接权重，记忆从零开始。紫色为负，绿色为正。</p>'+
 '<p><b>四季</b>　每季 12 天，1× 下约 3 分钟。外部补给依次为基准的 130%、112%、98%、60%，依次偏向青叶岛、赤礁岛、深蓝岛和暖泉岛。外援默认关闭。各岛列出动物数、温度和溶氧指数。</p>'+
 '<p><b>水域</b>　青叶岛每步节省 0.024 能量。赤礁岛中护甲越厚、速度越快，耗能越多。冬季和寒潮期间暖泉岛外会额外耗能，护甲能减轻损失。暖泉岛平时也有少量能耗。</p>'+
 '<p><b>观察</b>　点一只生物，扇形是它的感知范围。侧栏的绿、紫信号代表正负值，亮线代表当步贡献大。速度单位为格 / 步。每个模拟日 120 步，正常速度下约 15 秒。</p>'+
 '<p><b>繁衍</b>　进食收益由食物类型和性状决定。游得越快，能耗越高。达到各自的能量门槛且未触及 650 只上限时，能量平分，产生一个后代。每个权重有 10% 概率变动。体色也可变异，仅供辨认，不等于物种。</p>'+
 '<p><b>死亡</b>　能量耗尽、寿命到期或被捕食后会留下短暂的残骸。若全部灭绝，会保留家谱和历史，自动投放 96 个随机个体，开启下一轮。最高代数跨轮累计取最大值。</p>'+
 '<p><b>形态</b>　六类祖型可以演化出不同的眼、尾、甲、口和翼。同支异性配对重组性状，未配对时需更高能量才能单独繁殖，临近寿终也可单独繁殖。连续五代在同岛出生且性状差异足够大时分化新支。动作由网络、群体信号与觅食规则共同决定。食物网累计统计从 v0.4 开始，季报从 v0.5 开始，残骸为即时数量。</p>'+
 '<p><b>世界分支</b>　保留原始家谱和基础网络。额外神经元的连接可遗传、重连、增减，橙色边框标出新增节点。最初四季海域的记录保留原有区域名称。进入进化树查看初代及历代档案。</p>'+
 '<p><b>试试干预</b>　点击局部投食，再点水面。也可提高移动能耗，观察平均速度如何变化。你操作的是共享世界，关闭页面后仍按当前速度运行。暂停会一直保留。</p>');
$('env').onclick=()=>{
 if(!world)return;
 show('环境参数','<p>整个水域共享，改变后持续生效。'+(world.write?'':'当前设备仅供观察。')+'</p><label for="predation">捕食行为</label><select id="predation"><option value="yes">允许追击与咬合</option><option value="no">暂停追击与咬合</option></select><label for="supply">每日外部补给基准　<b id="val"></b> 颗</label><input type="range" min="0" max="300" step="5" id="supply"><label for="drag">移动能耗倍率</label><select id="drag"><option value="0.35">0.35×　低阻力</option><option value="1">1×　标准</option><option value="2">2×　高阻力</option><option value="4">4×　极高阻力</option></select><p>当前可用食物 '+world.food.length+' 颗，水域最多容纳 510 颗。调整能耗不会改变基础代谢。</p><div class="line"><button id="defaults">恢复默认值</button><button class="active" id="apply">应用参数</button></div>');
 $('predation').value=world.predation?'yes':'no';$('supply').value=world.supply;$('drag').value=world.drag;
 $('supply').oninput=()=>$('val').textContent=$('supply').value;$('supply').oninput();
 $('defaults').onclick=()=>{$('predation').value='yes';$('supply').value=0;$('supply').oninput();$('drag').value=1};
 $('apply').onclick=async()=>{
  const a=+$('supply').value,b=+$('drag').value;
  const pred=$('predation').value==='yes';
  if(pred!==world.predation&&!await send('predation',pred))return;
  if(a!==world.supply&&!await send('supply',a))return;
  if(b!==world.drag&&!await send('drag',b))return;
  modal.close();toast('环境参数已更新');
 };
 if(!world.write)for(const el of $('content').querySelectorAll('input,select,button'))el.disabled=true;
};
async function ancestry(id){
 try{let res=await fetch('./kin?id='+id),data=await res.json();if(!data.rows.length)throw Error();
 show('亲代追溯 · #'+id,data.rows.map(b=>'<div class="line"><i class="dot" style="color:'+colors[b.c]+'"></i><span>#'+b.id+'　'+names[b.c]+'</span><small>第 '+b.g+' 代　D'+day(b.t)+' 出生</small></div>').join('')+(data.next?'<button id="more">继续向前追溯</button>':'<p>已追溯至初代</p>'));
 $('content').parentElement.scrollTop=0;
 if(data.next)$('more').onclick=()=>ancestry(data.next);
 }catch{toast('暂时无法读取家谱')}
}
$('parents').onclick=()=>ancestry(chosen);
resize();connect();requestAnimationFrame(render);

window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});

const labels=['感知半径','最高速度','转向上限','基础代谢','繁衍门槛','寿命上限','咬合强度','护甲','食腐效率','视野角度'];
const reason={energy:'能量耗尽',hunt:'被捕食',age:'寿命到期'};
const no=h=>'#'+h,dt=t=>'D'+day(t);
const num=v=>Number(v.toFixed(2));
const statHTML=a=>'<div class="factgrid">'+a.map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>';
const nodeBtn=(id,caption,cl='')=>'<button class="gene '+cl+'" data-go="'+id+'">'+caption+'</button>';
let treeRequest=0;
async function tree(id=12,time=-1,keep=false){
 const version=++treeRequest;
 try{
  const r=await fetch('./family?id='+id+(time>=0?'&t='+time:''));
  if(!r.ok)throw Error('id');
  const a=await r.json();
  if(version!==treeRequest)return;
  const {profile:b,roots,kids,now}=a,t=a.time,m=day(now),total=roots.reduce((s,r)=>s+r[1],0);
  const chain=roots.filter(r=>r[1]>0).length,scroll=keep?modal.scrollTop:0;
  const activeAt=v=>v.t<=t&&(!v.dead||v.dead>t);
  const pathStyle=k=>k.live>0?'':'gone';
  const sub=kids.map(k=>'<div class="twig '+pathStyle(k)+'" style="--w:'+Math.max(1,Math.sqrt(k.live/Math.max(1,a.desc))*9).toFixed(1)+'px">'+nodeBtn(k.id,'<span>#'+k.id+' <small>'+dt(k.t)+'</small></span><span>'+(k.live?k.live+' 存活':'已断支')+'</span>')+'</div>').join('');
  const when=t===now?'当前':t===a.evo?'生命演化 · '+dt(t):t===a.bio?'潮生纪 · '+dt(t):t===a.arch?'群岛起点 · '+dt(t):t===a.tides?'潮汐起点 · '+dt(t):t===a.ocean?'四季起点 · '+dt(t):t===a.branch?'分支时刻 · '+dt(t):t===a.sole?'仅余一家 · '+dt(t):dt(t)+' 日初';
  const born=t>=b.t;
  const leaf=!born?'此时尚未出生':activeAt(b)?'当时存活':'当时已死亡';
  const family='<div class="evo-tree">'+
    '<div class="trunk">'+(b.parent?nodeBtn(b.parent,'亲代 #'+b.parent):'<small>初始个体</small>')+
    '<div class="self"><span style="color:'+colors[b.c]+'">#'+id+'</span><small>第 '+b.g+' 代</small><small>'+leaf+'</small></div></div>'+
    '<div class="boughs">'+(sub||'<small>'+(born?'当时暂无直接后代':'请拨到出生之后')+'</small>')+'</div></div>';
  const found=roots.map(([i,n])=>'<button type="button" class="rootdot '+(i===b.root?'marked':'')+'" data-go="'+i+'" title="#'+i+' · '+n+' 存活" style="--alpha:'+(n?.28+.7*Math.sqrt(n/Math.max(1,total)):0)+'" aria-label="初代 '+i+' 家族，存活 '+n+'">'+i+'</button>').join('');
  const ranks=a.ranks.map(q=>nodeBtn(q.id,'<small>'+({kids:'直接后代',life:'最长寿命',kills:'捕食击杀',food:'采食最多'})[q.metric]+'</small><strong>#'+q.id+'</strong><span>'+(q.metric==='life'?num(q.val/D)+' 天':q.val+' 次')+'</span>')).join('');
  const traits=b.traits?b.traits.map((v,i)=>[labels[i],i===5?num(b.lim/D)+' 天':i===9||i===2?Math.round(v*(i===2?180/Math.PI:360))+'°':num(v)]):[];
  const archived=b.dead?reason[b.reason]+' · '+dt(b.dead):'存活中';
  const leader=b.id===12?'初代档案 · #12':'个体档案 · #'+b.id;
  const body='<div class="query"><form id="lookup"><input inputmode="numeric" type="number" required min="1" max="'+world.born+'" placeholder="个体编号" aria-label="查询编号" id="seek"><button>查找</button></form>'+nodeBtn(12,'初代 #12')+nodeBtn(b.root,'追到根系')+'</div>'+
   '<div class="rootsbar"><div class="line"><h3 id="period">'+when+' · '+chain+' 个家族</h3><small>'+total+' 存活</small></div>'+
   '<input type="range" id="periods" aria-label="谱系时间" min="1" max="'+(m+1)+'" value="'+(t===now?m+1:day(t))+'">'+
   '<div class="eras">'+[[0,'D1'],[9*D,'D10'],[22*D,'D23'],[30*D,'D31 日初'],[a.sole,'仅余一家'],[a.branch,'食物网起点'],[a.ocean,'四季起点'],[a.tides,'潮汐起点'],[a.arch,'群岛起点'],[a.bio,'潮生纪'],[a.evo,'生命演化'],[-1,'当前']].filter(([at],i,rows)=>at!==null&&at<=now&&rows.findIndex(r=>r[0]===at)===i).map(([at,label])=>'<button data-at="'+at+'">'+label+'</button>').join('')+'</div>'+
   '<details id="allroots" '+(keep&&$('allroots')?.open?'open':'')+'><summary>初代及引入家族 · '+roots.length+' 个　<span>亮度代表存活占比</span></summary><div class="dots">'+found+'</div></details></div>'+
   '<div class="familycols"><div><div class="line"><h3>后代分支</h3><small>'+a.desc+' 个存活后代</small></div>'+family+
   '<small>分支越粗，存活数量越多。点击节点逐代展开。</small><div class="sect"><h3>全程纪录</h3><div class="winners">'+ranks+'</div></div></div>'+
   '<div><h3>'+leader+'</h3><p class="muted">'+dt(b.t)+' 出生 · '+archived+(b.killer?' · '+nodeBtn(b.killer,'捕食者 #'+b.killer):'')+'</p>'+
   statHTML([['终身 / 至今',num(((b.dead||now)-b.t)/D)+' 天'],['直接后代',b.kids],['采食',b.food],['咬合',b.bites],['捕食击杀',b.kills],['食腐',b.scraps]])+
   '<div class="sect"><h3>'+(b.kind<0?'原始世界个体':(b.form===undefined?oldMorph[b.kind]:morph[b.form])+' · 遗传性状')+'</h3>'+statHTML([['体型半径',num(b.radius)],...(b.genes?[['附加神经元',b.nodes.length],['食性',foodRole(b.genes)]]:[]),...(b.line?[['支系','L'+b.line],['体宽',num(b.fin)+'×'],['网络来源',b.donor?'#'+b.donor:'无额外来源']]:[]),...traits])+'</div>'+
   '<details><summary>网络参数 · '+b.weights.length+' 个</summary><div class="weights">'+b.weights.map((v,i)=>'<span style="background:'+(v<0?'#c19afb':'#6de7c0')+Math.min(255,Math.floor(42+Math.abs(v)*120)).toString(16)+'" title="w'+i+' = '+v+'"></span>').join('')+'</div></details>'+
   '<div class="downloads"><a href="./founder12" download="EvoWorld-Founder-12.json">下载 #12 个体档案</a><button id="download">导出当前个体</button></div>'+
   '</div></div><small>时间轴切换家族与后代存活情况。档案和纪录按完整生涯统计。'+(a.sole===null?'':'首次单一家族出现在 '+dt(a.sole)+'，第 '+a.sole+' 步。')+'</small>';
  show('进化树',body);modal.classList.add('wide');
  $('content').querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>tree(+el.dataset.go,time,true));
  $('content').querySelectorAll('[data-at]').forEach(el=>el.onclick=()=>tree(id,+el.dataset.at,true));
  $('lookup').onsubmit=e=>{e.preventDefault();tree(+$('seek').value,-1,true)};
  $('periods').oninput=e=>$('period').textContent=+e.target.value>m?'当前':'D'+e.target.value+' 日初';
  $('periods').onchange=e=>tree(id,+e.target.value>m?-1:(+e.target.value-1)*D,true);
  $('download').onclick=()=>{
   const url=URL.createObjectURL(new Blob([JSON.stringify(b,null,2)],{type:'application/json'}));
   const a=document.createElement('a');a.href=url;a.download='EvoWorld-'+b.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
  };
  modal.scrollTop=scroll;
 }catch(e){if(modal.open)$('dialogTitle').textContent='档案未找到';else toast('档案读取失败')}
}
$('tree').onclick=()=>tree(chosen);$('lineage').onclick=()=>tree(chosen||12);$('star').onclick=()=>tree(12);
modal.addEventListener('close',()=>treeRequest++);
async function journal(before=0){
 const r=await fetch('./actions?before='+before);if(!r.ok)return toast('无法读取日志');
 const a=await r.json(),name={universe:'平行实验',disaster:'灾害事件',release:'引入生物',social:'群体信号',gates:'潮道',weather:'天气实验',speed:'模拟倍率',supply:'食物补给',drag:'移动能耗',feed:'局部投食',fork:'分支建立',pause:'暂停状态',predation:'捕食开关'};
 show('干预日志',a.map(e=>'<div class="line"><small>'+dt(e.t)+' · '+e.t+' 步</small><span>'+name[e.op]+'</span><b>'+(e.op==='disaster'?disasterName(e.value):e.op==='universe'?branchName(e.value):e.op==='release'?animals[Math.floor(e.value/4)].name+' · '+world.sea.zones[e.value%4][0]+' ×3':e.op==='feed'?Math.round(e.x)+', '+Math.round(e.y):e.op==='fork'?'v'+e.version:e.op==='gates'?gateNames[e.value]:e.op==='weather'?weatherNames[e.value]:typeof e.value==='boolean'?(e.value?'开':'关'):e.value)+'</b></div>').join('')+'<p>当前规则 v3.0 · 每 60 个模拟日自动留存快照，保留历次分支起点和最近 36 份。所有手动操作自分支建立起记录。</p>'+(a.length===80?'<button id="older">更早的操作</button>':''));
 if($('older'))$('older').onclick=()=>journal(a.at(-1).seq)
}
$('journal').onclick=()=>journal();

// EvoWorld v0.5
const coast=['#5ee2ae','#72bfff','#ffa66e','#a7bdcc'],phaseColors=['#68e0af','#73caff','#f1b76b','#b7caff'];
const weatherNames={freeze:'寒潮',bloom:'藻华',clear:'结束实验'};
const periodName=i=>'第 '+(Math.floor(i/4)+1)+' 年 · '+'春夏秋冬'[i%4]+'季';
function region(s,x,y){return (x>=720?1:0)+(y>=450?2:0)}
function showClimate(w,text){
 const s=w.sea;if(!s)return;
 const j=s.index%4;
 $('season').style.color=phaseColors[j];
 text('season',periodName(s.index)+'　'+(1+Math.floor(s.elapsed/D))+'/12 天');
 text('weather',(w.evo.disaster?hazardNames[w.evo.disaster.kind]+' · ':'')+w.bio.phase+' · '+(s.storm?weatherNames[s.storm]+' · 剩 '+((s.until-w.tick)/D).toFixed(1)+' 天　':'')+'外援 '+s.rate+' 颗/天');
 $('year').querySelectorAll('i').forEach((el,i)=>{
  const k=i<j?100:i===j?s.elapsed/s.span*100:0;
  el.style.background='linear-gradient(90deg,'+phaseColors[i]+' '+k+'%,#30414b '+k+'%)'
 });
 const h=s.zones.map(([name],i)=>'<div><span style="color:'+coast[i]+'">'+name+'</span> <b>'+s.pop[i]+'</b><small>'+w.bio.zones[i].temp+'° · 氧 '+w.bio.zones[i].oxygen+'</small></div>').join('');
 if(h!==showClimate.last){$('habitats').innerHTML=h;showClimate.last=h}
}
function weatherDialog(){
 if(!world)return;
 const s=world.sea;
 show('天气实验','<p>作用于共享的群岛世界。持续 3 个模拟日，1× 下约 45 秒。到期自动恢复当前季节，操作会计入干预日志。</p>'+
 (s.storm?'<h3>'+weatherNames[s.storm]+'进行中</h3><p>实验期间不能叠加另一种天气。</p><button data-weather="clear">提前结束</button>':
 '<h3>寒潮</h3><p>水温下降，植物生长减慢。若开启外援，补给降到当季的 55%，其中 65% 落在暖泉岛。其他水域会增加能耗，护甲越厚，损失越小。</p><button data-weather="freeze">启动寒潮</button><div class="sect"><h3>藻华</h3><p>植物产量上升。若开启外援，补给升到当季的 165%，其中 63% 落在青叶岛。观察个体聚集会不会带来更多捕食。</p><button data-weather="bloom">启动藻华</button></div>')+
 (world.write?'':'<p>访客只能观察，管理员可以发起天气实验。</p>'));
 $('content').querySelectorAll('[data-weather]').forEach(el=>{
  el.disabled=!world.write;
  el.onclick=async()=>{
   el.disabled=true;
   if(await send('weather',el.dataset.weather)){modal.close();toast('已更新天气实验')}
   else weatherDialog()
  }
 })
}
$('climate').onclick=weatherDialog;
function reportView(data,idx=-1){
 const rows=data.rows,live=idx===-1,r=live?data.current:rows[idx],s=world.sea;
 const n=r.end.n,b=r.begin.n,delta=n-b;
 const choices=[data.current,...rows].map((v,i)=>'<option value="'+(i-1)+'" '+(idx===i-1?'selected':'')+'>'+periodName(v.index)+(i?'':'　进行中')+(v.disturbed?'　有干预':'')+'</option>').join('');
 const zones=(r.arch?s.zones:[['海草湾'],['潮汐礁'],['暖泉'],['外海']]).map(([name],j)=>'<tr><td style="color:'+coast[j]+'">'+name+'</td><td>'+r.begin.pop[j]+' → '+r.end.pop[j]+'</td><td>'+r.inflow[j]+'</td><td>'+r.food[j]+'</td></tr>').join('');
 const timeline=rows.slice(0,12).reverse(),limit=Math.max(1,...timeline.map(v=>Math.max(v.end.n,v.begin.n)));
 const history=timeline.map((v,i)=>{
  const delta=v.end.n-v.begin.n;
  return '<button data-row="'+(timeline.length-1-i)+'" class="histrow"><span>'+(Math.floor(v.index/4)+1)+' 年'+'春夏秋冬'[v.index%4]+(v.disturbed?' *':'')+'</span><span class="bars"><i style="width:'+100*v.end.n/limit+'%;background:'+phaseColors[v.index%4]+'"></i><i style="width:'+100*v.begin.n/limit+'%"></i></span><span>'+v.end.n+' ('+(delta>0?'+':'')+delta+')</span></button>'
 }).join('');
 const cap=live?'进行中 · 截至 D'+day(r.tick):'已结束 · D'+day(r.tick)+' 日初';
 show('季度报告','<div class="rselect"><select aria-label="查看季度" id="whichSeason">'+choices+'</select><button id="refresh">刷新</button></div>'+
 '<p class="muted">'+cap+(r.partial?' · 群岛上线后的部分季度':'')+'　'+(r.disturbed?'本季有人工干预':'本季无人工干预')+'</p>'+
 '<div class="reportcols"><div><h3>存活 '+b+' → '+n+' 只　<span style="color:'+(delta>=0?coast[0]:coast[2])+'">'+(delta>0?'+':'')+delta+'</span></h3>'+
 statHTML([['出生',r.born],['死亡',r.dead],['其中被捕食',r.hunt],['最低存活',r.low],['最高存活',r.high],['存活变化',(100*delta/b).toFixed(1)+'%']])+
 '<div class="sect"><h3>各水域活动</h3><table class="oceanTable"><thead><tr><th>水域</th><th>存活变化</th><th>进入次数</th><th>食物产出</th></tr></thead><tbody>'+zones+'</tbody></table><small>反复穿越会重复计数。产出含植物及定时外援，不含手动投食。</small></div>'+
 '<div class="sect"><h3>存活个体的平均性状</h3><p>护甲　'+r.begin.armor+' → '+r.end.armor+'<br>咬合　'+r.begin.tooth+' → '+r.end.tooth+'</p></div></div>'+
 '<div><h3>季末存活数</h3><p class="muted">彩色为季末，灰色为季初（上季末）。括号内为本季净变化，点击查看详情。</p>'+
 (history||'<p>第一个季节结束后显示变化。每季 12 天，1× 下约 3 分钟。</p>')+
 '<small>显示最近 12 季。* 表示该季有人工干预。</small></div></div>');
 modal.classList.add('wide');modal.scrollTop=0;
 $('whichSeason').onchange=e=>reportView(data,+e.target.value);
 $('refresh').onclick=loadReport;
 $('content').querySelectorAll('[data-row]').forEach(el=>el.onclick=()=>reportView(data,+el.dataset.row));
}
async function loadReport(){
 if(!world)return;
 try{const res=await fetch('./seasons');if(!res.ok)throw Error();reportView(await res.json())}
 catch{toast('季报暂时无法读取')}
}
$('seasons').onclick=loadReport;


function rankCells(cells){
 const ranks=new Map();
 for(const b of cells)ranks.set(b[17],(ranks.get(b[17])||0)+1);
 return [...ranks].sort((a,b)=>b[1]-a[1]||a[0]-b[0])
}
function trace(w){
 if(filmTick===w.tick)return;
 if(filmTick>w.tick||w.tick-filmTick>35)trails.clear();
 filmTick=w.tick;
 for(const id of trails.keys())if(!last.has(id))trails.delete(id);
 for(const [id,x,y] of w.cells){
  let path=trails.get(id)||[],p=path.at(-1);
  if(p&&(Math.abs(p[0]-x)>W/2||Math.abs(p[1]-y)>H/2))path=[];
  path.push([x,y,w.tick]);
  while(path[0][2]<w.tick-38||path.length>36)path.shift();
  trails.set(id,path)
 }
}
function paintTracks(){
 ctx.save();ctx.lineCap='round';
 for(const [id,path] of trails){
  if(path.length<2)continue;
  const b=last.get(id);if(!b)continue;
  const special=chosen===id||autoMode&&b[17]===subject;
  ctx.strokeStyle=special?'#ffe4a1':colors[b[5]];
  ctx.lineWidth=(special?2.2:1.1)/scale;
  const first=special?0:Math.max(0,path.length-12);
  ctx.globalAlpha=special?.59:.19;ctx.beginPath();
  for(let i=first;i<path.length;i++)ctx.lineTo(path[i][0],path[i][1]);
  ctx.stroke()
 }
 ctx.restore()
}
function stopFilm(){
 autoMode=false;subject=0;active('auto',false);
 $('auto').textContent='自动跟拍';$('auto').setAttribute('aria-pressed','false')
}
function movie(b,w=world){
 if(!b)return;
 autoMode=true;subject=b[17];trackedRound=w.round.index;
 active('auto',true);$('auto').textContent='退出跟拍';$('auto').setAttribute('aria-pressed','true');
 select(b[0],true,true)
}
function bestMember(w,id){
 return w.cells.filter(b=>b[17]===id).sort((a,b)=>b[7]-a[7]||a[0]-b[0])[0]
}
function relay(w){
 const child=w.cells.find(b=>b[18]===chosen);
 const relative=trackedRound===w.round.index&&bestMember(w,subject);
 const next=child||relative||bestMember(w,rankCells(w.cells)[0][0]);
 if(!next)return false;
 toast('#'+chosen+' 离场 · '+(child?'跟拍后代':relative?'切换同支系':'切换领先支系')+' #'+next[0]);
 movie(next,w);return true
}
$('auto').onclick=()=>{
 if(!world)return;
 if(autoMode){select(0);return}
 movie(last.get(chosen)||bestMember(world,rankCells(world.cells)[0][0]))
};
function showRace(w){
 const list=rankCells(w.cells),r=w.round,[id,n]=list[0];
 $('roundInfo').textContent='第 '+r.index+' 轮 · '+list.length+'/'+r.initial+' 支存续';
 $('lead').textContent=autoMode?'跟拍 #'+chosen+' · 支系 #'+subject+' ›':(list[1]?.[1]===n?'并列领先':'领先')+' #'+id+' · '+n+' 只 ›';
 if(autoMode)$('hint').textContent='跟拍 #'+chosen+' · 金圈为同支系'
}
function board(data,idx=-1){
 const r=idx<0?data.now:data.past[idx],history=r.history;
 const ls=idx<0?r.live:history.at(-1)[1];
 const option=[data.now,...data.past].map((e,i)=>'<option value="'+(i-1)+'" '+(i-1===idx?'selected':'')+'>第 '+e.index+' 轮 · '+(i?'已结束':'进行中')+'</option>').join('');
 const total=ls.reduce((n,b)=>n+b[1],0);
 const source=history.map(([,v])=>new Map(v));
 if(idx<0)source.push(new Map(ls));
 const chart=id=>{
  const nums=source.map(x=>x.get(id)||0),max=Math.max(1,...nums);
  return '<svg class="spark7" viewBox="0 0 150 32" preserveAspectRatio="none"><polyline fill="none" stroke="#63dcbe" stroke-width="2" points="'+nums.map((n,i)=>(i*148/Math.max(1,nums.length-1)+1)+','+(30-n*27/max)).join(' ')+'"/></svg>'
 };
 const rows=ls.slice(0,16).map(([id,n])=>'<div class="family7"><button data-family="'+id+'">#'+id+'</button>'+chart(id)+'<span>'+n+' 只<small>'+Math.round(100*n/total)+'%</small></span>'+(idx<0?'<button data-film="'+id+'">跟拍</button>':'')+'</div>').join('');
 show('家族榜','<div class="rselect"><select id="chooseRound" aria-label="选择观察轮次">'+option+'</select><button id="updateRace">刷新</button></div>'+
 '<p class="muted">D'+day(r.at)+' 开始 · 每轮 48 天 · 换轮只更新支系标签</p>'+
 statHTML([['起始支系',r.initial],['存续支系',ls.length],['存活个体',total]])+
 '<p>点编号查家谱。曲线显示本轮每日存活数，各支系独立缩放。最多展示前 16 支，同数并列。</p>'+(rows||'<p>本轮所有支系均已消失。</p>'));
 modal.scrollTop=0;
 $('chooseRound').onchange=e=>board(data,+e.target.value);
 $('updateRace').onclick=loadRace;
 $('content').querySelectorAll('[data-family]').forEach(el=>el.onclick=()=>tree(+el.dataset.family));
 $('content').querySelectorAll('[data-film]').forEach(el=>el.onclick=()=>{
  const b=world.round.index===r.index&&bestMember(world,+el.dataset.film);
  modal.close();if(b)movie(b);else toast('该支系已不在当前水域，请刷新家族榜')
 })
}
async function loadRace(){
 if(!world)return;
 try{const res=await fetch('./standings');if(!res.ok)throw Error();board(await res.json())}
 catch{toast('家族榜暂时无法读取')}
}
$('race').onclick=$('raceLine').onclick=loadRace;

function soundtrack(){
 const play=$('music'),slider=$('volume');
 let ac=window.evoEntryAudio,level,source,buffer,busy=false,offset=0,started=0,blocked=false,closed=false;
 delete window.evoEntryAudio;
 try{
  const saved=localStorage.getItem('evo7.volume');
  if(saved!==null&&Number.isFinite(+saved))slider.value=String(clamp(+saved,0,100));
 }catch{}
 const volume=()=>Math.pow(+slider.value/100,1.35);
 function update(){
  const on=!!source;
  active('music',on);play.setAttribute('aria-pressed',String(on));
  play.textContent=busy?'载入中…':on?'Ⅱ 暂停':blocked?'♫ 点按播放':offset?'♫ 继续':'♫ 轻音乐';
  play.setAttribute('aria-label',on?'暂停音乐':'播放轻音乐');
  play.title='潮汐漫游 · '+(on?'暂停':'播放')+' · 音量 '+slider.value+'%';
  slider.setAttribute('aria-valuetext',slider.value+'%');
 }
 slider.oninput=()=>{
  try{localStorage.setItem('evo7.volume',slider.value)}catch{}
  if(level)level.gain.setTargetAtTime(volume(),ac.currentTime,.04);
  update()
 };
 function stop(){
  if(!source)return;
  offset=(offset+ac.currentTime-started)%buffer.duration;
  level.gain.cancelScheduledValues(ac.currentTime);
  level.gain.setTargetAtTime(0,ac.currentTime,.015);
  source.stop(ac.currentTime+.09);source=null;level=null;update()
 }
 async function start(){
  if(closed||busy||source)return;
  busy=true;blocked=false;update();
  let timer;
  try{
   ac??=new (window.AudioContext||window.webkitAudioContext)();
   if(ac.state!=='running'){
    await Promise.race([ac.resume(),new Promise((_,reject)=>{timer=setTimeout(reject,1200)})]);
    if(ac.state!=='running')throw Error();
   }
   if(!buffer){
    const res=await fetch('./tide.mp3',{signal:AbortSignal.timeout(18000)});
    if(!res.ok||!res.headers.get('Content-Type')?.startsWith('audio/mpeg'))throw Error();
    buffer=await ac.decodeAudioData(await res.arrayBuffer())
   }
   if(closed)return;
   const track=ac.createBufferSource();
   track.buffer=buffer;track.loop=true;
   level=ac.createGain();level.gain.value=0;level.gain.setTargetAtTime(volume(),ac.currentTime,.15);
   track.connect(level);level.connect(ac.destination);started=ac.currentTime;
   track.start(0,offset);source=track;
  }catch{
   if(!closed){blocked=true;toast('点一下音乐按钮即可播放')}
  }finally{clearTimeout(timer);busy=false;update()}
 }
 play.onclick=()=>source?stop():start();
 window.addEventListener('pagehide',()=>{closed=true;stop();ac?.close().catch(()=>{})});
 update();start()
}
if($('soundtrack'))soundtrack();

const gateNames={auto:'随潮汐',open:'常开',closed:'关闭'};
let terrain;
function relief(){
 const cv=surface(W,H),g=cv.getContext('2d');
 let seed=7351;
 const rng=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const palettes=['#148064','#935245','#975c2f','#154ba0'];
 for(let j=0;j<4;j++){
  const x=720*(j%2),y=j>1?450:0;
  g.save();g.translate(x,y);g.beginPath();g.rect(0,0,720,450);g.clip();
  const field=g.createRadialGradient(340,210,10,360,225,490);
  field.addColorStop(0,palettes[j]+'26');field.addColorStop(1,palettes[j]+'99');
  g.fillStyle=field;g.fillRect(0,0,720,450);
  for(let n=0;n<15;n++){
   const u=60+rng()*600,v=45+rng()*360;
   g.save();g.translate(u,v);g.rotate(rng()*6);g.globalAlpha=.26;
   for(let k=0;k<5;k++){
    g.strokeStyle=coast[j];g.lineWidth=1.4;
    g.beginPath();
    if(j===2)g.ellipse(0,0,k*6+4,k*4+3,0,0,P);
    else if(j===0){g.rotate(.45);g.moveTo(0,0);g.bezierCurveTo(3,15,14,14,4,36);g.bezierCurveTo(8,22,-3,10,0,0)}
    else if(j===1){g.rotate(.7);g.moveTo(0,0);g.lineTo(8,14);g.lineTo(6,23);g.moveTo(8,14);g.lineTo(16,19)}
    else {g.moveTo(k*6,0);g.bezierCurveTo(k*6-12,12,k*6+9,26,k*6,42)}
    g.stroke()
   }
   g.restore()
  }
  // A shelf of rock and a small island at the outside corner of each lagoon.
  g.translate(j%2?720:0,j>1?450:0);g.scale(j%2?-1:1,j>1?-1:1);
  for(const [r,fill] of [[130,'#56cccc26'],[108,'#458e89'],[97,'#dbc78a'],[89,'#756748'],[81,['#528552','#a75d42','#a77f4e','#526f7e'][j]]]){
   g.beginPath();for(let a=0;a<=1.6;a+=.03){
    const t=r*(1+.06*Math.sin(9*a)+.05*Math.cos(17*a));
    g.lineTo(1.35*t*Math.cos(a),t*Math.sin(a))
   }
   g.lineTo(0,0);g.closePath();g.fillStyle=fill;g.fill()
  }
  for(let n=0;n<34;n++){
   const a=rng()*1.45,r=rng()*70,x=1.18*r*Math.cos(a),y=r*Math.sin(a),s=4+rng()*10;
   dot(g,x+2,y+3,s,'#0c243699');dot(g,x,y,s,['#28604c','#8e473e','#975936','#344957'][j]);dot(g,x-2,y-2,s*.73,['#6bb46d','#e88b63','#efb867','#809da6'][j])
  }
  g.restore()
 }
 return cv
}
function drawOcean(s){
 terrain??=relief();ctx.drawImage(terrain,0,0);
 ctx.save();const gate=world.eco.gates;
 ctx.lineCap='round';
 if(s.ice||s.storm==='bloom'){ctx.fillStyle=s.ice?'#548ad736':'#4abb5d29';ctx.fillRect(0,0,W,H)}
 function ridge(x,y,u,v){
  line(ctx,x,y,u,v,'#091820bb',21);line(ctx,x,y,u,v,'#41616c',13);line(ctx,x,y,u,v,'#243c46',10);
  const n=Math.floor(Math.hypot(u-x,v-y)/12);
  for(let k=0;k<=n;k++){
   const a=x+(u-x)*k/n,b=y+(v-y)*k/n,r=4+Math.sin(k*7.2);
   dot(ctx,a,b,r,'#58717b');dot(ctx,a+1,b+1,r*.78,'#324c55')
  }
 }
 function gap(x,y,u,v){
  if(!gate.open){ridge(x,y,u,v);line(ctx,x,y,u,v,'#efbc6d',2)}
  else{ctx.setLineDash([6,9]);line(ctx,x,y,u,v,'#6dffd3ba',2);ctx.setLineDash([])}
  for(const [a,b] of [[x,y],[u,v]]){dot(ctx,a,b,8,'#07141d');dot(ctx,a,b,4.5,gate.open?'#74f7bc':'#ffc984')}
 }
 for(let i=0;i<2;i++){
  const x=i*720,y=i*450;
  ridge(720,y,720,y+137);ridge(720,y+313,720,y+450);gap(720,y+137,720,y+313);
  ridge(x,450,x+245,450);ridge(x+475,450,x+720,450);gap(x+245,450,x+475,450)
 }
 for(let j=0;j<4;j++){
  const [name,x,y]=s.zones[j];
  ctx.font='600 '+clamp(13/scale,13,30)+'px sans-serif';ctx.fillStyle=coast[j];ctx.textAlign='center';
  ctx.shadowBlur=4;ctx.shadowColor='#000';ctx.fillText(name,x,y-176);ctx.shadowBlur=0
 }
 if(signalView)for(const [x,y,k,t] of world.eco.signals){
  const age=world.tick-t;
  ctx.globalAlpha=Math.max(.02,(1-age/65)*.6);ctx.strokeStyle=k?'#ffa5bc':'#85edc7';ctx.lineWidth=1.4/scale;
  ctx.beginPath();ctx.arc(x,y,14+age*1.75,0,P);ctx.stroke()
 }
 ctx.restore()
}
function mini(cv,i){
 const ctx=cv.getContext('2d');ctx.save();ctx.translate(cv.width/2,cv.height/2);
 window.Creatures.draw(ctx,animals[i].body,i*.43,i,cv.width*1.08);ctx.restore()
}
function spot(i){
 const b=world.cells.filter(a=>a[11]===i).sort((a,b)=>b[7]-a[7])[0];
 if(!b){toast('当前没有这种动物');return}
 if(modal.open)modal.close();select(b[0],true)
}
function showIsles(w,text){
 const {gates:g,moves,social}=w.eco;
 text('gate','潮道'+(g.open?'开放':'隔离')+(g.mode==='auto'?' · '+(g.left/D).toFixed(1)+' 天':' · 手动')+' ›');
 text('moved','跨岛 '+moves+' 次');
 text('signals',!social?'信号已关':signalView?'隐藏信号':'显示信号');
 $('signals').disabled=!social;$('signals').setAttribute('aria-pressed',String(signalView&&social))
}
$('signals').onclick=()=>{
 signalView=!signalView;active('signals',signalView);
 if(signalView)toast('绿圈为觅食信号，粉圈为遇袭警报')
};
$('gate').onclick=()=>{
 if(!world)return;
 const {gates:g,social,moves,responses}=world.eco;
 show('潮道与群体行为','<p>四座岛各有一片独立水域。潮道每隔离 12 天就开放 4 天，亮起绿色灯标的位置可以通行。只有实际游过通道才计为一次迁徙。</p>'+
 '<label for="modeGate">潮道模式</label><select id="modeGate"><option value="auto">随潮汐开合</option><option value="open">持续开放</option><option value="closed">持续隔离</option></select>'+
 '<label for="modeSocial">群体行为</label><select id="modeSocial"><option value="yes">启用同类聚集、觅食信号与警报</option><option value="no">禁用群体行为</option></select>'+
 '<p>附近同类会相互靠近并保持间距。进食会留下绿圈，遇袭会发出粉色警报。警报让多数动物避开，却可能吸引镰尾鲨。信号敏感度随繁衍变异。</p>'+
 '<p class="muted">已记录 '+moves+' 次跨岛、'+responses.toLocaleString()+' 次信号或邻居引起的转向修正。'+(world.write?'修改将影响所有观察者。':'访客仅可查看。')+'</p><button class="active" id="applyGate">应用设置</button>');
 $('modeGate').value=g.mode;$('modeSocial').value=social?'yes':'no';
 for(const e of $('content').querySelectorAll('select,button'))e.disabled=!world.write;
 $('applyGate').onclick=async()=>{
  const next=$('modeGate').value,enabled=$('modeSocial').value==='yes';
  if(next!==world.eco.gates.mode&&!await send('gates',next))return;
  if(enabled!==world.eco.social&&!await send('social',enabled))return;
  modal.close();toast('群岛设置已更新')
 }
};
$('guide').onclick=()=>{
 if(!world)return;
 const {eco:e,cells,sea}=world;
 const html=animals.map((a,i)=>{
  const members=cells.filter(b=>b[11]===i),fav=a.adapt.indexOf(Math.max(...a.adapt));
  const byIsland=sea.zones.map((z,j)=>z[0].slice(0,2)+' '+members.filter(b=>region(sea,b[1],b[2])===j).length).join(' · ');
  const [plant,scrap,kills]=e.feeds[i];
  return '<article class="animal"><canvas width="174" height="125"></canvas><div><h3 style="color:'+a.color+'">'+a.name+'　'+members.length+' 只</h3><small>'+a.diet+' · '+a.shape+'</small><p>微藻收益最高在'+sea.zones[fav][0]+'。<br>采食 '+plant+'　食腐 '+scrap+'　击杀 '+kills+'</p><small>'+byIsland+'</small></div><button data-spot="'+i+'" '+(members.length?'':'disabled')+'>跟随</button></article>'
 }).join('');
 show('群岛生物图鉴','<p class="muted">六种体型可遗传，外来赤帆狮鱼可手动引入。采食包括浮游虫和植物，统计从群岛上线开始。颜色仅作个体点缀。点击跟随可近看动作。</p>'+html+
 '<p><b>资源循环</b>　藻群和水草白天生长。浮游虫吃微藻，动物吃浮游虫或植物，分解菌群将残骸转回营养盐。</p><p class="muted">潮生纪累计分解 '+world.bio.decayed+' 单位碎屑。</p>');
 modal.classList.add('wide');
 $('content').querySelectorAll('canvas').forEach((cv,i)=>mini(cv,i));
 $('content').querySelectorAll('[data-spot]').forEach(btn=>btn.onclick=()=>spot(+btn.dataset.spot))
}

function condition(s){
 return [s&1?'患病':'',s&2?'寄生':'',s&4?'清洁共生':''].filter(Boolean).join(' · ')||'健康'
}
function drawBeds(t,e){
 if(!e)return;
 const r=world.tick*.065;
 ctx.save();
 const shade=1-e.light;
 ctx.fillStyle='rgba(4,12,42,'+(.36*shade)+')';ctx.fillRect(0,0,W,H);
 for(const z of e.zones)for(const [x,y,k,m] of z.beds){
  const size=clamp(m,.4,1.15),wave=Math.sin(r+x*.16);
  ctx.save();ctx.translate(x,y);ctx.scale(size,size);
  if(k){
   ctx.fillStyle='#041e2e68';ctx.beginPath();ctx.ellipse(1,1,21,6,0,0,P);ctx.fill();
   for(let j=-2;j<=2;j++){
    const h=42-6*Math.abs(j)+5*Math.cos(x+j),a=j*10+wave*5;
    ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(a-6,-12,a-11,-h*.6,a,-h);
    ctx.quadraticCurveTo(a-2,-h*.52,4,0);ctx.fillStyle=['#259c88','#37bb8b','#83d9a3','#50c291','#27977e'][j+2];ctx.fill();
    ctx.strokeStyle='#8ae4bc70';ctx.lineWidth=.9;ctx.stroke()
   }
   dot(ctx,-5,0,3,'#499d92');dot(ctx,3,0,4,'#446f7e');
  }else{
   for(let j=0;j<7;j++){
    const u=10*Math.cos(2.4*j+x),v=7*Math.sin(2.4*j+x),rad=4+1.6*Math.sin(j+x);
    dot(ctx,u,v,rad+1,'#153e44');dot(ctx,u,v,rad,j%2?'#64b66d':'#41895d');dot(ctx,u-1,v-1,rad*.46,'#a7e590')
   }
  }
  if(shade&&m>.55){
   const h=(r*7+x)%38;
   dot(ctx,wave*4,-h-10,1.6,'rgba(133,255,234,'+(1-h/40)*.8+')')
  }
  ctx.restore()
 }
 ctx.restore()
}
function drawMeal(x,y,id,kind,f){
 if(!kind||kind===3){ctx.drawImage(foodSprite,x-12*f,y-12*f,24*f,24*f);return}
 ctx.save();ctx.translate(x,y);ctx.scale(f,f);ctx.rotate(id*.7+world.tick*.03);
 if(kind===1){
  ctx.fillStyle='#7bf7b2';ctx.beginPath();ctx.ellipse(0,0,2.6,5,.65,0,P);ctx.fill()
 }else{
  line(ctx,-2,0,-8,-3,'#ffe898',1);line(ctx,-2,0,-7,3,'#ffe898',1);
  dot(ctx,-2,0,2.9,'#f4a75b');dot(ctx,2,0,3.3,'#ffdf82');dot(ctx,3,-1,1,'#37293b')
 }
 ctx.restore()
}
function refreshBio(w,text){
 const e=w.bio;
 if(!e)return;
 const lines=new Map();
 for(const b of w.cells)lines.set(b[20],(lines.get(b[20])||0)+1);
 const top=[...lines].sort((a,b)=>b[1]-a[1]).slice(0,3);
 const plank=w.food.reduce((n,p)=>n+(p[3]===2),0);
 text('balance','草床 '+e.zones.reduce((n,z)=>n+z.beds.filter(p=>p[2]).length,0)+' · 浮游虫 '+plank+' · '+(w.supply?'外援开启':'零定时投喂'));
 text('branches',lines.size+' 支存活 · v3 分化 '+w.evo.stats.split+' 次');
 text('mutations',top.map(([l,n])=>'L'+l+'　'+n+' 只').join('　·　'));
 if($('currentLife'))$('currentLife').innerHTML=cycleStats(w);
}
function cycleStats(w){
 const b=w.bio,meals=w.food.reduce((a,p)=>(a[p[3]]++,a),[0,0,0,0]);
 const islands=b.zones.map((z,j)=>'<tr><td style="color:'+coast[j]+'">'+w.sea.zones[j][0]+'</td><td>'+z.temp+'°</td><td>'+z.oxygen+'</td><td>'+z.clarity+'</td><td>'+z.flora+'</td><td>'+z.minerals+'</td></tr>').join('');
 return '<div class="cycleflow">'+[['光照',Math.round(b.light*100)+'%'],['微藻 / 嫩芽',meals[0]+' / '+meals[1]],['浮游虫',meals[2]],['动物',w.n]].map(([a,n])=>'<div><small>'+a+'</small><b>'+n+'</b></div>').join('')+'</div>'+
 '<table class="oceanTable"><thead><tr><th>水域</th><th>水温</th><th>溶氧</th><th>清澈度</th><th>菌群</th><th>养分</th></tr></thead><tbody>'+islands+'</tbody></table>'+
 '<p class="muted">以上是模拟指标。粉点标记患病，紫点标记寄生，青点标记清洁共生。</p>'+
 statHTML([['植物累计产出',b.totals[0]+b.totals[1]],['外部食物',b.totals[3]],['碎屑分解量',b.decayed],['患病 / 寄生中',w.cells.filter(c=>c[22]&1).length+' / '+w.cells.filter(c=>c[22]&2).length],['清洁共生次数',b.pairs],['同支权重交换',b.cross]])
}
$('cycle').onclick=async()=>{
 if(!world?.bio)return;
 show('生态循环 · 潮生纪','<p>白天，微藻与水草吸收养分、释放氧气。浮游虫吃微藻，动物取食嫩芽、微藻和浮游虫。分解菌群消耗氧气，将残骸变回养分。</p><div id="currentLife">'+cycleStats(world)+'</div>'+
 '<div class="sect"><h3>近 48 日 · 每日食物来源</h3><div id="ecoPlot">正在读取…</div></div>'+
 '<p>清澈度下降或过于拥挤时，动物更容易患病。长须虾能替邻居清除寄生物，双方均可节省能量。分化后的谱系只与同支交换权重，落单时仍可独自繁衍。</p>'+
 '<small>累计值从潮生纪上线起算。环境有基础矿物交换，外部食物包含手动投食与定时补给。若所有动物消失，系统会记录并重新播种。</small>');
 modal.classList.add('wide');
 const target=$('ecoPlot');
 try{
  const r=await fetch('./cycle');if(!r.ok)throw Error();
  const {history:h}=await r.json();
  if(h.length<2){target.textContent='记录两个日界点后出现曲线。';return}
  const dif=h.slice(1).map((a,i)=>[a[0],a[3]-h[i][3],a[4]-h[i][4]]);
  const max=Math.max(1,...dif.map(v=>v[1]+v[2]));
  target.innerHTML='<div class="production">'+dif.map(([t,n,s])=>'<div title="D'+(day(t)-1)+' · 自产 '+n+' · 外援 '+s+'"><i style="height:'+s/max*100+'%"></i><b style="height:'+n/max*100+'%"></b></div>').join('')+'</div><small>D'+(day(dif[0][0])-1)+' — D'+(day(dif.at(-1)[0])-1)+'　绿色为自产，金色为外援。单日最高 '+max+' 份。</small>'
 }catch{target.textContent='暂时无法读取历史数据'}
};
$('stock').onclick=()=>{
 if(!world?.bio)return;
 const e=world.bio,rest=e.last<0?0:Math.max(0,D+e.last-world.tick);
 show('引入生物','<p>向共享世界投放 3 只新个体，各自建立家谱，尽可能沿用现有动物的网络，捕食者会强化咬合。每个模拟日最多操作一次。</p>'+
 '<label for="animalKind">选择体型</label><select id="animalKind">'+animals.map((a,i)=>'<option value="'+i+'" '+(i===5?'selected':'')+'>'+a.name+' · '+a.diet+'</option>').join('')+'</select>'+
 '<label for="islandPlace">选择水域</label><select id="islandPlace">'+world.sea.zones.map(([name],i)=>'<option value="'+i+'">'+name+' · 当前 '+world.sea.pop[i]+' 只</option>').join('')+'</select>'+
 '<p class="warn">捕食者可能使其他种群消失。潮道开放后，新个体也能进入其他岛屿。投放后无法一键撤销。</p>'+
 '<button id="addStock" class="active"></button>');
 const btn=$('addStock'),k=$('animalKind'),i=$('islandPlace');
 const update=()=>{btn.disabled=!world.write||rest>0||world.n>647;
 btn.textContent=!world.write?'仅管理员可以投放':rest?'冷却中，稍后重新打开':world.n>647?'种群已满':'向'+world.sea.zones[+i.value][0]+'投放 3 只'+animals[+k.value].name};
 k.onchange=i.onchange=update;update();
 btn.onclick=async()=>{
  btn.disabled=true;
  if(await send('release',+k.value*4+Number(i.value))){modal.close();toast('新个体已加入，已记入干预日志')}
  else update()
 }
};
