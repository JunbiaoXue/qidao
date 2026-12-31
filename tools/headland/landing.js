/* Jetty and the keeper's skiff. The gangway inherits the last two steps'
 * bearing. Local x points along the floating boat and +z out to the bay. */
import * as T from 'three';
import {Batch,TAU,PI,sin,cos,abs,hypot,sqrt,atan2,dice,choose,clamp,smooth,stain,leaf,glow,
  mix,plus,sub,mul,above,dir,cross,axes,apply,up} from './stone.js';
import {path} from './cape.js';

const last=path.at(-1),prev=path.at(-2),bearing=atan2(last[0]-prev[0],last[2]-prev[2]);
const origin=[last[0],0,last[2]],frame=axes(bearing);
export const atPier=p=>plus(origin,apply(frame,p));
const oak=0x975932,gold=0xecac54,hemp=0xd7aa75,iron=0x283538,bronze=0xc68941,cream=0xffe4b4,
  white=0xfcf2d8,slate=0x222938,verdigris=0x3d7267,sienna=0xd55932;
const timber=[0x955d39,0x9f693f,0xb37948,0xb4733e,0xb57546,0xac784e,0xaf7651];
const tube=(m,q,l,t,c,v=6)=>m.tube(q,l,t,t,c,v,false,false);
function cord(m,p,q,r=.028,d=.188,col=hemp){
  let last=p;
  for(let i=1;i<=10;i++){
    const s=i/10,k=above(mix(p,q,s),-d*s*(1-s)*4);
    tube(m,last,k,r,col);last=k
  }
}
function wrap(m,p,r,col=hemp){
  m.local(p,0,()=>{
    for(let j=0;j<4;j++)m.rail(j*.045,r+j*.0018,.0268,stain(col,.887+.069*j),12,5)
  })
}
function deck(m){
  const rng=dice(1881);
  // Diagonal braces extend through the water so the structure still reads
  // from a low angle on the other side of the island.
  for(const x of [-.89,.89]){
    for(const z of [-.689,.639,2.019,3.372,4.855]){
      m.tube([x,-2.76,z],[x,1.135,z],.143,.126,0x674432,9);
      if(z<4)m.rod([x,-.09,z],[x,1.043,z+1.161],.164,.14,0x57372b)
    }
    m.block([x*.901,.979,1.79],.151,.276,6.447,0x59372c)
  }
  // The approach planks end against the final stair and continue to a
  // transom spanning the T at the end of the jetty.
  for(let j=0;j<14;j++){
    const z=.093+j*.233;
    m.block([0,1.139+.004*rng(),z],2.166+.059*rng(),.132,.225,choose(rng,timber));
    for(const s of [-1,1]){
      const p=[s*.849,1.207,z+.018];
      m.ball(p,.022,.006,.022,0x503632,6,3);
    }
  }
  for(const z of [3.417,4.233,5.053]){
    m.block([-.514,.974,z],7.816,.25,.21,0x63432e);
    for(const x of [-4.038,-2.131,-.028,2.793]){
      m.tube([x,-2.41,z],[x,1.123,z],.155,.13,0x502f21,8);
      if(x<2)m.rod([x,-.076,z],[x+1.571,1.034,z],.12,.146,0x654330);
    }
  }
  for(let j=0;j<37;j++){
    const x=-4.434+.219*j,ht=1.131+.014*rng();
    const wood=choose(rng,timber);
    m.block([x,ht,4.273],.209,.138,2.011+.062*rng(),wood);
    for(const z of [3.49,5.06])m.ball([x-.035,ht+.069,z],.022,.008,.022,iron,6,3);
    for(let i=0;i<4;i++){
      const w=x+(rng()-.5)*.156,z=3.771+1.018*rng();
      m.tri([w-.006,ht+.0707,z-.393*rng()],[w+.009,ht+.0707,z+.277*rng()],
        [w+.004,ht+.071,z+.485*rng()],stain(wood,.696))
    }
  }
  for(const s of [-1,1]){
    const x=s*1.146;
    let last=above([x*.687,1.213,.004],.844);
    for(const z of [1.121,2.987]){
      const p=[x,1.947,z];
      m.tube([x,-2.46,z],above(p,.213),.144,.11,0x79442e,9);
      m.tube(above(p,.142),above(p,.24),.126,.126,iron,10);
      m.tube(above(p,.236),above(p,.275),.13,.036,bronze,10);
      cord(m,last,p,.039,.182);
      cord(m,above(last,-.396),above(p,-.396),.022,.132);
      wrap(m,above(p,-.083),.127);
      last=p
    }
  }
  for(const [x,z,top] of [[-4.363,3.497,1.959],[-4.293,5.271,1.839],[-2.817,5.308,1.712],
    [1.866,5.309,1.776],[3.433,5.272,2.019],[3.456,3.43,1.873]]){
    const p=[x,top,z];
    m.tube([x,-2.48,z],p,.216,.171,0x72462f,10);
    m.tube(above(p,-.125),above(p,.008),.193,.181,iron,10);
    m.tube(p,above(p,.04),.153,.154,0xbf8851,10);
    m.tube(above(p,.039),above(p,.047),.089,.087,0x93744d,9);
    wrap(m,above(p,-.291),.188,hemp);
  }
  cord(m,[1.162,1.943,2.987],[3.456,1.689,3.43],.032,.216);
  cord(m,[-1.162,1.943,2.987],[-4.363,1.728,3.497],.032,.246);
  // Life ring with orange canvas and four cotton wraps.
  m.local([-4.269,1.375,4.38],axes(0,0,.5*PI),()=>{
    m.block([0,-.073,0],.11,.118,1.821,0x5c4432);
    m.local([0,.066,0],0,()=>{
      m.rail(0,.373,.113,sienna,28,10);
      m.rail(0,.519,.017,hemp,28,5);
      for(let j=0;j<4;j++){
        const v=j*PI*.5;
        const a=[.37*sin(v),0,.37*cos(v)];
        m.tube(plus(a,[-.085*cos(v),0,.085*sin(v)]),plus(a,[.085*cos(v),0,-.085*sin(v)]),.118,.118,cream,10);
        tube(m,a,mul(a,1.422),.016,hemp,5)
      }
    })
  });
  // Chain-slung fenders.
  for(const x of [-3.949,-2.162,.926,2.589]){
    m.local([x,.773,5.452],axes(.02,PI/2,.026),()=>{
      m.rail(0,.306,.095,0x21232b,20,8);
      m.rail(.042,.268,.031,0x343138,20,6);
    });
    cord(m,[x,1.117,5.442],[x+.084,1.237,5.043],.024,.031,iron);
  }
  // Briny iron rungs on the eastern end.
  for(const k of [-1,1]){
    const z=4.223+k*.302;
    m.pole([3.716,-1.68,z],[3.716,1.531,z],.038,verdigris);
    m.pole([3.716,1.531,z],[3.296,1.531,z],.038,verdigris);
    m.pole([3.296,1.531,z],[3.296,1.161,z],.038,verdigris);
    for(const h of [1.097,.519])m.pole([3.71,h,z],[3.341,h,z],.034,verdigris)
  }
  for(let j=0;j<9;j++)m.pole([3.71,1.052-j*.297,3.931],[3.71,1.052-j*.297,4.522],.037,0x547676);
}


function lamp(m,a){
  m.local(a,0,()=>{
    m.drum(.0,.051,.094,.114,slate,10);
    m.drum(.044,.099,.106,.079,bronze,10);
    m.drum(.091,.279,.078,.075,glow(0xffc34d,.92),12);
    m.ball([0,.184,0],.091,.102,.091,glow(0xffdf77,.93),12,6);
    m.drum(.262,.316,.111,.089,slate,12);
    m.drum(.313,.347,.052,.043,bronze,10);
    for(const k of [-1,1]){
      m.pole([.093*k,.083,0],[.109*k,.302,0],.012,slate,6);
      m.pole([.109*k,.3,0],[.078*k,.41,0],.012,slate,6);
      m.pole([.078*k,.41,0],[0,.42,0],.012,slate,6);
    }
  })
}
function supplies(m){
  // An oiled bollard, coiled heaving line and a mail crate.
  for(const [x,z] of [[-3.567,3.834],[2.399,3.91]]){
    m.local([x,1.21,z],-.28,()=>{
      m.block([0,.022,0],.706,.071,.322,iron);
      for(const a of [-.206,.206]){
        m.tube([a,.051,0],[a,.314,0],.074,.062,iron,8);
        m.tube([a,.292,0],[a,.34,0],.104,.106,bronze,8);
      }
      cord(m,[-.206,.261,0],[.206,.262,0],.018,.127)
    })
  }
  m.local([-2.357,1.204,3.863],-.311,()=>{
    for(const k of [-1,1]){
      for(let j=0;j<3;j++){
        m.block([0,.096+j*.181,.304*k],.844,.174,.059,stain(oak,1.057+.116*j));
        m.block([.393*k,.096+j*.181,0],.051,.174,.618,stain(oak,.948+.144*j))
      }
      for(const l of [-1,1])m.block([.364*k,.284,.336*l],.091,.562,.047,0x694830)
    }
    m.block([0,.573,0],.854,.062,.687,0xac7041);
    m.block([0,.309,.345],.254,.179,.024,cream);
    for(const k of [-1,1])m.pole([.128*k,.386,.361],[0,.297,.361],.014,sienna,4);
    lamp(m,[.062,.601,0]);
  });
  m.local([2.281,1.223,4.68],0,()=>{
    for(let i=0;i<7;i++)m.rail(.009+.035*(i%2),.106+.041*i,.022,hemp,16,5);
  });
  cord(m,[2.615,1.291,4.708],[3.456,1.716,3.469],.021,.095)
}
export function pier(m){
  m.local(origin,frame,()=>{deck(m);supplies(m)});
}

const boatBlue=0x166279,boatGreen=0x187379,plank=0x955d3b;
const stern=-2.22,bow=2.544;
export function section(s){
  const t=(s-stern)/(bow-stern),k=1-2*t;
  const w=.633-.586*t*t+.398*sin(t*PI);
  const bottom=-.431+.232*k*k+.202*t**4;
  const rim=.512+.066*k*k+.182*t**5;
  return {w,bottom,rim};
}
function pointAt(x,t,k=1,inside=false){
  const {w,bottom,rim}=section(x);
  return [x,bottom+(rim-bottom)*t,(w*(.12+.88*sqrt(t))-(inside?.053:0))*k]
}
function paddle(m,center,yaw){
  m.local(center,yaw,()=>{
    m.pole([-1.109,0,0],[.878,0,0],.0298,0xd6a164,9);
    m.pole([-1.148,0,0],[-.873,0,0],.038,0x8c4f2d,8);
    m.pole([.32,0,0],[.468,0,0],.036,0x6b3d28,8);
    m.pole([.468,0,0],[.493,0,0],.038,gold,8);
    m.ball([1.147,0,0],.457,.032,.108,oak,8,5,true);
    m.block([1.329,.008,0],.09,.049,.184,cream);
    m.block([1.418,.009,0],.039,.043,.159,sienna);
  })
}
function skiff(m){
  const n=26;
  const rows=[0,.17,.34,.475,.505,.569,.735,.89,.939,1];
  const sides=[0x803620,0xa84427,sienna,cream,boatBlue,boatBlue,boatGreen,cream,boatBlue];
  for(const k of [-1,1]){
    for(let i=0;i<n;i++){
      const a=stern+(bow-stern)*i/n,b=stern+(bow-stern)*(i+1)/n;
      for(let j=1;j<rows.length;j++){
        const t=rows[j-1],u=rows[j];
        const p=pointAt(a,t,k),q=pointAt(b,t,k),r=pointAt(b,u,k),s=pointAt(a,u,k);
        const ink=stain(sides[j-1],1+.021*cos(i/3.143));
        m.quad(p,q,r,s,ink);
        if(j===1)m.quad([p[0],p[1],0],p,q,[q[0],q[1],0],sides[0]);
        if(j===9)m.quad(s,r,pointAt(b,u,k,true),pointAt(a,u,k,true),cream);
        if(j<5)continue;
        if(j===7||j===8)tube(m,s,r,.009,j===7?0x10505c:cream,5);
        m.quad(pointAt(a,t,k,true),pointAt(b,t,k,true),
          pointAt(b,u,k,true),pointAt(a,u,k,true),j%3?0xaf7647:0x855331)
      }
      const p=pointAt(a,1,k),q=pointAt(b,1,k);
      m.rod(p,q,.081,.058,0xe8b064);
      if(i%2===0)m.rod(pointAt(a,.52,k,true),pointAt(a,.981,k,true),.061,.069,0xb78049);
      for(const t of [.519,.535]){
        const p=pointAt(a,t,k,true),q=pointAt(b,t,k,true);
        m.quad(p,q,[b,q[1],0],[a,p[1],0],0x684635)
      }
    }
    for(const s of [stern,bow]){
      for(let j=1;j<rows.length;j++){
        const p=pointAt(s,rows[j-1],k),q=pointAt(s,rows[j],k);
        m.quad([p[0],p[1],0],p,q,[q[0],q[1],0],s===stern?sides[j-1]:oak);
      }
      m.rod(pointAt(s,1,k),[s,section(s).rim,0],.067,.081,gold)
    }
    // Rowlocks through the gunwale.
    const lock=pointAt(.056,1,k);
    m.tube(lock,above(lock,.103),.026,.032,iron,7);
    for(const d of [-1,1])m.pole(above(lock,.074),plus(lock,[d*.061,.143,0]),.016,bronze,6)
  }
  m.rod([bow,.01,0],[bow+.014,.941,0],.136,.109,oak);
  m.block([bow,.907,0],.14,.04,.129,gold);
  // Rub rail and bench thwarts.
  for(const x of [-1.79,-.749,.768,1.441]){
    const {w,rim}=section(x),half=x===-1.79?.223:.146;
    // Trim each end to the inside of the flaring hull.
    const width=q=>section(q).w*.908-.019;
    const a=width(x-half),b=width(x+half);
    const p=[x-half,rim-.098,-a],q=[x+half,rim-.098,-b];
    const r=[x+half,rim-.098,b],s=[x-half,rim-.098,a];
    const ring=[p,s,r,q];
    m.quad(p,s,r,q,0xce8c4d);
    for(let j=0;j<4;j++){
      const l=ring[j],h=ring[(j+1)%4];
      m.quad(l,h,above(h,-.069),above(l,-.069),0x965734)
    }
    for(const k of [-1,1])m.block([x,rim-.191,k*w*.628],.114,.076,w*.339,0x8b5739)
  }
  m.block([-2.128,.32,0],.116,.494,1.147,0x884929);
  m.rod([1.436,.452,0],[2.51,.696,0],.167,.146,plank);
  for(const z of [-.273,.108])paddle(m,[-.279,.461,z],.089);
  m.local([-1.777,.466,.16],0,()=>{for(let i=0;i<4;i++)m.rail(.011+i*.022,.165-.018*i,.016,hemp,14,4)});
  m.local([1.086,.129,.281],0,()=>{
    m.drum(.019,.227,.113,.144,0x567e82,11);
    m.drum(.209,.243,.146,.146,0x325461,11);
    m.drum(.244,.245,.138,.137,0x234056,11)
  })
}


// Match the three travelling components of waterVert. The skiff has a keel,
// so integrate over a footprint instead of copying the slope of a single wave.
export function swell(x,z,t,rain=0){
  return (1+rain*.675)*(.092*sin(1.114*x+.432*z+t*1.652)+
    .046*sin(-.368*x+1.374*z+t*2.238)+.024*sin(2.174*x-.341*z+t*2.72));
}
export function afloat(t,tide,rain){
  const drift=-.429+.183*cos(.494*t)+.048*sin(1.622*t),reach=6.631+.067*sin(.627*t);
  const p=atPier([drift,tide,reach]),angle=bearing+.052*sin(.581*t)-.017*cos(t*1.064);
  const ax=axes(angle);
  function height(x,z){
    const w=plus(p,apply(ax,[x,0,z]));return swell(w[0],w[2],t,rain)
  }
  const h=height(0,0),l=height(-1.45,0),r=height(1.45,0);
  const a=height(0,-.706),b=height(0,.706);
  p[1]+=.271*h+.226*(l+r)+.1385*(a+b)-.023;
  const pitch=-.429*(b-a),roll=.299*(r-l)+.009*cos(t*1.74);
  return {p,angle,pitch,roll};
}
export function launch(scenery,solid,U){
  const planks=new Batch();skiff(planks);
  const boat=new T.Mesh(planks.bake(T),solid);
  scenery.add(boat);
  const left=atPier([-2.817,1.517,5.308]),right=atPier([1.866,1.574,5.309]);
  U.uhull={value:new T.Matrix4()};
  const pins=[pointAt(-2.179,1,-1),[bow,.831,-.014]];
  let lines;
  function voyage(t){
    const {p,angle,pitch,roll}=afloat(t,U.utide.value,U.urain.value);
    boat.position.fromArray(p);
    boat.rotation.set(pitch,angle,roll,'YXZ');boat.updateMatrix();
    U.uhull.value.copy(boat.matrix).invert();
    // Ends tied in each reference frame. The drop decreases under tension.
    const rope=new Batch(),ax=axes(angle,pitch,roll);
    for(const [j,stop] of [left,right].entries()){
      const start=plus(p,apply(ax,pins[j]));
      const distance=hypot(...sub(start,stop));
      cord(rope,start,stop,.024,.066+.312*smooth(1.977,.734,distance));
    }
    if(!lines){
      lines=new T.Mesh(rope.bake(T),solid);scenery.add(lines);
      lines.frustumCulled=false;
      for(const k of ['position','normal'])lines.geometry.attributes[k].setUsage(T.DynamicDrawUsage);
    }else for(const k of ['position','normal']){
      const attr=lines.geometry.attributes[k];
      attr.array.set(rope[k]);attr.needsUpdate=true;
    }
    return p
  }
  voyage(0);return voyage
}
