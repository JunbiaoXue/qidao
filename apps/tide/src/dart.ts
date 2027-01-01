import * as T from 'three'
import {Surface} from './fish.ts'
import {cornea} from './cornea.ts'

// One streamlined body shared by both sizes of open-water fish. The flank
// rolls over a narrow caudal peduncle. The median fins rise from the actual
// profile and both eyes and opercula have relief on each side of the head.
const {sin,cos,sqrt,abs,max,min,PI}=Math
const curve=[.021,.027,.040,.059,.080,.098,.112,.119,.117,.102,.084,.061,.039,.021,.006]
function profile(t:number){
 const scaled=min(.999999,max(0,t))*(curve.length-1),i=Math.floor(scaled),a=scaled-i
 const [w,x,y,z]=[curve[max(0,i-1)],curve[i],curve[i+1],curve[min(curve.length-1,i+2)]]
 const h=x+.5*a*(y-w+a*(2*w-5*x+4*y-z+a*(3*(x-y)+z-w)))
 return {h,w:h*(.432+.227*t),c:.013*sin(PI*t)+.005*t*t}
}
const sideAt=(x:number,y:number)=>{
 const {h,c,w}=profile((x+.318)/.818)
 return w*sqrt(max(0,1-((y-c)/h)**2))
}
function body(detail:number){
 const m=new Surface(detail)
 m.grid(29,16,0,(t,b)=>{
  const {c,h,w}=profile(t),a=b*2*PI
  return [-.318+t*.818,c+sin(a)*h,cos(a)*w]
 })
 // The outer rays of the fork are long, with a concave trailing edge,
 // a slightly longer upper lobe and two flexible points.
 m.grid(7,22,1,(u,v)=>{
  const r=v*2-1,f=abs(r)
  const width=.084+.122*f**1.35-.019*f**12
  return [-.297-u*width-.011*sin(PI*u),.021*r*(1-u)+u*r*(.154+.007*r)+.009*sin(PI*u)*r,.006*r*sin(PI*u)]
 })
 for(const [a,b,h,id] of [[.45,.726,.082,2],[.066,.468,.056,3],[.076,.437,.046,4]]){
  const dir=id===4?-1:1
  m.grid(15,5,id,(u,v)=>{
   const t=a+u*(b-a),{h:height,c}=profile(t)
   const arc=sin(PI*u)**.61*(.50+.78*u**3+.12*cos(2*PI*u))
   const sweep=v*(.026+.065*(1-u)+.025*sin(PI*u))
   return [-.318+.818*t-sweep,c+dir*(height*(.88+.135*v)+h*arc*v+.0018*v*cos(PI*u*18)),.004*sin(PI*v+PI*u)]
  })
 }
 for(const sign of [-1,1]){
  // Scythe-shaped pectoral and a pair of small ventral fins.
  m.grid(10,8,5,(u,v)=>{
   const x=.197-.205*u-.021*v-.024*sin(PI*u)
   const y=-.007+(.024+.045*sin(PI*u))*(v-.5)*(1-u**3)-.019*u-.020*sin(u*PI)
   const root=sideAt(x,y)-.002
   const blade=detail>1?root+u*(.058+.021*u)+.018*sin(PI*u):.069+.019*u+.025*sin(PI*u)
   return [x,y,sign*blade]
  },sign<0)
  m.grid(5,4,6,(u,v)=>[.133-u*.116-v*(1-u)*.05,-.089-u*.048-.011*sin(PI*u)*(1-v),sign*(.012+.027*u)],sign<0)
  const x=detail===1?.352:.339,y=detail===1?.033:.023,r=detail===1?.0325:.0275
  m.grid(detail===1?8:14,detail===1?16:27,7,(u,v)=>{
   const a=cos(v*2*PI)*sin(u*PI),b=sin(v*2*PI)*sin(u*PI)
   const cap=detail>1?max(.001,sideAt(x+a*r,y+b*r)-.001+.0092*cos(PI*u)):sideAt(x,y)-.002+.022*cos(PI*u)
   return [x+a*r,y+b*r,sign*cap,a,b]
  },sign<0)
  m.grid(10,2,8,(u,v)=>{
   const x=.501-.094*u,y=.003+.003*u-.007*sin(PI*u)+(.003+.004*sin(PI*u))*(v-.5)
   return [x,y,sign*(.0015+sideAt(x,y))]
  },sign<0)
  m.grid(10,5,9,(u,v)=>{
   const x=.246-.026*sin(u*PI)+v*.052,y=.07-u*.14
   return [x,y,sign*(sideAt(x,y)+(.006-.005*v)*sin(PI*u))]
  },sign<0)
 }
 return m.finish()
}
const vertexShader=`
 attribute vec3 aux;
 attribute vec4 pose,swim;
 #ifdef CHANNEL
 attribute float stationZ;
 #endif
 uniform float gape;
 varying vec3 a,n,p,world;
 varying float gold,clock,effort;
 void main(){
  p=position; a=aux;
  gold=swim.z;
  float yaw=swim.x,beat=swim.y,tilt=pose.w;
  clock=beat;effort=swim.w;
  float H=.72+.28*gold;
  vec3 v=position,nn=normal;
  v.y*=H;nn.y/=H;
  if(a.x==7.){
   #ifdef DIVE
   v.xy+=a.yz*vec2(.002*(1.-gold),.001*(1.-gold));
   #else
   v.xy+=a.yz*vec2(.006*(1.-gold),.010*(1.-gold));
   #endif
  }
  if(a.x==5.){
   float swing=.55*beat+2.1*gold-.77*a.y-.51*a.z;
   v.z+=sign(v.z)*a.y*(.046+.039*cos(swing));
   v.y+=.032*a.y*sin(swing);
   v.x+=a.y*.029*cos(swing);
  }
  if(a.x==9.||a.x==8.)v.z+=.0036*(1.-a.z)*sign(v.z)*sin(beat*.5);
  // The two lips pivot in opposite directions around the mouth corner.
  // The mouth strip becomes an open wedge only during contact.
  float strike=gold*gape;
  float jaws=smoothstep(.405,.499,v.x);
  if(a.x==8.){
   v.y+=(.043*(a.z-.5)-.006)*strike*jaws-.002*(1.-a.y)*sin(.5*beat);
   v.z+=.0035*sign(v.z)*strike*jaws;
   v.x+=.005*jaws*strike;
  }else if(a.x==0.){
   v.y+=jaws*strike*(-.029+.047*smoothstep(-.006,.015,v.y));
  }
  if(a.x>1.5&&a.x<4.5)v.z+=.013*a.z*sin(beat*.84+v.x*7.);
  float d=max(.0,.31-v.x);
  float wave=beat-6.5*d,amp=.103+.08*(1.-gold)+.141*effort;
  float side=amp*sin(wave),slope=d*(2.*side-6.5*amp*d*cos(wave));
  float norm=inversesqrt(1.+slope*slope);
  v.x+=d*d*d*(.70*side*side+2.3*d*d*amp*amp)+v.z*slope*norm;
  v.z=v.z*norm+side*d*d;
  nn.xz=vec2(nn.x+slope*nn.z,nn.z-slope*nn.x)*norm;
  if(a.x==1.){
   float flex=a.y*(.5+.8*pow(abs(2.*a.z-1.),2.));
   v.z+=.047*a.y*a.y*(sin(wave-flex)-sin(wave));
   v.y*=1.+.064*a.y*cos(wave-flex);
  }
  float bank=.086*sin(beat*.46)+.26*sin(yaw);
  mat2 b=mat2(cos(bank),sin(bank),-sin(bank),cos(bank));
  mat2 turn=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
  mat2 up=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
  v.yz=b*v.yz;nn.yz=b*nn.yz;
  v.xy=up*v.xy;nn.xy=up*nn.xy;
  v.xz=turn*v.xz;nn.xz=turn*nn.xz;
  n=normalize(normalMatrix*nn);
  float depth=mix(47.+mod(float(gl_InstanceID)*11.,47.),96.,gold);
  #ifdef CHANNEL
  world=vec3(pose.x,pose.y,stationZ)+v*pose.z;
  #else
  world=vec3(pose.x,900.-pose.y,depth)+v*abs(pose.z)*2.;
  #endif
  gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
 }`
const fragmentShader=`
 varying vec3 a,n,p,world;
 varying float gold,clock,effort;
 uniform float light,time;
 #ifdef DIVE
 ${cornea}
 #endif
 float line(float d,float r,float aa){
  return 1.-smoothstep(max(0.,r-aa),r+aa,abs(d));
 }
 void main(){
  vec3 N=normalize(n);
  if(N.z<0.)N=-N;
  int part=int(a.x+.5);
  float x=p.x,y=p.y;
  float px=clamp(fwidth(x)+fwidth(y),.0004,.12);
  float detail=1.-smoothstep(.009,.035,px);
  float dist=abs(y),u=a.y,v=a.z;
  bool fan=part==1||part==5||part==6;
  float rays=(fan?v:u)*(part==1?106.:fan?45.:58.)+3.*(fan?u:v);
  float ribs=mix(.5+.5*cos(rays),.5,smoothstep(1.23,3.31,fwidth(rays)));
  vec3 ink=vec3(.019,.060,.115),amber=vec3(1.,.697,.111),silver=vec3(.846,.959,.983);
  float alpha=1.;
  float flare=pow(max(0.,dot(N,normalize(vec3(-.28,.47,.87)))),19.);
  float flash=pow(max(0.,dot(N,normalize(vec3(.22,.014,.96)))),9.);
  vec3 c;
  if(part==0||part==9){
   // A narrow line of gold follows the shoulder and descends at the tail.
   float lateral=y-.021+.101*(x-.121)*(x-.121);
   vec3 back=mix(vec3(.013,.395,.54),vec3(.015,.156,.326),gold);
   vec3 iridescence=mix(vec3(.016,.597,.81),vec3(.13,.884,.845),.55-.45*cos(9.*x+N.x*5.+.18*clock));
   float gloss=pow(.5+.5*sin(13.*x+N.x*3.4+clock*.2),5.);
   c=mix(vec3(.66,.776,.852),silver,smoothstep(-.092,-.032,y));
   c=mix(c,iridescence,smoothstep(-.048,.016,lateral)*(.66+.25*gloss));
   c=mix(c,back,smoothstep(-.002,.042,lateral));
   float flank=line(lateral,.012+.004*gold,.003+px*.38);
   c=mix(c,mix(silver,mix(vec3(.986,.736,.164),vec3(1.,.986,.674),gloss),gold),flank*(1.-smoothstep(.237,.347,x)));
   c+=vec3(.47,.73,.72)*line(lateral-.017,.0025,px*.24)*detail;
   float marks=cos(77.*(x+.039*cos(25.*y)));
   c+=vec3(.132,.43,.48)*smoothstep(.65,1.,marks)*detail*smoothstep(.019,.074,lateral)*.77*(1.-smoothstep(.115,.24,x));
   // Scalloped rows, a dark lip, and a second line of tiny moving glints.
   vec2 cells=vec2((x+.77*y*y)*39.,(lateral-.107*x*x)*57.);
   cells.x+=.5*mod(floor(cells.y),2.);
   vec2 scale=fract(cells)-.5;
   float arc=scale.x-.91*scale.y*scale.y;
   float weight=detail*(1.-smoothstep(.18,.235,x))*(1.-smoothstep(.28,.50,abs(scale.y)));
   c*=1.-.203*weight*line(arc+.30,.06,.095);
   c+=vec3(.70,.93,1.)*(.083+.22*flash+.21*gloss)*weight*line(arc+.115,.071,.133);
   if(x>.19){
    float cheek=x-.244+.026*cos(22.*y);
    c+=vec3(.67,.91,1.)*line(cheek-.008,.003,.003+px*.31)*.28;
    c=mix(c,ink,line(cheek,.003,.003+px*.39)*.67*(1.-smoothstep(.041,.075,abs(y))));
    c*=1.-.52*line(length(p.xy-vec2(.417,.032)),.004,.002+px*.6);
    c+=vec3(.21,.29,.29)*line(length((p.xy-vec2(.311,-.026))*vec2(.67,1.)),.025,.034)*flash;
   }
   c*=.71+.29*N.z+.14*N.y;
   c+=vec3(.92,.98,1.)*(.32*flare+.067*flash+.15*pow(1.-N.z,2.));
  }else if(part<=6){
   float tip=fan?u:v;
   float fade=tip*tip;
   vec3 blue=vec3(.074,.56,.66);
   float hot=part==1?.99:part==5?.46:part==2?.057:.23;
   c=mix(blue,amber,hot*(.19+.81*gold));
   if(part==1){
    float edge=smoothstep(.77,.98,abs(2.*v-1.));
    c=mix(c,vec3(1.,.46,.03),.66*edge);
    c+=vec3(.66,.51,.24)*smoothstep(.92,1.,abs(2.*v-1.));
    c=mix(c,vec3(1.,.87,.41),smoothstep(.64,.99,u)*.41);
   }else if(part==2||part==3)c=mix(c,ink,.39+.21*v);
   else c=mix(c,silver,.36*u);
   c=(.82+.28*ribs)*c+vec3(.19,.215,.17)*smoothstep(.88,1.,tip);
   alpha=part==1?.88+.1*ribs-.096*fade:.67+.21*ribs-.37*fade;
   if(part==5)alpha*=.72;
  }else if(part==7){
   vec2 q=a.yz;
   vec2 eye=q-vec2(.092+.061*sin(.21*clock),.053*cos(.19*clock));
   float r=length(q),aa=min(.2,px*8.);
   c=mix(ink,mix(amber,silver,.33+.21*q.y),smoothstep(.48-aa,.61+aa,length(eye)));
   c=mix(c,ink,smoothstep(.78-aa,.955+aa,r));
   c+=vec3(.12,.25,.32)*smoothstep(.17,.54,v);
   c+=vec3(1.)*line(length(eye-vec2(.20,.26)),.145,.056+aa);
   c+=vec3(.44,.66,.62)*line(length(eye+vec2(.267,.235)),.064,.036+aa);
   #ifdef DIVE
   c=wetIris(q,vec2(.092+.061*sin(.21*clock),.053*cos(.19*clock)),.54,mix(amber,silver,.26+.21*q.y),N,.64);
   #endif
  }else{
   vec3 lip=mix(vec3(.36,.69,.73),silver,smoothstep(.81,1.,v));
   c=mix(ink,vec3(.15,.109,.117),.63*(1.-u));
   c=mix(c,lip,smoothstep(.29,.46,abs(v-.47))*.79);
   c+=vec3(.12,.21,.21)*smoothstep(.89,1.,u);
  }
  if(part<7||part==9){
   float caustic=sin(.056*world.x+.036*world.y+time*1.31)+sin(.078*world.x-.086*world.y-time*.95);
   c+=vec3(.9,1.,.85)*.12*pow(max(.0,1.-abs(caustic)),4.)*smoothstep(-.03,.11,y);
  }
  vec3 night=vec3(.23+.77*light,.39+.61*light,.68+.32*light);
  c=mix(c,vec3(.059,.545,.733),.032+.095*(1.-gold));
  gl_FragColor=vec4(c*night,alpha);
 }`

export function dartMesh(light:any,size:number,detail=1,depth?:T.InstancedBufferAttribute){
 const model=body(detail)
 const mesh=new T.InstancedBufferGeometry()
 for(const [key,attribute] of Object.entries(model.attributes))mesh.setAttribute(key,attribute)
 mesh.setIndex(model.index)
 const coords=new T.InstancedBufferAttribute(new Float32Array(size*4),4)
 const swim=new T.InstancedBufferAttribute(new Float32Array(size*4),4)
 if(depth)mesh.setAttribute('stationZ',depth.setUsage(T.DynamicDrawUsage))
 mesh.setAttribute('pose',coords.setUsage(T.DynamicDrawUsage))
 mesh.setAttribute('swim',swim.setUsage(T.DynamicDrawUsage))
 const uniforms={light,time:{value:0},gape:{value:0}}
 const school=new T.Mesh(mesh,new T.ShaderMaterial({defines:{...(detail>1?{DIVE:1}:{}),...(depth?{CHANNEL:1}:{})},uniforms,vertexShader,fragmentShader,
  transparent:true,depthWrite:true,side:T.DoubleSide}))
 school.material.forceSinglePass=true
 school.frustumCulled=false;school.renderOrder=4;mesh.instanceCount=0
 return {school,mesh,coords,swim,uniforms}
}
