import volume from '../../portal/book-print.js';
import {storePicture} from '../burrow/film.js';
import {el,div,button,span,pressed,label,replace,tick} from './kit.js';
import {order,title,appNames,closer,headings,winter} from './guide.js';
import {card,layout,inkPreview} from './stationery.js';

const day=stamp=>new Date(stamp+28800000).toISOString().slice(0,10);
function dispatch(file,title){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(file);
  a.download=title;
  try{a.click()}finally{setTimeout(()=>URL.revokeObjectURL(a.href),45000)}
}
const lines={
  ants:'原来一只蚂蚁的五十天，\n可以藏进一块小小的怀表里。',
  tree:'书翻到第二页，\n一片叶子把秋天留了下来。',
  flybrain:'一颗树莓够它走很远。\n等我眨了一下眼，它又回来了。',
  ciliate:'那一滴水里有来来往往的路。\n我只来得及记下一条。',
  tide:'我挑了一条鱼，看它游了很久。\n它一转身，海就亮了一下。',
  fungi:'从小伞底下望出去，\n落在苔藓上的孢子有点像雪。',
  firefly:'灯里有只认路的小东西。\n它飞了一圈，把光带了回来。',
  window:'推开窗，认一认那只海鸥。\n它的脚上有一圈蓝。',
  desk:'我把灯留在了书桌上。\n等雨停，你来一趟吧。'
};
function message(visited,key,extra){
  const full=visited.length===order.length;
  if(full&&extra)return extra;
  const text=full?'七枚邮戳，刚好排满一行。\n最小的那点光，已经飞回了灯里。':lines[key]||lines[visited.at(-1)]||lines.desk;
  return text+'\n\n　　　　　　　　　守塔人'
}
function blank(width){
  const n=el('canvas','postcard');n.width=width;n.height=width*2/3;
  return n
}
export function postOffice(opts){
  const {s,m,cache,stamped,current,show,stamp,sound}=opts;
  let view=1,choice='',draft=opts.memo?.text??null,version=0,temporary=null,latest,job=0;
  const entries=new Map();
  const discard=()=>{
    if(temporary){temporary.width=temporary.height=1;temporary=null}
  };
  function leave(){
    version++;entries.clear();discard();
    cancelAnimationFrame(job);job=0
  }
  function open(container){
    const id=++version;
    let busy=false,writing=false;
    const {ink}=m,visited=[...stamped];
    const when=Number.isFinite(stamp)?stamp:Date.now();
    const date=day(when);
    const album=div('editor'),panel=div('viewcard'),aside=div('write');
    const c=blank(1494);
    let base;
    const flip=button('翻面',()=>change(1-view),'flip','paper-link');
    const front=button('照片',()=>change(0),'','paper-link');
    const back=button('背面',()=>change(1),'','paper-link');
    const strip=div('postnav');
    panel.append(c,strip);
    const tools=div('row');tools.append(front,back);
    strip.append(tools,flip);
    const caption=el('label','caption','照片来源');
    const from=el('select','pick');from.id='ds-photo';caption.htmlFor=from.id;
    const letter=el('textarea','letter');
    const txt=el('label','caption','写几句话');letter.id='ds-letter';txt.htmlFor=letter.id;
    letter.rows=5;letter.maxLength=4096;letter.setAttribute('autocomplete','off');letter.setAttribute('autocorrect','off');letter.spellcheck=false;
    letter.placeholder='写给你的下一次来访';
    const extra=el('p','explain','只在这次观察中暂存。下载后才会留下副本，不会寄出。');
    const status=el('p','feedback','');status.setAttribute('role','status');
    const png=button('存背面',()=>save(false),'download','paper-link');
    const pdf=button('双面 PDF',()=>save(true),'stamp','dark');
    const row=div('row');row.append(png,pdf);
    const collect=button('看邮戳',()=>show('collection'),'page','paper-link');
    tools.append(collect);
    aside.append(caption,from,txt,letter,status,row,extra);
    const key=ink.station;
    const selected=opts.picked?.();
    if(selected)entries.set('current',selected);
    else if(key!=='post'||!cache.size)entries.set('current',{
      key,caption:key==='desk'?title:closer(s,ink),sky:ink.sky
    });
    const recent=cache.get('photo');
    if(recent)entries.set('photo',recent);
    for(const item of cache.values()){
      if(item.key==='photo'||item.key===key&&entries.has('current'))continue;
      entries.set(item.key,item)
    }
    if(key==='post'&&entries.size===0)entries.set('current',{key,caption:headings[key],sky:ink.sky});
    for(const [id,item] of entries){
      const word=id==='current'?'此刻':id==='photo'?'刚拍的照片':appNames[id]||(id==='desk'?'全景':headings[id])||'取景';
      const option=el('option','',word+'　·　'+item.caption);
      option.value=id;from.append(option)
    }
    // Reopening in the same room preserves the edited text. A different
    // viewpoint starts from that viewpoint, never an earlier visitor.
    if(!choice||!entries.has(choice)||key!==latest)choice=entries.keys().next().value;
    if(recent&&key==='post'&&draft===null)choice='photo';
    latest=key;from.value=choice;
    letter.value=draft??message(visited,key,opts.letter||winter(ink.record||opts.memo?.record,when));
    c.setAttribute('role','img');
    album.append(panel,aside);container.append(album);
    const valid=()=>id===version;
    function data(){
      const entry=entries.get(choice);
      if(!entry.img&&!temporary)temporary=current(2688);
      return {visited,date,text:letter.value,img:entry.img||temporary,station:entry.station||entry.key,
        caption:entry.caption,sky:entry.sky||ink.sky}
    }
    function change(side){
      if(!valid()||busy)return;
      if(view!==side)sound.play('leaf',.02,1.31,.614);
      view=side;
      render()
    }
    function options(){
      pressed(front,view===0);pressed(back,view===1);
      const which=view?'背面':'照片';
      c.setAttribute('aria-label','明信片'+which+'，'+visited.length+' 枚邮戳');
      label(png,'保存'+which+'为 PNG');
      replace(png.querySelector('span'),'存'+which);
      from.disabled=letter.disabled=flip.disabled=front.disabled=back.disabled=busy;
      png.disabled=pdf.disabled=busy
    }
    function render(){
      if(!valid()||busy||writing)return;
      options();
      try{
        const g=c.getContext('2d',{alpha:false});
        if(!view)card(g,0,data());
        const lines=layout(g,letter.value);
        if(view){
          if(!base){
            base=blank(c.width);
            card(base.getContext('2d',{alpha:false}),1,{visited,date,text:''})
          }
          inkPreview(g,base,lines)
        }
        status.textContent='6 × 4 英寸　·　'+visited.length+' 枚邮戳';
        status.classList.remove('ds-warn')
      }catch(e){
        status.classList.add('ds-warn');
        status.textContent=e.message.startsWith('字写')?e.message:'这张图暂时印不出来。请换一个画面。';
        png.disabled=!!view||!e.message.startsWith('字写');pdf.disabled=true
      }
    }
    async function save(double){
      if(busy||!valid())return;
      busy=true;options();
      status.classList.remove('ds-warn');
      status.textContent='正在压印…';
      let sheet;
      try{
        await tick();
        if(!valid())return;
        sheet=blank(3000);
        const g=sheet.getContext('2d',{alpha:false});
        const form=double||!view?data():{visited,date,text:letter.value};
        const title='栖岛明信片-'+date;
        if(double){
          const pdf=volume('postcard');
          for(const side of [0,1]){
            const glyphs=card(g,side,form);
            await pdf.add(sheet,glyphs);
            if(!valid())return
          }
          dispatch(pdf.finish(),title+'.pdf')
        }else{
          card(g,view,form);
          await storePicture(sheet,title+(view?'-背面':'-正面'))
        }
        if(!valid())return;
        sound.play('seal');
        status.textContent=double?'两面已装订。打印请选短边翻转。':'已保存这一面 · 3000 × 2000'
      }catch{
        if(!valid())return;
        status.textContent='这次没印好，换张照片或稍后重试。';
        status.classList.add('ds-warn')
      }finally{
        if(sheet)sheet.width=sheet.height=1;
        busy=false;if(valid())options()
      }
    }
    from.onchange=()=>{choice=from.value;change(0)};
    const edit=()=>{
      draft=letter.value;
      if(opts.memo)opts.memo.text=draft;
      if(writing)return;
      cancelAnimationFrame(job);
      job=requestAnimationFrame(()=>change(1))
    };
    letter.oncompositionstart=()=>writing=true;
    letter.oncompositionend=()=>{writing=false;edit()};
    letter.oninput=edit;
    render()
  }
  return {open,leave,destroy:leave}
}
