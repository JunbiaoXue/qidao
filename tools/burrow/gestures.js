export function controls(c,callbacks,signal){
  const {turn,shift,zoom,tap,poke}=callbacks;
  const points=new Map();
  const on=(type,f,extra={})=>c.addEventListener(type,f,{...extra,signal});
  const coords=e=>{
    const b=c.getBoundingClientRect();
    return {x:(e.clientX-b.left)/b.width,y:(e.clientY-b.top)/b.height,
      u:e.clientX,v:e.clientY}
  };
  const pair=()=>{
    const [a,b]=points.values();
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,len:Math.max(3,Math.hypot(a.u-b.u,a.v-b.v))}
  };
  let pinch=null,origin=null,moved=false,panning=false;
  let previous=null;
  on('pointerdown',e=>{
    if(e.button!==0&&e.button!==2)return;
    if(poke())return;
    const p=coords(e);
    points.set(e.pointerId,p);
    c.setPointerCapture?.(e.pointerId);
    if(points.size===1){
      origin=p;moved=false;panning=e.button===2||e.shiftKey;
      c.classList.add('holding')
    }else if(points.size===2){
      pinch=pair();moved=true
    }
  });
  on('pointermove',e=>{
    if(!points.has(e.pointerId))return;
    const old=points.get(e.pointerId),p=coords(e);
    if(!moved&&Math.hypot(p.u-origin.u,p.v-origin.v)<4)return;
    points.set(e.pointerId,p);
    moved=true;
    if(points.size===2&&pinch){
      const next=pair();
      zoom(next.len/pinch.len,next.x,next.y);shift(next.x-pinch.x,next.y-pinch.y);
      pinch=next;
    }else if(points.size===1){
      (panning?shift:turn)(p.x-old.x,p.y-old.y)
    }
  });
  function end(e){
    if(!points.delete(e.pointerId))return;
    if(points.size===2)pinch=pair();
    if(points.size===0){
      c.classList.remove('holding');pinch=null;
      if(!moved&&e.type==='pointerup'&&!panning){
        const t=performance.now(),p=coords(e);
        const twice=previous&&t-previous.time<372&&Math.hypot(p.u-previous.u,p.v-previous.v)<21;
        previous=twice?null:{time:t,u:p.u,v:p.v};
        tap(p.x,p.y,!!twice)
      }
    }
  }
  on('pointerup',end);on('pointercancel',end);on('lostpointercapture',end);
  on('wheel',e=>{
    e.preventDefault();
    const p=coords(e),delta=e.deltaY*(e.deltaMode===1?15:e.deltaMode===2?290:1);
    zoom(Math.exp(-Math.max(-288,Math.min(288,delta))*(e.ctrlKey?.011:.00172)),p.x,p.y)
  },{passive:false});
  on('contextmenu',e=>e.preventDefault());
  on('selectstart',e=>e.preventDefault())
}
