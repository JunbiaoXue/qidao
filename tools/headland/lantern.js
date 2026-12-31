/* The tower from the relief print, at the scale of a person on the gallery.
 * Its doors, sash windows, cupola ribs and the lens live at different depths. */
import {PI,TAU,sin,cos,axes,abs,above,dice,choose,stain,tint,glow} from './stone.js';
export const base=9.6,focus=[0,base+15.74,0];
const cream=0xffefd0,red=0xc7422a,stone=0x989691,soot=0x28353d,iron=0x253138,
  green=0x397370,copper=0xb8653b,brass=0xe9a859,glass=0x2a4a54;
const pane=glow(0xffb655,.78),pane2=glow(0xffdc7e,.88);
const polar=(a,y,r)=>[r*sin(a),y,r*cos(a)];
const porthole=(m,x,y,z,r)=>{
  const core=[x,y,z],out=d=>[x,y,z+d];
  m.tube(core,out(.06),r*1.2,r*1.2,iron,12);
  m.tube(out(.06),out(.10),r,r,brass,12);
  m.tube(out(.10),out(.11),r*.82,r*.82,glass,12);
  m.block(out(.124),.022,1.6*r,.018,brass);
  m.block(out(.124),1.6*r,.022,.018,brass);
};
function door(m){
  const leaf=0x584035;
  m.block([0,1.35,.001],1.52,1.98,.43,0x433639);
  for(let i=0;i<9;i++){
    m.block([(i-4)*.153,1.35,.241],.149,1.97,.06,stain(leaf,.85+.21*sin(i*13)));
  }
  for(const sign of [-1,1]){
    m.block([.767*sign,1.35,.194],.15,2.04,.24,soot);
    m.block([.695*sign,1.35,.3],.049,2.04,.047,green);
    for(let i=0;i<5;i++)m.block([.966*sign,.54+.408*i,.099],.273,.395,.39,stain(0xd9cbb6,.95+.06*cos(i*4)));
  }
  for(const y of [.54,1.02,2.14]){
    m.block([0,y,.291],1.32,.112,.044,iron);
    for(const x of [-.55,-.37,.39,.55])m.ball([x,y,.322],.026,.027,.021,brass,6,4)
  }
  m.ball([.458,1.36,.348],.07,.07,.065,brass);
  const arch=(a,r,z)=>[r*cos(a),2.33+r*sin(a),z];
  for(let i=0;i<14;i++){
    const a=PI*i/14,b=PI*(i+1)/14;
    m.tri([0,2.33,.24],arch(a,.73,.24),arch(b,.73,.24),pane);
    m.pole(arch(a,.738,.25),arch(b,.738,.25),.088,iron);
    if(!(i%2))m.pole([0,2.33,.282],arch(a,.655,.282),.019,iron,5)
  }
  m.block([0,2.33,.259],1.49,.149,.17,iron);
  m.block([0,2.325,.343],1.47,.032,.012,brass);
  for(let i=0;i<11;i++){
    const a=PI*(i+.5)/11;
    m.block(arch(a,.949,.095),.29,i===5?.375:.285,.42,stain(0xe2d9c1,.94+.05*sin(i)),axes(0,0,a-PI/2))
  }
  porthole(m,0,1.69,.28,.206);
  for(let i=0;i<3;i++)m.block([0,.078+i*.151,.86-i*.351],2.22-i*.12,.151,.57,stain(stone,1+i*.04))
}
function casement(m,lit) {
  const pale=0xe6dbc8;
  m.block([0,0,.054],.82,1.13,.215,soot);
  m.block([0,0,.174],.682,.98,.051,lit?pane:glass);
  m.block([0,0,.203],.045,1,.05,pale);
  for(const y of [-.165,.165])m.block([0,y,.202],.681,.04,.05,pale);
  for(const sign of [-1,1]){
    m.block([sign*.391,0,.21],.101,1.14,.132,iron);
    m.block([sign*.486,0,.109],.075,1.18,.163,pale);
  }
  m.block([0,.58,.127],1.16,.141,.36,pale);
  m.block([0,-.62,.145],1.22,.134,.535,pale);
  m.block([0,-.7,.08],.995,.089,.316,stone);
}
function gallery(m){
  // Cast iron knee braces, grating and two open rails.
  for(let i=0;i<18;i++)m.local([0,0,0],i*TAU/18,()=>{
    m.rod([0,12.42,1.61],[0,13.28,2.734],.09,.104,soot);
    m.rod([0,13.27,1.63],[0,13.27,2.752],.108,.13,iron);
    m.rod([0,12.58,1.66],[0,13.27,1.66],.092,.14,soot);
    m.pole([0,12.9,2.04],[0,13.21,2.04],.044,iron);
  });
  m.drum(13.287,13.42,2.777,2.82,iron);
  m.drum(13.42,13.493,2.868,2.87,stain(iron,1.6));
  m.drum(13.465,13.523,2.755,2.757,stone);
  for(let i=0;i<36;i++){
    const a=i*TAU/36,fat=i%3===0;
    const start=polar(a,13.414,2.748);
    m.pole(start,above(start,1.146),fat?.046:.025,iron,fat?8:5);
    if(fat){
      m.tube(start,above(start,.235),.088,.059,iron,8);
      m.tube(above(start,1.141),above(start,1.214),.054,.048,brass,10);
      m.ball(above(start,1.247),.069,.067,.069,brass,11,7)
    }
  }
  for(const [y,r] of [[13.625,.05],[14.03,.027],[14.549,.044]])m.rail(y,2.748,r,iron,36,6);
  // A narrow service ladder drops down the far face of the white tower.
  m.local([0,0,0],2.76,()=>{
    for(const side of [-1,1]){
      m.pole([.31*side,.27,2.971],[.31*side,13.4,2.069],.041,iron);
      for(let i=1;i<8;i++)m.pole([.31*side,i*1.687,3-.117*i],[.31*side,i*1.687,2.55-.111*i],.038,iron);
    }
    for(let i=0;i<39;i++){
      const y=.48+.33*i,z=2.972-.0683*y;m.pole([-.31,y,z],[.31,y,z],.026,soot,5)
    }
  });
}
function glassRoom(m){
  m.drum(13.5,14.45,1.765,1.765,0x335159,24,false);
  for(const [y,r,k,c] of [[13.56,1.837,.09,soot],[14.24,1.78,.045,green],[14.38,1.84,.066,brass],
    [14.48,1.89,.105,iron],[14.59,1.81,.047,green],[16.97,1.82,.107,iron],[17.086,1.99,.11,green]]){
    m.drum(y,y+k,r,r,c,36,true,false)
  }
  // Glazing bars cast thin lines across the fluted yellow lens.
  for(let i=0;i<12;i++){
    const a=i*TAU/12+.155,p=polar(a,14.475,1.701),q=above(p,2.63);
    m.pole(p,q,.063,iron,8);
    m.tube(p,above(p,.265),.113,.086,green,10);
    m.tube(above(q,-.259),q,.079,.135,green,10);
    const next=polar(a+TAU/12,14.488,1.701);
    m.pole(above(p,.575),above(next,.575),.023,iron,6);
    m.pole(above(p,2.066),above(next,2.066),.023,iron,6);
    if(i%2===1)m.pole(p,above(next,.566),.017,brass,5)
  }
  // Annular Fresnel prisms, progressively deeper toward either cap.
  m.drum(14.45,14.76,.828,.615,soot);
  m.drum(14.757,16.98,.75,.75,glow(0xffc653,.99),32,true,false);
  for(let i=-9;i<=9;i++){
    const y=15.766+.11*i,v=abs(i/10),r=.974-.147*v*v;
    m.drum(y-.055,y+.019,r-.072,r,glow(i%2?0xffe598:0xffd175,.959),28,true,false);
    m.drum(y+.019,y+.055,r,r-.05,glow(0xffad40,.854),28,true,false);
  }
  for(const y of [14.69,15.38,16.14,16.87])m.drum(y,y+.055,1.015,1.017,brass,28,true,false);
  for(let i=0;i<8;i++)m.pole(polar(i*PI/4,14.7,.99),polar(i*PI/4,16.97,.99),.028,brass,6);
  m.ball([0,15.755,0],1.093,.446,1.093,glow(0xfff7c2,1),32,10);
  const strips=[[17.14,2.191],[17.245,2.206],[17.34,2.011],[17.78,1.836],[18.284,1.5],[18.638,.935],[18.844,.333]];
  const copperRoof=[0x3a6467,0x35666a,0x3d7271,0x407979];
  m.drum(17.105,17.18,2.192,2.191,soot,36);
  for(let j=1;j<strips.length;j++){
    const [y,r]=strips[j-1],[h,s]=strips[j];
    m.drum(y,h,r,s,j===1?iron:copperRoof[(j+1)%4],36,true,false);
    for(let i=0;i<12;i++)m.pole(polar(i*PI/6,y,r+.012),polar(i*PI/6,h,s+.012),.048,0x25494f,6)
  }
  m.drum(18.82,18.982,.39,.273,copper,18);
  m.drum(18.94,20.377,.088,.054,iron,10);
  m.ball([0,19.127,0],.247,.267,.247,brass,11,7);
  m.ball([0,20.397,0],.101,.112,.101,copper,8,5);
  m.local([0,20.015,0],.43,()=>{
    m.pole([-.827,0,0],[.784,0,0],.031,iron,6);
    m.tri([-.63,.184,0],[-1.082,0,0],[-.63,-.175,0],brass);
    for(const s of [-1,1])m.quad([.386,0,0],[.628,.21*s,0],[1.07,.21*s,0],[.81,0,0],brass);
  })
}
export function tower(m){
  m.local([0,base,0],0,()=>{
    const rg=dice(73688);
    m.drum(-1.062,.078,3.24,3.16,0x64565a,30,false);
    for(let i=0;i<23;i++){
      const a=TAU*i/23;
      m.block(polar(a,.192,2.86),.765,.269,.515,stain(stone,.84+.18*rg()),a)
    }
    m.drum(.286,.435,3.109,3.072,0xa7a196,46);
    m.drum(.431,.72,2.83,2.722,soot);
    m.drum(.719,.804,2.756,2.755,0x505962);
    const radius=y=>2.795-.084*y;
    const rings=[[.8,6.21,cream],[6.21,9.79,red],[9.79,12.987,cream]];
    for(const [y,h,col] of rings)m.drum(y,h,radius(y),radius(h),col,52,true,false);
    m.drum(12.966,13.338,1.765,2.381,soot);
    m.drum(12.763,12.907,1.773,1.834,0xa19b8a);
    for(const [i,y] of [4.516,7.97,11.316].entries()){
      const n=i===0?3:4;
      for(let j=0;j<n;j++){
        const a=(i===1?.218:-.252)+TAU*j/n;
        m.local(polar(a,y,radius(y)-.048),a,()=>casement(m,(i+j)%3!==0));
      }
    }
    m.local([0,0,2.656],.0,()=>door(m));
    for(const s of [-1,1]){
      const a=s*.522;
      m.local(polar(a,2.536,radius(2.536)),a,()=>{
        m.block([0,0,.082],.108,.468,.186,iron);
        m.block([0,0,.215],.194,.337,.154,pane2);
        for(const y of [-.202,.202])m.block([0,y,.204],.285,.069,.243,iron);
        m.block([0,0,.309],.023,.397,.031,brass)
      });
    }
    // Worn patches on the masonry are tiny, fixed in the stone in all weathers.
    for(let i=0;i<263;i++){
      const y=.901+11.736*rg(),a=TAU*rg();
      if(abs(sin(a))<.42&&y<3.6)continue;
      const paint=y>=6.21&&y<9.79?red:cream;
      const p=polar(a,y,radius(y)-.009);
      m.local(p,a,()=>{
        const w=rg()*.114+.006,h=.006+rg()*.04;
        const ink=tint(paint,choose(rg,[0xa07b5c,0x303640,0xffe6c6]),.036+.186*rg());
        m.quad([-w,0,.011],[.74*w,-h,.011],[w,0,.011],[-.3*w,h,.011],ink)
      })
    }
    gallery(m);glassRoom(m);
  })
}
