// Solve Snell's law on a spherical surface in the plane of the eye,
// specimen and centre. Compression near the rim keeps a single image.
// Distances in units of the radius. h is the ray's impact parameter.
uniform vec3 bowl;
uniform float glassR;
vec4 aquarium(vec3 world){
  vec3 m=(cameraPosition-bowl)/glassR,p=(world-bowl)/glassR;
  float d=max(1.04,length(m));
  vec3 e=m/d;
  float z=dot(p,e);
  vec3 r=p-z*e;
  float x=length(r);
  float eta=.778;
  float a=0.,b=.981;
  float h=clamp(x/(eta+z*(1.-eta-1./d)),.0,.951);
  for(int j=0;j<5;j++){
    float impact=h/d,k=eta*h;
    float g=asin(impact)+asin(k)-asin(h);
    float sa=sin(g),ca=cos(g);
    float slope=inversesqrt(d*d-h*h)+eta*inversesqrt(1.-k*k)-inversesqrt(1.-h*h);
    float v=k-x*ca-z*sa;
    float deriv=eta+slope*(x*sa-z*ca);
    if(abs(v)<.0000012)break;
    if(v<0.)a=h;else b=h;
    float nh=h-v/max(.025,deriv);
    h=(nh>=a&&nh<=b)?nh:.5*(a+b);
  }
  // Interpolate depth along the chord, too. Keeping the original Z after
  // magnification clips rear fronds against the far side of the glass.
  float k=eta*h,ca=sqrt(1.-h*h/(d*d));
  float g=asin(h/d)+asin(k)-asin(h);
  float travel=clamp((x*sin(g)-z*cos(g))*inversesqrt(1.-k*k),-.998,.998);
  float depth=h*h/d-travel*ca*sqrt(1.-h*h);
  float scale=h*(d-depth)/(d*ca);
  vec3 q=bowl+glassR*(depth*e+r*(scale/max(x,.000001)));
  return projectionMatrix*viewMatrix*vec4(q,1.);
}
