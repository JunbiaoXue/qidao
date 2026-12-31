import {T,vec,PI,TAU,sin,cos,max,pow,mix,smooth,random,ink,node,part,sheet,tube,ball,shape} from './lathe.js';
import {plan} from 'qidao:pressed';
import {blade,origin,length,unit} from '../bough/lamina.js';
import {atlas} from '../bough/network.js';
import pressed from './pressed.glsl';

const vertex=/* glsl */`
  varying vec3 P,N,fibre;
  varying vec2 page;
  void main(){
    vec4 w=modelMatrix*vec4(position,1.);
    P=w.xyz;N=normalize(normal*mat3(inverse(modelMatrix)));
    fibre=position;page=uv;
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`;
const sepia=ink(0x5d2a15,.643,0,9),stem=ink(0x7c2815,.433,0,8,.104),
  rust=ink(0xb3511e,.646,0,8),curl=ink(0x301a15,.784,0,9),gold=ink(0xf8a533,.617,0,8,.11);
function shell(p,rng,x,y,z,scale,angle){
  const base=node(p,x,y,z,angle);base.scale.setScalar(scale);
  const paint=ink(0xfff5cf,.385,0,9);
  const curve=(u,v)=>{
    const q=TAU*v,a=PI*u;
    const r=pow(max(.00001,sin(a)),.72)*(.407+.034*sin(3*q+.432))*(1.+.081*cos(a));
    return vec(.023*cos(a)+r*cos(q),-.466*cos(a),r*sin(q))
  };
  shape(base,sheet(17,24,curve,{close:true,flip:true,tint:(u,v)=>{
    const h=.852+.165*rng();
    return new T.Color(h,h,h*(.871+.107*sin(PI*u)))
  }}),paint);
  ball(base,sepia,.043,.451,0,.106,.026,.119,11);
  ball(base,rust,.048,.468,0,.064,.012,.07,10);
  for(const d of [-1,1]){
    const points=Array.from({length:23},(_,i)=>{
      const p=curve(.044+i/22*.901,d*.25+.046*sin(i*.32));
      return [p.x,p.y,p.z]
    });
    tube(base,ink(0xdcb88e,.713,0,9),points,.0069,24,4);
    const husk=sheet(12,6,(u,v)=>{
      const phi=((v-.5)*1.803+.314*d)*sin(PI*pow(u,.772));
      const r=.13+.437*sin(u*2.273)-.064*cos(PI*2*v);
      return vec(d*r*cos(phi),-.62+u*.573+.032*cos(phi*2),r*sin(phi))
    });
    shape(base,husk,curl)
  }
  return base
}
function sprig(g){
  const r=random(1231);
  const k=node(g,18.325,2.203,.49,-.12);
  const here=(x,y,z)=>[x+.063*cos(z*2),y+.11,z];
  const stick=[[.169,.017,6.643],[.094,.141,4.71],[.486,.094,2.25],[.29,.306,.36],
    [.412,.246,-2.09],[.843,.191,-4.319]];
  const close=(a,b)=>{
    const path=[a,here(mix(a[0],b[0],.611),mix(a[1],b[1],.516),mix(a[2],b[2],.519)),b];
    tube(k,sepia,path,.068,9,5)
  };
  tube(k,sepia,stick,.087,21,7);
  for(const [idx,x,y,z,a] of [
    [1,-.99,.411,4.114,.97],[1,1.224,.314,3.814,.88],[2,1.472,.29,1.783,.96],
    [3,-.792,.351,.753,.928],[3,-.76,.372,-.947,.96],[4,1.263,.398,-2.163,1.03],
    [5,.441,.417,-4.324,.861]
  ]){
    const p=stick[idx],q=here(x,y,z);
    const d=vec(...p).sub(vec(...q)).normalize();
    const mid=vec(...q).addScaledVector(d,.433);
    close(p,mid.toArray());
    const nut=shell(k,r,...q,a,[0,0,0]);
    nut.quaternion.setFromUnitVectors(vec(0,-1,0),d)
  }
  for(const [i,q] of [[0,[.296,.056,6.459]],[2,[-.367,.147,1.872]],[5,[1.39,.308,-4.913]],[4,[.941,.372,-3.127]]]){
    close(stick[i],q);
    ball(k,curl,...q,.125,.162,.147,10,[.288,.611,.225])
  }
}
const body=(leaf,s,bounce=0)=>{
  const p=leaf.along(s,bounce);
  const k=smooth(.0,1.,s);
  p.y=.234+.255*p.y+.169*k+.028*sin(13*s+1.08)*bounce;
  return p
};
export function dryLeaf(page){
  const {shop}=page.userData;
  sprig(page);
  const base=part(page,0,0,0,0,'tree');
  const leaf=blade(plan,1);
  const {map}=atlas(leaf,shop.lean);
  const u={network:{value:map},texel:{value:1/map.image.width},held:{value:0},lace:{value:0}};
  const m=shop.make(u,vertex,pressed);m.userData.shadows=true;
  const n=shop.lean?103:184,j=shop.lean?36:67;
  const geo=sheet(n,j,(s,v)=>body(leaf,s,2*v-1),{tex:(s,v,p)=>[(100*s+1)/102,.5+p.z/(unit*102)]});
  const flag=shape(base,geo,m);
  // Each rolled edge shares the original, asymmetric outline. Its small
  // thickness keeps the rim legible when it turns edge-on in the window.
  for(const s of [-1,1]){
    const path=Array.from({length:88},(_,i)=>body(leaf,i/87,s).toArray());
    tube(base,rust,path,.008,117,4)
  }
  const middle=body(leaf,0);
  const petiole=[[-5.613,.346,-.246],[-5.384,.328,-.111],[-4.86,.301,.051],[-4.036,.268,.097],middle.toArray()];
  const foot=vec(...petiole[0]);
  tube(base,stem,petiole,.057,21,8);
  tube(base,rust,petiole.map(([x,y,z])=>[x,y+.052,z-.018]),.009,21,4);
  ball(base,sepia,...petiole[0],.119,.076,.101,11);
  for(const s of [-1,1])ball(base,stem,origin+.061,middle.y+.032,.068*s,.093,.064,.062,13);
  for(let i=0;i<8;i++){
    const q=Array.from({length:14},(_,j)=>{
      const p=body(leaf,(i+j/13)/8);
      p.y+=.003;
      return p.toArray()
    });
    tube(base,gold,q,.035-.00429*i,14,7)
  }
  const start=vec(11.407,1.756,-.467),reach=vec(9.146,34.4,1.084);
  const still=new T.Quaternion().setFromAxisAngle(vec(0,1,0),.973);
  const x=vec(.793,.601,-.136).normalize(),z=x.clone().cross(vec(-.261,.227,1)).normalize();
  const y=z.clone().cross(x).normalize();
  const raised=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
  const position=(s=.45,v=0)=>base.localToWorld(body(leaf,s,v));
  base.scale.setScalar(2.064);
  function step(t,hold=0,face=0,etch=0){
    const v=sin(hold*PI),w=hold*.033;
    base.position.lerpVectors(start,reach,hold);
    base.position.x+=4.12*v+hold*.163*sin(t*.72);
    base.position.y+=v*3.428+hold*.131*cos(t*1.261);
    base.position.z+=7.426*v;
    base.quaternion.copy(still).slerp(raised,hold);
    base.rotateX(face*PI+cos(t*.664)*w);
    base.rotateZ(sin(t*.786)*w+v*.086);
    base.updateWorldMatrix(true,false);
    u.held.value=hold;u.lace.value=etch
  }
  step(0);
  return {base,flag,leaf,position,step,stalk:()=>base.localToWorld(foot.clone())}
}
