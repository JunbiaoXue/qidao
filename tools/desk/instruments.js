import {headings,title,hints,closer,controls,moment as topicTime,voyage,capeSky} from './guide.js';
import {el,div,span,button,anchor,icon,pressed,label,paint,replace} from './kit.js';
import {skies,envDir} from './shop.js';

const two=n=>String(n).padStart(2,'0');
const clock=v=>Math.floor(v/60)+':'+two(Math.floor(v)%60);
const chip=(t,k,fn)=>button(t,fn,k,'key',true,20);
const row=(name,...list)=>{const n=div(name);n.append(...list);return n};
const empty=n=>n.replaceChildren();
export function instruments(root,list,names,home,hooks){
  const top=div('top'),focus=el('h1','title',title),field=div('brand'),group=div('tools');
  const captions=div('labels');
  const sky=div('sky'),weather=new Map();
  sky.setAttribute('role','group');sky.setAttribute('aria-label','窗外光景');
  for(const k of envDir){
    const n=button(skies[k].title,()=>hooks.sky(k),k,'light');
    weather.set(k,n);sky.append(n)
  }
  const back=chip('回书桌','back',hooks.back);
  const audio=chip('打开声音','mute',hooks.sound),photo=chip('保存照片','photo',hooks.photo),
    tools=chip('更多选项','more',()=>hooks.panel('help'));
  const address=home?anchor('回栖岛','#','back','key'):null;
  if(address){paint(address,'回栖岛','back',true,20);field.append(address)}
  focus.tabIndex=-1;
  const brand=div('name');brand.append(focus);
  const sect=el('small','sup');
  brand.append(sect);
  field.append(back,brand);
  const full=chip('全屏','full',hooks.full);
  group.append(audio,photo,full,tools);
  top.append(field,sky,group);
  const post=button('明信片',()=>hooks.arrive('post'),'post','stamp',false,21);
  const count=span('','count');
  post.append(count);
  const guide=button('带我逛逛',hooks.begin,'play','lead');
  const hint=button('物件签',hooks.signs,'signs','pill');
  const browse=chip('物件目录','page',()=>hooks.panel('list'));
  const more=button('物件目录',()=>hooks.panel('list'),'page','pill');
  const route=home?anchor('灯塔岬','#cape/house','lamp','exit'):null;
  const note=span('点物件，收集这一程的邮戳','hint');
  const landing=div('landing'),middle=row('middle',hint,guide,more);
  if(route)landing.append(route);
  landing.append(middle,post,note);
  const harbor=div('harbor');
  const begin=div('first');
  const about=chip('观察札记','info',()=>hooks.panel('notes'));
  const sub=el('h2','subject');
  const menu=div('actions'),call=div('call');
  const retreat=button('回书桌',hooks.back,'desk','go-home');label(retreat,'回到书桌全景');
  const details=row('details',about,sub);
  begin.append(details,menu);harbor.append(begin,call);
  const status=div('line');
  status.setAttribute('role','status');status.setAttribute('aria-atomic','true');
  const prev=chip('上一件','previous',()=>hooks.step(-1));
  const next=chip('下一件','next',()=>hooks.step(1));
  const side=div('step');side.append(prev,next);
  const curtain=div('shade');
  const bottom=div('bottom');
  bottom.append(landing,harbor);
  const strip=row('toolbox',retreat,browse);
  const smaller=chip('缩小','minus',()=>hooks.zoom(1/1.234));
  const bigger=chip('放大','plus',()=>hooks.zoom(1.234));
  const fit=button('1×',hooks.fit,'','value');label(fit,'恢复原大小');
  const scale=row('scale',smaller,fit,bigger);
  const south=div('south');
  const play=chip('暂停','pause',hooks.pause);
  const hide=chip('隐藏界面','eye',hooks.quiet);
  south.append(play,hide);
  const reel=div('tour');
  const night=div('midnight');night.hidden=true;
  const time=span('');night.append(time);
  const timing=el('output','time'),message=el('div','verse');
  const progress=div('progress'),edge=div('gold');progress.append(edge);
  const turn=row('tourkeys',
    chip('前一站','previous',()=>hooks.step(-1)),chip('后一站','next',()=>hooks.step(1)),
    button('停在这里',hooks.end,'close','keep'));
  reel.append(night,message,row('track',timing,progress,turn));
  bottom.append(reel);
  const corners=div('huge');
  const leave=chip('恢复界面','restore',hooks.quiet);corners.append(leave);
  const toast=div('toast');toast.setAttribute('role','status');toast.hidden=true;
  const mark=div('stamp-note'),flair=span('');
  mark.hidden=true;mark.append(icon('stamp',17),flair);
  const guard=div('guard');
  guard.append(curtain,captions,top,side,bottom,strip,south,scale,mark,status);
  const compass=div('compass'),refs={};
  const pan=div('dragged');
  const stations=[...list,'window','lamp','post'];
  for(const key of stations){
    const b=el('button','target');b.type='button';
    const text=(names[key]?names[key]+' · ':'')+headings[key];
    label(b,text+'，'+hints[key]);
    b.dataset.place=key;
    const tag=span(text,'tagword');
    const point=el('i','point');point.setAttribute('aria-hidden','true');
    b.append(point,tag);
    b.onclick=()=>hooks.arrive(key);
    b.onmouseenter=()=>hover(key);
    b.onmouseleave=()=>hover('');
    refs[key]=b
  }
  for(const id of ['lamp','ciliate','tide','fungi','window','flybrain','ants','tree','firefly','post']){
    if(refs[id])captions.append(refs[id])
  }
  const left=chip('桌子左边','previous',()=>hooks.slide(-1)),right=chip('桌子右边','next',()=>hooks.slide(1));
  compass.append(left,pan,right);guard.append(compass);
  root.append(guard,corners,toast);
  let prior='',lit='',base='';
  const tip=(el,k,v)=>el.classList.toggle('ds-'+k,v);
  const sync=new Map();
  function hover(key){
    if(lit===key)return;
    lit=key;
    for(const [id,b] of Object.entries(refs))tip(b,'hover',id===key);
    replace(note,key?hints[key]:'点物件，收集这一程的邮戳')
  }
  const place=(b,x,y)=>{
    const style=b.style;
    const px=Math.round(x*10)/10,py=Math.round(y*10)/10;
    const small='translate('+px+'px,'+py+'px)';
    if(sync.get(b)===small)return;
    sync.set(b,small);
    style.transform=small
  };
  function locate(pt,w,h,dolly){
    const shift=dolly.span();
    left.disabled=shift<-.997;right.disabled=shift>.997;
    pan.style.setProperty('--pan',((shift+1)*50).toFixed(1)+'%');
    for(const [key,b] of Object.entries(refs)){
      const p=pt.locate(key);
      let x=w*p.x,y=h*p.y;
      const small=w<621;
      const move={
        ants:[.035,-.034],tree:[.033,.016],tide:[.039,.072],
        ciliate:[.024,.04],flybrain:[.032,.036],fungi:[.022,.057],
        firefly:[.018,-.061],window:[.022,small?.023:-.036],lamp:[.017,.022],post:[.01,-.014]
      }[key];
      if(move){x+=move[0]*Math.min(w,1.91*h);y+=move[1]*h}
      if(key==='window')y=Math.max(y,small?135:104);
      const available=!p.behind&&x>14&&x<w-14&&y>26&&y<h-44;
      b.hidden=!available;
      if(!available)continue;
      tip(b,'below',y<(small?184:134));
      b.style.setProperty('--mx',Math.round(Math.max(84-x,Math.min(0,w-84-x)))+'px');
      place(b,x,y)
    }
  }
  function actionBar(s,i,ids,override=false){
    const station=i.station;
    const desk=station==='desk',here=station==='post';
    const chapter=names[station]||'';
    const topic=closer(s,i);
    const mark=[station,i.lens,i.fish,i.chapter,i.cap,i.lensNo,+i.reverse,+i.veins,+i.flying,!!i.record,i.sky,s.simple()].join('|');
    replace(sub,topic);
    if(mark===prior&&!override)return;
    prior=mark;
    root.dataset.key=station;root.dataset.lens=i.lens;
    const first=base!==station;
    if(first)hover('');
    base=station;
    captions.hidden=!desk;
    back.hidden=desk;
    if(address)address.hidden=!desk;
    replace(focus,desk?title:headings[station]);
    replace(sect,chapter);sect.hidden=!chapter;
    landing.hidden=!desk;harbor.hidden=desk;
    scale.hidden=desk;strip.hidden=desk;side.hidden=desk||ids.length<2;
    compass.hidden=!desk;
    if(route)route.href='#cape/house/'+(capeSky[i.sky]||'dusk');
    landing.classList.toggle('ds-local',!home);
    if(desk)return;
    if(first&&!root.classList.contains('ds-running'))replace(status,headings[station]+'，'+topic);
    const selected=menu.contains(document.activeElement)?document.activeElement?.dataset.do:'';
    empty(menu);
    for(const [key,text,n,on,glyph] of controls(s,i)){
      const b=button(text,()=>hooks.act(key,n),glyph,'control');
      b.dataset.do=key+(key==='time'||key==='fish'?text:'');
      if(on!=null)pressed(b,on);
      menu.append(b);
      if(selected===b.dataset.do)b.focus({preventScroll:true})
    }
    empty(call);
    if(home){
      const links=voyage(s,i);
      if(links.length){
        const [txt,to]=links[0];
        const n=anchor(txt,to,'new','forward');
        if(station==='window')n.dataset.sea='1';
        call.append(n)
      }else if(here)call.append(button('查看邮戳',()=>hooks.panel('collection'),'stamp','forward'))
    }else if(!here)call.append(button('查看邮戳',()=>hooks.panel('collection'),'stamp','forward'));
    else call.append(button('本次邮戳',()=>hooks.panel('collection'),'stamp','forward'));
    call.hidden=!call.childElementCount;
    if(i.record&&station==='firefly')label(about,'观察札记，读取跨年萤火的明暗')
    else label(about,'观察札记')
  }
  function live(s,i){
    const lamp=i.station==='firefly'&&!!i.record;
    const show=lamp&&root.classList.contains('ds-running');
    if(night.hidden===show)night.hidden=!show;
    if(lamp){
      replace(sub,closer(s,i));
      if(show)replace(time,topicTime(i))
    }
    if(i.station==='window'&&call.firstChild?.dataset.sea&&document.activeElement!==call.firstChild)
      call.firstChild.href=voyage(s,i)[0][1]
  }
  function setSky(id){
    for(const [k,v] of weather)pressed(v,id===k);
    root.dataset.light=id
  }
  let stampTimer,timer,hideTimer;
  function ink(stamped,key){
    count.textContent=stamped.size+' / '+list.length;
    count.hidden=!list.length;
    if(!list.length)replace(note,'点点窗台、灯或信封');
    for(const id of list)tip(refs[id],'checked',stamped.has(id));
    if(!key)return;
    flair.textContent=(names[key]||headings[key])+'　'+stamped.size+' / '+list.length;
    clearTimeout(stampTimer);
    mark.hidden=false;
    status.textContent='收到一枚'+names[key]+'邮戳';
    stampTimer=setTimeout(()=>mark.hidden=true,1980)
  }
  function show(text){
    clearTimeout(timer);
    toast.textContent=text;toast.hidden=false;
    timer=setTimeout(()=>toast.hidden=true,3450)
  }
  function silent(v){
    if(!v)return;
    corners.classList.add('ds-awake');
    clearTimeout(hideTimer);hideTimer=setTimeout(()=>corners.classList.remove('ds-awake'),2510)
  }
  function destroy(){
    clearTimeout(stampTimer);clearTimeout(timer);clearTimeout(hideTimer);
    sync.clear()
  }
  const flags=(k,v)=>root.classList.toggle('ds-'+k,!!v);
  return {focus,full,guard,sky:setSky,hover,locate,actionBar,live,ink,show,silent,destroy,flair,
    auto:(v,text)=>{flags('running',v);if(text)replace(message,text);reel.hidden=!v},
    verse:text=>replace(message,text),
    progress:(t,total)=>{replace(timing,clock(t)+' / '+clock(total));edge.style.transform='scaleX('+t/total+')'},
    announce:text=>replace(status,text),
    audio:(v,busy=false)=>{
      pressed(audio,v);paint(audio,busy?'正在打开声音':v?'关闭声音':'打开声音',v?'sound':'mute',true,20)
    },
    zoom:value=>{replace(fit,String(Math.round(value*10)/10)+'×');smaller.disabled=value<=1.001;bigger.disabled=value>=2.435},
    guide:seconds=>label(guide,'带我逛逛 · '+clock(seconds)),
    pause:v=>{paint(play,v?'继续':'暂停',v?'play':'pause',true,19);flags('paused',v)},
    signs:v=>{flags('tagged',v);pressed(hint,v)},
    quiet:v=>{flags('quiet',v);guard.inert=v;corners.hidden=!v;silent(v)},
    screen:v=>paint(full,v?'退出全屏':'全屏',v?'shrink':'full',true,20)
  }
}
