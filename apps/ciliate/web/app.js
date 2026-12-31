'use strict';
(()=>{
  const $=id=>document.getElementById(id), el=tag=>document.createElement(tag)
  const all=q=>Array.from(document.querySelectorAll(q))
  const txt=(id,v)=>{const e=$(id),s=String(v);if(e.textContent!==s)e.textContent=s}
  const S=Slide,off=document.documentElement.dataset.mode==='offline',cv=$('slide'),c=cv.getContext('2d',{alpha:false})
  const lens=Microscope.create((w,h)=>{const b=el('canvas');b.width=w;b.height=h;return b})
  let finder
  const tips={
    food:['点侧前方，投下绿色 B★。靠近后观察「摄入投食」是否增加。','在前方投食'],
    repel:['点它前方，放入粉色 F。它会尝试朝浓度更低的一侧游。','在前方放排斥剂'],
    light:['点水面照亮一小片区域。它会避开强光，附近的 B 同时获得充能机会。','照亮它前方'],
    warm:['点水中局部升温，橙色越深越热。连续高强度刺激可能损伤膜。','给前方升温'],
    cool:['点水中局部降温，蓝色越深越冷。观察它是否会游回舒适区。','给前方降温'],
    touch:['点虫体，观察它后退再转身。隔几秒再碰一次，等触碰反射恢复。','碰一下它']
  }
  let s,world,seq=0,lastApplied=0,kind='food',level=2,online=false,cache=true,zoom=1,view,pose,mouse,flashId
  let now=performance.now(),time=0,acc=0,prev=now,lastPaint=0,lastWrite=0,lastUI=0,dirty=true,logKey='',sites=false,trail=true
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const key='qidao.ciliate.local.P1.3'
  const layers={map:true,stream:true,food:false,feel:false}
  const controls={source:['src',Basin.sources],flow:['fl',Basin.flows]}
  let lastEvent=''
  for(const [name,[prefix,values]] of Object.entries(controls)){
    for(const value of Object.keys(values))$(prefix+'-'+value).onclick=()=>send({type:'habitat',key:name,value})
  }
  for(const name of Object.keys(layers)){
    const b=$('layer-'+name)
    b.onclick=()=>{
      layers[name]=!layers[name];b.setAttribute('aria-pressed',String(layers[name]));dirty=true
      if(name==='map'&&layers.map&&zoom!==1){zoom=1;resize();setChoice('#zoom button','zoom',zoom)}
      if(s)habitat()
    }
  }
  $('bay-shortcut').onclick=()=>{$('qd-controls').click();$('bay').scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'})}
  $('bay-top').onclick=()=>{$('qd-panels').scrollTop=0}
  $('guide').onclick=()=>send({type:'habitat',key:'study',value:!s.hab.study})
  function habitat(){
    const h=s.hab
    txt('where',h.zone)
    const locked=!online||!s.admin
    for(const [key,[prefix,list]] of Object.entries(controls))for(const value of Object.keys(list)){
      const b=$(prefix+'-'+value);b.disabled=locked;b.setAttribute('aria-pressed',String(h[key]===value))
    }
    const guide=$('guide')
    guide.disabled=locked||!s.brain.enabled||!s.cell.alive
    guide.setAttribute('aria-pressed',String(h.study&&s.brain.enabled))
    txt('guide',!s.brain.enabled?'学习已关':h.study?'引导中':'仅记录')
    txt('turns',num(h.avoids)+' 次绕岩 · '+num(h.returns)+' 次引导')
    const site=s.hand?.storms.some(e=>e.kind==='scarcity')?'临时停止全部充能':h.active<0?'仅光照供能':Basin.wells[h.active].name+'供能'
    const timing=h.source==='auto'?'，距轮换 '+(h.next/1200).toFixed(2)+' 日':''
    txt('basin-tip',site+timing+'。'+(layers.feel?'感受点显示上次采样，细线显示方向。':layers.food?'绿色越亮，可摄取的 B★ 越多。':'打开食物图层可查看 B★ 分布。'))
    for(let j=0;j<2;j++){
      const z=h.sites[j];$('lamp'+j).style.opacity=h.active===j?'1':'.18'
      txt('pool'+j,z.mean.toFixed(1)+' B★/格')
      txt('visits'+j,num(z.visits)+' 次到访 · '+num(z.meals)+' 次摄入')
      $('trace'+j).style.width=(z.score*100)+'%'
      txt('memory'+j,'地标记忆 '+Math.round(z.score*100))
    }
    const title=s.serial+'|'+h.recent.length+'|'+h.recent[0]?.at+'|'+h.recent[0]?.msg
    if(title!==lastEvent){
      lastEvent=title
      insertLog($('bay-events'),h.recent.length?h.recent.slice(0,4).map(v=>({...v,kind:'terrain'})):[{at:h.since,msg:'正在探索双泉岩湾',kind:'terrain'}])
    }
  }
  let teaching=false,selected=0
  let swapping=false
  const lab=off?null:Lab.attach(false,send,id=>{
    if(pending||swapping)return false
    swapping=true
    Promise.resolve().then(()=>request()).finally(()=>{swapping=false})
    return true
  })
  const palm=HandUI.create(false,send,flash,()=>{dirty=true})
  $('hand-tab').onclick=()=>{
    teaching=false
    $('stim-tab').setAttribute('aria-pressed','false');$('learn-tab').setAttribute('aria-pressed','false')
    $('stim-tools').hidden=$('brain-tools').hidden=true
    palm.enter(true);mouse=null
  }
  const sign=v=>{const n=Math.round(v*100);return n>0?'+'+n:String(n)}
  function panel(on){
    palm.enter(false);teaching=on;mouse=null;dirty=true
    $('stim-tab').setAttribute('aria-pressed',String(!on));$('learn-tab').setAttribute('aria-pressed',String(on))
    $('stim-tools').hidden=on;$('brain-tools').hidden=!on
    if(s)brainPanel()
  }
  function brainPanel(){
    const b=s.brain,alive=s.cell.alive,locked=!s.admin||!online||!alive
    const names=CiliateBrain.symbols,ready=Math.max(b.readyAt,s.cue?s.cue.t+80:0)
    const waiting=ready>s.t||b.awaiting!==null
    $('ai-led').style.backgroundColor=b.enabled&&alive?'#88e6c8':'#87989b'
    $('brain-switch').disabled=locked
    $('brain-switch').setAttribute('aria-pressed',String(b.enabled))
    txt('brain-switch',b.enabled?'关闭学习':'开启学习')
    txt('sample-count',!b.enabled?'反射模式 · 已保留记忆':num(b.samples)+' 经验 · '+num(b.uses+b.recalls)+' 决策')
    txt('brain-status',!alive?'本次观察已结束':!b.enabled?'仅使用原始反射':!s.run?'模拟已停止':s.delivery?'再过 '+(s.delivery.at-s.t)+' 步'+S.names[s.delivery.kind]:b.awaiting!==null?'正在感受周围的变化':waiting?'观察中 · '+Math.max(0,ready-s.t)+' 步后可继续':s.mind?.hold?'已冻结学习，沿用经验':'正在自主学习')
    for(let id=0;id<2;id++){
      const v=b.rating[id]
      $('cue'+id).setAttribute('aria-pressed',String(id===selected))
      txt('rating'+id,sign(v));$('mark'+id).style.left=(50+v*48)+'%'
      txt('outcome'+id,(v>=.32?'靠近':v<=-.32?'回避':'中性')+' · '+b.counts[id]+' 次配对')
    }
    for(const id of ['teach-alone','teach-food','teach-repel'])$(id).disabled=locked||!b.enabled||waiting
    txt('teach-alone','只发'+names[selected])
    txt('teach-note',!s.admin?'当前账号可观察网络学习。分值为正时偏向靠近，为负时偏向回避。':!b.enabled?'记忆已保留，开启后可以继续教它识别信号。':'选一个环，配对 2～3 次，再只发信号。点水面也可以单独发环。')
    const l=b.last
    txt('learn-result',l?names[l.id]+'后'+(l.y>0?'发现食物':l.y<0?'感到不适':'无明显变化')+' · '+sign(l.prior)+' → '+sign(l.now):'青环和金环初始都没有含义')
  }
  function teach(after,point){
    if(!s||!s.admin||!s.cell.alive||!online)return
    if(!s.brain.enabled)return flash('请先开启神经学习')
    if(s.cue||s.brain.awaiting!==null||s.brain.readyAt>s.t)return flash('请等本轮信号结束')
    send({type:'cue',id:selected,after,...(point||{relative:true})})
  }
  $('stim-tab').onclick=()=>panel(false)
  $('learn-tab').onclick=()=>panel(true)
  $('learn-summary').onclick=()=>{panel(true);$('learn-tab').scrollIntoView?.({block:'nearest',behavior:'smooth'})}
  for(let n=0;n<2;n++)$('cue'+n).onclick=()=>{selected=n;if(s)brainPanel()}
  $('brain-switch').onclick=()=>send({type:'brain',value:!s.brain.enabled})
  $('teach-food').onclick=()=>teach('food')
  $('teach-repel').onclick=()=>teach('repel')
  $('teach-alone').onclick=()=>teach('none')
  const num=x=>Number(x).toLocaleString('zh-CN',{maximumFractionDigits:4})
  const unit=q=>num(q/S.Q)+' ε'
  function flash(msg){clearTimeout(flashId);txt('flag',msg);$('flag').hidden=false;flashId=setTimeout(()=>{$('flag').hidden=true},2350)}
  function notice(msg=''){txt('notice',msg);$('notice').hidden=!msg}
  function save(){
    if(!off||!world||!cache)return
    try{localStorage.setItem(key,JSON.stringify(world));lastWrite=performance.now()}
    catch{cache=false;notice('浏览器无法写入本地存档，本次观察仅在当前页面有效。')}
  }
  function flags(){
    const lock=!s||!online||!s.admin
    palm.refresh(s,online)
    for(const id of ['direct','speed','run','again'])$(id).disabled=lock
    if(s&&!s.cell.alive)$('direct').disabled=true
    for(const b of all('#kinds button, #level button'))b.disabled=lock
    cv.style.cursor=lock?'default':'crosshair'
    txt('role',!s?'连接中':(!online?'连接中断':s.admin?'上帝视角':'只读观察'))
    if(!s)return
    brainPanel();habitat()
    txt('run-label',s.admin?(s.run?'暂停':'继续'):'只读')
    $('run-icon').setAttribute('href',s.run?'#i-stop':'#i-play')
    txt('live',!online?'已断开':s.run?'运行中':'已停止')
    $('led').parentElement.style.color=!online?'#ffa59c':s.run?'#aff1d6':'#ffdd96'
    $('again').hidden=s.cell.alive||!s.admin
    txt('storage',off?cache?'离线观察 · 在此浏览器自动保存':'离线观察 · 仅本次有效':online?'小主机独立运行 · 关闭页面不影响模拟':'等待连接小主机')
    if(document.activeElement!==$('speed'))$('speed').value=String(s.speed)
    txt('help-mode',off?'离线版仅在本页可见时推演。存档保存在当前浏览器，换浏览器、换文件位置或清理网站数据后可能无法延续。请只打开一个观察标签页。':'栖岛版由小主机持续运算。同一水域由所有登录用户共享，只有管理员能改变环境和启停。')
  }
  function insertLog(dst,ev){
    dst.replaceChildren()
    for(const entry of ev){
      const row=el('div'),dot=el('i'),time=el('time'),desc=el('span')
      row.className='entry';time.textContent='#'+entry.at;dot.style.backgroundColor=S.colors[entry.kind]||'#83a9a8'
      desc.textContent=entry.msg;row.append(dot,time,desc);dst.append(row)
    }
  }
  function update(snapshot){
    if(s&&s.serial===snapshot.serial&&snapshot.hand?.id!==s.hand?.id&&snapshot.hand?.last)flash(snapshot.hand.last.msg)
    lab?.before(snapshot)
    if(!s||s.serial!==snapshot.serial||s.lab?.slot!==snapshot.lab?.slot||s.t>snapshot.t){
      pose={x:snapshot.cell.x,y:snapshot.cell.y,a:snapshot.cell.a}
      mouse=null;time=snapshot.t*.05;logKey=''
    }
    s=snapshot;online=true;dirty=true
    const p=s.cell,q=p.sample,g=s.stats
    const tone=({returning:'terrain',rock:'terrain',predict:'learn',seek:'food',escape:'repel',feed:'food',shade:'light',hot:'warm',cold:'cool',avoid:'repel',turn:'touch',back:'touch',dead:'repel'})[p.mode]
    $('action').parentElement.style.color=S.colors[tone]||'#9dead2'
    txt('action',S.acts[p.mode]);txt('why',p.why)
    txt('tag','P–'+String(s.serial).padStart(2,'0')+' · '+(p.alive?'1 只':'0 只'))
    txt('day','第 '+(Math.floor(s.t/1200)+1)+' 日 · '+(s.t%1200<600?'昼':'夜'))
    txt('tick','#'+s.t)
    txt('energy',(p.w/S.Q).toFixed(2));$('fill').style.width=(p.w/S.CAP*100)+'%'
    txt('mem',p.mem.reduce((a,b)=>a+b,0)+'/8');txt('work',num(g.converted));txt('eaten',num(g.foodMeals))
    txt('temp',q.T.toFixed(2));txt('available',(q.meal+q.b).toFixed(2));txt('rep',q.f.toFixed(2));txt('lux',q.light.toFixed(2))
    txt('check',s.check.ok?'物质与能量守恒 · 查看明细':'守恒异常 · 查看明细')
    const first=s.events[0],log=s.serial+'|'+first.at+'|'+first.msg+'|'+s.events.length
    if(log!==logKey){insertLog($('recent'),s.events.slice(0,3));logKey=log}
    flags();lab?.update(snapshot)
    finder?.add(snapshot)
  }
  function dialog(section,title){
    if(section!=='help'&&!s){flash('正在读取观察数据');return}
    for(const id of ['help','ledger','list'])$(id).hidden=id!==section
    txt('title',title)
    if(section==='list')insertLog($('list'),s.events)
    if(section==='ledger'){
      const dst=$('ledger'),p=s.cell,g=s.stats,ch=s.check
      dst.replaceChildren()
      function head(msg){const t=el('h3');t.textContent=msg;dst.append(t)}
      function line(label,value){const t=el('div'),name=el('span'),val=el('b');t.className='line';name.textContent=label;val.textContent=value;t.append(name,val);dst.append(t)}
      head('第 '+num(s.t)+' 步快照 · '+(ch.ok?'核对通过':'核对有误'))
      line('胞内待换能 B★',p.store+' / 1');line('投放 / 摄入标记 B★',num(g.fed)+' / '+num(g.foodMeals))
      line('全部摄入 / 换能次数',num(g.absorbed)+' / '+num(g.converted));line('触碰后撤次数',g.retreats)
      line('维持耗能',unit(g.maint));line('感知 / 推进 / 转向',unit(g.probe)+' / '+unit(g.motion)+' / '+unit(g.turn))
      line('伸缩泡排水耗能',unit(g.pump||0))
      line('修补耗能',unit(g.repairs));line('神经计算耗能',unit(g.neuro))
      head('神经学习')
      line('有效游动样本',num(s.brain.samples));line('预测引导 / 信号引导',num(s.brain.uses)+' / '+num(s.brain.recalls))
      line('青环 / 金环倾向',s.brain.rating.map(sign).join(' / '))
      head('环境交换与能量')
      line('光输入',unit(g.photons));line('地热输入',unit(g.geothermal));line('人工投食',unit(g.artificial));line('升降温净输入',unit(g.stimHeat))
      line('暂存盘移出 B★',num(ch.held)+' 份');line('暂存净能量交换',unit(-8*S.Q*ch.held))
      line('恒温浴净输入',unit(g.bath));line('外部净输入',unit(g.external))
      line('当前化学能',unit(ch.charged*8*S.Q));line('当前热量（相对基准）',unit(ch.heat));line('当前可用能',unit(p.w))
      line('总能量差额',ch.delta===0?'0 ε':ch.delta+' / 3200 ε')
      head('虚拟原子 · '+(ch.material?'收支相符':'收支异常'))
      line('A / B / C',ch.atoms.slice(0,3).map(num).join(' / '));line('D / E / F',ch.atoms.slice(3).map(num).join(' / '))
      line('普通 B 流出',num(g.flushed));line('F 投放 / 过滤',num(g.repel)+' / '+num(g.filtered))
      const note=el('p');note.textContent='收支包含整片水域与虫体。温度相对于恒温浴，热量可为负值。内部以 1/3200 ε 的整数单位核对，页面数值有四舍五入。';dst.append(note)
    }
    $('modal').showModal();$('modal').scrollTop=0
  }
  $('close').onclick=()=>$('modal').close()
  $('modal').onclick=e=>{if(e.target===$('modal')){const b=$('modal').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('modal').close()}}
  $('info').onclick=()=>dialog('help','观察说明')
  $('details').onclick=()=>dialog('ledger','物质与能量')
  $('history').onclick=()=>dialog('list','最近反应 · 最多 45 条')
  function setChoice(query,k,val){for(const b of all(query))b.setAttribute('aria-pressed',String(b.dataset[k]===String(val)))}
  function changeKind(k){
    kind=k;setChoice('#kinds button','kind',kind);txt('tip',tips[k][0]);txt('direct-label',tips[k][1]);dirty=true
  }
  for(const b of all('#kinds button')){
    b.style.setProperty('--tint',S.colors[b.dataset.kind])
    b.onclick=()=>changeKind(b.dataset.kind)
  }
  for(const b of all('#level button'))b.onclick=()=>{level=+b.dataset.level;setChoice('#level button','level',level);dirty=true}
  for(const b of all('#zoom button'))b.onclick=()=>{zoom=+b.dataset.zoom;resize();setChoice('#zoom button','zoom',zoom);dirty=true;draw()}
  $('trail').onclick=()=>{trail=!trail;$('trail').setAttribute('aria-pressed',String(trail));dirty=true}
  $('sites').onclick=()=>{sites=!sites;$('sites').setAttribute('aria-pressed',String(sites));$('qd-sites').setAttribute('aria-pressed',String(sites));dirty=true;if(sites)flash('金点是为 B 充能的 A–E 位点')}
  function coordinates(e){
    const b=cv.getBoundingClientRect()
    return {x:S.clamp(view.ox+(e.clientX-b.left)*cv.width/(b.width*view.u),0,47.9999),y:S.clamp(view.oy+(e.clientY-b.top)*cv.height/(b.height*view.u),0,31.9999)}
  }
  cv.onpointermove=e=>{if(lab?.review){mouse=null;grab=null;return}if(!view||!online||!s.admin||e.pointerType==='touch')return;mouse={x:e.clientX,y:e.clientY};dirty=true}
  cv.onpointerleave=()=>{mouse=null;dirty=true}
  let skipUntil=0,grab=null
  cv.onpointerdown=e=>{if(lab?.review){mouse=null;grab=null;return}if(palm.moving&&view&&s?.admin){grab=e.pointerId;cv.setPointerCapture(e.pointerId)}}
  cv.onpointercancel=()=>{grab=null}
  cv.onpointerup=e=>{if(lab?.review){mouse=null;grab=null;return}if(grab===e.pointerId&&palm.moving&&s?.admin){grab=null;skipUntil=performance.now()+250;palm.click(coordinates(e))}}
  cv.onclick=e=>{if(lab?.review){mouse=null;grab=null;return}if(performance.now()<skipUntil||!s||!view)return;if(!s.admin)return flash('此账号仅能观察');if(palm.active)return palm.click(coordinates(e));if(teaching)return teach('none',coordinates(e));send({type:'stim',kind,level,...coordinates(e)})}
  cv.onkeydown=e=>{if(lab?.review){mouse=null;grab=null;return}if(e.key==='Enter'&&!palm.active)$(teaching?'teach-alone':'direct').click()}
  $('direct').onclick=()=>send({type:'stim',kind,level,relative:true})
  $('run').onclick=()=>send({type:'run',value:!s.run})
  $('speed').onchange=e=>send({type:'speed',value:+e.target.value})
  $('again').onclick=()=>{
    if(s&&!s.cell.alive&&confirm('这一只已解体。将保留上一次终态并开启新的单体观察，继续吗？'))send({type:'new',serial:s.serial})
  }
  let pending=0,reading=false,misses=0
  async function request(op){
    const actual=op?.slot??lab?.slot??'M'
    const id=++seq,ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),4500)
    try{
      const res=await fetch(op?'api/control':'api/state?world='+actual,{signal:ctl.signal,cache:'no-store',credentials:'same-origin',
        ...(op?{method:'POST',headers:{'Content-Type':'application/json','X-Evoworld':'1'},body:JSON.stringify(op)}:{})})
      if(res.status===401||res.status===403)throw Error('请返回栖岛登录，并检查账号权限')
      if(res.status===400){const err=await res.json();flash(err.error);lab?.msg(err.error);return}
      if(!res.ok)throw Error('小主机暂时无法响应，正在重连')
      const next=await res.json()
      if(actual!==lab?.slot)return
      if(next.version!==S.VERSION)throw Error('版本已更新，请刷新网页')
      if(id>=lastApplied){lastApplied=id;misses=0;notice();update(next);lab?.after(op)}
      return true
    }catch(e){
      if(id<lastApplied)return
      if(op||++misses>=2||!s){
        online=false;lab?.offline();flags();notice(e.name==='AbortError'||e.name==='TypeError'?'与小主机的连接中断，正在重连':e.message)
      }
      return false
    }finally{clearTimeout(timer)}
  }
  async function poll(){
    if(!document.hidden&&!pending&&!reading){
      reading=true;try{await request()}finally{reading=false}
    }
    setTimeout(poll,online?(s&&s.run?200:700):1500)
  }
  async function send(op){
    if(swapping||lab&&s?.lab&&lab.slot!==s.lab.slot)return
    if(!online||!s||!(s.admin||op.type==='timeline'&&s.lab?.operator))return
    if(lab)op={...op,slot:lab.slot}
    if(pending>=3)return flash('正在同步刺激，请稍候')
    try{
      pending++
      if(off){
        if(op.type==='new'){
          if(world.cell.alive||op.serial!==world.serial)return
          if(cache)localStorage.setItem(key+'.previous',JSON.stringify(world))
          world=S.create((31001+world.serial)>>>0,world.serial+1);acc=0
        }else S.apply(world,op)
        save();update(S.view(world))
      }else if(!await request(op))return
      if(op.type==='habitat')flash(op.key==='study'?(op.value?'已开启地标引导':'地标仅记录，不改变方向'):controls[op.key][1][op.value]+' · 已设置')
      if(op.type==='brain')flash(op.value?'神经学习已开启':'记忆已保留，仅用原有反射')
      if(op.type==='cue')flash(CiliateBrain.symbols[op.id]+(s.run?'已发出':'已放置 · 启动后观察'))
      if(op.type==='stim')flash(S.names[op.kind]+(s.run?'已施加':'已放置 · 启动后观察反应'))
      if(op.type==='run'&&!s.run)flash('模拟已停止，时间和位置已冻结')
    }catch(e){flash(e.message)}finally{pending--}
  }
  function resize(){
    if(window.Diopter?.fitDesk){
      if(Diopter.fitDesk(cv,zoom,false)){dirty=true;view=null;mouse=null;grab=null}
      return
    }
    const w=Math.max(1,Math.min(2100,Math.round(cv.getBoundingClientRect().width*Math.min(devicePixelRatio||1,2))))
    if(cv.width!==w){cv.width=w;cv.height=Math.round(w*2/3);dirty=true}
  }
  function draw(){
    if(!s)return
    const pointer=mouse&&view&&s.admin&&!lab?.review?{...coordinates({clientX:mouse.x,clientY:mouse.y}),color:teaching?S.colors[CiliateBrain.ids[selected]]:S.colors[kind],level:teaching?1:level}:null
    view=lens.draw(c,cv.width,cv.height,s,pose,zoom,time,{trail,sites,pointer:palm.active?null:pointer,handCursor:lab?.review?null:palm.cursor(pointer),stream:layers.stream,labels:layers.map,sensors:layers.feel,foodMap:layers.food||palm.food,width:cv.clientWidth})
    const units=zoom===1?4:2
    $('bar').style.width=units*view.u/cv.width*cv.clientWidth+'px'
    txt('ruler',units+' 格');dirty=false
  }
  function frame(t){
    const dt=Math.max(0,Math.min(.25,(t-prev)/1000));prev=t
    if(!document.hidden){
      if(off&&world&&world.run&&online){
        acc+=dt*world.speed
        const n=Math.floor(acc);acc-=n
        if(n){
          try{S.step(world,n);if(t-lastUI>65){update(S.view(world));lastUI=t}if(t-lastWrite>3000)save()}
          catch(e){world.run=false;online=false;flags();notice(e.message+'，停止写入存档。')}
        }
      }
      if(s&&online&&s.run){
        const b=1-Math.exp(-dt*(5+3*s.speed/20)),p=s.cell
        pose.x+=b*(p.x-pose.x);pose.y+=b*(p.y-pose.y);pose.a+=b*S.angle(p.a-pose.a)
        time+=dt*s.speed/20
      }else if(s&&online)pose={x:s.cell.x,y:s.cell.y,a:s.cell.a}
      if(!finder?.open&&s&&(dirty||s.run&&online)&&t-lastPaint>(reduced?60:14)){draw();lastPaint=t}
    }
    requestAnimationFrame(frame)
  }
  $('sub').textContent=off?'双泉岩湾 · 离线':'双泉岩湾 · 单体观察室'
  changeKind('food');flags();resize()
  if(!off)finder=window.QiFinder?.attach(false,()=>{dirty=true;resize()})
  new ResizeObserver(resize).observe(window.Diopter?.fitDesk?cv.parentElement:cv)
  addEventListener('resize',resize)
  document.addEventListener('visibilitychange',()=>{
    prev=performance.now()
    if(document.hidden&&off&&online)save()
    if(!document.hidden&&!off&&!pending)request()
  })
  if(off){
    let data
    try{data=localStorage.getItem(key)||localStorage.getItem('qidao.ciliate.local.P1.2')||localStorage.getItem('qidao.ciliate.local.P1.1')}catch{cache=false;notice('无法访问本地存档，仅在本页面运行。')}
    try{
      world=data?S.validate(JSON.parse(data)):S.create()
      update(S.view(world));save();addEventListener('pagehide',()=>{if(online)save()})
    }catch(e){online=false;flags();notice('本地存档校验失败，已保留原始数据并停止载入。')}
  }else poll()
  requestAnimationFrame(frame)
})()
