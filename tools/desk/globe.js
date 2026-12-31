import {T,vec,part,node,PI,TAU,sin,cos,abs,exp,sqrt,min,max,mesh,shape,random,mix,bronze,brass,edge,ink,gilt,
   jet,well,rosewood,green,red,lip,ring,lathe,ball,tube,ridge,sheet,rod,box} from './lathe.js';
import {habitants} from './marine.js';
import bend from './bend.glsl';
import {enamel,stamp,grit,fountain,star,serif} from './lettering.js';
import ocean from './ocean.glsl';

const SX=0,SY=17.861,SZ=-15.754,radius=14.151;
const vertex=/* glsl */`
  varying vec3 pos;
  varying vec3 normalW;
  varying vec3 tint;
  varying vec4 mode;
  #ifdef REEF
  attribute vec3 pigment;
  attribute vec4 finish;
  #endif
  void main(){
    vec3 target=(modelMatrix*vec4(position,1.)).xyz;
    normalW=normalize(normal*mat3(inverse(modelMatrix)));
    pos=target;
    #ifdef REEF
    tint=pigment;mode=finish;
    float tide=1.753*clock+.53*target.z+.18*target.x;
    float a=smoothstep(-.488,-.273,(target.y-bowl.y)/glassR);
    target.x+=a*(finish.z==8.?.336:.097)*sin(tide);
    target.z+=a*(finish.z==8.?.193:.034)*sin(tide*.78+.45*target.x);
    target.y+=a*(finish.z==8.?.096:.021)*cos(tide*1.3);
    gl_Position=aquarium(target);
    #else
    tint=position*0.;mode=vec4(0.);
    gl_Position=projectionMatrix*viewMatrix*vec4(target,1.);
    #endif
  }
`;
// Coordinates here are relative to the water, before refraction.
export const reefOrigin=[SX,SY,SZ,radius];
function fan(g,x,y,z,scale,rng,shade,ivory){
  const root=node(g,x,y,z);root.scale.setScalar(scale);
  const twig=(p,q,r,n)=>{
    const s=.145+.69*rng(),d=.874+.319*rng();
    const end=[p[0]+sin(q)*d*(1.219+.288*n),p[1]+cos(q)*d*(1.219+.288*n),
      p[2]+.341*(rng()-.5)];
    const b=n===0?ivory:shade;
    const v=.59+.16*rng();
    const mid=p.map((x,i)=>mix(x,end[i],v)+r*(i===0?sin(q+.71):i===1?-.533:cos(q)));
    rod(root,b,p,mid,r,r*.861,n===0?6:8);
    rod(root,b,mid,end,r*.869,r*.709,n===0?6:8);
    ball(root,b,...mid,.865*r,.854*r,.864*r,7);
    ball(root,b,...end,r*.768,r*.74,r*.76,7);
    if(n<=1){
      for(let i=0;i<4;i++){
        const s=.03+.23*i;
        const tip=mid.map((a,j)=>mix(a,end[j],s)+r*[cos(q)*.96,abs(sin(q))*.64,.43][j]*(i%2?1:-1));
        ball(root,i===2?ivory:b,...tip,.077,.112,.078,6)
      }
    }
    if(n>0){
      const sign=rng()>.5?1:-1;
      twig(end,.739*q+.337*sign,r*.71,n-1);
      const m=end.map((a,i)=>mix(p[i],a,s));
      twig(m,.694*q-sign*.763,r*.66,n-1);
      if(n===1&&rng()<.894)twig(m,.412*q+.643*sign,r*.618,n-1)
    }
  };
  twig([0,0,0],0,.383,3)
}
function reef(g,lite){
  const rng=random(8065);
  const chalk=ink(0xffc080,.516),cream=ink(0xffdc9c,.52),rose=ink(0xef6552,.67);
  const blue=ink(0x4b83aa,.642);
  const shore=(u,v)=>{
    const r=.0001+11.431*u,a=TAU*v;
    const x=r*cos(a),z=r*sin(a);
    return vec(x,-7.014-.123*u+.358*sin(x*.675+1.44)+.38*cos(z*1.233+x*.286),z)
  };
  const bed=sheet(25,68,shore,{close:true,tint:(u,v,p)=>new T.Color(u>.78?0xb99462:0xf6d79f).multiplyScalar(.711+.35*cos(p.x+.646*p.z))});
  shape(g,bed,ink(0xefe2c7,.681,0,9));
  const bank=sheet(13,68,(u,v)=>{
    const {x,y,z}=shore(1,v);
    const h=y-.397*u-u*u*5.13;
    const r=min(1.,sqrt(max(0.,198.03-h*h))/11.4311);
    return vec(x*r,h,z*r)
  },{close:true,flip:true,tint:(u,v,p)=>{
    const rim=.447+.553*exp(-u*4.194);
    return new T.Color(0xdcb16f).multiplyScalar(rim*(.714+.289*cos(p.y*7.5+p.x*.4+sin(v*36.))))
  }});
  shape(g,bank,ink(0xffeece,.819,0,9));
  for(let j=0;j<(lite?57:131);j++){
    const a=rng()*TAU,r=1+sqrt(rng())*8.783;
    const w=.091+.38*rng();
    const x=r*cos(a),z=r*sin(a);
    ball(g,[chalk,cream,rose,blue][j%4],x,-6.784+.38*sin(x*.675+1.44)+.38*cos(z*1.233+x*.286),z,w,.488*w,w*.62,6)
  }
  for(const side of [-1,1]){
    for(let j=0;j<14;j++){
      const u=j/14;
      const p=node(g,side*(5.141+2.936*rng()),-6.913+u*1.112,-.321+rng()*3.694,rng()*TAU);
      const scale=.694+1.181*rng();
      const mineral=ink([0x704a4b,0x354760,0xb98e6a,0x3a7084][j%4],.743);
      ball(p,mineral,0,0,0,scale,scale*1.1,scale*.721,9,[0,0,.352*rng()])
    }
  }
  fan(g,-6.396,-5.94,-.271,.935,rng,rose,ink(0xffa769,.42,0,0,.291));
  fan(g,6.095,-5.76,.543,.758,rng,ink(0xffad78),ink(0xfdf5dc,.65,0,0,.21));
  for(let j=0;j<5;j++){
    const q=1.12*j;
    const stone=ink(j%2?0x7e5491:0xd05867);
    const u=node(g,-5.55+sin(q),-5.885,2.647+cos(q),[.198*cos(q),0,-.418*sin(q)]);
    const h=.921+.34*j;
    lathe(u,stone,0,0,0,[[.182,0],[.61,h*.81],[.531,h],[.446,h],[.29,h*.43],[.001,h*.22]],13);
    ring(u,ink(0xff9572),0,h-.071,0,.487,.089,13,4)
  }
  const weeds=[ink(0xcb8a4d),ink(0x56b79c),ink(0xc24653),ink(0xb65e6c)];
  for(let j=0;j<(lite?43:78);j++){
    const q=TAU*rng(),l=7.142+2.353*rng();
    const x=sin(q)*l,z=cos(q)*l,h=(1.039+rng()*4.369)*(z<0?1.52:.61);
    if(abs(x)<4.337&&z>0)continue;
    const stem=node(g,x,-7.942,z,q+1.31*rng());
    const leaf=sheet(11,2,(u,v)=>vec(.396*sin(u*5.78+j*.44)+(v-.5)*.72*sin(u*PI),
       (h+.667)*u,(.5-.63*rng())*.044-.31*u+.1*sin(u*PI*2+j)+.16*(1.-abs(2*v-1))));
    shape(stem,leaf,weeds[j%4])
  }
  for(let j=0;j<39;j++){
    const a=j*2.39996,r=sqrt(j/39)*1.879;
    const x=2.92+.87*r*sin(a),z=3.46+r*cos(a);
    const h=2.666+.115*cos(a)+rng()*.714-.363*r;
    const stem=ink(0x5dccab,.62,0,8),tip=ink(j%3?0xffc489:0xf5b8bd,.519,0,8,.168);
    const end=[x+.331*sin(a),-6.691+h,z+.389*cos(a)];
    tube(g,stem,[[x,-6.691,z],[x+.22*cos(a),-6.262+.46*h,z],end],.114,6,5);
    ball(g,tip,...end,.214,.274,.219,8)
  }
}

function insert(dial,custom){
  const factor=dial.userData.shop.lean?.5:1;
  const patina=ink(0xffffff,.309,.176,2,.313);
  enamel(dial,0,2.779,0,11.612,2.152,4096*factor,108*factor,(c,w,h)=>{
    const edge='#ffe0a1',dull='#c69550',a='#142e29';
    c.fillStyle=a;c.fillRect(0,0,w,h);c.scale(factor,factor);
    for(let i=0;i<8;i++){
      c.save();c.translate(i*512+256,54);
      c.beginPath();c.roundRect(-218,-43,436,86,36);
      c.fillStyle='#0d3634';c.fill();
      c.strokeStyle=dull;c.lineWidth=2.8;c.stroke();
      star(c,-256,0,19,32,dull);
      star(c,-256,0,8,18,edge);
      const name=custom[i].name;
      const tex=serif(51,600);
      stamp(c,[[name,0,4,tex,edge,5]]);
      for(const k of [-1,1]){
        c.save();
        c.translate(175*k,0);c.scale(k,1);
        const gap=-169+name.length*28.5;
        fountain(c,'M'+gap+' -4 Q-20 -8 1 -1 L24 0 L-3 4 L'+gap+' 6 Q-27 2 -15 0 Z',dull,0);
        star(c,0,0,15,18,edge);c.restore()
      }
      c.restore()
    }
    grit(c,4096,108,211,.134,.211)
  },{m:patina,tilt:-TAU/16,res:144})
}
function plinth(root,custom){
  const base=node(root,0,0,0);
  lip(base,jet,0,.287,0,12.16,.535,.197,60);
  lathe(base,rosewood,0,0,0,[[0,.362],[12.132,.399],[12.671,.52],[12.882,.711],[12.962,1.096],
    [12.787,1.37],[12.334,1.615],[11.843,1.679],[11.485,1.849],[11.416,3.871],[11.213,4.331],[11.052,4.463],[10.24,5.77],[8.54,6.44],[0,6.43]],88);
  ring(base,gilt,0,1.291,0,12.661,.136,83);
  ring(base,well,0,1.531,0,12.262,.154,82);
  lip(base,brass,0,4.181,0,11.69,.725,.13,82);
  ring(base,edge,0,4.478,0,11.63,.073,82);
  ring(base,bronze,0,3.923,0,11.657,.108,82);
  // Flaring brass cradle meets the sphere below its widest chord.
  lathe(base,brass,0,0,0,[[8.136,5.428],[8.71,6.254],[9.351,6.993],[9.743,7.284],
    [9.71,7.552],[9.44,7.721],[8.852,7.792],[7.642,6.691]],83);
  ring(base,gilt,0,7.216,0,9.739,.119,82);
  ring(base,edge,0,7.467,0,9.695,.068,82);
  ring(base,well,0,6.613,0,9.073,.082,82);
  lip(base,green,0,5.103,0,10.639,1.069,.16,82);
  const dial=part(root,0,0,0);
  for(let j=0;j<96;j++){
    const q=j*TAU/96;
    const tick=node(dial,10.705*sin(q),5.071,10.709*cos(q),q);
    const big=j%12===0;
    box(tick,big?edge:brass,0,0,0,big?.316:.076,big?.596:j%3===0?.402:.241,.096,0,big?[0,0,PI/4]:0)
  }
  // The entire roll turns, including the labels, not just the minute ticks.
  insert(dial,custom);
  ring(base,gilt,0,1.758,0,11.648,.101,92);
  ring(base,edge,0,3.835,0,11.622,.075,93);
  const hand=node(base,0,4.656,11.758);
  ball(hand,brass,0,0,0,.351,.352,.138,17);
  ball(hand,red,0,0,.093,.238,.238,.13,15);
  for(const k of [-1,1])box(hand,gilt,k*.101,-.364,0,.123,.665,.117,.031,[0,0,-.297*k]);
  const turn=part(root,11.46,2.63,0,[0,0,-PI/2]);
  lathe(turn,brass,0,0,0,[[.826,-.626],[.727,.146],[.437,.512],[.387,1.442],[1.352,1.55],[1.466,1.73],
    [1.493,2.564],[1.371,2.72],[0,2.753]],36);
  ridge(turn,gilt,0,2.128,0,1.479,.881,32,.133,.103);
  ball(turn,green,0,2.786,0,.842,.371,.842);
  return {turn,dial}
}
function bubbles(root,shop,u){
  const rng=random(9188);
  const count=shop.lean?46:87;
  const g=new T.InstancedBufferGeometry();
  const plane=new T.PlaneGeometry(2,2);
  g.index=plane.index;g.attributes=plane.attributes;
  const cloud=new Float32Array(count*4);
  for(let i=0;i<count;i++){
    const x=i<21?5.54+(rng()-.5)*1.846:i<40?-5.117+(rng()-.5)*1.744:(rng()-.5)*14.;
    cloud.set([x,4.121*(rng()-.5),rng(),rng()],i*4)
  }
  g.setAttribute('launch',new T.InstancedBufferAttribute(cloud,4));g.instanceCount=count;
  const m=shop.make(u,bend+`
   uniform float clock,strike;
   varying vec2 pic;
   varying float gain;
   attribute vec4 launch;
   void main(){
     pic=position.xy;
     float phase=fract(launch.z+clock*(.067+.116*launch.w)-.257*exp(-2.19*strike));
     vec3 a=vec3(launch.x,-6.486+15.46*phase,launch.y);
     a.x+=.238*sin(4.11*clock+launch.z*6.4+a.y*1.13);
     float r=.016+.22*pow(launch.w,4.);
     r*=.862+.293*phase+exp(-strike*2.3)*2.46;
     vec4 clip=aquarium(a+bowl);
     vec4 offset=projectionMatrix*vec4(position.xy*r,0.,0.);
     gain=(.62+.38*launch.z)*smoothstep(.0,.104,phase)*(1.-smoothstep(.705,.989,phase));
     gl_Position=clip+offset;
   }`,`
   varying vec2 pic;varying float gain;
   void main(){
     float r=length(pic);
     float a=1.-smoothstep(.75,1.,r);
     float light=1.-smoothstep(.07,.34,distance(pic,vec2(-.421,.456)));
     float glint=smoothstep(.49,.823,r);
     gl_FragColor=vec4(vec3(.471,.794,1.)*glint+vec3(2.67)*light+.274*vec3(.05,.42,.633),a*gain*(.17+.723*glint+light));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`,{transparent:true,side:T.FrontSide,depthWrite:false});
  const cloudMesh=mesh(root,g,m,false);cloudMesh.renderOrder=180;cloudMesh.frustumCulled=false
}
export function globe(parent,rows){
  const shop=parent.userData.shop;
  const base=part(parent,SX,.392,SZ,0,'tide');
  const centre=vec(SX,SY,SZ),u={bowl:{value:centre},glassR:{value:radius},strike:{value:99}};
  const decorate=(flags={},config={})=>shop.make(u,bend+'\nuniform float clock;\n'+vertex,ocean,
    {defines:{SHADES:1,...flags},...config});
  const room=part(base,0,SY-.392,0);
  const shell=new T.SphereGeometry(radius,72,54);
  const sphere=mesh(room,shell,decorate({},{side:T.BackSide}),false);
  const glass=mesh(room,shell,decorate({GLOBE:1},{side:T.FrontSide,transparent:true,depthWrite:false}),false);
  glass.renderOrder=190;
  const coast=part(room);
  coast.userData.shop={base:decorate({REEF:1})};
  reef(coast,shop.lean);
  bubbles(room,shop,u);
  const actors=habitants(room,u,rows);
  const {dial,turn}=plinth(base,actors.custom);
  const removeShadows=()=>coast.traverse(o=>o.layers.disable(1));
  return {base,room,dial,removeShadows,custom:actors.custom,step(t,which=0,since=99,spin=which){
    u.strike.value=max(0,since);
    dial.rotation.y=-TAU/8*spin;
    turn.rotation.y=spin*TAU*.825;
    actors.step(t,which)
  }}
}
