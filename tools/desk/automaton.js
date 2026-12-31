import {T,vec,PI,TAU,sin,cos,abs,atan2,exp,min,max,pow,mix,smooth,part,shape,ink,brass,bronze,gilt,well,jet,
   lip,box,ring,rod,tube,screw,ball,sheet} from './lathe.js';
import {membrane} from './pinion.js';

const noir=ink(0x102323,.251,.591,2),enamel=ink(0x124445,.192,.319,2),
  lacquer=ink(0xa52e18,.226,.259,2),salve=ink(0xf0db8a,.143,0,12,.137);
export const height=11.123;
export const interval=14.769;
export const perch=[0,height,.361];
const flight=[[0,0,0],[.466,1.956,1.917],[.171,2.376,5.936],[-.323,2.21,10.357],
  [-6.078,2.238,15.497],[-13.172,1.473,15.618],[-22.112,2.479,12.389],[-26.189,3.786,6.839],
  [-20.173,4.963,3.518],[-12.334,4.544,9.528],[-5.943,3.126,12.652],[-.812,2.517,10.089],
  [.321,2.198,6.354],[.123,1.747,2.693],[-.791,.735,.476],[0,0,0]];
const path=new T.CatmullRomCurve3(flight.map(p=>vec(...p)),false,'centripetal');
export function trip(t,air=-1){
  const u=air<0||air>interval?0:air;
  const out=smooth(.347,1.31,u)*(1.-smooth(interval-1.476,interval-.062,u));
  const sail=smooth(.918,1.914,u)*(1.-smooth(interval-1.621,interval-.196,u));
  const phase=smooth(1.38,interval-.714,u);
  const rise=.23*sin(t*1.754);
  const xy=path.getPointAt(phase).add(vec(...perch));
  // Average the neighbouring headings over half a body length. In a
  // tight bank a tangent at a single point would flick the nose around.
  const c=path.getPointAt(max(0,phase-.023)),b=path.getPointAt(min(1,phase+.023));
  const ahead=b.clone().sub(c).normalize();
  const left=xy.clone().sub(c).normalize(),right=b.clone().sub(xy).normalize();
  const lift=xy.y-height;
  const dr=sin(t*2.192);
  xy.addScaledVector(vec(.121*dr,rise+.136*sin(t*4.596),.161*cos(t*1.9842)),smooth(.03,.09,phase)*(1.-smooth(.84,.954,phase)));
  const turn=smooth(.14,3.41,xy.z-perch[2]);
  const yaw=-atan2(ahead.z,ahead.x);
  const bank=.337*turn*max(-1.,min(1.,1.09*(left.x*right.z-left.z*right.x)));
  const angle=(.146-.093*dr+.23*ahead.y)*smooth(.34,1.968,lift)*sail;
  // Blend heading as a quaternion to avoid a full turn at the +/- pi seam.
  const head=new T.Quaternion().setFromAxisAngle(vec(0,1,0),yaw);
  const rot=new T.Quaternion().slerp(head,turn);
  rot.multiply(new T.Quaternion().setFromEuler(new T.Euler(bank,0,angle,'ZXY')));
  return {u,out,sail,phase,xy,yaw,rot,turn}
}
function abdomen(g){
  const tracks=[
    [-2.937,-.441,.037,.054],
    [-2.791,-.409,.222,.27],
    [-2.398,-.326,.369,.437],
    [-1.894,-.218,.437,.539],
    [-1.484,-.137,.465,.591],
    [-1.064,-.047,.462,.609],
    [-.579,.012,.497,.613],
    [-.127,.061,.456,.487],
    [.183,.063,.443,.438]
  ];
  for(let i=0;i<tracks.length-1;i++){
    const [x,h,k,w]=tracks[i],[xx,hh,kk,ww]=tracks[i+1];
    const glowing=i>0&&i<4;
    const segment=(u,v)=>{
      const a=v*TAU;
      const t=u*(xx-x),ridge=.037*sin(u*PI);
      return vec(x+t+.029*cos(a),mix(h,hh,u)+cos(a)*(mix(k,kk,u)+ridge),
        sin(a)*(mix(w,ww,u)+ridge))
    };
    const mantle=sheet(5,30,segment,{close:true,flip:true});
    shape(g,mantle,glowing?salve:i===0?well:enamel);
    const hoop=ring(g,glowing?bronze:brass,x+.012,h,0,w,.027,26,5,[0,PI/2,0]);
    hoop.scale.y=k/w;
    if(i>3){
      for(const s of [-1,1])ball(g,bronze,x+.158,h-.061,(w+.033)*s,.072,.049,.031,6)
    }
  }
  for(const d of [-1,1]){
    tube(g,gilt,tracks.slice(0,6).map(([x,y,h,w])=>[x,y-.623*h,d*.829*w]),.023,15,6);
    tube(g,brass,tracks.slice(0,6).map(([x,y,h,w])=>[x,y+.653*h,d*.846*w]),.025,15,6)
  }
}
function casing(frame,d){
  const s=part(frame,.967,.39,.114*d);
  const form=(x,v)=>{
    const u=.0001+.9998*x;
    const w=.741*(1.-pow(u,3.121))**.539*pow(sin(PI*.534*pow(u,.214)),1.1);
    const a=v*PI*.594;
    return vec(-3.273*u-.218*sin(PI*u)*sin(a),w*.83*cos(a)-.462*u*u-.058,d*w*sin(a))
  };
  const side=sheet(23,14,form,{flip:d>0,tint:(u,v)=>{
    const m=sin(v*PI);
    return new T.Color(0x135258).lerp(new T.Color(0x0c1a26),u*.538+.306*m)
  }});
  shape(s,side,ink(0xffffff,.224,.399,2));
  for(let j=0;j<6;j++){
    const q=[0,.164,.351,.578,.769,1][j];
    const path=[];
    for(let k=0;k<=16;k++){
      const p=form(k/16,q);
      path.push([p.x,p.y+.007,p.z])
    }
    tube(s,j===0||j===5?gilt:j===2?brass:bronze,path,j===0||j===5?.034:.012,17,5)
  }
  for(const x of [.133,.842])ball(s,gilt,...form(x,.435).toArray(),.071,.051,.063,8);
  return s
}
function watch(g,d){
  const wheel=part(g,.479,-.05,d*.597,[PI/2*d,0,0]);
  lip(wheel,bronze,0,0,0,.384,.087,.034,19);
  ring(wheel,gilt,0,.029,0,.31,.043,22,6);
  for(let i=0;i<14;i++){
    const q=i*TAU/14;
    box(wheel,brass,.392*sin(q),0,.392*cos(q),.084,.074,.132,0,q)
  }
  for(let i=0;i<4;i++)box(wheel,gilt,0,.054,0,.071,.068,.636,0,i*PI*.25);
  screw(wheel,0,.122,0,.158,.47,well);
  return wheel
}
function limbs(g,d,i){
  const x=1.51-.661*i;
  const s=part(g,x,-.312,d*.317);
  const dx=[.546,-.146,-.719][i];
  const a=[0,0,0],b=[dx,-.084,d*.512],c=[dx+.31*(1-i),-.657,.219*d],toe=[c[0]+.072*(1-i),-.815,d*.17];
  rod(s,well,a,b,.091,.076,9);
  rod(s,gilt,a,b.map((v,i)=>v*.79),.103,.076,9);
  rod(s,brass,b,c,.07,.051,9);
  rod(s,well,c,toe,.041,.046,8);
  ball(s,bronze,...a,.107,.091,.114,8);
  ball(s,gilt,...b,.104,.091,.121,9);
  rod(s,jet,[b[0],b[1],b[2]+d*.137],b,.048,.051,8);
  ball(s,bronze,...c,.089,.071,.081,8);
  tube(s,gilt,[toe,[toe[0]+.029,-.916,d*.171],[toe[0]-.021,-1.059,d*.176]],.046,6,5);
  return s
}
function face(g){
  ball(g,noir,.697,.056,0,1.179,.599,.692,27);
  ball(g,lacquer,1.344,.284,0,.759,.623,.789,28,[0,0,-.092]);
  ball(g,enamel,1.319,.718,0,.431,.246,.424,21);
  const guard=ring(g,gilt,1.338,.635,0,.528,.044,30,6);
  guard.rotation.set(PI/2,.149,0);
  lip(g,well,1.814,.072,0,.569,.438,.062,26,[0,0,-PI/2]);
  ball(g,noir,2.089,.046,0,.543,.464,.518,21);
  const eyes=ink(0x06272c,.13,.529,2);
  for(const s of [-1,1]){
    ring(g,brass,2.252,.083,.431*s,.338,.033,25,6,[0,.411*s,0]);
    ball(g,eyes,2.306,.093,.468*s,.308,.337,.25,21);
    for(let j=0;j<32;j++){
      const a=2.3999632*j,t=sqrtFraction(j,32);
      const x=2.312+.244*t*cos(a),h=.082+.274*t*sin(a),z=(.468+.241*sqrtFraction(1-.689*t*t,1))*s;
      ball(g,ink(0x466764,.208,.51,2),x,h,z,.022,.024,.012,5)
    }
    ball(g,ink(0xffffd4,.186,0,2,.777),2.402,.219,.68*s,.05,.05,.024,7);
    ball(g,well,2.441,-.221,.137*s,.281,.121,.15,11,[0,.426*s,0]);
    rod(g,brass,[2.51,-.193,.117*s],[2.738,-.306,.067*s],.041,.018,8)
  }
}
const sqrtFraction=(x,d)=>Math.sqrt(x/d);
function needle(root,d){
  const s=part(root,2.426,.363,d*.217);
  const p=[[0,0,0],[.187,.259,d*.121],[.451,.462,d*.286],[.821,.568,d*.417],[1.179,.587,d*.514],[1.461,.502,d*.626]];
  tube(s,bronze,p,.037,13,6);
  for(const q of p)ball(s,gilt,...q,.052,.066,.056,7);
  ball(s,lacquer,...p.at(-1),.121,.082,.093,8);
  return s
}
function glow(root){
  const shop=root.userData.shop;
  const m=shop.make({},/* glsl */`
    varying vec2 xy;
    void main(){
      xy=position.xy;
      vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);
      q.xy+=position.xy*vec2(5.47);
      gl_Position=projectionMatrix*q;
    }`,/* glsl */`
    varying vec2 xy;
    void main(){
      float d=length(xy);
      float spot=1.-smoothstep(.023,.429,d);
      float halo=pow(max(.0,1.-d),3.)*.47+.74*spot;
      vec3 c=mix(vec3(1.,.524,.072),vec3(1.,.87,.273),spot);
      float sparkle=pow(max(.0,1.-abs(xy.x*xy.y)*21.),6.)*exp(-d*3.71);
      gl_FragColor=vec4(c*(.981+.67*moon),pulse*(halo+.124*sparkle));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.FrontSide,defines:{SHADES:1}});
  const o=shape(root,new T.PlaneGeometry(2,2),m,-2.274,-.294,.283);
  o.renderOrder=293;o.frustumCulled=false;
  return o
}
export function firefly(base){
  const beetle=part(base,...perch,0,'automaton');
  abdomen(beetle);face(beetle);
  const tips=[];
  for(const d of [-1,1]){
    const gear=watch(beetle,d);
    const feeler=needle(beetle,d);
    const shell=casing(beetle,d);
    const legs=Array.from({length:3},(_,i)=>limbs(beetle,d,i));
    const wing=part(beetle,.41,.161,.354*d);
    membrane(wing,d,4.337,1.87,true);
    tips.push({gear,feeler,shell,legs,wing,d})
  }
  const bright=glow(beetle);
  const {fireAt,pulse}=base.userData.shop.u;
  return {beetle,tips,step(t,air,lumens){
    const {xy,rot,out,sail,u}=trip(t,air);
    beetle.position.copy(xy);beetle.quaternion.copy(rot);
    for(const {d,feeler,gear,shell,legs,wing} of tips){
      const beat=t*18.47+sin(2.194*t)*.657+.164*d;
      const phase=.586*sin(beat)+.087*sin(beat*3+.537);
      gear.rotation.y=t*1.374+.872*d+u*.738;
      feeler.rotation.set(.146*sin(2.*t+d),d*.139*sin(3.471*t+d),.093*cos(t*2.719+d));
      shell.rotation.set(-d*.237*out,d*(.083+.784*out),-.049-.721*out,'ZXY');
      const open=smooth(.136,.756,sail);
      wing.visible=open>.002;
      wing.scale.set(open,open,open);
      wing.rotation.set(-d*(.187+phase)*open,1.417*d+.099*d*cos(beat),.263*cos(beat-.769),'XYZ');
      for(const [i,leg] of legs.entries()){
        leg.rotation.z=sail*(.341-.37*i+.061*cos(t*6.117+d+i));
        leg.rotation.x=-sail*d*(.432+.074*sin(3.192*t+d+i))
      }
    }
    bright.getWorldPosition(fireAt.value);
    pulse.value=lumens;
    return u
  }}
}
