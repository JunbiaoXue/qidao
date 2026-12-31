/* The writing desk belongs to the portal, not to an individual world. */
window.QiLeaves=(()=>{
  'use strict';
  const F=QiFilm,P=QiPress,{tags,badge}=QiBinding,I=QiInk;
  const make=(tag,cls,text)=>{
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(text!=null)el.textContent=text;
    return el
  };
  const button=(label,cls,action,icon,only=false)=>{
    const b=make('button',cls);
    b.type='button';b.onclick=action;
    if(icon)b.append(I.icon(icon));
    if(!only)b.append(make('span','',label));
    if(only){b.title=label;b.setAttribute('aria-label',label)}
    return b
  };
  function surface(w,h,cls=''){
    const c=make('canvas',cls);c.width=w;c.height=h;return c
  }
  const root=()=>document.fullscreenElement||document.getElementById('home');
  const errors={exists:'这张留影已夹进手记。',faded:'原始留影已经归档，无法再收入。',full:'手记已满。清理废纸篓或移出旧页后再试。',
    changed:'这页已在别处改动。请先保存一份副本，再打开新版。',missing:'找不到这一页，或它所在的世界暂时隐藏了。',
    account:'已切换账号。请先存下副本，切回原账号再试。',auth:'登录已过期。请先存下副本，再重新登录。',
    form:'检查一下标题、文字和图画的长度。',large:'这册手记太厚了，请用筛选分几次导出。'};
  const explain=(e,note='这次没有连上，请稍后再试。')=>Object.hasOwn(errors,e.message)?errors[e.message]:note;
  async function request(suffix,signal,data){
    const timeout=AbortSignal.timeout(18000);
    const headers={'X-Qi-Writer':encodeURIComponent(document.getElementById('name').textContent)};
    const options={headers,cache:'no-store',signal:signal?AbortSignal.any([signal,timeout]):timeout};
    if(data){
      headers['Content-Type']='application/json';headers['X-Portal']='1';
      Object.assign(options,{method:'POST',body:JSON.stringify(data)});
    }
    const r=await fetch('/api/island/notebook'+suffix,options);
    if(!r.ok){
      if(r.status===401)throw Error('auth');
      const reply=await r.json().catch(()=>({}));
      throw Object.assign(Error(reply?.reason||(r.status===404?'missing':'offline')),{reply})
    }
    return r.json()
  }
  const list=(signal,brief=false)=>request(brief?'?index=1':'',signal);
  const read=(id,signal)=>request('?id='+encodeURIComponent(id),signal);
  const write=(data,signal)=>request('',signal,data);
  async function source(app,stamp,signal){
    const {frames}=await F.request(app,stamp,stamp,2,signal);
    const f=frames[0];if(f?.stamp!==stamp)throw Error('faded');return f
  }
  async function photo(item,frame,signal,width=1600){
    const c=surface(width,width*9/16);
    const img=await QiPlates.still(item.app,frame,c.width,c.height,item.perspective);
    if(signal?.aborted){img.close?.();signal.throwIfAborted()}
    QiPlates.copy(img,c);
    return c
  }
  function dial(cls,title){
    const box=make('dialog','nb-dialog '+cls);box.setAttribute('aria-label',title);root().append(box);
    box.addEventListener('close',()=>box.remove(),{once:true});
    return box
  }
  function question(title,detail,ok,cancel='取消',risk=false){
    return new Promise(resolve=>{
      const box=dial('nb-ask',title),buttons=make('div','nb-actions');
      buttons.append(button(cancel,'nb-btn',()=>box.close('no')),button(ok,'nb-btn '+(risk?'nb-danger':'nb-prime'),()=>box.close('yes')));
      box.append(make('h2','',title),make('p','',detail),buttons);
      box.addEventListener('close',()=>resolve(box.returnValue==='yes'),{once:true});box.showModal()
    })
  }
  function flash(label,id){
    document.querySelector('.nb-tip')?.remove();
    const tip=make('div','nb-tip',label);tip.setAttribute('role','status');
    if(id){
      const a=make('a','','翻开手记');a.href='#notes/'+id;a.append(I.icon('right',16));a.onclick=()=>tip.remove();tip.append(a);
    }
    root().append(tip);
    setTimeout(()=>tip.remove(),4800)
  }
  function stats(id,m){
    const readings=make('dl','nb-stats');
    for(const [key,text]of QiLetters.readings(id,m)){
      const row=make('div');
      row.append(make('dt','',key),make('dd','',text));readings.append(row);
    }
    return readings
  }
  function imprint(tag,width=156){
    const mark=surface(width,width,'nb-mark');mark.setAttribute('aria-hidden','true');
    badge(mark.getContext('2d'),tag,width/2,width/2,width);
    return mark
  }
  function download(blob,name){
    const url=URL.createObjectURL(blob),a=make('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  async function print(items,names,reader=(it,s)=>read(it.id,s)){
    const stop=new AbortController(),box=dial('nb-ask','装订手记');
    const meter=make('progress'),line=make('p','','正在烫印封面…');
    meter.max=items.length;meter.value=0;meter.setAttribute('aria-label','装订进度');
    const buttons=make('div','nb-actions');
    buttons.append(button('取消','nb-btn',()=>box.close()));
    box.append(make('h2','','装订手记'),line,meter,buttons);
    box.onclose=()=>stop.abort();box.showModal();
    try{
      await new Promise(fn=>requestAnimationFrame(()=>requestAnimationFrame(fn)));
      const book=await P.print(items,names,reader,(i,total)=>{
        meter.value=i;line.textContent='正在排印第 '+(i+1)+' 则，共 '+total+' 则。'
      },stop.signal);
      if(!box.open)return;
      meter.value=items.length;line.textContent='已经装订好 '+items.length+' 则手记。';
      const span=F.iso(Math.max(...items.map(it=>it.stamp)));
      download(book,'栖岛-自然手记-'+span+'.pdf');
      box.close();
    }catch(e){
      if(!box.open)return;
      line.textContent=explain(e,'这次没能装订好。请稍后再试。');
      meter.remove();buttons.replaceChildren(button('知道了','nb-btn',()=>box.close()))
    }
  }
  async function saveImage(data,name,picture,b,fail=flash) {
    b.disabled=true;
    try{await F.download(P.card(data,name,picture),'栖岛-'+name+'-'+F.iso(data.item.stamp)+'-标注')}
    catch{fail('图片保存失败，可以稍后再试。')}
    finally{b.disabled=false}
  }
  async function compose(env,app,frameOrStamp,perspective,done,existing){
    if(document.querySelector('.nb-editor[open]'))return;
    const ctrl=new AbortController(),{signal}=ctrl,title='写手记';
    const box=dial('nb-editor',title),close=button('关闭手记','nb-x',leave,'close',true);
    const head=make('div','nb-top'),intro=make('div','nb-brand');
    intro.append(I.icon('note',21),make('h2','','自然手记'));
    const privateMark=make('span','nb-private','仅自己可见');privateMark.prepend(I.icon('lock',15));
    head.append(intro,privateMark,close);
    const wait=make('div','nb-wait','正把照片夹进手记…');wait.setAttribute('role','status');
    box.append(head,wait);box.showModal();
    let diff=false,locked=false,leaving=false,check=()=>{};
    function protect(event){if(diff){event.preventDefault();event.returnValue=''}}
    async function leave(){
      if(locked||leaving)return;
      leaving=true;
      if(!diff||await question('放下这页手记？','还没保存的字和标记会丢失。','放弃修改','继续写',true))box.close();
      leaving=false
    }
    box.oncancel=e=>{e.preventDefault();leave()};
    box.onclose=()=>ctrl.abort();
    window.addEventListener('beforeunload',protect,{signal});
    let item=existing?.item,frame=existing?.frame,bounds;
    const stamp=typeof frameOrStamp==='number'?frameOrStamp:frameOrStamp.stamp;
    try{
      const data=await list(signal,true);
      bounds=data.bounds;
      if(!item){
        const prior=data.items.find(it=>it.stamp===stamp&&it.app===app&&it.perspective===perspective);
        if(prior){
          if(prior.retired){
            const yes=await question('这页还在废纸篓里','恢复后，可以接着上次的标记和文字继续写。','恢复手记');
            if(!yes){box.close();return}
            await write({op:'restore',id:prior.id,revision:prior.revision},signal)
          }
          ({item,frame}=await read(prior.id,signal))
        }else{
          frame=typeof frameOrStamp==='number'?await source(app,stamp,signal):frameOrStamp;
          item={app,stamp,perspective,title:'',body:'',tag:'',strokes:[]}
        }
      }
      if(item.retired)throw Error('changed');
      const image=await photo(item,frame,signal);
      if(signal.aborted)return;
      const desk=make('div','nb-desk'),left=make('section','nb-board'),right=make('section','nb-paper');
      left.setAttribute('aria-label','照片和笔迹');right.setAttribute('aria-label','手记正文');
      const description=F.describe(app,frame.m);
      const info=make('div','nb-line');
      info.append(make('b','',P.heading(item,env.names[app])),make('time','',F.label(P.time(item,frame))));
      const mount=make('div','nb-mat'),layer=surface(1600,900,'nb-layer');
      image.setAttribute('role','img');image.setAttribute('aria-label',description.title);mount.append(image,layer);
      const tools=make('div','nb-tools');
      tools.setAttribute('role','group');tools.setAttribute('aria-label','标注工具');
      const note=make('p','nb-hint','在照片上拖动来标记。再点一下当前工具，就能放下笔。');
      left.append(info,mount,tools,note,stats(app,frame.m));
      const what=make('label','nb-label','标题'),heading=make('input','nb-title');
      heading.type='text';heading.maxLength=bounds.title;heading.value=item.title;heading.placeholder=description.title;heading.autocomplete='off';
      what.append(heading);
      const where=make('label','nb-label'),row=make('span','nb-line','观察笔记'),count=make('small');
      const body=make('textarea','nb-body');
      body.maxLength=bounds.body;body.placeholder='你注意到了什么？下次还想再看看哪里？';body.value=item.body;
      row.append(count);where.append(row,body);
      const seals=make('div','nb-seals');seals.setAttribute('role','group');seals.setAttribute('aria-label','纪念章');
      let selected=item.tag;
      for(const [k,label]of Object.entries(tags)){
        const stamp=button(label,'nb-seal',()=>{selected=selected===k?'':k;check()});
        stamp.replaceChildren(imprint(k,148));stamp.title=label;stamp.setAttribute('aria-label',label);stamp.dataset.stamp=k;seals.append(stamp)
      }
      const hint=make('div','nb-label','盖一枚章');
      hint.append(make('small','','可选'));right.append(what,where,hint,seals);
      desk.append(left,right);
      heading.setAttribute('aria-label','标题');body.setAttribute('aria-label','观察笔记');
      const foot=make('div','nb-tail'),status=make('p','nb-status');status.setAttribute('role','status');
      const actions=make('div','nb-actions');
      const error=message=>{status.setAttribute('data-error','');status.textContent=message;backup.hidden=false};
      const pen=I.install(layer,tools,item.strokes,bounds,()=>check(),error);
      const get=()=>({title:heading.value,body:body.value,tag:selected,strokes:pen.paths()});
      const draft=()=>({item:{...item,...get(),created:item.created||Date.now()},frame});
      const backup=button('存 PDF 副本','nb-btn',()=>{const d=draft();print([d.item],env.names,()=>d)},'pdf');
      backup.hidden=true;
      const pic=button('存标注图','nb-btn',()=>saveImage(draft(),env.names[app],image,pic,error),'page');
      const save=button(item.id?'保存修改':'收入手记','nb-btn nb-prime',submit,'check');
      actions.append(backup,pic,save);
      foot.append(status,actions);wait.replaceWith(desk,foot);
      const idle=item.id?'已夹进手记，可以接着写。':'只想保存照片，也可以直接收入。';
      const initial=JSON.stringify(get());
      check=()=>{
        diff=JSON.stringify(get())!==initial;
        if(!locked&&!status.hasAttribute('data-error'))status.textContent=diff?'有改动还没保存':idle;
        count.textContent=body.value.length+' / '+bounds.body;
        for(const e of seals.children)e.setAttribute('aria-pressed',String(e.dataset.stamp===selected));
        save.disabled=locked||!!(item.id&&!diff);
      };
      body.oninput=heading.oninput=check;
      check();
      function freeze(v){
        locked=v;desk.inert=v;pen.lock(v);
        save.disabled=close.disabled=pic.disabled=v;
      }
      async function submit(){
        if(locked||pen.pending()||item.id&&!diff||signal.aborted)return;
        freeze(true);status.removeAttribute('data-error');status.textContent='正在收入…';
        try{
          const op=item.id?{op:'edit',id:item.id,revision:item.revision}:{op:'add',app,stamp,perspective};
          const reply=await write({...op,...get()},signal);
          if(signal.aborted)return;
          diff=false;box.close();
          if(done)done(reply.id);
          else flash(item.id?'这页手记更新了':'已收入自然手记',reply.id)
        }catch(e){
          freeze(false);check();
          error(explain(e,'保存没有成功，文字和笔迹还在，可以再试。'))
        }
      }
      box.addEventListener('keydown',e=>{
        if(e.isComposing||(!e.ctrlKey&&!e.metaKey)||locked)return;
        if(e.key.toLowerCase()==='s'){e.preventDefault();submit()}
        if(!e.target.closest('textarea,input')&&e.key.toLowerCase()==='z'){e.preventDefault();if(e.shiftKey)pen.redo();else pen.undo()}
      },{signal});
    }catch(e){
      if(signal.aborted)return;
      const text=make('p','',explain(e,'暂时打不开这张留影。'));
      wait.replaceChildren(text,button('再试一次','nb-btn',()=>{box.close();compose(env,app,stamp,perspective,done)}));
    }
  }
  return {make,button,surface,question,flash,stats,imprint,list,read,write,source,photo,explain,compose,print,saveImage}
})();
