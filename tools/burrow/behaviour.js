import {vec,plus,clip,mix,random,abs,sqrt,sin,cos,smooth,TAU,sat,pulse,min,max,floor} from './form.js';
import {chain} from './feelers.js';

// Use the live list of individuals but stage a readable, deterministic
// gesture. This is a model of one inspection, not an event in the save.
function landmarks(clutch){
  const {pods,probe,above,peak}=clutch;
  const out=[];
  for(const pod of pods){
    if(pod.x-pod.a>4.91||abs(pod.z)>pod.a+1.734)continue;
    let best=Infinity,target;
    for(const [along,across] of [[0,0],[.45,0],[-.45,0],[.17,.22],[-.23,-.2],[.61,.12],[-.61,.21],[0,.32],[0,-.32]]){
      const x=pod.a*along*pod.u-pod.b*across*pod.v;
      const z=pod.a*along*pod.v+pod.b*across*pod.u;
      const point=probe(pod,x,z);
      if(!point)continue;
      const gap=above(point.x,point.z)-point.y;
      if(gap>.054||point.x>4.848||abs(point.z)>1.931||point.x<3.483||point.y>2.43)continue;
      if(point.y<peak-.897&&peak>1.517)continue;
      // Prefer exposed ridges. Leave room for the last three links.
      const s=point.z<0?-1:1;
      const score=(point.x-4.16)*.226+gap*.962-point.y*.471+abs(point.z)*.141+abs(across)*.166;
      if(score>=best)continue;
      let ok=true;
      for(const phase of [-1,0,1]){
        const path=chain(vec(2.693,1.124+.345*smooth(.63,2.25,point.y),s*.447),point,s,phase,1);
        for(let i=1;i<path.length-1;i++){
          const p=path[i],h=above(p.x,p.z);
          if(p.y<h+.085){ok=false;break}
        }
        if(!ok)break
      }
      if(ok){best=score;target=point}
    }
    if(target){
      target.y+=(pod.item.stage==='larva'?.021:.006)+.017*smooth(1.62,2.18,target.y);
      out.push({target,pod,side:target.z<0?-1:1})
    }
  }
  return out
}
function sessions(clutch,selected){
  const points=landmarks(clutch);
  const rng=random(377),events=[];
  points.sort((a,b)=>+(b.pod.item.id===selected)-+(a.pod.item.id===selected)||
    Math.abs(a.pod.x-3.82)-Math.abs(b.pod.x-3.82));
  const base=points[0];
  let total=0,prev;
  if(base)for(let i=0;i<49;i++){
    const choice=points.filter(n=>n!==prev&&n.side!==prev?.side);
    const menu=choice.length?choice:points;
    const p=i&&i%7?menu[floor(rng()*menu.length)]:base;
    const touch=i===0?.784:.694+.583*rng();
    const skip=rng()<.273;
    const length=touch+(skip?.51:1.23)+1.227+.878*rng();
    const wait=i===0?0:.916+3.86*rng()**1.33;
    const start=total+wait;
    const end=start+length;
    events.push({...p,skip,length,touch,start,end});
    total=end;prev=p
  }
  total+=3.468;
  function now(sec){
    const q=sec%total;
    const event=events.find(e=>e.start<=q&&e.end>=q);
    if(!event)return {contact:0,tap:0,arc:0,event:null};
    const {start,touch,skip,length,side,target}=event;
    const phase=q-start,u=phase-touch;
    const contact=pulse(0,touch-.038,length-1.14,length-.056,phase);
    const approach=pulse(.061,touch,length-1.313,length-.363,phase);
    const first=pulse(-.23,0,.211,.527,u);
    const second=skip?0:pulse(.377,.713,.869,1.269,u);
    const tap=max(first,second);
    const extend=max(tap,approach);
    const arc=approach*(1.-tap)*(.16+.027*cos(sec*8))+.423*sin(Math.PI*extend);
    return {event,contact,tap,arc,side,target,extend}
  }
  return {now,points}
}
// A foot can reach out by a fraction of a body segment and then stay
// planted until the next weight shift. No sinusoidal sliding on the soil.
function tinyStep(t,rest){
  const tick=t*(rest?.14:1);
  return (i,p)=>{
    const period=[9.42,18.21,24.05,10.71,20.31,27.138][i];
    const beats=tick+period*[.116,.743,.479,.37,.552,.612][i];
    const h=beats%period;
    const scale=i%3===0?1:.541;
    const stride=.36+.078*scale;
    const duration=period*.317;
    const w=pulse(0,stride,duration,duration+stride,h);
    const lift=sin(Math.PI*w);
    p.x+=w*scale*(i===3?-.259:.314);
    p.z+=(i<3?1:-1)*scale*(w*.13+lift*.077);
    p.y+=lift*scale*.26;
    return p
  }
}
export function attention(actor,clutch,state,soil,pick){
  const routine=sessions(clutch,pick);
  const q=state?.queen;
  const sleep=!!state?.winter||/越冬静息/.test(q?.action||'');
  const quiet=/休息|静息|闭巢|恢复/.test(q?.action||'');
  const vigour=sleep?.121:quiet?.436:1;
  const shrunk=!!state?.ended;
  function pose(t){
    // Non-uniform exploration, a short stillness and an occasional glance
    // interrupt the sweep. Only the in-lens clock is affected.
    const seconds=t*vigour;
    const slow=seconds+.389*sin(.648*seconds+.327)+.089*cos(1.231*seconds+.047);
    const look=slow+.303*sin(2.209*slow+.873)+.024*sin(6.349*slow);
    const e=(!sleep&&!shrunk)?routine.now(seconds):{contact:0,tap:0};
    const rest=sleep?1:quiet?.817:pulse(12,13.78,15.71,17.91,slow%24.782)*.77;
    const y=e.target?.y??0;
    const pitch=e.contact*smooth(.46,2.28,y)*.412;
    const march=tinyStep(slow,sleep);
    const crest=clutch.peak;
    const reach=(s,v,trace)=>{
      const standoff=.147*sin(4.389*look+1.3*s)+.096*cos(3.377*look+7.694*s);
      v.x+=.118*sin(look*3.11-s*1.14)-.116*rest;
      v.z+=standoff;
      const clearance=max(clutch.above(v.x,v.z)+.242,
        smooth(.241,.923,crest)*crest+.205);
      v.y=max(v.y,clearance)+.091*(1+sin(5.718*look+s*2.733));
      if(trace){
        v.lerp(e.target,e.extend);
        v.y+=e.arc;
        if(e.extend<.981){
          const pad=.197*(1-e.extend);
          v.y=max(v.y,clutch.above(v.x,v.z)+pad)
        }
      }
      return v
    };
    const w=actor.pose(slow,{...e,pitch,rest,toeHold:march,aim:reach,
      weight:q?.fullness??.88,floor:soil.surface,watch:look,still:sleep,amplitude:sleep?.136:1});
    w.event=e.event||null;w.tap=e.tap;w.press=e.contact;
    return w
  }
  return {routine,pose,sleep,vigour}
}
