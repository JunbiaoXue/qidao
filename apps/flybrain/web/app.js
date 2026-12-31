'use strict'
;(()=>{
const $=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)]
const field=$('garden'),brain=$('brain'),wave=$('wave')
const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const scene=window.Scene.create(make),flat=make(brain.width,brain.height),TAU=2*Math.PI
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const palette=['#91c5fb','#f9cd74','#fb9e91','#8be0bc','#c4adfa']
const format=x=>x.toLocaleString('en-US')
const time=t=>[Math.floor(t/36000),Math.floor(t/600)%60,Math.floor(t/10)%60].map(x=>String(x).padStart(2,'0')).join(':')
const press=(e,on)=>e.setAttribute('aria-pressed',String(on))
const txt=(id,value)=>{const el=$(id);if(el.textContent!==value)el.textContent=value}
let finder,state,atlas,view,prev,rendered,then=0,interval=150,zoom=1,trail=true,rotating=false,angle=0,projected,hovering=false
let selected='banana',messageTimer,queued=0,busy=false,live=false,lastLog='',dirty=true,reqId=0,applied=0,stale=false
const guides={banana:'点击果园，投放香蕉片',berry:'点击果园，投放莓果',water:'点击果园，放一滴水',touch:'点它的头、胸或腹部',wind:'在果蝇附近拖动吹风',lamp:'点击果园，照亮局部',danger:'点击果园，释放驱避气味'}
function say(s){
 clearTimeout(messageTimer);txt('notice',s);$('notice').hidden=false
 messageTimer=setTimeout(()=>{$('notice').hidden=true},2300)
}
function meter(parent,name,color,signed=false){
 const row=document.createElement('div'),label=document.createElement('span'),value=document.createElement('b'),bar=document.createElement('div'),fill=document.createElement('i')
 row.className='meter';bar.className='bar'+(signed?' signed':'');label.textContent=name
 bar.append(fill);row.append(label,value,bar);$(parent).append(row)
 return n=>{
   fill.style.background=n<0?'#e78f87':color
   fill.style.width=Math.round(Math.abs(n)*(signed?50:100))+'%'
   if(signed)fill.style.marginLeft=(50+Math.round(Math.min(0,n)*50))+'%'
   value.textContent=signed?(n>.005?'+':'')+n.toFixed(2):Math.round(100*n)+'%'
 }
}
const gauges=['饥饿','口渴','疲劳','警觉'].map((k,i)=>meter('gauges',k,[palette[1],palette[0],palette[3],palette[2]][i]))
const learning=[meter('memory','香蕉偏好',palette[1],true),meter('memory','莓果偏好',palette[2],true),meter('memory','触碰适应',palette[3])]
all('.legend span').forEach((el,i)=>el.style.setProperty('--c',palette[i]))
function project(){
 if(!atlas)return
 const g=flat.getContext('2d')
 g.clearRect(0,0,flat.width,flat.height)
 const c=Math.cos(angle),s=Math.sin(angle)
 const n=atlas.length/4
 if(!projected)projected=new Int16Array(n*2)
 g.globalAlpha=.26
 let last=-1
 for(let i=0;i<n;i++){
   const x=atlas[4*i]-129,y=atlas[4*i+1]-125,z=atlas[4*i+2]-134,k=atlas[4*i+3]
   const u=360+Math.round((x*c+z*s*.35)*2.65),v=170+Math.round(y*1.25+.12*z)
   projected[i*2]=u;projected[i*2+1]=v
   if(i%4===0){
     if(k!==last){g.fillStyle=palette[k];last=k}
     g.fillRect(u,v,1.55,1.55)
   }
 }
 g.globalAlpha=1
}
function showBrain(){
 if(!state||!atlas)return
 const g=brain.getContext('2d')
 g.clearRect(0,0,720,340);g.drawImage(flat,0,0)
 g.globalCompositeOperation='lighter'
 for(const index of state.net.points){
    const x=projected[index*2],y=projected[index*2+1],color=palette[atlas[index*4+3]]
    g.fillStyle=color;g.globalAlpha=.13;g.beginPath();g.arc(x,y,6,0,TAU);g.fill()
    g.globalAlpha=.86;g.beginPath();g.arc(x,y,2.2,0,TAU);g.fill()
 }
 g.globalAlpha=1;g.globalCompositeOperation='source-over'
}
let grab=null
brain.addEventListener('pointerdown',e=>{grab={x:e.clientX,a:angle};brain.setPointerCapture(e.pointerId);rotating=false;press($('rotate'),false)})
brain.addEventListener('pointermove',e=>{if(grab){angle=grab.a+(e.clientX-grab.x)*.018;project();showBrain()}})
brain.onpointercancel=brain.onpointerup=()=>{grab=null}
$('rotate').onclick=()=>{rotating=!rotating;press($('rotate'),rotating);if(!rotating){angle=0;project();showBrain()}}
function chart(){
 const g=wave.getContext('2d'),a=state.trace,max=Math.max(1600,...a)
 g.clearRect(0,0,720,90)
 if(a.length<2)return
 g.beginPath();g.moveTo((90-a.length)*8,90)
 a.forEach((p,i)=>g.lineTo((90-a.length+i)*8,84-76*p/max));g.lineTo(720,90)
 const fill=g.createLinearGradient(0,0,0,90);fill.addColorStop(0,'#8dddb571');fill.addColorStop(1,'#8dddb504')
 g.fillStyle=fill;g.fill();g.strokeStyle='#9adfbd';g.lineJoin='round';g.lineWidth=2.5;g.stroke()
}
async function getAtlas(){
 try{
   const r=await fetch('atlas.bin',{cache:'no-store'})
   const data=new Uint8Array(await r.arrayBuffer())
   if(!r.ok||data.length!==139255*4)throw Error()
   atlas=data;project();showBrain()
 }catch{
   if(!document.hidden)say('神经位置图暂未载入，将自动重试')
   setTimeout(getAtlas,12000)
 }
}
let swapping=false
const lab=Lab.attach(true,send,id=>{
 if(busy||swapping)return false
 swapping=true;rendered=null;prev=null;start=null
 Promise.resolve().then(()=>request()).finally(()=>{swapping=false})
 return true
})
const palm=HandUI.create(true,send,say,()=>{dirty=true})
function panel(on){
  palm.enter(on);$('regular').hidden=on;press($('standard-tab'),!on)
  field.classList.toggle('wind',!on&&selected==='wind')
}
$('standard-tab').onclick=()=>panel(false)
$('hand-tab').onclick=()=>panel(true)
function permissions(){
 palm.refresh(state,live)
 $('run').disabled=!state?.admin||busy||!live
 $('action').hidden=!state?.admin
 for(const e of all('[data-light]'))e.disabled=!state?.admin||!live
 $('temp').disabled=!state?.admin||!live
}
function accept(next){
 lab.before(next)
 if(next.lab?.slot!==state?.lab?.slot||next.t<state?.t)rendered=null
 const now=performance.now()
 prev=rendered||next.f
 interval=clamp(now-then,85,260)
 then=now
 if(state&&state.hand?.id!==next.hand?.id&&next.hand?.last)say(next.hand.last.msg)
 dirty=true;live=true;state=next;$('warn').hidden=true
 const {f,mem,net}=state
 txt('clock',time(state.t));txt('mode',state.label);txt('why',f.reason);txt('rate','10 步 / 秒')
 txt('status',state.run?'运行中':'已暂停');$('status').classList.toggle('live',state.run)
 txt('run',state.admin?(state.run?'暂停':'继续'):'只读')
 txt('count',format(net.spikes))
 const hour=Math.floor(state.phase*24)
 const light={auto:hour<5||hour>=19?'夜间':hour<8?'清晨':hour<17?'白昼':'暮色',day:'白昼',dusk:'暮色',dark:'夜间'}
 txt('sky',light[state.light]+'  ·  '+state.temp+' °C')
 txt('meals','进食 '+f.bites+' 次')
 txt('save','最近存档 '+time(state.at))
 if(!state.run)txt('rate','已暂停')
 if(!hovering){$('temp').value=state.temp;txt('degree',state.temp+' °C')}
 all('[data-light]').forEach(b=>press(b,b.dataset.light===state.light))
 ;[f.h,f.thirst,f.fatigue,f.stress].forEach((x,i)=>gauges[i](x))
 ;[mem.w[0],mem.w[1],mem.hab].forEach((x,i)=>learning[i](x))
 const key=JSON.stringify(state.log)
 if(lastLog!==key){
    lastLog=key
    const rows=state.log.map(e=>{
       const row=document.createElement('li'),stamp=document.createElement('time'),msg=document.createElement('span')
       stamp.textContent=time(e.t);msg.textContent=e.msg;row.append(stamp,msg);return row
    });$('log').replaceChildren(...rows)
 }
 permissions();
 if(!finder?.open){chart();showBrain()}
 lab.update(state);finder?.add(state)
}
async function request(op){
 const actual=op?.slot??lab.slot
 const token=++reqId,controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),6000)
 try{
   const r=await fetch(op?'api/control':'api/state?world='+actual,{signal:controller.signal,cache:'no-store',...(op?{method:'POST',headers:{'Content-Type':'application/json','X-EvoWorld':'1'},body:JSON.stringify(op)}:{})})
   if(token<applied)return
   if(r.status===401||r.status===403)throw Error('请返回栖岛重新登录，操作需要管理员权限')
   if(r.status===400){const m=(await r.json()).error||'请选择有效位置';say(m);lab.msg(m);return}
   if(!r.ok)throw Error('小主机暂时无法响应，正在重连')
   const next=await r.json()
   if(actual!==lab.slot)return
   if(token<applied)return
   applied=token
   if(!state||next.t!==state.t||op||!live||next.run!==state.run||next.hand?.id!==state.hand?.id||next.log[0].msg!==state.log[0].msg||next.admin!==state.admin||next.at!==state.at||!next.run||next.lab)accept(next)
   lab.after(op)
   if(op&&!next.run&&!['run','temp','light','clear','hand','timeline','life'].includes(op.type))say('已放置，继续模拟后生效')
   if(op?.type==='clear')say('已清除手动投放，保留自然食物')
 }catch(e){
   if(token<applied)return
   live=false;lab.offline();permissions();txt('status','离线');$('status').classList.remove('live');$('warn').hidden=false
   txt('warn',e.message.includes('栖岛')?e.message:'暂时未连接到小主机，正在重试'+(op?'。请稍后查看记录确认本次操作。':''))
 }finally{clearTimeout(timeout)}
}
let chain=Promise.resolve()
function send(op){
 if(swapping||state?.lab&&lab.slot!==state.lab.slot)return
 if(!(state?.admin||op.type==='timeline'&&state?.lab?.operator)||!live){say('请以栖岛管理员身份操作');return}
 if(queued>5){say('请稍等片刻');return}
 op={...op,slot:lab.slot}
 busy=true;permissions();queued++
 chain=chain.then(()=>request(op)).finally(()=>{queued--;busy=queued>0;permissions()})
}
let pollTimer,polling=false
async function poll(){
 if(polling)return
 polling=true
 if(!document.hidden&&!busy)await request()
 polling=false
 clearTimeout(pollTimer);pollTimer=setTimeout(poll,document.hidden?3500:!live?2100:state?.run?170:700)
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){rendered=null;clearTimeout(pollTimer);poll()}})
$('help').onclick=()=>$('about').showModal()
$('close').onclick=()=>$('about').close()
$('run').onclick=()=>send({type:'run',value:!state.run})
$('clear').onclick=()=>send({type:'clear'})
$('tap').onclick=()=>send({type:'tap'})
$('trail').onclick=()=>{trail=!trail;press($('trail'),trail);dirty=true}
$('lens').onclick=()=>{zoom=zoom===1?2.55:1;resize();press($('lens'),zoom>1);txt('lens',zoom===1?'跟随放大':'返回全景');dirty=true}
for(const b of all('[data-act]'))b.onclick=()=>{
 selected=b.dataset.act;txt('guide',guides[selected]);field.classList.toggle('wind',selected==='wind')
 all('[data-act]').forEach(e=>press(e,e===b))
}
for(const b of all('[data-light]'))b.onclick=()=>send({type:'light',value:b.dataset.light})
$('temp').oninput=e=>{hovering=true;txt('degree',e.target.value+' °C')}
$('temp').onchange=e=>{hovering=false;send({type:'temp',value:Number(e.target.value)})}
$('temp').onpointercancel=()=>{hovering=false}
let start=null
field.addEventListener('pointermove',e=>{
 if(lab.review){start=null;palm.move(null);return}
 if(!palm.active||!view||e.pointerType==='touch')return
 const b=field.getBoundingClientRect()
 palm.move({x:(e.clientX-b.left)/b.width*view.width+view.left,y:(e.clientY-b.top)/b.height*view.height+view.top})
})
field.addEventListener('pointerleave',()=>palm.move(null))
field.addEventListener('pointerdown',e=>{
 if(lab.review){start=null;palm.move(null);return}
 if(!view||e.button!==0||!e.isPrimary||!state?.admin)return
 const b=field.getBoundingClientRect()
 start={x:(e.clientX-b.left)/b.width*view.width+view.left,y:(e.clientY-b.top)/b.height*view.height+view.top,mx:e.clientX,my:e.clientY,id:e.pointerId}
 field.setPointerCapture(e.pointerId)
})
field.onpointercancel=()=>{start=null}
field.addEventListener('pointerup',e=>{
 if(lab.review){start=null;palm.move(null);return}
 if(!start||start.id!==e.pointerId)return
 const {x,y,mx,my}=start;start=null
 const d=Math.hypot(e.clientX-mx,e.clientY-my)
 if(palm.active){
   const b=field.getBoundingClientRect()
   if(d<=17||palm.moving){
     const px=palm.moving?(e.clientX-b.left)/b.width*view.width+view.left:x,py=palm.moving?(e.clientY-b.top)/b.height*view.height+view.top:y
     palm.click({x:clamp(px,0,999.99),y:clamp(py,0,619.99)})
   }
   return
 }
 if(selected!=='wind'&&d>17)return
 const a=d<6?Math.atan2(state.f.y-y,state.f.x-x):Math.atan2(e.clientY-my,e.clientX-mx)
 send({type:selected,x,y,a})
})
let lastFrame=0,lastSpin=0
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
function render(now){
 requestAnimationFrame(render)
 if(!state||swapping||!prev||document.hidden||!live||finder?.open)return
 if(rotating&&!grab&&!$('qd-base').hidden&&now-lastSpin>64){angle+=.044;project();showBrain();lastSpin=now}
 if(!dirty&&(!state.run||now-lastFrame<(reduced?82:15)))return
 dirty=false;lastFrame=now
 const target=state.f,p=state.run?clamp((now-then)/interval):1
 const f={...target}
 for(const k of ['x','y','z','travel','v'])f[k]=prev[k]+(target[k]-prev[k])*p
 f.a=prev.a+Math.atan2(Math.sin(target.a-prev.a),Math.cos(target.a-prev.a))*p
 rendered=f;view=scene.draw(field,state,{zoom,trail,f,handCursor:lab.review?null:palm.cursor(palm.hover),t:state.t+(state.run?(p-1)*interval/100:0)})
}
function resize(){
 if(window.Diopter?.fitDesk){
   if(Diopter.fitDesk(field,zoom,true)){dirty=true;view=null;start=null}
   return
 }
 const width=Math.round(clamp(field.clientWidth*(window.devicePixelRatio||1),750,1760))
 field.width=width;field.height=Math.round(width*.62);dirty=true
}
new ResizeObserver(resize).observe(window.Diopter?.fitDesk?field.parentElement:field)
addEventListener('resize',resize)
resize();permissions()
finder=window.QiFinder?.attach(true,()=>{
 dirty=true;rendered=null;resize()
 if(state){prev=state.f;chart();showBrain()}
})
poll();getAtlas();requestAnimationFrame(render)
})()
