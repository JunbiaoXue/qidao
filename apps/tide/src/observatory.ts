import {clockCN} from './sky.ts'
import {species} from './fish.ts'
const $=(id:string)=>document.getElementById(id)!
const pc=(x:number)=>Math.round(x*100)+'%'
const fixed=(v:number)=>Number(v.toFixed(1)).toLocaleString('zh-CN')
const statKeys=['','quality','oxygen','waste','algae']
const statNames=['','水质指数','溶氧指数','废物负荷','附着藻类']
const foodItems=[
 ['phyto','浮游植物','#75e1c6'],['zoo','浮游动物','#b7ddfc'],
 ['prey','小型猎物','#f7c68e'],['nutrients','营养盐','#afa7f8']
]
const vitalItems=[
 ['hunger','饱腹','#f4cf95'],['energy','体力','#77ddff'],['health','健康','#84eac8']
]
const lengthOfStay=(days:number)=>{
 const m=Math.floor(days*1440)
 if(m<60)return m+' 分钟'
 if(m<1440)return Math.floor(m/60)+' 小时 '+m%60+' 分钟'
 return Math.floor(m/1440)+' 天 '+Math.floor(m/60)%24+' 小时'
}
function meterGroup(parent:string,items:string[][]){
 const meters=items.map(([key,label,color])=>{
  const cell=document.createElement('div'),row=document.createElement('span')
  const value=document.createElement('b'),bar=document.createElement('i'),fill=document.createElement('u')
  cell.className='measure';cell.style.setProperty('--paint',color)
  row.append(document.createTextNode(label),value);bar.append(fill);cell.append(row,bar)
  $(parent).append(cell)
  return item=>{
   const n=key==='hunger'?1-item[key]:item[key]
   fill.style.width=value.textContent=pc(n)
  }
 })
 return item=>meters.forEach(fn=>fn(item))
}
function label(id,value){
 const el=$(id)
 if(el.textContent!==String(value))el.textContent=String(value)
}
function temperament(a){
 const traits=[[a.bold,'大胆','谨慎'],[a.curiosity,'好奇','安静'],[a.activity,'活泼','沉稳'],[a.aggression,'好斗','温和']]
 return traits.sort((a,b)=>Math.abs(b[0]-.5)-Math.abs(a[0]-.5)).slice(0,2).map(([v,hi,lo])=>v>.5?hi:lo).join('、')
}
export function observatory(onSelect,display,book){
 const flux=meterGroup('foodFlux',[
  ['forage','饵鱼群','#80f5ec'],['hunters','猎鱼群','#f8cb8c'],
  ['recyclers','分解者','#ace0b0'],['competition','竞争强度','#e5a1bc']
 ])
 const energy=meterGroup('energyFlux',[
  ['refuge','草礁庇护','#83e7d4'],['hunt','捕食强度','#facb8d'],
  ['production','光合强度','#c8ef9c'],['recycle','分解强度','#bad2eb']
 ])
 const gardenMeters=meterGroup('gardenMeters',[
  ['coral','珊瑚生长','#ffa59b'],['grass','海草丰度','#80eac3'],
  ['film','礁面藻膜','#d5e598'],['plankton','浮游生物','#8be2ff']
 ])
 const feedMeters=meterGroup('foodWeb',foodItems),vitals=meterGroup('vitals',vitalItems)
 let animals=[],states={},info,selected=-1,stat=1,lastHighlight=0
 const mode=id=>states[id]?.mode||'观察中'
 const buttons=Array.from({length:3},()=>{
  const b=document.createElement('button'),name=document.createElement('span'),tag=document.createElement('small'),arrow=document.createElement('i')
  arrow.textContent='›';b.append(name,tag,arrow)
  $('highlights').appendChild(b)
  b.onclick=()=>onSelect(Number(b.dataset.index))
  return {b,name,tag}
 })
 function list(force=false){
  if(!info||$('ecoPanel').hidden)return
  const now=performance.now()
  if(force||now-lastHighlight>7500){
   lastHighlight=now
   const unique=new Set()
   const pool=animals.map((f,i)=>{
    const m=mode(f.id)
    const priority=/喷墨|扬沙|更换贝壳|追食|啄食|回应招手|结伴并游|好奇靠近|巡守领地|追逐同伴|潜入沙地|拂沙起游|换壳|清洁|换气|追赶|驱赶|进食|潜沙|求偶|躲避|逃|抢食|争/.test(m)?4:/啃|采|埋|回巢|护|觅|共生|摆动|休息|捕|探索/.test(m)?2:0
    return {i,f,score:priority+Math.sin(f.id*4.941+Math.floor(now/7500))*.42}
   }).filter(({i})=>display(i)).sort((a,b)=>b.score-a.score)
   let slot=0
   for(const {i,f} of pool){
    if(unique.has(f.k))continue
    unique.add(f.k)
    const {name,b}=buttons[slot++]
    b.dataset.index=String(i);name.textContent=info.names?.[f.id]||species[f.k][0]
    if(slot===buttons.length)break
   }
  }
  for(const {b,tag} of buttons){
   const f=animals[Number(b.dataset.index)]
   b.hidden=!f
   if(f&&tag.textContent!==mode(f.id))tag.textContent=mode(f.id)
  }
 }
 function card(){
  const f=animals[selected],s=info?.fish[f?.id]
  if(!s||selected<0)return
  const target=animals.find((a,j)=>a.id===states[f.id]?.target&&display(j))
  book.adult(f,states[f.id]);label('mood',mode(f.id))
  vitals(s)
  const p=info.life.fish[f.id],uid=p?.uid??f.id
  const tag=uid<0?'外礁 '+(-uid):'个体 '+String(uid).padStart(3,'0')
  label('bioLine',tag+(p?' · 第 '+p.generation+' 代':'')+' · '+s.kind+' · '+temperament(s))
  label('personality','入缸约 '+lengthOfStay(s.ageDays)+'，主要食物为'+s.diet+'。'+(target?'正在与'+species[target.k][0]+'互动。':''))
  label('mealLog','人工饵料 '+(s.fed-(p?.fedBase||0))+' 粒 · 自然摄食约合 '+fixed(Math.max(0,s.natural-(p?.naturalBase||0)))+' 粒 · 体况 '+pc(s.mass))
 }
 function plot(){
  if(!info||$('ecoPanel').hidden)return
  const key=statKeys[stat],value=info[key]
  label('statName',statNames[stat]);label('statVal',pc(value))
  const text=[
   '',value>.77?'清澈':value>.55?'轻微浑浊':'减少投喂',
   value>.68?'氧气充足':value>.46?'溶氧一般':'溶氧偏低',
   value<.25?'负荷较低':value<.57?'分解中':'负荷偏高',
   value>.7?'生长旺盛':value>.24?'可供啃食':'藻量偏少'
  ]
  label('statText',text[stat])
  const rows=info.history?.filter(d=>d[0]>=info.lastUpdate-86400&&d[0]<info.lastUpdate)??[]
  const points=rows.map(row=>[row[0],row[stat]])
  points.push([info.lastUpdate,value])
  const duration=info.lastUpdate-points[0][0]
  const show=duration>=900
  $('noTrend').hidden=show
  label('timeStart',show?clockCN(points[0][0]):'开始记录')
  label('timeEnd',clockCN(info.lastUpdate))
  const y=(n:number)=>52-44*n
  $('latest').setAttribute('cx','296');$('latest').setAttribute('cy',String(y(value)))
  const path=show?points.map(([t,v],i)=>{
   const x=4+292*(t-points[0][0])/duration
   const move=!i||t-points[i-1][0]>1850
   return (move?'M':'L')+x.toFixed(1)+' '+y(v).toFixed(2)
  }).join(' '):''
  $('curve').setAttribute('d',path)
  $('area').setAttribute('d',show&&path.lastIndexOf('M')===0?path+' L296 58 L4 58 Z':'')
  document.querySelectorAll<HTMLButtonElement>('[data-stat]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.stat)===stat)))
 }
 function showReadings(){
  if(!info||$('ecoPanel').hidden)return
  label('ecoTime','浦东 · '+clockCN(info.lastUpdate)+' 更新')
  label('ecoDay','第 '+(Math.floor(info.day)+1)+' 天')
  const sys=info.system
  if(sys){
   const g=info.web
   const title=sys.regulation>.01?'换水增氧中':g.balance<.78?'逐步恢复':'水体稳定'
   label('equilibrium',pc(g.balance))
   label('healthTitle',title)
   label('serverPulse',sys.health==='error'?'主存档写入失败':sys.health==='archive'?'轮换备份未完成':(sys.recovered?'从备份恢复 · ':'')+clockCN(sys.lastSave/1000)+' 已保存')
   label('serverMeta','已运行 '+lengthOfStay(sys.age/86400)+' · 内存 '+sys.MB+' MB · '+sys.snapshots+' 份备份')
   label('reefStatus',sys.regulation>.01?'自动换水与增氧强度 '+pc(sys.regulation)+'。残饵减少、溶氧恢复后会逐渐减弱。':'海水自然交换。废物过多或缺氧时，浅湾会增加换水和增氧，必要时暂停投喂。')
  }
  const g=info.web
  if(g){
   flux(g);energy(g)
   label('balanceText','平衡指数 '+pc(g.balance))
   label('catchName','捕食 '+g.captures.toLocaleString('zh-CN')+' 尾'+(g.lastCatch?' · 最近 '+clockCN(g.lastCatch):''))
   label('webHint',g.competition>.38?'同一食物有多个取食者，每条鱼分到的食物会减少。':g.recycle>.57?'分解者正在消耗碎屑，释放营养盐。':info.light<.12?'天色渐暗，猎鱼不容易看清小鱼，捕食的机会也随之减少。':'光线越亮，猎鱼越容易发现小鱼。茂密的海草和珊瑚为小鱼提供掩护。')
  }
  const h=info.habitat
  if(h){
   gardenMeters(h)
   label('flowLabel',(h.flow<.35?'微流':h.flow<.61?'缓流':'涌流')+' · '+pc(h.flow))
   label('gardenClock',clockCN(info.lastUpdate)+' 更新')
   label('gardenText',(info.light>.21?'阳光透过水面，海草随水流摇摆。':'天色渐暗，留意水里一闪一闪的蓝色微光。')+'珊瑚和海草按真实时间缓慢生长。这里显示的是缸内模拟指数。')
  }
  feedMeters(info);plot()
  const fish=animals.filter((f,i)=>f.k<8&&display(i))
  const full=fish.filter(f=>info.fish[f.id].hunger<=.055).length
  label('fullFish',full+'/'+fish.length)
  label('totalEaten',info.consumed);label('totalWaste',info.uneaten)
  const message=info.waste>.42||info.quality<.63||info.oxygen<.52
   ?'建议先暂停投喂。残饵分解会消耗氧气，释放的养分可供藻类生长。'
   :fish.length&&full===fish.length?'当前画面里的鱼已吃饱。等它们再次觅食时再投喂吧。'
   :fish.length&&full>=fish.length*.6?'多数鱼已吃饱，可以先停一停。吃剩的饵粒会增加水中废物。'
   :info.light>.26?'阳光正让藻类生长。小鱼会啃食藻类或捕捉浮游动物，残饵也会逐渐分解。'
   :'光线变弱，藻类产氧放缓。鱼群会轮流休息，夜光虫逐渐亮起。'
  label('tip',message);list()
 }
 for(const b of document.querySelectorAll<HTMLButtonElement>('[data-stat]'))b.onclick=()=>{stat=Number(b.dataset.stat);plot()}
 return {
  open(show:boolean){
   $('ecoPanel').hidden=!show
   $('habitat').setAttribute('aria-expanded',String(show))
   document.body.classList.toggle('observing',show)
   if(show){showReadings();list(true);book.paint()}
  },
  initial(data,eco,actions){animals=data;info=eco;states=actions||{};showReadings();list(true);card()},
  readings(eco){info=eco;showReadings();card()},
  movement(update){Object.assign(states,update);list();if(selected>=0&&update[animals[selected]?.id])card()},
  selected(i){
   if(i!==selected)($('bioDetails') as HTMLDetailsElement).open=false
   selected=i;card()
  },
  get states(){return states},
  get water(){return info}
 }
}
