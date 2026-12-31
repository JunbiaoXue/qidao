// Values are physical camera positions in the room. Close-ups change the
// point of view, not the scale of the animals. Preserve both the eyepiece
// and the plane of sharpness as the seat slides into a different view.
import {vec,PI,sin,abs,pow,exp,sqrt,clip,max,min,mix,lerp,smooth} from './lathe.js';

const R=PI/180;
const pose=(eye,to,fov,spread,iris,fit=1,focus=0)=>({
  eye,to,fov,spread,iris,fit,focus:focus||eye.distanceTo(to)
});
const shot=(a,b,...rest)=>pose(vec(...a),vec(...b),...rest);
const tracking=(to,d,...rest)=>pose(to.clone().add(vec(...d)),to,...rest);
const geometrical=(a,b,s)=>a*pow(b/a,s);
const diff=(a,b)=>a.eye.distanceTo(b.eye);
export const stops={
  desk:['desk'],tide:['pearl','reef','dial'],ciliate:['brass','glass','eye'],
  fungi:['bell','garden','gill'],firefly:['case','ride'],flybrain:['dessert','dew','legs','ruby','leap'],
  ants:['watch','third'],tree:['leaf','lift'],window:['sea','bird','pane'],post:['letter','seal']
};
export function destination(s,name,pan=0,aspect=1.65){
  switch(name){
    case 'desk':{
      const slim=1.-smooth(.58,1.56,aspect);
      const x=pan*max(0,55.6-34.4*aspect);
      return shot([-1.68+x,41.655+slim*4.17,108.873],
        [-1.08+x*1.052,12.882-slim*.54,2.178],40.31+slim*12.46,19.55,.441,.36)
    }
    case 'pearl':return shot([3.63,18.9,33.1],[0,15.35,-15.7],43.35,12.8,1.41,.93);
    case 'reef':return shot([1.442,19.44,16.943],[0,17.871,-13.911],39.95,7.3,1.19,.967);
    case 'dial':return shot([4.16,7.1,18],[0,3,-4.31],26.7,5,1.83,1.11);
    case 'brass':return shot([-22,27,35],[-30,19,-14],46.4,10,1.67,.71);
    case 'glass':return shot([-40,16.15,12],[-32,13,-12],32.1,5.57,1.44,.936);
    case 'eye':{
      const {eye,dir}=s.scope;
      return pose(eye.clone().addScaledVector(dir,6.12),eye.clone(),41.32,.28,.68,.933)
    }
    case 'bell':return shot([21,20,37],[30.2,18.8,-19.1],41.63,12,1.55,.853);
    case 'garden':return shot([23.51,19.47,18.35],[30,14.3,-19],37.75,7.14,1.58,1.02);
    case 'gill':return shot([25.34,9.51,1.5],[25.1,16.53,-19.72],36.25,4.19,1.18,.964);
    case 'case':return shot([29,21.26,56],[39.16,13.59,12.53],39.6,8.21,1.539,.663);
    case 'ride':return tracking(s.light.position(),[1,2.48,16.1],29.26,2.684,1.352,1.047);
    case 'dessert':return shot([-31.6,21.1,37.2],[-38.9,4.31,12.4],34.82,6.2,1.02,1.21);
    case 'dew':return tracking(s.dish.position(0,.167,0),[1,3.87,7.25],38,.88,1.51,.863);
    case 'legs':return tracking(s.dish.position(0,.188,0),[.72,.42,1.391],29.27,.21,.613,1.195);
    case 'ruby':return tracking(s.dish.position(.206,.214,.069),[.63,.296,.731],26.343,.083,1.08,1.077);
    case 'leap':return tracking(s.dish.position(0,.394,0),[.37,1.915,1.625],44.8,.493,1.271,.931);
    case 'watch':return shot([-9.276,28.41,28.97],[-11.847,3.42,17.184],38.37,4.8,1.066,.972);
    case 'third':return shot([-9.672,14.577,23.735],[-11.678,3.962,17.23],31.38,2.46,1.237,1.13);
    case 'leaf':return shot([15.4,33.5,30.24],[11.7,2.87,16.66],43.23,8.116,.976,.872);
    case 'lift':return shot([12.479,31.687,42.654],[9.482,35.344,15.756],39,2.79,1.62,.896);
    case 'sea':return shot([1.5,43.924,23.3],[0,37.11,-45],55.93,70,.311,.682,104.5);
    case 'bird':return shot([-18,28,-28],[-28,15.4,-65],37.85,8.51,1.14,1.063);
    case 'pane':return shot([-25.81,37.628,-4.6],[-25.81,35.092,-45.728],42.811,6.719,.193,.591);
    case 'letter':return shot([-32.14,23.376,47.21],[-38.424,.75,30.77],34.421,3.2,1.208,1.073);
    case 'seal':return shot([31.693,14.851,43.693],[35.89,5.472,30.814],33.867,3.881,1.322,.579);
    default:throw Error('unknown viewpoint')
  }
}
const breadth=p=>p.eye.distanceTo(p.to);
function swing(a,b,x){
  const d=breadth(a),e=breadth(b);
  const w=geometrical(d,e,x);
  // Logarithmic dolly. The difference between the two look-at points is
  // travelled first on the way in, last on the way out. A long lateral
  // move between stations passes above the glass cases.
  const bias=abs(d-e)<.0001?x:clip((d-w)/(d-e),0,1);
  const between=lerp(a.to,b.to,bias);
  const dirA=a.eye.clone().sub(a.to).normalize(),dirB=b.eye.clone().sub(b.to).normalize();
  const dir=dirA.lerp(dirB,x).normalize();
  const eye=between.clone().addScaledVector(dir,w);
  const crossing=diff(a,b)*.246+max(0,abs(a.eye.x-b.eye.x)-24)*.197;
  const arc=sin(PI*x)*min(crossing,w*.244);
  eye.y+=arc*.577;eye.z+=arc*.227;
  const change=eye.distanceTo(between)/w;
  return pose(eye,between,mix(a.fov,b.fov,x),
    geometrical(a.spread,b.spread,x)*change,mix(a.iris,b.iris,x),mix(a.fit,b.fit,x),
    geometrical(a.focus,b.focus,x)*change)
}
export function tripod(s){
  let name='desk',aspect=1.63,pan=0,zoom=1;
  let dims={w:1040,h:680},headroom=.05;
  let rest=destination(s,name,pan,aspect),path=[];
  let magnification=1,last=-1,current=rest;
  let left=0,up=0;
  const goal=k=>destination(s,k,pan,aspect);
  function size(w,h){
    dims={w,h};aspect=w/h;
    headroom=clip((h<380?32:w<640?78:47)/h,.018,.137)
  }
  function start(to,now,instant=false,via=[]){
    const place=goal(to);
    name=to;zoom=1;left=up=0;
    path=[];rest=current;
    if(instant){current=place;magnification=1;return now}
    let prior=rest;
    for(const key of [...via,name]){
      const n=goal(key),distance=diff(prior,n);
      if(distance<.001&&abs(prior.fov-n.fov)<.01&&key!==name)continue;
      const u=abs(Math.log(breadth(n)/breadth(prior)));
      const lift=name==='lift'||key==='leaf'&&prior.to.y>24;
      const end=now+max(lift?1.387:.487,clip(.368+sqrt(distance)*.0614+u*.167,.487,1.47)*(via.length?.793:1));
      path.push({key,now,end});
      now=end;prior=n
    }
    return now
  }
  function scroll(factor){zoom=clip(zoom*factor,1,2.437);if(zoom===1)left=up=0}
  function panBy(x,y){
    if(zoom>1.002){
      const limit=zoom-.993;
      left=clip(left+x*2,-limit,limit);up=clip(up+y*2,-limit,limit)
    }else if(name==='desk')pan=clip(pan-x*max(1.32,1.84*aspect),-1,1);
  }
  function aim(t,shift=0,dx=0,dy=0,flat=false){
    const dt=last<0?0:clip(t-last,0,.16);last=t;
    while(path.length&&path[0].end<=t)rest=goal(path.shift().key);
    if(path.length){
      const {key,now,end}=path[0];
      current=swing(rest,goal(key),smooth(now,end,t))
    }else current=goal(name);
    const {eye,to,fov,spread,iris,focus,fit}=current;
    const e=eye.clone(),a=to.clone();
    if((dx||dy)&&!path.length&&name!=='pane'){
      const f=e.distanceTo(a)*.017;
      e.x+=dx*f;e.y+=dy*f
    }
    magnification=mix(magnification,zoom,flat?1:1-exp(-14*dt));
    if(abs(magnification-zoom)<.00027)magnification=zoom;
    const widen=max(1,fit/max(.319,aspect));
    const allowance=name==='desk'?1:1+min(.144,82/dims.h)*smooth(.774,1.232,aspect);
    const theta=2*Math.atan(Math.tan(fov*.5*R)*widen*allowance/magnification)/R;
    const fluid=clip((1-shift)*headroom,0,.158);
    const ox=left,oy=-fluid+up;
    return {eye:e,to:a,fov:min(97.6,theta),option:{spread,iris,focus,ao:3.61,ox,oy}}
  }
  return {size,start,aim,scroll,panBy,
    resting:()=>!path.length&&magnification===zoom,zoom:()=>zoom,span:()=>pan,
    slide:v=>{pan=clip(v,-1,1)},name:()=>name}
}
