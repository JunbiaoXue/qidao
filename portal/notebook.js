/* Naturalist's notebook. The first page is always the observer's choice. */
window.QiBook=(()=>{
  'use strict';
  const F=QiFilm,P=QiPress,L=QiLeaves,I=QiInk,B=QiBinding;
  const {make,button}=L;
  const number=n=>String(n).padStart(2,'0'),perPage=12;
  const all={app:'',tag:'',word:'',page:0},picks={...all},bin={...all};
  const group=(label,cls='nb-actions')=>{const box=make('div',cls);box.setAttribute('role','group');box.setAttribute('aria-label',label);return box};
  const stampOf=item=>F.iso(item.stamp).replaceAll('-','.');
  const freshView=({id,now})=>id==='fungi'&&now.caps?'under':id==='tide'&&now.young||['ants','flybrain','ciliate'].includes(id)?'portrait':'main';
  function select(label,items,value,change){
    const s=make('select');s.setAttribute('aria-label',label);
    for(const [key,text]of items){
      const option=make('option','',text);option.value=key;s.append(option)
    }
    s.value=value;s.onchange=()=>change(s.value);return s
  }
  function tile(item,width,c,frame){
    c.width=width;c.height=width*9/16;
    const x=c.getContext('2d');x.drawImage(frame,0,0,width,c.height);I.draw(x,item.strokes)
  }
  const summary=({title,body})=>title||body.trim().split('\n')[0]||'一张留影';
  function matches(it,filter,names){
    const word=filter.word.trim().toLocaleLowerCase('zh-CN');
    return (!filter.app||it.app===filter.app)&&(!filter.tag||(it.tag||'plain')===filter.tag)&&
      (!word||[it.title,it.body,names[it.app],B.tags[it.tag],stampOf(it)].some(t=>t?.toLocaleLowerCase('zh-CN').includes(word)))
  }
  function sameRun(app,a,b){
    if(b.tick<a.tick||a.m.serial!==b.m.serial)return false;
    if(app==='fungi')return a.m.log===b.m.log;
    if(app==='ants')return a.scene.seed===b.scene.seed;
    if(app==='tree')return a.scene.seed===b.scene.seed&&a.scene.createdMs===b.scene.createdMs;
    return true
  }
  const href=id=>'#notes/'+id;
  function render(box,env,key){
    const {album,names,route,appLink}=env;
    const pane=make('div','nb-shelf'),abort=new AbortController(),{signal}=abort;
    let round=0,drop=()=>{};
    const anchor=(title,to,key,cls='nb-nav')=>{
      const a=route(title,to,cls);
      if(key)a.prepend(I.icon(key,17));
      return a
    };
    const head=make('div','nb-head'),back=anchor('回到栖岛','#','back');
    const actions=group('手记工具'),page=make('div','nb-stack');
    head.append(back,make('h1','','自然手记'),actions);
    pane.append(head,page);box.append(pane);
    const hint=make('div','nb-wait','正在翻开手记…');hint.setAttribute('role','status');page.append(hint);
    const alive=i=>!signal.aborted&&i===round;
    function visit(id){
      if(signal.aborted)return;
      const target=id?href(id):'#notes';
      if(target===location.hash){load();return}
      const a=anchor('',target);
      pane.append(a);a.click();a.remove();
    }
    function finished(id){if(signal.aborted)L.flash('已收入手记',id);else visit(id)}
    function before(label,to='#notes'){
      back.replaceChildren(I.icon('back',17),document.createTextNode(label));back.href=to
    }
    function bindCover(count,span,width=832){
      const book=make('div','nb-cover');
      const cover=B.cover(width,count,span);cover.setAttribute('role','img');cover.setAttribute('aria-label','栖岛自然手记的布面烫金封面');
      book.append(cover);return book
    }
    function choose(items,ticket){
      const start=!items.some(it=>!it.retired);
      if(!start)before('回到手记');
      actions.append(anchor('去放映室挑选','#film','find'));
      const intro=make('div','nb-first'),spine=make('div','nb-binding'),hand=make('div','nb-intro');
      intro.append(spine,hand);page.replaceChildren(intro);
      spine.append(bindCover(0,''));
      const title=make('h2','',start?'想把哪一刻，留在第一页？':'下一页，留给谁？');
      const sub=make('p','','给留影添几笔，记下观察和疑问。攒够几页，还可以装订成一本书。');
      const lock=make('span','nb-private','仅自己可见');lock.prepend(I.icon('lock',15));
      hand.append(title,sub);
      const worlds=album.filter(w=>F.angles[w.id]);
      if(!worlds.length){hand.append(make('p','','等第一张留影送到，再来翻开这本手记。'));return}
      const exhibit=make('div','nb-exhibit');
      const portrait=make('figure','nb-sample'),label=make('figcaption'),holder=make('div','nb-holder');
      const choose=group('选一张近期留影','nb-choose');
      let turn=0,current;
      const take=button(start?'写下第一页':'写手记','nb-btn nb-prime',()=>{
        if(current)L.compose(env,current.app,current.frame,current.perspective,finished)
      },'pencil');
      const tail=make('div','nb-first-do');
      tail.append(take,lock);
      portrait.append(holder,label);exhibit.append(portrait);
      hand.append(exhibit,choose,tail);
      const bookmarks=new Map();
      for(const world of worlds){
        const b=button(names[world.id],'',()=>pick(world));bookmarks.set(world.id,b);choose.append(b)
      }
      async function pick(world){
        const n=++turn;
        const app=world.id,perspective=freshView(world);
        for(const [id,b]of bookmarks)b.setAttribute('aria-pressed',String(id===app));
        current=null;take.disabled=true;portrait.setAttribute('aria-busy','true');
        label.replaceChildren(make('b','',P.heading({app,perspective},names[app])),make('time','',F.short(world.now.checkpoint||world.end)));
        try{
          const frame=await L.source(app,world.end,signal);
          if(!alive(ticket)||n!==turn)return;
          const image=await L.photo({app,perspective},frame,signal,960);
          if(!alive(ticket)||n!==turn)return;
          image.setAttribute('role','img');image.setAttribute('aria-label',F.describe(app,frame.m).title);
          holder.replaceChildren(image);
          current={app,frame,perspective};take.disabled=false
        }catch{
          if(alive(ticket)&&n===turn)holder.replaceChildren(button('重新冲洗','nb-btn',()=>pick(world)))
        }finally{if(n===turn)portrait.removeAttribute('aria-busy')}
      }
      const recent=items.find(it=>!it.retired)?.app;
      pick(worlds.find(x=>x.id!==recent)||worlds[0])
    }

    function shelf(rows,trashed,ticket){
      const filter=trashed?bin:picks;
      const entries=rows.filter(it=>!!it.retired===trashed);
      const count=rows.length-entries.length;
      if(trashed){
        before('回到手记');
        actions.append(anchor('挑一张留影',href('new'),'pencil'));
      }
      const space=make('div','nb-library'),register=make('section','nb-index'),desk=make('div','nb-copy');
      const title=make('h2','',trashed?'废纸篓':entries.length+' 则手记');
      desk.append(title);
      const span=entries.length?(stampOf(entries.at(-1))===stampOf(entries[0])?stampOf(entries[0]):stampOf(entries.at(-1))+' — '+stampOf(entries[0])):'';
      if(!trashed){
        desk.append(make('p','',span));
        const flag=make('span','nb-private','仅自己可见');flag.prepend(I.icon('lock',14));
        desk.append(flag);
        const print=button('装订成 PDF','nb-btn',()=>L.print(chosen,names),'pdf');
        actions.append(print,anchor('新手记',href('new'),'pencil','nb-btn nb-prime'));
        register.append(bindCover(entries.length,span,536),desk);
        if(count)desk.append(anchor('废纸篓 · '+count,href('bin'),'trash'));
        desk.append(anchor('去放映室选照片','#film','find'));
      }else{
        desk.append(make('p','','这里的手记可以恢复。彻底删除后无法找回。'));
        register.append(desk)
      }
      const right=make('section','nb-records');
      const toolbar=group('查找与筛选','nb-filter');
      const search=make('label','nb-find'),q=make('input');
      q.value=filter.word;q.type='search';q.placeholder='搜标题或文字';q.maxLength=60;q.autocomplete='off';q.setAttribute('aria-label','搜索手记');
      search.append(I.icon('find',17),q);
      const apps=[...new Set(entries.map(it=>it.app))];
      if(!apps.includes(filter.app))filter.app='';
      const byWorld=select('按世界筛选',[['','所有世界'],...apps.map(key=>[key,names[key]])],filter.app,k=>{filter.app=k;reset()});
      const byTag=select('按纪念章筛选',[['','所有印章'],...Object.entries(B.tags),['plain','未盖章']],filter.tag,k=>{filter.tag=k;reset()});
      const container=make('div','nb-grid'),nav=make('div','nb-pages'),result=make('div','nb-result');
      result.setAttribute('role','status');q.oninput=()=>{filter.word=q.value;reset()};
      toolbar.append(search,byWorld,byTag);
      right.append(toolbar,result,container,nav);space.append(register,right);
      if(trashed)space.classList.add('nb-waste');
      page.replaceChildren(space);
      let chosen=[],job,observer;
      function reset(){filter.page=0;display()}
      function cancel(){
        observer?.disconnect();job?.abort()
      }
      drop=cancel;
      function display(){
        cancel();job=new AbortController();
        const token=job.signal;
        chosen=entries.filter(it=>matches(it,filter,names));
        const pages=Math.ceil(chosen.length/perPage);
        filter.page=Math.max(0,Math.min(filter.page,pages-1));
        result.replaceChildren();
        if(!trashed){
          const b=actions.firstElementChild;b.disabled=!chosen.length;
          b.querySelector('span').textContent=entries.length===chosen.length?'装订成 PDF':'装订 '+chosen.length+' 则'
        }
        if(filter.app||filter.tag||filter.word){
          result.append(make('span','','找到 '+chosen.length+' 则'),button('清除筛选','nb-nav',()=>{
            byWorld.value=byTag.value=q.value='';Object.assign(filter,all);reset()
          },'close'))
        }
        container.replaceChildren();nav.replaceChildren();
        if(!chosen.length){
          container.append(make('p','nb-empty',entries.length?'没有符合条件的手记。':'废纸篓是空的。'));
          return
        }
        const next=filter.page*perPage;
        let queue=Promise.resolve();
        const work=new Map();
        function loadCard(target){
          queue=queue.then(async()=>{
            if(token.aborted||!alive(ticket))return;
            const {it,c,title}=work.get(target);
            try{
              const {item,frame}=await L.read(it.id,token);
              if(token.aborted)return;
              const image=await L.photo(item,frame,token,608);
              if(token.aborted)return;
              tile(item,608,c,image);c.hidden=false;
              if(!it.title)title.textContent=P.title(item,frame)
            }catch{if(!token.aborted)target.append(make('small','nb-lost','查看原页'))}
          })
        }
        if(typeof IntersectionObserver==='function')observer=new IntersectionObserver(group=>{
          for(const {target,isIntersecting}of group)if(isIntersecting&&!token.aborted){
            observer.unobserve(target);loadCard(target)
          }
        },{rootMargin:'200px'});
        for(const it of chosen.slice(next,next+perPage)){
          const a=anchor('',href(it.id),null,'nb-entry');
          const photo=make('div','nb-holder');
          const c=L.surface(1,1);c.hidden=true;photo.append(c);
          const info=make('div','nb-line');
          info.append(make('span','',names[it.app]),make('time','',F.short(it.stamp)));
          const title=make('h3','',summary(it));
          a.append(photo,info,title);
          if(it.tag){const mark=L.imprint(it.tag,124);mark.removeAttribute('aria-hidden');mark.setAttribute('role','img');mark.setAttribute('aria-label',B.tags[it.tag]+'章');info.append(mark);a.setAttribute('data-tag',B.tags[it.tag])}
          if(it.body)a.append(make('p','',it.body));
          container.append(a);
          work.set(photo,{it,c,title});
          if(observer)observer.observe(photo);else loadCard(photo)
        }
        if(pages>1){
          const edge=j=>{filter.page+=j;display();toolbar.scrollIntoView({block:'nearest'})};
          const prev=button('上一页','nb-btn',()=>edge(-1)),after=button('下一页','nb-btn',()=>edge(1));
          prev.disabled=!filter.page;after.disabled=filter.page+1===pages;
          nav.append(prev,make('span','',filter.page+1+' / '+pages),after)
        }
      }
      display()
    }


    async function leaf(id,rows,ticket){
      const data=await L.read(id,signal);
      if(!alive(ticket))return;
      const {item,frame}=data;
      const {app,perspective,retired}=item;
      const name=names[app],title=P.title(item,frame);
      const filter=retired?bin:picks;
      const subset=rows.filter(it=>!!it.retired===!!retired),view=subset.filter(it=>matches(it,filter,names));
      const siblings=view.some(it=>it.id===id)?view:subset,idx=siblings.findIndex(it=>it.id===id);
      if(idx>=0&&siblings===view)filter.page=Math.floor(idx/perPage);
      before(retired?'回到废纸篓':'回到手记',retired?href('bin'):'#notes');
      let busy=false;
      async function move(op){
        if(busy)return;
        if(op==='erase'&&!await L.question('彻底删除这页手记？','照片、文字和标记都会移除，之后无法恢复。','彻底删除','保留',true))return;
        if(!alive(ticket))return;
        busy=true;
        try{
          await L.write({id,revision:item.revision,op},signal);
          if(!alive(ticket))return;
          if(op==='restore'){load();return}
          visit(op==='erase'?'bin':null);
          L.flash(op==='erase'?'已彻底删除':'已移至废纸篓，可以随时恢复')
        }catch(e){if(alive(ticket))L.flash(L.explain(e))}
        finally{busy=false}
      }
      const save=button('存标注图','nb-btn',()=>L.saveImage(data,name,original,save),'page');save.disabled=true;
      if(!retired){
        actions.append(save,button('继续写','nb-btn nb-prime',()=>L.compose(env,app,frame,perspective,finished,data),'pencil'))
      }else{
        actions.append(button('彻底删除','nb-btn nb-danger',()=>move('erase'),'trash'),
          button('恢复手记','nb-btn nb-prime',()=>move('restore'),'refresh'))
      }
      const spread=make('article','nb-open nb-desk'),left=make('section','nb-board'),body=make('section','nb-paper');
      const caption=make('div','nb-line'),when=make('time','',F.label(P.time(item,frame)));
      caption.append(make('b','',P.heading(item,name)),when);
      const holder=make('div','nb-holder'),display=L.surface(1600,900),mount=make('div','nb-mat');
      const wait=make('span','','正在取出留影…');wait.setAttribute('role','status');
      holder.append(wait);
      const choices=group('对照留影','nb-match'),figures=L.stats(app,frame.m),stamp=make('p','nb-clock',F.describe(app,frame.m).clock);
      left.append(caption,holder,choices,figures,stamp);
      const eyebrow=make('div','nb-num',retired?'已移至废纸篓':'观察  /  '+number(siblings.length-idx));
      body.append(eyebrow,make('h2','',title));
      if(item.tag){
        const badge=L.imprint(item.tag,204);
        badge.setAttribute('role','img');badge.removeAttribute('aria-hidden');badge.setAttribute('aria-label',B.tags[item.tag]+'章');body.append(badge)
      }
      const notes=make('div','nb-lines');
      notes.append(make('p','',item.body));
      const time=make('div','nb-sign','写于 '+F.label(item.created));
      if(item.updated>item.created&&!retired)time.title='上次修改 '+F.label(item.updated);
      body.append(notes,time);
      spread.append(left,body);
      const strip=make('div','nb-pager'),bottom=group('观察工具');
      const links=group('翻页');
      if(idx>0)links.append(anchor('较新一页',href(siblings[idx-1].id),'back'));
      links.append(make('span','',String(idx+1)+' / '+siblings.length));
      if(idx+1<siblings.length){
        const to=anchor('较早一页',href(siblings[idx+1].id));to.append(I.icon('right',16));links.append(to)
      }
      if(!retired){
        const live=appLink({app,target:'main'},'去'+name,'nb-nav');
        if(app==='tree')F.treeLink(live,frame,'去看乌桕');
        if(app==='fungi')F.groveLink(live,frame);
        bottom.append(live,button('单篇 PDF','nb-nav',()=>L.print([item],names),'pdf'),button('移入废纸篓','nb-nav',()=>move('retire'),'trash'));
      }
      strip.append(links,bottom);page.replaceChildren(spread,strip);
      function keys(e){
        if(!alive(ticket)||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.target.closest('dialog,input,button,select,textarea'))return;
        const target=siblings[idx+(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)];
        if(target&&target.id!==id){e.preventDefault();visit(target.id)}
      }
      document.addEventListener('keydown',keys,{signal});drop=()=>document.removeEventListener('keydown',keys);
      let original;
      try{original=await L.photo(item,frame,signal)}
      catch{wait.textContent='暂时取不到照片，文字还在。';return}
      if(!alive(ticket))return;
      mount.append(display);display.setAttribute('role','img');
      holder.replaceWith(mount);
      save.disabled=false;
      const current=album.find(w=>w.id===app);
      let latest,showInk=true,pressed=false;
      const pencil=button('看原图','nb-nav',()=>{showInk=!showInk;show('ink')},'pencil');
      const then=button('手记留影','',()=>show('ink'));
      const now=button('最近留影','',async()=>{
        if(!latest){
          if(pressed)return;
          pressed=true;now.disabled=true;
          try{
            const fresh=await L.source(app,current.end,signal);
            if(!sameRun(app,frame,fresh)){
              now.remove();L.flash('最近的记录属于另一段生长。');return
            }
            latest={frame:fresh,image:await L.photo(item,fresh,signal)}
          }catch(e){if(alive(ticket))L.flash(L.explain(e));return}
          finally{pressed=false;now.disabled=false}
        }
        if(alive(ticket))show('new')
      });
      const pair=group('切换时间','nb-pair');pair.append(then,now);
      pair.hidden=!current||current.end<=item.stamp||current.now.serial!==frame.m.serial||
        app==='fungi'&&current.now.log!==frame.m.log||app==='tide'&&current.now.checkpoint===frame.m.checkpoint;
      choices.append(pair,pencil);
      function show(next){
        const later=next==='new',f=later?latest.frame:frame;
        const ctx=display.getContext('2d');
        ctx.drawImage(later?latest.image:original,0,0);
        if(!later&&showInk)I.draw(ctx,item.strokes);
        const time=f.m.checkpoint||f.stamp;
        when.textContent=F.label(time);
        const copy=F.describe(app,f.m);
        display.setAttribute('aria-label',F.label(time)+'，'+copy.title);
        figures.replaceChildren(...Array.from(L.stats(app,f.m).children));
        stamp.textContent=copy.clock;
        pencil.hidden=later||!item.strokes.length;
        pencil.querySelector('span').textContent=showInk?'看原图':'显示标注';
        then.setAttribute('aria-pressed',String(!later));now.setAttribute('aria-pressed',String(later));
      }
      show('ink')
    }
    async function load(){
      const i=++round;
      drop();drop=()=>{};actions.replaceChildren();
      try{
        const {items}=await L.list(signal);
        if(!alive(i))return;
        if(key==='bin')shelf(items,true,i);
        else if(key==='new')choose(items,i);
        else if(key)await leaf(key,items,i);
        else if(items.every(it=>it.retired)){
          choose(items,i);
          if(items.length)actions.prepend(anchor('废纸篓 · '+items.length,href('bin'),'trash'))
        }else shelf(items,false,i)
      }catch(e){
        if(!alive(i))return;
        before('手记目录');
        const message=make('div','nb-wait',L.explain(e));
        message.append(button('重新翻开','nb-btn',load,'refresh'));page.replaceChildren(message)
      }
    }
    load();
    return ()=>{drop();abort.abort()}
  }
  return {render}
})();
