// Pigment and interference colours for the toy microscope.
// Coordinates reference the same cell silhouette as ciliate/web/lens.js.
uniform float lens,rise;
varying vec2 field;
varying vec3 p,axis;

float sq(float a){return a*a;}
float line(float d,float w,float px){
  return 1.-smoothstep(max(.0,w-.5*px),w+.59*px,abs(d));
}
vec2 rotate(vec2 p,float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c)*p;
}
vec3 key(vec2 id){
  vec3 a=fract(vec3(id.xyx)*vec3(.1031,.11369,.13787));
  a+=dot(a,a.yzx+19.19);
  return fract((a.xxy+a.yzz)*a.zyx);
}
// Soft bodies drifting at different depths. A dot stays in its tile and
// never pops as the field moves across a threshold.
vec3 granules(vec2 p,float t,float blur){
  vec2 id=floor(p),u=fract(p)-.5;
  vec3 k=key(id);
  u-=(k.xy-.5)*.51+.059*vec2(cos(t+k.z*7.61),sin(t*.819+k.z*7.61));
  float r=.018+.144*pow(k.z,3.);
  float d=length(u);
  float a=(1.-smoothstep(r*.75,r+blur,d))*(.157+.843*smoothstep(.31,.822,k.z));
  float b=line(d-r*.74,r*.134,.017+blur)*(.147+.853*k.z);
  float s=1.-smoothstep(.0,r*.697+blur,length(u-r*vec2(-.42,.47)));
  return mix(vec3(.017,.209,.155),vec3(.31,.662,.227),k.y)*a*(.25+k.x*.78)+
    vec3(.286,.501,.392)*(b*.783+s*1.44);
}
vec3 basin(vec2 p,float t){
  vec2 u=p*.255;
  float w=.864*randomAt(u)+.398*randomAt(u*1.719)+.166*randomAt(u*5.34);
  float pock=randomAt(p*5.86);
  vec3 c=vec3(.001,.017,.023)+vec3(.004,.054,.075)*pow(w,1.82);
  c+=.011*pock;
  c+=granules(p*.451+vec2(.321,.046)*t,t*.47,.104)*.076;
  c+=granules(rotate(p,.391)*1.412+vec2(-.321,.18)*t,t*.72,.066)*.19;
  c+=granules(rotate(p,-.817)*4.888+vec2(.071,.091)*t,t*.42,.081)*.12;
  return c;
}
vec3 vacuole(vec3 c,vec2 uv,float r,float t,float px){
  vec2 p=uv/r;
  float a=atan(p.y,p.x);
  float k=length(p);
  float wave=fract(t*.15915494);
  float beat=.104+.843*(smoothstep(.103,.782,wave)+1.-smoothstep(.0,.088,wave));
  px/=r;
  float rad=1.+.038*sin(4.*a+t)+.047*sin(8.*a)*cos(1.4*t);
  float g=k/rad;
  c=mix(c,c*.338,1.-smoothstep(1.,2.2,g));
  float slit=sq(sin(4.*a+.726*k-.433*sin(t*.31)));
  float veins=sqrt(max(.0,slit)+sq((k-1.521)*.479));
  float sacs=1.-smoothstep(.219,.271+px,veins);
  c+=vec3(.156,.771,.548)*(.287+.394*line(veins-.197,.047,px))*sacs;
  vec3 b=vec3(.016,.074,.112)+vec3(.197,.683,.629)*pow(clamp1(g/beat),3.);
  c=mix(c,b,1.-smoothstep(beat-.01,beat+px,g));
  c+=vec3(.651,.979,.88)*line(g-beat,.026,.043+px);
  c+=vec3(.818,1.,1.)*(1.-smoothstep(.064,.25,length(p+vec2(.3,-.346))));
  c+=vec3(.239,.752,.949)*pow(1.-wave,6.)*line(k-.94-wave*2.672,.033,px+.034);
  return c;
}
vec3 core(vec3 c,vec2 p,float t,float px){
  vec2 u=rotate(p+vec2(.34,-.18),-.276+.063*sin(t*.392));
  u.y+=.177*u.x*u.x+.063*sin(3.91*u.x+.242*t);
  vec2 q=u/vec2(.783,.405);
  float m=length(q)+.027*sin(q.x*5.71+q.y*4.)+.029*sin(q.y*4.13-q.x*4.41)+.032*randomAt(u*15.);
  vec3 gran=granules(u*11.,t*.211,.117);
  vec3 pink=mix(vec3(.209,.096,.266),vec3(.882,.497,.634),clamp1(.391+.373*q.y+.314*randomAt(8.*u)));
  pink+=gran.brg*.398;
  c=mix(c,c*.51,1.-smoothstep(.66,1.42,m));
  c=mix(c,pink,1.-smoothstep(.961,1.034+1.8*px,m));
  c+=vec3(.821,.584,.864)*line(m-1.,.026,.037+px*1.73);
  c+=vec3(.564,.636,.773)*line(m-.925,.018,.039+px)*smoothstep(-.144,.747,q.y);
  float e=length((p-vec2(.046,-.412))*vec2(1.,1.18));
  c=mix(c,vec3(.152,.104,.246),1.-smoothstep(.103,.128,e));
  c+=vec3(.968,.473,.878)*(.63*line(e-.103,.007,.012+px)+.342*exp(-e*22.));
  return c;
}
vec3 animal(vec3 water,vec2 q,float t,float px){
  float u=q.x/2.83;
  float orifice=exp(-8.*sq(u-.24));
  float h=1.245+.21*u;
  q.y+=.115*u-.078*sin(1.8*t)*(1.-u*u);
  h-=.27*orifice*(1.-smoothstep(-.26,.042,q.y));
  vec2 a=vec2(u,q.y/max(.391,h));
  float radius=length(a);
  float angle=atan(a.y,a.x);
  float d=(radius-1.)/max(.09,length(a/vec2(2.83,h)/max(.004,radius)));
  if(radius>1.53)return water;
  vec3 mint=vec3(.302,.814,.636),ivory=vec3(.82,1.2,.948);
  vec3 c=water+mint*.099*exp(-7.6*abs(d));
  // Metachronal wave and a short recovery stroke along each margin.
  if(d>-.143&&d<.372){
    float beat=t*8.2+10.*angle;
    float v=clamp1(d/.248);
    float L=.171+.046*sin(beat)+.036*cos(angle*31.);
    float shift=sin(beat+.577+v*1.073);
    float phase=158.*(angle-.212*sin(angle*2.))/(2.*PI);
    float along=phase+v*(.963*shift+sign(a.y)*.74)-.713*v*v;
    float dist=abs(fract(along)-.5);
    float w=.063+.034*abs(a.y);
    float hair=line(dist,w*(1.-v*.337),min(.56,px*13.41));
    float start=smoothstep(-.038,.005,d);
    c+=ivory*hair*(.174+.529*abs(shift))*(1.-smoothstep(L-.022,L+.043+px,d))*start;
    c+=mint*exp(-sq(d-.041)*59.)*.121;
  }
  if(d>px+.016)return c;
  vec2 uv=q*vec2(1.031,1.)+.017*vec2(sin(3.41*q.y+.91*t),cos(4.21*q.x+.7*t));
  vec2 drift=vec2(sin(1.74*q.y-t*.581),cos(2.26*q.x+t*.36))*.063;
  float garden=randomAt(7.129*uv+drift*5.);
  float membrane=clamp1(1.-radius);
  float shadow=.311+.461*clamp1(.526+.68*a.y)+.296*garden;
  vec3 jelly=vec3(.036,.213,.159)*shadow;
  jelly+=vec3(.096,.492,.387)*(.059+.379*exp(-12.*membrane)+.336*garden*garden);
  jelly+=.181*granules(uv*7.972+drift,t,.13);
  jelly+=.553*granules(rotate(uv,.609)*3.74+drift,t*.382,.049+4.12*px);
  jelly+=vec3(.126,.147,.117)*randomAt(17.3*q)*randomAt(41.7*q);
  jelly+=vec3(.201,.673,.411)*line(fract((a.y+.014*sin(t+q.x*3.9))*10.)-.5,.063,.069+px*9.)*.057;
  jelly+=water*.536;
  jelly=core(jelly,uv,t,px);
  jelly=vacuole(jelly,uv-vec2(1.77,.03),.287,t*2.5,px);
  jelly=vacuole(jelly,uv-vec2(-1.79,.16),.253,t*2.5+PI,px);
  // A dark crescent and moving brush below the nuclei.
  float gap=smoothstep(.068,.368,q.x)*(1.-smoothstep(1.336,1.676,q.x));
  float arc=q.y+.44+.39*sq(q.x-.768);
  float opening=(1.-smoothstep(.063*gap,.136*gap+.003,abs(arc)))*gap;
  jelly=mix(jelly,vec3(.013,.093,.132),opening);
  jelly+=mint*gap*(line(arc+.102*gap,.006,px+.011)+line(arc-.098*gap,.011,px+.008));
  jelly+=mint*gap*.73*line(fract((q.x+.107*arc*sin(t*8.-q.x*5.))*18.)-.5,.091,.127)*
    (1.-smoothstep(.061,.111,abs(arc)));
  jelly+=ivory*line(d+.067,.013,.028+px)*(.342+.316*sin(angle));
  jelly*=1.-.61*line(d+.036,.008,.014+px);
  jelly+=ivory*.493*line(d+.018,.011,.032+px);
  jelly+=mint*.38*line(d+.156,.029,.019+px)*line(fract(113.*angle/(2.*PI))-.5,.165,.168);
  c=mix(c,jelly,1.-smoothstep(-.017-px,.002+px,d));
  c+=ivory*.811*line(d,.012,.013+px);
  return c;
}
void main(){
  vec3 view=normalize(cameraPosition-p);
  float r=length(field);
  float side=max(.0,dot(view,axis));
  float t=clock;
  vec2 v=field*(1.+.056*r*r);
  float near=mod(lens,3.);
  float wide=1.-smoothstep(0.,1.,near)+smoothstep(2.,3.,near);
  float close=smoothstep(1.,2.,near)-smoothstep(2.,3.,near);
  float extent=3.832+wide*2.921-close*2.557;
  float a=.365*t-.983+.136*sin(.841*t);
  vec2 body=vec2(2.561*sin(a),-1.744*cos(a));
  float yaw=atan(1.744*sin(a),2.561*cos(a))+.076*sin(t*2.863);
  vec2 follow=rotate(vec2(1.421+.394*cos(t*.473),.094+.181*sin(t*.519)),yaw);
  vec2 xy=v*extent+.913*(1.-wide)*body+close*follow;
  float px=min(.044,max(.0001,length(fwidth(xy)))*.74);
  vec2 q=rotate(xy-body,-yaw);
  vec3 c=animal(basin(xy,t),q,t,px);
  c*=vec3(.871,.971,1.042)*(.749+.36*side);
  float glow=1.-smoothstep(.56,.962,r);
  c*=.41+.59*glow;
  float angle=atan(field.y,field.x);
  float graduations=line(fract(angle*100./(2.*PI))-.5,.049,.116);
  float w=mix(.023,.065,line(fract((angle*100./(2.*PI))*.1)-.05,.026,.039));
  c+=vec3(.61,.818,.674)*(.37*line(r-.924,.003,.004)+.457*graduations*line(r-.899,w*.5,.007));
  c*=smoothstep(.59,.844,side)*(1.-smoothstep(.936,.997,r))*(1.-.916*smoothstep(.04,.343,rise));
  float sphere=smoothstep(.863,.987,r);
  vec3 n=normalize(axis+normalize(p-cameraPosition)*.116);
  vec3 beamlet=studio(p,reflect(-view,n),.07);
  c+=beamlet*(.015+.129*sphere);
  c+=vec3(.516,1.,.847)*line(r-.964,.004,.016)*.419;
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
