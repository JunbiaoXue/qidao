import * as T from 'three'

// The aquarium's illustrative early morph. Body rings, paired eyes, fin
// junctions, jaw and yolk all have their own 3-D coordinates. They share
// the adult topology, so the same spine can animate every intermediate.
const {PI,cos,sin,sqrt,abs,max,min}=Math
const clamp=(n:number)=>min(1,max(0,n))
const h=[.012,.018,.025,.031,.037,.042,.048,.054,.062,.077,.092,.096,.086,.058,.028,.006]
const w=[.006,.011,.014,.017,.020,.023,.027,.031,.037,.045,.054,.063,.060,.036,.019,.004]
function curve(a:number[],t:number){
 const f=clamp(t)*(a.length-1),i=min(Math.floor(f),a.length-2),v=f-i
 return a[i]+v*(a[i+1]-a[i])
}
function section(t:number){
 return {height:curve(h,t),width:curve(w,t),mid:.007*sin(t*PI)+.004*t}
}
function skin(x:number,y:number){
 const {height,width,mid}=section((x+.31)/.81)
 return width*sqrt(max(0,1-((y-mid)/height)**2))
}
function newborn(part:number,u:number,v:number,z:number){
 const dir=z<0?-1:1
 switch(part){
  case 0:{
   const {height,width,mid}=section(u)
   return [u*.81-.31,mid+height*sin(2*PI*v),width*cos(2*PI*v)]
  }
  case 1:{
   const r=(v-.5)*2
   return [-.271-u*(.221-.069*abs(r)**3.2),r*(.011+.071*u)+.006*u,.004*sin(u*PI)*cos(v*PI)]
  }
  case 2:case 3:{
   const t=.004+u*(part===2?.707:.548)
   const {height,mid}=section(t)
   const crest=(.034+.035*(1-u))*sin(PI*(.29+.71*u))**.62
   const x=-.31+.81*t-v*.125*(1-u)**2
   return [x,mid+(part===2?1:-1)*(.93*height+v*crest*(part===2?1:.74)),.004*sin(PI*(v+u))]
  }
  case 4:{
   return [.234-.113*u-.022*v,-.019+(v-.5)*(.018+.054*u)-u*.028,dir*(.057+.016*v+.014*u)]
  }
  case 5:{
   return [.117-.065*u-.029*v*(1-u),-.051-.031*u-.013*v,dir*.016]
  }
  case 6:{
   // Keep both hemispheres of each eye around its actual centre.
   const r=.052
   return [.344+r*u,.029+r*v,dir*(skin(.344,.029)-.003)]
  }
  default:{
   const x=.501-.079*u,y=.006+(v-.5)*.0035-.0039*sin(PI*u)
   return [x,y,dir*(skin(x,y)+.0014)]
  }
 }
}
export function addFry(g:T.BufferGeometry,lens=false){
 const p=g.attributes.position,aux=g.attributes.aux
 const xyz=new Float32Array(p.count*3)
 // The original geometry uses a separate eye UV, so restore depth
 // from each spheroid's actual front/back limits on this species.
 let low=1,high=-1
 for(let i=0;i<p.count;i++)if(aux.getX(i)===6){
  low=min(low,abs(p.getZ(i)));high=max(high,abs(p.getZ(i)))
 }
 for(let i=0;i<p.count;i++){
  const part=aux.getX(i),z=p.getZ(i)
  const v=part===8?[p.getX(i),p.getY(i),z]:newborn(part,aux.getY(i),aux.getZ(i),z)
  if(part===6){
   const sign=z<0?-1:1
   if(lens){
    const dx=aux.getY(i),dy=aux.getZ(i)
    const out=sign*g.attributes.normal.getZ(i)>=0?1:-1
    v[2]=sign*max(.001,skin(v[0],v[1])-.001+.019*out*sqrt(max(0,1-dx*dx-dy*dy)))
   }else v[2]+=sign*.035*((abs(z)-low)/max(.0001,high-low)*2-1)
  }
  xyz.set(v,i*3)
 }
 const b=new T.BufferGeometry()
 b.setAttribute('position',new T.BufferAttribute(xyz,3))
 b.setIndex(g.index);b.computeVertexNormals()
 g.setAttribute('spawn',b.attributes.position)
 g.setAttribute('spawnNormal',b.attributes.normal)
}

export const larvalAge=(p,now:number)=>p&&p.grown>p.born?clamp((now-p.born)/(p.grown-p.born)):1
export function earlyCaption(age:number){
 return age<.19?'腹侧还有一小团琥珀色的卵黄。':age<.43?'透过身体，还能看到一节一节的肌肉。':age<.77?'头部开始着色，花纹正向尾部展开。':age<1?'尾柄变得结实，鳍条和花纹渐渐清晰。':'体侧已经显出从亲鱼继承的花纹。'
}

// Chunks are compiled only on the nursery material. Adults keep their
// existing program, vertex budget, caudal motion and contact points.
export const fryVertex=`
 attribute vec3 spawn,spawnNormal;
 uniform float fingerling,hatch;
 varying vec3 larva;
 varying float larval,seeds;
`
export const fryShape=`
 larval=1.-smoothstep(.046,.982,fingerling);
 seeds=1.-smoothstep(.028,.234,fingerling);
 larva=spawn;
 p=mix(p,spawn,larval);
 baseNormal=mix(baseNormal,spawnNormal,larval);
 if(aux.x==8.){
  vec3 centre=vec3(.115,-.051,0.);
  p=centre+(spawn-centre)*sqrt(seeds);
  p.y+=.018*(1.-seeds);
 }
`
export const fryFragment=`
 uniform float fingerling,hatch;
 varying vec3 larva;
 varying float larval,seeds;
 float cell(float d,float w,float softness){
  return 1.-smoothstep(w,w+softness,abs(d));
 }
`
export const fryColour=`
 if(part==8){
  if(seeds<.006)discard;
  // Grainy, warm yolk. A low off-axis highlight follows the camera.
  vec2 grit=larva.xy+vec2(sin(62.*larva.y+37.*larva.z),cos(69.*larva.x-59.*larva.z))*.011;
  float grain=sin(219.*grit.x+cos(66.*grit.y))*cos(194.*grit.y+sin(142.*grit.x));
  float dots=pow(abs(grain),6.);
  float rim=1.-max(.0,n.z);
  c=mix(vec3(.761,.318,.064),vec3(1.,.906,.42),.47+.43*n.y);
  c+=vec3(.30,.19,.06)*dots+.14*rim;
  c+=vec3(.82,.92,.96)*pow(max(0.,dot(n,normalize(vec3(-.32,.37,.88)))),23.);
  alpha=(.74+.16*rim)*smoothstep(0.,.20,seeds);
 }else if(part<6&&fingerling<.999){
  float stain=smoothstep(.176,.91,fingerling-.24*(.14-larva.x));
  float hide=1.-stain;
  float shine=pow(max(.0,dot(n,normalize(vec3(-.22,.51,.83)))),10.);
  float edge=pow(max(0.,1.-n.z),2.);
  vec3 pearl=mix(vec3(.397,.751,.825),vec3(.863,.986,.975),.56+.43*n.y);
  vec3 c0=pearl+.11*shine;
  if(part==0){
   float X=larva.x,Y=larva.y;
   float spine=Y-.0035-.006*cos(5.32*(X-.1));
   float back=1.-smoothstep(.153,.266,X);
   float clear=1.-smoothstep(.004,.024,pixel);
   float soft=.002+.17*pixel;
   // Alternating myotomes bend around the notochord. Dark flecks sit
   // along its upper edge and over the transparent gut.
   float tile=(X+.55*abs(spine)+.011*sin(11.*X))*45.;
   float muscles=(.5+.5*cos(6.283185*tile));
   float line=cell(spine,.0024,soft);
   float flecks=cell(fract((X+.014)*30.)-.5,.061,.15)*cell(spine-.007-.002*cos(X*79.),.001,soft);
   float spots=cell(fract(14.3*X)-.5,.024,.076)*cell(Y+.021+.036*X,.0014,soft);
   float gut=cell(length((larva.xy-vec2(.077,-.024))*vec2(.27,1.)),.014,.011);
   vec3 trunk=mix(vec3(.318,.605,.691),vec3(.995,.827,.465),gut*.75);
   trunk=mix(trunk,pearl,.29+.34*muscles*clear+.19*edge);
   trunk+=vec3(.42,.51,.46)*line+vec3(.26,.28,.31)*shine;
   trunk=mix(trunk,vec3(.051,.104,.169),max(flecks,spots)*.87*clear);
   // Iridescence over the developing gill arch and the upper skull.
   float cc=X-.241+.024*cos(24.*Y);
   vec3 face=mix(pearl,vec3(.985,.579,.283),.49+.23*sin(14.*Y)+.12*look.x);
   face+=vec3(.53,.43,.23)*shine+.14*edge;
   face=mix(face,vec3(.26,.37,.45),.56*cell(cc,.001,soft));
   face+=.24*cell(cc+.006,.0014,soft);
   vec3 skin=mix(face,trunk,back);
   float pigment=smoothstep(.036,.072,Y)*cell(fract((X+.03)*26.)-.5,.107,.21);
   skin=mix(skin,jet,.65*clear*pigment);
   c0=skin*(.88+.17*n.y)+vec3(.22,.27,.26)*edge;
   float veil=.44+.31*edge+.15*shine+.23*gut+.32*line+.24*flecks+.17*spots+.27*(1.-back);
   alpha=mix(alpha,min(1.,veil),hide);
  }else{
   float rays=.5+.5*cos(ribPhase);
   c0=pearl*(.78+.14*rays)+.19*shine;
   alpha=mix(alpha,.078+.122*rays*(1.-ribBlur)+.145*smoothstep(.81,1.,tip)+.073*(1.-tip),hide);
  }
  c=mix(c,c0,hide);
 }
 if(part==6)c=mix(c,c*vec3(.872,.992,1.)+.064,larval);
 alpha*=hatch;
`
