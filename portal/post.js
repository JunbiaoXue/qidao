/* A private, in-memory table for arranging the station's visible stamps.
 * No edition, customization, or visitor information is posted to the server. */
globalThis.QiPost=(()=>{
  'use strict';
  const E=QiEdition,F=QiFilm;
  function node(tag,cls='',text){
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(text!=null)el.textContent=text;
    return el;
  }
  function button(text,act,cls='',glyph=null,hidden=false){
    const b=node('button',cls);b.type='button';
    if(glyph)b.append(F.glyph(glyph));
    if(hidden){b.title=text;b.setAttribute('aria-label',text)}else b.append(node('span','',text));
    b.onclick=act;
    return b;
  }
  const pad=i=>('0'+i).slice(-2);
  const name=(meta,id)=>['栖岛',id,F.iso(meta.time),F.at(meta.time).replace(':','')].join('-');
  const caption=(item,meta)=>item.frame?F.label(E.stampOf(item.frame))+' 的'+item.title+'，'+
    E.description(item.id,item.frame.m):F.label(meta.time)+'，灯塔湾木刻插画';
  const mark=(item,meta)=>item.stamped?E.mark(item.base,item.frame?E.stampOf(item.frame):meta.time,item.point,item.tint):item.base;
  function crossing(env) {
    const {stamp,album}=env,year=Number(F.iso(stamp).slice(0,4));
    for(const y of [year,year-1]){
      const t=E.midnight(y);
      if(t<=stamp&&album.some(w=>w.start<t&&w.end>=t))return y;
    }
  }
  function render(box,env,pick,part){
    const {route,stamp,names,notice}=env;
    const cameras=env.album.filter(w=>Object.hasOwn(E.faces,w.id)&&names[w.id]);
    const page=node('section','pt-counter');
    const bar=node('div','pt-bar');
    const leave=route('回到栖岛','#','pt-back');leave.prepend(F.glyph('back',17));
    const tabs=node('div','pt-tabs');
    tabs.setAttribute('role','group');tabs.setAttribute('aria-label','选择版次');
    const save=button('保存整版',download,'pt-action','save');
    bar.append(leave,node('h1','','栖岛邮局'),tabs,save);
    const panel=node('div','pt-sleeve'),grid=node('div','pt-grid');
    const head=node('div','pt-print'),headline=node('h2'),issue=node('span','pt-id');
    const title=node('div'),time=node('time');
    title.append(issue,headline);
    const timer=node('div','pt-dated');timer.append(time,node('span','','上海时间'));
    head.append(title,timer);
    const main=node('div','pt-proof');
    const status=node('div','pt-status');
    status.setAttribute('role','status');status.setAttribute('aria-live','polite');
    const foot=node('div','pt-foot');
    const nav=node('div','pt-nav');
    foot.append(status,nav);
    const detail=node('div','pt-note');
    const retry=button('重试',()=>load(ed,true),'pt-retry');
    panel.append(head,main,detail);
    page.append(bar,panel,foot);box.append(page);
    const stop=new AbortController(),{signal}=stop;
    const editions=new Map();
    let ed=E.select(pick,part,env),bundle=null,progress=0,busy=false;
    const special=ed.year||crossing(env),now=E.select('',null,env);
    const buttons=new Map();
    function tab(title,d){
      const b=button(title,()=>{
        if(ed.key===d.key)return;
        history.replaceState(history.state,'','#post/'+d.key);
        load(d);
      },'pt-tab');
      buttons.set(d.key,b);tabs.append(b);
    }
    if(special) {
      tab('岁末',E.edition(stamp,special,true));
      if(E.midnight(special)<=stamp)tab('元日',E.edition(stamp,special));
    }
    if(!ed.year&&ed.from!==now.from)tab(F.short(ed.from),ed);
    tab('最近一版',now);
    tabs.hidden=tabs.children.length<2;
    const zoom=node('dialog','pt-loupe'),extent=node('div','pt-pair');
    const close=button('收起放大镜',()=>zoom.close(),'pt-end','close',true);
    zoom.append(extent,close);page.append(zoom);
    zoom.setAttribute('aria-label','放大看邮票');
    zoom.addEventListener('click',event=>{if(event.target===zoom)zoom.close()});
    const sizer=node('canvas','pt-transparency');
    const slide=node('div','pt-slide');
    const forward=button('下一枚',()=>step(1),'pt-end','right',true);
    const back=button('上一枚',()=>step(-1),'pt-end','left',true);
    const controls=node('div','pt-tools');
    const serial=node('span','pt-num'),subject=node('h2'),desc=node('div','pt-tags');
    const intro=node('p','pt-intro'),gallery=node('div','pt-glass'),actions=node('div','pt-actions');
    const imprint=button('盖上邮戳',()=>ink(),'pt-ink');
    const take=button('保存单枚',()=>single(),'pt-action','save');
    const flip=button('看跨年双联',()=>paired(),'pt-chip','compare');
    const round=node('div','pt-cycle');
    round.append(back,serial,forward,flip);
    const frame=node('div','pt-zoomed');frame.append(sizer);
    const inks=node('div','pt-inks'),tip=node('small','pt-tip','轻点票面，选个位置盖戳。');
    slide.append(frame,round);
    controls.append(node('span','pt-id','栖岛  /  纪念邮票'),subject,intro,desc,gallery,inks,actions);
    inks.setAttribute('role','group');inks.setAttribute('aria-label','邮戳颜色');
    const colors=new Map();
    for(const [value,tone,pigment] of [['linen','米白','#fff8dc'],['vermilion','朱砂','#dc4e32'],['indigo','靛蓝','#16395c']]){
      const swatch=button(tone+'邮戳',()=>{if(!active){current().tint=value;ink(true)}},'pt-swatch',null,true);
      swatch.style.setProperty('--pigment',pigment);colors.set(value,swatch);inks.append(swatch);
    }
    inks.append(tip);
    sizer.addEventListener('click',e=>{
      if(active||!zoom.open||dual)return;
      const {left,top,width,height}=sizer.getBoundingClientRect();
      if(width<=0||height<=0)return;
      current().point={x:864*(e.clientX-left)/width,y:648*(e.clientY-top)/height};
      ink(true);
    });
    sizer.title='在这里盖上邮戳';
    const partners=new Map();
    actions.append(imprint,take);
    extent.append(slide,controls);
    let chosen=0,active=false,source=null,dual=null;
    const current=()=>bundle.items[chosen];
    function step(k){
      if(!active)show((chosen+k+bundle.items.length)%bundle.items.length)
    }
    zoom.addEventListener('keydown',e=>{
      if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();step(e.key==='ArrowLeft'?-1:1)
      }
    });
    zoom.addEventListener('close',()=>{
      dual=null;sizer.width=1;sizer.height=1;
      if(source?.isConnected&&!signal.aborted)source.focus({preventScroll:true});
    });
    function lock(state){
      active=state;
      for(const el of [back,forward,...gallery.children,take,imprint,flip,...colors.values()])el.disabled=state;
      save.disabled=state||busy||!bundle?.complete;
      sizer.setAttribute('aria-busy',String(state));
    }
    function mount(item){
      const canvas=item.canvas=mark(item,bundle.meta);
      canvas.setAttribute('aria-hidden','true');
      item.button.replaceChildren(canvas);
      item.button.setAttribute('aria-label','放大'+caption(item,bundle.meta));
    }
    function line(item){
      const {frame:f}=item,when=f?E.stampOf(f):bundle.meta.time;
      return F.label(when)+(f?(f.m.checkpoint?'　浅湾存档':'　模拟留影'):'　灯塔湾木刻');
    }
    function display(item){
      intro.textContent=line(item);
      dual=null;flip.hidden=!bundle.meta.year||E.midnight(bundle.meta.year)>stamp;
      flip.setAttribute('aria-pressed','false');flip.lastChild.textContent='看跨年双联';
      take.lastChild.textContent='保存单枚';imprint.hidden=inks.hidden=false;
      gallery.hidden=!item.frame;desc.hidden=false;
      sizer.classList.remove('pt-two');sizer.title='在这里盖上邮戳';
      for(const [v,b] of colors)b.setAttribute('aria-pressed',String(v===(item.tint||'linen')));
      const {canvas}=item;
      sizer.width=canvas.width;sizer.height=canvas.height;
      sizer.getContext('2d').drawImage(canvas,0,0);
      sizer.setAttribute('role','img');sizer.setAttribute('aria-label',caption(item,bundle.meta));
      imprint.setAttribute('aria-pressed',String(!!item.stamped));
      imprint.firstChild.textContent=item.stamped?'去掉邮戳':'盖上邮戳';
      for(const child of gallery.children)child.setAttribute('aria-pressed',String(child.dataset.angle===item.view));
    }
    function ink(force=false){
      if(active||dual)return;
      const item=current();item.stamped=force||!item.stamped;
      mount(item);display(item);
      if(item.stamped&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        sizer.animate?.([{transform:'scale(.984)'},{transform:'scale(1.005)',offset:.46},{transform:'scale(1)'}],{duration:205,easing:'ease-out'});
      }
    }
    // Make a second, independent impression with the same angle and cancellation.
    // Switching between the two sheets does not erase custom work on either.
    async function paired(){
      if(active)return;
      if(dual){show(chosen);return}
      const a=current(),original=bundle;
      const other=E.edition(stamp,ed.year,!ed.eve);
      const key=other.key;
      lock(true);flip.lastChild.textContent='正在配对…';
      const left=()=>signal.aborted||bundle!==original||!zoom.open;
      try{
        const partner=editions.get(key)||partners.get(key)||await collect(other);
        if(left())return;
        if(partner)partners.set(key,partner);
        const b=partner?.items.find(v=>v.id===a.id);
        if(!b||b.frame&&!E.views(b.id,b.frame).some(([k])=>k===a.view)){
          intro.textContent='另一版没有同角度的留影。换个角度或试试别的邮票。';return;
        }
        const base=b.base&&a.view===b.view?b.base:await E.expose(b,partner.meta,a.view,false);
        if(left())return;
        const second={...b,base,view:a.view,tint:a.tint,point:a.point,stamped:a.stamped,time:partner.meta.time};
        second.canvas=mark(second,partner.meta);
        const first={...a,time:bundle.meta.time};
        const pair=ed.eve?[first,second]:[second,first];
        dual=E.twin(...pair);
        sizer.width=dual.width;sizer.height=dual.height;
        sizer.getContext('2d').drawImage(dual,0,0);
        sizer.setAttribute('aria-label',pair.map(item=>caption(item,{time:item.time})).join('。'));
        sizer.classList.add('pt-two');sizer.title='跨年双联';
        imprint.hidden=inks.hidden=gallery.hidden=desc.hidden=true;
        take.lastChild.textContent='保存双联';flip.setAttribute('aria-pressed','true');
        const dates=pair.map(v=>v.frame?E.stampOf(v.frame):v.time);
        intro.textContent=pair.map((v,i)=>F.short(dates[i])+(v.frame?'，'+E.description(v.id,v.frame.m):'，灯塔湾木刻')).join('。')+'。';
      }catch{
        if(!left())intro.textContent='暂时没能读出另一张留影，可以重试。';
      }finally{
        if(!signal.aborted&&bundle===original){
          flip.lastChild.textContent=dual?'回到单枚':'看跨年双联';lock(false);
        }
      }
    }
    async function change(item,key){
      if(active||item.view===key)return;
      const old=bundle;lock(true);
      try{
        const next=await E.expose(item,old.meta,key,false);
        if(signal.aborted||old!==bundle)return;
        item.view=key;item.base=next;mount(item);
        if(zoom.open&&current()===item)display(item);
      }catch{
        if(!signal.aborted&&old===bundle)intro.textContent='这个角度没有显影。再点一次试试。';
      }finally{if(!signal.aborted&&old===bundle)lock(false)}
    }
    function show(i){
      if(active||!bundle?.complete)return;
      chosen=i;
      const item=current(),f=item.frame;
      if(!zoom.open)source=item.button;
      subject.textContent=item.title;
      serial.textContent=pad(i+1)+'　/　'+pad(bundle.items.length);
      gallery.replaceChildren();desc.replaceChildren();
      if(f) {
        for(const [tag,value] of QiLetters.readings(item.id,f.m)){
          const p=node('span');p.append(node('small','',tag),node('b','',value));desc.append(p);
        }
        for(const [key,label] of E.views(item.id,f)){
          const a=button(label,()=>change(item,key),'pt-chip');
          a.dataset.angle=key;gallery.append(a);
        }
      } else {
        desc.append(node('p','',bundle.meta.year?'新年零点，灯塔还亮着。这一页是'+bundle.meta.title+'。':
          '在放映室选一张留影，就能把岛上同一时刻的照片印在一版邮票上。'));
      }
      gallery.hidden=!f;
      display(item);
      if(!zoom.open)zoom.showModal();
    }
    async function single(){
      if(active)return;
      const item=current();lock(true);
      try{await F.download(dual||item.canvas,dual?'栖岛-'+item.title+'-'+ed.year+'跨年双联':name(bundle.meta,item.title))}
      catch{if(!signal.aborted)intro.textContent='保存失败，请再试一次。'}
      finally{lock(false)}
    }
    async function download(){
      if(save.disabled||!bundle?.complete)return;
      busy=true;save.disabled=true;
      const ref=bundle;save.lastChild.textContent='印制中…';
      try{
        const out=E.sheet(ref.items,ref.meta);
        await F.download(out,name(ref.meta,'纪念邮票'));
        if(!signal.aborted&&ref===bundle)notice('已生成 '+out.width+' × '+out.height+' 的整版邮票。');
      }catch{
        if(!signal.aborted)notice('这次没有印好。请稍后再试。')
      }finally{
        busy=false;save.lastChild.textContent='保存整版';save.disabled=active||!bundle?.complete;
      }
    }
    async function collect(spec){
      const entries=await Promise.all(cameras.map(async({id})=>{
        const data=await F.request(id,spec.from,spec.to,2,signal);
        const frame=data.frames[0];
        return {id,title:names[id],frame};
      }));
      return E.arrange(entries,spec);
    }
    function complete(){
      const {items,meta}=bundle;
      time.textContent=F.label(meta.time);
      const details=items.length+' 枚  ·  点开邮票，换个角度或盖上邮戳。';
      const gaps=cameras.filter(w=>!items.some(item=>item.id===w.id)).map(w=>names[w.id]);
      detail.replaceChildren(node('span','',details));
      if(gaps.length)detail.append(node('span','','缺片　'+gaps.join('、')));
      status.textContent='每十分钟一版，票面注明各自的留影时间。';
      if(gaps.length&&ed.to===stamp)status.append(retry);
      save.disabled=busy||active;
    }
    async function load(spec,force=false){
      const n=++progress;
      const gone=()=>signal.aborted||n!==progress;
      if(zoom.open)zoom.close();
      ed=spec;bundle=null;active=false;save.disabled=true;
      for(const [k,b] of buttons)b.setAttribute('aria-pressed',String(k===spec.key));
      panel.classList.toggle('eve',spec.eve);
      issue.textContent=spec.year?'跨年双联　/　'+(spec.eve?'壹':'贰'):'栖岛　/　留影小版';
      headline.textContent=spec.title;time.textContent=F.label(spec.from);
      grid.replaceChildren();main.replaceChildren(grid);
      detail.textContent='正在核对留影时间…';status.replaceChildren();
      nav.replaceChildren(route('读岛信',spec.year?'#letter/'+spec.year:'#letter'),route('选一张留影','#film'));
      if(spec.year&&QiTrace.newYear(spec.year,cameras))nav.prepend(route('零点的萤火','#flash/'+spec.year));
      try{
        const data=(!force&&editions.get(spec.key))||await collect(spec);
        if(gone())return;
        if(!data){
          main.append(node('p','pt-none','这个时段没有留影。'));
          detail.textContent='换个时刻，看看另一版。';status.append(retry);return;
        }
        bundle=data;
        const {items,meta}=bundle;
        time.textContent=F.label(meta.time);
        const cols=items.length>6?4:items.length>4?3:2;
        grid.style.setProperty('--cols',cols);
        for(const item of items) {
          const b=item.button=button(item.title,()=>show(item.no-1),'pt-ticket');
          b.disabled=true;b.style.setProperty('--i',item.no);
          grid.append(b);
        }
        for(const item of items){
          if(gone())return;
          if(!item.base){
            detail.textContent='显影中　'+item.title+'　'+pad(item.no)+' / '+pad(items.length);
            const image=await E.expose(item,meta,item.view,false);
            if(gone())return;
            item.base=image;item.stamped=item.id==='lamp';
          }
          mount(item);
        }
        for(const item of items)item.button.disabled=false;
        bundle.complete=true;editions.set(spec.key,bundle);
        complete();
      }catch{
        if(gone())return;
        bundle=null;grid.replaceChildren();detail.textContent='有邮票未能显影。';status.append(retry);
      }
    }
    load(ed);
    return ()=>{
      stop.abort();editions.clear();partners.clear();if(zoom.open)zoom.close();bundle=dual=null;
    };
  }
  return {crossing,render};
})();
