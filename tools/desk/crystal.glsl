varying vec3 N,P,local;
uniform vec3 tint;
uniform float clarity,gleam,blur;
void main(){
  vec3 V=normalize(cameraPosition-P),n=normalize(N);
  #if INNER==1
    n=-n;
  #endif
  float f=clamp1(dot(V,n)),g=1.-f;
  vec2 uv=vec2(local.x+local.z*.261,local.y);
  float amber=randomAt(uv*vec2(.497,12.84));
  float rind=randomAt(uv*.523);
  n=normalize(n+vec3(.0073*(amber-.5),.004*(rind-.5),.008*(rind-.5)));
  vec3 R=reflect(-V,n);
  vec3 sky=studio(P,R,blur);
  float rim=pow(g,4.34);
  vec3 gleamColor=sky*(.032+.536*rim)+tint*(.004+.074*g*g);
  float gild=pow(clamp1(dot(R,sunVec)),448.);
  gleamColor+=gild*beam*(1.793+rim);
  float stripe=clamp1(1.-abs(n.x+.43+.03*n.y+.021*n.z));
  float streak=pow(stripe,55.);
  float area=smoothstep(.05,.71,n.z)*smoothstep(12.,29.,local.y);
  gleamColor+=vec3(.79,.94,.98)*streak*(.124+.144*(1.-moon))*area;
  float scratch=smoothstep(.32,.78,g)*smoothstep(.853,.945,randomAt(uv*61.2));
  float scrape=smoothstep(.532,.88,amber)*smoothstep(.711,.95,rind);
  gleamColor+=tint*(.54*rim+.073*scratch+.051*scrape);
  gleamColor+=vec3(1.,.717,.162)*gleam*(.029+.241*rim);
  float alpha=clamp(1.-clarity+.661*rim+.02*scrape+scratch*.09,.025,.906);
  #if INNER==1
    alpha*=.54;
    gleamColor*=.426;
  #endif
  gl_FragColor=vec4(gleamColor/max(alpha,.01),alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
