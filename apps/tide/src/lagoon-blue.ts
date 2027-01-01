import * as T from 'three'
import {sunlight} from './lagoon-skin.ts'

const vertex=`
varying vec2 st;
varying vec3 dir;
uniform mat4 sky;
void main(){
 st=uv;gl_Position=vec4(position.xy,0.,1.);
 vec4 a=sky*vec4(position.xy,1.,1.);
 dir=a.xyz;
}
`
const fragment=`
varying vec2 st;
varying vec3 dir;
uniform sampler2D frame,dist,ripple,shade,castShadow;
uniform mat4 course;
uniform vec3 sun,eye;
uniform vec2 unit,clip;
uniform mat4 atlas;
uniform float time,shadowPx,dusk,exposure;

float depth(vec2 c){
 float d=texture2D(dist,c).r;
 return clip.x/(1.-d*clip.y);
}
float cloud(vec2 uv){
 return fract(52.9823*fract(dot(uv,vec2(.06711056,.00583715))))-.5;
}

// Static orthographic chart in the direction of the sun. A receiver close
// to the caster gets a small bias, distant objects a wider transition.
float penumbra(vec3 v,vec2 offset){
 float d=texture2D(shade,v.xy+offset*shadowPx).r;
 return smoothstep(-.00036,.00069,d-v.z+.000541);
}
float shadow(vec3 v,float h){
 if(any(greaterThan(abs(v.xy-.5),vec2(.49))))return 1.;
 vec2 a=vec2(.184,.657)*(1.+h*.4);
 vec2 b=vec2(-a.y,a.x);
 float s=penumbra(v,-a)+penumbra(v,a)+penumbra(v,b)+penumbra(v,-b);
 return mix(1.,.25*s,1.-smoothstep(.42,.49,max(abs(v.x-.5),abs(v.y-.5))));
}
float silhouettes(vec3 p,float j){
 vec3 m=.5+.5*(course*vec4(p,1.)).xyz;
 if(max(abs(m.x-.5),abs(m.y-.5))>.489)return 1.;
 vec2 q=vec2(.00116,.00052)*(1.+j*.812);
 float s=0.;
 for(int i=0;i<6;i++){
  float z=m.z-texture2D(castShadow,m.xy+q).r;
  s+=smoothstep(.0014,.005,z)*(1.-smoothstep(.027,.181,z));
  q=mat2(-.74,.676,-.676,-.74)*q*1.204;
 }
 return 1.-.143*s;
}
float pool(vec2 p,float t){
 vec2 q=p*.192;
 float a=texture2D(ripple,q+vec2(t*.024,t*.014)+.041*cos(4.63*p.yx+1.06*t)).a;
 float b=texture2D(ripple,vec2(-.69*q.y,.694*q.x)+vec2(.042*t,-.01*t)+.023*sin(2.173*p.xy-.778*t)).a;
 float c=texture2D(ripple,q.yx*.46+vec2(-.013*t,.023*t)).b;
 return (.23+.74*c)*max(a,b)*(.37+a+b);
}
vec3 surface(vec3 p,vec3 ray,vec3 water,float s){
 // A ray which can escape the interface sees a compressed sky. Outside
 // Snell's window most of the light returns from below.
 vec2 q=p.xz;
 vec3 a=texture2D(ripple,.067*q+vec2(.008,-.013)*s).rgb-.5;
 vec3 b=texture2D(ripple,.178*q+.079*a.xy+vec2(-.0167,.034)*s).rgb-.5;
 vec3 c=texture2D(ripple,.526*q+.164*b.xy+vec2(.026,.018)*s).rgb-.5;
 vec2 shape=a.xy*.268+b.xy*.176+c.xy*.081+vec2(.032,.047)*sin(q*.54+.81*s);
 vec3 micro=texture2D(ripple,q*1.143+c.yz*.114-vec2(.061,.021)*s).rgb-.5;
 shape+=micro.xy*.064+vec2(.032)*cos(8.56*q+2.5*a.xy+s*.924);
 vec3 n=normalize(vec3(shape.x,1.,shape.y));
 float face=clamp(dot(n,ray),.001,1.);
 float sky=smoothstep(.64,.691,face);
 float trail=dot(normalize(ray-vec3(shape.x,.036,shape.y)*1.49),sun);
 float glow=pow(max(.0,trail),15.);
 float glint=pow(max(.0,trail),176.);
 vec3 noon=mix(vec3(.028,.352,.466),vec3(.158,.656,.731),.53+.47*n.x+a.z*.76);
 noon+=vec3(.254,.321,.28)*(.71+.26*b.z+.51*c.z)*sky;
 noon+=vec3(.425,.367,.246)*glow+vec3(1.37,1.21,.946)*glint;
 noon+=vec3(.111,.188,.151)*smoothstep(.771,.886,face+.196*a.z);
 float wav=texture2D(ripple,.221*q+.137*b.yz+vec2(-.03,.01)*s).a;
 float fleck=smoothstep(.618,.723,face+.173*b.x+.051*c.z);
 noon*=.84+.362*a.z+.294*b.z+.199*c.z+.163*micro.z;
 noon+=vec3(.193,.276,.228)*(.36*wav*wav+fleck*smoothstep(.48,.673,wav));
 noon+=vec3(.284,.282,.228)*smoothstep(.714,.852,trail+.124*c.x)*(.531+micro.r);
 vec3 eve=noon*vec3(.086,.146,.235)+.76*glint*vec3(.724,.947,1.);
 return mix(water,mix(noon,eve,dusk),smoothstep(.022,.405,ray.y));
}
// Broad moving shadows from the wind waves. March through the water rather
// than billboarding rays onto the screen, so beams slide between the rocks.
float rays(vec3 p,vec3 r,float h,float seed,float t){
 vec3 map0=.5+.5*(atlas*vec4(p,1.)).xyz;
 vec3 mapV=.5*(atlas*vec4(h*r,0.)).xyz;
 vec2 v0=p.xz-p.y*(sun.xz/sun.y);
 vec2 vx=(r.xz-r.y*(sun.xz/sun.y))*h;
 float a=0.;
 for(int i=0;i<6;i++){
  float k=(float(i)+.5+.572*seed)/6.;
  vec2 a0=v0+vx*k;
  float z=texture2DLodEXT(ripple,a0*.063+vec2(.0031,-.0046)*t,1.).b;
  float b=texture2DLodEXT(ripple,a0*.203+vec2(-.0053,.0077)*t,1.8).a;
  float column=.72*smoothstep(.32,.814,z)+.34*smoothstep(.46,.793,b);
  vec3 m=map0+mapV*k;
  float free=smoothstep(-.024,.008,texture2D(shade,m.xy).r-m.z);
  a+=column*column*(1.-.39*k)*(.37+.63*free);
 }
 // Fine crepuscular bands converge at the sun. Their direction depends
 // on the sight line. Coarser, local shafts above are depth integrated.
 vec3 east=normalize(cross(sun,vec3(.0,1.,.0)));
 vec3 up=cross(sun,east);
 float phi=atan(dot(r,east),dot(r,up));
 float drift=dot(v0,east.xz)*.016;
 float q=phi+drift+.013*sin(t*.45+phi*8.);
 float bar=texture2D(ripple,vec2(.887*q+.04*sin(5.*q),.146+.003*t)).b;
 float thread=texture2D(ripple,vec2(-.027-.006*t,1.46*q)).a;
 float fine=smoothstep(.34,.792,bar)*(.57+.46*thread);
 float win=smoothstep(.15,.94,dot(r,sun));
 float burst=pow(.5+.5*cos(q*11.58+1.386),5.);
 return a/6.+win*((fine+burst*.31)*.308-.031)*(.57+min(.75,a));
}
float recess(vec3 normal,vec3 here,vec2 offset,vec3 dx,vec3 dy,float radius){
 float h=depth(st+offset*unit);
 vec3 r=(dir+dx*offset.x+dy*offset.y)*h-here;
 float r2=dot(r,r);
 float k=max(0.,dot(r,normal)*inversesqrt(max(.000001,r2))-.089);
 return k*(1.-smoothstep(.06*radius,radius,r2));
}
// Local, depth-limited obscurance. The paired directions are rotated
// independently of animation time. No history buffer or trails on fish.
float shadowPocket(float z,float seed){
 vec3 p=z*dir;
 vec3 a=dFdx(p),b=dFdy(p);
 vec3 n=cross(a,b);n*=inversesqrt(max(1e-18,dot(n,n)));
 vec3 dx=dFdx(dir),dy=dFdy(dir);
 float radius=min(.272,.126*z+.031);
 float scale=clamp(radius/(z*max(.00001,length(dy))),2.,146.);
 vec2 q=vec2(cos(2.74*seed),sin(2.74*seed));
 float ao=0.;
 for(int i=0;i<6;i++){
  float r=.198+.16*float(i);
  vec2 s=q*max(1.48,scale*r*r);
  ao+=recess(n,p,s,dx,dy,radius*radius);
  ao+=recess(n,p,-s,dx,dy,radius*radius);
  q=mat2(-.73737,.67549,-.67549,-.73737)*q;
 }
 return 1.-min(.693,ao*.193);
}
void main(){
 vec3 ray=normalize(dir);
 float z=depth(st);
 float d=z*length(dir);
 float s=(6.6-eye.y)/max(.00001,ray.y);
 float jitter=cloud(gl_FragCoord.xy);
 float light=max(.0,dot(ray,sun));
 float fres=pow(light,7.);
 float dy=smoothstep(-.821,1.077,ray.y);
 vec3 water=mix(vec3(.006,.201,.449),vec3(.009,.723,.872),dy);
 water+=vec3(.168,.268,.201)*fres;
 water+=vec3(.017,.066,.084)*smoothstep(1.,4.8,eye.y);
 water=mix(water,water*vec3(.111,.136,.24),dusk);

 vec3 color;
 if(min(s,36.)<=d){
  d=min(s,28.);
  vec3 top=surface(eye+d*ray,ray,water,time);
  color=mix(water,top,exp(-vec3(.049,.028,.017)*d));
 }else{
  vec3 p=eye+d*ray;
  vec3 v=.5+.5*(atlas*vec4(p,1.)).xyz;
  float nearby=silhouettes(p,jitter);
  float direct=shadow(v,jitter)*nearby;
  float band=pool(p.xz-sun.xz/sun.y*p.y,time);
  vec3 lit=texture2D(frame,st).rgb;
  float ao=shadowPocket(z,jitter);
  float lum=clamp((band-.609)*.48,-.21,.72)*mix(.238,1.,smoothstep(.421,1.37,d));
  vec3 shaft=lit*(.962+lum)+max(vec3(0.),vec3(.31,.33,.26)*lum);
  vec3 cool=lit*vec3(.693,.749,.801);
  lit=mix(cool,shaft,direct)*ao*mix(.658,1.,nearby);
  lit*=mix(vec3(1.058,1.062,1.009),vec3(.193,.362,.542),dusk);
  lit*=mix(vec3(.913,1.02,1.068),vec3(1.063,1.027,1.),smoothstep(-.52,4.87,p.y));
  vec3 tr=exp(-vec3(.146,.139,.131)*d*mix(.431,1.,smoothstep(.2,9.,d))*(1.+.22*dusk));
  color=mix(water,lit,tr);
 }
 float beam=rays(eye,ray,min(d,13.6),jitter,time);
 float haze=(1.-exp(-.182*d))*(.312+fres*.791+dy*.447);
 color+=vec3(.612,.786,.656)*haze*(beam-.154)*(1.-.743*dusk);
 color+=vec3(.086,.092,.066)*fres*(1.-.813*dusk);
 float edge=dot(st-.5,st-.5);
 color+=(color-vec3(dot(color,vec3(.242,.63,.128))))*.269;
 color=(color-.205)*1.082+.209;
 color+=.194*color*(1.-color);
 color*=exposure*(1.035-.332*edge);
 // Preserve pigment and detail in a sunlit macro shot.
 vec3 peak=max(color-.784,vec3(0.));
 color-=peak*peak/(.215+peak)*(1.-smoothstep(.53,1.71,d));
 gl_FragColor=vec4(color+jitter*.0058,1.);
}`

export function blue(){
 const all={
  course:{value:new T.Matrix4()},castShadow:{value:null as T.Texture|null},
  frame:{value:null as T.Texture|null},dist:{value:null as T.Texture|null},ripple:{value:null as T.Texture|null},shade:{value:null as T.Texture|null},
  sun:{value:sunlight},eye:{value:new T.Vector3()},clip:{value:new T.Vector2()},
  sky:{value:new T.Matrix4()},unit:{value:new T.Vector2()},atlas:{value:new T.Matrix4()},
  time:{value:0},shadowPx:{value:1/2048},dusk:{value:0},exposure:{value:1}
 }
 const mat=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms:all,depthWrite:false,depthTest:false})
 const layer=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const screen=new T.Mesh(new T.PlaneGeometry(2,2),mat)
 screen.frustumCulled=false
 layer.add(screen)
 return {all,render:(renderer:T.WebGLRenderer)=>renderer.render(layer,camera),dispose(){mat.dispose();screen.geometry.dispose()}}
}
