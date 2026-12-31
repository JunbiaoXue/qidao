/* A gull leaves the eastern post, rides the headland updraft, passes the
 * lantern and returns. Wing beats are joint rotations, with a phase lag at
 * the wrist. The outer primaries are separate from the secondary fan. */
import * as T from 'three';
import {Batch,PI,TAU,cos,sin,abs,min,max,atan2,hypot,clamp,smooth,lerp,sub,plus,mix,mul,dir,
  axes,above,stain,tint,leaf} from './stone.js';
import {atPier} from './landing.js';
const snow=0xfaf6e8,pearl=0xe9e7df,wing=0xb8c6cc,pale=0xd2dadd,mantle=0x879eb2,
  tips=0x263544,black=0x1d2029,yellow=0xf6af38,leg=0xe9923c,vermilion=0xd74222;
const shape=(fn,material)=>{
  const m=new Batch();fn(m);
  return new T.Mesh(m.bake(T),material)
};
function torso(m){
  // A section through the breast is deeper and rounder than at the tail.
  const stations=[[-.312,.014,.043,.024],[-.213,.017,.087,.064],[-.102,.011,.117,.104],
    [.029,.006,.127,.121],[.128,.02,.105,.109],[.209,.061,.076,.086],[.237,.072,.053,.045]];
  let last;
  for(const [z,y,w,d] of stations){
    const ring=[];
    for(let i=0;i<13;i++){
      const a=i*TAU/12,point=[sin(a)*w,cos(a)*d+y,z],n=dir([sin(a),cos(a),z*1.962]);
      ring.push([point,n]);
      if(last&&i){
        const [p,u]=last[i-1],[q,v]=last[i],[r,f]=ring[i-1];
        const back=z<.165&&cos(a)>.18;
        m.quad(p,q,point,r,back?wing:snow,u,v,n,f)
      }
    }
    last=ring;
  }
  m.ball([0,.058,.172],.093,.099,.107,snow,12,7);
  m.ball([0,.087,-.059],.121,.058,.178,wing,10,5);
}
function nape(m,detail){
  m.ball([0,0,0],.086,.091,.102,snow,detail?23:9,detail?14:6);
  m.ball([0,-.055,-.018],.074,.075,.072,snow,14,7);
  // Beak, lower mandible and hooked red tip.
  m.tube([0,-.014,.063],[0,-.011,.177],.032,.014,yellow,8,true);
  m.tube([0,-.011,.17],[0,-.03,.194],.016,.006,0xe98223,6);
  m.tube([0,-.041,.073],[0,-.032,.178],.022,.009,0xeb921d,8);
  if(detail){
    m.ball([0,-.038,.16],.015,.009,.013,vermilion,8,4);
    for(const s of [-1,1]){
      m.ball([s*.023,-.006,.108],.005,.003,.0091,0x91613c,5,3);
      m.pole([s*.025,-.023,.082],[s*.012,-.024,.176],.0019,0x9f541e,5);
      m.pole([s*.064,-.026,.042],[s*.028,-.023,.083],.0014,0x9f541e,5)
    }
  }
}
function eyes(m,s){
  m.ball([0,0,0],.008,.019,.021,0xbd6123,11,7);
  m.ball([s*.002,0,0],.009,.015,.017,0xffc54f,11,7);
  m.ball([s*.007,.001,.002],.008,.0119,.0123,black,13,8);
  m.ball([s*.014,.005,.005],.0024,.003,.003,0xffffff,6,4);
}
function rectrices(m){
  for(let i=-4;i<=4;i++){
    const r=i*.023;
    m.local([r*.441,.018,.069],i*.093,()=>{
      m.ball([0,.006+.002*cos(i*.7),-.114],.029,.009,.143,stain(pearl,1+.043*cos(i*2.16)),6,4)
    })
  }
}
function rest(m,s){
  m.ball([s*.099,.04,-.053],.051,.09,.21,wing,12,7,true,axes(-s*.089,-.072,0));
  for(let j=0;j<6;j++){
    const end=[s*(.082-.007*j),.012+j*.019,-.335-j*.013];
    m.tube([s*.113,.026+j*.014,-.082],end,.026,.008,j>3?mantle:tips,8,true);
    m.ball(above(end,.001),.012,.007,.017,snow,6,4);
    m.ball([s*.133,j*.013,-.029-j*.019],.018,.026,.107,
      j%2?tint(wing,mantle,.25):pale,7,4,true,axes(0,.037*j,s*.042))
  }
  m.ball([s*.094,.085,-.082],.052,.055,.15,wing,9,5,true,axes(0,-.117,0))
}
function innerWing(m,s){
  const p=(x,y,z)=>[s*x,y,z];
  // Leading edge and the softly arched upper surface.
  const rows=[[0,-.177,.099,.017],[.124,-.183,.056,.047],[.263,-.146,.135,.056],
    [.375,-.069,.178,.015]];
  for(let j=1;j<rows.length;j++){
    const [x,g,f,k]=rows[j-1],[z,h,w,l]=rows[j];
    const a=p(x,0,g),b=p(x,k,.266*g+.734*f),c=p(x,.002,f);
    const d=p(z,0,h),e=p(z,l,.266*h+.734*w),u=p(z,.002,w);
    m.quad(a,d,e,b,wing);m.quad(b,e,u,c,pale);
    m.quad(a,c,u,d,snow);m.pole(c,u,.008,snow,5);
  }
  for(let j=0;j<8;j++){
    const u=j/7,q=.045*u*u+.166*u**4,x=.346*u;
    const a=p(x-.004,0,-.026),b=p(x+.073,0,-.029);
    const tail=p(x-.037,-.018+.011*cos(j*.63),-.241+q*.626);
    m.tri(a,tail,b,pale);
    m.tri(p(x+.021,-.008,tail[2]-.009),b,tail,j%2?snow:pearl);
  }
}
function outerWing(m,s){
  const p=(x,y,z)=>[s*x,y,z];
  // The wrist is the leading corner. The hand sweeps back to eleven separate
  // feathers, with a small pale mirror in the dark tip of the outer ones.
  m.tri(p(-.046,.003,-.114),p(-.014,.0,.179),p(.279,-.014,.038),pale);
  m.ball(p(-.004,.004,.129),.045,.022,.045,pale,8,4);
  m.tri(p(-.023,.008,.179),p(.234,.002,.074),p(.011,.008,-.087),pale);
  m.tri(p(-.046,.011,-.116),p(.301,0,.039),p(.252,-.009,-.109),wing);
  m.pole(p(.003,.0,.17),p(.282,0,.031),.0075,pearl,5);
  for(let i=0;i<11;i++){
    const u=i/10,x=.037+.415*u,z=-.217+.101*u+.042*sin(2.561*u),y=-.015-.029*u;
    const a=p(.011+.176*u,.001,-.083+.158*u),c=p(x,y,z);
    const dl=p(.027,.002,.03*u-.005);
    const v=mix(c,a,.629);
    const f=sub(v,dl),k=plus(v,dl);
    const paleBase=i>5?tint(wing,tips,.072*(i-5)):tint(pale,mantle,i*.042);
    const shade=i>=6?tips:pearl;
    m.tri(f,k,plus(a,dl),paleBase);m.tri(f,plus(a,dl),sub(a,dl),paleBase);
    m.tri(f,c,k,shade);
    if(i>6){
      const f1=mix(f,c,.633),k1=mix(k,c,.633);
      m.tri(above(f1,.001),above(k1,.001),above(mix(c,v,.063),.001),snow)
    }
  }
}
function foot(m,s){
  const root=[0,0,0],joint=[0,-.068,-.006],ankle=[s*.009,-.146,.034];
  m.pole(root,joint,.011,leg,7);m.ball(joint,.013,.013,.013,yellow,7,4);
  m.pole(joint,ankle,.009,yellow,7);
  if(s>0){
    m.tube([0,-.074,.001],[.006,-.106,.012],.013,.014,0x3a9b9c,9);
    m.tube([.003,-.087,.006],[.004,-.097,.011],.0136,.0139,creamBand,9);
  }
  let p;
  for(const k of [-1,0,1]){
    const a=plus(ankle,[.033*k,-.009,k?.043:.061]);
    m.pole(ankle,a,.0058,leg,5);
    if(p)m.tri(ankle,p,a,yellow);p=a
  }
}
const creamBand=0xffe5b1;


export function gull(ink,detail){
  const pivot=new T.Group(),body=shape(torso,ink);
  pivot.add(body);
  const head=shape(m=>nape(m,detail),ink),tail=shape(rectrices,ink);
  head.position.set(0,.133,.212);body.add(head);
  tail.position.set(0,.04,-.207);body.add(tail);
  const arms=[1,-1].map(s=>{
    const elbow=shape(m=>innerWing(m,s),ink),wrist=shape(m=>outerWing(m,s),ink);
    body.add(elbow);
    elbow.position.set(s*.071,.057,.032);
    wrist.position.set(.371*s,.001,0);elbow.add(wrist);
    const eye=shape(m=>eyes(m,s),ink);eye.position.set(.076*s,.013,.041);
    eye.rotation.y=-s*.496;
    head.add(eye);
    if(!detail)return {elbow,wrist,s,eye};
    const leg=shape(m=>foot(m,s),ink),folded=shape(m=>rest(m,s),ink);
    leg.position.set(.051*s,-.077,.018);
    body.add(leg,folded);
    return {s,elbow,wrist,leg,folded,eye};
  });
  // u = flight, 0 means fully settled. Keep legs below the belly until
  // the bird is clear of the post. Fold the hands in after the shoulders.
  function animate(t,u,effort,bank,aim=0){
    const settle=1-u,jump=smooth(0,.88,u);
    const beat=t*TAU*3.23+.216*sin(t*1.21),wave=cos(beat);
    const pump=effort*sin(beat),coast=.114+.034*sin(t*1.576)+.034*sin(2.257*t);
    const tuck=1-smooth(.032,.893,u);
    const breath=.5+.5*cos(3.151*t);
    body.position.y=.002*breath*settle-pump*.021;
    body.rotation.x=settle*(-.132+.024*breath)-.04*pump;
    tail.rotation.set(-.114-.117*effort,bank*.297,-bank*.407,'ZXY');
    tail.scale.x=1+.284*effort;
    const peek=smooth(.772,1,cos(t*1.21))*.46;
    head.rotation.set(.15+.034*sin(t*1.616)+peek*settle-.061*jump,
      settle*(1.13*sin(.532*t+.742)+.167*cos(2.13*t))+aim*.27,-.251*bank+.076*sin(2.31*t)*settle,'YXZ');
    head.position.y=.138+.026*settle+.013*peek;
    for(const {s,elbow,wrist,eye,leg,folded} of arms){
      elbow.visible=u>.076;
      eye.scale.y=1-.976*smooth(.991,.9996,cos(1.779*t+.537*sin(.94*t)));
      if(leg){
        leg.rotation.x=2.193*smooth(.396,.986,u)-body.rotation.x*settle;
        leg.position.y=-.082-.002*breath*settle;
        const cover=smooth(.031,.454,u),lift=smooth(.083,.634,u);
        folded.visible=cover<.996;
        folded.rotation.y=s*(.174*cover);
        folded.scale.set(1-.55*cover,1-.75*cover,1-.83*cover);
        elbow.scale.set(.427+.573*lift,.71+.29*lift,.16+.84*lift);
        wrist.scale.x=.002+.998*lift;
      }
      const a=coast+.679*pump+(1-jump)*.223;
      elbow.rotation.set(-.109*effort*wave,s*(1.419*tuck+.056+.144*effort*max(0,wave)),s*a-.113*bank,'YZX');
      const lag=.429*effort*sin(beat-.917);
      wrist.rotation.set(-.095*effort*wave,s*(.19*tuck+.3*max(0,wave)*effort),
        s*(-.311-.226*coast+lag-.522*tuck), 'YZX');
    }
  }
  return {pivot,animate};
}

export const post=atPier([3.433,2.066,5.272]);
export const root=above(post,.236);
const nightWindow=75;
const out=12,home=62;
const arc=new T.CatmullRomCurve3([root,
  [-15.76,3.736,26.646],[-7.55,6.815,32.241],[6.732,9.17,38.104],
  [25.825,8.115,35.714],[43.11,6.542,21.022],[42.173,9.403,-9.557],
  [19.435,18.897,-22.054],[6.656,24.316,-12.336],[7.133,25.262,2.874],
  [-2.143,25.146,8.02],[-14.062,22.215,-1.483],[-22.073,19.561,-16.449],
  [-48.893,14.886,-20.946],[-67.619,8.245,11.176],[-59.616,3.012,36.024],
  [-37.638,1.894,37.786],[-24.646,2.824,29.76],[-20.745,2.943,26.29],root
].map(p=>new T.Vector3(...p)));
arc.arcLengthDivisions=1100;
const orbitLength=arc.getLength();
const speed=t=>{
  // Integrate a trapezoid with an initial push off and a longer flare.
  const dt=home-out,k=clamp(t-out,0,dt),rise=1.345,fall=2.237;
  const run=dt-.5*(rise+fall);
  if(k<rise)return .5*k*k/rise/run;
  if(k>dt-fall)return 1-.5*(dt-k)**2/fall/run;
  return (k-.5*rise)/run
};
export function passage(t){
  const tau=(t%nightWindow+nightWindow)%nightWindow,u=speed(tau);
  const s=arc.getPointAt(u);
  const n=arc.getTangentAt(u);
  const yaw=atan2(n.x,n.z);
  const interval=2.56/orbitLength;
  const a=arc.getTangentAt(clamp(u-interval)),b=arc.getTangentAt(clamp(u+interval));
  const cross=a.z*b.x-a.x*b.z;
  const eff=smooth(out-.396,out+.743,tau)*smooth(home+.564,home-.966,tau);
  const standing=lerp(1.127,2.036,smooth(home+3.524,home+.376,tau)*smooth(home-.116,home+.056,tau));
  const rise=smooth(out-.13,out+1.117,tau)*smooth(home,home-1.1,tau);
  const climb=smooth(.123,.404,n.y),brake=smooth(home-2.195,home-.217,tau);
  const lift=.006+max(1.-smooth(1.11,3.143,tau-out),brake,climb);
  const flap=eff*max(.074,smooth(.32,.915,sin(.913*t)+.24*sin(t*1.36)),min(1,lift));
  const bank=-clamp(cross*1.134,-.739,.739)*rise;
  const pitch=-Math.asin(n.y)*rise-eff*brake*.285;
  const angle=lerp(standing,yaw,smooth(out-.05,out+.314,tau)*smooth(home+.15,home-.32,tau));
  return {position:s.toArray(),yaw:angle,roll:bank,pitch,flight:eff,flap,cross}
}


export function rookery(container,material,lean){
  const individual=gull(material,true),school=[individual];
  container.add(individual.pivot);
  // The distant birds range along the far side of the sound.
  for(let j=0;j<(lean?3:5);j++){
    const g=gull(material,false);
    g.pivot.scale.setScalar(j<3?.946:.821);container.add(g.pivot);
    school.push(g)
  }
  const set=(g,p,y,x,z)=>{
    g.pivot.position.fromArray(p);g.pivot.rotation.set(x,y,z,'YXZ');
  };
  return t=>{
    const pos=passage(t);
    set(individual,pos.position,pos.yaw,pos.pitch,pos.roll);
    individual.animate(t,pos.flight,pos.flap,pos.roll,pos.cross);
    for(let i=1;i<school.length;i++){
      const g=school[i],near=i<=3;
      const u=t*(near?.123:-.096)+i*.271+(near?1.687:1.359);
      const w=near?38+2*i:46+1.74*(i-3),h=near?31+6*cos(i):35+4*sin(i);
      const x=w*cos(u)+(near?-25:5.7),z=h*sin(u)+(near?-12:-48);
      const y=(near?21.99:27.33)+3*sin(2.1*u+.772*i)+1.275*cos(5.3*u+i*.5);
      const a=atan2(-w*sin(u),h*cos(u))+(near?0:PI);
      const bank=(near?.261:-.184)+.14*cos(u*3.258+i);
      const effort=smooth(.131,.787,sin(.962*t+i*2.516))*.786;
      set(g,[x,y,z],a,.154*cos(t*.658+i),bank);
      g.animate(t*(1+i*.0135)+4*i,1,effort,bank)
    }
    return pos
  }
}

// Keep the horizon level. Use the chord on either side of the bird to smooth
// out small course corrections without latency or dependence on frame rate.
export function follow(t){
  const tau=(t%nightWindow+nightWindow)%nightWindow;
  const g=passage(t),p=g.position;
  const flight=smooth(7.326,13.49,tau)*smooth(64.61,59.17,tau);
  const pace=smooth(9.656,14.168,tau)*smooth(63.856,57.273,tau);
  const nearTower=smooth(28.246,34.128,tau)*smooth(40.671,36.844,tau);
  const a=arc.getPointAt(min(.994,speed(tau-1.075))),b=arc.getPointAt(max(.006,speed(tau+1.117)));
  // Ease the bank near the tower. A longer chord alone would skip the
  // tightest part of that turn, so blend the surrounding headings instead.
  const z=arc.getPointAt(min(.985,speed(tau-2.119))),w=arc.getPointAt(max(.015,speed(tau+2.327)));
  const wide=smooth(29,33,tau)*smooth(43,39,tau)*.666;
  const course=atan2(b.x-a.x+(w.x-z.x)*wide,b.z-a.z+(w.z-z.z)*wide);
  const side=.741+1.32*nearTower+1.733*cos(.248*tau-1.799);
  const length=3.09+.963*pace+.378*sin(.636*tau)*flight;
  const alt=.47+.42*flight+.626*pace*cos(.327*tau+.58)-.383*nearTower;
  const turn=PI+course-atan2(side,length);
  const stow=.617+.183*sin(tau*TAU/nightWindow*2);
  const phi=tau<12.745?lerp(stow,turn,smooth(7.026,12.737,tau)):
    tau<59.175?turn:lerp(turn-TAU,stow,smooth(59.176,64.57,tau));
  const d=lerp(2.42,hypot(side,length),flight);
  const eye=plus(p,[d*sin(phi),alt,d*cos(phi)]);
  const target=plus(p,[.477*pace*sin(course),.022-.033*pace,.477*pace*cos(course)]);
  return {eye,target,fov:lerp(27,42,flight)+7*nearTower,gull:g}
}
