uniform mat4 basisRoom;
uniform vec4 filmView;
uniform float glassAt,glassTick,drizzle,paneLight,paneNight,veil;
uniform sampler2D wipe;

float mica(vec2 p){
  vec2 k=floor(p),s=fract(p);s*=s*(3.-2.*s);
  float a=mix(noise(k),noise(k+vec2(1.,0.)),s.x);
  float b=mix(noise(k+vec2(0.,1.)),noise(k+1.),s.x);
  return mix(a,b,s.y);
}
vec4 bead(vec2 delta,vec2 scale,float radius,float smear,float aa){
  vec2 q=delta/scale/max(.0021,radius);
  float r2=dot(q,q),r=sqrt(r2);
  if(r>1.61)return vec4(0.);
  float field=1.-smoothstep(1.-aa,1.+aa,r);
  float high=exp(-24.34*((q.x+.39)*(q.x+.39)+(q.y-.404)*(q.y-.404)));
  float heart=exp(-7.4*((q.x-.21)*(q.x-.21)+(q.y+.671)*(q.y+.671)));
  float albedo=.913*high+.337*heart-.233*smoothstep(.611,.957,r);
  albedo-=.066+.148*max(0.,q.y);
  vec2 offset=q*vec2(1.,.713)*(.77+.23*r);
  return vec4(offset,albedo,1.)*field*smear;
}
vec4 stipple(vec2 pane,float pitch,float light,float t,float aa){
  vec2 s=pane/pitch;
  vec2 cell=floor(s),k=fract(s);
  float dry=noise(cell+17.33);
  if(dry<.243)return vec4(0.);
  float size=noise(cell+57.04);
  float age=fract(t*(.048+.115*dry)+size);
  float film=smoothstep(.0,.051,age)*(1.-smoothstep(.746,1.,age));
  vec2 center=.18+.631*vec2(noise(cell+19.163),noise(cell+43.67));
  vec2 u=k-center;
  float r=(.039+.069*size*size+.023*dry)*(.769+.257*age);
  u.x+=u.y*.197*cos(dry*23.41);
  return bead(u,vec2(1.,1.13+.221*age),r,light*film,aa);
}
vec4 runner(vec2 p,float t,float aa){
  // Alternate a slow build-up with a very brief slide. Leave behind a
  // chain of small droplets along the exact same winding path.
  vec2 q=p+vec2(.068*sin(p.y*3.041)+.113*cos(p.y*1.058)+.197*sin(p.y*.52),0.);
  vec2 pitch=vec2(6.424,19.341);
  float lane=floor(q.x/pitch.x);
  float h=noise(vec2(lane,117.));
  float phase=t*(.116+.311*h)+h*8.35;
  float stepwise=floor(phase)+.81*smoothstep(.343,.651,fract(phase))+.19*fract(phase);
  q.y+=stepwise*2.7+6.19*t+142.69*h;
  vec2 cell=floor(q/pitch);
  vec2 st=(fract(q/pitch)-.5)*pitch;
  float n=noise(cell+39.133);
  float r=.054+.239*n;
  st.x+=1.847*(n-.437);
  float frac=smoothstep(.061,.33,n);
  vec4 w=bead(st,vec2(.939,1.33),r,frac,aa);
  if(st.y>.0&&st.y<8.7&&abs(st.x)<.273){
    float tail=(1.-smoothstep(0.,8.7,st.y))*(1.-smoothstep(.0,r*.866,abs(st.x)));
    vec2 trail=vec2(st.x,fract(p.y*1.267+n*3.31)-.5);
    w+=bead(trail,vec2(.81,1.322),r*(.288+.212*noise(floor(p+19.72))),.613*tail,aa+.17);
    w.b-=.059*tail;
    w.a+=.238*tail;
  }
  return w;
}
vec3 windowpane(vec3 col,vec3 point,inout float blur){
  vec3 origin=basisRoom[3].xyz;
  vec3 dir=mat3(basisRoom)*vec3((v*2.-1.+filmView.zw)*filmView.xy,-1.);
  if(dir.z>=-.0001||origin.z<=glassAt)return col;
  float depth=(glassAt-origin.z)/dir.z;
  if(depth+.043>=-point.z)return col;
  vec2 spot=origin.xy+dir.xy*depth;
  if(abs(spot.x)>49.73||spot.y<8.67||spot.y>117.988||abs(spot.x)<1.841||abs(spot.y-63.07)<1.746)return col;
  float t=glassTick;
  float shift=depth-plane;
  float df=clamp(max(0.,abs(shift)-stopWidth)/max(.168,.53*plane+.47*depth)*aperture,.0,1.);
  float windowBlur=sign(shift)*df;
  float screenWidth=2.*filmView.x*depth;
  float aa=clamp(pixel.x*screenWidth*4.173,.116,.637);
  // A cool sheen along the edges and a weak reflected band of lamplight.
  float edge=min(min(49.73-abs(spot.x),abs(spot.x)-1.85),min(abs(spot.y-63.07)-1.76,spot.y-8.66));
  float film=mica(spot*.133);
  float glint=pow(clamp(1.-abs(dot(normalize(dir),vec3(.436,-.213,-.874))-.669),.0,1.),12.);
  float glow=exp(-max(0.,edge)*.943);
  col+=vec3(.019,.041,.046)*(.177+.561*glow)*film;
  col+=vec3(.119,.059,.021)*glint*pow(film,3.)*paneLight;
  if(drizzle>.001){
    float oblique=spot.x+spot.y*.123;
    vec2 wind=vec2(oblique,spot.y+t*52.44);
    float down=noise(floor(wind*vec2(1.373,.241)));
    float strand=fract(wind.x*1.373);
    float curtain=smoothstep(.929,1.,down)*(1.-smoothstep(.011,.147,abs(strand-.541)));
    float slope=sin(3.14159*fract(wind.y*.241));
    col+=vec3(.173,.184,.213)*curtain*slope;
    vec4 wet=stipple(spot,1.632,.812,t,aa)+stipple(spot+.314,.951,.677,t*1.223,aa+.132);
    wet+=stipple(spot-.144,2.722,.934,t*.676,aa*.716);
    wet+=runner(spot,t,aa);
    if(wet.a>.007){
      float amountLeft=min(1.,wet.a);
      float amount=amountLeft*(1.-.716*df);
      vec2 refractUV=v-clamp(wet.xy*min(.099,1.998/screenWidth),vec2(-.024),vec2(.024))/scan.zw;
      vec3 refracted=texture2D(image,refractUV).rgb;
      if(distanceAt(refractUV)<depth-.371)refracted=col;
      float spec=clamp(wet.b,-.633,1.867);
      vec3 bubbleColor=refracted*(.849+.451*spec)+vec3(.894,.958,1.)*max(0.,spec)*1.198;
      bubbleColor*=1.+.867*min(0.,spec);
      col=mix(col,bubbleColor,.824*amount);
      blur=mix(blur,windowBlur,amount);
    }
  }
  if(veil>.0001){
    vec2 ink=(spot-vec2(-53.,7.))/vec2(106.,113.);
    float writing=texture2D(wipe,vec2(ink.x,1.-ink.y)).r;
    float grit=mica(spot*7.971);
    float surface=veil*(1.-writing)*(.773+.119*film+.136*grit);
    vec3 ice=mix(vec3(.454,.511,.578),vec3(.013,.061,.103),paneNight);
    vec3 amber=vec3(.407,.271,.156)*paneLight;
    ice+=amber*(.167+.619*glint)+vec3(.029,.036,.046)*grit;
    col=mix(col,ice,clamp(surface,.0,.973));
    col+=.154*vec3(1.,.976,.811)*veil*writing*(1.-writing);
    blur=mix(blur,windowBlur,surface);
  }
  return col;
}
