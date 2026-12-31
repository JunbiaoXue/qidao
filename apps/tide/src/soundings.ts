import {species} from './fish.ts'
import {describeGenes,geneHighlights} from './traits.ts'
import {compareWater} from './parallel.ts'
const $=(id:string)=>document.getElementById(id)!
const label=(uid:number)=>uid<0?'外礁 '+-uid:'#'+String(uid).padStart(3,'0')
const stamp=(t:number)=>new Date((t+28800)*1000).toISOString().slice(0,16).replace('T',' ')
const pct=(x:number)=>(x*100).toFixed(1)+'%'
const key=(u:number)=>'fish:'+u
function node(tag:string,text='',cls=''){
 const n=document.createElement(tag);n.className=cls;n.textContent=text;return n
}
function action(title:string,cb:()=>void,cls=''){
 const b=node('button',title,cls);b.onclick=cb;return b
}
function row(...children:HTMLElement[]){const r=node('div','','brRow');r.append(...children);return r}
function choice(options:any[],current:any,change:(key:any)=>void,label:string){
 const sel=document.createElement('select');sel.setAttribute('aria-label',label)
 for(const [k,s] of options)sel.add(new Option(s,String(k)))
 sel.value=String(current);sel.onchange=()=>change(sel.value);return sel
}
export function soundings({water,animals,portrait,go,showNest,wake,notify,inspect}){
 const modal=$('soundings') as HTMLDialogElement,inner=$('brBody')
 let serial=0,subscribed=new Set()
 const close=()=>{modal.close();wake()}
 $('brExit').onclick=close
 modal.onclose=()=>{serial++;wake()}
 modal.onclick=e=>{if(e.target===modal)close()}
 function page(title:string){
  serial++;$('brTitle').textContent=title;inner.replaceChildren();inner.scrollTop=0
  if(!modal.open)modal.showModal()
  return serial
 }
 async function family(id?:number,nest?:number){
  const ver=page('跨窝族谱')
  inner.append(node('p','正在翻开家族记录…'))
  const read=async(url:string)=>{const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error();return r.json()}
  let book,prefs
  try{
   ;[book,prefs]=await Promise.all([read('./lineage'),location.pathname.startsWith('/apps/')?read('/api/island').catch(()=>null):null])
  }catch{if(ver===serial)inner.replaceChildren(node('p','未读到族谱，原有相册仍可使用。'),action('重新读取',()=>family(id,nest)));return}
  if(ver!==serial)return
  const byId=new Map<number,any>(book.members.map(p=>[p.uid,p]))
  const title=p=>[p.name||(p.k===2?'小丑鱼':species[p.k][0]),label(p.uid)].join(' ')
  const members=book.members.sort((a,b)=>b.nest-a.nest||a.uid-b.uid)
  subscribed=new Set(prefs?.personal.following.filter(f=>f.app==='tide').map(f=>f.target)||[])
  const show=(uid:number)=>{
   const current=byId.get(uid)
   if(!current){inner.replaceChildren(node('p','没有找到这条鱼的记录。'),action('查看最近一窝',()=>family()));return}
   inner.replaceChildren()
   inner.append(choice(members.map(p=>[p.uid,title(p)+' · '+p.stage]),uid,v=>show(+v),'选择鱼的终身编号'))
   const siblings=members.filter(p=>p.nest&&p.nest===current.nest&&p.uid!==uid)
   const children=members.filter(p=>p.parents.includes(uid))
   const parents=current.parents.map(k=>byId.get(k)).filter(Boolean)
   function face(p,role:string,active=false){
    const b=active?node('div','','brFish focal'):action('',()=>show(p.uid),'brFish')
    const img=new Image();img.alt='';img.src=portrait(p)
    b.append(img,node('small',role+' · '+p.sex),node('b',title(p)),node('small','第 '+p.generation+' 代 · '+p.stage))
    return b
   }
   if(parents.length)inner.append(row(...parents.map(p=>face(p,p.sex==='雌'?'母鱼':'父鱼'))),node('div','','twig'))
   const focal=face(current,current.nest?'第 '+current.nest+' 窝':'家族起点',true)
   inner.append(row(focal,...siblings.map(p=>face(p,'同窝'))))
   const follow=action('',async()=>{
    const on=!subscribed.has(key(uid));(follow as HTMLButtonElement).disabled=true
    try{
     const r=await fetch('/api/island/personal',{method:'POST',headers:{'Content-Type':'application/json','X-Portal':'1'},body:JSON.stringify({op:'follow',app:'tide',target:key(uid),on})})
     if(!r.ok)throw Error()
     if(on)subscribed.add(key(uid));else subscribed.delete(key(uid))
    }catch{follow.textContent='同步失败，重试';return}
    finally{(follow as HTMLButtonElement).disabled=false}
    mark()
   },'brHot')
   function mark(){const on=subscribed.has(key(uid));follow.textContent=on?'已关注 · 取消':'关注 '+label(uid);follow.setAttribute('aria-pressed',String(on))}
   mark()
   const actions=row()
   if(prefs?.personal)actions.append(follow)
   const l=water().life,slot=Object.keys(l.fish).find(k=>l.fish[k].uid===uid)
   if(slot||l.young.some(y=>y.id===uid)){
    actions.append(action('在浅湾跟随',()=>{close();go(uid)}))
    actions.append(action('用潜镜看',()=>{
     if(!inspect(uid))family(uid)
    }))
   }
   if(current.nest&&[...l.young,...l.archive].some(f=>f.nest===current.nest))actions.append(action('看这一窝',()=>{close();showNest(current.nest)}))
   inner.append(actions)
   if(children.length){
    inner.append(node('h3','下一代 · '+children.length+' 尾'))
    for(const n of new Set(children.map(p=>p.nest)))inner.append(row(...children.filter(p=>p.nest===n).map(p=>face(p,'第 '+p.nest+' 窝'))))
   }
   const g=current.genes
   if(g){
    inner.append(node('h3','花纹与性格'),node('p',describeGenes(g)))
    for(const [k,name] of [['bold','大胆'],['curiosity','好奇'],['activity','活跃'],['aggression','好斗']]){
     const bar=node('span','','brScale'),v=node('i')
     v.style.width=pct(g[k]);bar.append(v)
     for(const p of parents)if(p.genes){
      const dot=node('b');dot.style.left=pct(p.genes[k]);dot.style.background=p.sex==='雌'?'#ffbe89':'#bcdbff';bar.append(dot)
     }
     inner.append(row(node('small',name),bar,node('small',Math.round(g[k]*100)+' / 100')))
    }
    if(parents.length===2)inner.append(node('p','橙点为母鱼，蓝点为父鱼。'+geneHighlights(g,parents[0].genes,parents[1].genes)))
   }
   inner.append(node('h3','生平记录'))
   const events=book.history.filter(e=>e.uid===uid)
   for(const e of events)inner.append(row(node('small',stamp(e.at)),node('b',(e.nest?'第 '+e.nest+' 窝 · ':'')+e.action)))
   if(!events.length)inner.append(node('p','尚无繁育或迁徙记录。'))
   inner.scrollTop=0
  }
  show(id??(nest?members.find(p=>p.nest===nest)?.uid||0:members[0]?.uid))
 }
 function compare(){
  page('平行浅湾')
  const seed=structuredClone({eco:water(),animals:animals()})
  let mode='grass',idx=24,rows
  const out=node('section'),r=document.createElement('input')
  const change=v=>{mode=v;rows=compareWater(seed,mode);paint()}
  const ctl=choice([['grass','海草丰度降低六成'],['waste','每天多出 24 粒残饵'],['cloud','连续三天阴云覆盖']],mode,change,'改变实验组条件')
  r.type='range';r.min='0';r.max='24';r.value='24';r.setAttribute('aria-label','每步三小时')
  r.oninput=()=>{idx=+r.value;paint()}
  inner.append(node('p',stamp(seed.eco.lastUpdate)+' · 从当前水体复制两份，按相同的太阳高度推演三天。只改变右组的一个条件。'),ctl,r,out,node('p','采用浅湾生态模型，固定起始鱼群与育幼名单，不写回原缸。捕食尾数由模型中的生物量折算。'))
  function paint(){
   const {a,b,t}=rows[idx]
   out.replaceChildren(row(node('b',t+' 小时'),node('small','对照组'),node('small','实验组')))
   ;['水质','溶氧','废物','浮游植物','草礁庇护','饵鱼丰度','新增捕食'].forEach((s,i)=>{
    const print=x=>i===6?x+' 尾':pct(x)
    const box=row(node('span',s),node('span',print(a[i])),node('span',print(b[i])))
    const m=Math.max(1,a[i],b[i])
    for(let j=1;j<=2;j++)(box.children[j] as HTMLElement).style.setProperty('--len',pct((j===1?a[i]:b[i])/m))
    out.append(box)
   })
  }
  change(mode)
 }
 let lastAt=0,busy=false,waiting=''
 const saved=()=>{try{return JSON.parse(localStorage.getItem('reef-notes-24')||'[]')}catch{return []}}
 function request(label:string){if(Date.now()-lastAt>18000&&!busy)waiting=label}
 function capture(canvas:HTMLCanvasElement){
  if(!waiting||busy||modal.open)return
  const title=waiting;waiting='';busy=true;lastAt=Date.now()
  try{
   const c=document.createElement('canvas'),ratio=Math.min(1,800/Math.max(canvas.width,canvas.height))
   c.width=canvas.width*ratio;c.height=canvas.height*ratio;c.getContext('2d')!.drawImage(canvas,0,0,c.width,c.height)
   const data=c.toDataURL('image/jpeg',.79)
   const photos=[{title,at:lastAt/1000,data},...saved()].slice(0,10)
   while(photos.length)try{localStorage.setItem('reef-notes-24',JSON.stringify(photos));break}catch{photos.pop()}
  }catch{}finally{busy=false}
 }
 function gallery(){
  page('水下留影')
  const list=saved()
  inner.append(node('p','观赏时自动记录结对、孵化、护卵和追逐发生时的镜头。本机最多保留最近 10 张，点照片可保存。'))
  if(!list.length)inner.append(node('p','还没有自动留影。也可以用浅湾右上角的相机手动拍照。'))
  for(const p of list){
   if(!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(p.data))continue
   const a=document.createElement('a'),img=new Image();img.src=p.data;img.alt=p.title
   a.href=p.data;a.download='浅湾-'+Math.floor(p.at)+'.jpg'
   a.append(img,node('small',stamp(p.at)+' · '+p.title));inner.append(a)
  }
 }
 return {family,compare,request,capture,gallery}
}
