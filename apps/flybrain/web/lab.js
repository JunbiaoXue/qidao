'use strict'
const Lab=(()=>{
 const $=id=>document.getElementById(id),make=s=>document.createElement(s)
 const text=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t}
 const modes=['M','A','B'],name=k=>k==='M'?'主世界':'副本 '+k
 const pct=x=>Math.round(x*100)+'%',num=n=>n.toLocaleString('zh-CN')
 let timer
 function msg(t){clearTimeout(timer);text('wl-message',t);$('wl-message').hidden=false;timer=setTimeout(()=>$('wl-message').hidden=true,4200)}
 function drawMap(c,fly,p,life,line,color){
   const g=c.getContext('2d'),w=c.width,h=c.height,sx=w/(fly?1000:48),sy=h/(fly?620:32)
   g.clearRect(0,0,w,h)
   const a=w/12,b=h/8
   for(let i=0;i<96;i++){
     let ink='#14282b'
     if(life){
       const [good,bad]=life.maps,u=good[i],v=bad[i]
       ink=Math.max(u,v)>.022?'rgba('+(v>u?'248,146,82':'91,225,160')+','+Math.min(.94,.18+Math.max(u,v))+')':life.vis[i]?'#274343':ink
     }
     g.fillStyle=ink;g.fillRect(i%12*a,Math.floor(i/12)*b,a-1.8,b-1.8)
   }
   if(line?.length){
     g.beginPath();for(const [x,y] of line)g.lineTo(x*sx,y*sy)
     g.lineWidth=3;g.strokeStyle=color;g.stroke()
   }
   g.fillStyle='#fff';g.beginPath();g.arc(p.x*sx,p.y*sy,6.3,0,6.2832);g.fill()
 }
 function attach(fly,send,switchTo){
   const c=fly?$('garden'):$('slide')
   let slot='M',state,channel=0,points='',last='',rows='',changing=false
   const command=(action,extra)=>send({type:'timeline',action,...extra})
   const change=(key,value)=>send({type:'life',key,value})
   const press=(i,on)=>$(i).setAttribute('aria-pressed',String(on))
   const toggle=(which,on)=>{$(which==='wl-open'?'wl-board':'wl-life').hidden=!on;$(which).setAttribute('aria-expanded',String(on))}
   let observing='',offline=false,prevTick=-1,lineage='',samples=[]
   function pane(which){
     document.body.dataset.pane=which
     $('qd-controls').setAttribute('aria-expanded',String(which==='control'))
     $('qd-base').hidden=which!=='control'
     $('qd-panels').scrollTop=0
   }
   function interaction(reason=observing){
     observing=reason
     const el=$('qd-live'),current=state&&slot===state.lab.slot,available=current&&!offline
     const blocked=!available||!!reason
     el.dataset.review=String(blocked)
     const running=available&&state.run,enabled=running&&state.admin&&(fly||state.cell.alive)
     $('qd-direct').hidden=blocked||!enabled
     $('qd-back-live').hidden=!reason
     $('qd-flag').dataset.kind=blocked?'review':running&&state.admin?'live':'info'
     const scene=running?'画面实时':'模拟已停'
     text('qd-flag',offline?'画面断开，正在重连':!current?'切换世界中…':reason?scene+' · '+reason:!state.admin?'只读观察':scene)
     let tool
     if(!$('hand-panel').hidden)tool=document.querySelector('#hand-panel .hand-grid [aria-pressed="true"],#hand-panel .new-palms [aria-pressed="true"]')
     else if(!fly&&!$('brain-tools').hidden)tool=$('cue0').getAttribute('aria-pressed')==='true'?'青环':'金环'
     else tool=document.querySelector((fly?'#picks':'#kinds')+' [aria-pressed="true"]')
     const label=typeof tool==='string'?tool:tool?.textContent.trim()
     text('qd-current',!state?.admin?'查看操控台':label?'点击'+(fly?'果园':'水面')+' · '+label:'选择工具')
   }
   function stream(w){
     offline=false
     const next=slot+'/'+w.serial
     if(lineage!==next||w.t<prevTick){lineage=next;samples=[];prevTick=-1}
     text('qd-world',name(slot))
     $('qd-slot').value=slot
     for(const opt of $('qd-slot').querySelectorAll('option'))opt.disabled=!w.lab.branches[opt.value]
     $('qd-live').dataset.tick=String(w.t)
     const f=fly?w.f:w.cell
     const values=fly?[f.h,f.thirst,f.fatigue,f.stress]:[f.w/3200,f.mem.reduce((u,v)=>u+v,0),w.stats.foodMeals,w.stats.converted]
     if(w.t===prevTick)samples.pop()
     samples.push(values)
     if(samples.length>48)samples.shift()
     prevTick=w.t
     values.forEach((v,i)=>{
       const display=fly?pct(v):!i?v.toFixed(2)+' ε':i===1?v+'/8':num(v)
       text('qd-v'+i,display)
       $('qd-v'+i).dataset.wide=String(display.length>8)
       const list=samples.map(s=>s[i]),top=Math.max(...list),base=Math.min(...list)
       const mid=(top+base)/2,span=Math.max(top-base,fly?.025:i===0?.04:1)
       const pts=list.map((n,k)=>((48-list.length+k)*100/47).toFixed(1)+','+(11-18*(n-mid)/span).toFixed(1)).join(' ')
       const line=$('qd-p'+i)
       if(line.getAttribute('points')!==pts)line.setAttribute('points',pts)
     })
     interaction()
   }
   function zoom(on){
     document.body.classList.toggle('focus',on)
     press('qd-zoom',on)
     const label=on?'恢复双视图':'放大实时画面'
     $('qd-zoom').title=label
     $('qd-zoom').setAttribute('aria-label',label)
   }
   $('qd-zoom').onclick=()=>zoom(!document.body.classList.contains('focus'))
   document.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&document.body.classList.contains('focus')&&!document.querySelector('dialog[open]'))zoom(false)
   })
   $('qd-slot').onchange=e=>{
     const choice=e.target.value
     if(modes.includes(choice))$('wl-'+choice).click()
     $('qd-slot').value=slot
   }
   $('qd-base').addEventListener('click',()=>interaction())
   const obs=Neural.attach(fly,send,()=>slot,()=>{
     toggle('wl-open',false);toggle('wl-bio',false);pane('neuro')
   },()=>pane('control'),interaction)
   function control(){
     zoom(false);obs.close()
     toggle('wl-bio',false);toggle('wl-open',false);pane('control')
   }
   $('qd-controls').onclick=$('qd-tool').onclick=control
   $('qd-back-live').onclick=()=>{zoom(false);$('nv-live').click()}
   if($('qd-brain'))$('qd-brain').onclick=()=>$('nv-open').click()
   if(!fly)$('qd-sites').onclick=()=>$('sites').click()
   function direct(kind){
     if(offline||observing||!state?.admin||state.lab.slot!==slot||!state.run)return
     if(!fly){
       if(state.cell.alive)send({type:'stim',kind,level:2,relative:true})
     }else if(kind==='touch')send({type:'tap'})
     else{
       const f=state.f
       send({type:'banana',x:Math.max(34,Math.min(966,f.x+22*Math.cos(f.a))),y:Math.max(34,Math.min(586,f.y+22*Math.sin(f.a)))})
     }
   }
   $('nv-touch').onclick=()=>direct('touch')
   $('nv-food').onclick=()=>direct('food')


   for(const n of ['wl-open','wl-bio'])$(n).onclick=()=>{
     obs.close()
      toggle(n,$(n).getAttribute('aria-expanded')!=='true')
      toggle(n==='wl-open'?'wl-bio':'wl-open',false)
      pane($(n).getAttribute('aria-expanded')==='true'?(n==='wl-bio'?'life':'lab'):'control')
      if(state)update(state)
   }
   for(const id of modes)$('wl-'+id).onclick=()=>{
     if(!state||slot===id||!state.lab.branches[id])return
     if(!switchTo(id))return
     slot=id;interaction();obs.switchWorld();last='';points='';$('wl-point').value=''
     text('wl-now','正在切换到'+name(id))
   }
   const key=()=>String($('wl-point').value||'')
   $('wl-save').onclick=()=>command('save',{label:$('wl-name').value})
   $('wl-point').onchange=()=>update(state)
   $('wl-restore').onclick=()=>{
     if(key()&&confirm('将 '+name(slot)+' 回溯到选中的快照，回溯前会自动备份。继续吗？'))command('restore',{key:key()})
   }
   $('wl-drop').onclick=()=>{if(key()&&confirm('永久删除所选手动快照？'))command('remove',{key:key()})}
   for(const op of ['fork','trial','learn','reverse'])$('wl-'+op).onclick=()=>{
     if(state.lab.branches.A&&!confirm('会先备份现有的 A 和 B，再从所选起点建立新副本。继续吗？'))return
     command(op,{key:key()})
   }
   $('wl-pause').onclick=()=>command('pause')
   $('wl-halt').onclick=()=>{if(confirm('结束自动对照并暂停两个副本？之后可以分别手动操作。'))command('halt')}
   $('wl-freeze').onclick=()=>send({type:'learning',hold:!state.mind.hold})
   $('wl-use').onclick=()=>change('memory',!state.life.use)
   if(fly){
     for(let n=0;n<3;n++)$('wl-rain'+n).onclick=()=>change('rain',n)
     for(const n of [0,1])$('wl-cue'+n).onclick=()=>{channel=n;if(state)update(state)}
     for(const after of ['food','alarm','alone','zone'])$('wl-'+after).onclick=()=>send({type:'life',key:'cue',value:channel,after})
   }else{
     for(const k of ['ph','osm','flowGain']){
       const r=$('wl-'+k)
       r.oninput=()=>{changing=true;text('wl-'+k+'-val',(+r.value).toFixed(2))}
       r.onchange=()=>{changing=false;change(k,Number(r.value))}
       r.onpointercancel=r.onblur=()=>{changing=false}
     }
     $('wl-neutral').onclick=()=>change('neutral',true)
   }
   function renderLife(w){
     const l=w.life,p=fly?w.f:w.cell
     if(!$('wl-life').hidden){
       drawMap($('wl-memory'),fly,p,l)
       text('wl-count','记忆引导 '+num(l.recalls)+' 步')
       const v=fly?[
         ['消化道负荷',pct(l.gut)],['累计消化',l.assimilated.toFixed(1)],['睡眠时间',Math.floor(l.slept/10)+' 秒'],
         ['模拟年龄',(w.t/12000).toFixed(2)+' 日'],['老化程度',pct(l.wear)],['地表湿度',pct(l.wet)],
         ['腐败果实',l.rot+' 份'],['蓝环联想',l.cues[0].toFixed(2)],['金环联想',l.cues[1].toFixed(2)]
       ]:[
         ['局部 pH',l.localPH.toFixed(2)],['相对渗透压',l.localOsm.toFixed(2)],['刺激适应',pct(l.adapt)],
         ['伸缩泡充盈',pct(l.volume)],['排水脉冲',num(l.pulses)],['排水耗能',(l.work/3200).toFixed(2)+' ε'],
         ['食物泡',p.store?(l.delay?'消化中':'待换能'):'空'],['换能活性',pct(l.power)],['膜完整度',pct(p.mem.reduce((a,b)=>a+b,0)/8)]
       ]
       const sig=JSON.stringify(v)
       if(sig!==last){
         last=sig
         $('wl-values').replaceChildren(...v.map(([k,n])=>{const e=make('span'),b=make('b');e.textContent=k;b.textContent=n;e.append(b);return e}))
       }
     }
     text('wl-use',l.use?'冻结空间记忆':'启用空间记忆')
     if(fly){
       for(let i=0;i<3;i++)press('wl-rain'+i,l.rain===i)
       for(let i=0;i<2;i++)press('wl-cue'+i,channel===i)
       for(const a of ['food','alarm','alone','zone'])$('wl-'+a).disabled=!w.admin||!!l.pulse
       text('wl-signal',l.pulse?'光环已亮起 · 等待反应':'联想范围 −1 到 +1，负值偏回避，正值偏靠近。')
     }else if(!changing){
       for(const k of ['ph','osm','flowGain']){
         $('wl-'+k).value=l[k];text('wl-'+k+'-val',l[k].toFixed(2))
       }
     }
   }
   function update(w){
     if(!w?.lab||w.lab.slot!==slot)return
     state=w
     const {history,branches,locked,operator,protocol:p}=w.lab
     $('worldbar').hidden=false
     for(const id of modes){press('wl-'+id,id===slot);$('wl-'+id).disabled=!branches[id]}
     const phase={train:({learn:'学习与冻结',reverse:'信号反转'})[p?.design]||'差异训练',probe:'同场测验',done:'测验完成',free:'自由观察',ended:'测验中止'}[p?.phase]||'还没有副本'
     const stage=phase+(locked?' '+Math.floor(p.progress/(fly?10:20))+' / '+(p.phase==='train'?60:30)+' 秒'+(p.paused?' · 已停':''):'')
     text('wl-now',w.lab.pairError||(!p?'独立存档':stage))
     text('wl-phase',stage)
     $('wl-admin').hidden=!operator
     $('wl-pause').hidden=$('wl-halt').hidden=!operator||!locked
     text('wl-pause',p?.paused?'继续对照':'暂停对照')
     const signature=history.map(e=>e.id).join(',')
     if(points!==signature){
       const prev=key(),opt=make('option')
       opt.value='';opt.textContent='以当前世界为起点'
       const sel=$('wl-point')
       sel.replaceChildren(opt,...history.map(e=>{
         const q=make('option');q.value=e.id
         q.textContent=name(e.slot)+' · '+e.label+' · #'+e.t+' · '+new Date(e.date).toLocaleTimeString('zh-CN',{hour12:false,timeZone:'Asia/Shanghai'});return q
       }))
       if(history.some(e=>e.id===prev))sel.value=prev
       points=signature
     }
     $('wl-restore').disabled=!key()||locked&&slot!=='M'
     $('wl-drop').disabled=!history.find(e=>e.id===key())?.manual
     $('wl-fork').disabled=$('wl-trial').disabled=$('wl-learn').disabled=$('wl-reverse').disabled=locked
     text('wl-kind',p?.design==='learn'?'同样刺激 · A 学习，B 冻结':p?.design==='reverse'?'第 24 秒更换后果 · A 学习，B 冻结':p?.design==='trial'?'差异训练 · A 补给，B 逆境':'')
     $('wl-freeze').hidden=!w.admin||!w.mind||w.mind.off||!fly&&!w.cell.alive
     text('wl-freeze',w.mind?.hold?'继续学习':'冻结学习')
     text('wl-state',w.mind?.off?'仅反射':w.mind?.hold?'记忆冻结':'在线学习')
     $('wl-comparison').hidden=!branches.A;$('wl-empty').hidden=!!branches.A
     if(branches.A&&!$('wl-board').hidden){
        const current={}
        for(const id of ['A','B']){
          const z=branches[id];current[id]=z.data
          text('wl-label-'+id,id+' · '+z.status+(z.run?'':' · 暂停'))
          drawMap($('wl-path-'+id),fly,z,null,z.path,id==='A'?'#a6f1be':'#ffba90')
        }
        const blocks=p?.trained?[['训练',p.trained],...(p.phase==='ended'?[]:[[p.result?'测验':'测验中',p.result||current]])]:[['当前',current]]
        const data=[['指标',...blocks.flatMap(([n])=>[n+' A',n+' B'])]]
        for(const [n,k] of [['模拟秒','seconds'],['进食次数','food'],['首次进食 / 秒','first'],['覆盖分区','area'],['回避占比 %','avoid'],['记忆引导步','recall'],['平均应激','stress'],[fly?'惊跳次数':'膜损伤次数','injury'],[fly?'饥渴占比 %':'低能量 %','low'],['有效信号数','signals'],['提前远离距离','away'],...(!fly?[['存活秒数','live']]:[])]){
          data.push([n,...blocks.flatMap(([,v])=>['A','B'].map(id=>v[id]?.[k]??'—'))])
        }
        const key2=JSON.stringify(data)
        if(key2!==rows){
          rows=key2;const table=make('table')
          for(let j=0;j<data.length;j++){const r=make('tr');for(const val of data[j]){const d=make(j?'td':'th');d.textContent=val;r.append(d)}table.append(r)}
          $('wl-stats').replaceChildren(table)
        }
     }
     $('wl-use').disabled=!w.admin
     $('wl-controls').hidden=!w.admin
     renderLife(w);obs.sync(w);stream(w)
   }
   function before(w){
      if(w.lab){
       w.lab.operator=w.admin
       if(w.lab.locked&&w.lab.slot!=='M')w.admin=false
      }
      return w
   }
   function after(op){
     if(op)obs.changed(op)
     if(op?.type!=='timeline')return
     const message={save:'已保存当前快照',remove:'快照已删除',fork:'已创建两个自由副本',restore:'已回溯并暂停',learn:'学习对照已启动，主世界不受影响',reverse:'信号反转对照已启动',trial:'自动对照已启动，主世界不受影响',halt:'已停止自动对照',pause:'已更新实验状态'}[op.action]
     if(op.action==='save')$('wl-name').value=''
     msg(message)
   }
   return {update,before,after,msg,offline(){offline=true;interaction()},get review(){return offline||!!observing||slot!==state?.lab.slot},get slot(){return slot}}
 }
 return {attach}
})()
