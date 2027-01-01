import * as T from 'three'
import type {Life,Nest,Young} from './life.ts'
import type {Pose} from './lagoon-current.ts'
import {height} from './lagoon-floor.ts'
import {Patch,tint,ease,limit,tau,type Triple} from './lagoon-shape.ts'

const {sin,cos,atan2,hypot,sqrt,max,min,PI}=Math

// Two separate host anemones; other species each have a sheltered ledge.
// Positions and sizes are in the same illustrative scale as the reef.
const sites:Triple[]=[
 [-1.267,.437,1.887],[1.449,.718,-.078],[-1.233,.381,3.294],
 [1.429,.527,-2.203],[1.659,.671,1.042],[-1.513,.387,.915],
 [-1.139,.758,-1.698],[1.646,.451,-1.744],[1.452,.653,2.381]
]
export function cradleSite(k:number,mother:number):Triple{
 const v=sites[k===2&&mother>=8?8:k]||sites[2]
 return [v[0],v[1],v[2]]
}

// A fry leaves the egg with a flick, later alternating between short darts
// and slow coasts. Rendering, scrubbing and pausing never advance its age.
export function youngPose(f:Young,t:number,now:number,pose:Pose):Pose{
 const [x,y,z]=cradleSite(f.k,f.mother)
 const sign=Math.sign(x),s=f.marking*tau
 const n=f.id%2,side=n===0?-1:1
 const maturity=limit((now-f.born)/max(1,f.mature-f.born))
 const width=.129+.113*maturity,depth=.086+.077*maturity
 const heightFactor=[.189,.225,.117,.256,.194,.088,.081,.106][f.k]||.121
 const current=f.nest*2.39996+f.k*.617
 const d=max(0,now-f.born-1.18*n)
 const cast=ease(0,6.17,d),rise=ease(0,2.23,d)
 // Siblings turn around opposite edges of one current. Their shared
 // phase prevents them drifting into the same strip of water as they grow.
 const w=.989+.131*sin(current)
 function position(u:number,v:T.Vector3){
  const phi=u*w+current
  const theta=phi+.179*sin(phi*3.79)+.027*sin(8.21*phi)
  const a=side*width*sin(theta),b=side*depth*cos(theta)+.079+.368*maturity
  const q=.133+.131*maturity+.027*cos(1.29*phi)+side*.054+n*heightFactor*maturity
  const lateral=cast*a+(1-cast)*side*.056
  const away=b*cast
  return v.set(x+.51*lateral-sign*.86*away,y+rise*q,z+sign*.86*lateral+.51*away)
 }
 position(t,pose.p)
 const a=position(t-.047,behind),b=position(t+.047,ahead)
 const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z
 pose.speed=hypot(dx,dy,dz)/.094
 pose.a=cast>0?atan2(dz,dx):atan2(sign*.86*side,.51*side)
 pose.pitch=limit(atan2(dy,hypot(dx,dz)),-.53,.53)+.531*(1-rise)
 pose.beat=t*(10.13+sin(s)-2.62*maturity)+s+1.17*sin(t*2.592+s)
 pose.bank=.263*sin(t*w+s)
 pose.effort=limit(.241+.711*pose.speed+.126*sin(3.076*t+s),.12,.91)
 return pose
}
const behind=new T.Vector3(),ahead=new T.Vector3()

// Each embryo is a mesh inside a separate clear, wet membrane. All opaques
// in a clutch share a draw call per egg, including the coiled tail.
const vertex=`
 attribute vec3 pigment;
 attribute vec4 tag;
 uniform float tide,phase;
 varying vec3 N,P,R,ink;
 varying vec4 marks;
 void main(){
  vec3 p=position;
  int part=int(tag.x+.5);
  float tick=tide*6.2+phase;
  // A brief, local twitch that dies out toward the shoulder.
  if(part==2||part==3){
   float follow=tag.y;
   float twitch=pow(max(.0,sin(1.714*tide+phase)),9.);
   p.z+=follow*follow*(.041+.153*twitch)*sin(tide*4.27-9.73*follow+phase);
   p.xy+=follow*follow*(.042*twitch)*vec2(cos(tick),sin(tick*.81));
  }
  if(part==4)p.y+=.008*sin(tick);
  if(part==8)p.x+=tag.y*tag.y*.01*sin(2.451*tide+phase+1.56*p.y);
  marks=tag;ink=pigment;P=position;
  vec4 ray=modelViewMatrix*vec4(p,1.);
  R=-ray.xyz;N=normalMatrix*normal;
  gl_Position=projectionMatrix*ray;
 }`
const fragment=`
 varying vec3 N,P,R,ink;
 varying vec4 marks;
 uniform float phase,tide,progress;
 float bits(vec3 v){
  vec3 q=fract(v*vec3(.103,.117,.139));
  q+=dot(q,q.yzx+33.79);
  return fract((q.x+q.y)*q.z);
 }
 float dotted(vec3 v){
  vec3 f=fract(v)-.5;
  float e=bits(floor(v));
  return (1.-smoothstep(.087,.246,length(f+vec3(e-.5)*.43)))*e;
 }
 void main(){
  int id=int(marks.x+.5);
  float t=marks.y,v=marks.z,q=marks.w;
  vec3 ray=normalize(R);
  vec3 n=N*inversesqrt(max(.000000000001,dot(N,N)));
  if(dot(ray,n)<0.)n=-n;
  float face=min(1.,dot(ray,n));
  vec3 light=normalize(vec3(-.42,.84,.52));
  float fill=max(.0,dot(n,light));
  float rim=pow(max(.0,1.-face),2.28);
  float wet=max(.0,dot(n,normalize(light+ray)));
  float glare=.31*pow(wet,19.)+.79*pow(wet,161.);
  float spark=pow(max(0.,dot(n,normalize(ray+vec3(.76,-.43,.033)))),91.);
  float pulse=sin(6.2*tide+phase);
  float fleck=bits(floor(371.*P));
  vec3 c=ink;
  if(id==0){
   // A stippled yolk with lipid inclusions suspended at unequal depths.
   float flecks=dotted(P*8.7)+.61*dotted(P*15.);
   float marble=.5+.5*sin(97.*P.y+4.8*sin(7.*P.x+phase)+7.2*P.z);
   c=mix(vec3(.946,.366,.046),vec3(1.,.899,.366),.49+.37*n.y+.097*marble);
   c+=flecks*vec3(.22,.35,.283)+vec3(.21,.184,.07)*rim+.046*(fleck-.56);
   c*=.742+.236*fill;
   c+=.83*glare+.26*spark;
  }else if(id==1){
   c=mix(ink,vec3(1.,.925,.718),.49*rim+.156*fill);
   c*=.716+.228*fill;
   c+=.491*glare+.26*spark;
  }else if(id==2||id==3){
   float line=1.-smoothstep(.002,.021,abs(v-.751));
   float spine=1.-smoothstep(.006,.052,abs(v-.521));
   float muscle=t*29.+.3*sin(v*6.283);
   float stria=.5+.5*sin(6.283*muscle);
   float marks1=1.-smoothstep(.15,.35,abs(fract(t*15.+.5)-.5));
   c=mix(ink,vec3(.966,.794,.549),.61*spine+.31*(1.-t));
   c*=.67+.241*fill+.078*stria+.066*fleck;
   c+=vec3(.39,.387,.334)*line;
   c+=.227*rim+.32*glare;
   c*=1.-.481*marks1*smoothstep(.72,.98,v);
  }else if(id==4){
   c=vec3(.87,.33,.213)*(.731+.17*pulse)+.136*glare;
  }else if(id==5){
   float eye=cos(58.*v)+cos(86.*v+phase)*.389;
   c=ink*(.617+.198*eye+.186*fleck+.19*fill);
   c+=.864*glare+.4*rim;
  }else if(id==6){
   c=vec3(.006,.031,.057)+vec3(.092,.269,.341)*rim;
   c+=1.59*glare+.661*spark;
  }else if(id==7){
   // A coralline ledge, warm at the edge and darker in the recesses.
   vec3 pos=P*163.;
   float grain=bits(floor(pos*5.2));
   float crust=.5+.5*sin(1.61*pos.x+2.1*sin(pos.z*.83)+sin(pos.y*2.18));
   float cut=sin(62.*v+3.4*cos(17.*t)+1.7*crust);
   float pore=dotted(pos*.84);
   float mottled=.81+.123*crust+.151*(grain-.29)+.068*cut-.491*pore;
   c*=mottled*(.481+.347*fill+.17*t);
   c+=.083*rim+.034*glare;
  }else{
   c=ink*(.64+.392*fill)+.096*rim+.168*glare;
  }
  if(id<7){
   float band=sin(P.x*4.17+1.51*tide+1.93*P.z)+.671*cos(P.y*5.17-.821*tide);
   c+=vec3(.172,.175,.113)*pow(1.-min(1.,abs(band)),7.);
   c=mix(c,vec3(.693,.906,.913),.034);
  }
  gl_FragColor=vec4(c,1.);
 }`
const shellVertex=`
 varying vec3 N,P,R;
 void main(){
  P=position;
  vec4 v=modelViewMatrix*vec4(position,1.);
  R=-v.xyz;
  N=normalMatrix*normal;
  gl_Position=projectionMatrix*v;
 }`
const shellFragment=`
 uniform float phase,tide,progress;
 varying vec3 N,P,R;
 void main(){
  vec3 n=normalize(N),r=normalize(R);
  float f=clamp(dot(n,r),0.,1.);
  float edge=pow(1.-f,2.34);
  float glass=pow(1.-f,7.7);
  float t=tide*.414+phase;
  vec3 v=reflect(-r,n);
  float broken=sin(v.x*26.+v.y*6.921+1.89*cos(7.2*v.z+.691*t));
  float glint=pow(max(.0,dot(v,normalize(vec3(-.411,.64,.621)))),29.);
  float flash=pow(max(.0,dot(v,normalize(vec3(-.477,.595,.64)))),164.);
  float returnLight=pow(max(.0,dot(v,normalize(vec3(.86,-.493,-.417)))),25.);
  float band=smoothstep(.411,.595,v.y)*(1.-smoothstep(.717,.841,v.y));
  float grain=.5+.5*sin(43.71*P.y+2.*cos(7.63*P.x+t));
  vec3 c=mix(vec3(1.,.691,.314),vec3(.282,.674,.768),smoothstep(.114,.856,progress));
  c=mix(c,vec3(.908,.966,.994),edge*.861+.532*band);
  c+=.216*glass+vec3(1.)*(glint+flash)+.251*returnLight;
  float a=.134+.319*edge+.43*glass+.067*grain*edge;
  a+=glint*.51+flash+.271*returnLight+band*(.079+.043*broken);
  gl_FragColor=vec4(c,min(.932,a));
 }`

function ellipsoid(mesh:Patch,part:number,color:number,steps:number,x:number,y:number,z:number,rx:number,ry:number,rz:number,detail=1){
 const k=max(4,Math.round(steps*detail))
 mesh.grid(part,color,k,2*k,(u,v)=>{
  const a=PI*u,b=tau*v
  return [x+rx*sin(a)*cos(b),y+ry*cos(a),z+rz*sin(a)*sin(b),u,v]
 },true,true)
}
function larva(progress:number,phase:number,mobile:boolean){
 const mesh=new Patch()
 const scale=mobile?.735:1
 const curl=ease(.124,.981,progress)
 const yolk=.754-.313*curl
 const yc=-.046-.066*curl
 ellipsoid(mesh,0,0xffb23d,24,0,yc,-.021,yolk,yolk*.884,yolk,scale)
 for(let j=0;j<18;j++){
  const a=j*2.39996+phase,f=1-2*(j+.5)/18,w=sqrt(1-f*f),r=.021+.026*(1+sin(j*1.846+phase))
  ellipsoid(mesh,1,j%3?0xffac37:0xffffa5,5,yolk*.93*w*sin(a),yc+.85*yolk*f,-.021+.93*yolk*w*cos(a),r,r,r,scale)
 }
 if(curl>.003){
  // The axis follows a crescent around the yolk. Early and late eggs
  // have different lengths, eye development, and remaining yolk volume.
  const head=1.237+.037*cos(phase)
  const span=.839+3.144*curl
  const R=.681-.071*curl
  const x=R*cos(head),y=R*sin(head)
  const r=.109+.143*curl
  const body=tint(0xfbd485,0x85bbcc,curl)
  mesh.grid(2,body,mobile?38:71,mobile?11:17,(u,v)=>{
   const a=head+u*span,b=tau*v
   const radius=.002+r*(.684-.591*u)*sqrt(1-u*u)
   const d=R+radius*cos(b)-.091*u*(1-curl)
   return [d*cos(a),d*sin(a),.054+.61*u**3*.183+radius*.87*sin(b),u,v]
  })
  // A narrow unpaired finfold behind the trunk.
  mesh.grid(3,0xf2e0be,mobile?27:53,3,(u,v)=>{
   const u0=.226+.761*u,a=head+span*u0,d=R+(.033+.096*curl*v)*sin(PI*u)**.77
   return [d*cos(a),d*sin(a),.054+.109*u0**3,u0,v]
  },false)
  ellipsoid(mesh,2,tint(0xe7a657,0x9ecbd5,curl),15,x,y,.054,1.13*r,r,.97*r,scale)
  const eye=r*(.175+.426*ease(.314,.86,progress))
  const eyePigment=ease(.251,.813,progress)
  const iris=tint(0xe8bc7b,0xf3a347,eyePigment)
  const black=tint(0xba7634,0x10253a,eyePigment)
  for(const side of [-1,1]){
   const e=x+.319*r,b=y+.09*r,z=.054+side*r*.858
   ellipsoid(mesh,5,iris,12,e,b,z,eye,eye,.534*eye,scale)
   ellipsoid(mesh,eyePigment>.379?6:5,black,11,e+.037*eye,b,z+side*.248*eye,.717*eye,.717*eye,.512*eye,scale)
  }
  if(progress>.456)ellipsoid(mesh,4,0xfa544c,7,x-r*.996,y-.65*r,.137,.052,.032,.033,scale)
 }
 return mesh.build()
}

function ledge(mesh:Patch,origin:Triple,phase:number,mobile:boolean){
 const [x,y,z]=origin
 const low=height(x,z)-.157
 const h=y-low
 const side=Math.sign(x)
 const a=mobile?19:31
 const b=mobile?29:48
 mesh.grid(7,0xb26853,a,b,(u,v)=>{
  const angle=tau*v
  const w=cos(angle+phase)
  const ribs=sin(7*angle+4*u)+.74*sin(13*angle-4.21*u)
  const rim=.914
  const f=ease(.631,rim,u)
  const column=.098+.052*(1-f)*sin(6.037*u+.733)
  const crest=.114*ease(.738,rim,u)
  const top=1-ease(rim,1,u)
  const width=(column+crest)*top*(1+.083*ribs+.096*w)
  const dx=side*(.071+.222*h)*sin((1-u)*1.897)*(1-f)
  const dz=-(.018+.091*h)*(1-u)
  const py=low+(h-.046)*min(1,u/rim)-.0095*(1-f)+.0061*top*ribs
  const moss=.23+.16*cos(24*u+4*w+phase)
  const c=tint(0xb26352,0x629374,moss)
  const color=tint(c,0xf4b575,ease(.81,rim,u)*top)
  return [x+width*cos(angle)+dx,py,z+.831*width*sin(angle)+dz,u,v,color]
 })
 // Short, splayed filaments around the edge leave the lenses clear.
 for(let j=0;j<21;j++){
  const alpha=j*2.39996+phase
  const h=.013+.027*(1+sin(phase+j*3.4))
  const d=.137+.026*sin(phase+j*6.13)
  const color=tint(0x8b453a,0x44a592,.54+.43*sin(j*13.216))
  const X=cos(alpha),Z=sin(alpha)
  mesh.tube(8,color,5,5,t=>{
   const width=.0053*(1-.881*t*t)
   const rad=d+.037*t+.004*sin(t*4.36+j)
   return [x+rad*X,y-.071+t*h,z+.871*rad*Z,width]
  },(t,v)=>[t,v,tint(color,0xefbd75,t*t)])
 }
}

export function coves(life:Life,mobile:boolean){
 const group=new T.Group(),eggs:{obj:T.Object3D,nest:Nest}[]=[]
 const shell=new T.SphereGeometry(1,mobile?32:56,mobile?21:36)
 const textures=new Set<T.ShaderMaterial>(),shapes=new Set<T.BufferGeometry>([shell])
 const time={value:0}
 function skin(phase:number,progress:number,clear=false){
  const material=new T.ShaderMaterial({
   vertexShader:clear?shellVertex:vertex,fragmentShader:clear?shellFragment:fragment,
   transparent:clear,side:clear?T.FrontSide:T.DoubleSide,depthWrite:true,
   uniforms:{tide:time,phase:{value:phase},progress:{value:progress}}
  })
  textures.add(material)
  return material
 }
 const settled=new Map<number,Triple>()
 function occupy(k:number,mother:number){
  const id=k===2&&mother>=8?8:k
  if(!settled.has(id))settled.set(id,cradleSite(k,mother))
  return settled.get(id)!
 }
 for(const nest of life.nests){
  if(nest.laid>life.now||nest.hatch<=life.now)continue
  const [x,y,z]=occupy(nest.k,nest.mother)
  const side=Math.sign(x)
  const progress=limit((life.now-nest.laid)/max(1,nest.hatch-nest.laid))
  for(let i=0;i<nest.count;i++){
   const phase=.619*nest.id+2.39996*i
   const obj=new T.Mesh(shell,skin(phase,progress,true))
   const lateral=(i-(nest.count-1)*.5)*.112
   obj.position.set(x+.51*lateral,y,z+.86*side*lateral)
   obj.rotation.y=atan2(-side*.86,.51)+(i?PI:0)
   obj.rotation.z=.113*sin(phase)
   obj.scale.set(.047,.053,.047)
   obj.renderOrder=2
   const shape=larva(progress,phase,mobile)
   shapes.add(shape)
   obj.add(new T.Mesh(shape,skin(phase,progress)))
   group.add(obj);eggs.push({obj,nest})
  }
 }
 for(const f of life.young)occupy(f.k,f.mother)
 if(settled.size){
  const patch=new Patch()
  for(const [id,v] of settled)ledge(patch,v,id*2.39996,mobile)
  const shape=patch.build()
  shapes.add(shape)
  group.add(new T.Mesh(shape,skin(1,0)))
 }
 return {group,eggs,animate(t:number){time.value=t},dispose(){
  group.removeFromParent();group.clear()
  for(const m of textures)m.dispose()
  for(const g of shapes)g.dispose()
 }}
}
