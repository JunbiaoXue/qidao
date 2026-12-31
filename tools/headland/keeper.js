/* The keeper's cottage, signal bench and the box for the first boat. */
import {TAU,PI,cos,sin,atan2,hypot,axes,above,dice,choose,stain,glow,leaf} from './stone.js';
const stone=0x78716b, white=0xf2ddb7,trim=0xffedcc, door=0x236060,sill=0x1d4043,
  oak=0x8a5639,clay=0xbc5030,red=0xce4327,iron=0x2a3a40,brass=0xf6bb6c;
export const cottage=[-6.91,8.92,2.475],cottageYaw=-.257;
const glass=glow(0xffb752,.755);
function window(m,x,y,z,angle,luminous,blind){
  m.local([x,y,z],angle,()=>{
    m.block([0,0,.029],1.162,1.377,.132,sill);
    m.block([0,0,.108],1.027,1.266,.036,luminous?glass:0x39545a);
    for(const k of [-1,0,1]){
      m.block([k*.52,0,.145],k?.09:.046,1.34,.087,k?sill:trim);
      m.block([0,k*.613,.145],1.074,k?.097:.051,.078,k?sill:trim)
    }
    m.block([0,-.734,.116],1.397,.083,.34,trim);
    m.block([0,.716,.095],1.22,.105,.234,oak);
    if(blind)for(const k of [-1,1]){
      m.block([k*.807,-.033,.09],.419,1.344,.085,door);
      for(let j=0;j<8;j++)m.block([k*.807,j*.14-.527,.14],.352,.044,.048,0x397272,axes(0,.22,0))
    }
  })
}
function chimney(m,x,z){
  m.local([x,0,z],0,()=>{
    m.block([0,4.67,0],.81,2.31,.86,0x99523e);
    for(let i=0;i<9;i++){
      const y=4.587+.148*i;
      m.block([0,y,0],.824,.022,.872,0xc6886c);
      for(let k=0;k<2;k++){
        const a=(k-.5)*.405+((i%2)-.5)*.165;
        m.block([a,y-.07,0],.015,.126,.878,0xb97b68);
        m.block([0,y-.07,a],.827,.136,.018,0xcf8665)
      }
    }
    m.block([0,5.87,0],1.002,.155,1.051,0xcda88a);
    m.drum(5.93,6.23,.309,.265,0x543637,12,false);
    m.drum(6.23,6.265,.265,.265,0x201d23,12,false)
  })
}
function roof(m){
  const rng=dice(34632);
  const rise=2.041,run=3.18,eaves=2.93,top=eaves+rise,tilt=atan2(rise,run),length=hypot(run,rise);
  for(const s of [-1,1]){
    const z=3.043*s;
    m.tri([-2.708,3,z],[2.708,3,z],[0,4.957,z],white);
    m.rod([-2.857,3.19,z],[2.857,3.19,z],.085,.133,oak);
    m.rod([0,3.18,z],[0,4.91,z],.137,.131,oak);
    const left=[s*run,eaves,-3.572],right=[s*run,eaves,3.572];
    m.rod(left,right,.17,.15,0x542f24);
    m.rod(left,[0,top,-3.572],.197,.201,0x754327);
    m.rod(right,[0,top,3.572],.197,.201,0x754327);
    m.local([s*run/2,(top+eaves)/2,0],axes(0,0,-s*tilt),()=>{
      m.block([0,0,0],length,.15,7.06,clay);
      for(let row=0;row<10;row++) {
        const u=((row+.5)/10-.5)*length*s;
        for(let j=0;j<22;j++){
          const v=(j-10.5)*.319;
          const col=stain(choose(rng,[0xb2341d,0xd15029,0xd45d30,0xc34f28]),.91+.155*rng());
          m.quad([u-.194*s,.082,v-.158],[u+.191*s,.112,v-.158],
            [u+.191*s,.112,v+.158],[u-.194*s,.082,v+.158],col);
          m.quad([u+.191*s,.112,v-.158],[u+.191*s,.077,v-.158],
            [u+.191*s,.077,v+.158],[u+.191*s,.112,v+.158],stain(col,.66));
        }
      }
      for(let i=0;i<=22;i++) {
        const v=(i-11)*.319;m.pole([-length/2,.108,v],[length/2,.108,v],.048,stain(0xea7745,.85+.192*rng()),6);
      }
      for(let j=0;j<12;j++)m.block([0,-.092,(j-5.5)*.619],length+.12,.117,.122,oak)
    });
  }
  m.pole([0,top+.116,-3.662],[0,top+.116,3.662],.186,0x943824,9);
  for(const z of [-3.556,3.556]){
    m.ball([0,top+.118,z],.176,.17,.18,0xdf7241,8,5)
  }
  chimney(m,-1.147,-1.403);
  for(const sign of [-1,1]){
    const angle=sign>0?0:PI;
    m.local([0,3.924,sign*3.071],angle,()=>{
      m.tube([0,0,0],[0,0,.076],.386,.386,sill,14);
      m.tube([0,0,.076],[0,0,.107],.29,.29,sign>0?glass:iron,14);
      for(const a of [0,PI/2])m.block([0,0,.119],.057,.611,.084,trim,axes(0,0,a))
    })
  }
}
function letterbox(m){
  m.block([0,.79,0],.132,1.63,.16,0x684331);
  m.block([0,1.44,0],.592,.667,.386,red);
  m.block([0,1.771,0],.684,.156,.436,0x9d3123);
  m.block([0,1.582,.202],.407,.078,.042,0x4b2524);
  m.block([0,1.638,.231],.498,.039,.134,brass);
  m.block([0,1.311,.225],.25,.149,.021,0xffe2a8);
  for(const x of [-1,1])m.pole([x*.118,1.377,.241],[0,1.292,.241],.011,0x943e2e,5)
}
export function signal(m,a) {
  m.local(a,0,()=>{
    m.drum(-.557,.137,.159,.159,iron,7);
    m.drum(.11,.932,.097,.073,0x44342d,8,false);
    m.drum(.825,.974,.091,.173,iron,8);
    m.drum(.973,1.231,.147,.141,glow(0xffcf69,.93),8,false);
    m.drum(1.23,1.332,.203,.078,iron,8);
    for(let i=0;i<4;i++){
      const u=Math.PI*.5*i,p=[.118*cos(u),.978,.118*sin(u)];
      m.pole(p,above(p,.259),.016,iron,4)
    }
  })
}
export function house(m){
  m.local(cottage,cottageYaw,()=>{
    m.block([0,-.331,0],5.74,1.42,6.302,stone);
    m.block([0,1.82,0],5.413,2.842,6.083,white);
    m.block([0,.453,0],5.565,.244,6.179,0xb8a186);
    for(const s of [-1,1]){
      for(const k of [-1,1])m.block([s*2.66,1.781,3.003*k],.181,2.981,.186,oak);
      for(const i of [-1,1])window(m,s*2.725,1.756,i*1.462,s*PI/2,i*s>0,true);
      window(m,s*1.714,1.798,3.048,0,s<0,false);
      window(m,s*1.444,1.859,-3.048,PI,s>0,true);
    }
    m.block([0,1.499,3.112],1.536,2.377,.16,sill);
    for(let i=0;i<8;i++)m.block([(i-3.5)*.164,1.481,3.207],.156,2.219,.08,stain(door,1+.16*sin(i*3)));
    m.block([0,2.042,3.248],.873,.643,.07,glass);
    for(const i of [-1,0,1]){
      m.block([i*.431,2.041,3.294],.042,.644,.061,trim);
      m.block([0,2.041+i*.307,3.294],.881,.043,.063,trim)
    }
    m.ball([.427,1.297,3.303],.061,.063,.057,brass);
    for(let i=0;i<3;i++)m.block([0,.092+i*.136,3.879-i*.313],1.842-.042*i,.165,.486,stain(stone,1+i*.14));
    roof(m);
    for(const s of [-1,1]){
      m.block([.834*s,2.726,3.23],.145,.343,.413,oak);
      m.block([.834*s,2.687,3.518],.135,.14,.843,oak)
    }
    m.block([0,2.888,3.531],2.09,.173,1.143,door,axes(.0,.147,0));
    m.local([1.389,0,3.964],-.216,()=>letterbox(m));
    for(const z of [-1.246,2.113]){
      const a=[-3.01,.77,z];
      m.block([-3.076,.699,z],.813,.151,.957,oak);
      for(const side of [-.305,.305]){
        m.rod([-2.736,.213,z+side],[-3.338,.64,z+side],.088,.077,iron);
        m.rod([-2.743,.246,z+side],[-2.743,.67,z+side],.106,.116,iron);
      }
      m.tube(a,above(a,.756),.35,.415,0xc27452,10);
      m.tube(above(a,.662),above(a,.778),.434,.435,clay,10);
      for(let j=0;j<13;j++){
        const k=j*TAU/13;
        m.ball([-3+.25*cos(k),1.562+.131*cos(3*k),z+.27*sin(k)],.174,.207,.114,leaf(0x689753,.07),5,3,false,k);
      }
    }
  })
}


export const seat=[9.53,9.208,-4.489],seatYaw=-2.476;
// A bird study left open on the slats. The graphite marks are on the paper
// itself, as are the binding thread and dog-eared corner.
function book(m){
  const ink=0x345460;
  m.block([0,.008,0],.354,.014,.245,0x1a635a);
  for(const k of [-1,1]){
    m.block([k*.084,.022,0],.16,.023,.232,0xffebbe);
    m.block([k*.084,.034,0],.159,.004,.231,0xfff4d7);
  }
  m.pole([0,.027,-.115],[0,.027,.116],.0095,0xa88355,7);
  for(let i=0;i<7;i++)m.pole([-.013,.037,i*.032-.096],[.013,.037,i*.032-.096],.0013,0x72593e,5);
  for(const [k,x] of [8,9,4,8,6,9].entries()){
    for(let i=0;i<x;i++){
      const a=-.145+i*.014,z=k*.017-.061;
      const row=sin(.89*i+k*1.42)*.002;
      m.block([a,.037,z+row],.013,.0016,.002,ink,.417*cos(i*1.28+k*.41));
      if((i+k)%4)m.block([a+.004,.037,z+row],.008,.0016,.002,ink,-.941)
    }
  }
  for(let i=0;i<2;i++)m.block([-.107+i*.073,.037,.066],.064,.0015,.004,0xb04428);
  // Three birds flying in from the water.
  for(const [x,z,s] of [[.083,.021,1],[.054,-.06,.514],[.13,-.03,.373]]){
    for(const k of [-1,1]){
      const y=.037;
      m.tri([x,y,z],[x+.039*s*k,y,z-.045*s],[x+.021*k*s,y,z-.035*s],ink);
      m.tri([x+.021*k*s,y,z-.035*s],[x+.065*k*s,y,z-.029*s],[x+.034*s*k,y,z-.045*s],ink);
    }
  }
  m.tri([.137,.037,.116],[.164,.037,.084],[.137,.041,.084],0xbfa780);
  m.block([.172,.008,-.12],.034,.004,.103,red,.014);
  m.local([-.203,-.005,-.012],-.067,()=>{
    m.pole([0,.012,-.094],[0,.012,.082],.007,0xe4a535,6);
    m.tube([0,.012,.081],[0,.012,.099],.007,.002,0xe8ba8b,6);
    m.pole([0,.012,-.088],[0,.012,-.075],.008,trim,6)
  })
}
function mug(m){
  m.drum(.001,.093,.048,.052,trim,18);
  m.drum(.088,.099,.054,.054,0x234252,18);
  m.drum(.099,.1,.047,.047,0x743720,18);
  m.drum(.019,.028,.0492,.0495,0x3d8681,18);
  let p;
  for(let j=0;j<=10;j++){
    const a=PI*(j/10-.5)*1.137,q=[-.047-.034*cos(a),.059+.032*sin(a),0];
    if(p)m.pole(p,q,.006,trim,6);
    p=q;
  }
}
export function bench(m){
  const steel=0x313e42;
  m.local(seat,seatYaw,()=>{
    for(let i=0;i<4;i++){
      m.block([0,.452,(i-1.5)*.14],2.274,.065,.132,stain(0xc9874e,1+.12*cos(i*2.4)));
      m.block([0,.646+i*.142,-.321-i*.028],2.274,.128,.065,stain(0xb56a32,1+.2*sin(2*i)),axes(-.001,-.196,0))
    }
    for(const s of [-1,1]){
      const x=s*.963;
      m.block([x,.366,.004],.071,.099,.664,steel);
      m.rod([x,.357,-.32],[x,1.184,-.478],.081,.07,steel);
      m.rod([x,.546,-.326],[x,.128,.226],.068,.054,steel);
      for(const k of [-1,1]){
        m.rod([x,.364,k*.189],[x,-.794,k*.381],.088,.091,steel);
      }
      m.rod([x,.404,.143],[x,.722,.207],.062,.063,steel);
      m.block([x,.724,-.033],.114,.071,.645,0xad693a);
      for(let i=0;i<4;i++){
        m.ball([x,.486,(i-1.5)*.14],.014,.006,.014,steel,6,3);
        m.ball([x,.646+i*.142,-.287-i*.028],.014,.014,.008,steel,6,3)
      }
    }
    m.local([.472,.485,-.012],-.29,()=>book(m));
    m.local([.788,.485,.084],.549,()=>mug(m));
    m.block([-.654,.799,-.309],.174,.097,.014,0xce983b,axes(0,-.194,0));
    m.local([-.654,.799,-.297],axes(0,-.194,0),()=>{
      m.tri([-.061,-.017,0],[.023,-.017,0],[-.019,.025,0],steel);
      m.tri([-.018,-.017,0],[.061,-.017,0],[.02,.011,0],steel);
      m.ball([.031,.021,0],.008,.008,.005,trim,7,4)
    });
    for(let j=0;j<5;j++)m.block([.004,-.148,(j-1.23)*.327],2.669,.318,.321,stain(0x786459,1+.133*sin(1.635*j)));
  });
}
