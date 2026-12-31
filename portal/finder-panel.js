(function(root){
'use strict'
const paths={
 home:'M15.5 5 8.5 12l7 7M9 12h12',camera:'M3 6.5h4l1.7-3h6.6l1.7 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
 optics:'M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM2 12h5m10 0h5M12 2v5m0 10v5M14 12a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z',
 lab:'M4 5h4m5 0h7M4 12h11m5 0h0M4 19h1m5 0h10M12 5a2 2 0 1 0-4 0 2 2 0 1 0 4 0ZM19 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0ZM9 19a2 2 0 1 0-4 0 2 2 0 1 0 4 0Z',
 note:'M6 4h14v16H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8 4v16m3.5-11h5m-5 4h3',
 loop:'M3.3 11V5m0 6H9m-5.4-.7a8.5 8.5 0 1 1 1.32 6.36M12 8v4.3l3.3 2',back:'M14.5 5 7.5 12l7 7',
 next:'M9.5 5l7 7-7 7',play:'M7 5 19 12 7 19Z',pause:'M8 6v12m8-12v12',close:'M5 5 19 19M5 19 19 5',
 clear:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',path:'M4 18c3.5-12.5 9.6 3.1 15-12M6 18a2 2 0 1 0-4 0 2 2 0 0 0 4 0z M21 6a2 2 0 1 0-4 0 2 2 0 0 0 4 0z',
 label:'M2 9V3h6l12.8 12.8L14 22 2 9Zm5-2h.3M13 3l9 9',plus:'M5 12h14M12 5v14',minus:'M5 12h14',reset:'M7 10h10m-5-5v10M3 10a9 9 0 1 0 18 0 9 9 0 1 0-18 0ZM7 22h10'
}
function icon(n){
 return '<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'
}
const button=(id,title,n='',text='')=>'<button id="sc-'+id+'" aria-label="'+title+'" title="'+title+'">'+(n?icon(n):'')+(text?'<span>'+text+'</span>':'')+'</button>'
function mount(doc,desk,fly){
 const main=doc.createElement('dialog'),entry=doc.createElement('button')
 const name=doc.querySelector('h1').textContent.trim()
 main.id='scoper';main.setAttribute('aria-label',name+'取景器')
 main.innerHTML=`
 <canvas id="sc-sky" aria-label="实时观察画面，点身体近看，拖动和滚轮可调节取景。" tabindex="0"></canvas>
 <div id="sc-shade"></div>
 <div id="sc-flags"></div>
 <div id="sc-head">
  <a href="/" id="sc-back" aria-label="返回栖岛">`+icon('home')+'<b></b><i></i><span>'+desk.station+'</span></a>'+ `
  <div class="sc-tools">
   <button id="sc-light"><i></i><span></span></button>
   `+button('labels','标注','label','标注')+button('shoot','保存画面','camera')+button('zen','静看','clear')+button('lab','操控台','lab','操控台')+`
  </div>
 </div>
 <aside id="sc-info">
  <div class="sc-signal"><i></i><span id="sc-status">接收中</span><em></em><span id="sc-clock"></span></div>
  <div id="sc-read"></div>
  <div id="sc-route" hidden>
   <button id="sc-resource"><strong></strong><span></span><b></b>`+icon('next')+`</button>
   `+button('forget','取消定位','close')+`
  </div>
 </aside>
 <div id="sc-call" hidden>
  <div class="sc-caption"><small id="sc-sect"></small>`+button('unpin','收起细节','close')+`</div>
  <h2 id="sc-heading"></h2>
  <p id="sc-prose"></p>
  <div id="sc-values"><strong></strong><span></span></div>
  <div id="sc-switch">`+button('prev','上一处','back')+'<div id="sc-pips"></div>'+button('next','下一处','next')+`</div>
 </div>
 <div id="sc-nav" hidden>`+button('minus','缩小','minus')+button('fit','恢复取景','','原位')+button('plus','放大','plus')+`</div>
 <div id="sc-tray">
  <div id="sc-mode">
   <strong></strong>
   <span></span>
  </div>
  <div id="sc-commands">
   <div id="sc-views" role="group" aria-label="选择视野"></div>
   `+button('review','片刻回看','loop','回看')+`
  </div>
  <button id="sc-meter"><canvas width="194" height="63" aria-hidden="true"></canvas><span><small></small><b></b></span></button>
 </div>
 <section id="sc-film" hidden aria-label="片刻回看">
  <div id="sc-timebox">
  `+button('go','播放','play')+`
   `+button('prior','上一帧','back')+`
   <small id="sc-elapsed"></small>
   <div id="sc-rail"><input aria-label="回看时间" min="0" max="1" value="1" step="1" type="range"><div id="sc-events" aria-hidden="true"></div></div>
   <small id="sc-length"></small>
   `+button('later','下一帧','next')+`
   <button id="sc-rate">1×</button><button id="sc-live">回现场</button>
  </div>
  <div id="sc-cues"></div>
 </section>
 <button aria-label="结束静看" id="sc-wake" hidden>`+icon('clear')+`</button>
 <div id="sc-splash" role="status">正在取景…</div>
 <div id="sc-toast" hidden role="status"></div>
 `
 doc.body.append(main)
 const $=id=>main.querySelector('#sc-'+id)
 $('back').querySelector('b').textContent=name
 const views=['macro','walk','map']
 const tab=[],spot=[],jumps=[]
 for(const [i,title] of desk.views.entries()){
  const b=doc.createElement('button')
  b.textContent=title;b.dataset.mode=views[i]
  tab.push(b);$('views').append(b)
 }
 for(const a of desk.points){
  const b=doc.createElement('button')
  b.dataset.key=a.id;b.className='sc-tag'
  b.textContent=a.name
  const p=doc.createElement('button')
  p.setAttribute('aria-label','近看'+a.name)
  p.title=a.name
  $('pips').append(p)
  $('flags').append(b)
  spot.push(b);jumps.push(p)
 }
 entry.type='button';entry.textContent='取景';entry.id='sc-entry'
 entry.setAttribute('aria-label','打开取景器');entry.title='打开取景器'
 doc.getElementById('qd-zoom').before(entry)
 return {main,$,name,entry,tab,spot,jumps,views}
}
function setText(el,value){
 const v=String(value)
 if(el.textContent!==v)el.textContent=v
}
function press(el,on){
 const v=String(Boolean(on))
 if(el.getAttribute('aria-pressed')!==v)el.setAttribute('aria-pressed',v)
}
function meter(c,list,item){
 const fly=item.s.fly,p=item.s
 const rows=list.filter(a=>a.at<=item.at).slice(-64)
 const measure=fly?f=>f.spikes:f=>f.cell.volume
 const divisor=fly?Math.max(1,p.spikes,...rows.map(measure)):1
 const v=measure(p)
 c.clearRect(0,0,194,63)
 if(!rows.length)return
 c.beginPath()
 const n=Math.max(rows[rows.length-1].at-rows[0].at,10000)
 const color=fly?'#ffdb9e':'#88ffe0'
 for(const x of rows)c.lineTo(187-179*(rows[rows.length-1].at-x.at)/n,55-47*measure(x)/divisor)
 c.strokeStyle=color;c.lineWidth=2.6;c.lineJoin='round';c.stroke()
 const g=c.createLinearGradient(0,5,0,63)
 g.addColorStop(0,color+'66');g.addColorStop(1,color+'00')
 c.lineTo(187,63);c.lineTo(187-179*(rows.at(-1).at-rows[0].at)/n,63);c.fillStyle=g;c.fill()
 c.fillStyle=color;c.beginPath();c.arc(187,55-47*v/divisor,4.35,0,Math.PI*2);c.fill()
}
// Labels are anchored to the margins. Only the pins and short leaders
// move. The same layout is used for exported field notes.
function layout(points,frame,result,dpr){
 const {f,body}=result,fly=frame.s.fly
 const xs=f.tall?
  (fly?[[.13,.18],[.86,.32],[.13,.54],[.87,.76],[.13,.88]]:[[.13,.26],[.87,.115],[.86,.366],[.13,.64],[.86,.69]]):
  (fly?[[.78,.11],[.83,.75],[.49,.075],[.27,.902],[.213,.21]]:[[.622,.055],[.889,.383],[.731,.847],[.297,.121],[.361,.926]])
 if(fly&&result.air>.12){
  const a=result.air
  const [x,y]=xs[2]
  xs[2]=f.tall?[x,y-.087*a]:[x+.09*a,y+.025*a]
 }
 return points.map(({x,y},i)=>{
  const p=result.pins?.[i]
  const [ex,ey]=p?body.project(p.x,p.y):body.project(x,y)
  const [u,v]=xs[i]
  const tx=f.cx+(u-.5)*f.w,ty=f.cy+(v-.5)*f.h
  return {tx,ty,ex,ey}
 })
}
function lead(c,p,dpr,tone){
 const {tx,ty,ex,ey}=p
 const dx=tx-ex,dy=ty-ey,d=Math.hypot(dx,dy)
 if(d<17*dpr)return
 c.save();c.translate(ex,ey)
 c.strokeStyle='#001829ad';c.lineWidth=2.18*dpr
 c.beginPath();c.moveTo(0,0);c.lineTo(dx,dy);c.stroke()
 c.strokeStyle=tone+'d6';c.lineWidth=.91*dpr;c.stroke()
 c.fillStyle='#03151ee5';c.strokeStyle=tone;c.lineWidth=1.4*dpr
 c.beginPath();c.arc(0,0,dpr*4.35,0,2*Math.PI);c.fill();c.stroke()
 c.fillStyle=tone;c.beginPath();c.arc(0,0,dpr*1.36,0,2*Math.PI);c.fill()
 c.restore()
}
root.FinderPanel={mount,layout,lead,meter,setText,press,icon}
})(globalThis)
