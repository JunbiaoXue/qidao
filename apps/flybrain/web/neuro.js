'use strict'
const Neural=(()=>{
function attach(fly,send,slot,collapse,closed=()=>{},interaction=()=>{}){
 const deck=id=>document.getElementById('qd-'+id)
 function tag(){
   const reason=!active?'':disconnected?'网络断开':pair?'对照只读':!follow?(runTimer?'网络回放':'网络定格'):''
   interaction(reason)
   const dt=frame()&&world?world.t-frame().t:0
   const line=deck('when')
   if(line)line.textContent=active&&follow&&!pair&&dt>hz?'网络落后 '+(dt/hz).toFixed(1)+' 模拟秒':''
 }
 function page(n){
   $('scope').dataset.page=String(n)
   for(let i=0;i<4;i++)deck('n'+i).setAttribute('aria-pressed',String(i===n))
   deck('panels').scrollTop=0
   if((pair&&n!==0)||(n===3&&follow&&!pair&&(!info||rows[0]?.t>info.start))){select();return}
   render()
 }
 for(let i=0;i<4;i++)deck('n'+i).onclick=()=>page(i)

 const $=s=>document.getElementById('nv-'+s),make=tag=>document.createElement(tag)
 const set=(s,t)=>{const x=$(s);if(x&&x.textContent!==String(t))x.textContent=t}
 const press=(s,on)=>$(s).setAttribute('aria-pressed',String(on))
 const stateName=id=>id==='M'?'主世界':'副本 '+id
 const unitName=s=>fly?s:'P-'+String(s).padStart(2,'0')
 const hz=fly?10:20
 let F,xyz,world,dest=null,focus=null,rows=[],marks=[],at=0
 let view=0,sys=5,yaw=0,tilt=0,chosen=-1,drag=null,drawnEdges=[],blocks=[]
 let net=0,unit=-1,ray=0,ident=-1
 let active=false,follow=true,pair=false,clip='',epoch='',info=null,sides=null,version=0
 let disconnected=false,requesting=false,job,timeoutId,runTimer=0,message,ctrl,seenClips=null,autostart=typeof location!=='undefined'&&new URLSearchParams(location.search).get('neuro')==='1'
 const frame=()=>focus||rows[at],nsp=(f,s=sys)=>s===5?f.all:f.counts[s]
 const P=['#87c4ff','#ffd383','#ff9d87','#86edc7','#c3abff','#ecf5f6'],white='#ecf6f5',gray='#9db3b9',green=P[3],red=P[2],gold=P[1]
const fn=['视觉','嗅味觉','机械温度','中枢驱动','运动','全脑'],short=['视觉','嗅味','机械','中枢','运动']
const pi=Math.PI,fmt=x=>x.toLocaleString('en-US'),sig=(x,d=2)=>(x>0?'+':'')+x.toFixed(d),clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const ffont='-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif',mono='"SF Mono",Menlo,Consolas,monospace'
const bytes=s=>Uint8Array.from(atob(s),k=>k.charCodeAt(0))
const kind=i=>xyz[i*4+3]
function buf(frame){
 if(frame.ids)return
 let shift=0,n=0,arr=[]
 for(let v of bytes(frame.code)){n+=(v&127)<<shift;if(v&128)shift+=7;else{arr.push(n);shift=0}}
 frame.ids=arr
 const d=new DataView(bytes(frame.E).buffer);let edges=[]
 const ix=p=>d.getUint16(p,true)+d.getUint8(p+2)*65536
 for(let i=0;i<d.byteLength;i+=10)edges.push([ix(i),ix(i+3),d.getFloat32(i+6,true)])
 frame.edges=edges
}
function options(id,index){[...$(id).querySelectorAll('button')].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)))}
function bind(id,change){[...$(id).querySelectorAll('button')].forEach((el,i)=>{el.onclick=()=>change(i)})}
function surface(id){
 const canvas=$(dest||id),w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(window.devicePixelRatio||1,2.25)
 if(!w||!h)return null
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 const g=canvas.getContext('2d')
 g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);g.clearRect(0,0,w,h)
 return {canvas,w,h,g}
}
function dot(g,x,y,r,c,a=1){
 g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill();g.globalAlpha=1
}
function seg(g,x,y,u,v,color,width=1,a=1){
 g.globalAlpha=a;g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();g.globalAlpha=1
}
function label(g,x,y,t,size=12,color=white,align='center',code=false,bold=500){
 g.font=bold+' '+size+'px '+(code?mono:ffont)
 g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;g.fillText(t,x,y)
}
function position(e){
 const r=e.currentTarget.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]
}
function grid(g,w,h,scale=34){
 for(let x=w/2%scale;x<w;x+=scale)for(let y=h/2%scale;y<h;y+=scale){dot(g,x,y,.72,'#7ebcc7',.18)}
}
const X=new Float32Array(fly?139255:0),Y=new Float32Array(fly?139255:0)
let cached='',back=document.createElement('canvas')
function cloud(s){
 const {canvas,w,h,g}=s
 const key=[canvas.width,canvas.height,w,h,yaw,tilt,sys].join('|')
 if(key!==cached){
  cached=key;back.width=canvas.width;back.height=canvas.height
  const b=back.getContext('2d');b.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
  grid(b,w,h)
  const ca=Math.cos(yaw),sa=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt)
  const k=Math.min(w/270,h/140),sz=w<500?.89:1.13
  let last=-1
  for(let j=0;j<F.n;j++){
   const i=j*4,x=xyz[i]-129,y=(xyz[i+1]-125)*.485,z=(xyz[i+2]-134)*.35,c=xyz[i+3],u=x*ca+z*sa,v=z*ca-x*sa
   const px=X[j]=w*.5+u*k,py=Y[j]=h*.5+(y*ct+v*st)*k
   if(last!==c){last=c;b.fillStyle=P[c];b.globalAlpha=sys===5?(c===0?.105:.18):sys===c?.29:.046}
   b.fillRect(px,py,sz,sz)
  }
 }
 g.drawImage(back,0,0,w,h)
}
function total(data){return data.reduce((s,n)=>s+n,0)}
function output(f,s){return f.agg.reduce((a,n,i)=>a+(s===5||Math.floor(i/5)===s?total(n):0),0)}
function matrix({g,w,h},f){
 const x=w<420?51:80,top=31,dx=(w-x-11)/5,dy=(h-top-8)/5,sm=w<460,sz=sm?11:13
 const m=Math.max(1,...f.agg.map(total))
 blocks=[]
 label(g,x*.48,14,'发出 ↘',sz,gray)
 for(let j=0;j<5;j++){
   label(g,x+dx*(j+.5),14,(sm?short:fn)[j],sz,P[j])
   label(g,x-10,top+dy*(j+.5),(sm?short:fn)[j],sz,P[j],'right')
 }
 for(let i=0;i<25;i++){
  const r=Math.floor(i/5),c=i%5,[p,n]=f.agg[i],value=p+n
  const a=x+c*dx,b=top+r*dy,mid=a+dx/2,opacity=Math.log(1+value)/Math.log(1+m)
  g.fillStyle='#172a30';g.fillRect(a+2,b+2,dx-4,dy-4)
  g.globalAlpha=(sys===5||r===sys?1:.35)*(.07+.37*opacity);g.fillStyle=P[r]
  if(value)g.fillRect(a+2,b+2,dx-4,dy-4)
  g.globalAlpha=1
  if(chosen===i){g.lineWidth=1.5;g.strokeStyle=white;g.strokeRect(a+2,b+2,dx-4,dy-4)}
  label(g,mid,b+dy*.44,value?fmt(value):'–',sm?11:15,value?white:'#53747c','center',true)
  if(value){
   const len=dx-16
   seg(g,a+8,b+dy*.74,a+8+len*p/value,b+dy*.74,green,2.7)
   seg(g,a+8+len*p/value,b+dy*.74,a+dx-8,b+dy*.74,red,2.7)
  }
  blocks.push({a,b,dx,dy,i})
 }
}
function groupof(id){for(const [name,n] of F.groups){if(id<n)return name;id-=n}return ''}
function showMap(){
 const s=surface('atlas');if(!s||!F||!xyz||!frame())return
 const {w,h,g}=s,f=frame(),sm=w<480
 buf(f);drawnEdges=[]
 if(view)matrix(s,f)
 else{
  cloud(s)
  g.globalCompositeOperation='lighter'
  let i=0
  for(const [a,b,v] of f.edges){
   if(sys!==5&&kind(a)!==sys)continue
   const x=X[a],y=Y[a],u=X[b],z=Y[b],color=v<0?red:green
   let t=clamp(Math.hypot(x-u,y-z)*.18,5,42)*((a+b)%2?1:-1)
   let mx=(x+u)*.5,my=(y+z)*.5+t
   const focus=chosen===i
   g.globalAlpha=focus?.98:chosen>=0?.085:sys===5?.26:.54
   g.strokeStyle=color;g.lineWidth=(sm?.58:.8)+Math.abs(v)*(sm?.95:1.65)+(focus?1.4:0)
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,u,z);g.stroke();g.globalAlpha=1
   dot(g,u,z,focus?4:sm?1.3:1.8,color,focus?.97:.64)
   drawnEdges.push({a,b,v,x,y,u,z});i++
  }
  const r=sm?.58:.91
  for(const id of f.ids){
    const c=kind(id);if(sys!==5&&c!==sys)continue
    const x=X[id],y=Y[id],color=P[c]
    dot(g,x,y,3.5*r,color,.046);dot(g,x,y,1.7*r,color,.22);dot(g,x,y,.98*r,color,.76)
  }
  g.globalCompositeOperation='source-over'
 }
 if(dest)return
 const u=output(f,sys)
 
 let detail
 if(f.initial)detail="本帧从存档读取，暂无这一步的传递记录。"
 else if(view&&chosen>=0){
  const m=f.agg[chosen]
  detail=fn[Math.floor(chosen/5)]+' → '+fn[chosen%5]+'　正权重 '+fmt(m[0])+' 次　负权重 '+fmt(m[1])+' 次'
 }else if(!view&&chosen>=0&&drawnEdges[chosen]){
  const {a,b,v}=drawnEdges[chosen]
  detail=groupof(a)+' #'+a+' → '+groupof(b)+' #'+b+'　权重 '+sig(v,4)
 }else{
  detail=fn[sys]+'本步传出 '+fmt(u)+' 次'
  detail+=view?'　行发出，列接收。点格子查看正负权重次数。':'，抽样显示 '+drawnEdges.length+' 条连接。'
  if(!view)detail+=u?'点连线端点查看权重。':'传递发生在放电的下一步。'
 }
 set('fDetail',detail)
 set('fFocus',fn[sys]+'放电');set('fN',fmt(nsp(f)));set('fTotal','/ '+fmt(sys===5?F.n:F.sizes[sys])+' 个')
 $('atlas').setAttribute('aria-label',fn[sys]+'当步放电 '+nsp(f)+' 个。'+detail)
 for(let j=0;j<6;j++)set('count'+j,fmt(nsp(f,j)))
}
const valName=['营养差','投食差','排斥差','温差偏离','光照差'],names=['青环','金环']
const colorOf=v=>v===0?'#90a8ad':v>0?green:red
let spots=[],compass=[]
function neurons(d){
 const s=surface('network');if(!s)return
 const {g,w,h}=s,{model,x,h:hidden,score,inames}=d,sm=w<520,tiny=w<365
 const a=sm?(tiny?69:74):Math.max(107,w*.19),b=w*.51,z=w-(sm?55:Math.max(106,w*.16))
 const layout=(n,m)=>Array.from({length:n},(_,i)=>43+(h-64)*(.5+m*(i-(n-1)/2)))
 const left=layout(x.length,net?.207:.413),mid=layout(hidden.length,1/hidden.length),end=layout(1,0)[0]
 const font=sm?(tiny?10:11):12,rad=Math.min(sm?11.6:14,(h-64)/hidden.length*.39)
 grid(g,w,h,28)
 for(const [px,t] of [[a,'输入 · '+x.length],[b,'隐藏层 · '+hidden.length],[z,'输出 · 1']])label(g,px,20,t,sm?12:13,gray)
 function wire(x1,y1,x2,y2,weight,focus,on){
  const c=(x2-x1)*.43
  g.strokeStyle=weight?colorOf(weight):'#7f949d'
  g.lineWidth=weight?.7+Math.abs(weight)*(sm?3:4.6):1;g.setLineDash(weight?[]:[3,4])
  g.globalAlpha=unit>=0?(focus?(on?.96:.38):.065):on?(net?.51:.74):.19
  g.beginPath();g.moveTo(x1,y1);g.bezierCurveTo(x1+c,y1,x2-c,y2,x2,y2);g.stroke();g.setLineDash([]);g.globalAlpha=1
 }
 for(let j=0;j<hidden.length;j++){
  for(let i=0;i<x.length;i++)wire(a,left[i],b,mid[j],model.mat[j][i],j===unit,!!x[i])
  wire(b,mid[j],z,end,model.out[j],j===unit,!!hidden[j])
 }
 function node(cx,cy,v,r,t,highlight,col=colorOf(v)){
  dot(g,cx,cy,r+5,col,highlight?.23:.085)
  dot(g,cx,cy,r+1.5,highlight?white:col,highlight?1:.8);dot(g,cx,cy,r,'#0b2127')
  dot(g,cx,cy,r,col,Math.abs(v)*.42)
  label(g,cx,cy,t,Math.min(sm?11:12,r*1.15),white,'center',true)
 }
 for(let i=0;i<x.length;i++){
  const py=left[i],c=net?colorOf(x[i]):i===0?'#74e1f3':gold
  node(a,py,x[i],rad,net?'X'+(i+1):x[i],!net&&x[i]===1,c)
  const lx=sm?6:a-rad-14
  label(g,lx,py-(net?9:0),inames[i],font,c,sm?'left':'right')
  if(net)label(g,lx,py+8,(Math.abs(x[i])<.005&&x[i]!==0?'≈0':sig(x[i])),font,white,sm?'left':'right',true)
 }
 spots=[]
 for(let j=0;j<hidden.length;j++){
  const y=mid[j],v=hidden[j]
  node(b,y,v,rad,'H'+(j+1),unit===j)
  spots.push({x:b,y,j})
  if(w>455){
    g.fillStyle='#0e1e22e6';g.fillRect(b+rad+6,y-10,47,20)
    label(g,b+rad+9,y,sig(v),12,colorOf(v),'left',true)
  }
 }
 node(z,end,score,sm?24:33,sig(score),true)
 label(g,z,end+(sm?43:55),net?'方向得分':'联想评分',font,gray)
}
function compassPlot(d){
 const s=surface('cTrack');if(!s)return
 const {g,w,h}=s,{scores}=d.r,k=Math.min(h/2-8,w/2-8),cx=w*.5,cy=h*.5
 compass=[];grid(g,w,h,23)
 const largest=Math.max(.01,...scores.map(Math.abs))
 for(let j=0;j<12;j++){
   const a=(j-3)*pi/6,v=scores[j],co=colorOf(v),m=(.23+.43*Math.abs(v)/largest)*k
   const x=cx+Math.cos(a)*m,y=cy+Math.sin(a)*m
   const lx=cx+Math.cos(a)*k*.9,ly=cy+Math.sin(a)*k*.9
   seg(g,cx,cy,x,y,co,j===ray?4:2,j===ray?1:.72)
   dot(g,x,y,j===ray?4:2,co)
   if(j===ray)dot(g,lx,ly,11,'#2f554f')
   label(g,lx,ly,String(j*30)+'°',11,j===ray?white:gray,'center',true)
   compass.push({x:lx,y:ly,j})
 }
 dot(g,cx,cy,4,white)
}
function showUnit(d){
 const {model,h,parts,inames}=d
 const btns=$('hiddenBtns')
 if(btns.children.length!==h.length){
  btns.innerHTML=''
  for(let j=0;j<h.length;j++){const b=document.createElement('button');b.textContent='H'+(j+1);btns.append(b)}
  bind('hiddenBtns',i=>{unit=i===unit?-1:i;render()})
 }
 options('hiddenBtns',unit);$('showall').disabled=unit===-1
 if(unit<0){
  let j=parts.map(Math.abs).indexOf(Math.max(...parts.map(Math.abs)))
  set('nodeInfo',model.steps?'H'+(j+1)+' 对输出层的贡献绝对值最大，本次为 '+sig(parts[j],3)+'。点选隐藏单元，可查看它的输入权重和输出贡献。':'暂时没有学习经验，输出层权重为零。')
 }else{
  const values=model.mat[unit].map((v,i)=>'<span>'+inames[i]+' '+sig(v,3)+'</span>').join('')
  $('nodeInfo').innerHTML='输入权重　'+values+'<br>H'+(unit+1)+' 激活 '+sig(h[unit],3)+' × 输出权重 '+sig(model.out[unit],3)+' ≈ '+sig(parts[unit],3)+'（输出激活前）'
 }
}
if(fly){
for(const j of [5,0,1,2,3,4]){
 const b=document.createElement('button');b.style.setProperty('--g',P[j]);b.innerHTML='<span><i></i>'+fn[j]+'</span><b id="nv-count'+j+'"></b>';$('systems').append(b)
}
$('home').onclick=()=>{yaw=tilt=0;chosen=-1;showMap()}
$('atlas').onpointerdown=e=>{const [x,y]=position(e);drag={x,y,ya:yaw,ti:tilt,shift:false};e.currentTarget.setPointerCapture(e.pointerId)}
$('atlas').onpointermove=e=>{
 if(!drag||view)return
 const [x,y]=position(e),dx=x-drag.x,dy=y-drag.y
 if(Math.abs(dx)+Math.abs(dy)>4){drag.shift=true;yaw=drag.ya+dx*.009;tilt=clamp(drag.ti+dy*.006,-1.1,1.1);chosen=-1;showMap()}
}
$('atlas').onpointercancel=()=>{drag=null}
$('atlas').onpointerup=e=>{
 if(!drag)return
 const moved=drag.shift;drag=null;if(moved)return
 const [x,y]=position(e);let j=-1
 if(view){j=blocks.find(b=>x>=b.a&&x<b.a+b.dx&&y>=b.b&&y<b.b+b.dy)?.i??-1}
 else{let min=24;drawnEdges.forEach((d,i)=>{const q=Math.min(Math.hypot(d.x-x,d.y-y),Math.hypot(d.u-x,d.z-y));if(q<min){min=q;j=i}})}
 hold();chosen=chosen===j?-1:j;showMap()
}

}

 const memLabels=fly?['香蕉偏好','莓果偏好','蓝环联想','金环联想','触碰适应']:['青环联想','金环联想','触碰适应','泉区 1 记忆','泉区 2 记忆']
 function stats(id,items){
  const box=$(id)
  if(box.children.length!==items.length)box.replaceChildren(...items.map(()=>{const x=make('div');x.append(make('span'),make('b'),make('em'));return x}))
  items.forEach(([name,value,change],j)=>{
   const el=box.children[j].children,delta=typeof change==='number'
   el[0].textContent=name;el[1].textContent=value
   el[2].textContent=delta?(Math.abs(change)<.0005?'—':sig(change,3)):(change||'')
   el[2].className=delta&&Math.abs(change)>=.0005?(change>0?'ns-up':'ns-down'):''
  })
 }
 function memory(f,base,id='memory'){
  stats(id,memLabels.map((n,i)=>[n,sig(f.mem[i],3),base?f.mem[i]-base.mem[i]:'']))
 }
 function compute(f){
  const m=f.networks[net],calc=x=>{
   const h=m.mat.map(row=>Math.tanh(total(x.map((v,k)=>v*row[k]))))
   const parts=h.map((v,i)=>v*m.out[i])
   return {model:m,h,parts,score:Math.tanh(total(parts)),x,inames:net?valName:names}
  }
  const actual=f.seen?.channel??-1,probe=ident===-1?(actual>=0?actual:0):ident
  const d=calc(net?(f.rays?.[ray]||[0,0,0,0,0]):probe===0?[1,0]:[0,1])
  d.actual=actual;d.probe=probe
  d.r={scores:net&&f.rays?f.rays.map(x=>calc(x).score):[]}
  return d
 }
 function cellState(f,d){
  const valid=net?!!f.rays:d.actual===d.probe&&f.enabled&&f.alive
  const cue=names[d.probe]
  const signal=d.actual>=0?'感知'+names[d.actual]:f.initial?'存档读数':'未感知光环'
  const vote=({seek:'靠近光环',escape:'远离光环',predict:'试探觅食'})[f.seen?.vote]
  set('netShape',net?'方向预测　5 → 8 → 1':'光环联想　2 → 6 → 1')
  set('netCaption',net?(valid?'感知方向 '+ray*30+'°':'本步没有有效输入'):(valid?signal:'查看'+cue+'权重 · 未参与本步'))
  neurons(d);showUnit(d)
  const score=sig(d.score,3)
  set('activity',net?'方向收益预测':cue+'联想')
  set('context',net?'更新 '+fmt(f.samples)+' 次':'更新 '+f.learned+' 次')
  const prompt=f.alive?(f.enabled?(f.seen?vote||'未给建议':f.initial?'无历史记录':'没有有效采样'):'已暂停学习'):'已解体'
  stats('input',net?[
   [ray*30+'° 评分',valid?score:'—'],['方向建议',prompt],['感知步',f.signalAt!==null?'#'+f.signalAt:'—']
  ]:[
   ['实际感知',signal],[valid?'本步评分':'试读评分',score],['方向建议',prompt],['触碰强度',f.pressure.toFixed(2)]
  ])
  $('cTrack').hidden=!(net&&valid)
  if(net&&valid)compassPlot(d)
  const noSignal=net?'当前没有方向样本，图中只显示权重。':'试读使用保存的权重，未向个体发出光环。'
  set('explain',!valid?noSignal:net?'正前方为 0°。绿线为正，橙线为负。最终方向综合全部 12 个评分。':f.seen.dir<=.04?'光环没有清晰的方向，无法引导转向。':Math.abs(d.score)<.32?'联想强度还没有达到 0.32。':vote&&f.mode!==({seek:'循信号靠近',escape:'循信号回避',predict:'试探觅食'})[f.seen.vote]?'本步有其他行为规则优先执行。':'当前感受到的光环触发了方向建议。')
  const a=f.last
  set('learning',a?'最近联想更新　#'+a.at+' '+names[a.id]+' '+sig(a.prior,3)+' → '+sig(a.now,3):'还没有光环配对记录。')
 }
 function flyState(f){
   showMap()
   set('activity','感觉输入与读出')
   set('context','每步 0.1 模拟秒')
   const inp=i=>f.input?f.input[i].toFixed(2):'—'
   stats('input',[
    ['触觉 / 风力',inp(0)+' / '+inp(2)],['食物气味 / 危险',inp(1)+' / '+inp(4)],['果香 / 进食读出',f.act[1].toFixed(2)+' / '+f.act[3].toFixed(2)],
    ['警报 / 运动读出',f.act[2].toFixed(2)+' / '+f.act[0].toFixed(2)]
   ])
   const action=f.mode
   set('explain',f.initial?'从存档恢复。这一帧没有保存感觉输入。':['起飞','避让'].includes(action)?'刺激可触发避让规则。警报读出影响速度和持续时间。':action==='进食'?'接触食物、饥饿和应激共同决定进食，进食读出调节摄入量。':action==='追踪果香'?'双侧气味梯度决定转向，果香读出调节吸引力。':'网络读出和环境规则共同影响动作。')
   set('learning','空间记忆累计引导 '+fmt(f.rec)+' 步。动作读出与联想可随经验改变。')
 }
  // Replay always uses the selected frame. Larger archival data comes only
 // from the matching live world, never from the current state during replay.
 const driveNames=fly?['饥饿','口渴','疲劳','应激']:['缺能','水质负荷','膜缺损','应激']
 const sensors=fly?['果香','危险','水汽','运动读出','嗅觉读出','警报读出','蓝环','金环']:['营养梯度','压力','水流 X','水流 Y','方向强度','方向差值','青环','金环']
 const features=['偏置',...driveNames,...sensors,...Array.from({length:8},(_,i)=>'组合 '+(i+1))]
 const namesOf=id=>fly?({walk:'探索',signal:'光环反应',seek:'追踪果香'})[id]||Mind.labels[id]:Mind.labels[id]
 const build=(tag,t,cls)=>{const a=make(tag);a.textContent=t;if(cls)a.className=cls;return a}
 const per=x=>Math.round(100*x)+'%'
 function meters(id,arr,labels){
   $(id).replaceChildren(...arr.map((v,i)=>{
     const a=build('div','', 'md-track')
     const rail=make('span'),fill=make('i')
     fill.style.width=per(v);rail.append(fill);a.append(build('b',labels[i]),rail,build('span',per(v)))
     return a
   }))
 }
 let selectedRow='',stamp=''
 function archive(){
   if(!active||pair||!follow||clip||!world?.mind||world.lab.slot!==slot()||!$('mdArchive').open)return
   const data=world.mind
   const hash=info?.epoch+':'+world.t+':'+selectedRow+':'+slot()+':'+data.hold
   if(hash===stamp)return
   stamp=hash
   const daily=$('mdPeriod').value==='day'
   const file=(daily?data.days:data.marks)||[],traits=data.traits
   meters('mdProfile',traits,['探索','谨慎','坚持'])
   set('mdSpan','从 #'+fmt(data.from)+' 开始记录 · 累计自主选择 '+fmt(data.choices)+' 次 · 规则与反射 '+fmt(data.forced)+' 次 · 最近 '+file.length+(daily?' 个模拟日记录':' 个模拟分钟记录'))
   const chart=$('mdTimeline')
   chart.replaceChildren()
   if(file.length){
     const node=(type,attrs)=>{
       const e=document.createElementNS('http://www.w3.org/2000/svg',type)
       for(const k in attrs)e.setAttribute(k,attrs[k]);return e
     }
     const svg=node('svg',{viewBox:'0 0 600 62',preserveAspectRatio:'none',width:'100%',height:66})
     const points=file.slice().reverse().map(n=>n.slice(3,6)).concat([traits])
     for(let j=0;j<3;j++){
       svg.append(node('polyline',{points:points.map((p,i)=>[i*598/(points.length-1)+1,59-p[j]*56].join(',')).join(' '),
         fill:'none',stroke:[green,gold,P[4]][j],'stroke-width':2,'vector-effect':'non-scaling-stroke'}))
     }
     chart.append(svg)
   }else chart.append(build('small',daily?'每经过一个模拟日记录一次，保留最近 30 个模拟日。':'每个模拟分钟记录一次行为倾向，最多保留 24 个时间点。'))
   const items=data.events.map(e=>build('div','#'+e[0]+'　'+e[1]))
   $('mdLog').replaceChildren(...(items.length?items:[build('small','正在收集有明显反馈的经历')]))
   const weights=data.weights||[]
   const detail=k=>{const row=weights.find(x=>x[0]===k)
     if(!row)return set('mdInfo','做出选择后会逐步积累动作权重。')
     const sorted=row[2].map((v,i)=>[i,v]).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))
     set('mdInfo',namesOf(k)+' · 完整动作样本 '+row[1]+' 次。绝对值最大的三项为 '+sorted.slice(0,3).map(([i,v])=>features[i]+' '+sig(v,4)).join('、')+'。')
   }
   if(!weights.some(x=>x[0]===selectedRow))selectedRow=weights[0]?.[0]||''
   const buttons=weights.map(([k,n,row])=>{
     const button=make('button');button.type='button';button.setAttribute('aria-pressed',String(selectedRow===k))
     button.append(build('span',namesOf(k)))
     for(let j=0;j<row.length;j++){
       const v=row[j],tile=make('i')
       tile.style.backgroundColor=v<0?red:green;tile.style.opacity=String(.08+.92*Math.min(1,Math.abs(v)*8))
       tile.title=features[j]+' '+sig(v,4);button.append(tile)
     }
     button.onclick=()=>{selectedRow=k;detail(k);for(const b of buttons)b.setAttribute('aria-pressed',String(b===button))}
     return button
   })
   $('mdNet').replaceChildren(...buttons);detail(selectedRow)
 }
 $('mdPeriod').onchange=()=>{stamp='';archive()}
 $('mdArchive').ontoggle=()=>{stamp='';archive()}
 function showMind(f){
   const m=f.mind,d=m?.decision,u=m?.feedback
   $('mind').hidden=pair
   $('mdArchive').hidden=!follow||!!clip||!m
   set('mdStatus',!m?'旧版记录':m.off?'反射模式':m.hold?'冻结学习':'在线学习')
   set('mdPick',d?(d.selected?'选择　':'规则　')+d.mode:!m?'这一帧没有记录决策':m.off?'按基础规则行动':'等待下一次选择')
   const rows0=d?.options||[],items=[]
   if(rows0.length){
     const head=build('div','', 'md-rank md-key')
     for(const x of ['候选动作','经验值','两步预测','总分'])head.append(build('span',x))
     items.push(head)
     for(const [id,score,q,forecast,base,label] of rows0){
       const row=build('div','', 'md-rank'+(id===d.selected?' md-win':''))
       row.append(build('span',(id===d.selected?'✓ ':'')+label),build('span',sig(q)),build('span',sig(forecast)),build('b',sig(score)))
       items.push(row)
     }
   }
   $('mdList').replaceChildren(...items)
   set('mdNext',!d?'':d.blocked?'原建议为'+namesOf(d.blocked)+'，由保护反应接管。':!d.selected?'这一刻由生理、接触或保护规则控制。':
     d.follow?'预计'+(fly?'果香':'营养梯度')+' '+per(d.pred[0])+'，局部风险 '+per(d.pred[1])+'。下一步倾向'+namesOf(d.follow)+'。':'在收集完整的动作样本，预测从零开始。')
   set('mdTick',u?'#'+u.start+' → #'+u.at:'')
   set('mdReward',u?u.mode+'　'+sig(u.reward,3):m?.hold?'沿用已有经验':m?.off?'已停止学习':'暂无反馈')
   $('mdReward').dataset.sign=u?.reward<0?'neg':'pos'
   const change=u?.change
   set('mdChange',change?'更新 '+namesOf(change[0])+' · '+features[change[1]]+'　'+sig(change[2],4)+' → '+sig(change[3],4):
      u?'本轮未改动动作价值权重。':'身体状态改善时获得正反馈。')
   if(d)meters('mdDrives',d.d,driveNames)
   else $('mdDrives').replaceChildren()
   set('mdLearn',m?'自主选择 '+fmt(m.choices)+' 次 · 动作价值更新 '+fmt(m.updates)+' 次':'')
   archive()
 }

 function showPair(){
  const frames=sides.map(s=>s.rows.at(-1))
  for(let j=0;j<2;j++){
    const f=frames[j],id=j?'B':'A'
    dest='view'+id;focus=f
    const d=fly?null:compute(f)
    try{
     $(dest).classList.toggle('ns-tall',!fly)
     if(fly&&view&&f.initial){const ctx=surface(dest);if(ctx)label(ctx.g,ctx.w/2,ctx.h/2,'存档没有这一帧的传递数据',13,gray)}else if(fly)showMap();else neurons(d)
    }finally{dest=null;focus=null}
    set('name'+id,id+' · '+f.mode)
    set('at'+id,'#'+f.t+(sides[j].run?' 运行中':' 已停'))
    const label=fly?(view&&f.initial?'该存档没有保留当步传递':fmt(f.all)+' 个放电 · 警报 '+f.act[2].toFixed(2)):(net?(f.rays?ray*30+'° 评分 '+sig(d.score,3):'无有效输入'):names[d.probe]+(d.actual===d.probe?'评分 ':'试读 ')+sig(d.score,3))
    set('desc'+id,label+'　'+f.why+(f.mind?' · '+(f.mind.hold?'冻结':f.mind.off?'反射':'学习')+' · 动作价值更新 '+fmt(f.mind.updates)+' 次':''))
    memory(f,null,'mem'+id)
  }
  set('alignment',(frames[0].t===frames[1].t?'同一步的两份记录。':'两个世界的时钟不同，分别显示最新记录。')+' 对照查看不会启动副本或改变实验。')
 }
 const plots=memLabels.map((label,i)=>[label,x=>x.mem[i],true])
 if(fly)plots.unshift(...['运动读出','果香读出','警报读出','进食读出'].map((label,i)=>[label,x=>x.act[i],false]))
 plots.push(['动作反馈',f=>f.mind?.feedback?.reward??null,true],...['探索倾向','谨慎倾向','坚持倾向'].map((n,i)=>[n,f=>f.mind?.traits[i]??null,false]))
 for(const [j,row] of plots.entries()){const o=make('option');o.value=String(j);o.textContent=row[0];$('plot').append(o)}
 let plot=-1
 $('plot').onchange=()=>{plot=$('plot').value==='current'?-1:Number($('plot').value);graph()}
 function difference(f,base){
  const b=base.networks[net],a=f.networks[net]
  let max=-1,message=''
  const compare=(left,right,label)=>{
    if(Math.abs(right-left)>max){
     max=Math.abs(right-left);message=label+'　'+sig(left,4)+' → '+sig(right,4)
    }
  }
  for(let j=0;j<a.mat.length;j++){
    if(unit>=0&&unit!==j)continue
    const label='H'+(j+1)
    compare(b.out[j],a.out[j],label+' → 输出')
    for(let i=0;i<a.mat[j].length;i++)compare(b.mat[j][i],a.mat[j][i],(net?valName:names)[i]+' → '+label)
  }
  set('diff','相对 #'+base.t+' · '+(max>.00005?'权重变化最大　'+message:'所选连接未见明显权重变化'))
 }
 function graph(){
  const c=surface('chart');if(!c)return
  const {w,h,g}=c
  const f=frame(),a=rows[0].t,b=rows.at(-1).t,n=Math.max(1,b-a)
  const k=fly?0:net?null:ident===-1?(f.seen?.channel>=0?f.seen.channel:0):ident
  const y=plot>=0?plots[plot][1]:fly?x=>nsp(x):net?x=>x.rays?compute(x).score:null:x=>x.mem[k]
  const counts=fly&&plot<0,values=rows.map(y),hi=counts?Math.max(...values,1):Math.max(1,...values),lo=plot<0?(fly?0:-1):plots[plot][2]?Math.min(-1,...values):0
  const px=t=>9+(w-18)*(t-a)/n,py=v=>6+(h-29)*(1-(v-lo)/(hi-lo))
  for(let j=0;j<3;j++){const yy=6+(h-29)*j/2;seg(g,9,yy,w-9,yy,'#30494d',.7)}
  let started=false
  g.lineWidth=1.6;g.strokeStyle=green;g.beginPath()
  values.forEach((v,i)=>{
    if(v===null){started=false;return}
    g[started?'lineTo':'moveTo'](px(rows[i].t),py(v));started=true
  });g.stroke()
  for(const e of marks)if(e.t>=a&&e.t<=b)seg(g,px(e.t),3,px(e.t),h-20,gold,1.7,.85)
  seg(g,px(f.t),3,px(f.t),h-20,white,1.1)
  if(values[at]!==null)dot(g,px(f.t),py(values[at]),3.8,green)
  label(g,7,h-8,'#'+a,11,gray,'left',true)
  label(g,w-7,h-8,'#'+b,11,gray,'right',true)
  label(g,w/2,h-8,((b-a)/hz).toFixed(1)+' 模拟秒',11,gray)
  set('series',(plot>=0?plots[plot][0]:fly?fn[sys]+'放电':net?ray*30+'° 方向得分':names[k]+'联想')+'　'+(values[at]===null?'—':counts?fmt(values[at]):sig(values[at],3)))
  $('time').max=Math.max(1,rows.length-1);$('time').value=at
  $('time').setAttribute('aria-valuetext','第 '+f.t+' 步')
  $('time').disabled=rows.length<2
 }
 function controls(){
  const locked=disconnected||!world?.admin||!world.run||!fly&&!world.cell.alive||pair||!follow||slot()!==world.lab.slot
  $('quick').hidden=locked
  $('pair').disabled=!world?.lab.branches.B
  set('target','刺激'+stateName(slot()))
  if(locked)return
  const wait=fly?!!world.life.pulse:!!world.cue||!world.brain.enabled||world.brain.awaiting!==null||world.brain.readyAt>world.t
  $('freeze').disabled=!world.mind||world.mind.off
  set('freeze',world.mind?.hold?'继续学习':'冻结学习')
  if(fly)$('zone').disabled=wait
  for(const id of ['train','bad','only'])$(id).disabled=wait
  $('stop').disabled=!world.hand.storms.length
  $('take').disabled=fly&&!world.items.some(x=>x.kind<2)
 }
 function status(){
   press('pair',pair);press('live',!pair&&follow);controls();tag()
   $('status').dataset.state=pair||follow?'live':'review'
   if(pair){set('status','A / B · 只读');return}
   const current=info?.run
   const name=stateName(slot())
   set('status',name+' · '+(follow?(current?'实时':'模拟已停'):clip?(runTimer?'片段回放':'片段定格'):(runTimer?'网络慢放':'网络定格')))
   set('play',follow?'定格网络':runTimer?'暂停回放':at===rows.length-1?'从头播放':'播放')
   $('prev').disabled=at<=0;$('next').disabled=at>=rows.length-1;$('play').disabled=rows.length<2
   $('jump').disabled=!marks.length
   set('record',follow?(info?.recording?'正在记录刺激片段':'自动记录刺激前后变化'):'只回放神经活动，生态画面仍显示当前世界')
 }
 function render(){
  if(!active||(!pair&&!rows.length)||(pair&&!sides)||(fly&&(!xyz||!F)))return
  $('content').hidden=false;$('both').hidden=!pair;$('solo').hidden=$('playback').hidden=pair
  status()
  const nick=fly?'果蝇':'纤游'
  if(pair){$('mind').hidden=true;set('caption',nick+' · 副本 A 与副本 B');showPair();return}
  const f=frame()
  const recent=marks.filter(m=>m.t<=f.t).at(-1)
  const event=recent||marks.find(m=>m.t>f.t)
  const before=event&&rows.filter(x=>x.t<=event.t).at(-1)
  const base=before||rows[0]
  set('caption',unitName(info.serial)+'　'+f.mode+'　#'+f.t+(clip?'　历史片段':''))
  set('action',f.mode);set('tick','#'+fmt(f.t))
  set('reason',f.why);showMind(f)
  set('ref','相对'+(before?'刺激前':'可见首帧')+' #'+base.t)
  set('event',event?(event.auto?'实验 · ':'')+event.label+'　'+sig((f.t-event.t)/hz,fly?1:2)+' 秒':'窗口内暂无刺激')
  memory(f,base)
  if(fly)flyState(f);else {cellState(f,compute(f));difference(f,base)}
  graph()
 }
 function hold(){
   clearTimeout(runTimer);runTimer=0;follow=false
   if(!pair&&info){status();$('mdArchive').hidden=true}
 }
 function seek(i){
   hold();chosen=-1
   at=clamp(i,0,rows.length-1);render()
 }
 function resume(){
   if(at>=rows.length-1)at=0
   const step=()=>{
     if(at>=rows.length-1){hold();render();return}
     runTimer=setTimeout(()=>{at++;chosen=-1;step()},Math.max(20,(rows[at+1].t-rows[at].t)*1000/hz/(+$('speed').value||.5)))
     render()
   }
   step()
 }
 $('play').onclick=()=>{if(follow||runTimer)hold();else resume()}
 $('prev').onclick=()=>seek(at-1);$('next').onclick=()=>seek(at+1)
 $('time').oninput=e=>seek(+e.target.value)
 $('jump').onclick=()=>{
   const t=marks.at(-1)?.t;if(!Number.isFinite(t))return
   const i=rows.findIndex(f=>f.t>=t-3*hz)
   seek(i===-1?0:i);if(at<rows.length-1)resume()
 }
 function setView(v){
    view=v;chosen=-1;options('mapViews',v)
    $('atlas').classList.toggle('matrix',!!view);$('rotTools').hidden=!!v
    $('fLegend').innerHTML=(v?'':'<span class="ns-fire">本步放电</span>')+'<span class="ns-pos">正权重</span><span class="ns-neg">负权重</span>'+(v?'<span>行发出 · 列接收 · 对数色深</span>':'')
    render()
 }
 if(fly){
   bind('systems',i=>{sys=i?i-1:5;options('systems',i);chosen=-1;render()})
   bind('mapViews',setView);options('systems',0);setView(0)
   $('home').onclick=()=>{yaw=tilt=0;chosen=-1;render()}
 }else{
   for(let i=0;i<12;i++){
    const o=make('option');o.value=String(i);o.textContent=i*30+'°'+(i?'':' · 正前方');$('ray').append(o)
   }
   bind('netTabs',i=>{net=i;unit=-1;options('netTabs',net);$('cue').hidden=!!net;$('ray').hidden=!net;render()})
   $('cue').onchange=()=>{ident=+$('cue').value;render()}
   $('ray').onchange=()=>{ray=+$('ray').value;render()}
   $('showall').onclick=()=>{unit=-1;render()}
   $('network').onclick=e=>{const [x,y]=position(e),b=spots.filter(s=>Math.hypot(x-s.x,y-s.y)<22).sort((a,b)=>Math.abs(y-a.y)-Math.abs(y-b.y))[0];unit=b&&unit!==b.j?b.j:-1;render()}
   $('cTrack').onclick=e=>{const [x,y]=position(e),b=compass.find(s=>Math.hypot(x-s.x,y-s.y)<19);if(b){ray=b.j;$('ray').value=String(ray);render()}}
 }

 const msg=t=>{clearTimeout(message);set('msg',t);message=setTimeout(()=>set('msg',''),3500)}
 function op(cmd){
   if(disconnected||!world||!active||!world.admin||world.lab.slot!==slot()||!follow||pair||!world.run)return
   send(cmd)
 }
 $('take').onclick=()=>{
   const c=fly?world.f:world.cell
   const dist=a=>Math.hypot(a.x-c.x,a.y-c.y)
   const item=fly?world.items.filter(o=>o.kind<2).sort((a,b)=>dist(a)-dist(b))[0]:c
   if(!item)return msg('附近暂无食物')
   op({type:'hand',action:'take',level:1,target:fly?item.id:undefined,x:item.x,y:item.y})
 }
 set('take',fly?'拿走最近水果':'拿走附近食物')
 set('storm',fly?'龙卷风 · 8 秒':'漩涡 · 8 秒')
 $('storm').onclick=()=>{const c=fly?world.f:world.cell;op({type:'hand',action:'vortex',x:c.x,y:c.y,seconds:8,level:1})}
 $('stop').onclick=()=>op({type:'hand',action:'stop'})
 function sendCue(after){
   const id=fly?0:Math.max(ident,0)
   op(fly?{type:'life',key:'cue',value:id,after}:{type:'cue',id,after,relative:true})
 }
 if(fly)$('zone').onclick=()=>sendCue('zone')
 $('freeze').onclick=()=>op({type:'learning',hold:!world.mind.hold})
 $('train').onclick=()=>sendCue('food')
 $('bad').onclick=()=>sendCue(fly?'alarm':'repel')
 $('only').onclick=()=>sendCue(fly?'alone':'none')
 function cueLabels(){
   const tag=fly?'蓝环':ident===1?'金环':'青环'
   set('train',tag+'后投食');set('bad',tag+(fly?'后惊吓':'后排斥'));set('only','只发'+tag)
 }
 cueLabels()
 if(!fly)$('cue').onchange=()=>{ident=+$('cue').value;cueLabels();render()}
 function alert(t){$('alert').hidden=!t;set('alert',t||'')}
 function clips(data){
   const key=data.map(o=>o.uid).join(',')
   if(key!==seenClips){
    seenClips=key
    const head=make('option');head.value='';head.textContent='刺激回放 · '+data.length
    const items=data.map(c=>{const o=make('option');o.value=c.uid;o.textContent=new Date(c.date).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})+' '+c.label+' #'+c.start;return o})
    $('clips').replaceChildren(head,...items)
   }
   $('clips').disabled=pair||!data.length;$('clips').value=clip
 }
 async function load(id,query,signal){
   const r=await fetch('api/neuro?world='+id+query,{cache:'no-store',credentials:'same-origin',signal})
   if(!r.ok)throw Error(r.status===404?'这个世界或片段已不可用，请点「实时」刷新。':'无法读取神经活动，请检查栖岛登录状态。')
   const j=await r.json()
   if(j.slot!==id||j.v!=='3.1')throw Error('正在等待神经活动数据')
   return j
 }
 async function poll(){
   clearTimeout(job)
   if(!active||document.hidden||requesting||!pair&&!follow&&!clip||clip&&info)return
   const ver=version,id=slot(),ac=new AbortController()
   ctrl=ac;requesting=true
   timeoutId=setTimeout(()=>ac.abort(),8500)
   try{
    const refs=fly&&!xyz?fetch('atlas.bin',{cache:'no-store',signal:ac.signal}).then(async r=>{
     if(!r.ok)throw Error('位置图暂时不可用')
     const a=new Uint8Array(await r.arrayBuffer());if(a.length!==139255*4)throw Error('位置图长度错误');return a
    }):null
    const query=clip?'&clip='+encodeURIComponent(clip):epoch&&rows.length?'&epoch='+encodeURIComponent(epoch)+'&since='+rows.at(-1).t:$('scope').dataset.page==='3'?'':'&last=1'
    const [ref,data]=await Promise.all([refs,pair?Promise.all(['A','B'].map(k=>load(k,'&last=1',ac.signal))):load(id,query,ac.signal)])
    if(ver!==version||slot()!==id||!active||!follow&&!pair&&!clip)return
    if(ref)xyz=ref
    const wasOffline=disconnected;disconnected=false
    if(pair){
     F=data[0].meta||F
     const diff=wasOffline||!sides||sides.some((s,i)=>s.epoch!==data[i].epoch||s.rows.at(-1).t!==data[i].rows.at(-1).t||s.run!==data[i].run)
     sides=data
     if(diff)render()
     alert(data[0].error||data[1].error)
    }else{
     const refresh=wasOffline||data.reset||data.rows.length>0||data.run!==info?.run||data.marks.length!==marks.length||data.recording!==info?.recording
     info=data;epoch=data.epoch;F=data.meta||F
     rows=data.reset?data.rows:rows.concat(data.rows).filter(f=>f.t>=data.start)
     marks=data.marks;clips(data.clips)
     alert(data.error)
     if(refresh){
       chosen=-1;at=clip?0:rows.length-1
       render()
       if(clip&&rows.length>1)resume()
     }
    }
   }catch(e){
    if(version===ver&&active){disconnected=true;alert(e.name==='AbortError'?'连接超时，正在重连':e.message);set('status','连接中断');$('quick').hidden=true;tag()}
   }finally{
    clearTimeout(timeoutId);requesting=false;ctrl=null
    if(active&&!document.hidden&&(follow||pair||clip&&!info))job=setTimeout(poll,version!==ver?0:!info&&!sides?1100:pair?390:fly?(info?.run?210:750):360)
   }
 }
 function reset(){
   ++version;clearTimeout(job);clearTimeout(runTimer);runTimer=0;ctrl?.abort()
   rows=[];marks=[];info=sides=null;seenClips=null;epoch='';at=0;chosen=-1;unit=-1;drag=null;sys=5
   if(fly)options('systems',0)
   $('content').hidden=true;$('quick').hidden=true;set('msg','');alert('')
 }
 function select(mode='',key=''){
   reset();clip=key;pair=mode==='pair';follow=!key&&!pair
   $('clips').disabled=pair||!key;$('clips').value=key
   press('pair',pair);press('live',follow)
   set('status','读取中…');set('caption','');tag()
   if(active)poll()
 }
 function close(){
   if(!active)return
   active=false;reset();$('open').setAttribute('aria-expanded','false');$('scope').hidden=true;tag();closed()
 }
 function open(){
   collapse();$('scope').dataset.page='0';active=true;$('open').setAttribute('aria-expanded','true');$('scope').hidden=false;select();page(0)
 }
 $('open').onclick=()=>active?close():open()
 $('close').onclick=close
 $('live').onclick=()=>{select();deck('panels').scrollTop=0}
 $('pair').onclick=()=>{select(pair?'':'pair');page(0)}
 $('clips').onchange=e=>select('',e.target.value)
 document.addEventListener('visibilitychange',()=>{if(!active)return;if(document.hidden){if(runTimer)hold()}else if(pair||follow||clip&&!info)poll()})
 let raf=0
 const resize=()=>{if(active&&!raf)raf=requestAnimationFrame(()=>{raf=0;render()})}
 addEventListener('resize',resize)
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(deck('panels'))
 function sync(w){
  world=w
  if(autostart){autostart=false;open()}
  if(active){controls();tag()}
 }
 function changed(o){
  if(!active)return
  if(o.type==='timeline'&&['restore','fork','trial','learn','reverse'].includes(o.action)||o.type==='new'){select();return}
  if(o.type!=='timeline'&&follow){
   if(!['run','speed'].includes(o.type))msg('已收到操作，刺激将标在时间轴上。')
   clearTimeout(job);job=setTimeout(poll,70)
  }
 }
 return {close,sync,changed,switchWorld(){world=null;if(active)select()}}
}
return {attach}
})()

