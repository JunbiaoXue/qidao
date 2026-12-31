import {el,button,symbol,check,clock,pad,round,percent,playOnIsland} from './key.js';
import {lamps} from './light.js';
import {isBrood} from './clutch.js';

// Short observation prompts refer to features the viewer can actually find
// on this model. No contact made by the lens animation enters a life history.
const signs={
  queen:['蚁后','把视线放在近侧的几只脚上。即使头部向前探，踩稳的足尖还留在原来的沙粒旁。'],
  worker:['工蚁','把工蚁和蚁后放到同一幅画里，比较头部后面的轮廓。再看看转身时，哪些足尖先抬起。'],
  scape:['柄节','从头部一路看到触角的第一个弯折。长长的一段转过一个小角度，远端就能扫过很宽的范围。'],
  flagellum:['鞭节','把速度调到 ¼×，留意触角尖的停顿。末端的细节随弯曲转动，单个小节的长度不变。'],
  face:['头部','从正面转到侧面，找到触角根部、额脊和眼所在的位置。'],
  ocelli:['单眼','头顶深色的小圆点排列成三角形。转动光源，看看它们和侧面的复眼怎样反光。'],
  eye:['复眼','转动视角，让一线高光扫过复眼。放大看，弧面上的小面会依次亮起来。'],
  jaw:['大颚','沿内侧找一排细齿。把播放速度放慢，两片大颚近乎合拢时，尖端会错开一点。'],
  palp:['口须','藏在大颚后方的几根短须常被忽略。贴近土面看，它们有自己的一套节奏。'],
  thorax:['胸部','顺着外壳上的缝，找出三对足各自连接的位置。转到上方能看清这六条腿怎样展开。'],
  scar:['翅痕','在蚁后的胸侧找一对琥珀色窄痕。模型描绘的是已脱翅的蚁后。'],
  waist:['腹柄','连接身体前后两部分的狭窄处，藏着向上突起的一片小鳞。'],
  abdomen:['腹部','让掠光沿体节扫过去。看看深色背板相接处，透出多少琥珀色。'],
  fore:['前足','靠近头部的这对足有一处细小的弯刺，从侧面最容易找到。'],
  middle:['中足','试试从侧面拖到正上方，看看这一对足比前后足向两侧伸出了多远。'],
  hind:['后足','长长的后足从腹柄前方伸出，向后张开时，膝部仍保留着弯度。'],
  toe:['跗节','沿胫节向下，能数到几段短节。最末端的细爪有时刚好立在沙粒之间。'],
  share:['交哺','顺着工蚁的口器找一滴亮色。把镜头稍微抬高，就能看清两只蚂蚁张开的大颚和中间的液滴。'],
  egg:['卵','每枚卵的方向和轮廓都略有不同。壳内的浅色纹路是发育阶段的示意。'],
  larva:['幼虫','沿弯曲的身体找到细褶，看看哪一端有琥珀色的口器。'],
  pupa:['蛹茧','试着用掠光看茧壳。细密的丝线贴在表面，几根松散的纤维翘在外面。'],
  brood:['育幼区','轻点一枚卵、一条幼虫或一枚茧，核对个体编号与这一阶段的进度。'],
  earth:['巢室地面','用低角度的光看脚下的沙砾。坑洼、碎叶和根须是为这次观察布置的剖面。']
};
function details(item){
  if(!item)return '巢室';
  return item.label+' #'+item.id
}
export function subject(camera,graph){
  const hit=camera.selected();
  const lens=camera.active();
  const item=hit?hit.item:lens.who;
  const part=hit?hit.part:lens.part;
  const [name,detail]=signs[part]||[lens.name,lens.description];
  const sign=item&&part!==item.stage&&part!=='brood'?details(item)+' · '+name:item?details(item):name;
  let status=hit?name+' · 跟焦':lens.description;
  if(item&&isBrood(item))status='发育 '+percent(item.progress);
  if(item?.stage==='worker')status=item.action;
  if(part==='share'&&graph.exchange)status=graph.exchange.record.name+' · 送达 '+graph.exchange.record.energy+' E';
  if(!hit&&part==='queen')status=graph.gesture.sleep?'越冬静息':item.action;
  if(!hit&&part==='brood'){
    const n=graph.brood.pods.length;
    const unit=({卵堆:' 枚卵',幼虫:' 条幼虫',蛹茧:' 枚蛹茧'})[camera.menu.group]||' 个幼体';
    return {item,part,name,sign:'育幼区 · '+n+unit,detail,status:'点选个体看进度'}
  }
  return {item,part,name,sign,detail,status}
}
export function report(host,camera,graph,options,pick){
  const state=options.state;
  const {item,part,detail,sign,name}=subject(camera,graph);
  const room=graph.floor.room||{};
  const {pods,adults}=graph.brood;
  const samples=pods.length+(graph.nurse?1:0)+1;
  const recorded=(room.ants||1)+(room.brood||0);
  const h=t=>el('h3','sub',t,host),p=(t,cl='text')=>el('p',cl,t,host);
  const value=(a,b)=>{
    const n=el('div','row',null,host);
    el('span','',a,n);el('b','',b,n)
  };
  if(options.chapter){
    h(options.chapter.label);
    p(options.chapter.text);
    if(!options.offline)playOnIsland(host,options.chapter.n)
  }
  h(sign);
  p(detail);
  if(item&&part!=='brood'){
    value('记录中的状态',item.action);
    if(item.stage==='queen')value('体内储备',round(item.energy)+' E');
    else if(isBrood(item)||item.progress<1)value('本阶段进度',percent(item.progress));
    value(item.stage==='queen'?'建群时间':'自卵期起',round(item.age)+' 天');
    if(item.why)p(item.why,'hint');
    if(options.follow||options.brood){
      const row=el('div','actions',null,host);
      if(options.follow)button(row,'pill','个体档案',null,()=>options.follow(item.id),'book');
      if(options.brood&&state.firstBrood?.some(a=>a.id===item.id)){
        button(row,'pill','去育幼镜',null,()=>options.brood(item.id),'expand')
      }
    }
  }
  if(graph.exchange){
    const t=graph.exchange.record;
    const share=(e,p)=>e+' E · '+p+' P';
    h(t.name+'的归途');
    value('带回食物','工蚁 #'+t.ant);
    if(Number.isFinite(t.out))value('离巢到送达',t.hour-t.out+' 小时');
    value('送达',share(t.energy,t.protein));
    value('蚁后所得',share(t.queenE,t.queenP));
    value('留在巢里',share(t.storedE,t.storedP));
    p('E 代表能量，P 代表生长材料。数字按模拟记录四舍五入，液滴大小与数量只作示意。','hint')
  }
  h((room.name||'巢室')+' · '+(options.chapter?.date||clock(state.hour)));
  if(Number.isFinite(room.temp))value('温度',round(room.temp)+' °C');
  if(Number.isFinite(room.humidity))value('湿度指数',percent(room.humidity));
  if(room.ants!=null)value('同室记录',room.ants+' 只成体 · '+(room.brood||0)+' 个幼体');
  const n=recorded>samples?(graph.exchange?'这次取景只看送食工蚁和蚁后。':'镜头选取其中 '+samples+' 个。'):'';
  p(n+'编号和发育进度取自打开时的'+options.source+'。位置、姿势和触碰由镜头模拟，大小经过调整。','hint');
  if(options.study){
    h('另一个巢室');
    p('一枚卵会怎样长成工蚁？跟三号走过五十天。这十二幕来自独立推演，随时可以回到这里。','hint');
    button(el('div','actions',null,host),'pill','三号的五十天',null,options.study,'films')
  }
  if(pods.length||adults.length){
    h('换一个个体');
    const choose=el('div','people',null,host);
    const items=[state.queen,...pods.map(p=>p.item)];
    if(graph.nurse)items.push(graph.nurse.item);
    for(const a of items){
      const active=a.id===item?.id&&part!=='brood';
      const b=button(choose,'pill',details(a),null,()=>pick(a));
      check(b,active)
    }
  }
  h('取景方法');
  p('轻点跟焦，连点两次靠近。拖动环视，双指或滚轮缩放。按住 Shift 拖动可平移。','hint');
  p('空格暂停或继续，方向键切换镜位和缩放。按 H 隐去工具，P 拍照，0 复位。','hint');
  if(options.chapter)p('点章节标题打开目录，按 Page Up 或 Page Down 翻页。','hint');
  else p('镜头里的变速、暂停、调光都只影响画面。主巢按原有设置运行。','hint')
}
export function optics(host,camera,render,refresh){
  const s=camera.settings,h=t=>el('h3','sub',t,host);
  function choices(rows,selected,set){
    const list=el('div','choices',null,host);
    for(const [key,title] of rows){
      const btn=button(list,'option',title,null,()=>{
        for(const n of list.children)check(n,n===btn);
        set(key);render()
      });
      check(btn,selected===key);btn.dataset.value=key
    }
    return list
  }
  function range(label,min,max,init,format,step,apply){
    const block=el('label','range',null,host);
    el('span','',label,block);
    const out=el('b','',format(init),block);
    const n=el('input','',null,block);n.type='range';
    Object.assign(n,{min,max,step,value:init});
    n.setAttribute('aria-label',label);n.setAttribute('aria-valuetext',format(init));
    n.oninput=()=>{
      const val=Number(n.value);
      apply(val);
      out.textContent=format(val);
      n.setAttribute('aria-valuetext',out.textContent);
      render()
    };
    return {slider:n,out}
  }
  h('光源');
  choices(Object.entries(lamps).map(([id,p])=>[id,p.name]),s.lamp,key=>s.lamp=key);
  range('光线方向',-180,180,round(s.angle*180/Math.PI),v=>v+'°',1,v=>s.angle=Math.PI*v/180);
  range('亮度',55,175,Math.round(s.gain*100),v=>v+'%',1,v=>s.gain=v/100);
  h('镜头');
  choices([['fine','浅景深'],['natural','自然'],['flat','全清晰']],s.iris,key=>s.iris=key);
  range('焦平面',-64,75,s.offset*100,v=>s.manual?(v===0?'居中':v>0?'往远 '+round(v)+'%':'往近 '+round(-v)+'%'):'自动',.25,
    v=>{s.offset=v/100;s.manual=true});
  const row=el('div','actions',null,host);
  button(row,'pill','自动对焦',null,()=>{camera.release();refresh();render()},'flat');
  button(row,'pill','重置光线',null,()=>{
    Object.assign(s,{lamp:'honey',gain:1,angle:0});
    refresh();render()
  },'homeView');
  el('p','hint','光源只为取景。全清晰会关闭散焦，切换镜位会恢复自动对焦。',host)
}
export function presets(host,camera,go){
  host.dataset.columns=[0,0,0,0,0,0,0,0,4,3,5,4][camera.menu.list.length]||4;
  for(const p of camera.menu.list){
    const key=button(host,'lens',null,p.name,()=>go(p.id));
    key.innerHTML=symbol(p.id,true);
    el('span','',p.name,key);
    check(key,p.id===camera.active().id)
  }
}

export function chapterBar(parent,chapter,open){
  const {n,label,total,flip,text}=chapter;
  const box=el('div','story',null,parent);
  const head=el('div','steps',null,box);
  const before=button(head,'round',null,'上一幕',()=>flip(n-1),'left');
  before.disabled=n===0;
  const now=button(head,'jump',null,'打开目录，当前'+label,e=>open('examples',e.currentTarget),'stack');
  el('b','',label,now);
  el('small','',pad(n+1)+' / '+pad(total),now);
  button(head,'round',null,n===total-1?'从头再看':'下一幕',()=>flip(n+1),n===total-1?'homeView':'right');
  const caption=el('p','caption',text,box);caption.setAttribute('role','status')
}
