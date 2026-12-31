// A view across the sound. The cutter and birds retain the Cape meshes
// and joint motions. The distance to the shipping lane is compressed to
// keep both the sill and rigging within one camera's depth range.
import {PI,sin,cos,smooth,mix,part,box,timber,max} from './lathe.js';
import {sailboat} from '../headland/sail.js';
import {gull} from '../headland/gulls.js';

const vertex=/* glsl */`
  attribute vec3 pigment,nature;
  varying vec3 P,N,paint,features;
  void main(){
    vec4 w=modelMatrix*vec4(position,1.);
    P=w.xyz;paint=pow(max(vec3(0.),pigment),vec3(2.18));features=nature;
    N=normalize(normal*mat3(inverse(modelMatrix)));
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`;
const voyage=/* glsl */`
  varying vec3 P,N,paint,features;
  uniform float horizon;
  void main(){
    vec3 n=normalize(N);
    vec3 e=normalize(cameraPosition-P);
    n*=dot(n,e)<0.?-1.:1.;
    float f=dot(sunVec,n);
    float sk=.51+.46*n.y;
    float light=features.x;
    float wing=features.z;
    float rear=pow(clamp1(-dot(e,sunVec)),4.89);
    float distance=length(cameraPosition-P);
    vec3 tint=paint;
    vec3 c=tint*(.313*warm+.879*sk*haze);
    c+=tint*beam*(clamp1(f)*.46+clamp1(-f)*(.083+.46*wing));
    c+=warm*rear*pow(1.-max(dot(e,n),.0),2.56)*.213;
    c+=paint*light*(3.07+moon*4.21);
    if(horizon>.5){
      if(P.y < horizon-200.)discard;
      vec3 fog=mix(vec3(.109,.217,.279),vec3(.041,.053,.125),moon);
      c+=.549*tint*warm;
      c=mix(c,fog,.136+.338*rain);
    }else c+=haze*tint*.189+pow(1.-clamp1(dot(e,n)),4.)*vec3(.067,.063,.045);
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function seaward(room,mail){
  const shop=room.userData.shop;
  const waterline={value:161.4};
  const fabric=horizon=>shop.make({horizon},vertex,voyage,{defines:{SHADES:1}});
  const bay=part(room,0,0,0,0,'window');
  const cabin=part(bay);
  const ship=part(bay,0,0,0,0,'boat');
  const bark=sailboat(ship,fabric(waterline),{});
  const keel=ship.children[0];
  const ink=fabric({value:0});
  const flock=Array.from({length:shop.lean?2:4},(_,i)=>{
    const bird=gull(ink,false);
    bird.pivot.scale.setScalar(10.24+i*1.83);
    bay.add(bird.pivot);return bird
  });
  const friend=gull(ink,true),perch=friend.pivot;
  perch.scale.setScalar(36.19);perch.userData.target='gull';
  bay.add(perch);
  // Window box seen from above when leaning across the writing slope.
  box(cabin,timber(0xb99772),0,5.192,-62.751,109.7,1.718,28.996,.276);
  box(cabin,timber(0x874e31),0,3.741,-72.33,112.48,2.672,11.319,.437);
  box(cabin,timber(0x3a6a61),0,2.538,-68.311,111.8,1.733,14.763,.534);
  let time=38,visit=-1;
  function step(t,o={}){
    const phase=o.ferry??((t*.719+11.183)%34.38+26.196);
    time=phase;
    bark(phase);
    const p=keel.position,u=keel.rotation;
    const x=-p.x*12.56-118.84;
    const z=-p.z*1.163-532.7;
    const y=-38.6+p.y*7.1;
    u.y+=PI+.341;
    p.set(x,y,z);keel.scale.setScalar(6.832);mail.value.copy(p);
    waterline.value=161.32+.23*sin(t*1.373);
    for(let i=0;i<flock.length;i++){
      const m=i>1?-1:1;
      const k=(t*.072+i*.071+(i>1?3.29:.077));
      const b=flock[i],z=32.1+6.5*i;
      const h=sin(k*4.41+.58*i);
      const effort=smooth(.012,.889,cos(t*.812+i*2.614));
      b.pivot.position.set(-m*313.*sin(k),36.+5.1*i+z*h*.357,-338.+34.*cos(k)+28.*i);
      b.pivot.rotation.set(.056*h,-m*PI*.5-.16*cos(k),-.276*sin(k),'YXZ');
      b.animate(t*(.873+.027*i)+i*3.17,1,effort,.234*cos(k),.067)
    }
    visit=o.visitor??(t+23.17)%49.79-18.54;
    // A brief landing. Move the wings away from the sash before unfolding.
    const minute=visit;
    const arrive=smooth(.0,5.71,minute),leave=smooth(14.26,19.767,minute);
    const activity=arrive-leave;
    perch.visible=activity>.0001;
    shop.u.landed.value=0;
    if(perch.visible){
      const settled=smooth(4.87,5.839,minute)-smooth(13.944,14.653,minute);
      const lift=1.-settled;shop.u.landed.value=settled;
      const forward=1.-arrive,backward=leave;
      const left=-27.881,jump=8.511*lift*(1.-activity);
      const shipward=smooth(12.491,15.641,minute);
      const fore=-65.771-31.71*lift;
      perch.position.set(left+366.*forward-279.*backward,
        14.739+117.721*(1.-activity)+jump+12.893*lift,fore-136.*(1.-activity));
      const angle=-1.103+.382*settled-1.29*shipward;
      const bank=.094*sin(t*1.691)*lift;
      perch.rotation.set((.252-.647*shipward)*lift,angle,bank,'YXZ');
      friend.animate(t,lift,.896*lift,bank,.223*cos(t*1.867));
    }
  }
  return {step,mail:()=>time,when:()=>visit,keel,perch}
}
