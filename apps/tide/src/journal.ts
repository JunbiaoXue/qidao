import {describeGenes,geneHighlights} from './traits.ts'
import {families,filmOf} from './story.ts'
import {species} from './fish.ts'
import {earlyCaption,larvalAge} from './fry.ts'
import {growth,stageOf} from './nursery.ts'
import {clockCN} from './sky.ts'
const $=(id:string)=>document.getElementById(id)!
const num=id=>id<0?'外礁 '+(-id):'#'+String(id).padStart(3,'0')
const day=86400
const age=(p,t)=>t-p.born<day?Math.floor((t-p.born)/3600)+' 小时':Math.floor((t-p.born)/day)+' 天'
function stamp(t,full=false){
 const s=new Date((t+28800)*1000).toISOString()
 return full?s.slice(0,10):s.slice(5,10).replace('-','/')+' '+clockCN(t)
}
const progress=(start,end,t)=>Math.max(0,Math.min(100,Math.floor((t-start)*100/(end-start))))
const stageName=k=>k===2?'小丑鱼':species[k][0]
function set(id,v){
 const el=$(id)
 if(el.textContent!==v)el.textContent=v
}
function node(tag,text='',cls=''){
 const el=document.createElement(tag)
 if(cls)el.className=cls
 el.textContent=text
 return el
}
function lines(id,text){
 $(id).hidden=!text
 set(id,text)
}
function bar(percent){
 const track=node('div','','incubation'),fill=node('i')
 fill.style.width=percent+'%';track.append(fill)
 return track
}
function nestInfo(h,t){
 const laid=t>=h.laid
 const percent=laid?progress(h.laid,h.hatch,t):progress(h.paired,h.laid,t)
 const when=laid?h.hatch:h.laid
 const event=laid?'孵化':'产卵'
 const remaining=when-t
 const eta=remaining<3600?'约 '+Math.max(1,Math.ceil(remaining/60))+' 分钟后'+event:'预计 '+stamp(when)+' '+event
 return {laid,percent,eta,status:laid?'孵化中':'结伴求偶'}
}
export function journal(zoom,notify,film,portrait,followParent){
 let info,focus,activeID=0,admin=false,family=0,revision='',lastPage='water'
 let seen=''
 try{seen=localStorage.getItem('tide-last-family-event')||''}catch{}
 const nick=$('nick') as HTMLInputElement
 const form=$('renameForm'),save=$('submitName') as HTMLButtonElement
 const namedUid=(id,name)=>(name?name+' ':'')+num(id)
 const full=id=>namedUid(info.life.fish[id]?.uid??id,info.names[id])
 const kinTitle=(h,role)=>{
  const snap=h.kin?.[role],slot=h[role]
  if(!snap||info.life.fish[slot]?.uid===snap.uid)return full(slot)
  return namedUid(snap.uid,info.life.succession.log.find(e=>e.uid===snap.uid)?.name||snap.name)
 }
 const parents=h=>'母 '+kinTitle(h,'mother')+'  ·  父 '+kinTitle(h,'father')
 function tab(page:boolean|string){
  const id=typeof page==='boolean'?(page?'life':'water'):page
  lastPage=id
  for(const key of ['water','garden','life','family']){
   $(key+'Body').hidden=key!==id
   $(key+'Tab').setAttribute('aria-pressed',String(key===id))
  }
  $('ecoBody').scrollTop=0
  paint()
 }
 $('waterTab').onclick=()=>tab(false)
 $('gardenTab').onclick=()=>tab('garden')
 $('lifeTab').onclick=()=>tab(true)
 $('familyTab').onclick=()=>tab('family')
 function openAlbum(id){
  family=id;tab('family')
 }
 function clipButton(id:number,preview:boolean){
  const b=node('button',preview?'孵化预演':'成长回看','filmBtn')
  b.onclick=()=>{
   const f=filmOf(info.life,id)
   if(f)film(f)
   else notify('这窝的记录已更新，请重新选择')
  }
  return b
 }
 function showAlbum(){
  const life=info.life,list=families(life),box=$('portrait'),rail=$('clutches')
  const item=list.find(h=>h.id===family)||list[0]
  family=item?.id||0
  const mark=JSON.stringify([family,Math.floor(life.now/3600),life.serial,life.hatched,life.departed,life.succession.deaths,life.events.at(-1),info.names])
  if(mark===revision)return
  revision=mark
  box.replaceChildren()
  rail.replaceChildren()
  set('albumCount',list.length+' 窝 · '+life.departed+' 尾迁出')
  if(!item){box.append(node('p','第一对亲鱼结伴后，这里会记下它们的故事。','empty'));return}
  if(list.length>1){
   const select=node('select') as HTMLSelectElement
   select.setAttribute('aria-label','选择家族')
   for(const f of list){
    const op=node('option','第 '+f.id+' 窝 · '+stageName(f.k)+'　'+(f.nest?nestInfo(f.nest,life.now).status:f.kids.some(y=>life.now<y.depart)?'在缸':'已迁出')) as HTMLOptionElement
    op.value=String(f.id);op.selected=f.id===family;select.add(op)
   }
   select.onchange=()=>openAlbum(+select.value)
   rail.append(select)
  }
  const {id,k,mother,father,kids,nest}=item
  const head=node('div','','albumHead')
  head.append(node('b',stageName(k)+' · 第 '+id+' 窝'),node('small',species[k][1]))
  box.append(head)
  function face(f,label,sub,go?,historic?){
   const b=node(go?'button':'div','','profile')
   const img=node('img') as HTMLImageElement
   img.alt='';img.src=portrait(f,historic?.marking??life.fish[f.id]?.marking??f.marking,!!f.born,historic?.genes??f.genes,life.now)
   b.append(img,node('strong',label),node('small',sub))
   if(go)b.onclick=go
   return b
  }
  const parentsRow=node('div','','relatives pair')
  for(const pid of [mother,father]){
   const role=pid===mother?'mother':'father',source=nest||kids[0]
   const p=source.kin?.[role]||life.fish[pid],here=life.fish[pid].uid===p.uid
   const title=(pid===mother?'母':'父')+' · 第 '+p.generation+' 代'
   parentsRow.append(face({k,id:p.uid},kinTitle(source,role),title+(here?' · 跟随 ›':' · 留影'),here?()=>followParent(pid):null,p))
  }
  const children=node('div','','relatives offspring')
  box.append(parentsRow,node('div','','branch'),children)
  if(nest){
   const laid=life.now>=nest.laid
   const b=node('button','','unborn')
   if(laid)for(let i=0;i<nest.count;i++)b.append(node('i'))
   b.append(node('span',laid?nest.count+' 枚卵 · 看巢位 ›':'结伴求偶 · 看巢位 ›'))
   b.onclick=()=>zoom({type:'nest',id})
   children.append(b)
  }else for(const f of kids){
   const away=life.now>=f.depart
   const slot=Object.keys(life.fish).find(slot=>life.fish[slot].uid===f.id)
   const state=slot?'已回游 · 跟随 ›':away?(f.returned?'回游留影':'已迁出'):stageOf(f,life.now)+' · 跟随 ›'
   const go=slot?()=>followParent(+slot):away?null:()=>zoom({type:'young',id:f.id})
   children.append(face(f,slot?full(+slot):away?namedUid(f.id,f.name):full(f.id),'第 '+f.generation+' 代 · '+state,go))
  }
  const d=nest||kids[0],hatch=nest?nest.hatch:kids[0].born
  const times=node('div','','milestones')
  const add=(label,time)=>{
   if(!time)return
   const row=node('div','','')
   row.append(node('small',label),node('time',(time>life.now?'预计 ':'')+stamp(time)))
   times.append(row)
  }
  add('结伴',d.paired);add('产卵',d.laid)
  if(!nest||life.now>=nest.laid)add('孵化',hatch)
  for(const f of kids){
   add(num(f.id)+' 成年',f.mature)
   add(num(f.id)+' 迁出',f.depart)
   add(num(f.id)+' 回游',f.returned)
  }
  box.append(times)
  const movie=filmOf(life,id)
  if(movie)box.append(clipButton(id,!!nest))
  const offspring=nest?movie?.young:kids
  if(offspring?.length&&d.kin){
   const tab=node('details','','inheritance')
   tab.append(node('summary',nest?'子代特征预览':'子代的遗传特征'))
   const {mother:m,father:f}=d.kin
   for(const y of offspring){
    const profile=node('div','','traitBio')
    const img=node('img') as HTMLImageElement
    img.alt='';img.src=portrait(y,y.marking,false,y.genes)
    const info=node('div')
    info.append(node('strong',num(y.id)+' · 第 '+y.generation+' 代 · 成年示意'),node('small',describeGenes(y.genes)))
    profile.append(img,info)
    tab.append(profile,node('p',geneHighlights(y.genes,m.genes,f.genes),'traitSummary'))
    const chart=node('div','','traitChart')
    const legend=node('div','','traitLegend')
    legend.append(node('span','母鱼'),node('span','父鱼'),node('span','子代'))
    tab.append(legend)
    for(const [field,label] of [['hue','冷暖'],['density','纹密'],['build','体宽'],['bold','胆量'],['curiosity','好奇'],['activity','活跃'],['aggression','领地性']]){
     const row=node('div')
     row.append(node('small',label))
     const bar=node('span')
     for(const [name,traits] of [['母鱼',m.genes],['父鱼',f.genes],['子代',y.genes]]){
      const dot=node('i'),val=Math.round(100*traits[field])
      dot.title=name+' '+val
      dot.style.left=val+'%'
      bar.append(dot)
     }
     row.append(bar,node('b',String(Math.round(y.genes[field]*100))))
     chart.append(row)
    }
    tab.append(chart)
   }
   tab.append(node('p','各项按 0 到 100 显示，越靠右色调越暖、花纹越密、体型越圆润或相应性格越明显。'+(nest?'预览使用这窝鱼的预定特征，不提前孵化。':''),'albumNote'))
   box.append(tab)
  }
  if(kids.length)box.append(node('p','子代画像随年龄变化。点开遗传特征，可看成年后的花纹示意，和双亲对照。','albumNote'))
 }
 function generations(){
  const {now:t,fish,succession:s}=info.life
  const current=Object.values(fish) as any[]
  const elders=current.filter(f=>f.elder<=t).length
  set('generation','第 '+Math.max(...current.map(f=>f.generation))+' 代')
  set('ageStats',current.length+' 尾常驻鱼 · '+elders+' 尾老年鱼')
  set('reefStats',s.outer.length+' 尾在外礁 · '+s.returns+' 尾回游 · '+s.immigrants+' 尾迁入')
  set('turnovers',s.deaths?'世代更替 · '+s.deaths+' 次':'回游与更替')
  const log=$('successionLog')
  log.replaceChildren()
  if(!s.log.length)log.append(node('p','常驻鱼自然终老后，浅湾会优先迎回同种的成年子代。护卵的亲鱼会等到这一窝孵化。','albumNote'))
  for(const e of [...s.log].reverse()){
   const row=node('div','','replacement')
   const then=namedUid(e.uid,e.name),next=namedUid(e.successor,e.successorName)
   row.append(node('small',stamp(e.at,true)+' · '+stageName(e.k)),node('span',then+' 自然终老，享年 '+Math.floor((e.at-e.born)/day)+' 天'))
   const here=fish[e.slot].uid===e.successor
   const child=node(here?'button':'span','第 '+e.nextGeneration+' 代 · '+next+' '+e.origin+(here?'　跟随 ›':''))
   if(here)child.onclick=()=>followParent(e.slot)
   row.append(child);log.append(row)
  }
 }
 function badge(){
  const e=info?.life?.events?.at(-1),b=$('lifeTab').querySelector('i')!
  const latest=info?.life?.succession?.log.at(-1)
  const key=latest&&(!e||latest.at>e.at)?'succession-'+latest.uid:e?[e.at,e.nest,e.type,e.child].join('-'):''
  if((lastPage==='life'||lastPage==='family')&&!$('ecoPanel').hidden&&key!==seen){
   seen=key
   try{localStorage.setItem('tide-last-family-event',key)}catch{}
  }
  b.hidden=!(key&&key!==seen)
  $('habitat').classList.toggle('news',!b.hidden)
 }
 function paint(){
  if(!info)return
  badge()
  if($('ecoPanel').hidden)return
  if(lastPage==='family'){generations();showAlbum();return}
  if($('lifeBody').hidden)return
  const {now:t,nests,young,events,hatched,departed}=info.life
  set('nurseryCount',nests.length+' 窝 · '+young.length+' 尾在缸')
  set('historyCount','累计孵化 '+hatched+' 尾 · 迁出 '+departed+' 尾')
  const stack=$('nests'),kids=$('children'),recent=$('lifeEvents')
  if(!nests.length)stack.replaceChildren(node('p','目前没有新窝。配对会在晨间和傍晚进行，良好的水质和充足的食物有利于繁育。','empty'))
  else stack.replaceChildren(...nests.map(h=>{
   const {laid,percent,eta,status}=nestInfo(h,t)
   const b=node('button','','nest')
   const title=node('div','','nestTitle'),tag=node('span',status)
   title.append(node('b',stageName(h.k)+' · 第 '+h.id+' 窝'),tag)
   const foot=node('div','','nestFoot')
   foot.append(node('small',eta),node('span','看巢位 ›'))
   b.append(title,node('small',parents(h)+(laid?'  ·  '+h.count+' 枚卵':'')),bar(percent),foot)
   b.onclick=()=>zoom({type:'nest',id:h.id})
   const wrap=node('section','','nestBlock'),actions=node('div','','nestActions')
   const familyLink=node('button','查看家谱')
   familyLink.onclick=()=>openAlbum(h.id)
   actions.append(familyLink)
   if(laid)actions.append(clipButton(h.id,true))
   wrap.append(b,actions)
   return wrap
  }))
  $('youngHead').hidden=!young.length
  kids.replaceChildren(...[...young].reverse().map(f=>{
   const b=node('button','','fry')
   b.append(node('span',info.names[f.id]||stageName(f.k)+' '+num(f.id)),node('small',stageOf(f,t)+' · '+age(f,t)+' ›'))
   b.onclick=()=>zoom({type:'young',id:f.id})
   const block=node('div','','kidRow'),link=node('button','家谱')
   link.onclick=()=>openAlbum(f.nest)
   block.append(b,link);return block
  }))
  recent.replaceChildren(...[...events].reverse().map(e=>{
   const item=node('li')
   const saved=e.child&&info.life.archive?.find(f=>f.id===e.child)?.name
   const label=e.child?(saved?saved+' '+num(e.child):full(e.child)):'第 '+e.nest+' 窝'
   const count=e.type==='孵化'?' '+e.count+' 尾':e.type==='产卵'?' '+e.count+' 枚':''
   item.append(node('time',stamp(e.at)),node('span',stageName(e.k)+' · '+label+' '+e.type+count))
   return item
  }))
 }
 function named(id){
  activeID=id
  $('rename').hidden=!admin||!id
  set('rename',info.names[id]?'改名':'取名')
 }
 function common(k,id){
  set('name',info.names[id]||species[k][0])
  set('latin',info.names[id]?species[k][0]:species[k][1])
  set('desc',species[k][2])
  named(id)
 }
 function adult(f,state){
  if(!info||!f)return
  const {now:t,fish,nests}=info.life,p=fish[f.id]
  common(f.k,f.id)
  $('vitals').hidden=false;$('familyBack').hidden=true
  const h=p&&nests.find(h=>h.mother===f.id||h.father===f.id)
  lines('lifeLine',p?p.sex+' · '+p.origin+' · '+stageOf(p,t)+' · 模拟年龄 '+age(p,t)+' · 生于 '+stamp(p.born,true)+(h?' · 第 '+h.id+' 窝'+(t<h.laid?'求偶中':'护卵中'):''):'')
  lines('traitsLine',describeGenes(p?.genes))
  const social=!!p&&Number.isFinite(state?.trust)
  $('socialBar').hidden=!social
  if(social){
   set('rapport','熟悉度 '+Math.round(state.trust*100)+'%'+(state.home?' · '+state.home:''))
   const button=$('bestFriend'),friend=state.friend
   button.hidden=!friend
   if(friend){
    set('bestFriend','同伴 '+full(friend)+' ›')
    button.onclick=()=>followParent(friend)
   }
   const msg=[friend?'与 '+full(friend)+' 的亲密度 '+Math.round(100*state.bond)+'%':'',state.rival?'最近与 '+full(state.rival)+' 争过领地':'']
   lines('socialLine',msg.filter(Boolean).join('。')||'吃下鱼食、回应招手后靠近，都能增加对投喂者的熟悉度。')
  }else lines('socialLine','')
  const messages=[]
  if(state?.foodMemory>.07){
   const x=state.foodX<565?'左侧':state.foodX>1035?'右侧':'中部'
   const y=state.foodY<290?'上层':state.foodY>590?'下层':'中层'
   messages.push('记得'+x+y+'的投喂点')
  }
  if(state?.fearMemory>.09)messages.push('仍在避开受惊区域')
  lines('memoryLine',messages.join('，'))
 }
 function special(){
  if(!focus||!info)return
  const {now:t,nests,young}=info.life
  const h=focus.type==='nest'?nests.find(h=>h.id===focus.id):null
  const f=focus.type==='young'?young.find(f=>f.id===focus.id):null
  if(!h&&!f)return
  $('socialBar').hidden=$('socialLine').hidden=true
  lines('traitsLine',f?.genes?describeGenes(f.genes)+'。'+geneHighlights(f.genes,f.kin?.mother?.genes,f.kin?.father?.genes):'')
  $('vitals').hidden=true;$('next').hidden=true;$('familyBack').hidden=false
  if(h){
   const {laid,status,percent,eta}=nestInfo(h,t)
   named(0)
   set('name',stageName(h.k));set('latin','第 '+h.id+' 窝')
   set('mood',status+' '+(percent||'不足 1')+'%')
   set('bioLine',eta);set('which','观察巢位')
   lines('lifeLine',parents(h))
   lines('memoryLine',laid?'已产 '+h.count+' 枚卵 · '+stamp(h.laid):'配对于 '+stamp(h.paired))
   set('desc',laid?'亲鱼会轮流靠近巢位，卵内的胚胎逐渐显形。':'留意亲鱼相向游动的弧线。保持水质稳定，等待它们产卵。')
   set('personality','');set('mealLog','')
  }else{
   common(f.k,f.id)
   set('mood',stageOf(f,t)+' · '+f.sex)
   set('bioLine','第 '+f.nest+' 窝 · 出生 '+age(f,t)+' · 体长 '+Math.round(100*growth(f,t))+'%')
   set('which',num(f.id))
   lines('lifeLine',parents(f))
   lines('memoryLine','孵化于 '+stamp(f.born,true)+' '+clockCN(f.born))
   set('desc',earlyCaption(larvalAge(f,t)))
   set('personality','体长以双亲平均体长为基准。')
   set('mealLog',t<f.mature?'预计 '+stamp(f.mature,true)+' 性成熟':'预计 '+stamp(f.depart,true)+' 迁往外礁')
  }
 }
 function end(){
  form.hidden=true;focus=null;activeID=0
  $('vitals').hidden=false;$('familyBack').hidden=true
 }
 let editUid=0
 $('rename').onclick=()=>{
  editUid=info.life.fish[activeID]?.uid??activeID
  form.hidden=false;nick.value=info.names[activeID]||'';nick.focus();nick.select()
 }
 $('cancelName').onclick=()=>{form.hidden=true}
 form.onsubmit=async e=>{
  e.preventDefault()
  const id=activeID,name=nick.value.trim()
  if(!admin||!id||save.disabled)return
  if(!/^[\p{L}\p{N}\p{M} ·_-]*$/u.test(name)||[...name].length>12){notify('名字限 12 个字，可用中英文、数字、空格和间隔号');return}
  save.disabled=true
  try{
   const r=await fetch('./interact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type:'name',id,name,uid:editUid})})
   if(!r.ok){notify(r.status===409?'这条鱼已离开，请重新选择':r.status===429?'操作太快，请稍等一下':'名字没有保存，请检查权限或名字');return}
   if(activeID===id)form.hidden=true
   notify(name?'已保存名字':'已恢复物种名')
  }catch{notify('连接中断，名字没有保存')}
  finally{save.disabled=false}
 }
 return {paint,tab,adult,end,openAlbum,
  update(data,allowed){
   if(!form.hidden&&editUid!==(data.life.fish[activeID]?.uid??activeID)){form.hidden=true;notify('这条鱼已离开，已取消改名')}
   info=data;admin=allowed;paint();special()
  },
  observe(target){end();focus=target;special();($('bioDetails') as HTMLDetailsElement).open=true}
 }
}
