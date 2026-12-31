import {T,vec,PI,TAU,sin,cos,max,min,mix,floor,sqrt,pow,smooth,part,shape,sheet,ink,ball,random} from './lathe.js';
import {Gill,items,hour} from 'qidao:woodland';

// A small arrangement of the three pairs on log 1 at hour 314. The desk
// changes their spacing to fit under the bell. Identity, stage and
// proportions, down to the order of the folds, come from the old log.
const groups=[
  [-3.755, 9.581,-1.345,-.278],
  [-.212,  9.077, 2.214, .167],
  [5.485,  9.653,-1.426, .527],
  [6.711,  8.462, 2.409,-.681],
  [-3.469, 9.173, 2.29, -.22 ],
  [-1.977, 8.408, 2.613, .65 ]
];
const dye=colors=>colors.map(hex=>new T.Color(hex));
const white=0xffffff;
function blend(colors,t){
  const v=min(1,max(0,t))*(colors.length-1);
  const j=min(floor(v),colors.length-2);
  return colors[j].clone().lerp(colors[j+1],v-j)
}
export function mushroom(g,f,[x,y,z,yaw]){
  const a=Gill.anatomy(f,f.age);
  const {stem,lean,crown,radius:R,folds,cap,position,crest,phase,baseSeed,pal}=a;
  const r=random(f.seed+398),l=.1047*f.scale;
  const p=part(g,x+l*lean*cos(yaw),y+stem*l,z-l*lean*sin(yaw),yaw,'cap'+f.id);
  p.scale.setScalar(l);
  const side=dye(pal.fold),skin=dye(pal.stipe),top=dye(pal.top);
  const brim=new T.Color(pal.rim),edge=new T.Color(pal.edge);
  const little=f.id>8,largest=f.id===5||f.id===7;
  const thin=g.userData.shop.lean;
  const detail=(normal,small)=>Math.ceil((little?small:normal)*(thin?.687:1));
  const pieces=detail(largest?144:91,46);
  const A=detail(largest?26:18,13);
  // The slightly asymmetric stem continues into the bark below the moss.
  const trunk=sheet(detail(27,11),detail(42,23),(s,v)=>{
    const u=s*1.087-.087,b=max(0,u);
    const angle=v*TAU;
    const w=angle+.12*sin(b*7+baseSeed)+.025*sin(b*18+phase);
    const rho=a.thick(b)*(.984+.029*sin(4*w+phase)+.023*sin(6*w+baseSeed)+.008*cos(37*w)+.006*cos(79*w));
    return vec(a.center(b)-lean+rho*cos(angle),stem*(u-1)+crown*.28*b**9-(little?5.:0)*max(0,1.-s*6.),
      rho*sin(angle)+R*.08*sin(PI*b)*sin(baseSeed))
  },{close:true,tint:(u,v)=>{
    const t=v*TAU,k=.649+.181*cos(t+phase)+.15*cos(3*t-1.426)-.261*pow(u,4);
    const color=blend(skin,k);
    const twist=t+.018*sin(u*7+baseSeed)+.015*sin(19*u);
    return color.multiplyScalar((.967-.321*u**4-.49*(1.-u)**5)*(.93+.114*cos(31*twist+u*3)+.644*r()*.21))
  }});
  shape(p,trunk,ink(white,.611,0,8,.134));
  const roof=sheet(A,pieces,(s,v)=>{
    const t=.0002+.9998*sin(.5*PI*s),b=v*TAU;
    return vec(...cap(...position(t,b,true)))
  },{close:true,tint:(s,v)=>{
    const t=sin(.5*PI*s),b=v*TAU;
    const shade=.37+.189*cos(3*b+t*5+phase)*t+.129*sin(6*b+2.14*t)*t+.116*t;
    const score=.897+.047*cos(3.*b+phase)+.076*sin(b*8.46+t*7)+.089*r();
    const colour=blend(top,shade+.13*t+.141*pow(1-t,3)).multiplyScalar(score);
    colour.lerp(edge,smooth(.769,1,t)*.619);
    colour.lerp(brim,smooth(.943,1.,t)*.733);
    return colour
  }});
  shape(p,roof,ink(white,f.k===1?.352:.429,0,11,.251));
  const selvage=sheet(3,pieces,(s,v)=>{
    const t=v*TAU,a=position(1,t,true),b=position(1,t,false);
    const k=1+.008*sin(s*PI);
    return vec(...cap(mix(a[0],b[0],s)*k,mix(a[1],b[1],s),mix(a[2],b[2],s)*k))
  },{close:true,tint:(s,v)=>brim.clone().lerp(side[2],s*.341).multiplyScalar(.943+.11*sin(v*TAU*41))});
  shape(p,selvage,ink(white,.482,0,8,.553));
  const base=sheet(detail(9,6),pieces,(s,v)=>vec(...cap(...position(s,TAU*v,false))),
    {close:true,flip:true,tint:(s,v)=>blend(side,.02+.398*s**3).multiplyScalar(.516+.263*cos(TAU*v+phase))});
  shape(p,base,ink(white,.736,0,8,.281));
  if(!little){
    const segments=thin?[[1,0],[0,1],[-1,0]]:largest?[[1.02,0],[.89,.888],[0,1],[-.89,.888],[-1.02,0]]:[[1,0],[.71,.951],[-.71,.951],[-1,0]];
    for(const b of folds){
      const sections=detail(largest?14:9,7);
      const fold=sheet(sections,segments.length-1,(u,v)=>{
        const t=mix(b.base,b.reach,u),[shift,depth]=segments[Math.round(v*(segments.length-1))];
        const width=(.0051+.0014*b.wave+.00084*sin(17*t+b.a)+.0027/(t+.21))*(.72+.28*sin(u*PI));
        return vec(...crest(t,b,depth,width*shift))
      },{tint:(u,v)=>{
        const [across,depth]=segments[Math.round(v*(segments.length-1))];
        const t=mix(b.base,b.reach,u);
        const shade=blend(side,.091+.214*t+.271*depth+.068*across+.097*cos(8*b.a+phase+t*2));
        shade.lerp(brim,smooth(.762,1,depth)*.719);
        return shade.multiplyScalar(mix(.687,1,u)*(.889+.137*b.wave+.093*cos(u*7.+b.a*5)))
      }});
      shape(p,fold,ink(white,.539,0,8,.397))
    }
  }
  if(!little&&!thin){
    const pearl=ink(0xfff7dd,.252,0,8,.314);
    for(let i=0;i<(largest?91:32);i++){
      const b=TAU*r(),s=.18+.738*sqrt(r());
      const [x,y,z]=cap(...position(s,b,true)),c=.109+.562*pow(r(),2.683);
      ball(p,pearl,x,y+.084,z,c,c*.653,c*.736,6)
    }
  }
  const release=(b,t)=>vec(...crest(t,folds[b],.983)).multiplyScalar(l).applyQuaternion(p.quaternion).add(p.position);
  const link='?cap=1.'+f.id+'&moment='+hour+'&face='+(f.burst<=hour?'print':'side')+'&ridge=17';
  return {link,...f,maturity:Gill.acts(f.age),n:folds.length,pos:p.position.clone(),radius:R*l,release}
}
export function samples(g){
  return items.map((f,i)=>mushroom(g,f,groups[i]))
}
