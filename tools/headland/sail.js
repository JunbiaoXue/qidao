/* The mail cutter circles well outside the last head of rock. Its two sails
 * are panelled surfaces with a broad belly, wire stays and a reefing band. */
import * as T from 'three';
import {Batch,PI,TAU,sin,cos,pow,abs,min,max,plus,sub,mix,atan2,dir,lerp,apply,axes,stain,glow,leaf} from './stone.js';
const ivory=0xf8eac8,sea=0x1d5562,oak=0x975533,gold=0xf1b658,tan=0xebcc90,
  ice=0xfaf4e1,navy=0x153541,red=0xd95b2f;
function hull(m){
  const n=18;
  const side=(t,s,u)=>{
    const width=(.851+.639*sin(PI*t)-.814*t*t)*s;
    const sheer=1.127+.191*(2*t-1)**2+.137*t;
    return [7.743*(t-.465)+.327*u*t,-.591+u*sheer,width*(.441+.559*u)]
  };
  for(const s of [-1,1]){
    for(let i=0;i<n;i++){
      const f=i/n,g=(i+1)/n;
      for(const [a,b,c] of [[0,.497,red],[.497,.81,sea],[.81,.872,gold],[.872,1,navy]]){
        m.quad(side(f,s,a),side(f,s,b),side(g,s,b),side(g,s,a),c)
      }
      const p=side(f,s,1),q=side(g,s,1);
      m.pole(p,q,.044,ivory,6);
      m.quad(p,q,[q[0],q[1],0],[p[0],p[1],0],oak);
      if(i%3===0){
        const r=side(f,.944*s,1);
        m.pole(r,plus(r,[0,.491,0]),.017,ivory,5);
        const t=side(f+3/n,.944*s,1);
        m.pole(plus(r,[0,.49,0]),plus(t,[0,.49,0]),.015,ivory,5)
      }
    }
    m.quad(side(0,s,0),side(0,s,1),side(0,0,1),side(0,0,0),sea);
    m.quad(side(1,s,0),side(1,s,1),side(1,0,1),side(1,0,0),navy);
    m.pole([.537,8.15,0],[.44,.736,s*1.359],.014,0x675f4c,4);
  }
  // Portholes on the doghouse and a glazed hatch.
  m.block([-.062,.943,0],3.44,.683,1.906,ice);
  for(const k of [-1,1]){
    for(let i=0;i<3;i++)m.tube([-1.124+i*.81,1.024,k*.901],[-1.124+i*.81,1.024,k*.966],
      .179,.161,i===1?glow(0xffba55,.856):navy,9)
  }
  m.block([-.072,1.314,0],3.608,.11,2.102,tan);
  m.block([-.421,1.369,0],1.103,.093,.831,navy);
  m.tube([.52,.548,0],[.52,9.114,0],.091,.044,oak,9);
  m.pole([4.6,.845,0],[.52,8.724,0],.019,navy,5);
  m.pole([-3.495,.797,0],[.52,8.78,0],.015,navy,5);
  m.pole([.52,1.736,0],[-3.492,1.784,.657],.058,oak,7);
  m.tri([.525,8.891,0],[.53,9.429,0],[-.696,9.119,.139],leaf(red,.586,.878));
  m.ball([.52,9.426,0],.084,.077,.086,glow(0xffd47c,1),8,5)
}
// Timber, lifebuoy and working tackle. These are close to the observer
// on the afterdeck, and must cast shadows on the cabin roof.
function rig(m){
  const brass=0xc58035,cream=0xfff7d7;
  for(let i=0;i<10;i++){
    const z=.188*(i-4.5);
    m.block([-.062,1.384,z],3.489,.021,.183,stain(0xb37542,.967+.082*cos(13*i)));
    for(const x of [-1.7,1.563]){
      m.tube([x,1.388,z],[x,1.399,z],.01,.009,navy,5)
    }
  }
  m.block([-.763,1.417,0],.877,.091,.689,navy);
  m.block([-.763,1.464,0],.759,.018,.579,sea);
  for(let i=-2;i<=2;i++)m.block([-.763+.167*i,1.479,0],.029,.028,.59,brass);
  m.block([-2.609,.761,0],1.66,.102,1.641,oak);
  m.block([-3.289,.96,0],.401,.333,1.598,stain(oak,.774));
  m.block([-3.288,1.137,0],.43,.052,1.648,tan);
  m.pole([-3.241,.843,0],[-3.241,1.231,0],.047,navy);
  m.tube([-3.241,1.231,0],[-2.062,1.102,0],.045,.029,oak,7);
  m.local([-1.492,1.428,-.682],0,()=>{
    for(let i=0;i<4;i++)m.rail(i*.026,.163-i*.021,.018,stain(0xf2ca87,1-.075*i),17,5);
  });
  for(const s of [-1,1]){
    m.local([1.084,1.441,s*.631],0,()=>{
      m.drum(-.04,.123,.094,.089,navy,10);
      m.drum(.08,.16,.104,.107,brass,10);
      m.pole([.024,.141,.002],[.143,.182,.03],.019,cream,6)
    });
    m.local([-.071,.829,s*1.176],axes(0,PI*.5,0),()=>{
      for(let j=0;j<20;j++){
        const knot=i=>[.32*cos(i*TAU/20),0,.32*sin(i*TAU/20)];
        m.pole(knot(j),knot(j+1),.082,j%5<2?cream:red,6)
      }
    });
    for(const x of [-1.983,2.276]){
      m.pole([x,1.068,1.086*s],[x,.848,1.266*s],.016,tan,5);
      m.ball([x,.634,1.304*s],.11,.318,.113,stain(sea,1.334),9,8)
    }
    m.pole([.476,7.023,0],[1.115,1.523,.62*s],.011,tan,5);
    m.pole([.65,6.631,0],[.565,1.414,.186*s],.012,cream,5)
  }
}
function canvas(m,jib){
  const a=jib?[.716,1.697,-.184]:[.426,1.837,0],
    b=jib?[4.27,1.393,0]:[-3.243,1.899,.611],
    c=jib?[.766,8.06,0]:[.443,8.734,0];
  const n=jib?11:14;
  function knot(i,j){
    const v=i/n,u=j/(n-i||1),h=mix(mix(a,b,u),c,v);
    h[2]+=(jib?-.799:1.163)*sin(PI*u)*(1-.922*v)*(.642+.42*sin(PI*v));
    return h
  }
  for(let i=0;i<n;i++){
    const col=i===1&&!jib?tan:i%4===0?ivory:ice;
    for(let j=0;j<n-i;j++){
      const p=knot(i,j),q=knot(i,j+1),r=knot(i+1,j);
      const c=leaf(stain(col,.976+.027*cos(3*j)),.071,.992);
      m.tri(p,q,r,c);
      if(j<n-i-1)m.tri(q,r,knot(i+1,j+1),c);
      if(i%2===0)m.pole(p,q,.007,0xc3ac84,4)
    }
  }
}
// Two trips past the light for the ringed gull, one for the mail boat.
// Keeping these in phase leaves space for the bird's low sweep on return.
export const crossing=150;
export function cutter(t){
  const a=(t-35.75)*TAU/crossing-.620408,c=cos(a),s=sin(a);
  const x=68*s,z=55*c-12,yaw=atan2(55*s,68*c);
  const y=.062*sin(t*.665)+.034*cos(t*.236)+.032*sin(t*.977)-.093;
  return {x,y,z,yaw,pitch:.049*cos(t*.891)+.066*s,roll:.023*sin(t*1.124)}
}
// Watch from the trailing quarter, or take a seat at the tiller.
// Only the eye rolls with the deck. The horizon stays level.
export function voyage(t,aboard=false,portrait=0){
  const {x,y,z,yaw,pitch,roll}=cutter(t);
  const out=dir([x,0,z]),along=[out[2],0,-out[0]];
  if(aboard){
    const eye=plus([x,y,z],apply(axes(yaw,pitch,roll),[-2.594,2.483,-.224]));
    const target=plus([0,lerp(9.4,11.13,portrait),0],along.map(v=>v*lerp(20.75,5.1,portrait)));
    return {eye,target,fov:lerp(61,81,portrait)}
  }
  const eye=plus([x,6.936+.811*sin(.124*t),z],plus(out.map(v=>v*23.6),along.map(v=>v*lerp(-17.337,-6.816,portrait))));
  const target=[x*.45,lerp(8.178,9.828,portrait),z*.45];
  return {eye,target,fov:lerp(42,62,portrait)}
}
export function sailboat(container,ink,U){
  const m=new Batch();
  hull(m);rig(m);canvas(m,true);canvas(m,false);
  const cut=new T.Mesh(m.bake(T),ink);
  container.add(cut);
  U.uwake={value:new T.Vector4()};
  return t=>{
    const {x,y,z,yaw,pitch,roll}=cutter(t);
    cut.position.set(x,y,z);
    cut.rotation.set(pitch,yaw,roll,'YXZ');
    U.uwake.value.set(x,z,cos(yaw),-sin(yaw));
  }
}
