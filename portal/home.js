/* The last complete observation is an entrance into a world. A slow camera
   never blocks opening an app or the normal lighthouse and coast routes. */
window.QiHome=(()=>{
  'use strict';
  const F=window.QiFilm;
  const el=(tag,cls='',text)=>{
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(text!=null)n.textContent=text;
    return n;
  };
  const q=id=>document.getElementById(id);
  let queue=[],drawing=false;
  function schedule(){if(typeof requestIdleCallback==='function')requestIdleCallback(next,{timeout:600});else setTimeout(next,20)}
  function enqueue(card){
    if(!card.isConnected||queue.includes(card))return;
    queue.push(card);if(!drawing){drawing=true;schedule()}
  }
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting&&target.isConnected){
      observer.unobserve(target);enqueue(target);
    }
  },{rootMargin:'90px'}):null;
  async function next(){
    try{
      const card=queue.shift(),w=card?.camera;
      if(!w||!card.isConnected||card.offsetWidth===0)return;
      const shot=(await F.request(w.id,w.end,w.end,2)).frames[0];
      if(!shot||!card.isConnected||w!==card.camera)return;
      const area=card.querySelector('.qi-image'),prior=area.querySelector('.qd-still');
      const ratio=Math.max(1.26,Math.min(2.35,area.clientWidth/Math.max(1,area.clientHeight)));
      const view=w.id==='flybrain'||w.id==='ciliate'?'portrait':'main';
      const im=await QiPlates.still(w.id,shot,860,Math.round(860/ratio),view);
      if(!card.isConnected||w!==card.camera){im.close?.();return}
      const face=prior||el('canvas','qd-still');
      QiPlates.copy(im,face);
      face.setAttribute('aria-hidden','true');
      if(!prior)area.insertBefore(face,area.querySelector('i'));
      card.dataset.frame=String(w.end);
      let time=area.querySelector('time');
      if(!time){
        time=el('time','qd-time');area.append(time);
      }
      time.textContent='留影 '+F.at(w.id==='tide'?shot.scene.at:w.end);
      time.dateTime=new Date(w.id==='tide'?shot.scene.at:w.end).toISOString();
    }catch{
      // The original illustration and link remain usable offline.
    }finally{
      if(queue.length)schedule();
      else drawing=false;
    }
  }
  function paint({data,apps,names,roam,route,notice}){
    queue=queue.filter(card=>card.isConnected);
    if(roam||!data.album?.length)return;
    for(const card of q('cards').children){
      const w=data.album.find(w=>w.id===card.dataset.id);
      if(!w)continue;
      const text=card.querySelector('.qi-sum');
      const run=data.worlds.find(x=>x.id===w.id)?.running;
      if(data.stamp-w.end<18*60000&&run){
        const m=w.now;
        if(w.id==='tree'&&m.leaves)text.textContent=m.stageLabel+'　·　'+m.leaves+' 片叶　·　高 '+m.height+' cm';
        if(w.id==='ants'&&m.eggs&&!m.larvae&&!m.pupae&&!m.workers)text.textContent='蚁后守着 '+m.eggs+' 枚卵';
        if(w.id==='tide')text.textContent=m.young?'育幼区有 '+m.young+' 尾小鱼'+(m.eggs?'，还有 '+m.eggs+' 枚鱼卵':''):
          m.eggs?'珊瑚间有 '+m.eggs+' 枚鱼卵':'浅湾的'+m.stage+'　·　'+m.fish+' 个常住生物';
      }
      if(card.dataset.frame===String(w.end))continue;
      card.camera=w;
      if(observer)observer.observe(card);else enqueue(card);
    }
  }
  return {paint,open:QiMail.open};
})();
