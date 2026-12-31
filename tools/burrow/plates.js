import * as T from 'three';
import {Down} from './velvet.js';
import {vec,group,body,sheet,mesh,oval,cable,fuse,random,sin,cos,PI,TAU,mix,smooth,signpow,outward,rgb,abs,sat,min,max,plus} from './form.js';

export function abdomen(base,m,worker=false){
  const root=group(base,worker?-1.29:-1.53,-.238);
  root.userData.part='abdomen';
  const scale=worker?.92:1,full=worker?.81:1;
  const black=rgb(0x211c19),amber=rgb(0x63452e),red=rgb(0x3a261b),dark=rgb(0x170f0a);
  const down=new Down(821,m.lean);
  // The terminal segments taper much faster than the first plate at the waist.
  // All the membranes are recessed and remain covered at different fullness.
  function wall(t,v,offset=0){
    const a=t*PI,b=TAU*v,cy=cos(b),cz=sin(b);
    const r=sin(a),s=1+.102*(-cos(a));
    const re=1.15*r*s+offset;
    const top=.103+.218*r+.068*t;
    const x=-1.946-1.861*cos(a)-.108*r*cy+.191*r*(1-t)-.083*r*cy*cy;
    const y=top+re*signpow(cy,.922)*(cy<0?.966:1.065);
    const z=re*signpow(cz,.945)*1.019;
    return vec(x*scale,y*full,z*full)
  }
  const rim=worker?[.013,.221,.348,.473,.636,.996]:[.008,.203,.344,.481,.635,.993];
  const seg=m.lean?42:78;
  mesh(root,sheet(56,seg,(u,v)=>wall(u,v,-.024),{close:true}),m.membrane);
  for(let k=0;k<rim.length-1;k++){
    const a=rim[k],b=rim[k+1],last=k===rim.length-2;
    // The translucent amber band is narrow. Dark edges on both sides make its depth legible.
    const edge=k===0?0:.0015;
    const point=(u,v)=>{
      const t=mix(a+edge,b-(last?0:.0013),u);
      const side=cos(v*TAU);
      const groove=Math.exp(-(((side+.42)/.027)**2));
      const gap=1-smooth(0,.035,u)+smooth(.876,1,u)*.727;
      const height=.027-gap*.037-.019*groove+sin(u*PI)*.011;
      return wall(t,v,height)
    };
    const g=sheet(last?35:19,seg,point,{
      close:true,
      tex:(u,v)=>[u*(last?1.68:1),v*3.25],
      tint:(u,v)=>{
        const y=cos(v*TAU),t=smooth(-.53,-.387,y);
        const c=red.clone().lerp(black,t).lerp(amber,.59*(1-smooth(.025,.097,u)))
          .lerp(dark,smooth(.856,1,u)*.81);
        return c.multiplyScalar(.823+.323*smooth(-.61,1,y)+.071*cos(v*43.9823))
      }
    });
    const part=mesh(root,g,m.gaster);part.surface=point;
    down.coat(part,last?3973:2168,.052,{
      lift:.276,scatter:.585,guard:.023,light:0xac9067,dark:0x48392b,u0:.029,u1:.982,
      accept:(_,u,v)=>cos(TAU*v)>-.83||u<.27
    });
    // A slim row of stiff, swept-back bristles standing off the trailing edge.
    const n=18+k*9;
    for(let i=0;i<n;i++){
      const u=.065+down.r()*.05,v=(i+down.r()*.6)/n;
      const {n:normal,du}=outward(point,u,v);
      down.strand(point(u,v),du.negate().addScaledVector(normal,.76).normalize(),normal,
        .091+down.r()*.104,.0047,rgb(0x967a54),.382)
    }
  }
  for(const side of [-1,1]){
    const vs=[];
    for(let i=0;i<=28;i++)vs.push(wall(.128+.758*i/28,side*.319,.013));
    cable(root,m.seam,vs,.012,35,6)
  }
  // Apical fringe.
  const tip=vec(-3.744*scale,.053,-.009);
  oval(root,m.lip,tip.x,tip.y,0,.098,.186,.179,-.47,13);
  for(let j=0;j<27;j++){
    const a=TAU*j/27;
    const n=vec(-.61,.83*sin(a),.87*cos(a)).normalize(),p=plus(tip,n,.155);
    down.strand(p,vec(-1,.13*sin(a)-.125,.23*cos(a)).normalize(),n,.098+down.r()*.088,.0052,rgb(0xb19367))
  }
  down.mount(root,m.bristle);
  fuse(root);
  return root
}

function waist(root,m,worker){
  const from=worker?-1.67:-1.92,to=worker?-.58:-.89;
  const p=group(root,from,-.259),k=to-from;
  p.userData.part='waist';
  body(p,m.link,[[0,0,.116,.117],[.144,0,.174,.192],[k*.4,.012,.159,.196],
    [k*.8,0,.145,.171],[k,0,.187,.179]],{m:20});
  const plate=body(p,m.chest,[[.144,0,.055,.106],[.219,.094,.232,.231],[.302,.181,.352,.29],
    [.391,.212,.417,.32],[.488,.183,.377,.298],[.526,.109,.293,.256],[.537,-.04,.112,.217]],
    {radial:.766,finish:(v,u,a,y)=>{v.x+=.105*y;return v}});
  const fur=new Down(107,m.lean);fur.coat(plate,156,.064);fur.mount(p,m.bristle);
  fuse(p)
}

function flanks(parent,m,s,worker){
  // The interlocking side plates sit under the raised flight box.
  const a=worker?.82:1;
  const l=group(parent);
  l.scale.z=s*a;l.scale.y=a;
  if(worker){
    oval(l,m.chest,-.734,-.183,.388,.394,.476,.264,.156);
    oval(l,m.chest,.027,-.147,.454,.528,.439,.238,.037);
    oval(l,m.edge,.534,-.286,.48,.313,.212,.175,.37);
  }else{
    oval(l,m.black,-.599,-.174,.436,.437,.492,.316,.091);
    oval(l,m.chest,-.021,-.086,.556,.626,.591,.367,-.12);
    oval(l,m.chest,.56,-.197,.492,.434,.482,.304,.26);
    // A small wing scar with a narrow, folded amber margin on a dealate queen.
    const scar=group(l);scar.userData.part='scar';
    const scale=oval(scar,m.lip,-.178,.374,.767,.282,.109,.107,.201,29);
    scale.rotation.y=.078;
    oval(scar,m.deep,-.211,.349,.853,.212,.073,.034,.186,28);
    oval(scar,m.amber,-.176,.36,.873,.145,.034,.028,.174,26);
    cable(scar,m.chest,[[-.515,.348,.675],[-.317,.45,.80],[-.114,.486,.827],[.055,.466,.813]],t=>.032+.013*sin(PI*t),13);
    // Pleural suture, metapleural opening and the lip over the rear coxa.
    const line=(p,d,mat=m.seam)=>cable(l,mat,p,d,14,7);
    line([[-.418,-.289,.78],[-.305,-.19,.864],[-.029,-.086,.925],[.212,-.069,.895],[.423,-.061,.808]],.012);
    line([[-.573,-.053,.704],[-.523,.118,.744],[-.465,.26,.742]],.015,m.edge);
    line([[-.543,-.374,.696],[-.273,-.486,.782],[.126,-.532,.771],[.44,-.471,.687]],.019,m.edge);
    oval(l,m.deep,-.833,-.148,.714,.079,.047,.022,.03,14);
    oval(l,m.edge,-.657,.311,.589,.115,.066,.071,.19,14)
  }
  fuse(l);
}
export function thorax(base,m,worker=false){
  const g=group(base);g.userData.part='thorax';
  // Each caste has its own thoracic architecture. The worker's pronotum is
  // prominent, the queen carries the vaulted mesonotum of her alate phase.
  const coat=new Down(118,m.lean);
  const skin=(profile,n,key=m.chest,opt={})=>{
    const a=body(g,key,profile,opt);
    coat.coat(a,n,.058,{lift:.241,guard:.022,scatter:.62,dark:0x4b382d,light:0xa5855b});
    return a
  };
  if(worker){
    skin([[-1.04,-.143,.126,.236],[-.93,.026,.33,.4],[-.716,.085,.441,.518],
      [-.53,.04,.443,.529],[-.406,-.069,.381,.495],[-.28,-.128,.273,.386]],508);
    skin([[-.54,-.143,.278,.357],[-.25,-.062,.432,.481],[.129,.032,.565,.573],[.461,.048,.563,.581],[.569,.042,.418,.469]],629);
    skin([[.181,.049,.454,.548],[.336,.055,.595,.649],[.664,.019,.656,.692],[.928,.065,.574,.582],[1.058,.052,.31,.365],[1.129,.036,.203,.197]],783);
  }else{
    skin([[-1.203,-.13,.122,.184],[-1.129,-.053,.338,.382],[-.895,.022,.558,.553],
      [-.584,.018,.691,.711],[-.349,.05,.719,.666],[.13,-.012,.451,.502]],924);
    // Main dorsal plate and the separate, short scutellum.
    skin([[-.65,.311,.434,.577],[-.547,.406,.513,.694],[-.257,.42,.604,.797],
      [.244,.338,.681,.863],[.613,.295,.584,.772],[.84,.206,.452,.654],[.986,.064,.272,.439],
      [1.017,.026,.129,.154]],1869,m.black,{radial:.846,tex:(u,v)=>[u*1.5,v*2.5]});
    skin([[-1.008,.231,.06,.209],[-.897,.395,.131,.296],[-.734,.587,.221,.49],
      [-.602,.648,.21,.613],[-.507,.682,.11,.558]],476,m.chest);
    // Front neck shield curves down around the foreleg sockets.
    skin([[.306,-.133,.487,.528],[.627,-.076,.588,.772],[.789,.002,.536,.724],
      [.992,-.021,.377,.623],[1.118,-.036,.266,.398],[1.177,-.041,.142,.177]],627);
    oval(g,m.chest,-.054,-.302,0,.889,.431,.806,-.04,29);
  }
  oval(g,m.link,1.138,-.077,0,.309,.296,.344,-.21,21);
  coat.mount(g,m.bristle);fuse(g);
  flanks(g,m,-1,worker);flanks(g,m,1,worker);
  waist(g,m,worker);
  return g
}
