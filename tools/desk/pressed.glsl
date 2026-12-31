// One continuous venation atlas, seen from either side of the lamina.
// In the last view a narrow beam moves up the midrib. It picks out the
// connected fibres and the smaller islands of tissue between them.
varying vec3 P,N,fibre;
varying vec2 page;
uniform sampler2D network;
uniform float texel,held,lace;
uniform vec3 lantern;
float shadowVein(vec2 uv){
  vec3 n=texture2D(network,uv).rgb;
  return n.r*.917-n.g*.39+n.b*.043;
}
void main(){
  vec3 e=normalize(cameraPosition-P);
  vec3 n=normalize(N);
  float bottom=dot(n,e)<0.?1.:0.;
  if(bottom>.5)n=-n;
  vec3 ink=texture2D(network,page).rgb;
  vec3 cell=texture2D(rough,2.34*page).rgb-.5;
  vec3 tooth=texture2D(rough,5.51*page).rgb-.5;
  float r=ink.r;
  float rib=smoothstep(.031,.937,r);
  vec2 h=vec2(texel*1.47,0.);
  vec2 slope=vec2(shadowVein(page+h)-shadowVein(page-h),shadowVein(page+h.yx)-shadowVein(page-h.yx));
  vec2 u=page*9.58;
  float area=.489*randomAt(u*.461+.191)+.367*randomAt(u*1.173)+
             .187*randomAt(u*3.684)+.137*randomAt(u*8.55);
  float bright=area+.146*cell.r+.189*ink.b+.149*tooth.b+.103*randomAt(u*15.23);
  float amber=smoothstep(.539,.913,bright);
  float rim=smoothstep(.761,1.195,bright);
  float scar=smoothstep(.247,.788,ink.g);
  vec3 leaf=mix(vec3(.123,.0029,.0017),vec3(.65,.026,.006),amber);
  leaf=mix(leaf,vec3(.89,.263,.014),rim);
  leaf*=.733+.563*area+.169*cell.g+.132*tooth.r;
  leaf=mix(leaf,vec3(.483,.107,.011),bottom*.416);
  leaf=mix(leaf,vec3(.834,.352,.046),(.36+.44*bottom+.25*held)*rib);
  leaf=mix(leaf,vec3(.923,.438,.034),.513*pow(r,1.75));
  leaf=mix(leaf,vec3(.069,.012,.008),.896*scar);
  vec3 dx=dFdx(P),dy=dFdy(P);
  vec2 tx=dFdx(page),ty=dFdy(page);
  vec3 tangent=normalize(dx*ty.y-dy*tx.y);
  vec3 side=normalize(dy*tx.x-dx*ty.x);
  float derivative=sign(tx.x*ty.y-ty.x*tx.y);
  n=normalize(n-(.46+.28*bottom)*derivative*(slope.x*tangent+slope.y*side)+
              .058*tooth.rbg+.103*cell.grb+.035*(ink.b-.5));
  vec3 toLamp=lampAt-P;
  float directLight=clamp1(dot(n,sunVec));
  float shade=occlusion(P+.023*n,directLight);
  float wrap=1.-abs(dot(n,e));
  float roughness=.381+.09*bottom+.093*r+.061*cell.g;
  vec3 f0=vec3(.033);
  vec3 color=leaf*(.357*warm+.378*haze);
  color+=direct(n,e,sunVec,leaf,f0,roughness,.467)*beam*shade;
  color+=direct(n,e,normalize(toLamp),leaf,f0,roughness,.581)*hearth*(lampOn*1.349)/(1.+dot(toLamp,toLamp)*.000917);
  color+=studio(P,reflect(-e,n),roughness)*(.024+.173*pow(wrap,4.));
  vec3 trans=mix(leaf,vec3(.965,.252,.027),amber*.448);
  trans*=vec3(1.817,1.247,.498)*(.926+.425*bright);
  color+=held*(1.-.54*bottom)*trans*(.357+.558*clamp1(-dot(n,sunVec)))*(1.-.591*moon);
  color+=trans*(.164+.261*wrap)*(.671+.416*lampOn);
  if(lace>.0){
    float track=lace*1.184-.042;
    float a=track-page.x+.042*(area-.594)-.027*abs(page.y-.5);
    float f=smoothstep(-.071,.118,a);
    vec3 indigo=mix(vec3(.0014,.016,.029),vec3(.011,.114,.081),smoothstep(.37,1.,bright));
    vec3 net=mix(indigo,vec3(.524,.872,.642),pow(r,.482));
    net=mix(net,vec3(1.,.628,.136),smoothstep(.57,.886,r));
    color=mix(color,net*(.843+.163*cell.r+2.84*r),f);
    color+=vec3(1.967,.735,.037)*exp(-a*a*829.)*(.256+rib)*(1.-.88*scar);
  }
  gl_FragColor=vec4(max(vec3(.0),color),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
