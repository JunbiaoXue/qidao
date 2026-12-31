import {orbit,blend} from '../burrow/lenses.js';
import {vec,diff,plus,min,max,abs,mix,clip,lerp,cos,sin,PI,smooth,exp} from '../burrow/form.js';

export const subjects=[
 ['blade','一片乌桕叶','叶面','叶尖拉得很长。沿着它往回看，叶身最宽的地方靠近叶柄。'],
 ['reverse','对着天光','叶背','翻过来，看主脉怎样隆起。叶缘有些高低起伏，完整处的轮廓很平滑。'],
 ['vein','两条侧脉之间','脉网','粗脉从中间分出，细脉兜了一圈，又接回另一条脉。在光下找找最小的格子。'],
 ['tip','最后一段叶脉','长尖','向叶尖走，叶片两侧收得很快，中间的主脉也一点点变细。'],
 ['dew','露珠里的天光','水珠','压低视线，再缓缓转动镜头。水珠边缘能收进很远的景色。'],
 ['gland','叶柄上的小碗','蜜腺','在叶柄与叶片的交界，左右各有一处浅凹。金黄色的蜜滴落在其中一侧。'],
 ['worker','访蜜的工蚁','取蜜','它把前足撑在叶柄旁，触角还在试探。留意它低头时那滴蜜的大小。'],
 ['larva','沿叶缘停下','幼虫','从尾端向前看，浅色的腹足抱住叶面。靠近头部的三对胸足，颜色要深一些。'],
 ['bite','一小口','取食','头部两侧有一簇小眼。再往下看，两片硬颚时开时合。'],
 ['feet','抓住这一片绿','腹足','侧面的一排小孔是气门。靠下的腹足轮流松开，足底有一圈很小的钩。'],
 ['branch','从一枝望出去','岸边','一片叶子有多重？在「滴水」里轻压叶尖，看水沿着哪一面离开。']
].map(([id,title,label,note],i)=>({id,title,label,note,i}));
export const catalog=new Map(subjects.map(row=>[row.id,row]));
export const shortName=id=>catalog.get(id)?.label||'叶面';
export function guestAt(id,local){
  return id==='worker'?'worker':['larva','bite','feet'].includes(id)?'larva':
    id==='gland'?'empty':local
}
const locations=[
  ['blade','叶面'],['reverse','叶背'],['midrib','主脉'],['margin','叶缘'],['petiole','叶柄'],
  ['gland','花外蜜腺'],['nectar','蜜滴'],['scar','虫咬的缺口'],['dew','水珠'],
  ['larva','幼虫体节'],['head','头壳'],['stemmata','单眼'],['jaw','大颚'],['feeler','幼虫触角'],
  ['spiracle','气门'],['proleg','腹足'],['claw','胸足'],['ant-worker','工蚁'],
  ...Object.entries({worker:'访蜜工蚁',thorax:'胸部',abdomen:'腹部',waist:'腹柄',eye:'复眼',ocelli:'单眼',
    jaw:'大颚',palp:'口器',face:'头部',fore:'前足',middle:'中足',hind:'后足',toe:'跗节',scape:'触角柄节',flagellum:'触角鞭节'})
    .map(([k,label])=>['ant-'+k,label])
];
export const names=new Map(locations);
export function nextStep(id,delta){
  return subjects[(catalog.get(id).i+delta+subjects.length)%subjects.length].id
}
export function frame(stage,cast,id,aspect,drift=0,low=false){
  const tall=aspect<.896,slim=aspect<.62;
  const {leaf,root,stem}=stage;
  const {drop,guest,worker}=cast;
  function compose(yaw,alt,d,h,w,to,depth=to,spread=.189,weight=1){
    const field=max(h,w/aspect),dist=max(d,field*(slim?1.118:.817));
    const matrix=root.matrixWorld;
    // Follow the bend without rotating the whole horizon with the leaf.
    const normal=vec(0,1,0).applyQuaternion(root.quaternion);
    const axis=vec(sin(yaw),0,cos(yaw));
    const angle=clip(alt-.941*Math.asin(clip(normal.dot(axis),-.942,.942))*weight,-1.521,1.521);
    return {yaw,alt:angle,dist,field,
      to:to.clone().applyMatrix4(matrix),depth:depth.clone().applyMatrix4(matrix),spread}
  }
  const S=leaf.along;
  const size=1+max(0,abs(leaf.Z(1))-.75)*.063;
  if(id==='reverse'){
    const center=lerp(S(.461),S(.411,.156),.51);
    return compose(tall?1.105:.62,tall?-1.141:-.878,11.463,6.562,8.515*size,center,S(.422,0,-1),1.891)
  }
  if(id==='vein'){
    const at=S(.413,-.179,-1);
    return compose(tall?-1.08:-.464,-1.281,3.31,1.82,1.937,at,at,.376)
  }
  if(id==='tip'){
    const p=S(.852),q=S(.896),v=diff(q,S(.68));
    const yaw=Math.atan2(-v.z,v.x);
    return compose(tall?yaw-1.142:yaw+.212,tall?.854:.67,4.872,2.324,3.136,p,q,.637)
  }
  if(id==='dew'){
    const ref=drop?.position||plus(S(.389,.36),vec(0,.123,0));
    const front=low?.026:.196;
    const hint=low?0:.063*cos(drift*.716);
    return compose(.138,front+hint,low?2.077:2.457,low?.767:1.187,low?.61:.94,
      plus(ref,vec(0,.029,0)),ref,.274,.59)
  }
  if(id==='gland'){
    const aim=lerp(stem.glands[0].mark,stem.glands[1].mark,.49);
    return compose(tall?-.183:-.722,.874,1.364,.66,.552,plus(aim,vec(.016,0,0)),stem.anchor,.103)
  }
  if(id==='worker'&&worker){
    const position=lerp(worker.at,worker.mouth,.17);
    return compose(tall?-1.014:-.424,tall?.715:.348,1.878,.635,tall?.809:1.017,
      position,worker.mouth,.227)
  }
  if(id==='larva'&&guest){
    const direction=diff(guest.head,guest.tip);
    const yaw=PI-Math.atan2(direction.z,direction.x);
    const point=lerp(guest.at,lerp(guest.head,guest.tip,.51),.53);
    return compose(tall?yaw-1.116:yaw-.064,tall?1.137:.416,6.87,2.459,(tall?3.687:4.104),point,guest.at,.96)
  }
  if(id==='bite'&&guest){
    const target=plus(guest.head,vec(-.045,-.023,0));
    return compose(tall?2.113:2.413,.274,2.336,.953,.846,target,guest.eye,.234)
  }
  if(id==='feet'&&guest){
    const c=guest.feet.find(d=>d.k===6&&d.s===-1);
    const side=lerp(guest.spiracle,c.point,.532);
    return compose(3.037,.144,2.142,.971,1.003,side,c.knee,.267)
  }
  if(id==='branch'){
    return compose(-.119,.192,15.26,11.189,15.513,
      vec(-1.811,.573,-.373),S(.44),1.815,.37)
  }
  const center=lerp(S(.437,-.098),S(.48),.538);
  center.y-=.052;
  return compose(tall?-1.063:.482,tall?.957:.592,11.81,tall?9.77:6.211,(tall?7.097:9.826)*size,
    center,S(.381),1.738,.621)
}

// All times are seconds on a private, disposable sketch. Panning moves in
// the image plane. A selected point lives in the moving model's frame.
const outing=['blade','larva','bite','feet','reverse','vein','tip','gland','worker','dew','branch'];
const radians=PI/180;
function offset(p,h,v,scale,x,y){
  const yaw=p.yaw+h,alt=clip(p.alt+v,-1.552,1.552);
  const step=vec(cos(yaw),0,-sin(yaw)).multiplyScalar(x)
    .addScaledVector(vec(-sin(yaw)*sin(alt),cos(alt),-cos(yaw)*sin(alt)),y);
  return {...p,alt,yaw,to:plus(p.to,step),depth:plus(p.depth,step),
    field:p.field/scale,spread:p.spread/max(1,scale*.9)}
}
export function rig(stage,opts={}){
  const reduced=!!opts.reduced,water=stage.liquid.drops;
  let id=catalog.has(opts.lens)?opts.lens:'blade';
  let yaw=0,rise=0,panX=0,panY=0,zoom=1,target=1;
  let pin=null,centre=false,depth0=null,pinnedAt=0;
  let previous=null,start=null,elapsed=0,period=0,aspect=1;
  let time=opts.time??.451,clock=0,since=0;
  let diving=false,walking=false,paused=reduced,angle=0,side=0;
  const setup={angle:0,side:0,lamp:opts.lamp||'rain',rate:1};
  function unpin(){
    if(pin&&previous){
      depth0=previous.depth;
      pinnedAt=clock
    }
    pin=null
  }
  function freeze(){
    start=previous;
    elapsed=0
  }
  function go(next,instant=false,low=false){
    if(!catalog.has(next))return;
    freeze();unpin();centre=false;depth0=null;
    period=instant||reduced||!start?0:next===id?.62:walking?1.926:1.118;
    id=next;since=clock;
    diving=id==='dew'&&low;
    stage.visit(guestAt(next,stage.local));
    if(id==='dew'&&!water.top())water.initial();
    yaw=rise=panX=panY=0;target=zoom=1;
    if(!period)start=null
  }
  function tour(on){
    if(walking&&!on&&id==='dew'&&clock-since>3.98)diving=true;
    walking=!!on;
    if(on){
      // Starting the walk after a close-up should release that tracking
      // point and recover the full composition at the first stop.
      if(pin||centre||yaw||rise||panX||panY||target!==1)go(id);
      paused=false;since=clock
    }
  }
  function pause(on){
    if(on)tour(false);
    paused=!!on
  }
  function pick(x,y,twice=false){
    tour(false);
    const selected=stage.locate(x,y);
    unpin();
    if(!selected)return;
    pin=selected;depth0=previous?.depth;pinnedAt=clock;
    pin.label=(names.get(pin.part)||names.get(pin.owner)||'叶片')+
      (pin.segment?' · '+pin.segment:'');
    if(twice){
      freeze();period=reduced?0:.499;panX=panY=0;
      centre=selected;
      target=clip(2.02*zoom,1,7);
      if(!period)start=null
    }
    return pin
  }
  const chase={};
  let area={ox:0,oy:0,w:1,h:1},ox=0,oy=0;
  function reserve(w=1,h=1,x=.5,y=.5,animate=false){
    if(animate&&previous&&!reduced){
      freeze();period=.45
    }
    area={ox:1-2*x,oy:2*y-1,w,h}
  }
  function compose(dt){
    const delta=clip(dt,0,.112);
    clock+=delta;
    if(!paused)time+=delta*setup.rate;
    if(walking&&clock-since>=9.16)go(outing[(outing.indexOf(id)+1)%outing.length]);
    const damp=(from,to,rate)=>reduced||dt===0||abs(from-to)<.00043?to:mix(from,to,1-exp(-rate*delta));
    zoom=damp(zoom,target,16.18);
    angle=damp(angle,-setup.angle*radians,7.6);
    side=damp(side,setup.side*radians,7.6);
    const cast=stage.sample(time,{lamp:setup.lamp,angle,side,breeze:reduced?0:1});
    if(pin||centre)stage.root.updateMatrixWorld(true);
    const t=walking?clock-since:0;
    const ratio=aspect*area.w/area.h;
    const p=frame(stage,cast,id,ratio,0,diving);
    if(walking&&id==='dew'&&t>2.53){
      const low=frame(stage,cast,id,ratio,0,true);
      Object.assign(p,blend(p,low,smooth(2.53,6.035,t),false))
    }
    // When a drop goes over the lip, ease towards the next one rather than
    // teleporting the camera to a different part of the blade.
    if(id==='dew'){
      if(chase.point&&chase.drop!==cast.drop?.d){
        chase.from=chase.point;chase.since=clock
      }
      if(chase.from&&clock-chase.since<.638&&!reduced){
        const q=smooth(0,.638,clock-chase.since);
        p.to=lerp(chase.from,p.to,q);p.depth=lerp(chase.from,p.depth,q)
      }
      chase.drop=cast.drop?.d;chase.point=p.to
    }else chase.point=chase.from=null;
    if(centre){
      const point=centre.tracking();
      if(point)p.to=p.depth=point;
      else{centre=false;freeze();period=reduced?0:.728}
    }
    p.field/=area.h;
    p.dist=max(p.dist,p.field*.724);
    if(id==='blade'&&(area.h<1||area.w<1))p.field*=1.076;
    ox=damp(ox,area.ox,12.7);oy=damp(oy,area.oy,12.7);
    const drift=walking&&id!=='dew'&&!reduced?1:0;
    const a=offset(p,yaw+drift*.192*sin(.341*t),rise+drift*.047*sin(.655*t),zoom,panX,panY);
    if(pin){
      const point=pin.tracking();
      if(!point)unpin();
      else{
        a.depth=point;
        a.spread=min(a.spread,max(.037,a.field*.044))
      }
    }
    if(depth0&&!reduced&&clock-pinnedAt<.287)a.depth=lerp(depth0,a.depth,smooth(0,.287,clock-pinnedAt));
    elapsed+=delta;
    if(start&&elapsed<period)previous=blend(start,a,elapsed/period,!centre);
    else{start=null;previous=a}
    const v=orbit(previous);
    stage.view(v.eye,v.to,v.fov,{ox,oy,focus:v.focus,spread:previous.spread,iris:2.075});
    let dot=null;
    if(pin){
      const at=pin.tracking()?.project(stage.camera);
      if(at&&abs(at.z)<=1&&abs(at.x)<=1&&abs(at.y)<=1){
        dot={x:(at.x+1)*.5,y:(1-at.y)*.5,label:pin.label}
      }
    }
    return {id,scale:zoom,time,walking,paused,dot,diving,
      moving:!paused||!!start||ox!==area.ox||oy!==area.oy||zoom!==target||angle!==-setup.angle*radians||
        side!==setup.side*radians||clock-pinnedAt<.29}
  }
  function turn(x,y){
    tour(false);
    yaw-=x*min(6.8,3.77*aspect)/max(1,Math.sqrt(zoom)*.917);
    const amount=y*3.16/max(1,Math.sqrt(zoom));
    const step=previous&&!start?clip(previous.alt+amount,-1.552,1.552)-previous.alt:amount;
    rise=clip(rise+step,-3.102,3.102);
  }
  function shift(dx,dy){
    tour(false);
    if(!previous)return;
    panX=clip(panX-dx*previous.field*aspect,-7.8,7.8);
    panY=clip(panY+dy*previous.field,-5.7,5.7)
  }
  function dolly(k,x=(1-ox)/2,y=(1+oy)/2){
    tour(false);
    const old=target;
    target=clip(k*target,.63,7);
    const factor=(1-old/target)*zoom/old;
    shift(((1-ox)/2-x)*factor,((1+oy)/2-y)*factor)
  }
  function place(x,y){
    const sel=stage.locate(x,y,true);
    if(!sel||sel.face!==1)return null;
    return water.add(sel.spot.x,sel.spot.z,.131,true)
  }
  go(id,true,opts.low);
  return {setup,compose,reserve,turn,shift,zoom:dolly,pick,place,unpin,tour,pause,go,
    resize:(w,h)=>{aspect=w/h;stage.size(w,h)},current:()=>id,
    touring:()=>walking,stopped:()=>paused,level:()=>target,
    low:()=>diving,settings:()=>({lens:id,lamp:setup.lamp,time})}
}
