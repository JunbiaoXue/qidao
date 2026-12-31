// A dark annulus, radial stroma, occluded upper rim and a double reflection
// of the water surface. Used only by the close lens to keep the small tank
// meshes light. Inputs are normalized to the diameter of the eye.
export const cornea=`
float silkLine(float d,float h,float fall){
 return 1.-smoothstep(h,h+fall,abs(d));
}
float microGrain(vec3 p) {
 vec3 q=fract(p*.1031);
 q+=dot(q,q.yxz+33.33);
 return fract((q.x+q.y)*q.z);
}
vec3 wetIris(vec2 str,vec2 gaze,float w,vec3 tint,vec3 n,float salt){
 float r=length(str);
 vec2 uv=str-gaze;
 float d=length(uv);
 float angle=atan(uv.y,uv.x);
 float ridge=sin(77.*angle+1.82*cos(32.*d+17.*angle)+40.*salt);
 float rays=.53*sin(186.*angle+3.95*cos(12.*angle)+.9*cos(42.*d))+.47*ridge;
 float grain=microGrain(floor(vec3(78.*uv.xy,29.*r)));
 float loading=clamp(.5+.41*str.y+.119*n.y,0.,1.);
 vec3 blue=vec3(.082,.172,.218);
 vec3 gold=mix(vec3(.29,.176,.08),tint,.75);
 vec3 tissue=mix(gold,blue,.081+.16*(1.-loading));
 float arc=.13*sin(7.*angle+.13*ridge);
 tissue*=.82+.23*rays+.093*grain+.13*cos(38.*d+.27*ridge)+arc;
 tissue+=vec3(.85,.827,.46)*(.16+.51*pow(.5+.5*rays,4.))*silkLine(d-w-.061,.035,.064);
 tissue+=vec3(.154,.293,.297)*silkLine(r-.786,.015,.034);
 tissue*=.64+.51*smoothstep(-.95,.12,-str.y);
 vec3 black=vec3(.008,.018,.038);
 vec3 pupil=black+vec3(.006,.024,.052)*(1.+str.y);
 vec3 c=mix(pupil,tissue,smoothstep(w-.006,w+.021,d+.006*ridge));
 c=mix(c,black+.042*n.y*blue,smoothstep(.812,.923,r+.012*ridge));
 c+=vec3(.37,.567,.674)*silkLine(r-.946,.011,.036)*(.346+.31*sin(angle));
 float flash=.142*pow(max(.0,dot(n,normalize(vec3(-.26,.51,.87)))),5.);
 float horizon=str.y-.19+str.x*str.x*.37-.075*sin(7.*str.x+salt)+.043*n.x;
 c+=vec3(.53,.79,1.)*flash*smoothstep(-.13,.05,horizon)*(1.-.46*grain);
 c+=vec3(.196,.524,.69)*silkLine(horizon,.006,.026)*.34;
 vec2 high=str-vec2(.227,.332)-gaze*.32+.042*n.xy;
 high.y+=.29*high.x;
 c+=vec3(.936,.986,1.)*(1.-smoothstep(.073,.114,length(high*vec2(.71,1.5))));
 c+=vec3(.79,.94,1.)*(1.-smoothstep(.011,.041,length(high+vec2(.172,-.018))));
 c+=vec3(.48,.87,1.)*(1.-smoothstep(.017,.057,length(str+vec2(.337,.314))));
 c+=vec3(.481,.76,1.)*.21*silkLine(r-.71,.012,.016)*smoothstep(.41,.78,-str.y);
 return c;
}
`
