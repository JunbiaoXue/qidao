// A shared instanced shader with an analytical shell and an embryo curled
// around the yolk. Keep the split in shell space so time can run backwards.
export const ovum=`
 varying vec2 st;
 varying vec4 egg;
 uniform float t,sun;
 uniform sampler2D shelf;
 float hash(vec2 p){
  vec3 k=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
  k+=dot(k,k.yzx+19.19);
  return fract((k.x+k.y)*k.z);
 }
 float disk(vec2 p,float r,float aa){return 1.-smoothstep(r-aa,r+aa,length(p));}
 float band(float d,float r,float aa){return 1.-smoothstep(r,r+aa,abs(d));}
 float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
 }
 float cellYolk(vec2 v,float seed,float aa){
  vec2 tile=v*6.1;
  vec2 k=floor(tile)+seed;
  vec2 local=fract(tile)-.5-.51*(vec2(hash(k),hash(k+37.41))-.5);
  float d=length(local);
  float h=hash(k+42.3);
  return band(d-.124*h-.035,.014,.048+aa)+.6*disk(local+.086,.045,.043+aa);
 }
 float ripple(vec2 v,float s){
  return pow(max(0.,1.-abs(sin(.21*v.x+.069*v.y+s)+.78*sin(.34*v.y-.18*v.x-.74*s)+.49*sin(.23*v.y+.1*v.x+s*.88))),5.);
 }
 void main(){
  if(egg.z>.5){
   float h=st.y*.5+.5;
   float D=(1.-h)*egg.y;
   float sy=D<76.?D:76.+72.*(D-76.)/max(1.,egg.y-76.);
   float sx=st.x*70.;
   float sway=sin(.62*t+.164*sx+egg.x)+.42*cos(1.35*t-.087*sx);
   float weight=(1.-smoothstep(26.,60.,sy))*smoothstep(13.,37.,abs(sx));
   sx+=weight*1.21*sway;
   sy+=weight*.76*cos(.83*t+.21*sx);
   vec2 q=vec2(.5+sx*(.5/70.),1.-sy/148.);
   vec4 tex=texture2D(shelf,q);
   if(tex.a<.015)discard;
   vec2 rock=vec2(sx,sy);
   vec3 stone=tex.rgb*(.74+.26*smoothstep(6.,45.,sy));
   float caustic=.12*ripple(rock,t+egg.x)+.063*ripple(rock*2.,.73*t-egg.x);
   stone*=.952+.106*noise(.61*rock)+.062*(hash(floor(rock*9.))-.5);
   float depth=1.-smoothstep(49.,109.,sy);
   stone+=vec3(.74,.93,.93)*caustic*depth;
   stone=mix(vec3(.031,.213,.312),stone,.51+.44*depth);
   if(egg.z>1.5)stone=stone.gbr*vec3(.87,.99,.78)+.048;
   float edge=smoothstep(.012,.17,h)*smoothstep(0.,.064,q.x)*smoothstep(0.,.064,1.-q.x);
   gl_FragColor=vec4(stone*vec3(.18+.82*sun,.36+.64*sun,.61+.39*sun),tex.a*edge*egg.w);
   return;
  }
  float f=egg.y,age=egg.w;
  float side=egg.z<.125?-1.:1.;
  float open=smoothstep(.044,1.24,age);
  float tear=smoothstep(.068,.394,age);
  float rise=smoothstep(.19,3.6,age);
  float phase=egg.x;
  float pulse=sin(t*6.5+phase*3.07);
  float move=sin(phase+2.36*t)+.41*sin(phase*4.33+5.3*t);
  vec2 uv=st*2.;
  float aa=clamp(.57*fwidth(uv.x)+.18*fwidth(uv.y),.0052,.14);
  uv.y-=.82*rise;
  float seam=.071*sin(6.*uv.y+phase)+.048*cos(11.6*uv.y);
  seam+=side*.63*uv.y*(1.-open);
  float gap=open*(.31+.14*uv.y)+.32*rise+.27*tear*smoothstep(-.19,.82,uv.y);
  float face=sign(uv.x-seam);
  uv.x-=face*gap;
  uv.x+=.035*move*(1.-open)*smoothstep(.64,1.,f)*uv.y;
  uv.x*=1.+.119*uv.y+.075*uv.y*uv.y;
  float r=length(uv);
  if(r>1.+aa)discard;
  float opacity=1.-smoothstep(1.-aa,1.+aa,r);
  float bevel=face*(uv.x-seam);
  opacity*=mix(1.,smoothstep(-aa,aa,bevel),smoothstep(0.,.24,age));
  float rim=smoothstep(.79,.992,r);
  float z=sqrt(max(0.,1.-r*r));
  vec3 normal=normalize(vec3(uv,z));
  vec3 gold=vec3(.98,.60,.175),cream=vec3(1.,.951,.736);
  vec3 glass=vec3(.72,.867,.906),ice=vec3(.44,.84,.956);
  float late=smoothstep(.031,.87,f);
  float shellLight=.76+.18*normal.y+.093*normal.z;
  vec3 c=mix(vec3(.95,.528,.176),vec3(.31,.61,.677),late)*shellLight;
  c+=vec3(.077,.162,.123)*noise(uv*4.+phase);
  vec2 p=uv-vec2(.024*sin(t*1.15+phase),.013*move);
  p.x=side*p.x+.038*p.y*sin(phase+.6*t);
  p.y+=.016*sin(phase*3.74);
  float stretch=smoothstep(-.55,.02,age);
  float visible=1.-smoothstep(-.031,.082,age);
  float detail=1.-smoothstep(.022,.117,aa);
  vec2 yolkPoint=p+vec2(-.066,.151+.055*f);
  vec2 v=yolkPoint*vec2(1.,1.13)/(.712-.302*late-.189*stretch);
  float R=length(v);
  float ly=sqrt(max(0.,1.-R*R));
  float yolk=1.-smoothstep(.946-aa,1.018+aa,R);
  float grain=noise(v*23.+phase)+.51*noise(v*45.+phase);
  float globules=cellYolk(v,phase,aa);
  vec3 nutrients=mix(vec3(.704,.242,.053),vec3(1.,.819,.38),.47+.35*v.y+.16*ly);
  nutrients+=detail*(vec3(.125,.081,.033)*(grain-.53)+vec3(.156,.157,.103)*globules);
  nutrients+=vec3(.19,.22,.16)*band(R-.922,.014,.047+aa);
  nutrients+=vec3(.31,.25,.16)*disk((v+vec2(.21,-.57))*vec2(.8,1.4),.132,.091+aa);
  c=mix(c,nutrients,yolk*visible);
  // The tapering tail bends on the far side of the embryo. Its
  // myotomes follow the curve instead of drifting in screen space.
  vec2 q=(p+vec2(.004,.061))*vec2(.89,1.03);
  float theta=atan(q.y,q.x);
  if(theta<.51)theta+=6.283185;
  float tail=smoothstep(3.31,5.96,theta);
  float point=.545+.017*sin(3.*theta+phase)+tail*(.049*move+.053*sin(theta*4.+2.1*t));
  float across=length(q)-point;
  float end=4.01+1.95*late+.16*move+.084*cos(4.61*phase);
  float inArc=smoothstep(.82,1.16,theta)*(1.-smoothstep(end-.17,end,theta));
  float u=clamp((theta-1.14)/(end-1.14),0.,1.);
  float thick=(.201-.181*u+.029*sin(u*3.14159))*(1.-.29*stretch);
  float muscle=band(across,thick*.87,aa+.038)*inArc;
  float column=band(across-.021,.011,.016+aa)*inArc;
  float banding=.5+.5*cos(31.78*theta+4.29*abs(across)*8.);
  float speckles=band(fract(7.28*theta)-.5,.062,.11)*band(across-.071,.007,.022+aa);
  float developed=smoothstep(.083,.66,f)*visible;
  vec3 body=mix(vec3(.88,.52,.19),vec3(.612,.813,.827),late*.87);
  body*=.871+.131*detail*banding+.188*max(0.,1.-abs(across)*8.);
  body+=vec3(.176,.197,.16)*column;
  body=mix(body,vec3(.094,.205,.261),.68*detail*speckles);
  c=mix(c,body,muscle*developed);
  c+=ice*.17*developed*band(across-thick,.01,.02+aa)*inArc;
  vec2 skull=p-vec2(.258+.055*stretch,.364-.021*stretch);
  float cranium=disk((skull+vec2(.064,.021))*vec2(.87,1.06),.347-.157*stretch,.031+aa);
  vec3 head=mix(vec3(.976,.695,.32),vec3(.798,.891,.833),late);
  head*=.873+.196*skull.y+.14*noise(6.*p+phase);
  c=mix(c,head,developed*cranium);
  float gill=band(length((skull+vec2(.026,.008))*vec2(.79,1.))-.244,.004,.018+aa);
  c=mix(c,vec3(.391,.436,.377),developed*gill*smoothstep(.11,.27,-skull.x));
  float heart=disk((p-vec2(-.041,.126))*vec2(.81,1.41),.051+.008*pulse,aa+.016);
  c=mix(c,vec3(.902,.31,.184),heart*developed*.79);
  vec2 eye=(skull-vec2(.021,.025))*vec2(.94,1.16)*(1.+.92*stretch);
  float iris=length(eye);
  float pigment=smoothstep(.25,.826,f)*(1.-smoothstep(-.029,.041,age));
  float striae=.5+.5*cos(32.*atan(eye.y,eye.x));
  vec3 pupil=mix(vec3(.015,.048,.082),vec3(.079,.167,.24),(1.-smoothstep(-.09,.12,eye.y))*.61);
  vec3 halo=mix(gold,ice,.47+.32*sin(phase)+.51*eye.y);
  halo+=vec3(.28,.21,.19)*striae*detail;
  c=mix(c,vec3(.078,.125,.161),pigment*disk(eye,.226,aa));
  c=mix(c,halo,pigment*disk(eye,.198,aa));
  c=mix(c,pupil,pigment*disk(eye-vec2(.013+.011*move,.005),.152,aa));
  c+=pigment*(.91*disk(eye-vec2(-.048,.078),.038,aa+.006)+.53*disk(eye-vec2(.033,.095),.015,aa+.003));
  c+=pigment*vec3(.111,.261,.38)*disk((eye+vec2(.019,.094))*vec2(.54,1.74),.037,aa+.041);
  float bubbles=cellYolk(uv*1.81,phase*9.4,aa);
  c+=.17*detail*bubbles*max(.0,r-.31);
  c=mix(c,vec3(.51,.83,.909),smoothstep(.10,.94,age));
  c=mix(c,mix(cream,ice,.36+.34*normal.y),.81*rim);
  c+=.27*glass*band(r-.914,.004,aa+.022);
  c+=.33*ice*band(bevel,.005,.016+aa)*open;
  float roll=.04*sin(.77*t+phase);
  vec3 high=normalize(vec3(-.41+roll,.65,.70));
  float arc=pow(max(0.,dot(normal,high)),8.);
  float glint=pow(max(0.,dot(normal,high)),69.);
  c+=glass*(.21*arc+.38*glint);
  c+=cream*.34*band(r-.816,.016,aa+.032)*arc;
  c+=vec3(.87,.94,.96)*disk((uv-vec2(-.391+roll,.61))*vec2(.74,1.56),.071,aa+.017);
  c+=vec3(.67,.84,.91)*disk(uv-vec2(-.587+roll,.414),.048,aa+.009);
  c+=vec3(.54,.84,.72)*disk(uv-vec2(.48,-.678),.028,aa+.016);
  float content=max(yolk,max(cranium,muscle)*developed)*visible;
  float alpha=.45+.23*(1.-late)+.27*rim+.41*content+.24*arc;
  alpha*=1.-smoothstep(.94,3.84,age);
  gl_FragColor=vec4(c*vec3(.39+.61*sun,.57+.43*sun,.72+.28*sun),opacity*min(1.,alpha));
 }
`
