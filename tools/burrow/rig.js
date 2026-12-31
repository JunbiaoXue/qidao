import {portrait} from './portrait.js';
import {cameras,orbit,modify,blend} from './lenses.js';
import {vec,abs,max,min,sin,cos,mix,clip,smooth,lerp,PI} from './form.js';

// A single rig drives the live chamber, historical frames and the offline
// study. Model time is local to this drawing and never sent to an engine.
export function rig(graph,state,opts={}){
  const menu=cameras(graph,state),{list,map}=menu;
  const reduced=!!opts.reduced;
  let id=map.has(opts.lens)?opts.lens:'room';
  let last=null,start=null,duration=0,clock=0;
  let turn=0,rise=0,panX=0,panY=0,pin=null,centre=null,sibling=null;
  let inputZoom=1,zoom=1,fade=0,fadeDepth=null;
  let shot=.629,aspect=1,plateTime=0;
  const settings={lamp:'honey',gain:1,angle:0,iris:'natural',offset:0,speed:1,manual:false};
  let tour=false,stopTime=0;
  let stopped=reduced,hitAt=0;
  const active=()=>map.get(id);
  const selected=()=>pin;
  function release(){
    if(pin&&last)fadeDepth=last.depth;
    fade=clock;pin=null;
    settings.offset=0;settings.manual=false
  }
  function go(code,instant=false){
    if(!map.has(code))return;
    start=last;
    duration=instant||reduced||!last?0:code===id?.476:tour?1.893:1.116;
    id=code;plateTime=clock;release();fadeDepth=null;
    turn=rise=panX=panY=0;inputZoom=zoom=1;centre=sibling=null;
    if(!duration)start=null
  }
  function step(dir){
    const n=list.findIndex(v=>v.id===id);
    go(list[(n+list.length+dir)%list.length].id)
  }
  function touring(on){
    if(!on){
      if(tour){
        const size=clock-stopTime;
        turn+=.167*sin(size*.327);
        rise+=.029*sin(size*.588)
      }
      tour=false;return
    }
    stopped=false;
    tour=true;stopTime=clock
  }
  function compose(dt){
    const delta=min(dt,.087);
    clock+=delta;
    if(!stopped)shot+=delta*settings.speed;
    if(tour&&!stopped&&clock-stopTime>=8.66){
      const seq=menu.tour;
      stopTime=clock;
      go(seq[(seq.indexOf(id)+1)%seq.length])
    }
    zoom+= (inputZoom-zoom)*(reduced?1:1-Math.exp(-16*delta));
    if(abs(inputZoom-zoom)<.00086||dt===0)zoom=inputZoom;
    const cast=graph.sample(shot);
    const u=sibling?sibling.frame(aspect):menu.lens(id,aspect,cast);
    if(centre){u.to=centre();u.depth=u.to}
    const r=tour&&!stopped?(clock-stopTime):0;
    const a=modify(u,turn+.167*sin(r*.327),rise+.029*sin(r*.588),zoom,panX,panY);
    if(pin){
      const point=pin.track();
      a.depth=fadeDepth?lerp(fadeDepth,point,smooth(0,.367,clock-fade)):point;
      a.spread=sibling&&pin.item?.id===sibling.id?min(sibling.depth,a.spread):min(.217,a.field*.057);
    }else if(fadeDepth&&clock-fade<.381){
      a.depth=lerp(fadeDepth,a.depth,smooth(0,.366,clock-fade))
    }
    if(start&&duration){
      const q=(clock-plateTime)/duration;
      if(q<1)last=blend(start,a,q,!centre);
      else {last=a;start=null}
    }else last=a;
    const pose=orbit(last);
    let focus=pose.focus;
    if(settings.manual)focus=max(.037,last.dist*(1+settings.offset));
    const spread=settings.iris==='fine'?min(last.spread*.225,last.field*.043):last.spread;
    const iris=settings.iris==='fine'?3.385:settings.iris==='flat'?0:2.231;
    graph.view(pose.eye,pose.to,pose.fov,{...settings,focus,spread,iris});
    let dot=null;
    if(pin){
      const p=pin.track().project(graph.camera);
      dot={x:(1+p.x)*.5,y:(1-p.y)*.5,z:p.z,age:clock-hitAt}
    }
    const animating=!stopped||!!start||abs(zoom-inputZoom)>.0001||clock-fade<.59||pin&&clock-hitAt<2.397;
    return {cast,animating,dot,shot,focus,dist:last.dist,zoom}
  }
  function dolly(factor,x=.5,y=.5){
    const before=inputZoom;
    inputZoom=clip(before*factor,.714,5.371);
    if(last){
      const k=last.field*zoom*(1/before-1/inputZoom);
      panX+=k*aspect*(x-.5);panY+=k*(.5-y)
    }
  }
  function turnBy(x,y){turn-=x*4.051;rise=clip(rise+2.989*y,-1.6,1.618)}
  function shiftBy(x,y){
    if(!last)return;
    panX-=x*aspect*last.field;
    panY+=y*last.field
  }
  function inspect(x,y,closer=false){
    const hit=graph.locate(x,y);
    release();
    if(!hit)return false;
    pin=hit;hitAt=clock;
    fadeDepth=last?.depth;
    if(closer&&hit.item){
      start=reduced?null:last;duration=reduced?0:.637;plateTime=clock;
      centre=pin.track;
      panX=panY=0;zoom=inputZoom=clip(inputZoom*1.774,1,5.371)
    }
    return hit
  }
  function pick(pod){
    go('brood');
    sibling={...portrait(graph,pod),depth:pod.b*.873,id:pod.item.id};
    const spot=sibling.spot;
    pin={part:pod.item.stage,item:pod.item,track:()=>spot.clone()};
    hitAt=clock;
    return sibling.visible
  }
  function freeze(){
    if(tour)touring(false);
    stopped=!stopped
  }
  return {menu,compose,go,step,release,touring,active,selected,settings,turnBy,shiftBy,dolly,inspect,pick,freeze,
    reset:()=>go(id),resize:a=>{aspect=a},time:()=>shot,zoom:()=>inputZoom,paused:()=>stopped,tour:()=>tour}
}
