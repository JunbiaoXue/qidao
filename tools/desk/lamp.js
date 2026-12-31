import {T,part,node,PI,TAU,abs,sin,cos,exp,smooth,vec,pow,sheet,shape,ink,brass,bronze,gilt,bright,iron,black,
   lip,ring,ball,drum,rod,lathe,tube,ridge} from './lathe.js';

const side=[0,0,PI/2],enamel=ink(0x006748,.171,.17,10),pale=bright(0xffeaba,-2.66);
const signPow=(v,a)=>Math.sign(v)*pow(abs(v),a);
function cover(head){
  function globe(u,v,q=1){
    const theta=u*PI/2,rot=v*TAU,r=signPow(cos(theta),.691);
    const y=signPow(sin(theta),.889);
    return vec(11.733*q*r*signPow(cos(rot),.561),8.16*y*q,6.9*q*r*signPow(sin(rot),.725))
  }
  for(const k of [1,.956]){
    const geo=sheet(21,68,(u,v)=>globe(u*.9999,v,k),{close:true,flip:k===1});
    shape(head,geo,k===1?enamel:pale)
  }
  function rim(y,q,r,m){
    const steps=72;
    const path=new T.CatmullRomCurve3(Array.from({length:steps},(_,i)=>globe(0,i/steps,q)),true);
    const g=new T.TubeGeometry(path,100,r,7,true);
    shape(head,g,m,0,y,0)
  }
  rim(.162,1,.187,brass);
  rim(-.048,.997,.145,gilt);rim(.556,1,.063,gilt);
  rim(.073,.966,.12,pale);
  const bulb=bright(0xffebb6,-5.56);
  ball(head,bulb,1.56,2.116,0,7.509,2.413,2.22,28);
  drum(head,black,-8.248,2.17,0,1.934,5.018,1.937,28,side);
  for(let j=0;j<4;j++)ring(head,brass,-5.66+j*.343,2.17,0,1.47,.186,29,6,[0,PI/2,0]);
  for(const s of [-1,1]){
    const arm=node(head,11.23*s,2.21,0,[0,0,-PI/2*s]);
    lathe(arm,brass,0,0,0,[[2.44,-.55],[2.46,.19],[2.21,.53],[1.87,.53],[1.76,.81],[1.,.89],[.77,1.11],[.61,1.97]]);
    lip(arm,gilt,0,2.219,0,1.48,.84,.14,32);
    ridge(arm,bronze,0,2.228,0,1.442,.538,32,.161,.185);
    ball(arm,brass,0,2.586,0,.88,.423,.88,18)
  }
}
export function lamp(parent){
  const base=part(parent,-60.632,0,-21.12,.472,'lamp');
  const cast=alloyGrey();
  const mount=(y1,y2,r,m=brass)=>lip(base,m,0,(y1+y2)/2,0,r,y2-y1,.082,50);
  mount(.02,.57,9.148,cast);
  lathe(base,bronze,0,0,0,[[.1,.53],[9.251,.44],[9.421,.62],[9.482,.987],[9.366,1.19],[8.914,1.413],
    [8.723,1.688],[8.117,1.834],[7.832,2.131],[6.724,2.361],[4.11,2.663],[3.159,2.843],[2.91,3.17],[2.83,3.484],
    [2.664,3.681],[.01,3.73]],56);
  for(const [r,y,d] of [[9.34,.76,.156],[8.898,1.54,.115],[8.11,1.871,.146],[7.093,2.326,.136],[3.264,2.927,.107],[2.813,3.581,.19]])
    ring(base,gilt,0,y,0,r,d,56);
  lathe(base,brass,0,0,0,[[2.63,3.66],[2.054,3.984],[1.899,4.629],[1.976,5.1],[1.817,5.317],
    [1.396,5.511],[1.346,6.791],[1.116,7.07],[.906,7.175],[.855,26.49],[1.32,26.677],[1.39,27.666],[.955,28.707],
    [.704,28.93],[.691,29.619],[.37,30.194],[0,30.351]],34);
  for(const [y,r,w] of [[4.8,2.046,.16],[6.62,1.27,.174],[7.279,1.14,.117],[26.38,1.16,.176],[27.622,1.295,.127]])
    ring(base,gilt,0,y,0,r,w);
  for(let j=0;j<14;j++){
    const q=j*TAU/14;
    rod(base,bronze,[.866*sin(q),7.43,.866*cos(q)],[.866*sin(q),26.26,.866*cos(q)],.064,.064,6)
  }
  const shaft=node(base,0,27.53,0);
  for(const k of [-1,1]){
    tube(shaft,brass,[[0,0,0],[3.71*k,.45,-.31],[8.639*k,2.276,.65],[12.733*k,5.113,2.39],[13.182*k,7.775,4.63],[13.182*k,8.939,4.63]],.49,33,11);
    ball(shaft,gilt,k*13.182,8.939,4.63,.77,1.412,1.38);
    lathe(shaft,brass,k*3.248,.378,-.163,[[.561,-.421],[.817,-.316],[.816,.316],[.624,.437]],26,[0,0,-1.411*k])
  }
  const shade=node(base,0,36.469,4.63,[.326,0,0]),bell=node(shade,0,-2.21,0);
  cover(bell);
  tension(base);
  const point=base.localToWorld(vec(0,34.19,4.75));
  parent.userData.shop.u.lampAt.value.copy(point);
  const cord=part(base,8.447,34.796,5.02);
  drum(cord,bronze,0,-5.72,0,.044,11.48,.044,7);
  for(let j=0;j<30;j++)ball(cord,gilt,0,-j*.371,0,.133,.133,.133,7);
  lip(cord,brass,0,-11.242,0,.395,.658,.055,14);
  lathe(cord,brass,0,-13.532,0,[[0,.04],[.344,.147],[.564,.457],[.574,.927],[.29,1.442],[.175,2.255]],19);
  ring(cord,gilt,0,-12.866,0,.569,.081,23);
  const tip=part(cord,0,-12.34,0);
  return {base,tip,step(t,pull=9){
    const q=pull>=0?exp(-pull*1.6):0;
    const drop=q*sin(pull*9);
    cord.position.y=34.796-2.46*smooth(-.021,.211,pull)*(1-smooth(.2,.552,pull))+.46*drop;
    cord.rotation.z=q*.326*sin(pull*8.22)+.0277*sin(t*1.93);
    cord.rotation.x=q*.145*cos(pull*7.13)+.025*sin(t*1.6)
  }}
}
function alloyGrey(){return ink(0x413223,.498,.531)}
function tension(base){
  const end=node(base,-.021,.727,-9.196);
  tube(end,black,[[0,0,0],[-.18,-.23,-2.44],[-2.916,-.35,-5.471],[-3.19,-.49,-8.57],[-8.78,-.51,-11.57],[-15,-.51,-11.61]],.197,25);
  lip(end,iron,0,0,0,.593,1.416,.14,17,[PI/2,0,0]);
}
