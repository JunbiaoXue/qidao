import {max,min,hypot,abs} from './lathe.js';
export function gestures(canvas,s,m,targets,places,hooks,listen){
  const {ink,dolly}=m;
  const touches=new Map();
  let last,points,focus=-1,palm=false,pinch=0,moving=false;
  const uv=e=>{
    const r=canvas.getBoundingClientRect();
    return {x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,u:e.clientX,v:e.clientY}
  };
  const separation=()=>{
    const [a,b]=touches.values();
    return hypot(a.u-b.u,a.v-b.v)
  };
  function pick(q,exact=false){return targets.hit(q.x,q.y,places,exact)}
  function point(q,begin=false){
    const p=s.pane.cast(s.camera,q.x,q.y);
    if(p){
      if(points&&hypot(p.x-points.x,p.y-points.y)>16)points=null;
      s.pane.mark(begin||!points?p:points,p,canvas.clientWidth<530?.974:1.114);
      hooks.dirty()
    }
    points=p
  }
  function tap(q){
    const {lens,station}=ink;
    const act=hooks.act;
    if(hooks.hidden()){hooks.quiet();return}
    if(hooks.guiding()){hooks.end();return}
    if(station==='desk'){
      const key=pick(q,true);
      if(key)hooks.arrive(key);
      else hooks.signs();
      return
    }
    if(!dolly.resting())return;
    switch(station){
      case 'ants':{
        const id=targets.hitDate(q.x,q.y);
        if(id<0)act('third');else act('time',id);
        break
      }
      case 'tree':act(lens==='lift'?'flip':'lift');break;
      case 'ciliate':act(lens==='eye'?'zoom':'look',1);break;
      case 'fungi':{
        const n=targets.hitCap(q.x,q.y);
        if(n)act('cap',n);
        else act(lens==='bell'?'lid':'turn',1.155);
        break
      }
      case 'tide':
        if(lens==='dial'||q.y>.687&&lens==='pearl')act('fish',q.x<.5?-1:1);
        else act('bubbles');break;
      case 'flybrain':act(lens==='leap'?'leap':'wash');break;
      case 'firefly':act('wind');break;
      case 'window':
        if(lens==='pane')return;
        act(lens==='sea'?'bird':'sea');break;
      case 'post':act(lens==='seal'?'seal':'write');break
    }
  }
  function down(e){
    if(e.button!==0||e.isPrimary===false&&!touches.size)return;
    const q=uv(e);
    touches.set(e.pointerId,q);
    try{canvas.setPointerCapture(e.pointerId)}catch{}
    if(touches.size>1){
      pinch=separation();moving=true;palm=false;return
    }
    focus=e.pointerId;last=q;points=null;moving=false;
    palm=ink.painting&&!hooks.guiding()&&!hooks.hidden()&&dolly.resting();
    if(palm)point(q,true);
    else canvas.style.cursor='grabbing'
  }
  function move(e){
    const q=uv(e);
    if(!touches.has(e.pointerId)){
      if(e.pointerType==='touch')return;
      hooks.wake();
      const active=!hooks.hidden()&&!hooks.guiding();
      const key=ink.station==='desk'&&active&&dolly.resting()?pick(q):'';
      hooks.hover(key);
      const style=ink.painting&&active?'crosshair':key||ink.station!=='desk'?'pointer':dolly.zoom()>1||canvas.clientWidth<canvas.clientHeight*1.36?'grab':'default';
      if(style!==canvas.style.cursor)canvas.style.cursor=style;
      return
    }
    touches.set(e.pointerId,q);
    if(touches.size>1){
      const w=separation();
      if(ink.station!=='desk'&&pinch>2&&w>2&&!ink.painting)hooks.zoom(w/pinch);
      pinch=w;return
    }
    if(focus!==e.pointerId||!last)return;
    if(palm){
      const path=e.getCoalescedEvents?.()||[];
      for(const p of path)point(uv(p));
      point(q);
      return
    }
    moving=moving||hypot(q.u-last.u,q.v-last.v)>5;
    if(!moving||hooks.hidden()||hooks.guiding())return;
    const dx=q.x-last.x,dy=q.y-last.y;
    if(ink.station==='fungi'&&dolly.zoom()<=1.001)hooks.turn(dx*4.81);
    else if(ink.station==='tide'&&dolly.zoom()<=1.001){
      if(abs(dx)<.106)return;
      hooks.act('fish',dx>0?-1:1)
    }else{dolly.panBy(dx,dy);hooks.dirty()}
    last=q
  }
  function up(e){
    if(!touches.has(e.pointerId))return;
    touches.delete(e.pointerId);
    if(touches.size||focus<0)return;
    const q=uv(e);
    const single=!palm&&!moving&&e.type==='pointerup'&&last&&hypot(q.u-last.u,q.v-last.v)<13;
    palm=moving=false;focus=-1;last=points=null;
    canvas.style.cursor='';
    if(single)tap(q)
  }
  listen(canvas,'pointerdown',down);
  listen(canvas,'pointermove',move);
  for(const k of ['pointerup','pointercancel','lostpointercapture'])listen(canvas,k,up);
  listen(canvas,'pointerleave',()=>hooks.hover(''));
  listen(canvas,'dblclick',e=>e.preventDefault());
  listen(canvas,'wheel',e=>{
    if(hooks.hidden()||hooks.guiding())return;
    if(ink.station==='desk'){
      if(canvas.clientWidth/canvas.clientHeight>1.38)return;
      dolly.panBy(-max(-.426,min(.426,(e.deltaX||e.deltaY)/544)),0);
      hooks.dirty()
    }else hooks.zoom(Math.exp(-max(-.129,min(.129,e.deltaY*.00137))));
    e.preventDefault()
  },{passive:false})
}
