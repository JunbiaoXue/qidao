varying vec3 pos,fibre,N;
uniform float callow,landed;
#ifdef PRINT
  uniform sampler2D drawing;
  uniform vec4 glaze;
  uniform vec3 bleach;
  varying vec2 page;
#else
  varying vec3 paint;
  varying vec4 glaze;
#endif

#ifdef LAMINA
  uniform vec3 perch[7];
  float flyShadow(vec3 p){
    vec3 body=perch[6]-p;
    if(dot(body.xz,body.xz)>.806)return 1.;
    float height=max(.0,body.y);
    vec2 palm=(body.xz-vec2(.071,-.019))*vec2(2.849,4.728);
    float shade=.577*exp(-1.334*dot(palm,palm)-height*1.821);
    vec2 stroke=(body.xz-vec2(.183,.0)-.372*height*sunVec.xz)*vec2(3.453,6.738);
    shade+=.362*exp(-dot(stroke,stroke)-height*.84);
    for(int i=0;i<6;i++){
      vec3 tip=perch[i]-p;
      float dy=clamp(tip.y,.0,.441);
      vec2 v=tip.xz;
      float d=dot(v,v);
      float sigma=.011+dy*.204;
      shade+=.619*exp(-d/(sigma*sigma)-dy*22.)+.352*exp(-d*431.-dy*19.);
    }
    return mix(.197,1.,exp(-1.87*shade));
  }
#endif

float wood(vec2 p){
  p+=vec2(.225*randomAt(p*vec2(.336,.27)),.49*randomAt(p*vec2(.063,.186)));
  float knot=randomAt(p*vec2(.091,.41));
  float marble=randomAt(p*vec2(.0281,.7));
  vec2 board=p;
  board.y+=.334*marble+.126*knot+.02*sin(p.y*11.+p.x*.61);
  float waves=randomAt(board*vec2(.144,1.86));
  float early=randomAt(board*vec2(.195,9.51));
  float late=randomAt(board*vec2(.89,35.1));
  float ray=randomAt(board*vec2(2.13,81.2));
  float ridge=sin(board.y*18.15+6.34*early+1.98*late);
  float pore=smoothstep(.845,.955,ray);
  return .509+.34*marble+.517*waves+.217*knot+.287*early+.246*late+.098*ray+.129*ridge-.364*pore-.256;
}
void main(){
  #ifdef PRINT
    vec4 cover=texture2D(drawing,page);
    if(cover.a<.4)discard;
    #ifdef LAMINA
      vec3 c=bleach*(.745+.58*cover.b+.117*randomAt(fibre.xz*3.7));
      c=mix(c,vec3(.46,.558,.143),.726*cover.r);
      c=mix(c,vec3(.152,.053,.019),cover.g*.69);
    #else
      vec3 c=cover.rgb*bleach;
    #endif
  #else
    vec3 c=paint;
  #endif
  vec3 eye=normalize(cameraPosition-pos);
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  float r=glaze.x,m=glaze.y,mode=glaze.z,lit=glaze.w,back=0.;
  vec2 uv=fibre.xz+fibre.y*vec2(.239,.686);
  vec4 grain=texture2D(rough,uv*.0977)-.5;
  vec4 bloom=texture2D(rough,uv*.00521)-.5;
  float tooth=grain.r+.749*grain.g;
  vec3 patina=vec3(0.);
  if(mode>3.5&&mode<6.5){
    vec2 plank=mode<4.5?fibre.xz+vec2(0.,fibre.y*.61):
      mode<5.5?fibre.yx+vec2(.072,.415)*fibre.z:fibre.zx+vec2(.07,.77)*fibre.y;
    float amber=wood(plank);
    c*=vec3(.12+.784*amber,amber*.922,.94*amber*amber)+vec3(.184*tooth);
    c=max(c,vec3(0.001));
    r+=.168*grain.r+.049*bloom.r;
    n=normalize(n+vec3(.032*grain.b,.018*grain.g,.088*grain.a));
  }else if(mode>6.5&&mode<7.5){
    float scratch=smoothstep(.79,.944,randomAt(vec2(uv.x*.51,(uv.y+uv.x*.13)*92.12)));
    float grime=randomAt(uv*1.942)+.536*randomAt(uv*5.54)+.415*randomAt(uv*12.78);
    float stains=smoothstep(1.4,1.73,grime);
    r=clamp(r+.143*tooth+.034*bloom.b+.117*scratch+.203*stains,.117,.83);
    c*=vec3(.96+.23*tooth+.268*scratch)-stains*vec3(.692,.385,.084);
  }else if(mode<1.5&&mode>.5){
    c*=.998+(.082*grain.g+.098*grain.b+.033*bloom.r);
    back=.131;
  }else if(mode>1.5&&mode<2.5){
    float flaw=smoothstep(.89,.971,randomAt(uv*53.7)*.786+.239*randomAt(uv*4.15));
    c*=1.+.094*bloom.g-.741*flaw;
    n=normalize(n+.0081*bloom.gba);
  }else if(mode>2.5&&mode<3.5){
    c*=.989+tooth*.527+.144*bloom.g;
    n=normalize(n+.118*grain.bga);
  }else if(mode>7.5&&mode<8.5){
    back=.514;c*=1.+tooth*.182;
  }else if(mode>10.5&&mode<11.5){
    float spots=randomAt(uv*6.17);
    float pore=randomAt(fibre.xy*9.61);
    float a=atan(fibre.z,fibre.x);
    float rib=.071*sin(104.*a+3.6*spots+fibre.y*.1);
    float stain=smoothstep(.72,.92,.68*spots+.32*pore);
    c*=.93+.216*bloom.g+rib+.214*grain.r;
    c=mix(c,vec3(.761,.408,.193),stain*.216);
    n=normalize(n+.084*grain.rgb+.026*bloom.gbr);
    r=clamp(r-.108*grain.r+.069*spots,.251,.674);
    back=.461;
  }else if(mode>13.5&&mode<14.5){
    back=.559;
    float mottled=randomAt(uv*11.462)+.36*randomAt(uv*56.7);
    c*=.869+.311*mottled+.128*grain.g;
    n=normalize(n+.094*grain.bgr+.053*bloom.grb);
    r=clamp(.521+.12*bloom.r+.036*mottled,.326,.79);
  }else if(mode>12.5&&mode<13.5){
    float powdered=randomAt(uv*8.873);
    back=.394;
    r=max(.257,r+.057*bloom.r-.07*grain.x);
    c*=.912+.013*tooth+.11*powdered;
    n=normalize(n+.062*bloom.xyz+.031*grain.ywz);
  }else if(mode>11.5&&mode<12.5){
    c*=.971+.063*bloom.x;
    back=.236;r=.251;
  }else if(mode>14.5&&mode<15.5){
    vec4 grit=texture2D(rough,uv*.31)-.5;
    float dotting=smoothstep(.866,.976,randomAt(uv*67.87));
    c=max(vec3(.0),c*(.966+grit.r*.087-.26*dotting));
    c+=vec3(.282,.098,.037)*callow*callow;
    r=clamp(r+.136*dotting+.049*grit.g,.139,.716);
    n=normalize(n+.046*grit.rgb);
    back=.134;
  }else if(mode>15.5&&mode<16.5){
    back=.537;
    n=normalize(n+.018*grain.rgb);
    c*=1.+.044*grain.b;
  }else if(mode>16.5&&mode<17.5){
    back=.341;
    float strand=randomAt(uv*vec2(7.51,124.881));
    c*=.836+.294*strand+.169*grain.r;
    n=normalize(n+.119*grain.rgb);
  }else if(mode>8.5){
    r=clamp(r+grain.b*.231,.315,.891);
    c*=1.027+.389*tooth+.16*bloom.b;
  }
  #ifdef LAMINA
    n=normalize(n+.095*grain.arg+.036*(texture2D(rough,uv*.328).bga-.5));
    back=.463;
    r=.569+.073*cover.b+.034*tooth;
  #endif
  vec3 f0=mix(vec3(.043),c,m),albedo=c*(1.-m);
  float facing=max(.0,dot(n,sunVec)),envY=clamp1(.5+n.y*.5);
  float unlit=occlusion(pos+n*.069,facing);
  vec3 color=direct(n,eye,sunVec,albedo,f0,r,back)*beam*unlit;
  vec3 a=lampAt-pos;
  float fall=1./(1.+dot(a,a)*.00097);
  color+=direct(n,eye,normalize(a),albedo,f0,r,back)*hearth*(1.987*fall*lampOn);
  float sk=clamp1(.367+.546*dot(n,normalize(vec3(-.31,.51,-1.))));
  color+=albedo*(mix(warm*vec3(.257,.141,.096),haze*.397,envY)+sk*.222*haze+
      .114*warm+lampOn*.258*hearth*fall);
  vec3 sky=studio(pos,reflect(-eye,n),r);
  float shadow=.53+.47*unlit;
  float edge=pow(1.-clamp1(dot(n,eye)),5.);
  color+=mix(f0,max(f0,vec3(1.-r)),clamp1(edge))*sky*(1.156-.764*r)*(.83+.17*shadow);
  vec3 blue=lightAt-pos;
  float glass=clamp1(.5+.5*dot(n,normalize(blue)));
  color+=albedo*vec3(.092,.698,.857)*glass*(.697+moon*1.3)/(1.+dot(blue,blue)*.0133);
  // Turquoise ripples from the clockwork reef skate across the nearest
  // brass and the writing slope. The shadowed areas show them best.
  if(abs(pos.x)<33.&&pos.y<16.&&abs(blue.z)<36.){
    vec2 w=pos.xz*.216+pos.y*.109;
    float t=clock*.469;
    vec2 sway=vec2(randomAt(w+.326*t),randomAt(w.yx-.329*t));
    float veins=randomAt(w+sway-.207*t)-randomAt(1.124*w-sway+.153*t);
    float strips=1.-smoothstep(.004,.098,abs(veins));
    float d=length(blue.xz);
    float caustic=smoothstep(10.,15.,d)*(1.-smoothstep(13.,30.,d))*(1.-smoothstep(7.,16.,pos.y));
    color+=caustic*glass*glass*vec3(.012,.467,.657)*(albedo+.056)*(.146+strips)*(.571+.38*moon);
  }
  if(mode>12.5&&mode<13.5){
    float skin=pow(1.-clamp1(dot(n,eye)),2.142);
    color+=c*vec3(1.088,.774,.382)*(skin*.281+.391+unlit*.153)+
      vec3(.041,.005,.011)*skin;
  }
  // Occlusion from the foot of the china and the dark fruit above it.
  // This contact is visible even with diffuse light from a cloudy window.
  vec2 berry=pos.xz-vec2(-38.872,12.568);
  if(pos.y<2.938&&dot(berry,berry)<164.){
    float d=length(berry);
    float foot=1.-smoothstep(4.91,10.294,d);
    float shade=1.-smoothstep(5.535,8.461,d);
    color*=1.-(pos.y<1.201?.75*foot:.612*shade);
  }
  if(pos.z< -48.&&abs(pos.y-6.051)<.13){
    vec2 shadow=(pos.xz-vec2(-27.66,-65.771))*vec2(.119,.169);
    float dark=.47*exp(-dot(shadow,shadow));
    vec2 q=pos.xz-vec2(-29.37,-62.012);
    dark+=.579*exp(-dot(q,q)*.338);
    q=pos.xz-vec2(-31.951,-64.69);
    dark+=.579*exp(-dot(q,q)*.338);
    color*=1.-min(.913,dark)*landed;
  }
  vec3 wick=fireAt-pos;
  float radius=dot(wick,wick);
  if(radius<1032.&&pulse>.0002){
    vec3 citron=vec3(1.,.61,.092);
    float reach=1.-smoothstep(378.,1032.,radius);
    float exposure=reach*pulse*1.69/(1.+radius*.0351);
    color+=direct(n,eye,normalize(wick),albedo,f0,r,back+.291)*exposure*citron;
    color+=albedo*exposure*(.263+.657*moon)*citron;
  }
  if(mode>11.5&&mode<12.5)color+=vec3(1.,.821,.115)*pulse*9.24;
  if(lit!=.0)color+=c*(lit<0.?-lit*lampOn:lit);
  if(mode>9.5&&mode<10.5)color+=c*(.43+1.179*lampOn)*(1.08-abs(n.y));
  if(mode>2.5&&mode<3.5)color+=haze*.058*pow(1.-clamp1(dot(n,eye)),3.);
  #ifdef LAMINA
    color*=flyShadow(fibre);
  #endif
  gl_FragColor=vec4(max(vec3(0.),color),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
