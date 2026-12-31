'use strict';
// The water column is shaded in view space. The shafts refract through the
// same displaced surface that forms the high lights at the top of the shot.
const {T,scene}=require('./lens.cjs');
const waters=`
float urn(vec2 p){
  vec3 q=fract(p.xyx*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float haze(vec2 p){
  vec2 a=floor(p),d=fract(p);
  d=d*d*(3.-2.*d);
  return mix(mix(urn(a),urn(a+vec2(1,0)),d.x),mix(urn(a+vec2(0,1)),urn(a+vec2(1)),d.x),d.y);
}
float depthMap(vec2 p){
  mat2 m=mat2(.84,.55,-.55,.84);
  float a=.53*haze(p);
  a+=.27*haze(m*p*2.21+vec2(17.5,4.7));
  a+=.14*haze(m*m*p*4.5+vec2(41.1,16.6));
  a+=.06*haze(m*m*m*p*9.45);
  return a;
}
float current(vec2 x,float t){
  vec2 d=vec2(1.,-1.13)*t*.23,p=vec2(x.x*.62,x.y);
  return depthMap(p+vec2(0.,.65*haze(.7*p+d))+d)+.6*depthMap(p.yx+17.-d);
}
float caustic(vec2 p,float t){
  vec2 d=vec2(.39*t+.34*sin(t*.9),-.26*t);
  float a=current(p,t);
  float b=current(p*1.07+vec2(.4,.9)-.68*d,-t);
  float w=min(abs(a-.704),abs(b-.674));
  return .18*pow(1.-abs(a-b),4.)+.65*exp(-35.*w)+.35*exp(-20.*abs(a+b-1.56));
}
vec3 volume(vec2 uv,float t,float daylight){
  vec2 v=(uv-.5)*vec2(1.77778,1.);
  float sunPos=-.272+.31*smoothstep(1.,12.4,t)+.018*cos(.49*t);
  vec2 s=vec2(sunPos,.593)-v;
  float side=length(s*vec2(.88,1.29));
  float rays=s.x/(.27+s.y);
  float up=uv.y,ht=1.-up;
  float mottled=depthMap(v*vec2(5.,3.)+vec2(t*.026,2.52));
  float bubble=exp(-1.49*side*side);
  vec3 mid=mix(vec3(.012,.097,.195),vec3(.015,.385,.56),min(up*1.19,.86));
  mid=mix(mid,vec3(.035,.558,.632),.65*bubble+.26*(mottled-.5));
  vec3 broad=mix(vec3(.016,.105,.184),vec3(.102,.323,.475),.74*bubble);
  vec3 col=mix(broad,mid+vec3(0.,.036,.072)*mottled,daylight);

  // Shallow ripples and thin reflected caustic streaks, foreshortened.
  float fog=smoothstep(.464,.986,up);
  vec2 surface=vec2(v.x*4.81+.53*t,(up-.45)*19.68)/(.22+up);
  float wav=current(surface,t);
  float seam=caustic(surface*1.9,t);
  float rippleLight=smoothstep(.63,1.34,wav)*(.53+seam*.56);
  float water=pow(fog,2.2);
  vec3 surfaceColor=mix(vec3(.012,.142,.303),vec3(.295,.72,.816),min(.82,rippleLight));
  surfaceColor+=vec3(.762,.87,.94)*smoothstep(.91,1.4,seam)*smoothstep(.73,1.09,wav);
  col=mix(col,surfaceColor*(.38+.84*daylight),.87*water);
  vec3 sun=mix(vec3(.26,.59,.85),vec3(1.,1.,.775),daylight);
  float ripple=1.+water*(.7*(wav-.57)+1.09*rippleLight-.44);
  col+=sun*(.13+.29*daylight)*ripple*exp(-8.7*side*side);
  col+=sun*(.66+1.18*daylight)*ripple*exp(-57.*side*side);
  float f=depthMap(vec2(rays*6.75+.23*t,.15*t+.75));
  float g=depthMap(vec2(rays*26.2-.087*t,.17*t+.34));
  float f2=haze(vec2(rays*128.1-.49*t,.12*t));
  float shaft=(smoothstep(.368,.83,f)*(.5+g)+.47*smoothstep(.68,.92,g)*f2);
  col+=mix(vec3(.088,.231,.295),vec3(.289,.349,.245),daylight)
    *(shaft+.09*smoothstep(.74,.96,f2))*exp(-1.96*side)*(.69+.68*daylight);
  col*=1.-.27*ht*ht;
  col+=.012*(urn(gl_FragCoord.xy)-.5);
  return col;
}`;
function surface(){
  return scene(new T.PlaneGeometry(2,2),
    'void main(){gl_Position=vec4(position.xy,1.,1.);}',
    waters+`
void main(){
  vec2 uv=gl_FragCoord.xy/filmSize;
  vec3 c=volume(uv,filmTime,skyLevel);
  gl_FragColor=vec4(c,1.);
}`)
}
module.exports={surface,waters};
