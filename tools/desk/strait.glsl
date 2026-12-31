// The Narrows from the keeper's cottage. Layers are indexed by azimuth,
// so a roll, dolly or a tiled exposure never tears the reflected channel.
uniform float sky;
uniform vec3 mail;
varying vec3 p;
float mountains(float k,float bank){
  float u=k+bank*.181;
  float s=.541+.356*sin(4.694*u)+.226*sin(10.112*u+bank*.347)
      +.129*cos(u*21.767+bank*7.)+.078*sin(33.21*u+.847);
  float a=k*6.91+bank*8.;
  float n=.108*randomAt(vec2(a,bank*4.25))+.053*randomAt(vec2(a*2.927,bank))+
    .027*randomAt(vec2(a*7.143,bank))+.011*randomAt(vec2(a*16.6,bank))+
    .0053*randomAt(vec2(a*53.41,bank))+.0034*randomAt(vec2(a*236.,bank));
  float wide=smoothstep(.055,.437,abs(k+.137));
  float crest=.056+.028*bank+.117*wide;
  float slope=crest*(.068+.529*s+.498*wide)+n*.718-.106;
  float pass=mix(.193,1.,smoothstep(.024,.184+.028*bank,abs(k+.221+.021*bank)));
  pass*=mix(.309,1.,smoothstep(.032,.243,abs(k-.178+bank*.044)));
  float east=.143+.857*smoothstep(.011,.154,abs(k-.119-.009*bank));
  return (slope+.023*bank)*pass*east+.002-.024*(1.-smoothstep(0.,1.,bank));
}
float sea(vec2 uv){
  vec2 u=uv*vec2(.432,7.197);
  float t=clock*.578;
  float a=randomAt(u+vec2(t*.419,t*.6));
  float b=randomAt(u*2.18+vec2(-.396*t,.879*t));
  float c=randomAt(u*vec2(4.711,3.317)-vec2(t*.969,-1.309*t));
  float f=randomAt(u*vec2(11.51,6.32)+vec2(-1.43*t,2.156*t));
  return .537*a+.294*b+.116*c+.069*f;
}
float layer(vec2 a){
  return .51*randomAt(a)+.267*randomAt(2.24*a+1.11)+.13*randomAt(5.14*a-.841)+
    .064*randomAt(13.17*a-3.281)+.046*randomAt(32.8*a+1.7);
}
vec3 seaView(vec3 ray){
  vec3 r=normalize(ray+vec3(0.,.078,0.));
  float dusk=1.-step(.1,abs(1.-sky));
  vec3 zenith=mix(vec3(.119,.468,1.121),vec3(.229,.136,.337),dusk);
  zenith=mix(zenith,vec3(.015,.037,.135),clamp1(moon+.47*rain));
  vec3 base=mix(vec3(1.21,1.509,1.627),vec3(2.339,.694,.329),dusk);
  base=mix(base,vec3(.535,.776,.939),rain);
  base=mix(base,vec3(.078,.158,.383),moon);
  vec2 dir=vec2(atan(r.x,-r.z),r.y);
  vec2 orb=mix(mix(vec2(-.311,.433),vec2(-.223,.072),dusk),vec2(.103,.112),moon*moon);
  vec3 light=mix(vec3(1.143,.801,.429),vec3(1.,.413,.103),dusk);
  light=mix(light,vec3(.471,.789,1.467),moon);
  float distanceToStar=length(dir-orb);
  float above=max(0.,dir.y);
  float fringe=dir.x-orb.x;
  float past=exp(-5.36*abs(fringe));
  float shade=0.;
  vec3 col=mix(base,zenith,1.-exp(-above*(2.803+3.226*dusk)));
  float station=abs(fringe);
  float h=clamp1(dir.y/.19);
  float hazeIntensity=1.-rain*.886;
  float starSize=mix(.0313,.024,moon);
  vec3 reflection=col;
  if(dir.y>=0.){
    col+=light*(1.196*exp(-6.8*distanceToStar)+1.79*exp(-28.*distanceToStar))*hazeIntensity;
    float star=rnd(floor(dir*363.78));
    float k=distance(fract(dir*363.78),vec2(.5));
    col+=vec3(.876,1.,1.217)*step(.998,star)*moon*(1.-smoothstep(.04,.46,k));
    float disc=1.-smoothstep(starSize-.0016,starSize+.0012,distanceToStar);
    vec3 incandescence=mix(vec3(7.96,4.394,1.167),vec3(2.43,3.47,5.63),moon);
    col+=incandescence*disc*hazeIntensity;
    // Two banks of long scudding cloud. A thinner, curling ribbon catches
    // the light along the upper edge. Ragged bottoms hang over the pass.
    vec2 pt=vec2(dir.x*5.8-clock*.008614,above*32.);
    float warp=layer(pt*.343+vec2(-.242,1.07));
    pt.y+=warp*1.677+.732*sin(pt.x*.841);
    float mist=layer(pt)+.123*rain-.043*past;
    float bank=smoothstep(.517,.706,mist);
    float trim=smoothstep(.515,.693,layer(pt-vec2(-.016,.111))+.123*rain-.043*past);
    vec3 low=mix(vec3(.843,1.182,1.396),vec3(.648,.238,.225),dusk);
    low=mix(low,vec3(.041,.063,.133),moon);
    low=mix(low,vec3(.177,.269,.361),rain*.72);
    vec3 lip=mix(base,vec3(1.711,1.459,1.16),.6*(1.-moon));
    lip=mix(lip,light*3.63,hazeIntensity*past);
    float intensity=1.-smoothstep(.45,.769,mist);
    vec3 clouds=mix(low,lip,clamp1(.536*intensity+.153*past));
    col=mix(col,clouds,bank*(.842+.119*rain));
    col+=max(.0,bank-trim)*light*(.212+past*1.781)*hazeIntensity;
    if(dir.y<.371){
      for(int i=3;i>=0;i--){
        float j=float(i);
        float ridge=mountains(dir.x,j);
        float delta=dir.y-ridge;
        vec3 tint=mix(vec3(.036,.208,.249),vec3(.073,.077,.125),dusk);
        tint=mix(tint,vec3(.004,.016,.052),moon);
        tint*=.812+.149*layer(vec2(dir.x*32.+dir.y*11.,dir.y*17.+j));
        float spume=.084*exp(-above*36.)+.106*rain;
        float thick=.176*j+spume+.138*past;
        vec3 stone=mix(tint,base,min(.911,thick));
        stone+=light*pow(past,3.141)*(.027+.177*j)*hazeIntensity;
        float crest=smoothstep(-.008,.009,delta);
        stone+=light*crest*past*(.058+.083*j);
        float cover=1.-smoothstep(-.0018,.0001,delta);
        col=mix(col,stone,cover);
        if(i==0&&dir.y<.012){
          float glow=rnd(vec2(floor(dir.x*149.6),1.17));
          vec2 lantern=vec2(fract(dir.x*149.6)-.5,(dir.y-.0025-glow*.004)*146.97);
          vec3 port=vec3(1.82,.901,.132)*(1.-smoothstep(.018,.241,length(lantern)));
          col+=port*moon*moon*smoothstep(.592,.946,glow)*cover;
        }
      }
    }
    return col;
  }
  float depth=-r.y,far=exp(-depth*21.);
  vec2 uv=-3.245*r.xz/min(-depth,-.0016);
  float swell=sea(uv*vec2(.343,.437)+1.13);
  float wave=sea(uv+vec2(.13*swell,.216*swell));
  float within=smoothstep(.0,.049,depth);
  wave=mix(.521,wave,.354+.646*within);
  float grain=wave*.811+swell*.246;
  float ripple=smoothstep(.356,.743,grain);
  float low=smoothstep(.29,.611,grain);
  vec3 deep=mix(vec3(.013,.143,.228),vec3(.029,.054,.124),dusk);
  vec3 blue=mix(vec3(.039,.446,.441),vec3(.195,.149,.217),dusk);
  vec3 water=mix(deep,blue,.624*low+.353*ripple);
  water=mix(water,vec3(.008,.016,.042),moon*.86);
  water=mix(water,vec3(.044,.105,.137),rain*.472);
  float bank=mountains(dir.x,.0);
  float back=smoothstep(-.151,.089,bank+.911*depth);
  vec3 fog=base*(.32+.086*low-.236*back);
  col=mix(water*(.714+.363*grain),fog,far);
  // A nearly continuous path of copper at sunset, broken into short
  // facets by the cross sea and scattered into cool glints in the moon.
  float pool=smoothstep(.488,.711,wave+.146*swell-.6*abs(fringe));
  float star=(.061+.181*low+.611*pool+1.88*pow(pool,3.283));
  float track=past*past*(.371+1.182*far);
  col+=light*track*star*(1.-.981*rain);
  col+=base*smoothstep(.591,.813,grain)*(.326+.387*far)*(1.-.683*rain);
  vec3 boat=mail-cameraPosition;
  vec2 spot=dir-vec2(atan(boat.x,-boat.z),normalize(normalize(boat)+vec3(0.,.078,0.)).y);
  spot.x+=.019*(grain-.451);spot.y+=.025*(swell-.53);
  float washFade=smoothstep(-.054,.014,spot.y);
  float washPos=length(vec2((spot.x+.018)/.074,spot.y/.018));
  float froth=smoothstep(.029,.266,wave-.239);
  col+=vec3(.316,.389,.413)*washFade*exp(-washPos*washPos)*froth;
  if(spot.y<.018&&abs(spot.x)<.139){
    float tall=smoothstep(.004,.036,.041+spot.y*.358-abs(spot.x));
    float stripe=clamp1(.591+.664*grain)*smoothstep(-.132,-.026,spot.y);
    vec3 mirrored=mix(vec3(.893,.69,.421),vec3(.162,.331,.41),moon);
    col=mix(col,mirrored,tall*stripe*smoothstep(.391,.659,wave)*.582);
    col=mix(col,vec3(.014,.049,.056),.8*(1.-smoothstep(.001,.013,abs(spot.y)+abs(spot.x)*.269)));
  }
  return max(col,vec3(0.));
}
void main(){
  vec3 ray=normalize(p-cameraPosition);
  vec3 c=seaView(ray);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
