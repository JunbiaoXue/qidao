import {vec,PI,sin,cos,pow,hypot,atan2} from './lathe.js';
import {makeFish,species} from '../../apps/tide/src/fish.ts';
import bend from './bend.glsl';

export const sequence=[2,1,0,3,4,6,5,7];
// The label and deep link share an identity. The object on the desktop
// demonstrates its species. Its course here is local to the glass globe.
export function kinds(rows){
  const fish=Array.isArray(rows)?rows:[];
  return sequence.map(k=>{
    const actual=fish.find(a=>a.k===k&&Number.isSafeInteger(a.uid)&&a.uid>0&&Number.isFinite(a.seed));
    const [name,latin,hint]=species[k];
    return {k,name,latin,hint,uid:actual?.uid,seed:actual?.seed??.34713+.07871*k}
  })
}
export function loop(t,small=-1){
  if(small>=0){
    const n=small,q=.449*t+n*.551-.671;
    return vec(5.341*sin(q),4.119+n*.743+.398*sin(q*1.06+n*1.47),3.687*cos(q)-.873+n*.376)
  }
  const a=.347*t+.078*sin(.844*t)-.461;
  return vec(3.977*sin(a),.624+.741*sin(2.34*a-.623)+.127*cos(2.11*t),3.971*cos(a)-.121)
}
export function swim(t,index=-1){
  const p=loop(t,index),f=loop(t+.003,index),b=loop(t-.003,index);
  const v=f.sub(b).multiplyScalar(1/.006);
  const yaw=atan2(v.z,v.x);
  const pitch=-atan2(v.y,hypot(v.x,v.z));
  return {p,yaw,pitch,velocity:v.length()}
}
const fishVertex='gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);';
// The standalone lens works in virtual screen pixels. Leave world
// positions in centimetres here for refraction and refracted highlights.
const lensSpace='S*=127.;';
const frag='gl_FragColor=vec4(c*vec3(daylight,daylight*.8+.2,daylight*.44+.56),alpha);';
const finish=/* glsl */`
    float pulse=sin(1.08*S.x+sin(1.96*S.y+S.z+clockT*.781))+
      sin(S.y*1.531+S.z*.627+sin(S.x+clockT*.76));
    vec3 vColor=pow(clamp(c,0.,1.02),vec3(2.297));
    vColor*=.946+.263*smoothstep(1.27,1.96,pulse);
    vColor*=vec3(1.287,.949,.901);
    vColor+=vec3(.001,.003,.006);
    if(alpha<.17)discard;
    gl_FragColor=vec4(vColor,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
`;
export function habitants(globe,water,rows){
  const custom=kinds(rows);
  const clock={value:0},light={value:1};
  function cast(specimen,size,mini){
    const {k,seed}=specimen;
    const fish=makeFish({k,L:1,seed,marking:seed,lens:true},clock,light);
    const {obj}=fish,m=obj.material;
    if(!m.vertexShader.includes(lensSpace)||!m.vertexShader.includes(fishVertex)||!m.fragmentShader.includes(frag))throw Error('游光的镜头有变动');
    m.uniforms.bowl=water.bowl;m.uniforms.glassR=water.glassR;
    m.vertexShader=bend+'\n'+m.vertexShader.replace(lensSpace,'').replace(fishVertex,'gl_Position=aquarium(S);');
    m.fragmentShader=m.fragmentShader.replace(frag,finish);
    obj.frustumCulled=false;
    globe.add(obj);
    const u=m.uniforms;
    const step=(t,i,w=1)=>{
      const {p,yaw,pitch,velocity}=swim(t,i);
      const phase=t*(mini?6.4:4.23)+seed*PI;
      const turning=.192*cos(.73*t+seed)+.18;
      fish.pose(0,900,125,yaw,pitch,phase,-turning,velocity*.125);
      obj.position.copy(p);obj.scale.setScalar(size*w);
      u.fog.value=mini?.154:.009;
      u.gaze.value.x=.122*sin(t*1.173);
      obj.renderOrder=120+Math.round(11*obj.position.z)
    };
    return {obj,step}
  }
  const fleet=new Map();
  const shoal=Array.from({length:3},(_,n)=>cast({k:6,seed:.453+n*.195},2.58+n*.157,true));
  function step(t,n=0,fade=1){
    const {k}=custom[n];
    if(!fleet.has(n)){
      const length=[8.6,9.091,9.461,8.38,8.55,9.29,9.61,9.56][k];
      fleet.set(n,cast(custom[n],length,false))
    }
    clock.value=t;
    for(const [i,actor] of fleet)actor.obj.visible=i===n;
    fleet.get(n).step(t,-1,fade);
    for(const [i,fish] of shoal.entries())fish.step(t,i)
  }
  step(0);
  return {step,custom}
}
