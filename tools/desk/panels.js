import {title,headings,hints,closer,detail,voyage,capeSky} from './guide.js';
import {el,div,span,button,anchor,icon,pressed,label} from './kit.js';
import {postOffice} from './postoffice.js';


export function panels(root,opts){
  const {s,m,list,names,home,hooks,stamped,activity,qualityMode,choice,listen}=opts;
  const sheet=el('dialog','folio'),top=div('row'),head=el('h2','folio-title');
  const content=div('content');
  const dismiss=button('合上',close,'close','bare',true,21);
  sheet.setAttribute('aria-labelledby','ds-folio');head.id='ds-folio';
  top.append(head,dismiss);sheet.append(top,content);root.append(sheet);
  let current='',dead=false;
  const isOpen=()=>sheet.open;
  const office=postOffice({...opts,show,close});
  function close(){
    if(sheet.open)sheet.close()
  }
  function after(){
    if(dead||sheet.open)return;
    office.leave();
    current='';
    content.replaceChildren();activity()
  }
  listen(sheet,'close',after);
  listen(sheet,'click',e=>{
    if(e.target!==sheet)return;
    const r=sheet.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom)close()
  });
  const exit=fn=>()=>{close();fn()};
  const buttonRow=(...items)=>{
    const row=div('row');
    for(const item of items)if(item)row.append(item);
    content.append(row);
    return row
  };
  const note=(words,style='text')=>content.append(el('p',style,words));
  function inventory(choose){
    const options=div('inventory');content.append(options);
    const keys=choose?[...list,'window','post']:list;
    if(!choose)note(stamped.size?'每件物品留下一枚邮戳，按到访顺序盖在明信片上。':'走近一件物品，就能留下它的邮戳。');
    for(const id of keys){
      const b=button(headings[id],exit(()=>hooks.arrive(id)),id,'specimen',true,28);
      label(b,headings[id]+(names[id]?' · '+names[id]:''));
      const writing=div('writing');
      writing.append(el('strong','',headings[id]+'　'+(names[id]||'')),span(opts.gallery?'翻看照片':hints[id]));
      if(stamped.has(id)){
        b.classList.add('ds-kept');
        b.append(writing,icon('stamp',19))
      }else b.append(writing,icon('next',16));
      options.append(b)
    }
    if(!choose)buttonRow(button('写一张明信片',()=>show('write'),'pen','dark'))
  }
  function links(){
    if(!home)return;
    const row=buttonRow();
    for(const [title,to] of voyage(s,m.ink))row.append(anchor(title,to,'new','paper-link'))
  }
  function help(){
    note('这间小屋在灯塔岬上。点亮点或物件走近。桌上的演示独立计时，不会改变岛上正在生长的世界。');
    buttonRow(button('物件目录',()=>show('list'),'page','dark'),button('本次邮戳',()=>show('collection'),'stamp','paper-link'),
      button('明信片',()=>show('write'),'post','paper-link'));
    const mode=el('h3','sect','画质');content.append(mode);
    const items=buttonRow();
    const bits=new Map();
    const apply=()=>{for(const [k,x] of bits)pressed(x,k===choice())};
    for(const [k,name] of [['auto','自动'],['fine','细致'],['light','轻盈']]){
      const x=button(name,()=>{qualityMode(k);apply()},'','paper-link');
      bits.set(k,x);items.append(x)
    }
    apply();
    note('点相机单独渲染大图。画面最长边最高 3840 像素，不会拍进按钮。','explain');
    const small=buttonRow();
    small.append(button(m.ink.lit?'关台灯':'开台灯',exit(()=>hooks.arrive('lamp')),'bulb','paper-link'),
      button('隐藏界面',exit(hooks.quiet),'eye','paper-link'));
    if(document.fullscreenEnabled)small.append(button(document.fullscreenElement?'退出全屏':'全屏',exit(hooks.full),'full','paper-link'));
    content.append(el('h3','sect','手势和按键'));
    note('窄屏可左右滑动桌面。走近后，用滚轮或双指缩放，放大再拖动取景。切到雾窗就能用手指写字。');
    const dl=el('dl','shortcuts');
    for(const [command,what] of [
      ['← →','换物件或移动座位'],['↑ ↓  0','放大、缩小、复位'],['空格','暂停或继续'],['回车','摆弄物件'],
      ['G  P','目录、明信片'],['C  H','拍照、隐藏界面'],['L  M','拉灯、声音'],['Esc','放回原处或返回']
    ])dl.append(el('dt','',command),el('dd','',what));
    content.append(dl);
    note('声音默认关闭。海浪、雨声和物件拟音由 Sound 生成并剪辑混音。','explain');
    buttonRow(button('看照片版',exit(hooks.album),'page','paper-link'));
    if(home)buttonRow(anchor('走出小屋','#cape/house/'+capeSky[m.ink.sky],'house','paper-link'),anchor('返回栖岛','#','back','paper-link'))
  }
  function show(view){
    if(dead)return;
    if(current==='write')office.leave();
    current=view;
    sheet.dataset.page=view;
    const i=m.ink;
    const heading={help:'在书桌前',list:'物件目录',notes:headings[i.station],collection:'这一程的邮戳',write:'栖岛邮局'};
    head.textContent=heading[view];
    content.replaceChildren();
    if(view==='help')help();
    else if(view==='notes'){
      content.append(el('h3','study',closer(s,i)));
      note(detail(s,i));
      links();
      note('手里的模型可以任意摆弄。切换速度、天气或放大观察都只在书桌上生效。','explain');
      buttonRow(button('物件目录',()=>show('list'),'page','paper-link'),button('做张明信片',()=>show('write'),'post','paper-link'))
    }else if(view==='write')office.open(content);
    else inventory(view==='list');
    if(!sheet.open)sheet.showModal();
    sheet.scrollTop=0;
    dismiss.focus({preventScroll:true});
    activity()
  }
  function destroy(){dead=true;office.destroy();close();sheet.remove()}
  return {isOpen,show,close,destroy}
}
