import * as T from 'three'
import {cornea} from './cornea.ts'
import {addFry,fryVertex,fryShape,fryFragment,fryColour} from './fry.ts'
import type {Genes} from './traits.ts'
const {sin,cos,sqrt,pow,PI,abs,max,min}=Math
const TAU=PI*2
export const species=[
 ['镊口鱼','Chelmon rostratus','铜色竖带穿过眼睛，背鳍上还藏着一枚假眼。'],
 ['蓝倒吊','Paracanthurus hepatus','留意钴蓝色的身体、调色板形的黑纹和明黄的尾鳍。'],
 ['眼斑双锯鱼','Amphiprion ocellaris','三道白带配上黑边圆鳍，常在礁区附近小幅折返。'],
 ['角镰鱼','Zanclus cornutus','长长的白色背鳍像一条丝带，转身时会顺势弯曲。'],
 ['黄高鳍刺尾鱼','Zebrasoma flavescens','通体柠檬黄，尾柄两侧各有一枚白色小棘。'],
 ['丝尾拟花鮨','Pseudanthias squamipinnis','橙红色群体在礁石上方巡游，尾鳍两端细长。'],
 ['青绿光鳃鱼','Chromis viridis','小群穿过光束时，鳞片会泛出银绿和淡蓝色。'],
 ['黄背梅鲷','Caesio xanthonota','背上的黄色一直延伸到叉形尾鳍，常在开阔水域结群。'],
 ['海月水母','Aurelia sp.','半透明的伞体一张一合，伞下有四枚花瓣状结构。']
]
// Body profile from tail to jaw. Each section is [relative height, midline, half width].
// A swept 3D body, curved fin membranes and raised eyes share one continuous spinal wave.
const height=[.244,.197,.178,.272,.25,.134,.153,.094]
const width=[.078,.081,.092,.069,.067,.065,.061,.051]
const eyes=[[.268,.062,.033],[.285,.064,.036],[.307,.044,.042],[.247,.074,.034],[.25,.073,.036],[.302,.029,.035],[.316,.029,.038],[.324,.02,.031]]
// Softer juvenile pigments. They tint the coloured patches only, so the
// ocelli, black markings and white bands remain legible on a small fish.
const juvenile=[
 [.995,.706,.305],[.24,.679,.985],[1,.58,.169],[1,.848,.375],
 [1,.938,.431],[1,.692,.356],[.573,.976,.906],[.458,.828,.958]
].map(rgb=>new T.Vector3().fromArray(rgb))
const shapes=[
 [.12,.28,.62,.83,.94,1,.98,.85,.64,.29,.105,.042],
 [.17,.32,.56,.78,.92,1,.99,.93,.78,.54,.27,.061],
 [.21,.3,.51,.73,.89,.98,1,.95,.81,.62,.34,.092],
 [.11,.31,.57,.79,.93,1,.98,.9,.65,.35,.117,.058],
 [.12,.29,.60,.83,.97,1,.98,.86,.68,.35,.15,.055],
 [.21,.31,.45,.64,.82,.945,1,.976,.856,.64,.34,.049],
 [.15,.31,.53,.7,.87,.98,1,.95,.83,.63,.35,.083],
 [.18,.27,.47,.66,.81,.95,1,.99,.88,.66,.34,.055]
]
const muzzle=[-.060,-.028,-.012,-.079,-.055,.011,.012,.006]
function interp(a:number[],u:number){
 const t=Math.min(.999999,Math.max(0,u))*(a.length-1),i=Math.floor(t),f=t-i
 let A=a[max(0,i-1)],B=a[i],C=a[i+1],D=a[min(i+2,a.length-1)]
 return B+.5*f*(C-A+f*(2*A-5*B+4*C-D+f*(3*(B-C)+D-A)))
}
function section(k:number,u:number){
 const h=height[k]*interp(shapes[k],u), center=muzzle[k]*pow(max(0,(u-.58)/.42),2.8)+.006*sin(PI*u)
 const w=width[k]*interp([.114,.21,.49,.77,.92,.99,1,.97,.84,.61,.255,.054],u)
 return [h,center,w]
}
export class Surface {
 private subdivision:number
 constructor(subdivision=1){this.subdivision=subdivision}
 pos:number[]=[];aux:number[]=[];ix:number[]=[];joins:[number,number][]=[]
 grid(U:number,V:number,part:number,fn:(u:number,v:number)=>number[],reverse=false){
 U*=this.subdivision;V*=this.subdivision
 const base=this.pos.length/3
 // Keep different UVs at a wrap seam while giving both sides the same normal.
 const join=(a:number,b:number)=>{
  const d=this.pos
  if(Math.abs(d[3*a]-d[3*b])+Math.abs(d[3*a+1]-d[3*b+1])+Math.abs(d[3*a+2]-d[3*b+2])<.00001)this.joins.push([a,b])
 }
 for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){
  let u=i/U,v=j/V
  const p=fn(u,v);this.pos.push(p[0],p[1],p[2]);this.aux.push(part,p[3]??u,p[4]??v)
  const here=base+i*(V+1)+j
  if(j===V)join(here,here-V)
  if(i===U)join(here,base+j)
  if(i&&j){
   const n=base+i*(V+1)+j,a=n-V-2,b=n-1,c=n,d=a+1
   this.ix.push(...(reverse?[a,c,b,a,d,c]:[a,b,c,a,c,d]))
  }
 }
 }
 finish(){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
 g.setAttribute('aux',new T.Float32BufferAttribute(this.aux,3))
 g.setIndex(this.ix);g.computeVertexNormals()
 const normal=g.getAttribute('normal')
 for(const [a,b] of this.joins){
  const x=normal.getX(a)+normal.getX(b),y=normal.getY(a)+normal.getY(b),z=normal.getZ(a)+normal.getZ(b)
  const l=Math.hypot(x,y,z)
  if(l>.001){normal.setXYZ(a,x/l,y/l,z/l);normal.setXYZ(b,x/l,y/l,z/l)}
 }
 return g
 }
}
// Both meshes share the profile curves, jaw, fin tips and pupil centres.
// Preserve the long dorsal banner even on a distant Moorish idol.
function model(k:number,far=false,growing=false,lens=false){
 const s=new Surface(lens?(k<5?2:3):1),big=k<5,ny=far?(big?12:8):(big?20:11), D=height[k], W=width[k], long=k===0||k===3||k===4
 s.grid(far?(big?19:12):(big?29:16),ny,0,(u,v)=>{
 const x=-.31+.81*u,[h,c,w]=section(k,u)
 const edge=lens?min(1,46*(1-u)):1
 return [x,c+edge*h*sin(v*TAU),edge*w*cos(v*TAU)]
 })
 // Tail rays fan from the caudal peduncle, with species-specific fork, arch and distal edge.
 const sizes=[.105,.122,.101,.135,.128,.142,.132,.107],fork=[.017,.088,-.044,.079,.027,.12,.094,.083]
 s.grid(far?4:6,far?(big?12:8):(big?17:10),1,(u,v)=>{
 const f=v*2-1,b=abs(f)
 let edge=-.51+fork[k]*(1-b*b)+.017*pow(b,10)
 if(k===2)edge=-.512+.071*pow(b,2.65)
 if(k===5)edge-=.053*pow(b,6)
 return [-.257*(1-u)+u*edge,f*(.024*(1-u)+sizes[k]*u)*(1-.11*pow(u,7)),.01*sin(u*PI)*cos(v*PI)]
 })
 for(const side of [1,-1]){
 const start=.075,end=side===1?.84:.68
 const ribbon=side===1&&k===3
 s.grid(far&&!ribbon?(big?16:10):(big?25:12),far&&!ribbon?3:5,side===1?2:3,(u,v)=>{
 let t=start+u*(end-start),[h,cy]=section(k,t),x=-.31+.81*t
 let boost=(side>0?[.11,.071,.063,.107,.125,.052,.029,.026]:[.099,.052,.047,.086,.121,.035,.023,.023])[k]
 let sweep=pow(sin(PI*pow(u,.65)),.73)
 const trailing=(1-u)**2
 if(k===2&&side>0)sweep*=1-.38*Math.exp(-((u-.48)**2)/.004)
 const serr=side===1?.0055*(.5+.5*cos(u*PI*30))*v**3:0
 let yy=cy+side*(h*.87+v*(boost*sweep+h*.14+serr))
 let xx=x-v*(.09*trailing+.04*sweep)
 if(k===3&&side>0){
  const banner=pow(max(0,1-abs(u-.612)/.20),3.2)
  xx-=v*.53*banner;yy+=v*.215*banner+v*banner*(1-banner)*.15+.09*banner*sin(PI*v)
 }
 return [xx,yy,.007*sin(v*PI+u*PI)]
 })
 }
 // The raised eye is a complete spheroid, the mouth follows the cheek on both sides.
 const [ex,ey,er]=eyes[k],at=(x,y)=>{let [h,c,w]=section(k,(x+.31)/.81);return w*sqrt(max(0,1-((y-c)/h)**2))}
 for(const sign of [-1,1]){
 const ez=at(ex,ey)
 s.grid(lens?14:far?4:(big?8:5),lens?27:far?(big?10:8):(big?14:8),6,(u,v)=>{
 const rr=sin(u*PI),cx=cos(v*TAU)*rr,cy=sin(v*TAU)*rr
 const attached=at(ex+er*cx,ey+er*cy)
 const cap=lens?max(.001,attached-.00075+min(.78*attached,er*.394)*cos(PI*u)):ez-.002+er*.67*cos(PI*u)
 return [ex+er*cx,ey+er*cy,sign*cap,cx,cy]
 },sign<0)
 s.grid(lens?17:8,lens?3:1,7,(u,v)=>{
 const x=.502-u*(long?.072:.09),y=muzzle[k]+(v-.5)*(lens?.013*(.22+.78*sin(PI*u**.61)):.005)-.007*sin(u*PI)+u*.009
 return [x,y,sign*(at(x,y)+.002+(lens?.0028*sin(PI*v):0))]
 })
 // Separate, hinged pectoral blades
 s.grid(far?4:(big?9:5),far?5:8,4,(u,v)=>{
 const x=.171-(.046*(1-u)+.208*u)*(1-.23*(2*v-1)**2)-.033*v
 const y=-D*.05+(v-.5)*(.034+u*D*.49)-u*D*.34
 const ray=W*(.966+.39*u)+.025*sin(PI*u)+.016*v
 const root=at(x,y)-.002
 return [x,y,sign*(lens?root+(ray-root)*min(1,u*4.4):ray)]
 },sign<0)
 s.grid(far?3:6,far?2:3,5,(u,v)=>{
 const x=.139-u*(k===3?.253:.156)-v*.054*(1-u)
 return [x,-D*(.79+.51*u+.15*v)+u*.014,sign*(.023+.029*u)]
 },sign<0)
 }
 if(growing){
  // A lenticular yolk sac tucked into the ventral profile.
  const offset=s.ix.length
  s.grid(11,18,8,(u,v)=>{
   const r=sin(PI*u)
   return [.115+.126*cos(PI*u),-.051+.061*r*sin(TAU*v),.055*r*cos(TAU*v)]
  })
  // Draw the contents of the translucent belly before its skin and fins.
  // Otherwise a near-transparent pectoral would cut off the yolk in depth.
  s.ix=s.ix.slice(offset).concat(s.ix.slice(0,offset))
 }
 const g=s.finish()
 if(growing)addFry(g,lens)
 g.boundingSphere=new T.Sphere(new T.Vector3(),.92)
 return g
}
const vertex=`
 attribute vec3 aux;
 uniform vec4 look;
 uniform float phase, power, bend, clockT, gulp, youth, morphSeed, breath;
 varying vec3 A,P,N,S;
 #ifdef FRY
 ${fryVertex}
 #endif
 void main(){
   vec3 p=position; P=p; A=aux;
   vec3 baseNormal=normal;
   if(aux.x==6.)p.xy+=aux.yz*(.0069*youth);
   // Keep the feeding point and the whole head fixed to the pose.
   p.yz*=1.-.074*youth*(1.-smoothstep(-.24,.16,p.x));
   #ifdef FRY
   ${fryShape}
   #endif
   // The torso changes depth and height, tapering to the unchanged head.
   // The posed jaw remains on the same trajectory as the server's contact.
   float buildMask=look.z*(1.-smoothstep(.07,.237,position.x));
   vec2 profile=vec2(1.)+buildMask*vec2(.31,.235);
   p.yz*=profile;
   float d=max(0.0,.32-p.x);
   float travel=5.55+.56*morphSeed+.46*youth;
   float phi=phase-d*travel;
   // A turn curves the spine into the bend. Rotate its cross sections
   // on the local tangent, shortening the centreline as the tail sweeps.
   float wave=power*sin(phi)+.285*bend;
   #ifdef FRY
    wave+=.091*larval*sin(phase-7.6*d);
   #endif
   float slope=2.*d*wave-travel*power*d*d*cos(phi);
   float norm=inversesqrt(1.+slope*slope);
   float sweep=travel*d*power;
   p.x+=d*d*d*(.63*wave*wave+.055*sweep*sweep)+p.z*slope*norm;
   p.z=p.z*norm+d*d*wave;
   vec3 n=vec3(baseNormal.x,baseNormal.yz/profile);
   n.xz=vec2(n.x+slope*n.z,n.z-slope*n.x)*norm;
   if(aux.x==0.||aux.x==7.){
    if(aux.x==0.){
     p.z*=1.+.105*breath*(1.-smoothstep(.01,.073,abs(position.x-.162)));
     float lip=smoothstep(.36,.5,p.x);
     p.y-=gulp*lip*.012;p.x+=gulp*lip*.014;
    }else p.y+=(.0028*breath-.012*gulp)*(1.-aux.y);
   }else if(aux.x==4.){
    // Sculling: the leading edge catches water first, the thin trailing
    // membrane folds back later. The inside blade flares to steer.
    float side=sign(position.z),span=aux.y;
    float hinge=clockT*3.62+phase*.41+3.1*morphSeed+aux.z*.76-span*(.78+.58*span);
    float brake=side*bend;
    float stroke=sin(hinge),catchWater=cos(hinge);
    float fan=span*(.039+.033*catchWater)*(.99+.39*brake);
    p.z+=side*fan;
    p.y+=span*(.043*stroke+.013*span*brake+.011*catchWater*(aux.z-.5));
    p.x+=fan*(.44+.18*stroke)+.015*span*span*brake;
    n.x+=side*fan*2.7*n.z;
   }else if(aux.x==1.){
    // The lobes splay on the power stroke, then trail from base to tip.
    float tip=aux.y*aux.y,r=2.*aux.z-1.;
    float flex=phi-aux.y*(.53+.57*r*r);
    float recoil=sin(flex)-sin(phi);
    p.z+=tip*(.061*recoil+.011*r*cos(flex)+.021*bend);
    p.y*=1.+tip*(.066*cos(flex)-.034*abs(bend));
    n.x+=n.z*tip*.27*recoil;
   }else if(aux.x==2.||aux.x==3.){
    float flutter=sin(phase*.68+6.*p.x-.81*aux.z);
    p.z+=aux.z*aux.z*(.022*flutter+.019*bend);
    if(p.y>.34)p.z+=(p.y-.34)*.62*sin(clockT*2.7+7.*p.x);
   }else if(aux.x==5.)p.z+=.018*aux.y*aux.y*sin(phase-.89*aux.y);
   N=normalize(normalMatrix*n);
   S=(modelMatrix*vec4(p,1.)).xyz;
   #ifdef DIVE
   S*=127.;
   #endif
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`
const fragment=`
 varying vec3 A,P,N,S;
 uniform float clockT, morphSeed, fog, h, daylight, youth, marking, breath;
 uniform vec3 youngTint;
 uniform vec4 look;
 uniform float patina;
 uniform vec2 gaze;
 uniform int kind;
 #ifdef DIVE
 ${cornea}
 #endif
 #ifdef FRY
 ${fryFragment}
 #endif
 float stripe(float x,float a,float w){return 1.-smoothstep(w-.005,w+.005,abs(x-a));}
 float mark(float v,float edge){return smoothstep(edge-.006,edge+.006,v);}
 float disk(vec2 p,float rad){return 1.-smoothstep(rad-.003,rad+.003,length(p));}
 vec3 jet=vec3(.035,.048,.088),milk=vec3(1.,.99,.92),sun=vec3(1.,.82,.046);
 void main(){
   int k=kind; float x=P.x,y=P.y/h,u=A.y,v=A.z; int part=int(A.x+.5);
   vec3 n=normalize(N);if(n.z<0.)n=-n;
   vec3 col=milk;float alpha=1.; bool body=part==0;
   float trait=marking-.5;
   float pigmentLoad=look.y;
   // Keep the white lateral bands, false eyes, and contrasting fin edges.
   // Stripe width and scale spacing can vary independently of stripe shape.
   float pixel=fwidth(P.x)+fwidth(P.y);
   // Filter fin rays by their projected spacing, including edge-on turns.
   // Evaluate derivatives before diverging into the body and fin branches.
   bool fan=part==1||part==4||part==5;
   float tip=fan?u:v;
   float ribPhase=(fan?v:u)*(part==1?63.:fan?42.:118.)+tip*2.7;
   float ribBlur=smoothstep(1.28,3.36,fwidth(ribPhase));
   float rim=smoothstep(.935,.995,v);
   if(k==0){
    col=mix(vec3(.94,.977,.947),vec3(.99,.71,.13),smoothstep(.64,1.29,y)*.53);
    float ax=x-y*(.036+.033*trait)-.028*y*y;
    float z=min(min(abs(ax-.275)-.031,abs(ax-.095)-.052),min(abs(ax+.108)-.063,abs(x+.274)-.018))-.009*trait-.035*pigmentLoad;
    col=mix(col,vec3(.40,.176,.066),1.-smoothstep(.001,.010,z));
    col=mix(col,vec3(1.,.61,.073),1.-smoothstep(-.013,.0002,z));
    if(part==1)col=mix(vec3(.998,.89,.43),milk,u*.9);
    if(part==2||part==3)col=mix(col,sun,.37);
    vec2 dotpos=P.xy-vec2(-.143+.018*trait,.196);col=mix(col,milk,disk(dotpos,.052+.009*trait));col=mix(col,jet,disk(dotpos,.042+.009*trait));
   }else if(k==1){
    col=mix(vec3(.086,.20,.89),vec3(.01,.74,1.),clamp(.25-.46*y,0.,1.));
    float line=.27+(.39+.08*trait)*cos(5.*(x-.07-.024*trait));
    float b=mark(y,line-.75+1.47*x-.23*pigmentLoad)*(1.-mark(y,line+.22+.115*pigmentLoad))*(1.-mark(x,.28));
    b=max(b,(1.-mark(x,.01))*(1.-mark(y,.29+2.6*x))*mark(y,-.15+1.1*x));
    float oval=length((P.xy-vec2(.055+.027*trait,.046))*vec2(4.92,15.88+1.38*trait));
    col=mix(col,vec3(.029,.034,.125),b*(1.-(1.-mark(oval,.84-.26*pigmentLoad))*mark(x,-.12)));
    if(part==1||x<-.28)col=mix(sun,jet,smoothstep(.28,.42,abs(v-.5))*float(part==1));
    if(part==2||part==3)col=mix(vec3(.025,.047,.153),vec3(.043,.48,1.),rim);
   }else if(k==2){
    col=mix(vec3(1.,.285,.031),vec3(1.,.69,.067),clamp(-y*.41+.28,0.,1.));
    float ax=x+(.052+.028*trait)*y*y;
    float d=min(abs(ax-.211)-.043,min(abs(x+.045+.019*trait+(.038+.025*trait)*cos(y*3.22))-.05,abs(x+.261)-.025));
    d+=.005*youth-.009*trait-.035*pigmentLoad;
    col=mix(col,jet,1.-smoothstep(.004,.017,d));
    col=mix(col,milk,1.-smoothstep(-.007,.004,d));
    if(part==1||part==2||part==3||part==4||part==5){
     float z=part==1||part==4?u:v;
     col=mix(vec3(1.,.394,.027),jet,smoothstep(.65,.78,z));
     col=mix(col,milk,smoothstep(.925,1.,z));
    }
   }else if(k==3){
    float ax=x+(.033+.036*trait)*y-.06*y*y;
    col=mix(milk,vec3(1.,.775,.045),mark(-ax,.018));
    col=mix(col,jet,max(stripe(ax,.161,.108-.011*trait+.046*pigmentLoad),stripe(x-.029*y,-.204,.066+.014*trait+.037*pigmentLoad)));
    if(y>1.03)col=mix(col,milk,smoothstep(1.03,1.27,y));
    if(part==1)col=mix(jet,milk,smoothstep(.855,.99,u));
    float snout=mark(x,.341-.026*y)*(1.-mark(y,.086-1.89*(x-.346)));
    col=mix(col,mix(vec3(1.,.62,.025),jet,mark(x,.444-.036*y)),snout);
    if(part==5)col=jet;
   }else if(k==4){
    col=mix(vec3(1.,.64,.012),vec3(1.,.96,.08),smoothstep(-.98,.75,y));
    col=mix(col,vec3(1.,.983,.75),(.39+.18*trait)*stripe(y+.107*trait*x,-.056,.04+.042*pigmentLoad));
    col=mix(col,milk,disk(vec2(P.x+.207,P.y*4.),.033+.019*pigmentLoad));
    if(part==1)col=sun;
   }else if(k==5){
    col=mix(vec3(1.,.23,.27),vec3(1.,.674,.06),morphSeed);
    col=mix(col,vec3(1.,.835,.45),(1.-smoothstep(-1.1,.1,y))*.63);
    col=mix(col,vec3(.94,.19,.58),stripe(y,.24+(x-.29)*(2.59+.68*trait),.079+.021*trait+.081*pigmentLoad)*mark(x,.09));
    if(part==1||part==2)col=mix(vec3(1.,.185,.32),sun,morphSeed*.74);
   }else if(k==6){
    col=mix(vec3(.41,.81,1.),vec3(.025,.82,.66),.5+.45*y);
    col=mix(col,vec3(.77,1.,.78),.45*morphSeed+.24*cos((5.+3.7*pigmentLoad)*y+.78*trait));
    if(part>0)col=mix(col,vec3(.32,.63,.83),.32);
   }else{
    col=mix(vec3(.905,1.,.985),vec3(.13,.525,.85),smoothstep(-.88,.83,y));
    col=mix(col,vec3(1.,.818,.17),mark(y,.39+.094*trait-.84*x-.26*pigmentLoad));
    if(part==1)col=vec3(1.,.864,.315);
   }
   if(youth>.001&&part<6){
    float pigment=max(col.r,max(col.g,col.b))-min(col.r,min(col.g,col.b));
    vec3 tint=((k==1||k==7)&&col.r>.9)?sun:youngTint;
    col=mix(col,tint,youth*pigment*.61);
    col=mix(col,vec3(.819,.941,1.),youth*(body?.068:.15));
   }
   if(part<6){
    // Warm or cool the chromatic areas without dyeing milk-white stripes
    // or the eye masks. Blue fish shift from turquoise to deep periwinkle.
    float vivid=max(col.r,max(col.g,col.b))-min(col.r,min(col.g,col.b));
    vec3 warm=vec3(.10,-.37,-.085),cool=vec3(-.055,.21,.315);
    if(k==1||k==6||k==7){
     if(col.b>col.r){
      warm=vec3(.59,-.24,.084);cool=vec3(-.12,.47,-.095);
     }
    }else if(k==4)cool=vec3(-.23,.08,.27);
    col+=vivid*(max(0.,look.x)*warm+max(0.,-look.x)*cool);
    if(look.w>.5){
     // Mother-of-pearl is strongest near the shoulder and turns rose at
     // glancing angles. Centre and edges still retain species markings.
     float nacre=clamp(.39+(.34*n.y-.28*n.x)+.26*abs(y),0.,1.);
     vec3 opal=mix(vec3(.45,.96,.99),vec3(1.,.70,.91),nacre);
     float dark=smoothstep(.19,.58,max(col.r,max(col.g,col.b)));
     col=mix(col,opal,.74*dark*(body?.98:.81));
     col+=dark*vec3(.145,.109,.065)*(1.-smoothstep(.08,.58,abs(y-.19+.43*x)));
    }
   }
   if(body){
    // The broad sheen follows the curved flank and rolls past the
    // lateral line as the fish banks through the overhead light.
    float flash=1.-smoothstep(.035,.62,abs(n.x+.19-.52*x-.12*y));
    flash*=1.-smoothstep(.09,.72,abs(n.y-.23));
    vec3 pearl=mix(vec3(.22,.67,.96),vec3(.93,1.,.74),smoothstep(-.08,.64,n.y));
    col+=pearl*flash*(k==6?.16:.078);
    float detail=1.-smoothstep(.009,.023,pixel);
    if(x>.12&&x<.31){
     #ifndef DIVE
     float cheek=x-.218+.009*breath+.066*cos(y*2.76);
     float band=.006+.31*pixel;
     float edge=(1.-smoothstep(.27,.72,abs(y)))*(.007/band);
     col*=1.-.30*edge*(1.-smoothstep(0.,band,abs(cheek)));
     col+=vec3(.16,.181,.184)*edge*(1.-smoothstep(0.,band,abs(cheek+.012)));
     #endif
    }
    if(detail>.0){
     // Overlapping rows follow the lateral line. Shade their recessed
     // lips and roll the fine reflection across the exposed arcs.
     vec2 scales=vec2((x+.019*y*y)*27.,(P.y+.30*x*x)*(k<5?37.:43.))*(1.+.44*pigmentLoad);
     scales.x+=mod(floor(scales.y),2.)*.5;
     vec2 tile=fract(scales)-.5;
     float arc=tile.x-.91*tile.y*tile.y;
     float shadow=1.-smoothstep(.035,.16,abs(arc+.31));
     float sheen=1.-smoothstep(.02,.15,abs(arc+.153+.088*n.x));
     float strength=detail*(1.-.48*youth)*(1.-smoothstep(.04,.234,x))*(1.-smoothstep(.65,1.02,abs(y)));
     strength*=1.-smoothstep(.28,.5,abs(tile.y));
     col+=strength*(sheen*(.10+.23*flash)*pearl-.122*shadow*col);
    }
   }
   if(part>=1&&part<=5){
    float t=tip;
    if(part==4&&k!=2)col=mix(col,k==1?sun:vec3(.985,.801,.353),.4);
    float rib=.3125;
    if(ribBlur<1.){
     float ray=.5+.5*cos(ribPhase);
     rib=mix(ray*ray*ray,.3125,ribBlur);
    }
    float lip=smoothstep(.84,1.,t);
    col=col*(.864+.254*rib)+.04*t+lip*vec3(.073,.135,.134);
    if(part==4)alpha=.46+.34*rib+.14*(1.-t);
    else alpha=clamp((k>=5?.52:.69)+.23*rib+.19*(1.-t)-.12*lip,.25,1.);
    if(k==2&&part!=4)alpha=max(alpha,.86);
    if(k==3&&part==2)alpha=.97;
    alpha*=1.-youth*(.15+.31*smoothstep(.04,.91,t))*(1.-.39*rib);
    col+=vec3(.066,.114,.135)*lip*(1.-abs(n.z));
    col+=look.w*lip*vec3(.26,.19,.07);
    n=normalize(vec3(.04,.15*sign(y),.96)+n*.29);
   }
   float light=.70+.37*max(0.,dot(n,normalize(vec3(-.32,.78,.55))))+.083*clamp(y,-1.,1.);
   vec3 c=col*light;
   c=mix(c,c*vec3(.58,.91,1.)+vec3(.026,.095,.137),.32*(1.-smoothstep(-.98,-.17,y)));
   if(body){
    c+=vec3(.26,.33,.4)*pow(max(0.,dot(n,normalize(vec3(-.21,.63,.85)))),28.);
    c+=vec3(.077,.16,.21)*pow(1.-abs(n.z),2.);
   }
   float d=sin(.042*S.x+.053*S.y+clockT*1.48)+sin(.08*S.x-.025*S.y-clockT*.85)+.56*sin(.017*S.x+.094*S.y-clockT*1.37);
   c+=vec3(1.,1.,.81)*(.025+.16*pow(1.-min(1.,abs(d*.8)),5.))*smoothstep(-.46,.96,y);
   if(part==6){
    vec2 eye=A.yz;
    vec2 pupil=eye-gaze;
    float r=length(eye),p=length(pupil);
    vec3 iris=mix(vec3(.989,.602,.19),vec3(.805,.92,.717),.44+.31*sin(morphSeed*9.+trait));
    c=mix(vec3(.009,.019,.042),iris,smoothstep(.485,.58,p-.038*youth));
    c=mix(c,jet,smoothstep(.75,.932,r));
    c+=vec3(.12,.24,.31)*smoothstep(.01,.54,v)*(1.-smoothstep(.63,.96,r));
    c+=vec3(.99)*(1.-smoothstep(.096,.216,length(eye-vec2(.246,.28)-.26*gaze)));
    c+=vec3(.43,.59,.69)*(1.-smoothstep(.025,.10,length(eye+vec2(.241,.187))));
    c+=vec3(.103,.184,.211)*smoothstep(.84,.998,dot(n,vec3(-.247,.382,.89)));
   }
    #ifdef DIVE
    if(part==6)c=wetIris(A.yz,gaze,.542+.06*youth,mix(vec3(1.,.624,.174),vec3(.84,.946,.801),.41+.29*sin(morphSeed*9.+trait)),n,marking);
    else if(part==7){
     vec3 lip=.55*c+vec3(.15,.094,.102);
     float edge=smoothstep(.06,.52,abs(v-.51));
     c=mix(jet,lip,edge);
     c+=vec3(.44,.356,.257)*.68*silkLine(v-.19,.02,.13);
     c*=.8+.2*cos(u*33.);
    }else if(part<6){
     float grain=microGrain(floor(P*641.));
     float mist=pow(abs(cos(813.*P.x+4.7*sin(31.*P.y))*sin(523.*P.y+2.3*sin(P.x*71.))),6.);
     if(part==0){
      // Fine cheek platelets avoid replacing the large colour boundaries.
      float cheek=smoothstep(.164,.24,x)*(1.-smoothstep(.41,.483,x));
      float gloss=pow(max(0.,dot(n,normalize(vec3(.33,.25,.912)))),13.);
      float cell=sin(593.*P.y+21.*x*x+cos(97.*x))*.57+.43*cos(397.*x+3.2*sin(133.*P.y));
      c*=.976+.051*grain+cheek*(.029*cell+.07*mist);
      c+=vec3(.74,.856,.92)*(.092*gloss+.023*grain+.079*mist*cheek);
      float cut=x-.223-.007*breath+.052*cos(y*2.76);
      c*=1.-.29*silkLine(cut,.001,.0031)*(1.-smoothstep(.43,.78,abs(y)));
      c+=vec3(.177,.174,.185)*silkLine(cut-.004,.0004,.003)*(1.-smoothstep(.35,.68,abs(y)));
     }else{
      float fanRay=cos(ribPhase*2.+.27*sin(13.*tip));
      c*=.93+.061*fanRay+.082*grain+.05*cos(ribPhase);
      c+=.146*silkLine(fanRay-.87,.048,.152)*smoothstep(.1,.52,tip);
      alpha*=.97+.03*fanRay;
     }
    }
    #else
    if(part==7)c=jet;
    #endif
   if(part<6)c=mix(c,vec3(dot(c,vec3(.27,.57,.16))),.21*patina)*(1.-.069*patina);
   #ifdef FRY
   ${fryColour}
   #endif
   c=mix(c,vec3(.029,.50,.695)+vec3(0.,.09,0.)*(S.y/900.),fog);
   gl_FragColor=vec4(c*vec3(daylight,daylight*.8+.2,daylight*.44+.56),alpha);
 }`
// Camera pixels per world unit. The previous frame is accurate to within a
// single zoom step; hysteresis keeps depth oscillation from swapping meshes.
let pixelScale=1
export function fishPixelScale(px:number){if(Number.isFinite(px)&&px>0)pixelScale=px}
const models:T.BufferGeometry[]=[],distant:T.BufferGeometry[]=[],fries:T.BufferGeometry[]=[]
type Appearance={marking?:number,genes?:Genes,elder?:number,end?:number}
// Lifecycle snapshots arrive at most once per update. Only uniforms change
// on succession, not the material, shader program or either shared mesh.
export function applyGenes(actor,profile?:Appearance,now?:number){
 const u=actor?.obj?.material?.uniforms
 if(!u?.look||!profile)return
 const g=profile.genes
 if(g)u.look.value.set(g.hue-.5,g.density-.5,g.build-.5,Number(g.rare))
 else u.look.value.set(0,0,0,0)
 if(profile.marking!=null){
  u.marking.value=profile.marking
  // Pattern, iris and fin phases now follow the individual, not the slot.
  u.morphSeed.value=profile.marking
 }
 const {elder,end}=profile
 u.patina.value=now!=null&&elder!=null&&end!=null&&end>elder?max(0,min(1,(now-elder)/(end-elder))):0
}
export function makeFish(f,clock,light){
 const fine=f.lens?model(f.k,false,!!f.growing,true):f.growing?(fries[f.k]??=model(f.k,false,true)):(models[f.k]??=model(f.k))
 const compact=f.L>1&&!f.growing?(distant[f.k]??=model(f.k,true)):fine
 const u={gaze:{value:new T.Vector2()},gulp:{value:0},phase:{value:0},power:{value:.18},bend:{value:0},clockT:clock,daylight:light,kind:{value:f.k},morphSeed:{value:f.seed},fog:{value:0},h:{value:height[f.k]},
   look:{value:new T.Vector4(0,0,0,0)},patina:{value:0},breath:{value:0},youth:{value:0},marking:{value:f.seed},youngTint:{value:juvenile[f.k]}}
 if(f.growing)Object.assign(u,{fingerling:{value:0},hatch:{value:1}})
 const mat=new T.ShaderMaterial({defines:{...(f.growing?{FRY:1}:{}),...(f.lens?{DIVE:1}:{})},vertexShader:vertex,fragmentShader:fragment,uniforms:u,side:T.DoubleSide,transparent:true,depthWrite:true})
 mat.forceSinglePass=true
 const obj=new T.Mesh(fine,mat)
 applyGenes({obj},f)
 let previous=-1
 return {obj,pose(x,y,z,a,pitch,phase,bend,vel){
  // Let the fins and roll settle after a turn, independent of refresh rate.
  // Position, heading and pitch stay on the server's feeding trajectory.
  const elapsed=clock.value-previous
  const blend=f.growing||previous<0||elapsed<0||elapsed>.5?1:1-Math.exp(-elapsed*13.5)
  const bank=Math.tanh(bend*.58)
  const effort=.095+Math.min(.17,vel/f.L*.22)
  if(blend===1){
   u.bend.value=bank;u.power.value=effort
  }else{
   u.bend.value+=blend*(bank-u.bend.value)
   u.power.value+=blend*(effort-u.power.value)
  }
  previous=clock.value
  obj.position.set(x,900-y,z)
  obj.rotation.set(-.217*u.bend.value,-a,-pitch,'YZX')
  obj.scale.setScalar(f.L*(1+z*.00085))
  const extent=obj.scale.x*pixelScale
  if(extent<102)obj.geometry=compact
  else if(extent>126)obj.geometry=fine
  // Slow scanning and a small saccade, paired between the left and right eyes.
  const at=clock.value+u.morphSeed.value*47
  u.gaze.value.set(.057+.095*Math.tanh(3*sin(at*.96)+sin(at*2.41))+.039*bank,.084*sin(at*1.52)-.072*pitch-.036*u.gulp.value)
  u.phase.value=phase
  // One shared pulse for lip movement, operculum volume and gill highlights.
  u.breath.value=sin(clock.value*3.34+phase*.34+u.morphSeed.value*5.)
  u.fog.value=Math.min(.81,Math.max(.015,(118-z)*.00194))
  obj.renderOrder=600+Math.round(z)
 }}
}
