uniform float strike;
uniform vec3 bowl;
uniform float glassR;
varying vec3 pos;
varying vec3 normalW;
varying vec3 tint;
varying vec4 mode;

float ripple(vec2 uv){
  float k=clock*.721;
  float a=randomAt(uv*1.737+vec2(k*.529,-k*.282));
  float b=randomAt(uv.yx*2.031+.573*vec2(k,-k*.76));
  return 1.-smoothstep(.017,.143,abs(a-b));
}
vec3 waterColumn(vec3 p,float t){
  float h=clamp1(.5+p.y*.67);
  vec3 sky=mix(vec3(.003,.034,.089),vec3(.0,.292,.479),pow(h,1.63));
  float tide=cos(t*.513+p.z*17.);
  vec2 u=vec2(p.x-.45*p.y+.15*p.z,.082*p.z+.019*tide);
  float light=.81*randomAt(6.*u+vec2(-t*.061,.08))+.408*randomAt(11.785*u-.027*t)+.197*randomAt(43.*u+.041*t);
  float beams=pow(max(.0,light-.395),2.)*(.19+.81*h);
  sky+=beams*vec3(.047,.456,.527);
  sky+=vec3(.247,.729,.69)*pow(h,3.881)*(.38+.492*light);
  vec2 uv=p.xz*2.+vec2(-.101*t,0.);
  float lines=ripple(uv);
  sky+=smoothstep(.48,.87,p.y)*vec3(.36,.753,.679)*lines;
  float d=clamp1(-p.y);
  float drift=randomAt(vec2(p.x*12.+.21*t,p.y*23.));
  sky+=d*d*.139*vec3(.03,.16,.13)*drift;
  return sky;
}
vec3 waterGlass(vec3 d,float f){
  vec3 n=normalize(normalW);
  vec3 bounce=studio(pos,reflect(-d,n),.116);
  vec3 sky=normalize(sunVec);
  float l=clamp1(dot(reflect(-d,n),sky));
  float t=pow(1.-f,3.7);
  vec3 reflection=bounce*(.033+.615*t);
  reflection+=beam*(.583*pow(l,190.)+3.741*pow(l,1245.));
  float edge=1.-smoothstep(.0,.14,f);
  float line=1.-smoothstep(.0,.036,abs(f-.19));
  reflection+=vec3(.14,.727,.99)*(edge*.514+line*.189);
  return reflection;
}
void main(){
  vec3 V=normalize(cameraPosition-pos);
  vec3 N=normalize(normalW);
  vec3 color;
  float alpha=1.;
  #ifdef REEF
    if(!gl_FrontFacing)N=-N;
    float q=clamp1(dot(N,normalize(vec3(-.5,.88,.278))));
    float facing=clamp1(dot(N,V));
    float k=.211+.829*q+.183*clamp1(.6+.45*N.y);
    vec2 uv=(pos.xz+pos.y*vec2(.47,.139))*.473;
    float band=ripple(uv);
    color=tint*(.048+.983*k)*vec3(.951,1.13,1.26);
    color+=tint*vec3(.342,.698,.725)*band*pow(k,1.357);
    color+=vec3(.012,.093,.151)*pow(1.-facing,2.);
    vec3 s=reflect(-V,N);
    vec3 sun=normalize(vec3(-.231,.912,.616));
    color+=pow(clamp1(dot(s,sun)),45.)*vec3(.32,.897,.972);
    float z=dot(pos-bowl,V);
    color=mix(color,vec3(.0,.221,.313),clamp(.083-.0191*z,0.,.36));
    color*=.78+.35*randomAt(pos.xy*33.);
    if(mode.z>8.55){
      float s=texture2D(rough,pos.xz*.0934+pos.y*.1178).r;
      float lim=randomAt(uv*71.44);
      color*=mix(.621,1.18,.527*s+lim*.473)*(.591+.409*smoothstep(-11.,-6.38,pos.y-bowl.y));
    }
    color+=tint*mode.w;
  #elif defined(GLOBE)
    float cosTheta=clamp1(dot(N,V));
    vec3 R=waterGlass(V,cosTheta);
    float grazing=1.-cosTheta;
    float fleck=randomAt(normalW.xy*213.);
    float curved=pow(grazing,2.);
    alpha=clamp(.083+curved*.71+.118*max(0.,fleck-.814),.0,.91);
    color=(R+.011*vec3(.199,.53,.86))/alpha;
  #else
    // The back face is not a mirror. Follow the ray from the real
    // entrance point to the back of the water column.
    vec3 s=(cameraPosition-bowl)/glassR;
    float d=dot(s,V);
    vec3 p=s-V*(d-sqrt(max(.0,1.+d*d-dot(s,s))));
    vec3 ray=refract(-V,normalize(p),.778);
    vec3 h=p-2.*dot(p,ray)*ray;
    color=waterColumn(h,clock);
    color*=.806+.303*(1.-moon);
    color=mix(color,vec3(.014,.194,.296),smoothstep(.52,.99,1.-dot(p,V))*.64);
  #endif
  gl_FragColor=vec4(max(vec3(.00001),color),alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
