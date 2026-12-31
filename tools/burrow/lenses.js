import {vec,diff,plus,lerp,TAU,sat,sin,cos,mix,min,max,abs,PI,clip,smooth,hypot} from './form.js';

// A pose describes the size of the field in the plane of the subject,
// independently of the camera distance. Moving closer changes perspective;
// widening a portrait frame does not move the camera through a wall.
const rad=Math.PI/180;
const shortest=a=>Math.atan2(sin(a),cos(a));
export function blend(u,v,t,crane=true){
  if(t<=0)return u;if(t>=1)return v;
  const t0=smooth(0,1,t),h=crane?sin(PI*t0):0;
  const angle=shortest(v.yaw-u.yaw);
  const lift=(.017+.136*abs(angle))*h;
  const d=diff(v.to,u.to).length();
  return {yaw:u.yaw+angle*t0,alt:min(1.5534,mix(u.alt,v.alt,t0)+lift),
    to:lerp(u.to,v.to,t0),depth:lerp(u.depth,v.depth,t0),
    dist:mix(u.dist,v.dist,t0)+h*(lift*3.91+.431*d),
    field:mix(u.field,v.field,t0)+h*(lift*2.74+.16*d),
    spread:mix(u.spread,v.spread,t0)}
}
export function orbit(spot){
  const {yaw,alt,dist,field,to,depth}=spot;
  const a=cos(alt);
  const dir=vec(sin(yaw)*a,sin(alt),cos(yaw)*a);
  const eye=plus(to,dir,dist);
  const focus=diff(eye,depth).dot(dir);
  return {dir,eye,focus:max(.16,focus),to,fov:clip(2*Math.atan(field*.5/dist)/rad,3.629,86.2)}
}
export function modify(a,dx,dy,zoom,panX,panY){
  const yaw=a.yaw+dx,alt=clip(a.alt+dy,.058,1.556);
  const shift=vec(cos(yaw),0,-sin(yaw)).multiplyScalar(panX)
    .addScaledVector(vec(-sin(yaw)*sin(alt),cos(alt),-cos(yaw)*sin(alt)),panY);
  const to=plus(a.to,shift);
  to.x=clip(to.x,-5.8,6.76);to.z=clip(to.z,-5.811,4.17);to.y=clip(to.y,.12,3.116);
  return {...a,to,depth:plus(a.depth,diff(to,a.to)),alt,yaw,field:a.field/zoom,
    spread:a.spread/max(1,zoom*.93)}
}
export function cameras(graph,state){
  const {brood,nurse,gesture}=graph;
  const {kids,pods,centre,peak,main}=brood;
  const adult=nurse?.item;
  const available=!!main&&kids.length;
  const eggs=available&&kids.every(a=>a.stage==='egg');
  const larvae=available&&kids.every(a=>a.stage==='larva');
  const pupae=available&&kids.every(a=>a.stage==='pupa');
  const group=eggs?'卵堆':larvae?'幼虫':pupae?'蛹茧':'幼体';
  const reach=gesture.routine.points[0];
  const full=smooth(.552,1.883,peak);
  let edge=-Infinity,span=0,xMax=4.91;
  for(const p of pods){
    edge=max(edge,p.a+p.x);span=max(span,Math.abs(p.z)+p.a);
    xMax=max(xMax,p.x+p.a)
  }
  const king=state.queen;
  const list=[];
  const map=new Map();
  function entry(id,name,description,position,part=id,who=king){
    const row={id,name,description,position,part,who};
    list.push(row);map.set(id,row)
  }
  // Arguments are azimuth, elevation, working distance, vertical size of
  // frame, protected width, centre, focal point, half depth of focus.
  entry('room','巢室','蚁后身边',({tall,fit,cast})=>{
    const c=.415*(xMax-5.15);
    if(tall)return fit(1.297,1.113,15.774,17.618+full*2,9.59+full*.73,
      vec(.364+c,.854,nurse?-1.17:-.023),vec(.137,1.239,0),3.774);
    return fit(.367,.238+.128*full,12.984+1.923*full,6.968+.773*full,13.64+full*2.429,
      vec(-.064+c,1.225,0),vec(.885,1.29,.46),1.81+full*.461)
  },'queen');
  entry('side','贴地','贴着土面看六足',({fit,tall})=>{
    if(tall)return fit(.966-.589*full,.218+.135*full,9.386,9.875,5.136,
      vec(1.591-.347*full,1.108,0),vec(1.931,1.116,.35),1.491);
    return fit(-.064,.087,14.47,6.77+.52*full,12.88+1.337*full,
      vec(-.142+.541*full,1.221,0),vec(.367,1.317,.05),2.213)
  },'middle');
  if(graph.exchange){
    entry('share','交哺','工蚁和蚁后',({fit,tall,cast})=>{
      const d=cast.exchange.centre;
      return fit(.068,.138,4.674,tall?3.731:2.653,tall?2.367:4.528,plus(d,vec(.048,.281,0)),d,.675)
    },'share',adult)
  }
  if(available){
    entry('touch','触角','贴近'+group,({fit,tall})=>{
      const d=reach?.target||main.top;
      if(full<.61){
        const sign=d.z<-.1?-1:1;
        const along=tall?.76:.267;
        const yaw=sign<0?PI-along:along;
        const at=lerp(vec(2.672,1.059,0),d,tall?.714:.522);
        return fit(yaw,.182+.141*full,4.527+.699*full,2.679+.951*full,3.877,
          at,d,.679+.22*full)
      }
      return fit(.095,.599,8.286,4.317,5.367,lerp(vec(2.046,1.15,0),d,.598),d,1.028)
    },'flagellum');
    entry('brood',group,group+'里的个体',({fit,tall})=>{
      const size=max(1.998,span*1.576+1.023*full,edge-3.276);
      const y=lerp(centre,main.top,.257);y.y=centre.y;
      const aim=lerp(main.top,y,.643);
      return fit(tall?-.094:.553,.538+.237*full,size*1.818,size*1.207,size*1.426,
        y,aim,.256*size)
    },'brood',main.item)
  }
  entry('eye','复眼','黑亮的六角小面',({fit,cast,tall})=>{
    const centre=plus(cast.eye,vec(.117,-.049,-.061));
    return fit(.536,.226,2.632,tall?2.451:1.468,1.207,centre,cast.eye,.173)
  },'eye');
  entry('jaw','大颚','颚缘的细齿',({fit,cast,tall})=>{
    const h=cast.skull;
    const c=vec(1.662+.113*full,-.139-.169*full,.06).applyMatrix4(h);
    const mark=vec(1.604,-.302,.17).applyMatrix4(h);
    return fit(mix(1.207,.155,smooth(.817,1.34,peak)),.365-.144*full,2.931,1.897,2.018,c,mark,.476)
  });
  entry('scar','翅痕','留下的翅痕',({fit,cast})=>{
    const mark=vec(-.193,.372,.866).applyMatrix4(cast.trunk);
    return fit(-.19,.344,3.184,1.747,2.16,mark,mark,.281)
  });
  entry('toe','跗节','触地的足尖',({fit,cast})=>{
    const p=cast.limbs[0],mark=lerp(p.toe,p.ankle,.328);
    return fit(.193,.196,2.423,1.217,1.421,plus(mark,vec(0,.129,0)),mark,.429)
  });
  if(adult)entry('nurse','工蚁','同室的工蚁',({fit,cast,tall})=>{
    const n=cast.nurse,at=plus(n.waist,vec(.097,0,.007));
    if(graph.exchange)return fit(.376,.441,5.761,3.387,5.637,at,at,.91);
    return fit(tall?-2.047:-3.237,1.038,6.44,4.34,5.206,at,at,1.472)
  },'worker',adult);
  entry('plan','俯瞰','从正上方看巢室',({fit,cast,tall})=>{
    const c=vec(.372*full+.073,.63,adult&&!graph.exchange?-.913:0);
    return fit(tall?1.483:0,1.521,14.414,tall?19.84:adult?11.841:10.213,
      tall?(adult?11.194:9.73):13.294+full*1.519,c,c,2.163)
  },'thorax');
  entry('tail','腹部','重叠的体节',({fit,cast,tall})=>{
    const x=vec(-3.088,.169,.4).applyMatrix4(cast.trunk);
    return fit(-.761,.323,8.121,4.371,6.37,x,plus(x,vec(-.407,0,.468)),1.181)
  },'abdomen');
  function lens(id,aspect,cast){
    const tall=aspect<.938;
    const fit=(yaw,alt,dist,height,width,to,depth,spread)=>{
      const field=max(height,width/aspect);
      return {yaw,alt,dist:max(dist,field*.638),field,to,depth,spread}
    };
    const row=map.get(id)||list[0];
    return row.position({fit,tall,cast})
  }
  const order=['room','side','share','touch','brood','eye','jaw','scar','toe','nurse','plan','tail'];
  const tour=['room','eye','jaw','share','touch','brood','nurse','toe','scar','tail','plan','side'];
  return {lens,list,map,group,tour:tour.filter(a=>map.has(a)),order:order.filter(a=>map.has(a))}
}
