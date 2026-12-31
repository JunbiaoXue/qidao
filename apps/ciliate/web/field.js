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
let exercise=0,localRounds=[],solved=0,total=0,sourceMode='course',envChoice='same'
const types={food:2,repel:3,touch:6,light:5},inks=['','','#95efbe','#ffa4cd','#ffa470','#ffdb82','#b8a8ff','#a3c1d5']
const labels={2:'营养',3:'排斥剂',4:'温度',5:'光照',6:'触碰',7:'岩面'}
function generate(which){
 const course=[['food',3,98],['repel',2,148],['food',3,148],['touch',0,148]]
 const [kind,n,k]=course[which%4],w=Slide.create(543+Math.floor(which/4)*127)
 const p=w.cell
 Slide.step(w,k)
 const d=kind==='touch'?0:3.5,theta=p.a+Math.PI*(which<4?n:(n+5*which)%12)/6
 Slide.apply(w,{type:'stim',kind,level:3,x:Slide.clamp(p.x+d*Math.cos(theta),.5,47.5),y:Slide.clamp(p.y+d*Math.sin(theta),.5,31.5)})
 Slide.step(w)
 const sig=p.signal,flow=Basin.field(p.x,p.y,Basin.tide(w.hab,w.t+1))
 const before=w.trail.slice(-6).map(([x,y])=>({x,y,a:p.a}))
 Slide.step(w)
 const answer={t:w.t,sense:{x:sig.origin[0],y:sig.origin[1],dx:p.vx,dy:p.vy,probes:sig.probes,flow:[flow.x,flow.y]},mode:Slide.acts[p.mode],why:p.why}
 const rows=[...before,{x:p.x,y:p.y,a:p.a}]
 for(let j=0;j<8;j++){Slide.step(w,10);rows.push({x:p.x,y:p.y,a:p.a})}
 return {rows:rows.map((r,i)=>({...r,t:(i-before.length)/2})),step:before.length,answer,signal:types[kind],rocks:Basin.rocks(w.hab)}
}
function ring(s,key,theta){
 let art=''
 for(let r of [42,78,107])art+='<circle cx="151" cy="146" r="'+r+'" stroke="#539b9b3c" stroke-dasharray="3 5"/>'
 art+=text(151,13,'前','#c2dcdb')+text(151,279,'后')+text(14,146,'左')+text(288,146,'右')
 const values=s.probes.map(q=>q[key]),lo=Math.min(...values),hi=Math.max(...values)
 const peak=Math.max(.001,hi-lo)
 for(let j=0;j<12;j++){
   const a=j*Math.PI/6,x=151+107*Math.sin(a),y=146-107*Math.cos(a),size=4+9*(values[j]-lo)/peak
   art+=line(151+78*Math.sin(a),146-78*Math.cos(a),x,y,'#67889182')+dot(x,y,14,'#1d3441')+dot(x,y,size,values[j]===0?'#526e7a':inks[key])
 }
 art+='<g transform="translate(151 146) scale(2.65)">'+cellShape('#84e7d1')+'</g>'
 if(theta!=null){
   art+='<g transform="translate(151 146) rotate('+theta+')">'+line(0,0,0,-84,'#fff7cf',3)+'<path fill="#fff7cf" d="M0 -93 L-7 -78 H7Z"/></g>'
 }
 return svg(302,294,art,'十二个方向的'+labels[key]+'信号')+'<p class="fd-tiny" style="text-align:center">'+labels[key]+' · '+lo.toFixed(2)+' – '+hi.toFixed(2)+' · 圆点越大，信号越强</p>'
}
const dirs=['前','右','后','左']
function quiz(){
 const n=revision
 const real=sourceMode==='live'
 const round=real?localRounds[exercise]:generate(exercise)
 if(!round){sourceMode='course';exercise=0;return quiz()}
 const {answer,step,rows}=round,{sense:s}=answer
 const angle=Slide.angle(Math.atan2(s.dy,s.dx)-Math.atan2(s.probes[0][1],s.probes[0][0]))*180/Math.PI
 const correct=(4+Math.round(angle/90))%4
 let signal=round.signal,selected=null
 body.innerHTML='<div class="fd-hero"><h3>只看感受点，它会往哪儿游？</h3><small id="fd-score"></small></div>'+
 '<div class="fd-dots"><div id="fd-scope" class="fd-scope"></div><div><div class="fd-toolbar"><button id="fd-course" aria-pressed="'+(!real)+'">独立挑战</button><button id="fd-live" aria-pressed="'+real+'">猜主世界</button></div>'+
 '<p>'+(real?'主世界第 '+answer.t+' 步 · '+(exercise+1)+' / '+localRounds.length:'第 '+(exercise+1)+' 题 · 双泉岩湾的独立副本')+'</p><div class="fd-row"><label>看哪种信号<select id="fd-signal"></select></label></div>'+
 '<p class="fd-tiny">头朝上。结合周围的信号，猜下一步实际位移最接近的方向。</p>'+
 '<div class="fd-grid4">'+dirs.map((d,i)=>'<button id="fd-guess'+i+'">'+'↑→↓←'[i]+' '+d+'</button>').join('')+'</div><div id="fd-answer" role="status"></div></div></div>'+
 '<div id="fd-inspect"></div>'
 function score(){by('score').textContent=total?'答对 '+solved+' / '+total+' 次':'12 个方向 · 每步 0.5 模拟秒'}
 score()
 function draw(){by('scope').innerHTML=ring(s,signal,selected==null?null:angle)}
 const sel=by('signal')
 for(const i of [2,3,4,5,6,7])sel.add(option(i,labels[i]))
 sel.value=signal;sel.onchange=()=>{signal=+sel.value;draw()};draw()
 listen('course',()=>{sourceMode='course';exercise=0;halt();notify();quiz()})
 async function fresh(){
    halt()
    const b=by('live');b.disabled=true;notify('正在取最近几步的感受点…')
    try{
       const data=await api('neuro?world=M&brief=1')
       if(revision!==n||by('live')!==b)return
       const rounds=[]
       data.rows.forEach((f,i)=>{
         const sense=f.sense
         if(!sense||Math.hypot(sense.dx,sense.dy)<.001||i<1)return
         const start=Math.max(0,i-6)
         const rows=data.rows.slice(start,i+9).map(g=>({...g,t:(g.t-f.t)/20}))
         const signal=[6,3,7,5].find(index=>sense.probes.some(q=>q[index]>.055))||2
         rounds.push({answer:f,step:i-start,rows,signal})
       })
       if(!rounds.length)throw Error('还没有合适的位移片段，等个体游动几步再试。')
       localRounds=rounds.reverse();sourceMode='live';exercise=0;notify();quiz()
    }catch(e){if(revision===n)notify(e.message)}
    finally{b.disabled=false}
 }
 listen('live',fresh)
 dirs.forEach((_,i)=>listen('guess'+i,()=>{
    if(selected!=null)return
    selected=i;total++;if(i===correct)solved++;score();draw()
    dirs.forEach((_,j)=>{const b=by('guess'+j);b.disabled=true;b.className=j===correct?'fd-right':i===j?'fd-wrong':''})
    const wall=s.probes.filter(q=>q[7]>.055).length
    const exhausted=real&&exercise===localRounds.length-1
    by('answer').innerHTML='<strong>'+(i===correct?'猜对了！':'实际向'+dirs[correct]+'。')+' '+(angle>0?'+':'')+Math.round(angle)+'° · '+escape(answer.mode)+'</strong><p>'+escape(answer.why)+'</p>'+
    '<p class="fd-tiny">正角向右 · '+wall+' 个方向感到岩面 · 局部潮流强度 '+Math.hypot(...s.flow).toFixed(3)+'</p>'+
    '<button class="primary" id="fd-again">'+(exhausted?'再取一组':exercise===3&&!real?'换片水域继续':'下一题')+' →</button>'
    by('inspect').innerHTML='<div class="fd-rule"></div><div class="fd-split"><div id="fd-detail" class="fd-map"></div><div><h4>这一步前后</h4><p>白箭头标出刚才的位移。下方以这一步为零点，重看它的来路与去向。</p>'+stepper+'<small id="fd-caption"></small></div></div>'
    replay(rows,step,450,j=>{
       by('detail').innerHTML=map([rows],j,colors,round.rocks)
       by('caption').textContent=j===step?'猜测的这一步':rows[j].mode||'轨迹回放'
    })
    listen('again',()=>{if(exhausted)return fresh();halt();exercise++;quiz()})
 }))
}
async function addFollows(meta){
 const targets=sides.map(k=>'cell:'+meta.id+':'+k)
 const buttons=sides.map(k=>{
   const b=document.createElement('button');b.textContent='在栖岛关注';b.disabled=true
   b.id='fd-follow'+k;by('branch'+k).append(b);return b
 })
 try{
   const data=await (await fetch('/api/island',{cache:'no-store',credentials:'same-origin'})).json()
   buttons.forEach((b,i)=>{
     const target=targets[i]
     let on=data.personal.following.some(f=>f.app==='ciliate'&&f.target===target)
     function update(){
       b.disabled=false;b.setAttribute('aria-pressed',String(on))
       b.textContent=on?'已关注 · 取消':'在栖岛关注'
     }
     update()
     b.onclick=async()=>{
       b.disabled=true
       try{
         const req=await fetch('/api/island/personal',{method:'POST',credentials:'same-origin',headers:{'X-Portal':'1','Content-Type':'application/json'},body:JSON.stringify({op:'follow',app:'ciliate',target,on:!on})})
         if(!req.ok)throw Error('关注未更新')
         on=!on
       }catch{notify('未能同步到栖岛，请重试')}
       finally{update()}
     }
   })
 }catch{buttons.forEach(b=>b.remove())}
}
function family(r,reading,choice){
 const {sample:s,meta:m}=r
 const dst=by('result'),gen=m?.gen||1,parent=m?.parentId?archive.entries.find(a=>a.id===m.parentId):null
 dst.innerHTML='<div class="fd-hero"><h3>'+s.serial+' · 第 '+gen+' 代</h3><small>'+(m?date(m.date):'标准示例')+' · 从第 '+s.tick+' 步分裂</small></div>'+
 '<div id="fd-chain" class="fd-note"></div>'+
 '<div class="fd-split"><div><div class="fd-map" id="fd-map"></div>'+stepper+'</div><div>'+
 '<h4>母体可用能量 '+energy(s.energy)+' · 胞内 B★ '+s.stock+'</h4><p class="fd-tiny">'+(s.wait?'等待 '+fmt(s.wait)+' 秒达到分裂条件。':'')+'每条支系独立游动 20 秒。'+(s.kind==='same'?'两侧水域相同。':'B 侧加入'+actions[s.kind]+'条件。')+'</p>'+
 sides.map((k,i)=>'<div class="fd-read fd-panel" id="fd-panel'+k+'"><h4><span style="color:'+colors[i]+'">子代 '+k+'</span><small>分得 '+energy(s.groups[i].initial)+' · B★ '+s.groups[i].stock+'</small></h4><p id="fd-mode'+k+'"></p><div class="fd-row" id="fd-branch'+k+'"></div></div>').join('')+'</div></div>'+
 '<div id="fd-seed" class="fd-note"></div>'+
 '<details><summary>分裂如何推演</summary><p>实验从母体复制一份环境，需具备完整膜和至少 4 ε 可用能量。两条支系各自继承完整结构与记忆，平分可用能量，单个食物泡留在 A，起始朝向各偏离 30°。各分支单独核算物质和能量。这里模拟分裂后的去向，未模拟细胞核复制和膜合成。主世界保持单体。</p></details>'
 function openRecord(id,label,side){
   const btn=document.createElement('button');btn.textContent=label;btn.onclick=()=>page(2,id,side);return btn
 }
 const chain=by('chain')
 if(parent)chain.append(openRecord(parent.id,'← 母体来自第 '+parent.gen+' 代 '+m.side,m.side))
 const note=document.createElement('span');note.textContent=m?(m.origin==='main'?'主世界副本':m.origin==='standard'?'标准副本':'沿支系继续')+' · '+m.id.slice(0,8):'分配胞内储能 · 分别核算收支'
 chain.append(note)
 const paths=s.groups.map(g=>g.rows)
 const beds=s.groups.flatMap(g=>g.bed?[g.bed]:[])
 if(beds.length){
   const msg=document.createElement('p')
   msg.textContent='绿色区域表示富营养沉积带。以局部聚集的 B★ 近似菌群提供的食物，粒子从水中转移。'
   msg.className='fd-tiny';by('map').after(msg)
 }
 let focus=choice
 function mark(){sides.forEach(k=>by('panel'+k).classList.toggle('fd-active',k===focus))}
 mark()
 replay(paths[0],40,240,i=>{
   by('map').innerHTML=map(paths,i,colors,s.rocks,false,beds)
   sides.forEach((k,j)=>{
     const a=paths[j][i]
     by('mode'+k).textContent=a.mode+' · '+energy(a.energy)+' · 摄入 '+a.food+' 次'+(i===40?' · '+s.groups[j].label:'')
   })
 })
 for(const [i,k] of sides.entries()){
    const branch=by('branch'+k)
    if(m){
      const kids=archive.entries.filter(e=>e.parentId===m.id&&e.side===k)
      for(const kid of kids)branch.append(openRecord(kid.id,'看下一代 · '+actions[kid.kind]))
      if(archive.admin&&paths[i].at(-1).alive){
        const b=document.createElement('button');b.textContent='从 '+k+' 继续分裂';b.onclick=()=>{
          focus=k;mark();seed(by('seed'),m,k)
          by('seed').scrollIntoView?.({block:'nearest'})
        };branch.prepend(b)
      }
    }
 }
 if(m)addFollows(m)
 if(focus&&m&&archive.admin&&paths[sides.indexOf(focus)]?.at(-1).alive)seed(by('seed'),m,focus)
 if(reading){
   const start=document.createElement('button');start.textContent='新建分裂谱系';start.onclick=()=>page(1);chain.append(start)
 }
}
function seed(dst,m,k){
 dst.innerHTML=(m?'<span>沿第 '+m.gen+' 代 '+k+' 继续</span>':'<label>起点<select id="fd-origin"><option value="main">主世界此刻</option><option value="standard">标准示例</option></select></label>')+
 '<label>B 侧<select id="fd-kind"></select></label><button id="fd-run" class="primary">分裂并归档</button>'
 for(const [value,label] of Object.entries(actions))by('kind').add(option(value,label))
 by('kind').value=envChoice;by('kind').onchange=e=>envChoice=e.target.value
 listen('run',()=>run({origin:m?'child':by('origin').value,parentId:m?.id,side:k,kind:by('kind').value},r=>page(2,r.meta.id)))
}
function experiment(r){
 body.innerHTML='<div id="fd-result"></div><div class="fd-rule"></div><h4>新建独立支系</h4><p>分裂只发生在副本。存入档案后，可选 A 或 B 继续下一代。</p><div class="fd-toolbar" id="fd-config"></div>'
 family(r)
 if(archive.admin)seed(by('config'))
 else by('config').textContent='当前为只读观察。可回看实验档案，分裂由管理员启动。'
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
