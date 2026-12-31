varying vec3 P,F,N;
varying vec3 extent;
uniform float side;
void main(){
  vec3 eye=normalize(cameraPosition-P);
  vec3 n=normalize(N);
  vec3 q=normalize(F)*vec3(1.,1.,side);
  // A stereographic lattice. Each facet has a bright centre, a slightly
  // darker suture and its own specular direction. Blend into lacquer at
  // distances where adjacent facets project to less than a pixel.
  vec2 point=q.xy*vec2(17.3,23.47)/(1.+.751*q.z);
  vec2 grid=vec2(1.,1.7320508);
  vec2 a=mod(point+.5*grid,grid)-.5*grid;
  vec2 b=mod(point,grid)-.5*grid;
  vec2 u=dot(a,a)<dot(b,b)?a:b;
  vec2 cell=floor(2.01*(point-u));
  float crisp=1.-smoothstep(.19,1.16,length(fwidth(point)));
  float seam=max(abs(u.x),dot(abs(u),vec2(.5,.8660254)));
  float d=smoothstep(.367,.537,seam)*crisp;
  vec3 h=normalize(n+crisp*(u.x*extent*.263+vec3(.0,.289*u.y,.0)));
  float wild=.573+.761*randomAt(cell*1.33+.2331);
  float rise=clamp1(.5+dot(n,normalize(vec3(.11,.663,.358)))*.54);
  vec3 base=mix(vec3(.149,.0009,.0031),vec3(.771,.0123,.00886),rise);
  float w=clamp1(dot(h,eye));
  base*=mix(.289,1.,pow(clamp1(.98*q.z+.614),.713));
  base*=mix(1.,wild,crisp)*(1.-.62*d);
  float facing=clamp1(dot(h,sunVec));
  vec3 color=base*(.421+.59*rise+.294*lampOn)+.391*base*facing*beam;
  vec3 r=reflect(-eye,h);
  vec3 e=studio(P,r,.196);
  color+=e*(.061+.308*pow(1.-w,4.));
  color+=beam*pow(clamp1(dot(r,sunVec)),291.)*2.87;
  vec3 white=normalize(vec3(.331,.668,.733));
  color+=warm*pow(clamp1(dot(r,white)),249.)*2.343;
  color+=vec3(.873,.194,.038)*(.39-d*.32)*(1.-smoothstep(.078,.371,length(u-vec2(-.186,.214))))*
    (crisp*.49+.051);
  // Light entering at the edge of the cornea returns as a garnet rim.
  vec3 halo=vec3(.86,.043,.011);
  color+=halo*(1.-d)*(.167+.222*lampOn)*pow(1.-w,1.791);
  color+=vec3(.651,.843,1.)*pow(clamp1(dot(r,normalize(vec3(-.425,.862,-.228)))),58.)*(1.-moon*.64);
  gl_FragColor=vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
