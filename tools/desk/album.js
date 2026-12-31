// Photographs taken in this room, with the same tiled shutter as “保存照片”.
// This path can open without ever creating a WebGL context.
import plates from '../../portal/desk-album.json';
import {title,order} from './guide.js';
import {panels} from './panels.js';
import {div,el,button,anchor,icon,label,span} from './kit.js';

export function available(list){
  return plates.filter(([key,,,,also=[]])=>
    (!order.includes(key)||list.includes(key))&&also.every(id=>list.includes(id)))
}
const src=lens=>'/desk'+(lens==='desk'?'':'-'+lens)+'.webp';
const pad=x=>String(x).padStart(2,'0');
export function gallery(root,options){
  const {names,list,home,listen,stamped,place,light,lens,expose,failed,switchMode,photos}=options;
  const deck=available(list);
  const start=place==='album'?light:place;
  const first=deck.findIndex(([id,k])=>id===start&&k===lens);
  let which=first<0?Math.max(0,deck.findIndex(([k])=>k===start)):first;
  let dead=false,selected=null;
  const page=div('fallback'),box=div('album');
  const top=div('tray'),signature=div('signature');
  signature.append(icon('lamp',30),el('h1','',title),span('相册'));
  const homeRow=div('tray'),foot=div('contact');
  const returnTo=button(failed?'重试三维版':'走进书桌',()=>{
    const [place,k]=deck[which];
    switchMode({place,light:m.ink.sky,lens:k,postmarks:[...stamped]})
  },'desk');
  if(home)homeRow.append(anchor('回栖岛','#','back'));
  homeRow.append(returnTo);top.append(signature,homeRow);
  const detail=div('spread'),figure=div('photograph');
  const info=div('paper-note'),caption=div('slip');
  const count=el('small',''),heading=el('h2',''),words=el('p',''),links=div('tray');
  caption.append(count,heading,words,links);caption.setAttribute('aria-live','polite');
  const prev=button('上一张',()=>move(-1),'previous','roll-arrow',true);
  const next=button('下一张',()=>move(1),'next','roll-arrow',true);
  const frame=div('mount');figure.append(frame,prev,next);
  const dock=div('inkpad');
  const write=button('写明信片',()=>paper.show('write'),'pen');
  const record=button('看邮戳',()=>paper.show('collection'),'stamp');
  dock.append(record,write);info.append(caption,dock);
  detail.append(figure,info);
  const rail=div('roll'),tabs=[];
  const hint=el('p','fineprint',failed?'这台设备暂时无法显示三维画面。这里可以翻照片、集邮戳和写明信片。':'按左右方向键翻看。选一张照片，就能印成明信片。');
  foot.append(rail,hint);box.append(top,detail,foot);page.append(box);root.append(page);
  const m={ink:{station:start,sky:'amber'}},cache=new Map();
  const arrive=k=>{const i=deck.findIndex(([id])=>id===k);if(i>=0)show(i)};
  const paper=panels(root,{...options,gallery:true,m,cache,activity:()=>{},choice:()=>'',hooks:{arrive},sound:{play(){}},picked:()=>selected});
  const paint=()=>{
    label(record,'看邮戳 · '+stamped.size+' 枚');
    record.querySelector('span').textContent=stamped.size+' / '+list.length;
    for(const [i,b] of tabs.entries()){
      if(i===which)b.setAttribute('aria-current','true');
      else b.removeAttribute('aria-current');
      b.classList.toggle('ds-marked',stamped.has(deck[i][0]))
    }
  };
  function center(){
    const tab=tabs[which];
    if(tab)rail.scrollLeft=tab.offsetLeft-(rail.clientWidth-tab.offsetWidth)/2
  }
  function show(n){
    which=n;selected=null;write.disabled=true;
    const [key,k,cap,copy]=deck[n];
    m.ink.station=key;
    m.ink.sky=key==='firefly'?'late':k==='shower'?'shower':'amber';
    count.textContent=pad(n+1)+'  /  '+pad(deck.length)+'　　'+(names[key]||'灯塔岬');
    heading.textContent=cap;words.textContent=copy;links.replaceChildren();
    if(home&&list.includes(key))links.append(anchor('打开'+names[key],'/apps/'+key+'/','new'));
    if(home&&key==='window')links.append(anchor('跟着海鸥','#cape/flight/dusk','flight'));
    const pic=el('img');
    pic.alt=cap;pic.draggable=false;
    const active=()=>!dead&&frame.firstChild===pic;
    const state=()=>{if(home)expose('album',key,k,[...stamped])};
    pic.onload=()=>{
      if(!active()||!pic.naturalWidth)return;
      if(list.includes(key))stamped.add(key);
      paint();state();
      // Keep one intrinsic-size photograph per observed object. The
      // scaled image in the layout must not affect the print aspect.
      selected={station:key,key,caption:cap,sky:m.ink.sky,img:pic};
      cache.set(key,selected);write.disabled=false
    };
    pic.onerror=()=>{
      if(!active())return;
      const p=div('lost','这张底片暂时没能打开。');
      p.append(button('重试',()=>show(n),'turn'));frame.replaceChildren(p)
    };
    frame.replaceChildren(pic);paint();center();state();
    pic.src=photos?photos[k]:src(k)
  }
  function move(dir){show((which+dir+deck.length)%deck.length)}
  for(const [i,[key,k,cap]] of deck.entries()){
    const b=button(cap,()=>show(i),'','miniature',true);
    const img=el('img');
    img.alt='';img.loading='lazy';img.decoding='async';
    img.src=photos?photos[k]:src(k);
    b.append(img);rail.append(b);tabs.push(b)
  }
  let swipe;
  listen(frame,'pointerdown',e=>{swipe=e.isPrimary?[e.clientX,e.clientY]:null});
  listen(frame,'pointercancel',()=>{swipe=null});
  listen(frame,'pointerup',e=>{
    if(!swipe)return;
    const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1];swipe=null;
    if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.4)move(dx<0?1:-1)
  });
  listen(window,'resize',center);
  listen(document,'keydown',e=>{
    if(dead||paper.isOpen()||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();move(e.key==='ArrowLeft'?-1:1);
      if(rail.contains(document.activeElement))tabs[which].focus({preventScroll:true})
    }else if(e.key==='Escape'&&home)location.hash='';
    else if(!write.disabled&&e.key.toLowerCase()==='p')paper.show('write')
  });
  show(which);
  heading.tabIndex=-1;heading.focus({preventScroll:true});
  return ()=>{dead=true;paper.destroy();cache.clear();selected=null}
}
