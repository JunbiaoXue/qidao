'use strict'
;(()=>{
const fly=document.body.dataset.app==='flybrain',sheet=document.createElement('dialog')
const by=id=>document.getElementById('fd-'+id),sides=['A','B'],colors=['#75e3cb','#ffc487']
const nick=id=>id==='M'?'主世界':'副本 '+id
const actions=fly?{tap:'轻触',wind:'吹风',lamp:'点亮光斑',danger:'驱避气味'}:{same:'同一环境',food:'前方投食',salt:'高渗水团',flow:'逆流',bed:'沉积带'}
const tabs=fly?['第七下','实验档案','刺激回放']:['猜下一步','分裂谱系','实验档案','刺激回放']
const date=t=>new Date(t).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})
const pct=n=>Math.round(n*100)+'%',fmt=n=>Number(n).toFixed(1),energy=n=>(n/3200).toFixed(2)+' ε'
const option=(value,label)=>new Option(label,value)
const svg=(w,h,art,label)=>'<svg class="fd-art" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+label+'" viewBox="0 0 '+w+' '+h+'">'+art+'</svg>'
const line=(x,y,u,v,c,d=1)=>'<path stroke="'+c+'" stroke-width="'+d+'" d="M '+x+' '+y+' L '+u+' '+v+'"/>'
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const path=(points,c,d)=>'<polyline stroke="'+c+'" stroke-width="'+d+'" points="'+points.join(' ')+'"/>'
const text=(x,y,s,c='#b2c7d2',size=12)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" dominant-baseline="central" font-size="'+size+'">'+s+'</text>'
const flyShape='<g fill="#cf9161"><ellipse rx="3.6" ry="7"/><ellipse fill="#e39979" cy="-6" rx="4" ry="3"/><g stroke="#97d7df" fill="#82c2cf94" stroke-width=".6"><ellipse rx="3.5" ry="8" transform="rotate(-42) translate(-1 6)"/><ellipse rx="3.5" ry="8" transform="rotate(42) translate(1 6)"/></g></g>'
function cellShape(tone){
 let body='<ellipse fill="'+tone+'3a" stroke="'+tone+'" stroke-width="1.5" rx="8.6" ry="16"/>'
 for(let j=0;j<36;j++){
   const a=j*Math.PI/18
   body+=line(8.5*Math.cos(a),16*Math.sin(a),10.5*Math.cos(a),18*Math.sin(a)+.8,tone+'b9',.5)
 }
 return body+'<ellipse rx="3.7" ry="6" fill="#bea4df" transform="rotate(18)"/>'+dot(-3,8,2.2,tone)+dot(1.6,-10,2.2,tone)
}
function map(rows,idx,tone,terrain,isFly=fly,beds=[]){
 const W=400,H=isFly?248:267,sx=W/(isFly?1000:48),sy=H/(isFly?620:32)
 let art=''

 for(const b of beds)art+=dot(b.x*sx,b.y*sy,18,"#89c98447")+dot(b.x*sx,b.y*sy,7,"#9cd7768a")
 if(terrain)for(const r of terrain)art+=dot(r.x*sx,r.y*sy,r.r*sx,'#526577')+dot(r.x*sx-2,r.y*sy-2,r.r*sx*.62,'#64798b')
 for(let i=0;i<rows.length;i++){
   const list=rows[i],f=list[idx],c=tone[i]
   art+=path(list.slice(0,idx+1).map(a=>[a.x*sx,a.y*sy].join(',')),c,2.3)
   art+=dot(list[0].x*sx,list[0].y*sy,4.5,c)
   if(isFly&&f.z)art+=dot(f.x*sx,f.y*sy,5,'#06121a')+line(f.x*sx,f.y*sy,f.x*sx,(f.y-f.z*.72)*sy,'#c3dde786')
   art+='<g transform="translate('+f.x*sx+' '+(f.y-(f.z||0)*.72)*sy+') rotate('+(f.a*180/Math.PI+90)+')">'+(isFly?flyShape:cellShape(c))+'</g>'
   if(rows.length===2)art+=text(Math.min(389,Math.max(11,f.x*sx+15)),Math.min(H-11,Math.max(11,f.y*sy-13)),sides[i],c,15)
 }
 return svg(W,H,art,'起点和逐帧移动轨迹')
}
function plot(list,key,max,c,pos,last=list.length-1){
 const xy=(f,i)=>(i/(list.length-1||1)*376+2)+','+(46-f[key]/max*42)
 return svg(380,49,line(0,46,380,46,'#364959')+path(list.slice(0,last+1).map(xy),c,1.4)+line(pos/(list.length-1||1)*376+2,1,pos/(list.length-1||1)*376+2,46,'#edf4feaa'),'各帧读数曲线')
}
const qs=new URLSearchParams(location.search)
sheet.id='fd-sheet';sheet.setAttribute('aria-labelledby','fd-title')
sheet.innerHTML='<div class="fd-head"><h2 id="fd-title">自然实验室</h2><nav aria-label="观察室">'+tabs.map((s,i)=>'<button id="fd-tab'+i+'">'+s+'</button>').join('')+'</nav><button id="fd-close" aria-label="关闭观察室">×</button></div><div id="fd-status" role="status"></div><div class="fd-page" id="fd-body"></div>'
document.body.appendChild(sheet)
const body=by('body')
let revision=0,clock,archive={entries:[],keeps:[],admin:false},demo,busy=false,latest
function halt(){clearTimeout(clock);clock=0}
function notify(s=''){by('status').textContent=s}
function listen(id,fn,event='onclick'){by(id)[event]=fn}
function stop(){halt();revision++;notify()}
function escape(s){const e=document.createElement('span');e.textContent=s;return e.innerHTML}
async function api(path='',data){
 const res=await fetch('api/'+(path.startsWith('neuro?')?path:'field'+path),{cache:'no-store',credentials:'same-origin',...(data?{method:'POST',headers:{'Content-Type':'application/json','X-EvoWorld':'1'},body:JSON.stringify(data)}:{})})
 if(res.status===401)throw Error('登录已过期，请回到栖岛重新登录')
 const result=await res.json()
 if(!res.ok)throw Error(result.error||'无法读取记录，请稍后再试')
 return result
}
async function run(op,done){
 if(busy)return notify('上一轮推演还在进行，请稍候')
 halt();busy=true;const n=revision
 const btn=by('run')
 btn.disabled=true;notify('正在推演两个独立世界，主世界照常运行…')
 try{
  const r=await api('',op)
  archive.entries.unshift(r.meta);latest=r
  if(n===revision){notify();done(r)}
 }catch(e){if(n===revision)notify(e.message)}
 finally{busy=false;btn.disabled=false}
}
const stepper='<div class="fd-step"><button id="fd-play">播放</button><button id="fd-prev" aria-label="前一帧">‹</button><input id="fd-time" type="range" min="0" value="0" aria-label="回放时间"><button id="fd-next" aria-label="后一帧">›</button><output id="fd-stamp"></output></div>'
function replay(frames,start,rate,draw,limit=frames.length-1){
 halt()
 let pos=start
 const time=by('time'),play=by('play')
 time.max=limit
 function show(i){
   pos=Math.min(limit,Math.max(0,i));time.value=pos
   const val=fmt(frames[pos].t)+' 秒'
   by('stamp').textContent=val;time.setAttribute('aria-valuetext',val)
   by('prev').disabled=pos===0;by('next').disabled=pos===limit;play.disabled=!limit
   play.textContent=clock?'暂停':pos===limit?'重播':'播放'
   draw(pos)
 }
 function seek(i){halt();show(i)}
 listen('prev',()=>seek(pos-1));listen('next',()=>seek(pos+1))
 time.oninput=()=>seek(+time.value)
 play.onclick=()=>{
   if(clock)return seek(pos)
   const next=()=>{if(pos+1>=limit)return seek(limit);clock=setTimeout(next,rate);show(pos+1)}
   clock=setTimeout(next,rate);show(pos>=limit?0:pos)
 }
 show(pos);return seek
}
function listRecord(e){
 return (fly?(e.freeze?'冻结对照 · ':''):'第 '+e.gen+' 代 · ')+actions[e.kind]+' · '+date(e.date)+' · '+e.id.slice(0,4)
}
async function history(id,side){
 if(id&&!archive.entries.some(e=>e.id===id)){
    body.innerHTML='<p>未找到这份实验记录。</p><button id="fd-all">查看其他实验</button>'
    listen('all',()=>page(tabs.length-2));return
 }
 if(!archive.entries.length){
    body.innerHTML='<div class="fd-hero"><h3>实验档案</h3></div><p>还没有归档的'+(fly?'双世界实验':'分裂支系')+'。标准示例独立展示，管理员运行的实验会在此保留。</p><div class="fd-row"><button id="fd-first" class="primary">查看'+(fly?'第七下':'分裂谱系')+'</button><button id="fd-recent">回看主世界</button></div>'
    listen('first',()=>page(fly?0:1));listen('recent',()=>page(tabs.length-1));return
 }
 const n=revision
 const meta=archive.entries.find(e=>e.id===id)||archive.entries[0]
 const r=latest?.meta?.id===meta.id?latest:await api('?id='+encodeURIComponent(meta.id))
 if(n!==revision)return
 latest=r
 body.innerHTML='<div class="fd-toolbar" id="fd-drawer"><select aria-label="选择实验记录" id="fd-list"></select><small>'+archive.entries.length+' 份记录</small></div><div id="fd-result"></div>'
 const sel=by('list')
 for(const e of archive.entries)sel.add(option(e.id,listRecord(e)))
 sel.value=meta.id;sel.onchange=()=>page(tabs.length-2,sel.value)
 if(fly)report(r,true,side)
 else family(r,true,side)
}
function renderClip(data,slot,saved){
 halt()
 const list=data.rows
 if(!list.length)return
 const event=data.marks[0],start=event?.t??list[0].t,hz=data.hz
 const frames=list.map(f=>({...f,t:(f.t-start)/hz}))
 const first=frames.findIndex(f=>f.t>=0)
 const kept=archive.keeps.some(k=>k.clip===data.clip)
 by('preview').innerHTML='<div class="fd-row"><h4 class="fd-stretch">'+nick(slot)+' · '+(event?escape(event.label):'近期轨迹')+'</h4><small>'+(saved?'已收藏':data.recording?'正在记录刺激前后':'记录到第 '+list.at(-1).t+' 步')+'</small></div>'+
 '<div class="fd-split"><div class="fd-map" id="fd-trajectory"></div><div><div id="fd-readout"></div><div id="fd-plot"></div><div class="fd-row" id="fd-marks"></div></div></div>'+stepper+
 '<p class="fd-tiny">'+(event?'时间以第一处刺激为零点。':'时间从片段起点开始。')+'拖动查看'+(fly?'放电和身体位置':'能量和游动轨迹')+'，主世界不会回溯。</p>'+
 (data.clip&&archive.admin&&!saved?'<button id="fd-keep" '+(kept?'disabled':'')+'>'+(kept?'已收藏':'长期收藏这段回放')+'</button>':'')
 const key=fly?'all':'energy',max=Math.max(1,...frames.map(f=>f[key]))
 const seek=replay(frames,Math.max(0,first),fly?115:380,i=>{
   const f=frames[i]
   by('trajectory').innerHTML=map([frames],i,colors)
   by('readout').innerHTML='<strong>'+escape(f.mode)+'</strong>　<small>第 '+list[i].t+' 步</small><p>'+escape(f.why)+'</p><small>'+(fly?'全脑放电 '+f.all+' · 运动组 '+f.counts[4]+(f.z!=null?' · '+(f.z>0?'离地':'在地面'):''):'能量 '+energy(f.energy)+(f.sense?' · 12 个感受点':''))+'</small>'
   by('plot').innerHTML=plot(frames,key,max,colors[+fly],i)
 })
 data.marks.slice(0,8).forEach(m=>{
   const btn=document.createElement('button');btn.textContent=m.label+' '+fmt((m.t-start)/hz)+' 秒'
   btn.onclick=()=>seek(list.findIndex(f=>f.t>=m.t));by('marks').append(btn)
 })
 if(by('keep'))listen('keep',async()=>{
   const btn=by('keep');btn.disabled=true
   try{const response=await api('',{origin:'clip',clip:data.clip,slot});btn.textContent='已收藏';archive.keeps.unshift(response.meta)}
   catch(e){btn.disabled=false;notify(e.message)}
 })
}
async function clips(id){
 const n=revision
 const saved=archive.keeps.find(e=>e.id===id)
 const slot=saved?.slot||'M'
 const current=await api('neuro?world='+slot+'&brief=1').catch(e=>{if(saved)return {clips:[],rows:[]};throw e})
 if(n!==revision)return
 body.innerHTML='<div class="fd-hero"><h3>刺激前后</h3><small>每个世界保留最近六段，收藏后长期保留</small></div><div class="fd-toolbar"><select id="fd-cslot" aria-label="选择世界"></select><select id="fd-clip" aria-label="选择回放片段"></select><button id="fd-refresh">刷新</button></div><div class="fd-rule"></div><div id="fd-preview"></div>'
 const choose=by('clip'),world=by('cslot')
 for(const k of ['M','A','B'])if(k==='M'||!document.getElementById('wl-'+k).disabled||k===slot||archive.keeps.some(e=>e.slot===k))world.add(option(k,nick(k)))
 let source=current,ver=0
 async function refresh(k,pre){
   const gen=++ver
   halt();notify();by('preview').replaceChildren();choose.replaceChildren()
   if(!pre){let next;try{next=await api('neuro?world='+k+'&brief=1')}catch{next=null};if(gen!==ver)return;source=next}
   if(n!==revision||gen!==ver)return
   if(source?.rows.length){
     choose.add(option('','最近 30 秒'))
     for(const e of source.clips)choose.add(option(e.uid,e.label+' · '+date(e.date)))
   }
   for(const e of archive.keeps.filter(e=>e.slot===k))choose.add(option('keep-'+e.id,'★ '+e.label+' · '+date(e.date)))
   if(pre&&saved)choose.value='keep-'+id
   else if(!pre||!source?.clips.length)choose.selectedIndex=0
   else choose.selectedIndex=1
   await display()
 }
 async function display(){
   const gen=++ver,k=world.value,val=choose.value,keep=val.startsWith('keep-')
   halt();notify()
   try{
     const data=!val?source:keep?(await api('?id='+encodeURIComponent(val.slice(5)))).sample:await api('neuro?world='+k+'&brief=1&clip='+encodeURIComponent(val))
     if(n===revision&&gen===ver){if(data)renderClip(data,k,keep);else notify('还没有可以回放的片段')}
   }catch(e){if(n===revision&&gen===ver)notify(e.message)}
 }
 world.value=slot;world.onchange=()=>refresh(world.value);choose.onchange=display
 listen('refresh',()=>refresh(world.value))
 await refresh(slot,true)
}
const starts=[[0,30,60,90,120,150],[0,6,12,138,144,150]]
let pattern=starts.map(a=>a.slice()),origin='standard',kind='tap',focusMetric='spikes',freeze=false
function report(r,reveal=false,focus){
 const {sample:s,meta:m}=r
 const dst=by('result'),groups=s.groups
 const labels={spikes:'全脑放电',mechanical:'机械与温度组放电',motor:'运动组放电',visual:'视觉组放电',olfactory:'嗅味组放电',stress:'应激强度',hab:'触碰适应度',z:'离地高度'}
 const last=reveal?250:209
 const start=reveal?210:209
 let current=start
 dst.innerHTML='<div class="fd-hero"><h3>'+(reveal?'第 21 秒 · 同步'+actions[s.kind]:'第七次'+actions[s.kind]+'，它还会飞吗？')+'</h3><small>'+s.serial+' · '+(m?(m.origin==='main'?'主世界副本':'标准副本')+' #'+s.tick+' · '+date(m.date):'标准示例 · 同一起点')+'</small></div>'+
 '<div class="fd-row"><small class="fd-stretch">上排圆点为刺激，色带为离地时段。曲线共用刻度。</small><select id="fd-metric" aria-label="对照指标"></select></div>'+
 '<div class="fd-twin">'+sides.map((k,i)=>'<div class="fd-panel '+(focus===k?'fd-active':'')+'"><h4><span style="color:'+colors[i]+'">副本 '+k+(s.freeze?(i?' · 冻结学习':' · 正常学习'):'')+'</span><span id="fd-count'+i+'"></span></h4>'+
 '<div class="fd-strip" id="fd-band'+i+'"></div><div id="fd-curve'+i+'"></div><div class="fd-premark" id="fd-hint'+i+'"></div><p id="fd-cur'+i+'"></p>'+
 (reveal?'<div id="fd-outcome'+i+'" class="fd-read"></div>':'')+'</div>').join('')+'</div>'+
 stepper+'<div id="fd-cta" class="fd-row"></div>'+
 '<details id="fd-motion"><summary>同步看两条飞行轨迹</summary><div class="fd-twin"><div class="fd-map" id="fd-ma"></div><div class="fd-map" id="fd-mb"></div></div></details>'+
 '<details><summary>怎样理解结果</summary><p>横轴为 0 至 25 模拟秒，每 0.1 秒采样一次。时刻表示这一小步的起始点，读数取本步结束时的状态。一次离地按高度从零变为正值计算。连续刺激可能落在同一次飞行中。第七次刺激固定在第 21 秒，已有刺激、饥饿和环境也可能影响反应。选择冻结对照时，两边先清空临时决策痕迹，保留已有经验，B 停止更新学习和触碰适应度。结果只描述这次模型运行。</p></details>'
 const metric=by('metric')
 for(const [key,label] of Object.entries(labels))metric.add(option(key,label))
 metric.value=focusMetric
 function ranges(g){
    let u=-1,html=''
    for(let i=0;i<=last+1;i++){
      if(i<=last&&g.rows[i].z>0){if(u<0)u=i}
      else if(u>=0){html+='<em style="left:'+u*.4+'%;width:'+(i-u)*.4+'%"></em>';u=-1}
    }
    return html+g.times.map(t=>'<i style="left:'+t*.4+'%"></i>').join('')+(reveal?'':'<b>?</b>')+'<span></span>'
 }
 for(let i=0;i<2;i++){
   const g=groups[i],f=g.rows[210]
   by('band'+i).innerHTML=ranges(g)
   const times=document.createElement('small')
   times.textContent='前六次 · '+g.times.slice(0,6).map(t=>t/10).join(' / ')+' 秒'
   by('band'+i).before(times)
   if(reveal){
     const next=g.rows.slice(210,220).find(q=>q.up)
     by('outcome'+i).textContent='第七下 · '+(g.rows[209].z>0?'刺激前已经离地':next?'随后 1 秒内离地':'随后 1 秒内未离地')+'。'+f.why
   }
 }
 function display(pos){
   current=pos
   const key=metric.value
   const max=Math.max(.001,...groups.flatMap(g=>g.rows.slice(0,last+1).map(f=>f[key])))
   for(let i=0;i<2;i++){
      const g=groups[i],f=g.rows[pos]
      by('count'+i).textContent='累计离地 '+f.count+' 次'
      by('band'+i).querySelector('span').style.left=pos*.4+'%'
      by('curve'+i).innerHTML=plot(g.rows,key,max,colors[i],pos,last)
      const value=['hab','stress'].includes(key)?pct(f[key]):key==='z'?fmt(f.z):f[key].toLocaleString('zh-CN')
      by('hint'+i).textContent=labels[key]+' '+value+' · '+(f.z>0?'离地':'在地面')
      by('cur'+i).textContent=f.mode+' · '+f.why
      if(by('motion').open)by(i?'mb':'ma').innerHTML=map([g.rows],pos,[colors[i]])
   }
 }
 metric.onchange=()=>{focusMetric=metric.value;display(current)}
 by('motion').ontoggle=()=>{if(by('metric')===metric)display(current)}
 const seek=replay(groups[0].rows,start,105,display,last)
 const call=by('cta')
 call.innerHTML=reveal?'<button id="fd-jump">回到第七下</button><button id="fd-copy">按此节奏再试</button>':
 '<p class="fd-stretch">两边将在第 21 秒同时接受第七次刺激。</p><button class="primary" id="fd-reveal">揭晓第七下 →</button>'
 if(reveal){
    listen('jump',()=>seek(210))
    listen('copy',()=>{pattern=groups.map(g=>g.times.slice(0,6));kind=s.kind;freeze=!!s.freeze;origin=m?.origin||'standard';page(0,null,null,r)})
 }else listen('reveal',()=>report(r,true))
}
function experiment(r){
 body.innerHTML='<div id="fd-result"></div><div class="fd-rule"></div><div class="fd-hero"><h4>编一段自己的节奏</h4><small>输入前六次刺激的时刻，单位为模拟秒</small></div>'+
 '<div class="fd-toolbar"><label>起点<select id="fd-origin"><option value="standard">标准初始状态</option><option value="main">主世界此刻</option></select></label><label>刺激<select id="fd-kind"></select></label><label>比较<select id="fd-freeze"><option value="0">两种节奏</option><option value="1">同节奏，B 冻结学习</option></select></label></div>'+
 '<div class="fd-twin">'+sides.map((k,i)=>'<div class="fd-panel"><h4><span style="color:'+colors[i]+'">副本 '+k+'</span><select id="fd-preset'+i+'" aria-label="副本 '+k+' 节奏"><option value="-1">自定义</option><option value="0">等间隔</option><option value="1">两组三连</option><option value="2">由慢到快</option><option value="3">由快到慢</option></select></h4>'+
 '<div class="fd-moves">'+pattern[i].map((t,j)=>'<label>第 '+(j+1)+' 次<input type="number" min="0" max="18" step="0.1" value="'+t/10+'" id="fd-t'+i+j+'" aria-label="副本 '+k+' 第 '+(j+1)+' 次时刻"></label>').join('')+'</div></div>').join('')+'</div>'+
 '<div class="fd-row"><small class="fd-stretch">时刻从 0 到 18 秒，前后至少隔 0.3 秒。第七下固定在 21 秒。</small><button class="primary" id="fd-run">运行并归档</button></div><p id="fd-validate" role="status"></p>'+
 '<p class="fd-tiny">仅复制起点，两个世界都独立计算。不会替换主世界或已有的 A / B 副本。驱避气味会投放到虫体附近的空地，光斑与风随当下的位置施加。</p>'
 report(r)
 const presets=[...starts,[0,50,90,120,140,150],[0,10,30,60,100,150]]
 const select=by('kind')
 for(const [key,title] of Object.entries(actions))select.add(option(key,title))
 select.value=kind;by('origin').value=origin
 select.onchange=()=>{kind=select.value}
 by('origin').onchange=e=>{origin=e.target.value}
 for(let i=0;i<2;i++){
    const p=by('preset'+i)
    p.value=String(presets.findIndex(a=>a.join()===pattern[i].join()))
    p.onchange=()=>{
       if(+p.value<0)return
       pattern[i]=presets[+p.value].slice()
       pattern[i].forEach((t,j)=>by('t'+i+j).value=t/10);if(!i)mirror()
    }
    for(let j=0;j<6;j++)by('t'+i+j).oninput=e=>{p.value='-1';pattern[i][j]=e.target.valueAsNumber*10;if(!i)mirror()}
 }
 function mirror(){
   by('preset1').disabled=freeze||!archive.admin
   by('preset1').value=freeze?by('preset0').value:String(presets.findIndex(a=>a.join()===pattern[1].join()))
   for(let j=0;j<6;j++){
      const b=by('t1'+j)
      b.disabled=freeze||!archive.admin
      b.value=freeze?by('t0'+j).value:pattern[1][j]/10
   }
 }
 by('freeze').value=freeze?'1':'0'
 by('freeze').onchange=e=>{freeze=e.target.value==='1';mirror()}
 mirror()
 if(!archive.admin){
   by('run').disabled=true;by('validate').textContent='只读观察可查看标准实验与历史记录，运行新实验需管理员权限。'
   for(const el of by('body').querySelectorAll('input[type=number],#fd-origin,#fd-kind,#fd-freeze,[id^=fd-preset]'))el.disabled=true
 }
 listen('run',()=>{
   for(const i of (freeze?[0]:[0,1]))for(let j=0;j<6;j++){
      const b=by('t'+i+j),v=b.valueAsNumber*10
      if(!Number.isInteger(v)||v<0||v>180||j>0&&v<pattern[i][j-1]+3){
         by('validate').textContent='请调整副本 '+sides[i]+' 第 '+(j+1)+' 次时刻。范围为 0 到 18 秒，保留一位小数，相邻间隔至少 0.3 秒。';b.focus();return
      }
      pattern[i][j]=v
   }
   by('validate').textContent=''
   run({origin,kind,freeze,times:freeze?[pattern[0],pattern[0]]:pattern},rec=>{if(rec.sample.freeze)focusMetric='hab';report(rec);sheet.scrollTop=0;by('validate').textContent='已自动存入实验档案。'})
 })
}
async function page(index,id=null,side=null,selected=null){
 stop();const n=revision;sheet.scrollTop=0
 tabs.forEach((_,i)=>by('tab'+i).setAttribute('aria-pressed',String(index===i)))
 body.innerHTML='<p>正在读取独立实验…</p>'
 if(!sides.includes(side))side=null
 try{
   if(index===0&&!fly)return quiz()
   archive=await api()
   if(n!==revision)return
   if(id&&archive.keeps.some(k=>k.id===id)){
      tabs.forEach((_,i)=>by('tab'+i).setAttribute('aria-pressed',String(i===tabs.length-1)))
      return await clips(id)
   }
   if(index===tabs.length-1)return await clips(id)
   if(index===tabs.length-2)return await history(id,side)
   if(!demo&&!selected)demo=await api('?demo=1')
   if(n===revision)experiment(selected||demo)
 }catch(e){
   if(n!==revision)return
   notify(e.message)
   body.innerHTML='<button id="fd-retry">重新读取</button>'
   listen('retry',()=>page(index,id,side,selected))
 }
}
function open(index,id,side){if(!sheet.open)sheet.showModal();page(index,id,side)}
tabs.forEach((name,i)=>listen('tab'+i,()=>page(i)))
listen('open',()=>open(0))
listen('close',()=>sheet.close())
sheet.addEventListener('close',stop)
if(qs.has('clip'))open(tabs.length-1,qs.get('clip'))
else if(qs.get('archive')==='1')open(tabs.length-2,qs.get('entry'),qs.get('side'))
else if(qs.get('lab')==='1')open(0)
})()
