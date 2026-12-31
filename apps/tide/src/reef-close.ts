import {cornea} from './cornea.ts'
// Thin layers of colour and relief at specimen scale. Positions and UVs
// belong to the moving animal, so its markings remain attached in motion.
export const deepTools=cornea+`
float grains(vec3 p){
 return microGrain(floor(p))*2.-1.;
}
float speckle(vec2 p,float r,float salt){
 vec2 a=floor(p),b=fract(p)-.5;
 float d=length(b+.41*vec2(grains(vec3(a,salt)),grains(vec3(a,16.))));
 return 1.-smoothstep(r,r+.043,d);
}
vec3 shellClose(vec3 p,float t,float yaw,float grit){
 vec2 q=vec2((p.x+.061)/.356,p.z/.272);
 q.y/=1.+.16*cos(yaw);
 float r=length(q);
 float angle=atan(q.y,q.x);
 float along=q.x+.018*cos(16.*q.y)+.036*cos(2.*angle);
 float width=.247*(1.03-.26*q.x*q.x)+.038*cos(15.71*along);
 float middle=abs(q.y)-width;
 float plate=middle>.0?1.:0.;
 float band=5.1*(atan(q.x,abs(q.y))+1.55)*.31831;
 float axial=(along+1.)*2.5;
 float segment=mix(axial,band,plate);
 float rim=fract(angle*3.659);
 vec2 cell=mix(vec2(fract(axial)-.5,q.y/(2.*width)),
  vec2(fract(band)-.5,(abs(q.y)-width)/max(.04,sqrt(max(.0,1.-q.x*q.x))-width)-.5),plate);
 if(r>.872)cell=vec2(rim-.5,(r-.932)*7.66);
 float cut=max(abs(cell.x),abs(cell.y))+.013*sin(q.y*62.)+.006*sin(q.x*51.);
 float seam=max(cut,.50-10.*abs(r-.872));
 float age=mix(length(cell),cut,.27);
 float streak=.58*sin(126.*age+2.33*cos(angle*9.+29.*r))+.42*cos(76.*cut+.583*sin(41.*age));
 vec3 pale=vec3(.93,.699,.315),dark=vec3(.139,.131,.054);
 float palette=.284+.142*cos(3.21*floor(segment))+.229*age+.12*streak+.052*grit;
 vec3 col=mix(dark,pale,palette);
 col+=vec3(.176,.117,.047)*silkLine(cut-.448,.009,.035);
 col=mix(col,vec3(.115,.144,.066),smoothstep(.446,.49,seam));
 col+=vec3(.27,.153,.071)*silkLine(seam-.46,.005,.016);
 col=mix(col,vec3(.895,.779,.532),smoothstep(.892,.996,t)*(.854+.086*cos(yaw*23.)));
 return col;
}
vec3 starPlate(vec3 col,vec3 p,float grit){
 vec2 b=vec2(length(p.xy),atan(p.y,p.x));
 float ridge=abs(sin((b.y-.1)*2.5))*b.x;
 float dotLine=length(vec2(fract(b.x*34.)-.5,ridge*18.));
 float spine=(1.-smoothstep(.018,.048,ridge))*(.73+.27*sin(b.x*82.));
 col*=.828+.138*spine+.035*grit;
 col+=vec3(.339,.246,.199)*(1.-smoothstep(.196,.318,dotLine));
 col+=vec3(.86,.459,.293)*speckle(p.xy*85.,.139,15.)*.47;
 col+=vec3(.32,.156,.085)*exp(-377.*dot(p.xy,p.xy));
 return col;
}
`
export const deepColour=`
 float grit=grains(P*548.);
 vec2 surface=vec2(P.x+.23*P.z,P.y-.347*P.z);
 float wave=sin(123.*q.x+13.*q.y)*cos(144.*q.y+1.67*sin(41.*q.x));
 float gloss=pow(max(.0,dot(n,normalize(vec3(.235,.41,.928)))),17.);
 if(m==19){
  c=wetIris(A.yz,vec2(.03+.07*cos(.9*t),.041*sin(t*1.5)),kind==9?.63:.708,vec3(.963,.628,.219),n,seed);
  gl_FragColor=vec4(c*vec3(daylight,.7*daylight+.3,.57*daylight+.43),1.);
  return;
 }
 if(m==23){
  vec2 at=A.yz;
  float r=length(at);
  vec2 iris=at-vec2(.045*sin(t),.068);
  float pupil=length(vec2(iris.x,iris.y*(2.91+.14*cos(t*2.))));
  float ridges=cos(74.*atan(iris.y,iris.x)+.84*sin(27.*r));
  vec3 dark=vec3(.028,.014,.029);
  c=mix(vec3(.621,.278,.061),vec3(.982,.803,.487),.49+.059*grit+.17*ridges-.453*at.y);
  c=mix(c,dark,smoothstep(.809,.956,r));
  c=mix(c,dark,1.-smoothstep(.707,.814,pupil));
  c+=vec3(.189,.316,.373)*gloss+.86*(1.-smoothstep(.066,.128,length(at+vec2(.254,-.248))));
  c+=.24*silkLine(r-.804,.016,.036);
  gl_FragColor=vec4(c*vec3(daylight,.7*daylight+.3,.57*daylight+.43),1.);
  return;
 }
 if(m==20)c=vec3(.049,.069,.037);
 if(kind==9){
  if(m==1){
   c=shellClose(P,v,6.283*u,grit);
   c+=vec3(.175,.206,.197)*gloss;
  }else if(m==4||m==5||m==3){
   bool face=m==3;
   vec2 at=(face?vec2(P.x-.019*sin(P.z*8.),P.y-.36*P.z):P.xz);
   float hex=scute(at*(face?31.:37.)+.067*cos(104.*at.yx)+.14*sin(61.*at));
   vec3 shell=mix(vec3(.177,.241,.116),vec3(.415,.454,.201),.43+.236*w+.136*wave+.054*grit+.16*hex);
   shell=mix(shell,vec3(1.,.883,.597),smoothstep(.794,.962,hex)*.84);
   if(face){
    float Y=P.y-.018*sin(21.*P.x);
    float folds=cos((P.x+.042*sin(21.*P.y))*193.);
    shell*=1.-.083*folds*(1.-smoothstep(.236,.364,P.x));
    shell=mix(vec3(.926,.831,.539),shell,smoothstep(-.06,.034,Y));
    vec2 p=vec2(P.x-.461,P.y-.077);
    float socket=length(p);
    shell*=1.-.29*silkLine(socket-.022,.002,.013);
    shell+=.183*silkLine(socket-.032,.0012,.006)*step(.01,p.y);
   }
   c=shell+.075*gloss;
  }else if(m==0){
   c*=.95+.063*w+.021*grit;
  }
 }else if(kind==10&&m==1){
  vec2 wrap=P.xz+.0023*cos(P.zx*137.);
  float sparkle=speckle(wrap*78.,.157,37.);
  if(P.y<-.009){
   float side=abs(P.z)-.124+.037*cos(9.*P.x);
   float gills=smoothstep(.04,.067,P.x)*(1.-smoothstep(.157,.176,P.x))*silkLine(side,.002,.047);
   c*=1.-.26*gills*silkLine(fract(P.x*43.+side*side*53.)-.54,.039,.125);
   float lip=P.x-.221-1.9*P.z*P.z;
   c*=1.-.58*silkLine(lip,.003,.005)*(1.-smoothstep(.04,.056,abs(P.z)));
  }else c+=vec3(.159,.191,.131)*sparkle;
  c+=.032*grit+.081*gloss+.024*wave;
 }else if(kind==11&&m==1){
  float nicks=pow(.5+.5*cos(117.*P.y+1.63*sin(24.*P.x)),6.);
  c*=.93-.187*nicks+.075*wave+.051*grit;
  c+=vec3(.48,.278,.156)*speckle(surface*77.,.126,3.);
  c+=.14*gloss;
 }else if(kind==12&&m!=2){
  float freckles=speckle(surface*89.,.114,14.);
  c*=.839+.061*grit+.129*wave+.149*freckles;
  c+=vec3(.191,.179,.142)*freckles+.073*gloss;
  if(m==22){
   c=mix(vec3(.463,.121,.123),vec3(.982,.767,.567),smoothstep(.14,.58,v));
   c+=.22*silkLine(v-.74,.045,.114);
   c*=1.-.156*smoothstep(.81,.999,v);
  }
 }else if(kind==13||kind==14){
  if(m==9){
   float lines=cos(106.*(q.x+.101*sin(17.*q.y)));
   c*=.947+.077*lines+.043*grit;
   c+=.141*gloss;
  }else if(m!=2){
   float saddle=cos((P.x+.018*sin(P.y*41.))*86.);
   c*=.921+.079*saddle+.064*wave;
   c+=vec3(.399,.237,.175)*speckle(surface*97.,.153,4.);
   c+=.217*gloss;
  }
 }else if(kind==15)c=starPlate(c,P,grit);
 else if(kind==16&&m==12){
  float dots=speckle(vec2(v*8.,u*32.),.096,6.);
  c+=.218*dots+.143*gloss+.053*grit;
  c*=.644+.356*smoothstep(.06,.608,u);
  c+=vec3(.163,.223,.131)*silkLine(u-.849,.004,.027);
 }
 if(m!=2){
  c*=.981+.026*grit;
  c+=vec3(.169,.214,.251)*pow(1.-abs(n.z),3.);
 }
`
