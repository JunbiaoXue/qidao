// Life atlas, event film and the control room.
const activity=['巡游','逃向庇护礁','追猎','求偶','礁内躲避','守域'];
const hazardNames={wave:'海啸',volcano:'海底火山',dry:'干旱',rise:'涨潮',clear:'结束灾害'};
const geneNames=['视力','尾长','甲厚','口器','翼展','肉食倾向','群居'];
const fieldZones=['青叶岛','赤礁岛','暖泉岛','深蓝岛'];
const disasterName=v=>hazardNames[v.slice(0,-1)]+(v.startsWith('clear')?'':' · '+fieldZones[+v.at(-1)]);
const branchName=v=>Number.isInteger(v)?'分叉 · '+fieldZones[v]:v==='pause'?'暂停':'继续';
const foodRole=g=>g[5]>.72?'偏肉食':g[5]<.26?'偏植食':'杂食';
function body3(c,type,t,k,s,g){
 const [eye,tail,shell,jaw,fin]=g;
 c.save();c.scale(s/58,s/58);
 const tone=mc[type],f=Math.sin(t)*3,back=-15-tail*13;
 c.lineJoin='round';c.lineWidth=.95;
 c.strokeStyle=tone;c.fillStyle=tone+'95';
 c.beginPath();c.moveTo(-7,0);c.lineTo(back,f+2+tail*5);c.lineTo(back+3,f);c.lineTo(back,f-2-tail*5);c.closePath();c.fill();c.stroke();
 for(const sign of [-1,1]){
  c.save();c.scale(1,sign);c.beginPath();c.moveTo(5,4);
  c.quadraticCurveTo(2,10+fin*16,-13,9+fin*11+f*.55);c.lineTo(-7,2);c.closePath();c.fill();c.stroke();
  c.restore()
 }
 c.scale(.87+.23*tail,.76+.35*fin);
 window.Creatures.draw(c,animals[type].body,t,k,58);
 if(shell>.33){
  for(let j=0;j<1+Math.floor(shell*4);j++){
   const x=-11+j*3;c.beginPath();c.moveTo(x,-shell*6);c.quadraticCurveTo(x+4,0,x,shell*6);
   c.lineWidth=1.25;c.strokeStyle='#15324a9c';c.stroke()
  }
 }
 if(jaw>.46){c.fillStyle='#ffe9ad';c.beginPath();c.moveTo(11,-3);c.lineTo(14+7*jaw,0);c.lineTo(11,3);c.closePath();c.fill()}
 if(eye>.58)for(const d of [-1,1]){dot(c,9,d*4,1.65+eye,'#f0fdff');dot(c,9.6,d*4,.92+eye,'#0b1521')}
 c.restore()
}
function renderGenome(d){
 const tag=d.id+':'+d.nodes.length;
 if($('genelist').dataset.tag===tag)return;
 $('genelist').dataset.tag=tag;
 $('netSize').textContent='11 → '+(8+d.nodes.length)+' → 3';
 $('genelist').innerHTML=d.genes.map((v,j)=>'<span>'+geneNames[j]+' <b>'+Math.round(v*100)+'</b></span>').join('')
}
function drawReefs(w){
 ctx.save();
 for(const [x,y,r,i] of w.evo.refuges){
  ctx.save();ctx.translate(x,y);
  ctx.beginPath();ctx.arc(0,0,r,0,P);ctx.fillStyle='#63ffcd12';ctx.fill();
  ctx.lineWidth=1.7;ctx.strokeStyle='#9ffed578';ctx.setLineDash([5,6]);ctx.stroke();ctx.setLineDash([]);
  for(let j=0;j<8;j++){
   let a=2.22*j+i,u=Math.sin(a)*r*.53,v=Math.cos(a)*r*.32,l=6+j%4;
   dot(ctx,u,v+4,l+2,'#102739');dot(ctx,u,v,l,'#317578');dot(ctx,u+1,v-2,l*.65,'#77bfa6')
  }
  for(let j=-1;j<2;j++){
   const a=j*15,b=7+j*2;
   ctx.lineCap='round';const col=['#ffae93','#ffe2a5','#f58390'][j+1];
   line(ctx,a,b,a+j*4,b-22,col,4);line(ctx,a,b-5,a+9,b-16,col,3);line(ctx,a+j*2,b-11,a-7,b-18,col,3);
   dot(ctx,a+j*4,b-22,2.8,'#fff3cc')
  }
  ctx.restore()
 }
 const h=w.evo.disaster;
 if(h){
  const [name,x,y]=w.sea.zones[h.i];
  ctx.fillStyle={wave:'#57d5ff32',rise:'#599eff2d',dry:'#ffbe593c',volcano:'#ff69433f'}[h.kind];ctx.fillRect(x-360,y-225,720,450);
  ctx.beginPath();ctx.rect(x-360,y-225,720,450);ctx.clip();
  for(let j=0;j<4;j++){
   const l=(w.tick*3+j*86)%344;
   ctx.beginPath();ctx.arc(x,y,l,0,P);ctx.strokeStyle=h.kind==='volcano'?'#ffae6977':'#80dfef59';ctx.lineWidth=3;ctx.stroke()
  }
  ctx.fillStyle='#ffda99';ctx.textAlign='center';ctx.font='bold 18px sans-serif';ctx.fillText(hazardNames[h.kind]+' · '+((h.until-w.tick)/D).toFixed(1)+' 天',x,y-150)
 }
 ctx.restore()
}
function fieldDialog(label,html){
 show(label,html);modal.classList.add('wide');modal.scrollTop=0
}
function mini3(cv,b){
 const c=cv.getContext('2d');c.save();c.translate(cv.width/2,cv.height/2);c.scale(1,b[21]);body3(c,b[11],b[0],b[5],cv.width*.88,b[23]);c.restore()
}
$('museum').onclick=async()=>{
 if(!world?.evo)return;
 const w=world,s=w.evo.stats,groups=new Map();
 for(const b of w.cells){const g=groups.get(b[20])||[];g.push(b);groups.set(b[20],g)}
 const top=[...groups].sort((a,b)=>b[1].length-a[1].length);
 fieldDialog('演化图谱 · '+top.length+' 个现存分支',
 statHTML([['求偶配对',s.pairs],['神经元增减',s.mutations],['逃逸反应',s.flight],['珊瑚礁挡击',s.refuge],['附近有同类的击杀',s.pack],['新分支',s.split]])+
 '<p>同岛连续繁衍至少五代，七项性状与支系起点的距离超过 0.38 时分化。每支展示一只代表个体，点选即可跟拍。</p><div id="livingAtlas">'+top.map(([id,g])=>{
  const b=g[0],v=b[23];return '<button data-look="'+b[0]+'"><canvas width="142" height="114"></canvas><span><b>L'+id+' · '+g.length+' 只</b><br>'+morph[b[11]]+' · '+foodRole(v)+'<br><small>尾长 '+Math.round(v[1]*100)+'　甲厚 '+Math.round(v[2]*100)+'<br>隐藏神经元 '+(8+b[25])+' 个</small></span></button>'
 }).join('')+'</div><div class="sect"><h3>化石记录</h3><div id="fossilList">正在读取…</div></div>');
 $('livingAtlas').querySelectorAll('button').forEach((btn,i)=>{
  mini3(btn.querySelector('canvas'),top[i][1][0]);
  btn.onclick=()=>{modal.close();select(+btn.dataset.look,true)}
 });
 const f=$('fossilList');
 try{
  const data=await (await fetch('./movies')).json();
  f.innerHTML=data.fossils.map(([t,id,i,l,g,n])=>'<button data-anc="'+id+'"><canvas width="96" height="72"></canvas>D'+day(t)+' · '+morph[i]+' · 最后一只 #'+id+(l?' · L'+l:'')+(g?'':' · 旧版示意')+' ›</button>').join('')||'<p>v3 上线后还没有祖型消失。历史种群可回到进化树查看。</p>';
  f.querySelectorAll('button').forEach((btn,i)=>{const [t,id,type,l,g]=data.fossils[i];if(g)mini3(btn.querySelector('canvas'),{0:id,5:0,11:type,21:1,23:g});else mini(btn.querySelector('canvas'),type);btn.onclick=()=>tree(id,t)})
 }catch{f.textContent='化石记录读取失败'}
};
$('hazards').onclick=()=>{
 if(!world?.evo)return;
 const h=world.evo.disaster;
 fieldDialog('灾害实验 · 主世界',h?'<p>'+fieldZones[h.i]+' 正在经历'+hazardNames[h.kind]+'，剩余 '+((h.until-world.tick)/D).toFixed(1)+' 个模拟日。</p><button class="warn3" id="hazRun">提前结束</button>':
 '<p>主世界偶尔会自然发生灾害。手动触发会直接影响当前种群，可能导致局部灭绝。</p><div class="disgrid">'+
 ['火山增加碎屑、升温并消耗溶氧','海啸改变游向，提高移动消耗','干旱减少养分，限制浅水区移动','涨潮补充养分和氧气，自动模式下全岛潮道开放'].map((a,i)=>'<div><b>'+['海底火山','海啸','干旱','涨潮'][i]+'</b><br>'+a+'</div>').join('')+
 '</div><label for="hazZone">水域</label><select id="hazZone">'+fieldZones.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select><label for="hazType">灾害类型</label><select id="hazType">'+['volcano','wave','dry','rise'].map(k=>'<option value="'+k+'">'+hazardNames[k]+' · '+(k==='wave'?1:3)+' 天</option>').join('')+'</select><button id="hazRun" class="warn3">在主世界触发灾害</button>');
 const btn=$('hazRun');btn.disabled=!world.write;if(!world.write)btn.textContent='仅管理员可操作';
 btn.onclick=async()=>{
  const v=h?'clear0':$('hazType').value+$('hazZone').value;
  if(!h&&btn.dataset.pending!==v){btn.dataset.pending=v;btn.textContent='确认触发 '+disasterName(v);return}
  if(await send('disaster',v)){modal.close();toast(h?'灾害已结束':'灾害已触发')}
 }
};
function archView(canvas,items,focus=0,other=0){
 const c=canvas.getContext('2d'),a=items.find(b=>b[0]===focus);
 const z=a?2.55:1,cx=a?clamp(a[1],720/z,1440-720/z):720,cy=a?clamp(a[2],450/z,900-450/z):450;
 const s=canvas.width/1440*z;
 c.save();c.fillStyle='#0d2433';c.fillRect(0,0,canvas.width,canvas.height);c.translate(canvas.width/2,canvas.height/2);c.scale(s,s);c.translate(-cx,-cy);
 c.drawImage(bg,0,0);if(terrain)c.drawImage(terrain,0,0);
 line(c,720,0,720,900,'#124450',10);line(c,0,450,1440,450,'#124450',10);
 for(const [id,x,y,ang,k,tint] of items){
  c.save();c.translate(x,y);c.rotate(ang/100);
  if(id===focus||id===other){c.strokeStyle=id===focus?'#fff1b2':'#ff8b91';c.lineWidth=2/s;c.beginPath();c.arc(0,0,29,0,P);c.stroke()}
  window.Creatures.draw(c,animals[k].body,ang/100,tint,Math.max(46,14/s));c.restore()
 }
 c.restore()
}
let fieldTimer,filmToken=0;
modal.addEventListener('close',()=>{clearTimeout(fieldTimer);filmToken++});
async function playScene(id){
 const cv=$('sceneScreen'),title=$('sceneTitle'),status=$('sceneStep'),ticket=++filmToken;
 if(!cv)return;
 clearTimeout(fieldTimer);
 try{
  const res=await fetch('./clip?id='+id);if(!res.ok)throw Error();
  const v=await res.json();if(ticket!==filmToken||!cv.isConnected)return;
  title.textContent='D'+day(v.t)+'　'+v.title;
  let i=0,paused=false;const pause=$('scenePause'),slider=$('scrub');
  slider.max=v.frames.length-1;pause.disabled=v.frames.length<2;pause.textContent='暂停';
  function draw(){
   clearTimeout(fieldTimer);
   if(ticket!==filmToken||!cv.isConnected)return;
   const [at,items]=v.frames[i];
   archView(cv,items,v.id,v.other);slider.value=i;
   status.textContent='第 '+at+' 步 · '+(i+1)+' / '+v.frames.length+' 帧';
   if(!paused&&v.frames.length>1)fieldTimer=setTimeout(()=>{i=(i+1)%v.frames.length;draw()},i===v.frames.length-1?1250:185)
  }
  slider.oninput=()=>{paused=true;pause.textContent='播放';i=+slider.value;draw()};
  pause.onclick=()=>{paused=!paused;pause.textContent=paused?'播放':'暂停';draw()};
  const target=$('sceneGo');target.hidden=!v.id;target.onclick=()=>tree(v.id,v.t);
  draw()
 }catch{title.textContent='片段已归档，请重新打开事件列表'}
}
$('recaps').onclick=$('cinema').onclick=async()=>{
 if(!world?.evo)return;
 fieldDialog('自然纪录片','<div id="screenLayout"><div><canvas width="848" height="530" id="sceneScreen"></canvas><h3 id="sceneTitle">读取历史画面…</h3><input type="range" min="0" id="scrub" aria-label="回放位置"><div class="line"><button id="scenePause">暂停</button><small id="sceneStep"></small><button id="sceneGo" hidden>查家谱</button></div></div><div id="sceneList"></div></div><small>按真实坐标回放事件发生前的最多 16 帧，地形与体型为示意。金圈标出主角，红圈标出猎物。主世界继续运行。</small>');
 const list=$('sceneList');
 try{
  const {events}=await (await fetch('./movies')).json();if(!list.isConnected)return;
  list.innerHTML=events.map(a=>'<button data-clip="'+a.seq+'"><small>D'+day(a.t)+'</small>'+a.title+'</button>').join('');
  list.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
   list.querySelector('.active')?.classList.remove('active');btn.classList.add('active');playScene(btn.dataset.clip)
  });
  if(events.length)list.querySelector('button').onclick();else $('sceneTitle').textContent='等待第一段记录'
 }catch{list.textContent='暂时无法读取回放'}
};
const experiments=['自然演化','引入狮鱼','降温 8°','封闭潮道'],traces=['#6debbe','#ffac86','#9cc5ff','#ce9dff'];
function plotTrials(cv,series){
 const c=cv.getContext('2d'),w=cv.width,h=cv.height;
 c.clearRect(0,0,w,h);if(!series.length)return;
 const max=Math.max(20,...series.flatMap(a=>a.slice(1)));
 c.font='16px sans-serif';c.fillStyle='#96b6bf';
 for(let i=0;i<3;i++){const y=15+(h-35)*i/2;line(c,45,y,w-10,y,'#2b4756');c.fillText(String(Math.round(max*(2-i)/2)),0,y+4)}
 for(let k=0;k<4;k++){
  c.beginPath();series.forEach((a,i)=>c.lineTo(45+(w-55)*i/Math.max(1,series.length-1),h-20-a[k+1]/max*(h-35)));
  c.strokeStyle=traces[k];c.lineWidth=2.6;c.stroke()
 }
}
function trialsView(s){
 if(!$('trialStatus'))return;
 if(s.error){$('trialStatus').textContent='实验进程异常，主世界仍独立运行';return}
 const rows=s.rows,completed=rows&&(rows[0].t-s.start)/D>=240;
 $('trialStatus').textContent=!rows?(s.busy?'正在分叉…':'尚未建立实验'):('D'+day(s.start)+' 分叉 · '+fieldZones[s.zone]+'投放 · 已过 '+((rows[0].t-s.start)/D).toFixed(1)+' 天 · '+(completed?'实验完成':s.running?'运行中':'已暂停'));
 $('trialStart').disabled=s.busy||!world.write;
 $('trialPause').disabled=s.busy||!world.write||!rows||completed;
 $('trialPause').textContent=rows&&!s.running?'继续实验':'暂停实验';
 if(!rows)return;
 if(!$('branch0'))$('trialCards').innerHTML=experiments.map((name,i)=>'<article><div class="line"><b style="color:'+traces[i]+'">'+name+'</b><strong id="trialN'+i+'"></strong></div><canvas id="branch'+i+'" width="480" height="300"></canvas><small id="trialNote'+i+'"></small></article>').join('');
 rows.forEach((a,i)=>{
  $('trialN'+i).textContent=a.n+' 只';
  $('trialNote'+i).textContent=a.counts.filter(Boolean).length+' 类 · '+a.lines+' 支 · 击杀 '+a.kills+' · 迁徙 '+a.moves+(a.runs?' · 重播种 '+a.runs:'');
  archView($('branch'+i),a.cells.map(([x,y,k,r],j)=>[j+1,x,y,r*10,k,k]))
 });
 plotTrials($('trialChart'),s.series)
}
$('universes').onclick=()=>{
 if(!world?.evo)return;
 fieldDialog('平行世界 · 四组对照','<div class="line trialControls"><select id="trialZone" aria-label="狮鱼投放水域">'+fieldZones.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select><button id="trialStart" disabled>从主世界分叉</button><button id="trialPause" disabled>暂停实验</button></div><p id="trialStatus">读取中…</p><div id="trialCards"></div><canvas id="trialChart" width="920" height="146"></canvas><small>折线为每日动物总数。四份副本共用同一初始存档，依次为保持原设置、额外引入 3 条狮鱼、全域降温 8°、永久关闭潮道。每轮运行 240 个模拟日，独立于主世界。重新分叉会替换当前实验。</small>');
 const root=$('trialStatus'),start=$('trialStart'),pause=$('trialPause');
 let state=null;
 async function poll(){
  if(!root.isConnected)return;
  try{
   const r=await fetch('./universe');if(!r.ok)throw Error();
   state=await r.json();if(!root.isConnected)return;trialsView(state);
  }catch{root.textContent='无法读取实验数据'}
  if(root.isConnected)fieldTimer=setTimeout(poll,850)
 }
 start.onclick=async()=>{
  if(state?.rows&&start.dataset.again!=='yes'){start.dataset.again='yes';start.textContent='确认替换实验';return}
  start.disabled=true;
  if(await send('universe',+$('trialZone').value))toast('已建立四个独立副本');
  start.textContent='从主世界分叉';start.dataset.again='no'
 };
 pause.onclick=async()=>{pause.disabled=true;await send('universe',state.running?'pause':'resume')};
 poll()
};
