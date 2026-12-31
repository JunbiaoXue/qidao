import * as T from 'three'
import {Surface} from './fish.ts'
import {deepTools,deepColour} from './reef-close.ts'
const {sin,cos,abs,sqrt,pow,PI}=Math,tau=PI*2
export const reefGuide=[
 ['绿海龟','Chelonia mydas','前肢划过一道弧线，接着滑翔一段。等一等，能看见它向水面换气。'],
 ['蓝点鳐','Taeniura lymma','看胸鳍边缘起伏的波纹，一路传到身后细长的尾巴。'],
 ['海马','Hippocampus sp.','喜欢待在右侧礁丛。小小的背鳍快速扇动，卷尾轻轻绕住枝梢。'],
 ['礁章鱼','Octopus sp.','从右侧礁洞里探出腕足，游到亮处时，皮肤逐渐转成珊瑚红。'],
 ['清洁虾','Lysmata amboinensis','白色触须在水流中摆动，偶尔跃出左边的珊瑚丛。'],
 ['寄居蟹','Paguroidea','在沙地上来回走动，到两端时会停下脚步换一只壳。'],
 ['海星','Asteroidea','沿沙底缓慢移动，五条腕上布满细小的浅色颗粒。'],
 ['奶嘴海葵','Entacmaea quadricolor','触手末端像一颗颗小水珠。小丑鱼会钻进触手之间，又很快游出去。'],
 ['夜光虫','Noctiluca scintillans','白天只有点点微光。夜里轻敲水面，附近会泛起蓝色荧光。']
]
const cache=new Map()
function sculpture(k:number,detail=1){
 const g=new Surface(),colors:number[]=[],V=T.Vector3
 const ivory=0xffebbb,gold=0xffb347,ink=0x071329,red=0xe63726,white=0xf9ffff,skin=0x899951
 function grid(part,c,u,v,fn){
  u*=detail;v*=detail
  g.grid(u,v,part,fn)
  for(let i=0;i<(u+1)*(v+1);i++)colors.push((c>>16)/255,((c>>8)&255)/255,(c&255)/255)
 }
 function ball(id,c,x,y,z,a,b=a,d=a,m=10,n=7){
  grid(id,c,n,m,(u,v)=>[x+a*sin(PI*u)*cos(tau*v),y+b*cos(PI*u),z+d*sin(PI*u)*sin(tau*v)])
 }
 // Parallel transport along the centre line keeps the small tapered limbs smooth through tight turns.
 function pipe(id,c,points,r0,r1,steps=10,sides=6,flat=1){
  const curve=new T.CatmullRomCurve3(points.map(p=>new V(...p)))
  const frames=[]
  const rings=steps*detail
  let A=new V(0,0,1)
  for(let i=0;i<=rings;i++){
   const u=i/rings,t=curve.getTangent(u)
   if(abs(t.dot(A))>.995)A=new V(0,1,0)
   const B=new V().crossVectors(t,A).normalize()
   A=new V().crossVectors(B,t).normalize()
   frames.push([curve.getPoint(u),A,B])
  }
  if(detail>1&&id===8){
   // Carry pairs of cupped discs along the undersides of the actual arms.
   // The centreline parameter goes into the same travelling deformation.
   for(let j=4;j<rings-2;j+=3){
    const u=j/rings
    const p=frames[j][0],dir=curve.getTangent(u)
    const down=new V(0,-1,0).addScaledVector(dir,dir.y).normalize()
    const side=new V().crossVectors(down,dir).normalize()
    const reach=r0(u)
    for(const s of [-1,1]){
     const axis=down.clone().addScaledVector(side,.444*s).normalize()
     const base=p.clone().addScaledVector(axis,.761*reach)
     const cross=new V().crossVectors(axis,dir)
     grid(22,0xffd596,5,3,(a,b)=>{
      const r=b*.431*reach
      const lift=reach*(.228+.283*sin(2.163*b**2.18))
      const pt=base.clone().addScaledVector(axis,lift)
       .addScaledVector(dir,r*cos(tau*a)).addScaledVector(cross,r*sin(tau*a))
      return [...pt.toArray(),u,b]
     })
    }
   }
  }
  grid(id,c,steps,sides,(u,v)=>{
   const [p,a,b]=frames[Math.round(u*rings)],r=typeof r0==='function'?r0(u):r0*(1-u)+r1*u
   return p.clone().addScaledVector(a,cos(tau*v)*r).addScaledVector(b,sin(tau*v)*r*flat).toArray()
  })
 }
 function eye(x,y,z,r,s){
  if(detail>1){
   grid(19,gold,14,24,(u,v)=>{
    const t=PI*u,h=sin(t),a=h*cos(tau*v),b=h*sin(tau*v)
    return [x+a*r,y+b*r,z+s*r*(.096+.724*cos(t)),a,b]
   })
   return
  }
  ball(2,gold,x,y,z,r,r,r*.64)
  ball(2,ink,x+r*.06,y,z+s*.28*r,.83*r,.83*r,.59*r)
  ball(2,white,x+r*.26,y+r*.31,z+s*.82*r,.19*r,.19*r,.13*r,6,4)
 }
 if(k===9){
  // Flattened plastron, domed carapace, flexible neck and four articulated paddles.
  ball(3,ivory,-.059,-.046,0,.329,.090,.242,28,11)
  grid(1,0x936137,28,12,(u,v)=>{
   const r=sin(v*1.64)*(1+.018*cos(u*tau*13)*v**4)
   return [-.061+.356*r*cos(tau*u),-.032+.216*cos(v*1.64),.272*r*sin(tau*u)*(1+.16*cos(tau*u))]
  })
  pipe(3,skin,[[.19,0,0],[.296,.005,0],[.389,.041,0]],.086,.064,8,12)
  ball(3,0xadb461,.423,.055,0,.114,.091,.09,17,12)
  ball(0,ivory,.455,.018,0,.081,.043,.077,13,7)
  pipe(3,skin,[[-.32,-.051,0],[-.483,-.088,0]],.038,.003,4)
  for(const s of [-1,1]){
   eye(.461,.077,s*.078,.023,s)
   pipe(0,0x49301b,[[.538,.037,0],[.519,.031,s*.052],[.484,.025,s*.071],[.455,.035,s*.078]],.0036,.0012,8,4)
   if(detail===1)ball(0,ink,.523,.085,s*.029,.006)
   else ball(20,ink,.523,.082,s*.029,.0037,.0031,.0054)
   for(const fore of [true,false]){
    grid(fore?4:5,0xb5ad60,15,8,(u,v)=>{
     const r=(fore?.096:.079)*(.51+.66*sin(PI*u))*(1-.96*u**3)
     return [(fore?.202:-.247)-(fore?.238:.216)*u**1.75+r*cos(tau*v),-.042-.089*u+.028*sin(PI*u)+r*.32*sin(tau*v),s*((fore?.148:.123)+u*(fore?.372:.167))]
    })
   }
  }
 }else if(k===10){
  grid(1,0x396e8d,38,26,(u,v)=>{
   const d=2*u-1,b=abs(d),w=(1-b**1.34)
   return [-.076*b+.339*w*cos(v*tau),.009*b+(.009+.064*w*w)*sin(v*tau),d*.585]
  })
  pipe(6,0x377091,[[-.23,0,0],[-.46,.014,0],[-.769,-.047,-.06],[-.99,.02,.02]],.031,.003,23,8)
  for(const s of [-1,1]){
   ball(0,0x377091,.194,.066,.084*s,.053,.038,.045)
   eye(.209,.081,.108*s,.023,s)
  }
 }else if(k===11){
  const amber=0xf89a1e
  pipe(1,amber,[[.024,.328,0],[-.102,.273,0],[-.109,.163,0],[-.006,.014,0],[.017,-.144,0],[-.077,-.264,0],[-.215,-.365,0],[-.18,-.467,0],[-.084,-.455,0],[-.079,-.396,0],[-.127,-.391,0],[-.131,-.421,0]],u=>.062*(1-u)+.067*Math.exp(-((u-.33)**2)*64)+.009,0,60,10)
  ball(1,0xffb839,.027,.312,0,.123,.11,.093,16,10)
  pipe(1,gold,[[.082,.322,0],[.173,.274,0],[.278,.247,0]],u=>.069-.056*u+.028*u**7,0,12,9)
  for(let i=-2;i<=2;i++)pipe(0,gold,[[-.016,.38,0],[-.041+.039*i,.492-.022*abs(i),0]],.036,.005,4)
  for(let i=0;i<9;i++)pipe(0,ivory,[[-.124+.01*i,.24-.045*i,0],[-.201+.012*i,.272-.045*i,0]],.022,.003,4)
  grid(7,0xffce56,10,3,(u,v)=>[-.12-.113*v*sqrt(sin(PI*u)),.183-.195*u+.044*v,0])
  for(const s of [-1,1])eye(.073,.336,s*.076,.036,s)
  pipe(14,0x5ca274,[[-.116,-.73,.193],[-.12,-.56,.091],[-.128,-.425,.018],[-.21,-.287,-.06]],.033,.008,9,6)
  pipe(14,0x8dc064,[[-.135,-.43,.064],[-.056,-.351,.04],[-.02,-.336,.012]],.019,.002,7,6)
 }else if(k===12){
  const coral=0xe86846
  ball(1,coral,-.016,.138,-.018,.194,.239,.174,19,13)
  ball(1,coral,0,.017,0,.169,.128,.154,16,11)
  for(let j=0;j<8;j++){
   const a=tau*j/8+.29,c=cos(a),s=sin(a),len=.49+.075*cos(j*3)
   pipe(8,coral,[[.068*c,.012,.07*s],[.16*c,-.1,.135*s],[len*.59*c+.052*s,-.2,.268*s],[len*.86*c,-.18-.052*cos(3*j),.375*s],[len*c-.072*s,-.12-.116*sin(j),.43*s],[len*.89*c-.082*s,-.086-.116*sin(j),.469*s]],u=>.076*(1-u)**1.29+.003,0,23,8)
  }
  for(const s of [-1,1]){
   ball(1,coral,.118*s,.089,.118,.078,.094,.065)
   if(detail>1){
    grid(23,0xffbe56,17,24,(u,v)=>{
     const r=sin(PI*u),a=r*cos(tau*v),b=r*sin(tau*v)
     return [.131*s+.048*a,.093+.049*b,.164+.031*cos(PI*u),a,b]
    })
   }else{
    ball(2,0xffbe56,.132*s,.092,.168,.046,.049,.027)
    ball(2,ink,.132*s,.096,.188,.038,.014,.011)
    ball(2,white,.132*s-.015,.107,.196,.007)
   }
  }
 }else if(k===13||k===14){
  const shrimp=k===13
  if(shrimp){
   pipe(1,red,[[-.426,-.105,0],[-.295,.049,0],[-.107,.099,0],[.142,.061,0],[.338,.089,0]],u=>.01+.093*sin(PI*u)**.7,0,22,10)
   for(let i=-1;i<2;i++)ball(0,red,-.459,-.128,i*.065,.116,.031,.085)
  }else{
   ball(9,0xffbf7a,-.099,.063,0,.322,.301,.275,18,14)
   for(const s of [-1,1]){
    const a=Array.from({length:28},(_,i)=>{const r=.012+.0085*i;return [-.126+r*cos(i*.454),.099+r*sin(i*.454),s*(.276-.0033*i)]})
    pipe(9,0xffd391,a,.018,.064,38,7)
   }
   ball(0,0xeb512a,.142,-.069,0,.17,.113,.135)
  }
  for(const s of [-1,1]){
   const a=shrimp?.226:.215,y=shrimp?.123:.111
   pipe(0,red,[[.166,-.029,.069*s],[a,y,.092*s]],.027,.017,6)
   eye(a,y,.092*s,shrimp?.035:.044,s)
   for(let j=0;j<4;j++){
    const x=.153-j*.086
    pipe(10,shrimp?ivory:red,[[x,.034,.06*s],[x+.04,-.065,.14*s],[x+.086,-.026,.185*s],[x+.072-.04*j,-.243,.269*s]],shrimp?.016:.033,.006,9,5)
   }
   for(let j=0;j<2;j++)pipe(11,shrimp?white:gold,[[a,.052,.07*s],[a+.15,.174-j*.093,s*.12],[a+(shrimp?.63:.27),(.373-.36*j)*(shrimp?1:.5),s*.287],[a+(shrimp?.89:.314),.057-.2*j,.33*s]],shrimp?.009:.008,.002,13,4)
   if(!shrimp){
    pipe(10,red,[[.158,-.035,.085*s],[.24,-.164,.171*s],[.35,-.084,.198*s]],.04,.058)
    ball(0,0xf54521,.347,-.064,.198*s,.102,.076,.061)
    for(let d of [-1,1])pipe(0,0xff7440,[[.404,-.063+d*.032,.198*s],[.502,-.053+d*.036,.206*s]],.042,.003,5)
   }
  }
 }else if(k===15){
  for(let i=0;i<5;i++){
   const a=i*tau/5+.1
   grid(1,0xfc5628,12,9,(u,v)=>{
    const r=.049+.457*u,w=.119*(1-u**.67)+.011
    return [r*cos(a)+w*cos(tau*v)*sin(a),r*sin(a)-w*cos(tau*v)*cos(a),w*.86*sin(tau*v)+.038*sin(PI*u)]
   })
  }
  ball(1,0xff6728,0,0,0,.136,.136,.119)
 }else if(k===16){
  ball(0,0xd56c5b,0,-.106,0,.346,.129,.192,17,8)
  for(let i=0;i<42;i++){
   const a=i*2.399963,r=.419*sqrt(i/42),x=r*cos(a),z=r*sin(a)*.79
   const y=.155+.098*cos(i*31.1)-r*.154+.113*(z<0?1:0)
   pipe(12,0xff9383,[[x*.6,-.16,z*.49],[x*.79,-.058,z*.94],[x+.022*sin(i),y*.68,z],[x,y,z]],u=>{
    const bud=.030+.003*cos(i*12.1)
    if(u>.88)return .0005+bud*sqrt(Math.max(0,1-((u-.88)/.12)**2))
    const lift=T.MathUtils.smoothstep(u,.75,.88)
    return (.013+.008*sin(PI*u)+.001*cos(i*31.1))*(1-lift)+bud*lift
   },0,24,10)
  }
 }else{
  for(let j=0;j<42;j++){
   const r=.45*sqrt(j/42),a=j*2.4
   ball(13,0x61ffff,r*cos(a),r*.68*sin(a),.13*sin(13*a),.009+.008*(.5+.5*sin(j*18)),undefined,undefined,6,4)
  }
 }
 const geo=g.finish()
 geo.setAttribute('pigment',new T.Float32BufferAttribute(colors,3))
 return geo
}
const vs=`
attribute vec3 pigment,aux;uniform float shell;
uniform float beat,t,bank,buried;
uniform int kind;
varying vec3 C,P,N,A;
void main(){
 vec3 p=position;P=p;C=pigment;A=aux;vec3 normalLocal=normal;
 float u=aux.y;int m=int(aux.x+.5);
 if(kind==9&&p.x>.259&&m!=4&&m!=5){
  // Let the neck lead the stroke. The eyes and beak share one transform.
  float lift=smoothstep(.259,.33,p.x);
  p.y+=lift*.009*sin(t*1.26);
  p.z+=lift*.018*cos(t*.8);
 }
 if(m==4||m==5){
  float f=beat-1.1*u+(m==5?1.9:0.);
  float r=(m==4?.33:.105)*u;
  p.y+=r*sin(f)*.81;p.x+=r*.255*cos(f);p.z-=sign(p.z)*r*.29*sin(f)*sin(f);
 }else if(kind==10){
   float b=abs(p.z)*1.7;
  p.y+=b*b*(.225-.184*buried)*sin(beat-4.*b+3.7*p.x);
  if(m==6){p.z+=.095*u*u*cos(beat-4.*u);p.y+=.046*u*sin(t+7.*u);}
  if(m==1){
   // Give the membrane the same travelling undulation as its outline.
   float bproj=min(.995,b);
   float slope=(.225-.184*buried)*1.7*sign(position.z)*bproj*(2.*sin(beat-4.*bproj+3.7*p.x)-4.*bproj*cos(beat-4.*bproj+3.7*p.x));
   normalLocal.z-=normalLocal.y*slope;
  }
 }else if(m==7)p.z+=aux.z*.065*cos(beat);
 else if(m==8||m==22){
  p.y+=.062*u*sin(beat+position.x*13.+u*4.);
  p.x+=.052*u*cos(1.4*t+8.*p.z+u*5.);
  p.z+=.061*u*sin(beat+u*6.);
 }else if(m==9){
  p.x-=.34*abs(bank);p.y-=.067*abs(bank);p.y+=.049*shell*(p.y+.05);
 }else if(m==10){
  p.x+=.049*u*cos(beat+12.*p.x);
  p.y+=.043*u*max(0.,sin(beat+11.*p.x));
 }else if(m==11)p.y+=.081*u*u*sin(2.6*t+5.*p.z+4.*u);
 else if(m==12){float s=smoothstep(0.,.898,u);p.x+=s*(.062*sin(t*1.5+p.z*4.+u*1.8)+.014*cos(beat+12.*p.x+3.*u));p.y+=.026*s*sin(beat+p.x*5.);}
 else if(m==13){p.y+=.078*sin(beat+17.*p.z);p.x+=.052*cos(beat+8.*p.y);}
 else if(kind==12)p.y*=1.+.043*cos(beat);
 N=normalMatrix*normalLocal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`
const fs=`
varying vec3 C,P,N,A;
uniform float beat,t,bank,daylight,seed,glow,shell,buried,ink;
uniform int kind;
float dots(vec2 a,float r){
 a.x+=.5*mod(floor(a.y),2.);
 float d=length(fract(a)-.5);
 return 1.-smoothstep(r-.06,r+.06,d);
}
float scute(vec2 p){
 vec2 s=vec2(1.,1.732);
 vec2 a=mod(p,s)-.5*s,b=mod(p-.5*s,s)-.5*s;
 vec2 d=abs(dot(a,a)<dot(b,b)?a:b);
 return max(dot(d,vec2(.5,.866)),d.x)*2.;
}
#ifdef DIVE
${deepTools}
#endif
void main(){
 int m=int(A.x+.5);
 vec3 n=normalize(N);if(n.z<0.)n=-n;
 vec3 c=C;
 float u=A.y,v=A.z;
 vec2 q=vec2(P.x+.41*P.z,P.y+.28*P.z);
 float w=sin(q.x*49.+cos(q.y*38.))*sin(q.y*51.+3.*q.x);
 if(kind==9&&m!=2){
  if(m==1){
   float r=scute(P.xz*vec2(7.5,8.5)+vec2(.08,.867)+.09*sin(24.*P.zx));
   c=mix(vec3(.128,.241,.147),vec3(.786,.533,.216),r*.77+.085*w+.13*cos(27.*r));
   c=mix(c,vec3(.09,.145,.09),smoothstep(.862,.937,r));
   c+=vec3(.36,.297,.15)*smoothstep(.956,.994,r);
   c=mix(c,vec3(.95,.80,.49),smoothstep(.855,.994,v)*(.74+.23*cos(u*144.)));
  }else if(m==3||m==4||m==5){
   float r=scute((m==3?q:P.xz)*28.+.13*sin(94.*q));
   c=mix(vec3(.26,.33,.155),vec3(.94,.84,.526),.12+.74*smoothstep(.66,.99,r)+.08*w);
   if(m==3)c=mix(c,vec3(.96,.861,.595),1.-smoothstep(-.009,.021,P.y));
  }
 }else if(kind==10&&m==1){
  float b=abs(P.z)*1.7;
  c=mix(vec3(.12,.24,.39),vec3(.409,.656,.705),b+.125*w);
  float a=dots(P.xz*10.+.12*sin(P.zx*38.),.164);
  c=mix(c,vec3(.136,.39,.501),dots(P.xz*10.+.12*sin(P.zx*38.),.208));
  c=mix(c,vec3(.26,.946,1.),a);
  c=mix(c,vec3(.83,.945,.981),1.-smoothstep(-.021,.008,P.y));
 }else if(kind==11&&m==1){
  c*=.9+.1*cos((P.y+.022*sin(P.x*33.))*118.);
  c+=vec3(.25,.28,.255)*dots(q*26.,.17);
 }else if(kind==12&&m!=2){
  float emergence=smoothstep(.04,.91,bank);
  c=mix(vec3(.29,.227,.307),vec3(.973,.393,.191),.08+.86*emergence+.093*w);
  c+=vec3(.263,.207,.154)*dots(22.*q+.139*sin(q.yx*44.),.18);
  if(m==8)c=mix(c,vec3(.997,.761,.584),dots(vec2(u*11.,v*6.),.37)*smoothstep(.32,.93,v));
 }else if(kind==13&&m==1){
  if(P.y>.06&&abs(P.z)<.038)c=vec3(1.);
  else c*=.84+.16*cos(P.x*81.);
 }else if(kind==14&&m==9){
  c=mix(c,vec3(.87,.41,.19),.39+.34*cos(55.*P.x+6.*sin(P.y*16.)));
  c=mix(c,vec3(.697,.572,.93),(.63+.19*w)*shell);
 }else if(kind==15){
  c+=vec3(.21,.41,.267)*dots(q*27.,.24);
  c+=vec3(.2,.15,.1)*smoothstep(.01,.11,P.z);
 }else if(kind==16&&m==12){
  c=mix(vec3(.52,.127,.208),C,u);
  if(seed>.45)c=mix(vec3(.05,.312,.318),vec3(.35,.92,.71),u);
  float rib=.036*cos(12.*v*6.283+sin(7.*u))+.034*w;
  c+=rib*sin(u*3.142);
  c=mix(c,vec3(1.,.886,.628),smoothstep(.737,.964,u)*.85);
  c+=vec3(.22,.219,.184)*smoothstep(.89,.98,u);
 }else if(kind==17){
  gl_FragColor=vec4(mix(vec3(.439,.787,.826),C,glow),.36+.56*glow);return;
 }
 if(kind==10&&m!=2&&buried>.001){
  // Sand catches progressively on the leading edge, then dulls the back.
  float sediment=sin(q.x*197.+q.y*257.)*sin(q.y*307.-q.x*241.);
  vec3 sand=mix(vec3(.621,.594,.462),vec3(.921,.84,.661),.5+.5*sediment);
  float coating=buried*(.46+.24*smoothstep(.09,.53,abs(P.z))+.092*w);
  c=mix(c,sand,coating);
 }
 if(kind==12&&m!=2){
  float veil=smoothstep(.025,.99,ink);
  c=mix(c,vec3(.16,.113,.192)+vec3(.056,.032,.041)*w,veil*.82);
 }
 if(kind==16&&m==12){
  float biolume=smoothstep(.55,.95,u)*glow;
  c+=mix(vec3(.21,.098,.31),vec3(.115,.346,.25),smoothstep(.35,.55,seed))*biolume;
 }
 #ifdef DIVE
 ${deepColour}
 #endif
 float diffuse=max(0.,dot(n,normalize(vec3(-.4,.81,.62))));
 float spec=pow(max(0.,dot(n,normalize(vec3(-.23,.55,.87)))),19.);
 float rim=pow(1.-min(1.,n.z),3.);
 if(m!=2)c=c*(.673+.42*diffuse)+.222*spec+rim*vec3(.067,.14,.153);
 c+=max(0.,n.y)*.088*pow(1.-min(1.,abs(sin(21.*q.x+t)+sin(29.*q.y-.7*t))),4.);
 c*=vec3(daylight,daylight*.8+.2,daylight*.48+.52);
 gl_FragColor=vec4(c,1.);
}`
export function fauna(f,clock,light,glow){
 const k=f.k
 if(!f.lens&&!cache.has(k))cache.set(k,sculpture(k))
 const u={buried:{value:0},ink:{value:0},shell:{value:0},beat:{value:0},t:clock,kind:{value:k},bank:{value:0},daylight:light,seed:{value:f.seed},glow}
 const m=new T.ShaderMaterial({defines:f.lens?{DIVE:1}:{},vertexShader:vs,fragmentShader:fs,uniforms:u,side:T.DoubleSide,transparent:k===17,depthWrite:k!==17})
 m.forceSinglePass=true
 const obj=new T.Mesh(f.lens?sculpture(k,2):cache.get(k),m)
 return {obj,pose(x,y,z,a,p,b,turn,v){
  obj.position.set(x,900-y,z)
  obj.rotation.set(k<11?turn*cos(a):k===15?-1.06:k===16?.24:0,-a,-p,'YZX')
  obj.scale.setScalar(f.L*(1+z*.00055))
  u.beat.value=b;u.bank.value=turn;if(k===14)u.shell.value=T.MathUtils.smoothstep(-cos(a),-.43,.43);obj.renderOrder=600+Math.round(z)
 }}
}
