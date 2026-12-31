import {T,vec,PI,TAU,sin,cos,min,max,pow,mix,lerp,smooth,part,node,ink,gloss,random,shape,ball,rod,tube,sheet} from './lathe.js';
import {membrane} from './pinion.js';
import facets from './facets.glsl';

const rootHair=ink(0x3c1d11,.323),spine=ink(0x211714,.37),
  caramel=ink(0xa85618,.451,0,8,.111),skin=ink(0xd78027,.443,0,8,.088),
  honey=ink(0xf5b34c,.416,0,8,.16),black=gloss(0x211318,.218);
const vertex=/* glsl */`
  varying vec3 P,F,N,extent;
  void main(){
    vec4 w=modelMatrix*vec4(position,1.);
    P=w.xyz;F=position;
    extent=normalize(modelMatrix[0].xyz);
    N=normalize(normal*mat3(inverse(modelMatrix)));
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`;
function spike(g,p,d,r=.017){
  const end=p.map((v,i)=>v+d[i]);
  const joint=p.map((v,i)=>v+.49*d[i]+[.012,.021,0][i]);
  rod(g,rootHair,p,joint,r,.72*r,5);
  rod(g,spine,joint,end,.731*r,.0009,5)
}
function eyes(face,s){
  const shop=face.userData.shop;
  const m=shop.make({side:{value:s}},vertex,facets,{side:T.FrontSide,defines:{SHADES:1}});
  m.userData.shadows=true;
  const set=part(face,.129,.019,.431*s,[0,.367*s,-.153]);
  ball(set,ink(0xf4983d,.459,0,8),0,0,-.037*s,.471,.581,.331,28);
  const lens=ball(set,m,0,0,0,.446,.554,.336,shop.lean?32:48);
  const r=random(14893);
  for(let i=0;i<29;i++){
    const q=i*TAU/29,a=.427*cos(q),b=.526*sin(q);
    if(a>.31)continue;
    const d=.089+.124*r();
    spike(set,[a,b,.118*s],[d*cos(q)-.044,d*sin(q),s*(.097+r()*.028)],.0081+.002*r())
  }
  return lens
}
function face(g){
  const head=part(g,1.127,.147,0);
  ball(head,skin,0,0,0,.56,.606,.663,29,[0,0,.195]);
  ball(head,caramel,-.212,-.051,0,.423,.52,.592,23);
  ball(head,rootHair,.083,.556,0,.261,.126,.254,17);
  for(let j=0;j<3;j++){
    const q=TAU*j/3;
    ball(head,gloss(0x691c15,.123),.085+.15*cos(q),.666,.131*sin(q),.082,.071,.082,14);
    ball(head,ink(0xffe9b1,.273,0,0,.632),.112+.15*cos(q),.724,.124*sin(q),.016,.018,.019,6)
  }
  const pair=[];
  for(const s of [-1,1]){
    pair.push(eyes(head,s));
    for(let j=0;j<4;j++){
      const x=-.147+.102*j;
      spike(head,[x,.562,.238*s],[x-.184,.269-.021*j,s*.143],.0141)
    }
    // Scape and pedicel, then the soft oval lobe and branched arista.
    const peg=node(head,.451,.055,.125*s,[-.084,s*.154,0]);
    ball(peg,caramel,.113,.146,.061*s,.116,.123,.093,12);
    ball(peg,skin,.21,.089,.081*s,.121,.127,.109,12);
    ball(peg,ink(0xb07135,.621,0,8),.228,-.104,.106*s,.131,.211,.121,15,[0,0,-.162]);
    tube(peg,spine,[[.256,-.095,.143*s],[.348,.107,.197*s],[.599,.293,.349*s],[.836,.421,.444*s]],.012,8,5);
    for(let j=0;j<6;j++){
      const x=.358+.081*j,y=.131+.049*j,z=s*(.19+.05*j),u=.231-.021*j;
      spike(peg,[x,y,z],[.058,u,s*.027],.0069);
      if(j%2===0)spike(peg,[x,y,z],[.088,-.213,s*.051],.0069)
    }
    for(let j=0;j<6;j++)spike(head,[.32-.076*j,-.413,.319*s],[.138+.123*cos(j),-.155,s*.121],.011)
  }
  const tongue=part(head,.187,-.437,0);
  ball(tongue,caramel,-.05,-.102,0,.211,.243,.211,16,[-.029,0,.343]);
  for(const s of [-1,1]){
    ball(tongue,skin,.162,-.244,.074*s,.149,.139,.124,12);
    ball(head,honey,.426,-.391,.169*s,.16,.076,.087,13,[0,.126*s,-.369])
  }
  return {head,pair,tongue}
}
function thorax(g){
  const r=random(9771);
  const radius=(u,v)=>{
    const q=TAU*v,k=sin(PI*u);
    const angle=.094*sin(3*q)*sin(PI*u);
    return vec(-.884+1.706*u,.161+.091*u+.614*pow(k,.58)*cos(q+angle),.613*pow(k,.681)*sin(q))
  };
  const tone=(u,v)=>{
    const a=TAU*v;
    const c=new T.Color(0xe69842);
    c.lerp(new T.Color(0x6e3421),.462+.246*sin(3*a)+.163*cos(6*a+u));
    c.multiplyScalar(.722+.284*r()+.166*cos(19*a));
    return c
  };
  shape(g,sheet(26,51,radius,{close:true,flip:true,tint:tone}),ink(0xffffff,.52,0,8,.153));
  ball(g,caramel,.051,-.152,0,.625,.392,.451,21);
  ball(g,skin,-.529,.414,0,.479,.179,.39,20,[0,0,.343]);
  for(const s of [-1,1]){
    const tip=node(g,.474,-.025,s*.374);
    ball(tip,skin,0,0,0,.247,.244,.212,15);
    const bar=part(g,-.643,-.111,.337*s);
    rod(bar,caramel,[0,0,0],[-.257,.143,.476*s],.057,.023,9);
    ball(bar,honey,-.257,.143,.476*s,.104,.101,.111,13)
  }
  for(let i=0;i<(g.userData.shop.lean?72:191);i++){
    const u=.134+.779*r(),v=.51*(r()-.5);
    const p=radius(u,v),q=TAU*v;
    const L=i<18?.249:.132;
    spike(g,p.toArray(),[-L*(.39+r()),L*cos(q),L*sin(q)],i<18?.016:.0063)
  }
}
function abdomen(g){
  const r=random(467);
  const dark=new T.Color(0x281a16),amber=new T.Color(0xf6982d),straw=new T.Color(0xffd770);
  const belly=(s,v)=>{
    const k=TAU*v;
    const u=max(.0001,min(.99995,s));
    const thick=pow(max(0,sin(PI*pow(u,1.227))),.731);
    const y=-.068+.12*u-.162*(1.-u)*(1.-u);
    const extent=cos(k)*.548*thick;
    return vec(-2.397+u*2.026-.036*cos(k*2.),y+extent,.533*thick*sin(k))
  };
  for(let i=0;i<6;i++){
    const at=(u,v)=>{
      const f=(u+i)/6;
      const s=f+.066*sin(PI*f)*cos(2*TAU*v);
      const a=belly(s,v);
      const d=.017*sin(PI*u);
      a.y+=cos(TAU*v)*d;a.z+=sin(TAU*v)*d;
      return a
    };
    const color=(u,v)=>{
      const shade=cos(TAU*v);
      const p=amber.clone().lerp(straw,.356*(1.-shade));
      const boundary=.313+.091*cos(3.*v*TAU)+(i===0?.151:0.);
      const q=smooth(boundary-.039,boundary+.022,u);
      const k=1.-(1.-q)*smooth(-.924,-.471,shade);
      return dark.clone().lerp(p,i===0?k*.38:k).multiplyScalar((.833+.251*r())*(.744+.256*sin(PI*pow(u,.583))))
    };
    shape(g,sheet(12,34,at,{close:true,flip:true,tint:color}),ink(0xffffff,.398,0,8,.147));
    for(let j=0;j<14;j++){
      const v=r(),q=v*TAU;
      const p=at(.361+.691*r(),v);
      spike(g,p.toArray(),[-.121-.071*r(),.081*cos(q),.081*sin(q)],.0066)
    }
  }
}
export function insect(g){
  const body=part(g,0,1.159,0);
  const barrel=part(body);
  abdomen(barrel);thorax(body);
  const {head,pair,tongue}=face(body),wings=[];
  for(const s of [-1,1]){
    const wing=part(body,.279,.427,.422*s);
    membrane(wing,s,3.882,1.274);
    wings.push(wing)
  }
  function phase(t,u){
    const wash=smooth(.331,1.03,u)*(1.-smooth(3.432,4.243,u));
    const beat=smooth(4.282,4.857,u)*(1.-smooth(6.57,7.268,u));
    const lift=smooth(4.753,5.41,u)*(1.-smooth(6.169,6.69,u));
    // A short skip over the same vein. It lands where it took off.
    body.position.set(.568*lift*sin(3.5*u),1.159+.028*sin(t*4.66)-.126*wash+
      1.468*lift+.079*beat*cos(t*5.2),.146*lift*sin(2.61*u));
    body.rotation.set(.033*sin(t*2.88),.046*sin(t*2.06)+beat*.163*sin(u*4.167),.017*sin(4.*t)-wash*.08+lift*.14);
    head.rotation.set(.077*cos(t*3.05),.142*sin(t*2.63)+.177*wash*sin(u*9.1),.041*sin(t*3.7)-wash*.094);
    tongue.rotation.z=-.123+.167*sin(4*t);
    barrel.rotation.z=.064*sin(2.883*t)+beat*.193;
    for(const [i,w] of wings.entries()){
      const d=i?1:-1;
      const a=sin(u*24.413+.433);
      const k=.021*sin(t*3.131+i*.416);
      w.rotation.set(-d*(.139+.117*wash+beat*(.294+.73*a)),d*(.038+k+1.36*beat),
        mix(-.088-.057*i+k,-.129+.218*cos(u*24.413),beat),'XYZ')
    }
    return {wash,lift,beat}
  }
  return {body,head,pair,phase}
}
