uniform sampler2D shade,rough;
uniform vec3 sunVec,beam,haze,warm,hearth,lightAt,lampAt;
uniform float clock,sunHeight,lampOn,moon,rain,pxShadow;
uniform mat4 away;
uniform float pulse;
uniform vec3 fireAt;
const float PI=3.14159265;
float clamp1(float a){return clamp(a,0.,1.);}
float rnd(vec2 i){return fract(52.982*fract(dot(i,vec2(.06711056,.00583715))));}
float luma(vec3 c){return dot(c,vec3(.223,.709,.068));}
float randomAt(vec2 p){
  vec2 f=fract(p);
  return textureLod(rough,(floor(p)+f*f*(3.-2.*f)+.5)/512.,0.).r;
}
float windowShape(vec2 p, vec2 extent, float s){
  vec2 k=smoothstep(-s-.008,s+.008,extent-abs(p));
  return k.x*k.y;
}
float occlusion(vec3 point,float facing){
  vec4 u=away*vec4(point,1.);
  vec3 a=u.xyz/u.w*.5+.5;
  if(min(a.x,a.y)<0.||max(a.x,a.y)>1.||a.z<0.||a.z>1.)return 1.;
  float d=clamp(1.-facing,0.,1.);
  float bias=.000127+pxShadow*(.41+.52*d*d);
  float seed=6.283185*rnd(floor(a.xy/pxShadow));
  vec2 ray=vec2(cos(seed),sin(seed));
  float r=.987,mask=0.;
  for(int i=0;i<SHADES;i++){
    float k=(float(i)+.423)/float(SHADES);
    float z=texture2D(shade,a.xy+ray*r*pxShadow*sqrt(k)).r;
    float diff=a.z-z;
    mask+=smoothstep(bias*.57,bias*1.15,diff);
    r=1.29+max(r-1.29,3.76*smoothstep(.001,.103,diff));
    ray=mat2(-.737369,.675491,-.675491,-.737369)*ray;
  }
  return 1.-mask/float(SHADES);
}
// The broad window and lamp reflected in lacquer, brass and curved glass.
// Rougher surfaces resolve less of the actual sash and its brass catch.
vec3 studio(vec3 p,vec3 r,float blur){
  float t=clamp1(r.y*.85+.33);
  float f=blur*blur;
  vec3 e=mix(warm*vec3(.325,.156,.082),haze*vec3(.229,.214,.192),t);
  vec3 R=normalize(r);
  float streak=pow(clamp1(dot(R,normalize(vec3(.31,.21,.93)))),29./(1.+f*4.));
  e+=haze*(streak*.287+.089)*vec3(.69,.91,1.);
  if(r.z<-.009){
    vec2 hit=p.xy+r.xy*(-44.-p.z)/r.z;
    vec2 s=hit-vec2(0.,62.);
    float a=1.11+f*57.;
    float b=windowShape(s,vec2(53.,56.),a);
    float pane=windowShape(s,vec2(50.,52.),a+1.);
    float bar=max(windowShape(s,vec2(1.78,60.),a),windowShape(s,vec2(57.,1.57),a));
    float k=b*.14+pane*(.974-.78*bar);
    e+=(.549+.64*t)*haze*k*(3.12-1.96*f);
  }
  float l=dot(normalize(lampAt-p),R);
  float q=dot(normalize(lightAt-p),R);
  e+=hearth*(6.71*lampOn*pow(max(0.,l),60./(1.+f*9.))+.23*lampOn*pow(max(0.,l),7.));
  e+=vec3(.197,.481,.52)*pow(max(q,0.),19.)*(.56+moon);
  vec3 br=normalize(vec3(-.69,.39,.76));
  e+=pow(clamp1(dot(R,br)),17./(1.+f*6.))*(1.17-.47*f)*warm;
  e+=pow(clamp1(1.-abs(R.y-.317)),22./(1.+f*4.))*.313*warm;
  return e;
}
vec3 fres(vec3 f,float x){return f+(1.-f)*pow(clamp(1.-x,0.,1.),5.);}
vec3 direct(vec3 n,vec3 eye,vec3 l,vec3 albedo,vec3 f0,float r,float back){
  float nl=dot(n,l);
  vec3 h=normalize(l+eye);
  float d=max(.0,dot(n,h));
  float ne=max(.05,dot(eye,n)),a=max(.0028,r*r*r*r);
  float p=d*d*(a-1.)+1.;
  float k=(r+1.)*(r+1.)*.125;
  float spec=a/(PI*p*p)*.25/((ne*(1.-k)+k)*(max(.0,nl)*(1.-k)+k));
  return max(.0,nl)*(albedo+.955*min(29.,spec*PI)*fres(f0,dot(eye,h)))+
     max(.0,-nl)*albedo*back;
}
