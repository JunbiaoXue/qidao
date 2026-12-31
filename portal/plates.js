/* Draw only the worlds the visitor asks for. The same file runs in a worker,
   or on the main thread on engines without worker-side canvas support. */
(() => {
  'use strict';
  const worker=typeof importScripts==='function'&&typeof document==='undefined';
  const root=globalThis;
  if(worker){
    root.window=root;
    root.document={createElement:()=>new OffscreenCanvas(1,1)};
  }
  const canvas=(w,h)=>{
    const im=document.createElement('canvas');im.width=w;im.height=h;return im;
  };
  const modules={
    tree:['engine','sky','coat','moss','shore','roots','leaves','shoot','crown','twig','songbird','pollinator','seedhead','perch','paint'],ants:['scene'],
    fungi:['grove','forest','fruit','mycelium'],ciliate:['/diopter','/cell-art','/drop'],
    flybrain:['/diopter','/fly-shell','/fly-art','/orchard-floor','/orchard'],tide:['/bay'],firefly:['swarm','shore','scene','insect']
  };
  const ready=new Map(),resources=new Map();
  function script(url){
    if(!resources.has(url)){
      const task=new Promise((resolve,reject)=>{
        if(worker){importScripts(url);resolve();return}
        const tag=document.createElement('script');
        tag.src=url;tag.async=false;
        tag.onload=()=>resolve();tag.onerror=reject;
        document.head.append(tag);
      });
      resources.set(url,task);
      task.catch(()=>resources.delete(url));
    }
    return resources.get(url);
  }
  async function image(url){
    if(worker){
      const r=await fetch(url);
      if(!r.ok)throw Error('Unable to load plate');
      return createImageBitmap(await r.blob());
    }
    const im=new Image();im.src=url;await im.decode();return im;
  }
  async function load(id){
    if(!Object.hasOwn(modules,id))throw Error('Unknown plate');
    if(!ready.has(id)){
      const task=(async()=>{
        const scripts=modules[id].map(p=>script((p.startsWith('/')?p:'/apps/'+id+'/'+p)+'.js'));
        if(id==='tide')scripts.push(image('/apps/tide/reef.png'));
        const results=await Promise.all(scripts);
        return id==='tide'?results.at(-1):null;
      })();
      ready.set(id,task);
      task.catch(()=>ready.delete(id));
    }
    return ready.get(id);
  }
  // Retain the current rendering engine only. The scene has no timers of its
  // own, and switching films releases the previous engine's framebuffer cache.
  let held='',painter;
  function use(id){
    if(held===id&&painter)return painter;
    painter?.dispose?.();painter=null;held=id;
    switch(id){
      case 'ants':painter=root.createScene(null);break;
      case 'fungi':painter=root.makeWoodland();break;
      case 'flybrain':case 'ciliate':{
        painter=(id==='flybrain'?root.FlyScope:root.CellScope).create();
        painter.dispose=painter.destroy;break;
      }
      case 'tree':painter=root.YimuPaint;break;
      case 'tide':painter=root.BayPlate;break;
      case 'firefly':painter=root.QiMarsh.create();break;
    }
    return painter;
  }

  // Cover a frame of any aspect ratio without stretching its inhabitants.
  function crop(input,out,fx=.5,fy=.5){
    const {width:w,height:h}=out,{width:W,height:H}=input;
    const k=Math.max(w/W,h/H),c=out.getContext('2d');
    c.imageSmoothingQuality='high';
    const xo=Math.min(0,Math.max(w-W*k,w/2-fx*W*k)),yo=Math.min(0,Math.max(h-H*k,h/2-fy*H*k));
    c.drawImage(input,xo,yo,W*k,H*k);
  }
  function render(id,frame,w,h,view,reef){
    const {scene:s,m}=frame,p=use(id);
    if(!s||!p)throw Error('No plate available');
    const out=canvas(w,h),portrait=view==='portrait',wide=view==='wide';
    const plate=(W,H)=>{
      const k=Math.max(w/W,h/H);
      return canvas(Math.ceil(k*W),Math.ceil(k*H));
    };
    if(id==='ants'){
      const angle=wide?'colony':portrait?'queen':'nest';
      out.getContext('2d').drawImage(p.still(s,w,h,angle),0,0);
    }
    if(id==='tree'){
      const body=plate(980,410),bg=p.sky(p.season(s),p.night(s));
      p.draw(body.getContext('2d'),s,view==='soil'?'soil':portrait?'close':'tree',portrait&&s.visitor?s.perch:0,s.climate,bg);
      crop(body,out);
    }
    if(id==='fungi'){
      const G=root.Grove,log=G.compute(s.log,s.h),c=out.getContext('2d');
      if(view==='under'&&m.caps){
        const rows=root.Gill.catalog(log).filter(f=>f.living),f=root.Gill.preferred(rows,s.h);
        if(f){
          const g=root.Gill.anatomy(f,(s.h-f.begin)/f.span);
          const cam={elevation:-.814,angle:.15,zoom:1,light:.78,wet:.29+.48*G.hash(f.seed+1978),focus:true,t:1.2};
          const prism=root.Prism.create(),glade=root.Mist.create();
          try{
            glade.air(c,g,cam);prism.draw(c,root.Gill.sculpt(g,true),cam,true);glade.glass(c,g,cam,prism);
            return out
          }finally{prism.dispose();glade.dispose()}
        }
      }
      const cap=G.caps(log).sort((a,b)=>b.scale-a.scale)[0],start=log.nodes[0];
      const px=Math.max(w/1200,h/720)*(portrait?2.65:view==='under'?2.72:wide?1:s.h<32?2.15:1);
      const x=portrait&&cap?cap.x:s.h<32||view==='under'?start?.x??600:600;
      const y=portrait&&cap?cap.y-28:!wide&&(s.h<32||view==='under')?start?.y??400:345;
      const box={w:w/px,h:h/px,px,moving:false};
      box.x=Math.min(1200-box.w,Math.max(0,x-box.w/2));
      box.y=Math.min(720-box.h,Math.max(0,y-box.h/2));
      c.scale(px,px);c.translate(-box.x,-box.y);
      p.draw(c,log,{t:3,view:box,layer:view==='map'?'map':'normal',scale:px/2});
    }
    if(id==='tide'){
      if(!s.animals)throw Error('No reef checkpoint for this observation');
      const b=plate(1600,900),c=b.getContext('2d');
      c.scale(b.width/1600,b.height/900);p.draw(c,reef,frame,portrait);
      crop(b,out,.5,.55);
    }
    if(id==='firefly'){
      const c=out.getContext('2d');
      p.paint(c,s,{plain:true});
      if(portrait){
        const a=s.flies.reduce((best,x)=>x.level>best.level?x:best);
        c.fillStyle='#02172ecc';c.fillRect(0,0,w,h);
        const lens=canvas(w,h);root.QiLamp.paint(lens.getContext('2d'),a,s.t);
        c.drawImage(lens,0,0);
      }
    }
    if(id==='ciliate'||id==='flybrain'){
      const animal=id==='ciliate'?s.cell:{...s.f,travel:s.f.travel??m.travel};
      p.draw(out.getContext('2d'),{s,p:animal,t:s.t,at:frame.stamp},
        {view:wide?'map':portrait?'macro':'walk',steady:true,trail:!portrait});
    }
    return out;
  }

  async function paint({id,frame,w,h,view}){
    const resources=await load(id);
    if(id==='fungi'&&view==='under'&&frame.m.caps){
      await Promise.all(['folds','prism','mist'].map(name=>script('/apps/fungi/'+name+'.js')))
    }
    return render(id,frame,w,h,view,resources);
  }
  if(worker){
    root.onmessage=async({data})=>{
      const {key}=data;
      try{
        const bitmap=(await paint(data)).transferToImageBitmap();
        root.postMessage({key,bitmap},[bitmap]);
      }catch(e){root.postMessage({key,error:String(e.message||e)})}
    };
    return;
  }
  let remote=null,fallback=typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined',key=0,expiry;
  const requests=new Map(),bypass=new Set();
  function release(){
    if(requests.size)return;
    remote?.terminate();remote=null;
    painter?.dispose?.();painter=null;held='';
  }
  function idle(){
    clearTimeout(expiry);
    if(!requests.size)expiry=setTimeout(release,20000);
  }
  function start(){
    const w=new Worker('/plates.js',{name:'栖岛 · 留影'});
    w.onmessage=({data:{key,bitmap,error}})=>{
      const task=requests.get(key);
      if(!task){bitmap?.close();return}
      requests.delete(key);clearTimeout(task.timeout);idle();
      if(error){bypass.add(task.id);task.reject(Error(error))}
      else task.resolve(bitmap);
    };
    w.onerror=()=>{
      fallback=true;
      for(const r of requests.values()){clearTimeout(r.timeout);r.reject(Error('No offscreen renderer'))}
      requests.clear();release();
    };
    return w;
  }
  function offscreen(q){
    if(!remote)remote=start();
    return new Promise((resolve,reject)=>{
      const serial=++key;
      const timeout=setTimeout(()=>{
        requests.delete(serial);
        reject(Error('Renderer timeout'));idle();
      },15000);
      requests.set(serial,{resolve,reject,timeout,id:q.id});
      remote.postMessage({key:serial,...q});
    });
  }
  root.QiPlates={
    load,
    async still(id,frame,w,h,view='main'){
      const q={id,frame,w,h,view};
      clearTimeout(expiry);
      if(!fallback&&!bypass.has(id)){
        try{return await offscreen(q)}catch{bypass.add(id)}
      }
      try{return await paint(q)}finally{idle()}
    },
    copy(image,out){
      if(out.width!==image.width)out.width=image.width;
      if(out.height!==image.height)out.height=image.height;
      const c=out.getContext('2d');c.drawImage(image,0,0);
      image.close?.();
    },
    release
  };
})();
