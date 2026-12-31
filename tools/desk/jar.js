import {T,PI,TAU,sin,cos,abs,mix,max,exp,pow,random,mesh,part,node,lip,ring,ball,box,lathe,screw,flat,sketch,
   ink,gloss,brass,gilt,bronze,edge,walnut,green,jet,well} from './lathe.js';
import {stamp,grit,star,serif,roman} from './lettering.js';
import {blown} from './crystal.js';
import {samples} from './mushrooms.js';
import {moss} from './moss.js';

function stand(root){
  const tea=gloss(0x0e3b32,.283);
  lathe(root,walnut,0,0,0,[[0,.31],[12.754,.24],[13.57,.48],[13.765,.677],[13.771,.973],[13.517,1.132],[13.249,1.255],[12.844,1.847],[12.896,3.006],
    [13.116,3.242],[13.189,3.672],[13.446,3.781],[13.538,4.028],[13.241,4.184],[11.921,4.186],[10.44,4.54],[0,4.536]],76);
  lip(root,jet,0,.256,0,12.411,.434,.134,52);
  ring(root,bronze,0,1.173,0,13.438,.098,78);
  ring(root,gilt,0,1.297,0,13.253,.086,78);
  ring(root,brass,0,3.675,0,13.135,.134,76);
  ring(root,edge,0,4.122,0,13.263,.077,74);
  lip(root,tea,0,2.213,0,13.107,1.754,.124,68);
  const marker=node(root,0,2.311,13.046,.0);
  box(marker,well,0,0,0,8.813,2.367,.614,.19);
  box(marker,brass,0,.04,.212,8.772,2.279,.299,.135);
  const tex=sketch(1024,244,(c,w,h)=>{
    c.fillStyle='#eec278';c.fillRect(0,0,w,h);
    c.beginPath();c.roundRect(17,12,w-34,h-24,27);c.lineWidth=7;
    c.strokeStyle='#503322';c.stroke();
    stamp(c,[['朽木一号',0,77,serif(87),'#45291b',14],
      ['H O U R    3 1 4',0,171,'600 54px '+roman,'#55311d',6]],w*.5,0);
    for(const s of [-1,1]){
      star(c,512+s*321,120,49,19,'#5c3523');
      star(c,512+s*321,120,17,54,'#5c3523')
    }
    grit(c,w,h,371,.374,.318)
  });
  flat(marker,root.userData.shop.print(tex,ink(0xfff2d9,.447,.469,7,.1)),0,.045,.365,8.471,2.016,[0,0,0]);
  for(const s of [-1,1]){
    const screweye=node(marker,3.674*s,0,.347,[PI/2,0,0]);
    screw(screweye,0,.037,0,.221,1.14*s,bronze)
  }
  for(let i=0;i<27;i++){
    const a=i*TAU/27;
    if(cos(a)>.897)continue;
    const p=node(root,13.063*sin(a),2.168,13.063*cos(a),a);
    ball(p,brass,0,0,0,.19,.438,.183,8,[0,0,.689]);
    box(p,brass,.807,0,-.041,1.165,.066,.277,0,.042)
  }
}
function cover(g){
  // Flat cylindrical sides above a flared lip, elliptic shoulders on top.
  const profile=[[12.234,4.135],[12.948,4.123],[13.162,4.243],[13.27,4.497],[13.24,4.718],
    [13.119,4.873],[12.843,4.957],[12.557,5.285],[12.489,5.719],[12.489,22.12]];
  for(let j=1;j<=13;j++){
    const a=j*1.511/13;
    profile.push([12.489*cos(a),22.12+10.974*sin(a)])
  }
  profile.push([0,33.139]);
  blown(g,profile,{transmission:.965,tint:0x99f4ff,order:51});
  const sky=ink(0x90d3c6,.158,.594,2,.167);
  ring(g,brass,0,4.235,0,13.141,.107,76,6);
  ring(g,sky,0,4.488,0,13.214,.084,79,7);
  ring(g,gilt,0,4.744,0,13.096,.064,78,6);
  const cap=node(g,0,32.832,0);
  lathe(cap,brass,0,0,0,[[.052,.053],[2.422,-.084],[2.695,.041],[2.642,.312],[2.386,.463],[1.694,.537],[1.491,.826],[1.36,1.106],
    [.89,1.266],[.621,1.765],[.438,2.447],[0.,2.537]],39);
  ring(cap,gilt,0,.418,0,2.227,.121,42);
  ring(cap,bronze,0,1.096,0,1.396,.148,32);
  ball(cap,green,0,3.056,0,1.881,1.813,1.869,32);
  ring(cap,gilt,0,3.098,0,1.887,.081,37);
  lip(cap,brass,0,4.718,0,.856,.312,.096,22);
  ball(cap,gilt,0,5.023,0,.396,.37,.396,15)
}
function motes(root,rows){
  const shop=root.userData.shop,thin=shop.lean,r=random(3212);
  const g=new T.InstancedBufferGeometry(),tile=new T.PlaneGeometry(2,2);
  g.index=tile.index;g.attributes=tile.attributes;
  const sprouting=rows.filter(f=>f.maturity==='散孢');
  const n=thin?286:728;
  const start=new Float32Array(n*4),dice=new Float32Array(n*4);
  for(let i=0;i<n;i++){
    const f=sprouting[i%4];
    const a=f.release(Math.floor(f.n*r()),.74+.183*r());
    start.set([a.x,a.y,a.z,f.id],4*i);
    dice.set([r(),r(),r(),r()],4*i)
  }
  g.setAttribute('at',new T.InstancedBufferAttribute(start,4));
  g.setAttribute('seed',new T.InstancedBufferAttribute(dice,4));
  g.instanceCount=n;
  const u={tap:{value:77},chosen:{value:5}};
  const m=shop.make(u,/* glsl */`
    attribute vec4 at,seed;
    uniform float clock,tap,chosen;
    varying vec2 pic;
    varying float a;
    varying vec3 dye;
    void main(){
      float near=exp(-abs(at.w-chosen)*4.);
      float forced=.317+near*.683;
      float kick=exp(-1.004*max(0.,tap));
      float t=clock*(.114+.134*seed.z);
      float age=fract(seed.x+t-.261*kick);
      float roll=5.794*seed.x+clock*seed.z;
      vec3 p=at.xyz;
      float gravity=max(1.,at.y-5.096+.331*seed.z);
      p.y-=gravity*(.68*age+.32*age*age);
      float d=age*(.54+2.17*seed.y+.779*kick);
      p.x+=d*sin(roll+sin(age*5.76))+.211*kick*forced;
      p.z+=d*cos(1.34*roll-age*4.75);
      pic=position.xy;
      dye=mix(vec3(1.,.633,.151),vec3(.352,.951,.982),step(6.5,at.w));
      float radius=(.011+.067*pow(seed.w,3.))*(.96+kick*forced*1.31);
      float twinkle=.698+.348*sin(12.79*seed.w+clock*1.491+age*4.);
      a=(.74+kick)*twinkle*smoothstep(.0,.144,age)*(1.-smoothstep(.73,.984,age));
      vec4 q=modelViewMatrix*vec4(p,1.);
      q.xy+=pic*radius;
      gl_Position=projectionMatrix*q;
    }`,/* glsl */`
    varying vec2 pic;varying float a;varying vec3 dye;
    void main(){
      float h=length(pic);
      float v=pow(max(0.,1.-h),2.);
      gl_FragColor=vec4(1.342*dye+vec3(1.5)*v,clamp(a*(1.-smoothstep(.042,.934,h)),.0,.984));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,{defines:{SHADES:1},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.FrontSide});
  const pollen=mesh(root,g,m,false);pollen.frustumCulled=false;pollen.renderOrder=67;
  return u
}
export function jar(table){
  const base=part(table,30.193,.419,-19.215,-.238,'fungi');
  stand(base);
  const lid=part(base);
  cover(lid);
  const soil=part(base);
  moss(soil);
  const mushrooms=samples(soil);
  const dust=motes(soil,mushrooms);
  return {base,soil,lid,mushrooms,step(t,air=0,turn=0,spores=88,cap=5){
    lid.position.y=air*37.24;
    soil.rotation.y=turn;
    dust.tap.value=spores;
    dust.chosen.value=cap
  }}
}
