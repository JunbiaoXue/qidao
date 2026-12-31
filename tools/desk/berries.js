import {T,vec,PI,TAU,sin,cos,pow,abs,min,max,exp,random,node,sheet,shape,ball,ring,lathe,tube,rod,sketch,ink,
   gloss,gilt,brass,bone,ivory,green} from './lathe.js';
import {atlas} from '../bough/network.js';
import {fountain,star,grit} from './lettering.js';

const clay=ink(0x8ac9bf,.238,0,2),milk=gloss(0xffeed2,.252);
function china(root){
  const n=root.userData.shop.lean?63:97;
  // The blue-green foot is left unglazed where it touches the felt.
  lathe(root,clay,0,0,0,[[0,.651],[5.87,.62],[6.628,.664],[7.412,.808],[8.373,1.145],[9.512,1.749],[9.994,2.216],[10.14,2.467],
      [10.01,2.586],[9.553,2.366],[8.41,1.828],[7.031,1.378],[6.133,1.227],[0,1.178]],n);
  lathe(root,bone,0,0,0,[[4.33,.668],[4.501,.146],[4.641,.032],[4.928,.036],[5.056,.172],[5.126,.677]],n);
  ring(root,gilt,0,2.469,0,10.013,.109,n,6);
  ring(root,clay,0,2.382,0,10.116,.074,n,6);
  ring(root,ivory,0,1.848,0,8.319,.037,n,6);
  ring(root,brass,0,1.726,0,8.054,.042,n,6);
  // Hand-painted cobalt frieze follows the two inclinations of the rim.
  const side=sketch(2048,144,(c,w,h)=>{
    c.fillStyle='#fbefd2';c.fillRect(0,0,w,h);
    const dark='#0b5268',light='#328698',gold='#ac7432';
    for(let i=-1;i<17;i++){
      c.save();c.translate(128*i,72);
      fountain(c,'M0 0 C42 -61 89 56 128 0',dark,4.3);
      fountain(c,'M17 -15 Q-4 -44 -25 -28 Q-22 -6 17 -15 Z',dark,0);
      fountain(c,'M17 -15 Q23 -38 48 -33 Q44 -12 17 -15 Z',light,0);
      fountain(c,'M82 14 Q59 33 40 24 Q44 9 82 14 Z',dark,0);
      star(c,83,-17,19,19,gold);star(c,84,-19,6,7,dark);
      c.restore()
    }
    for(const d of [-1,1]){
      c.fillStyle=dark;c.fillRect(0,h/2+53*d,w,6);
      c.fillStyle=light;c.fillRect(0,h/2+44*d,w,3)
    }
    grit(c,w,h)
  });
  side.wrapS=T.RepeatWrapping;
  const strip=sheet(6,n,(u,v)=>{
    const a=TAU*v,r=8.437+1.414*u;
    return vec(r*cos(a),1.872+.661*u,r*sin(a))
  },{close:true,tex:(u,v)=>[v*2,u]});
  shape(root,strip,root.userData.shop.print(side,ink(0xffffff,.227,0,2)));
  lathe(root,milk,0,0,0,[[8.,1.697],[7.,1.41],[6.132,1.252],[0,1.198]],n);
}
const leaves=[0x6a9829,0x56812b,0x7a982d,0x344e24,0x619d3a];
const stalk=ink(0x7a7d2a,.711,0,8,.036);
function calyx(g,r,lean){
  for(let i=0;i<5;i++){
    const a=TAU*i/5+.23*r();
    const u=node(g,0,.721,0,a);
    const L=.837+.281*r(),stiff=.17+.237*r();
    const leaf=sheet(lean?5:9,4,(s,t)=>{
      const w=sin(PI*pow(s,.683));
      return vec((t-.5)*w*.61,(.192+.072*sin(PI*t))*sin(s*2.51)+stiff*(s-.472*s*s)-s*s*s*.357,s*L)
    });
    shape(u,leaf,ink(leaves[i],.583,0,8));
    if(!lean)tube(u,stalk,[[0,.064,0],[0,.291,.45*L],[0,.164,.867*L]],.021,6,4)
  }
  const end=[.593*r(),1.173+.413*r(),-.306*r()];
  tube(g,stalk,[[0,0.724,0],[.064,1.036,-.028],end],.057,7,5)
}
function berry(root,xyz,scale,rotation,r,n){
  const lean=root.userData.shop.lean;
  const unit=node(root,...xyz,rotation);
  unit.scale.set(scale,scale*(1.042+.197*r()),scale);
  const red=new T.Color([0xbe1832,0xd52b31,0xa01632,0xbd1739,0xc91929,0xe13c3b][n%6]);
  const peach=new T.Color(0xffad5b);
  const hairs=ink(0xeeb286,.634,0,8,.196);
  ball(unit,ink(0x8b1b29,.331),0,-.017,0,.771,.941,.773,18);
  const rows=[[-.823,.247,5,.209],[-.637,.496,8,.237],[-.342,.673,10,.254],[-.015,.778,12,.259],
    [.316,.787,12,.234],[.59,.714,11,.212],[.736,.428,8,.196]];
  for(const [t,[h,rad,count,size]] of rows.entries()){
    const dx=.119*r()+.31*t;
    for(let j=0;j<count;j++){
      const q=TAU*j/count+dx+r()*.057;
      const tint=red.clone().lerp(peach,.067*pow(r(),3.)).multiplyScalar(.627+.571*r());
      const seed=ink(tint,.375+.101*r(),0,13);
      const dr=size*(.947+.101*r()),rho=rad+.083*(r()-.5);
      const x=rho*sin(q),z=rho*cos(q),y=h+.049*(r()-.5);
      const drupe=node(unit,x,y,z,[0,q,0]);
      ball(drupe,seed,0,0,0,dr*1.055,dr,dr*(1.024+.131*r()),lean?7:11,[.128,.15,0]);
      if(!lean&&r()<.376){
        const c=(r()-.5)*.051;
        rod(drupe,hairs,[0,.012,dr*.956],[c,.033,dr*1.269],.007,.002,4)
      }
    }
  }
  calyx(unit,r,lean)
}
// Leaf coordinates are also used by all six tarsi. The centre of the
// midrib runs along X. Z is the cross-leaf position, in desk centimetres.
export function lamina(x,z){
  const u=(x+4.25)/8.5;
  const w=2.451*pow(max(.0001,sin(PI*pow(max(.0001,u),.81))),.804);
  const y=.049*x-.041*x*x+.211*pow(min(1.4,abs(z)/w),1.29);
  const rib=.123*exp(-14.694*z*z);
  return y+rib+.067*sin(2.015*x-.417)*z+.11*z+.043*cos(x*4.73+abs(z)*2.54)*min(1,abs(z))
}
export function blade(root,x,y,z,rot,scale,shade,high=false){
  const leaf=node(root,x,y,z,rot);
  leaf.scale.setScalar(scale);
  const at=(u,v)=>{
    const a=u*8.5-4.25,tooth=u*18.-Math.floor(u*18.);
    const w=2.451*pow(max(.0001,sin(PI*pow(u,.81))),.804)*(1.-.037*tooth);
    const d=(v-.5)*2*w;
    return vec(a,lamina(a,d),d)
  };
  const pigment=new T.Color(shade),vein=new T.Color(0xc2d352);
  const rows=high?142:63,cols=high?42:14;
  const geo=sheet(rows,cols,at,{tex:high?((u,v,q)=>[(1+u*100)/102,.5+q.z/.085/102]):undefined,tint:(u,v,q)=>{
    const k=Math.pow(abs(2*v-1),2.);
    const a=14.*q.x-7.11*abs(q.z);
    return pigment.clone().lerp(vein,.085+.15*sin(PI*u)+.17*pow(cos(.429*a),8.))
      .multiplyScalar(.623+.232*min(1,k)+.094*sin(a)+.126*cos(7.31*u))
  }});
  if(high){
    const span=x=>2.451*pow(max(.0001,sin(PI*pow(max(.0001,x*.01),.81))),.804)/.085;
    const {map}=atlas({shape:37,margin:(x,k)=>k*span(x),mid:()=>0,span},true);
    const shop=leaf.userData.shop;
    const finish=shop.print(map,ink(0x447c31,.553,0,14,.118),{defines:{SHADES:shop.lean?7:14,PRINT:1,LAMINA:1}});
    const shade=Array.from({length:7},()=>vec());
    finish.uniforms.perch={value:shade};
    leaf.userData.perch=shade;
    finish.userData.shadows=true;shape(leaf,geo,finish)
  }else shape(leaf,geo,ink(0xffffff,.574,0,14,.077));
  tube(leaf,stalk,[[-5.67,-1.193,.378],[-4.173,lamina(-4.173,0),0],[-3.39,lamina(-3.39,0),0]],.069,11,6);
  const lime=ink(0x99ad3c,.454,0,8,.107);
  if(!high)for(const s of [-1,1]){
    for(let i=0;i<8;i++){
      const u=.087+.101*i;
      const path=[];
      for(let j=0;j<12;j++){
        const t=j/11;
        const p=at(u+(.144+.055*sin(u*3.14))*t*(1.-u*.561),.5+s*(.472*t-.019*sin(t*TAU)));
        path.push([p.x,p.y+.002,p.z])
      }
      tube(leaf,lime,path,.0179,13,4);
    }
  }
  tube(leaf,lime,Array.from({length:37},(_,i)=>{
    const q=at(i/36,.5);
    return [q.x,q.y-.021,0]
  }),.041,42,6);
  return leaf
}
export function harvest(base){
  china(base);
  const rng=random(388);
  const rows=[
    [[-5.524,3.573,2.152],1.965,[.639,.734,.426]],
    [[-1.671,3.684,5.029],2.117,[-1.592,.514,-.352]],
    [[2.787,3.591,4.352],2.145,[.912,-1.097,.143]],
    [[5.859,3.736,.732],2.091,[.583,1.521,1.416]],
    [[3.651,3.564,-3.753],2.15,[.13,1.433,.329]],
    [[-.811,3.61,-5.388],2.112,[-.873,-1.312,.374]],
    [[-5.206,3.789,-2.826],2.03,[.411,1.347,.962]],
    [[-.047,3.568,-.139],2.19,[.633,-.937,.198]],
    [[-2.786,6.916,-1.434],1.769,[.343,-1.39,.601]],
    [[1.296,6.586,-1.758],1.674,[.711,2.032,1.122]]
  ];
  const leaves=[
    [-1.746,4.748,-5.677,[-.267,-2.337,-.251],.841,0x51873d],
    [4.289,4.593,1.964,[-.243,-.982,-.137],.798,0x248148],
    [-3.831,4.356,1.654,[.912,-.827,.319],.824,0x396329],
    [1.781,4.236,5.56,[.391,-.737,-.141],.694,0x51722e]
  ];
  for(const a of leaves)blade(base,...a);
  for(let i=0;i<rows.length;i++)berry(base,...rows[i],rng,i);
  return blade(base,.223,6.819,2.45,[.211,.105,-.059],1.,0x296532,true)
}
