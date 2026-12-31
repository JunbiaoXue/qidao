import {T,PI,TAU,sin,cos,vec,part,node,shape,box,lip,lathe,drum,ring,ball,tube,flat,ridge,screw,sketch,brass,
   bronze,gilt,well,steel,jet,green,bone,iron,alloy,ink,bright} from './lathe.js';
import {stamp,roman,serif,star,fountain,grit,enamel} from './lettering.js';
import {ocular} from './sight.js';

const shin=ink(0x09242a,.218,.37,2),beetle=ink(0x0c3536,.222,.427,2);
const onyx=ink(0x091217,.203,.427,2),metal=alloy(0xda9949,.287,.741);
const side=[0,0,PI/2],across=[0,PI/2,0];
const stageY=11.621,axis=2.564,tilt=.224,hinge=[0,8.163,-5.265];

function cast(g,m,profile,x,y,z,depth,bevel=.124,flat=false){
  const geo=new T.ExtrudeGeometry(profile,{depth:depth-2*bevel,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:11,steps:1});
  if(flat)shape(g,geo,m,x,y+depth*.5-bevel,z,[PI/2,0,0]);
  else shape(g,geo,m,x+depth*.5-bevel,y,z,[0,-PI/2,0])
}
function shoe(){
  const p=new T.Shape();
  p.moveTo(-1.783,-9.717);
  p.bezierCurveTo(-6.172,-9.607,-7.734,-6.75,-7.783,-3.114);
  p.lineTo(-8.674,6.26);
  p.bezierCurveTo(-8.987,10.604,-4.516,10.633,-4.561,6.252);
  p.lineTo(-4.652,-.307);
  p.bezierCurveTo(-4.546,-5.342,4.546,-5.342,4.652,-.307);
  p.lineTo(4.561,6.252);
  p.bezierCurveTo(4.516,10.633,8.987,10.604,8.674,6.26);
  p.lineTo(7.783,-3.114);
  p.bezierCurveTo(7.734,-6.75,6.172,-9.607,1.783,-9.717);
  p.lineTo(-1.783,-9.717);
  return p
}
function cam(root,x,y,z,sign,r=1.875){
  const g=node(root,sign*x,y,z,[0,0,-sign*PI/2]);g.scale.setScalar(r);
  lathe(g,metal,0,0,0,[[.324,-.432],[.48,.01],[.932,.117],[1,.211],[1,.472],[.925,.541],[.767,.569],[.612,.61],[0,.613]],28);
  ridge(g,gilt,0,.333,0,1.001,.26,36,.064,.074);
  ring(g,gilt,0,.54,0,.796,.047,32,6);
  lip(g,onyx,0,.622,0,.592,.124,.05,22);
  screw(g,0,.698,0,.272,1.117*sign,gilt)
}
function footing(base){
  const profile=shoe();
  cast(base,shin,profile,0,1.159,0,1.822,.183,true);
  cast(base,brass,profile,0,.643,0,.119,.032,true);
  for(const s of [-1,1]){
    lip(base,jet,6.601*s,.177,6.704,1.759,.282,.063,17);
    screw(base,6.595*s,2.109,7.327,.373,1.356*s,gilt);
    const trim=[[6.61,2.058,8.719],[8.127,2.058,7.865],[8.172,2.058,5.71],[7.766,2.058,.46],
      [7.132,2.058,-4.477],[6.387,2.058,-6.841],[4.617,2.058,-8.362],[1.741,2.058,-9.033],[0,2.058,-9.05]];
    tube(base,metal,trim.map(([x,y,z])=>[x*s,y,z]),.055,30,5);
    const rib=new T.Shape();
    rib.moveTo(-8.66,2.009);rib.lineTo(-2.403,2.009);
    rib.quadraticCurveTo(-3.288,4.401,-3.012,8.16);
    rib.bezierCurveTo(-3.027,10.964,-7.853,11.27,-7.747,8.044);
    rib.quadraticCurveTo(-7.441,4.524,-8.66,2.009);
    cast(base,beetle,rib,2.935*s,0,0,2.22,.21);
    cam(base,4.012,hinge[1],hinge[2],s,1.851);
    box(base,metal,2.944*s,2.413,-5.444,2.595,.552,5.472,.231);
    tube(base,metal,[[4.049*s,2.64,-3.665],[4.061*s,5.437,-3.719],[4.06*s,7.347,-3.761]],.067,10,6)
  }
  lip(base,jet,0,.193,-7.21,1.725,.273,.063,17);
  drum(base,iron,...hinge,1.876,8.636,1.876,29,side)
}
function bow(g){
  const p=new T.Shape();
  p.moveTo(-3.327,7.58);
  p.bezierCurveTo(-3.52,5.241,-7.143,5.461,-7.278,7.823);
  p.bezierCurveTo(-8.195,13.043,-12.819,14.649,-12.422,19.005);
  p.bezierCurveTo(-11.887,24.774,-7.342,26.367,-1.756,26.82);
  p.lineTo(-1.207,21.613);
  p.bezierCurveTo(-6.077,21.738,-8.218,20.101,-7.919,17.087);
  p.bezierCurveTo(-7.694,14.633,-3.774,13.022,-3.327,7.58);
  cast(g,beetle,p,0,0,0,3.431,.238);
  for(const s of [-1,1]){
    const q=[[8.59,-5.213],[12.61,-7.647],[17.081,-10.284],[20.438,-9.594],[22.718,-7.551],[23.721,-5.315],[24.28,-2.675]];
    tube(g,metal,q.map(([y,z])=>[s*1.722,y,z]),.168,34,7);
    tube(g,gilt,q.map(([y,z])=>[s*1.736,y+.69,z-.735]),.061,34,5);
    const disk=node(g,0,17.72,-10.367,[0,0,-s*PI/2]);
    lip(disk,brass,0,1.629,0,1.284,.382,.123,32);
    ring(disk,gilt,0,1.832,0,1.193,.071,32,5);
    screw(disk,0,1.876,0,.678,.86,bronze)
  }
  box(g,metal,0,23.522,-2.392,5.637,6.827,3.417,.427);
  ring(g,gilt,0,23.528,-2.392,1.865,.105,38,6,across);
  box(g,green,0,23.588,-.713,5.156,6.406,1.716,.183);
  box(g,gilt,0,23.511,.059,4.907,6.054,.561,.13);
  lip(g,brass,0,27.009,-3.554,1.466,1.198,.202,26);
  lip(g,well,0,28.347,-3.554,.541,1.626,.179,20);
  lip(g,metal,0,28.773,-3.554,1.19,.867,.152,32);
  ridge(g,gilt,0,28.751,-3.554,1.191,.618,32,.125,.105);
  screw(g,0,29.213,-3.554,.489);
  const spinner=part(g,0,23.451,-2.623);
  drum(spinner,iron,0,0,0,.77,11.56,.77,22,side);
  for(const s of [-1,1]){
    lip(spinner,shin,s*3.498,0,0,1.33,1.848,.233,19,side);
    lip(spinner,gilt,s*4.432,0,0,1.177,.39,.118,25,side);
    cam(spinner,5.413,0,0,s,3.191);
    cam(spinner,7.165,0,0,s,1.344)
  }
  return spinner
}
function mount(g){
  const frame=new T.Shape();
  frame.moveTo(-7.537,-6.385);frame.lineTo(7.537,-6.385);
  frame.lineTo(7.537,5.669);frame.lineTo(-7.537,5.669);frame.lineTo(-7.537,-6.385);
  const hole=new T.Path();hole.absarc(0,0,2.126,0,TAU,false);frame.holes.push(hole);
  box(g,shin,0,10.576,-3.115,4.556,2.534,7.533,.363);
  cast(g,onyx,frame,0,stageY-.55,axis,1.087,.166,true);
  cast(g,metal,frame,0,stageY-.812,axis,.139,.058,true);
  for(const s of [-1,1]){
    box(g,bronze,s*6.979,stageY,axis-.383,.12,.044,10.837);
    box(g,bronze,0,stageY,axis-.383+s*5.375,14.045,.044,.12);
    screw(g,6.286*s,stageY+.017,axis+4.293,.239,.772*s,gilt)
  }
  lathe(g,metal,0,0,axis,[[1.76,8.428],[2.266,8.567],[2.421,8.677],[2.719,9.079],[2.713,9.78],[2.992,9.96],[3.017,10.776]],33);
  for(let i=0;i<3;i++)ring(g,i===1?jet:gilt,0,8.864+.524*i,axis,2.601+.171*i,.098,33,6);
  drum(g,bright(0x77e5d0,1.84),0,11.353,axis,2.056,.195,2.04,35);
  ring(g,brass,0,11.583,axis,2.194,.085);
  const amber=ink(0x204853,.174,.774,2,.23);
  const mirror=node(g,0,5.258,axis,[.459,0,0]);
  drum(mirror,metal,0,-.461,0,3.252,.739,3.46,48);
  ring(mirror,gilt,0,-.184,0,3.293,.219,46);
  lip(mirror,amber,0,-.069,0,3.117,.346,.179,48);
  ball(mirror,ink(0xa9f0ea,.164,.911,2,.47),0,.035,0,3.139,.277,3.14,32);
  for(const s of [-1,1]){
    const side=node(g,s*3.662,5.22,axis,[0,0,-s*PI/2]);
    drum(side,metal,0,0,0,.537,1.53,.54,19);
    screw(side,0,.79,0,.492,.513*s,gilt);
    tube(g,metal,[[3.848*s,5.225,axis],[3.543*s,4.72,-.156],[2.453*s,4.881,-2.328],[0,5.811,-3.932],[0,7.313,-4.264]],.221,19,8)
  }
  tube(g,gilt,[[2.61,9.444,axis],[5.576,9.432,axis+.682],[6.279,9.642,axis+1.075]],.133,9,6);
  ball(g,green,6.334,9.64,axis+1.122,.429);
  slide(g)
}

function slide(g){
  const s=node(g,0,stageY+.175,axis);
  const glass=ink(0x57918f,.184,.19,2,.31);
  box(s,glass,0,0,0,11.95,.288,4.409,.103);
  const edgeInk=ink(0xa2e7d4,.119,.607,2,.219);
  for(const d of [-1,1]){
    box(s,edgeInk,0,.124,d*2.116,11.74,.084,.112,.024);
    box(s,edgeInk,d*5.882,.126,0,.093,.088,4.163,.021);
    const latch=node(s,3.003*d,-.1,-4.381);
    drum(latch,metal,0,.048,0,.669,.388,.557,18);
    screw(latch,0,.281,0,.419,.19*d,gilt);
    const leaf=node(latch,0,.255,0,d*.069);
    box(leaf,gilt,0,0,2.151,.665,.159,4.378,.057,[-.031,0,0]);
    box(leaf,metal,0,.086,4.497,.658,.154,.83,.062,[.185,0,0]);
    box(leaf,gilt,0,.144,5.315,.652,.157,.987,.056,[-.317,0,0]);
    ball(leaf,brass,0,.319,5.842,.337,.154,.394,16)
  }
  const dot=bright(0x4bc7be,1.26);
  drum(s,dot,0,.142,0,1.791,.023,1.785,42);
  ring(s,edgeInk,0,.194,0,1.803,.038,43,6);
  ball(s,ink(0x1c706e,.136,.312,2,.391),0,.16,0,1.316,.241,1.322,34);
  ring(s,bright(0xaffff7,.98),0,.219,0,1.211,.029,43,6);
  for(let i=0;i<9;i++){
    const x=1.47*cos(i*TAU/9),z=1.45*sin(i*TAU/9);
    ball(s,bright(0xb9fff7,.992),x,.165,z,.061,.047,.092,9)
  }
  const letter=sketch(320,512,(c,w,h)=>{
    c.fillStyle='#ffefc9';c.fillRect(0,0,w,h);
    c.strokeStyle='#a83219';c.lineWidth=5;
    c.strokeRect(9,13,w-18,h-26);
    c.strokeRect(16,20,w-32,h-40);
    stamp(c,[['双',0,133,serif(125),'#123936'],['泉',0,279,serif(125),'#123936'],
      ['NO.  2',0,412,'bold 62px '+roman,'#a73216']],w/2,0);
    grit(c,w,h,417,.373,.177)
  });
  flat(s,g.userData.shop.print(letter),4.777,.154,0,1.725,3.106);
  box(s,bone,-4.752,.163,0,1.746,.037,3.312,.016);
  for(let i=0;i<16;i++)box(s,i===0?0xbc3725:0x391e0e,-5.322+(i%5===0?.424:.172),.187,-1.439+i*.192,i%5===0?.844:.34,.015,.024)
}
function barrel(b){
  const r=node(b,0,0,axis);
  lathe(r,metal,0,0,0,[[0,18.648],[1.96,18.684],[2.147,19.128],[2.228,20.017],[2.176,32.069],
    [2.145,33.349],[2.276,33.719],[2.122,34.044],[0,34.138]],56);
  lathe(r,metal,0,0,0,[[1.8,33.951],[1.758,36.368],[1.777,36.838],[1.993,37.451],[0,37.46]],45);
  lip(r,bronze,0,19.54,0,2.317,1.104,.141,38);
  lip(r,shin,0,20.73,0,2.282,1.13,.094,38);
  lip(r,beetle,0,31.624,0,2.221,3.633,.138,42);
  for(const [y,c,w,m] of [
    [19.103,2.375,.174,gilt],[19.938,2.343,.128,brass],[20.359,2.295,.081,gilt],[21.35,2.317,.117,gilt],
    [21.681,2.274,.076,bronze],[28.536,2.149,.09,bronze],[29.875,2.219,.121,gilt],[33.402,2.24,.173,gilt],
    [33.857,2.194,.098,bronze],[34.344,1.774,.09,gilt],[36.976,1.885,.135,brass]
  ])ring(r,m,0,y,0,c,w,44,7);
  enamel(r,0,31.67,0,2.234,3.17,1536,346,(c,w,h)=>{
    c.fillStyle='#103330';c.fillRect(0,0,w,h);
    const gold='#f9d495';
    for(let i=0;i<2;i++){
      c.save();c.translate(i*768+384,0);
      star(c,-338,173,22,42,gold);
      star(c,337,173,22,42,gold);
      fountain(c,'M-234 85 L-74 96 M74 96 L234 85 M-234 250 L-176 250 M176 250 L234 250',gold,4);
      // A small keeper's mark engraved into the lacquered tube.
      fountain(c,'M-61 110 L-14 47 L10 81 L23 61 L65 110 Z',gold,0);
      fountain(c,'M-41 120 L42 120',gold,4);
      c.beginPath();c.arc(29,38,11,0,TAU);c.fill();
      stamp(c,[['栖   岛',0,182,serif(97),gold,4],['Nº  07',0,269,'600 51px '+roman,gold,7]]);
      c.restore()
    }
    grit(c,w,h,417,.129,.249)
  },{m:ink(0xffffff,.296,.436,2,.104),tilt:.91-PI*.5});
  for(let j=0;j<28;j++){
    const u=node(r,0,34.518+j*.089,0,.659);
    const big=j%5===0;
    box(u,well,big?0:.219,0,1.762,big?1.076:.591,.035,.053)
  }
  for(const s of [-1,1]){
    box(b,metal,s*2.064,24.683,.351,.924,9.113,.749,.119);
    box(b,gilt,s*2.415,24.381,.861,.178,9.727,.217,.048);
    for(let i=0;i<38;i++)box(b,brass,s*2.524,19.711+.243*i,.601,.441,.123,.636,.041)
  }
  lathe(r,onyx,0,0,0,[[0,37.041],[1.816,37.086],[2.283,37.416],[2.239,37.785],[1.866,38.133],[1.9,38.903],
    [2.656,39.543],[2.751,39.774],[2.721,40.012],[2.543,40.169],[2.188,40.189],[2.001,40.026],[1.748,39.929],[0,39.813]],54);
  ring(r,gilt,0,37.409,0,2.197,.139,45,6);
  ridge(r,shin,0,38.471,0,1.886,.791,53,.157,.139);
  ring(r,brass,0,39.863,0,2.741,.069,62,6);
  ring(r,gilt,0,39.995,0,1.86,.114,76,8);
  const lens=part(b,0,40.002,axis,0,'iris');
  const focus=ocular(lens,1.856);
  return {lens,focus}
}
function nose(b){
  const slant=.511,rad=1.743,z=axis-rad*cos(slant)+.451*sin(slant);
  const cradle=node(b,0,18.659,z,[slant,0,0]);
  lip(cradle,shin,0,.435,0,3.199,1.709,.18,46);
  ring(cradle,gilt,0,.293,0,3.151,.111);
  const ringlet=part(cradle,0,0,0,0,'lens');
  lip(ringlet,metal,0,-.494,0,3.287,.433,.103,54);
  ring(ringlet,gilt,0,-.393,0,3.296,.061,48);
  ridge(ringlet,metal,0,-.551,0,3.298,.237,53,.093,.119);
  for(let j=0;j<3;j++){
    const wheel=node(ringlet,0,0,0,j*TAU/3);
    const tube=node(wheel,0,-.451,rad,[-slant,0,0]);
    const height=[3.387,3.696,4.693][j];
    lathe(tube,j===0?metal:steel,0,0,0,[[.113,-height],[.579,-height+.054],[.676,-height+.498],[1.048,-height+1.102],
      [1.074,-1.293],[1.203,-1.168],[1.249,-.691],[1.166,-.458],[1.026,.049],[0,.075]],25);
    lip(tube,shin,0,-height+.27,0,.64,.389,.064,26);
    ball(tube,bright(0x64cfc4,.77),0,-height+.018,0,.411,.189,.411,16);
    lip(tube,ink([0xac261a,0xefa71f,0x155fc6][j],.26,.19),0,-height+1.277,0,1.109,.223,.064,28);
    for(const y of [-.898,-1.236])ring(tube,brass,0,y,0,1.217,.056,28,5);
    ridge(tube,metal,0,-.876,0,1.254,.391,29,.093,.095);
    box(tube,jet,0,-height+1.674,1.074,.598,.04,.077)
  }
  return ringlet
}
export function microscope(table){
  const base=part(table,-28.763,.405,-17.82,-.801,'ciliate');
  footing(base);
  const swivel=node(base,...hinge,[tilt,0,0]);
  const stage=node(swivel,...hinge.map(x=>-x));
  const spindle=bow(stage);
  mount(stage);
  const head=part(stage);
  const {lens,focus}=barrel(head),objectives=nose(head);
  const look=(x=0,y=0,z=0)=>lens.localToWorld(vec(x,y,z));
  const eye=look(),dir=look(0,1,0).sub(eye).normalize();
  const across=look(1,0,0).sub(eye).normalize();
  return {base,eye,dir,across,look,step(t,zoom=0,glass=zoom){
    const raise=.213*(1.-cos(zoom*TAU));
    spindle.rotation.x=-zoom*2.717+raise;
    head.position.y=raise;
    objectives.rotation.y=-zoom*TAU/3;
    focus(t,glass,raise)
  }}
}
