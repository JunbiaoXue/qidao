import {T,PI,sin,cos,random,shape,box,node,part,ring,drum,ball,timber,cloth,alloy,brass,gilt,walnut,rosewood,
   jet,screw,vec} from './lathe.js';
import air from './strait.glsl';
import {light} from './light.js';
import {seaward} from './narrows.js';

const fir=timber(0xa66942),ash=timber(0x895430),paint=timber(0x24504b),palm=timber(0x26504b,1),
  trim=timber(0xe3c59c),teak=timber(0x693520),sea=timber(0x193b3b);
export const plain=/* glsl */`
  varying vec3 p;
  void main(){
    vec4 w=modelMatrix*vec4(position,1.);
    p=w.xyz;
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`;
export function cabinet(parent){
  const room=part(parent),shop=room.userData.shop;
  const mail={value:vec()};
  const harbor=seaward(room,mail);
  const outside=shape(room,new T.SphereGeometry(1204,24,16),shop.make({mail},plain,air,{side:T.BackSide,depthWrite:false}));
  outside.frustumCulled=false;outside.renderOrder=540;
  const rng=random(192);
  // Inset writing slope, three hand-sized drawers, solid raised edges.
  box(room,walnut,0,-5.741,1.3,157,6.645,84.13,.36);
  box(room,jet,0,-8.931,1.3,157.43,.35,84.54,.145);
  box(room,teak,0,-7.831,1.1,158.24,1.782,85.73,.27);
  box(room,fir,0,-2.858,1.1,161,.79,88.21,.34);
  box(room,rosewood,0,-2.234,1.4,160.645,.703,87.626,.159);
  for(let i=0;i<6;i++){
    const g=timber([0x955133,0x9a5835,0x9d6039,0x985635,0x9b5e3e,0x985337][i]);
    const z=(i-2.5)*14.483+1.55;
    box(room,g,0,-1.069,z,161.2,2.123,14.46,.107)
  }
  for(const k of [-1,1]){
    box(room,rosewood,0,.014,1.56+k*39.76,154,.069,.721,.022);
    box(room,gilt,0,.051,1.56+k*39.76,154,.016,.19);
    box(room,rosewood,76.46*k,.018,1.56,.693,.069,78.87);
    box(room,gilt,76.46*k,.056,1.56,.173,.016,78.87);
    if(k===1)continue;
    for(let i=0;i<4;i++)box(room,teak,0,-4.42-i*.488,43.32,157,.15,.11);
    for(let i=-1;i<=1;i++){
      const pos=i*50;
      box(room,timber(0x7e452d),pos,-14.325,41.43,49.721,11.382,3.07,.328);
      box(room,timber(0x914328),pos,-14.41,43.243,45.734,7.31,.771,.23);
      box(room,well(),pos,-14.323,43.625,42.331,5.97,.228,.153);
      box(room,timber(0x7d3921),pos,-14.242,43.743,41.877,5.532,.23,.16);
      for(const s of [-1,1]){
        const x=pos+s*9.641;
        drum(room,brass,x,-13.91,43.948,1.526,.237,1.39,24,[PI/2,0,0]);
        ball(room,gilt,x,-13.94,44.73,1.144,1.143,.921,14)
      }
    }
  }
  function well(){return alloy(0x784b2e)}
  const mat=node(room,0,.05,4.749,-.018);
  box(mat,timber(0x592719),-.53,.111,.35,104,.237,68.44,.46);
  box(mat,cloth(0x17433c),-.53,.277,.35,103.46,.191,67.842,.156);
  for(const side of [-1,1]){
    const frame=(inset,m,w)=>{
      box(mat,m,-.53,.379,.35+side*(33.41-inset),102.28-2*inset,.013,w);
      box(mat,m,-.53+side*(51.14-inset),.38,.35,w,.013,66.867-2*inset)
    };
    frame(.187,0x87603b,.12);frame(.92,0xc49358,.064);
    frame(1.21,0xb48747,.042);
    for(const s of [-1,1]){
      const corner=node(mat,-.53+side*47.61,.396,.35+s*29.928,0);
      for(let j=0;j<4;j++){
        box(corner,0xd6a457,.863*cos(j*PI/2),0,.863*sin(j*PI/2),1.16,.017,.25,0,j*PI/2)
      }
      ring(corner,0xd6a457,0,0,0,1.877,.067,22,4)
    }
  }
  for(const side of [-1,1]){
    const x=side*99.7;
    box(room,timber(0x254340,2),x,-6.49,13.32,5.71,207,246);
    box(room,sea,side*97.68,-3.45,5.3,3.64,9,214,.15);
    box(room,palm,x,26.5,-47.691,92.9,141,7.948);
    for(let i=0;i<8;i++){
      const at=side*(57.3+i*5.519);
      const hex=[0x315a51,0x295449,0x2d504c][Math.floor(3*rng())];
      box(room,timber(hex,1),at,47,-43.29,5.476,181,1.074,.093)
    }
    box(room,timber(0x875733,1),side*56.864,65,-41.687,7.953,134,4.711,.437);
    box(room,trim,side*54.425,65,-40.191,2.97,134,4.416,.26);
    box(room,timber(0xffefc1,1),side*51.269,62,-44.162,3.061,116,6.317,.171);
    for(let i=0;i<3;i++){
      box(room,trim,side*(56.834+.64*i),63,-38.472,1.02,129,1.58-i*.31,.349)
    }
  }
  box(room,paint,0,-23,-47,125,51,7);
  box(room,sea,0,2.731,-46.33,113.85,4.88,4.31,.2);
  box(room,teak,0,3.31,-44.3,126.238,1.36,15.9,.391);
  box(room,fir,0,4.741,-45.419,128.9,2.56,20.1,.394);
  box(room,trim,0,7.15,-44.3,109.68,3.186,7.91,.174);
  box(room,timber(0xf9e3bf,1),0,63.23,-45.73,3.68,116,5.61,.267);
  box(room,trim,0,63.07,-45.75,108.02,3.461,5.47,.31);
  box(room,trim,0,120.117,-44,119,3.991,8.74,.09);
  box(room,palm,0,157,-47.8,277,72,7.4);
  box(room,brass,0,12.17,-42.799,2.381,6.222,.61,.157);
  for(const y of [9.92,14.521]){
    const g=node(room,0,y,-42.492,[PI/2,0,0]);screw(g,0,0,0,.26,y)
  }
  drum(room,brass,0,12.3,-41.49,.771,2.21,.694,22,[PI/2,0,0]);
  box(room,gilt,1.6,12.3,-40.122,5.39,.895,1.181,.33);
  ball(room,brass,4.53,12.323,-40.023,.81,.797,.87);
  box(room,walnut,0,-68,26,241,9,301);
  light(room);
  return harbor
}
