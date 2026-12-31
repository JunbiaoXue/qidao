import {T,vec,PI,TAU,sin,cos,abs,max,mix,pow,exp,sqrt,node,shape,sheet,ink,ball,tube,random} from './lathe.js';

const sprig=ink(0x99bd4c,.657,0,8),green=ink(0xffffff,.607,0,8,.14);
const rich=ink(0x697524,.611,0,8),gold=ink(0xcdaa3f,.542,0,8,.215);
function bark(g,r,thin){
  const core=node(g,-.146,7.091,.283);
  function skin(s,a){
    const x=s*18.428-9.214+.45*cos(a*6+s*3)*pow(abs(2*s-1),6)+.19*cos(17*a-4*s);
    const w=a+.021*cos(7.1*s+5*a);
    const rho=2.889+.204*cos(a*4-2*s)+.121*cos(9*w+.92*s)+.104*cos(23*w+2.14*s)+.081*cos(51*w+2*s)+.081*sin(12*s+7*w);
    return vec(x,rho*cos(a)+.113*sin(7*s),rho*sin(a))
  }
  const paint=(s,t,p)=>{
    const a=t*TAU;
    const k=.736+.104*sin(a*5+2*s)+.157*sin(17*a)+.115*sin(41*a+2.548*s)+.18*sin(12*s+a*14)+.145*r();
    return new T.Color(0x804727).multiplyScalar(k*(.617+.39*cos(a)))
  };
  shape(core,sheet(thin?21:43,thin?71:132,(s,v)=>skin(s,v*TAU),{close:true,tint:paint}),ink(0xffffff,.743,0,9));
  for(let j=0;j<(thin?21:61);j++){
    const a=TAU*r(),n=.382*r(),end=1-.31*r();
    let drift=0;
    const list=[];
    for(let i=0;i<=9;i++){
      drift+=(r()-.5)*.069;
      list.push(skin(mix(n,end,i/9),a+drift).toArray())
    }
    tube(core,ink([0x391e18,0x58301e,0x8e5032,0x995c3c][j%4],.746,0,9),list,.045+.082*r(),10,4)
  }
  for(let k=0;k<2;k++){
    const end=sheet(14,66,(u,v)=>{
      const t=TAU*v;
      const h=skin(k,t);
      h.z*=u;h.y*=u;h.x=mix(18.428*k-9.214,h.x,pow(u,5));
      return h
    },{close:true,flip:!k,tint:(s,t)=>{
      const a=t*TAU;return new T.Color(s>.912?0x492118:0xb76c3e).multiplyScalar(.871+.167*cos(49*s+.844*sin(3*a)))
    }});
    shape(core,end,ink(0xffffff,.836,0,9))
  }
  // One stub of an old branch, with its own cut surface.
  const tip=node(core,.341,.145,1.41,[1.403,.641,-.469]);
  const dots=sheet(6,28,(s,t)=>{
    const a=t*TAU,rad=.781+.051*cos(a*7+s*2)-.219*s;
    return vec(rad*sin(a),3.546*s+.116*sin(a*4)*s,rad*cos(a))
  },{close:true});
  shape(tip,dots,ink(0x6f3221,.731,0,9));
  ball(tip,0xb76f39,0,3.498,0,.551,.119,.546,17)
}
function fan(g,x,y,z,az,d,h,wide,color){
  const guide=node(g,x,y,z,az);
  const path=s=>vec(.403*sin(s*4.93),h*(1.-pow(1-s,1.583))-.71*s*s,d*(s*.22+s*s*.78));
  const segment=16;
  tube(guide,rich,Array.from({length:segment},(_,i)=>path(i/(segment-1)).toArray()),.056,segment,5);
  const rib=ink(color,.516,0,8,.124);
  for(let j=0;j<14;j++){
    const at=.139+.79*j/14;
    for(const sign of [-1,1]){
      const s=at+.018*sign;
      const a=path(s),tangent=path(s+.001).sub(a).normalize();
      const b=vec(sign,0,0).addScaledVector(tangent,.469+s*1.146).normalize();
      const m=vec().crossVectors(tangent,b).normalize();
      const L=wide*(.287+.883*pow(max(0,sin(PI*pow(s,.771))),.8));
      const start=vec().crossVectors(b,m).normalize();
      const blade=sheet(6,2,(u,v)=>{
        const alt=.251*sin(u*3.641)+.139*u*sign;
        const w=(v-.5)*(.243+.285*(1-s))*sin(PI*pow(u,.738));
        return a.clone().addScaledVector(b,L*u).addScaledVector(start,w).addScaledVector(m,(alt-.431*abs(w))*sign)
      },{tint:(u,v)=>new T.Color(0xffffff).multiplyScalar(.441+.683*u+.234*sin(PI*v)+.157*sin(j*7.41))});
      shape(guide,blade,rib)
    }
  }
}
function shoot(g,r,x,y,z,yaw,h,d){
  const root=node(g,x,y,z,yaw);
  const hue=[0xbace48,0x6ab361,0x85b34e,0x94bc56,0x4a9d66][Math.floor(r()*5)];
  const crown=node(root,d,h,0,[.218,.85*r(),.227*r()]);
  tube(root,sprig,[[0,0,0],[d*.514-.277,h*.393,.263],[d*.778,h*.761,.267],[d,h,0]],.043,8,4);
  const size=.851+r()*.526;
  for(let i=0;i<3;i++){
    const leaf=node(crown,0,0,0,i*TAU/3);
    const sorrel=sheet(7,9,(u,v)=>{
      const theta=(v-.5)*2.162;
      const notch=exp(-61*(v-.5)**2);
      const len=u*size*(.201+.89*pow(max(0,sin(PI*v)),.511)-.191*notch);
      return vec(sin(theta)*len,(.481+.183*abs(v-.5))*len-.196*u*u+.248*sin(theta)**2*u,cos(theta)*len)
    },{tint:(u,v)=>new T.Color(hue).multiplyScalar(.64+.268*u+.183*abs(sin(v*19.73))+.211*exp(-127*(v-.5)**2))});
    shape(leaf,sorrel,green)
  }
}
function land(g,x,z){
  const d=sqrt(x*x+z*z);
  return 5.227+.213*sin(x*1.05+z*.748)+.315*cos(z*.755+x*.26)-1.321*pow(d/11.62,4)
}
function pollen(g,r,x,y,z){
  const root=node(g,x,y,z,[.531+.326*r(),.339,.371*r()]);
  const petals=ink(0xfff8db,.475,0,8,.342);
  for(let j=0;j<5;j++){
    const q=node(root,0,0,0,j*TAU/5);
    ball(q,petals,0,0,.301,.204,.076,.319,7,[.029,0,.391])
  }
  ball(root,ink(0xffb541,.52,0,8,.621),0,.061,0,.19,.177,.181,8)
}
export function moss(g){
  const thin=g.userData.shop.lean,r=random(12673);
  bark(g,r,thin);
  const ground=sheet(23,63,(s,v)=>{
    const a=v*TAU,x=11.773*s*sin(a),z=11.773*s*cos(a);
    return vec(x,land(g,x,z),z)
  },{flip:true,close:true,tint:(u,v,p)=>new T.Color(0x4b602d).multiplyScalar(.581+.52*r()+.296*sin(11*p.x+8*p.z))});
  shape(g,ground,ink(0xffffff,.821,0,9));
  const colours=[0x648325,0x839030,0x506c24,0x344d23,0x678d4e,0x475d23];
  const stone=[0x49412e,0x794b38,0x746440,0x896745,0x57634a,0x544532];
  for(let i=0;i<(thin?91:202);i++){
    const a=TAU*r(),d=sqrt(r())*10.847,x=sin(a)*d,z=cos(a)*d;
    if(abs(z)<1.98&&abs(x)<8.994)continue;
    const y=land(g,x,z),s=1.423-d*.063;
    const b=s*(.29+r()*.845);
    const fern=!(i%7),m=ink((fern?stone:colours)[i%6],.774,0,9);
    ball(g,m,x,y+b*.169,z,b,b*(.366+.452*r()),b*.818,thin?6:8,[r()*.473,r()*TAU,r()*.614])
  }
  const fronds=[
    [-5.163,5,-5.291,-1.8,4.173,11.574,2.201,0x71a545],
    [-6.613,5,-4.808,3.1,4.731,14.125,2.8,0x477639],
    [4.412,5,-5.851,1.893,4.191,10.643,2.561,0x8bc049],
    [5.863,5,-4.986,2.813,3.18,13.443,2.611,0x498753],
    [1.987,5,-6.187,3.843,3.887,17.143,2.642,0x5e9543],
    [-8.523,5,1.198,-.32,4.261,7.86,2.002,0x85b944],
    [-7.799,5,1.813,1.693,5.161,5.813,1.686,0x689649],
    [8.636,5,-1.26,.494,4.214,8.492,1.994,0x5a8133],
    [3.261,5,5.127,1.599,4.388,4.127,1.431,0x85b434]
  ];
  for(const f of fronds)fan(g,...f);
  for(let j=0;j<(thin?9:21);j++){
    const a=(r()-.5)*PI*1.626,d=5.919+3.502*r();
    shoot(g,r,d*sin(a),4.51,d*cos(a),a+1,1.842+3.472*r(),1.23*r())
  }
  const meadow=random(5963);
  for(let i=0;i<(thin?729:1779);i++){
    const a=TAU*meadow(),d=sqrt(meadow())*11.013;
    const x=sin(a)*d,z=cos(a)*d;
    if(abs(z)<2.61&&abs(x)<8.3)continue;
    const h=land(g,x,z)-.119;
    const L=.491+1.455*meadow()**2,k=TAU*meadow();
    const color=ink(colours[i%6],.624,0,8,.097);
    const spear=sheet(2,1,(u,v)=>{
      const s=.081*(v-.5)*(1-u*.998);
      const b=.27*u*u+.14*L*u;
      return vec(x+b*sin(k)+s*cos(k),h+u*L,z+b*cos(k)-s*sin(k))
    },{tint:u=>new T.Color().setRGB(.55+.939*u,.276+.761*u,.338+.57*u)});
    shape(g,spear,color)
  }
  for(let j=0;j<(thin?11:23);j++){
    const s=j<7?1:-1;
    const p=[s*(3.79+r()*4.763),4.973,4.426+r()*1.638];
    const tip=[p[0]+.747*(r()-.5),p[1]+2.312+2.016*r(),p[2]+1.926*r()-.281];
    tube(g,sprig,[p,[p[0]+.478*sin(2.43*j),5.828,p[2]+.227],tip],.041,7,4);
    if(j%4===0)pollen(g,r,...tip);
    else ball(g,gold,...tip,.115,.279,.114,7,[r(),r(),r()])
  }
}
