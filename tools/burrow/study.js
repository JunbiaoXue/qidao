import {mount} from './viewer.js';
import {el,button,check,pad,playOnIsland} from './key.js';

// Build-time projections from album.cjs. The story never reads a live nest
// or invokes the time controls of the host application.
const frames=__BURROW_ALBUM__;
const date=s=>s.month+' 月 '+s.date+' 日 '+pad((s.hour+14)%24)+':00';
export const chapterTitle='三号的五十天';
function page(n){
  return Number.isInteger(n)&&n>=0&&n<frames.length?n:0
}
export function collection(host,options,create){
  let dispose,closed=false,changing=false;
  const preferences={};
  const close=options.close;
  const offline=options.offline;
  const fromStudy=!!options.study||offline;
  function normal(){
    dispose?.();
    dispose=mount(host,{...options,study:()=>load(0)},create)
  }
  function load(index){
    if(changing||closed)return;
    changing=true;
    const n=page(index);
    dispose?.();
    const {state,lens,pick,label,text}=frames[n];
    const chapter={n,label,text,date:date(state),total:frames.length,flip:load,title:chapterTitle};
    const scenes=body=>{
      el('p','intro','从封巢到送回蜜露，十二幕来自同一份独立推演。可以逐幕观察，也可以随时跳到另一幕。',body);
      if(!offline)playOnIsland(body,n);
      const list=el('div','leaves',null,body);
      for(const [i,entry] of frames.entries()){
        const b=button(list,'leaf',null,null,()=>load(i));
        el('b','count',pad(i+1),b);
        const col=el('span','chapterName',null,b);
        el('b','',entry.label,col);
        el('small','',date(entry.state),col);
        check(b,i===n);
        if(i===n)b.setAttribute('aria-current','step')
      }
      if(!closed&&n>0)list.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'})
    };
    dispose=mount(host,{
      offline,source:'独立推演',state,lens,pick,chapter,preferences,scenes,lean:options.lean,
      close:fromStudy?close:normal,previous:fromStudy?'返回巢穴剖面':'回到'+options.source
    },create);
    changing=false
  }
  if(fromStudy)load(options.plate);else normal();
  return ()=>{
    if(!closed){closed=true;dispose?.();dispose=null}
  }
}
