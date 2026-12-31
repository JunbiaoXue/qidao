/* A local volume of moving rain. Coordinates wrap through a box around
 * the camera, so streaks keep their place when looking around. The depth
 * buffer of the island and water cut the drops short at the visible ground. */
import * as T from 'three';
import {sin,cos,PI,TAU,dice,plus,mul,axes,apply,above} from './stone.js';
import {cottage,cottageYaw,seat,seatYaw} from './keeper.js';
import {lanterns} from './cape.js';
import {atPier} from './landing.js';

const drops=/* glsl */ `
attribute float velocity;
uniform float uclock,urain;
varying float strength;
void main(){
  float w=abs(velocity);
  vec3 d=vec3(-2.3,-10.2,1.9);
  vec3 size=vec3(48.,37.,48.);
  vec3 delta=position+uclock*d*w-cameraPosition;
  delta=mod(delta+size*.5,size)-size*.5;
  float dist=length(delta);
  vec3 p=cameraPosition+delta;
  strength=urain*(1.-smoothstep(11.,19.,dist))*smoothstep(.82,3.2,dist)*smoothstep(-.05,.58,p.y);
  if(velocity>0.){
    p+=d*(w*w*.031);
    strength*=.12;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`;
const waterDrop=/* glsl */ `
varying float strength;
void main(){gl_FragColor=vec4(.811,.914,1.,strength*.356);}
`;
function rain(U,lean){
  const n=lean?10121:21392;
  const random=dice(11283236),points=new Float32Array(n*6),velocity=new Float32Array(n*2);
  for(let j=0;j<n;j++){
    const x=random()*48,y=random()*37,z=random()*48,k=.815+.426*random();
    points.set([x,y,z,x,y,z],6*j);velocity[2*j]=k;velocity[2*j+1]=-k
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(points,3));
  g.setAttribute('velocity',new T.BufferAttribute(velocity,1));
  const mat=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:drops,fragmentShader:waterDrop});
  const obj=new T.LineSegments(g,mat);
  obj.frustumCulled=false;obj.renderOrder=12;return obj
}
const aroundCottage=p=>plus(cottage,apply(axes(cottageYaw),p));
const cup=plus(seat,apply(axes(seatYaw),[.788,.588,.084]));
export const doorLamps=[
  atPier([-2.295,1.99,3.882]),aroundCottage([0,2.016,3.47]),[-1.462,12.146,2.574],[1.462,12.146,2.574]
];
const sprites=/* glsl */ `
attribute vec3 anchor;
attribute vec4 params;
uniform float uclock,ulamps,unight,urain,ublink;
varying vec2 st;
varying vec4 paint;
varying float kind;
void main(){
  vec3 p=anchor;
  float seed=params.z;
  kind=params.x;
  float r=params.y;
  float intensity=params.w;
  float age=fract(uclock*(kind>2.9?.384:.142)+seed);
  if(kind<1.9){
    float amber=ulamps*ublink*intensity;
    paint=vec4(1.,.568,.145,amber);
  }else if(kind<3.8){
    float vapor=step(2.75,kind);
    float drift=age*(3.48+urain*3.61)*(.659+age*.345);
    drift*=mix(1.,.029,vapor);
    float swish=sin(3.1*age+4.31*seed+uclock*1.164);
    p.x+=(-drift+.486*swish*age*mix(1.,.089,vapor));
    p.z+=drift*.281+sin(3.4*age+seed+uclock)*age*mix(.476,.079,vapor);
    p.y+=age*mix(5.4-.964*urain,.46,vapor);
    r*=(.219+1.371*age);
    vec3 snow=mix(vec3(.938,.811,.696),vec3(.482,.634,.746),unight);
    paint=vec4(snow,intensity*smoothstep(.0,.103,age)*(1.-smoothstep(.268,.99,age))*(1.-urain*.546));
  }else{
    float t=uclock+seed*80.;
    p.x+=.521*sin(.829*t)+.311*sin(.413*t);
    p.y+=.157*sin(1.632*t)+.074*sin(2.139*t);
    p.z+=.39*cos(t*.914);
    float flash=.046+.984*pow(.5+.5*cos(2.433*t+sin(t*.681)),6.);
    paint=vec4(.809,1.,.299,flash*unight*(1.-urain)*intensity);
  }
  vec4 scene=viewMatrix*vec4(p,1.);
  float dist=length(scene.xyz);
  // Near side of the lantern glass. Prevent the emitter from overwriting
  // neighbours at the back of the same wall or on the far side of the cape.
  if(kind<1.9){
    scene.z+=min(.231,r*.279);
    paint.a*=smoothstep(.172,1.53,dist);
  }
  if(kind>3.8)r*=clamp(.96+dist*.027,1.,2.067);
  st=position.xy;
  scene.xy+=st*r;
  gl_Position=projectionMatrix*scene;
}
`;
const shade=/* glsl */ `
varying vec2 st;
varying vec4 paint;
varying float kind;
void main(){
  float f=dot(st,st);
  float alpha=1.-smoothstep(.0,1.,f);
  if(kind<1.9)alpha=exp(-4.87*f)*.726+.52*exp(-25.*f);
  else if(kind>3.8)alpha=exp(-5.*f)*.48+.91*exp(-123.*f)+exp(-751.*f);
  else alpha*=alpha;
  gl_FragColor=vec4(paint.rgb,alpha*paint.a);
}
`;
function layer(U,list,light){
  const g=new T.InstancedBufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));
  g.setIndex([0,1,2,0,2,3]);
  g.setAttribute('anchor',new T.InstancedBufferAttribute(Float32Array.from(list.flatMap(x=>x[0])),3));
  g.setAttribute('params',new T.InstancedBufferAttribute(Float32Array.from(list.flatMap(x=>x.slice(1))),4));
  g.instanceCount=list.length;
  const material=new T.ShaderMaterial({uniforms:U,vertexShader:sprites,fragmentShader:shade,
    transparent:true,depthWrite:false,blending:light?T.AdditiveBlending:T.NormalBlending});
  const obj=new T.Mesh(g,material);
  obj.frustumCulled=false;obj.renderOrder=light?9:10;
  return obj
}
export const flicker=[7.336,9.876,-6.714];
export function weather(scene,U,lean){
  const group=new T.Group();
  const drift=rain(U,lean);scene.add(drift);scene.add(group);
  const windows=[aroundCottage([-1.714,1.793,3.181]),aroundCottage([2.851,1.75,1.462]),
    aroundCottage([0,3.922,3.232]),[.515,17.58,2.322],[-.47,20.916,1.922],[0,12.256,3.015]];
  const lamps=lanterns.map(p=>[p,0,1.053,0,.471]);
  for(const [i,p] of doorLamps.entries())lamps.push([p,0,i===1?.931:1.186,.3,i===1?.298:.476]);
  for(const p of windows)lamps.push([p,1,1.854,.5,.274]);
  const rng=dice(155993),fog=[];
  const flue=aroundCottage([-1.147,6.233,-1.403]);
  for(let i=0;i<23;i++)fog.push([flue,2,1.131+rng()*.451,(i+rng()*.362)/23,.203]);
  for(let i=0;i<13;i++)fog.push([cup,3,.098+rng()*.033,(i+rng()*.454)/13,.196]);
  for(let i=0;i<19;i++)lamps.push([[3.7+rng()*7.764,9.734+rng()*1.423,-1.126-rng()*6.285],4,.16+rng()*.068,rng(),.942]);
  lamps.push([flicker,4,.352,.261,1.043]);
  group.add(layer(U,lamps,true),layer(U,fog,false));
  return {
    hidden(){group.visible=drift.visible=false},
    visible(reflect=false){group.visible=true;drift.visible=!reflect&&U.urain.value>.001}
  }
}
