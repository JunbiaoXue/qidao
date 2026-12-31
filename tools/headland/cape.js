/* Slates along two seaward faults. The path is cut into the same surface the
 * vegetation, steps and landings sample. No camera-facing layers. */
import {PI,TAU,sin,cos,atan2,hypot,abs,sqrt,min,max,dice,choose,stain,leaf,glow,
  tint,plus,sub,mul,mix,lerp,clamp,smooth,above,dir,cross,axes} from './stone.js';
import {cottage,cottageYaw,signal,seat} from './keeper.js';
export const path=[[0,9.57,3.536],[-.427,9.53,5.16],[-2.83,9.25,6.74],[-5.361,9.01,7.52],
  [-7.968,8.943,7.245],[-10.446,8.051,7.426],[-11.561,7.552,8.55],[-13.273,5.925,10.529],
  [-15.526,4.47,11.4],[-17.06,2.681,13.604],[-18.133,1.15,15.525],[-18.97,1.15,17.451]];
const road=path.slice(1).map((b,i)=>{
  const a=path[i],dx=b[0]-a[0],dz=b[2]-a[2],len=hypot(dx,dz),inv=1/len;
  return {a,b,dx,dz,len,inv,side:[dz*inv,0,-dx*inv],yaw:atan2(dx,dz)};
});
export function close(x,z){
  let best=1e5,y=0,index=0;
  for(let i=0;i<road.length;i++){
    const r=road[i],u=x-r.a[0],v=z-r.a[2],s=clamp((u*r.dx+v*r.dz)*r.inv*r.inv);
    const dx=u-r.dx*s,dz=v-r.dz*s,d2=dx*dx+dz*dz;
    if(d2<best){best=d2;y=lerp(r.a[1],r.b[1],s);index=i}
  }
  return {d:sqrt(best),y,index};
}
export function keeper(x,z){
  const dx=x-cottage[0],dz=z-cottage[2],c=cos(cottageYaw),s=sin(cottageYaw);
  return max(abs(dx*c-dz*s)-2.956,abs(dx*s+dz*c-.33)-3.837);
}
function rim(a){
  return 1+.047*sin(3*a)+.029*cos(7*a-.1)+.038*sin(5*a+.12)+.018*cos(19*a+1.42)
}
function polar(a,u){
  const r=u*rim(a);
  return [21.7*r*sin(a)-.824,15.203*r*cos(a)+.197];
}
export function radius(x,z){
  x=(x+.824)/21.7;z=(z-.197)/15.203;return hypot(x,z)/rim(atan2(x,z));
}
export function ground(x,z){
  const r=radius(x,z),a=min(1,r*1.27);
  const exposed=smooth(.3,.92,r);
  const relief=.51*sin(x*.74-z*.17)+.41*cos(z*.94+x*.42)+.21*sin(x*1.4+z*2.4);
  let h=9.565-2.367*r*r-9.36*smooth(.6,1.061,r)+exposed*relief+.057*a*cos(x*3+z*2);
  h=lerp(9.568,h,smooth(2.857,5.996,hypot(x,z)));
  if(x>6&&z<-2){
    const d=hypot(x-seat[0],z-seat[2]);
    h=lerp(seat[1]-.106,h,smooth(1.09,1.768,d));
  }
  if(x<=2&&z>-4.6){
    h=lerp(cottage[1]-.074,h,smooth(-.12,1.857,keeper(x,z)));
    if(z>1.7&&z<18.1){
      const p=close(x,z);
      const end=smooth(13.76,16.03,z);
      h=lerp(p.y-.153-.318*smooth(10,14,z)-4*end,h,smooth(.68,2.518,p.d))
    }
  }
  return h;
}
const rockPalette=[0x716568,0x6b6565,0x51535f,0x4c5261,0x786e6b,0x4e5263];
const strata=[0x988377,0x5e636c,0x615e65,0x3c4859,0x686161,0x9d8c79];
// A low angular cap with slanted, interrupted bedding planes. Thin lighter
// bands are mineral seams, not waterline paint.
export function crag(m,rng,center,rx,h,rz,yaw=0,grade=1,low=false){
  const count=low?5:6+Math.floor(rng()*3),slope=sin(yaw)*.216-.051;
  const points=Array.from({length:count},(_,j)=>{
    const a=TAU*(j+rng()*.45)/count,k=.8+.33*rng();
    return [rx*sin(a)*k,rz*cos(a)*k,.921-.223*rng()]
  });
  const col=stain(choose(rng,rockPalette),grade);
  m.local(center,yaw,()=>{
    let last;
    const layers=low?[[-.96,1],[.64,.786]]:[[-1,.85],[-.03,1],[.59,.866],[.946,.51]];
    for(const [i,[y,r]] of layers.entries()){
      const ring=points.map(([x,z,t])=>{
        const u=x*r+rx*(.222*y+rng()*.094),v=z*r;
        return [u,h*(y*t+.09*rng())+u*slope,v];
      });
      if(i)for(let j=0;j<count;j++){
        const a=(j+1)%count;
        const pigment=stain(col,.664+rng()*.35+.061*i);
        m.tri(last[j],last[a],ring[a],pigment);
        m.tri(last[j],ring[a],ring[j],stain(pigment,1.08+.095*rng()));
        if(!low&&rx>.88&&i===2&&rng()>.37){
          const p=mix(last[j],ring[a],.21),q=mix(last[a],ring[a],.21);
          const r=mix(last[j],ring[a],.294),s=mix(last[a],ring[a],.294);
          const outward=mul(dir(cross(sub(q,p),sub(r,p))),.0114);
          m.quad(plus(p,outward),plus(q,outward),plus(s,outward),plus(r,outward),stain(pigment,1.304))
        }
      }
      last=ring;
    }
    const peak=[rx*.09,.912*h,rz*.16];
    for(let j=0;j<count;j++)m.tri(last[j],last[(j+1)%count],peak,tint(stain(col,1.24),0xc29b72,.115*rng()));
  });
}
function soil(m,rng){
  const n=142,layers=38;
  let last;
  const color=([x,y,z])=>{
    const noise=.26*cos(x*1.56+z*.147)+.14*sin(x*.46-z*1.373)+.22*cos(z*2.74-x*.515);
    const tone=tint(0x84924e,0xc29d60,clamp((8.728-y)*.224+.366+noise));
    const g=y<4.7?choose(rng,strata):tint(0x716259,tone,smooth(5,8,y+noise));
    return stain(g,.903+rng()*.145);
  };
  const center=[-.824,ground(-.824,.197),.197];
  for(let i=1;i<=layers;i++){
    const r=i*1.21/layers;
    let ring=[];
    for(let j=0;j<n;j++){
      const a=(j+.607*(i%2)+.195*rng())*TAU/n;
      const [x,z]=polar(a,r+(rng()-.5)*.009);
      ring.push([x,ground(x,z),z]);
    }
    for(let j=0;j<n;j++){
      const k=(j+1)%n;
      if(!last){m.tri(center,ring[j],ring[k],color(ring[j]));continue}
      const a=last[j],b=last[k],c=ring[k],d=ring[j],u=color(mix(a,c,.5));
      if(i%2){m.tri(a,d,b,u);m.tri(d,c,b,stain(u,.93+.136*rng()))}
      else {m.tri(a,c,b,u);m.tri(a,d,c,stain(u,.97+.088*rng()))}
    }
    last=ring;
  }
}
function slate(m,rng) {
  const rocks=[];
  for(const [rad,n,scale] of [[.816,39,2.17],[.959,52,2.108],[1.041,52,1.59],[1.169,51,.943],[1.29,45,.536]]){
    for(let i=0;i<n;i++){
      const a=TAU*(i+.842*rng())/n;
      const [x,z]=polar(a,rad+(rng()-.5)*.063);
      const w=(.723+.926*rng())*scale,d=(.653+.469*rng())*scale;
      if(close(x,z).d<1.7+max(w,d)||hypot(x+18,z-19)<5)continue;
      const ht=scale*(.69+.71*rng());
      const top=rad<.9?min(ground(x,z)+.43*ht,8.572):max(-.937*rng(),ground(x,z)+.414*ht);
      const y=rad<1?top-.43*ht:top;
      crag(m,rng,[x,y,z],w,ht,d,-.37+.642*rng(),.868+.28*rng(),rad>1.2);
      if(y-ht<1.2)rocks.push({x,z,w,d,top:y+.83*ht});
    }
  }
  // Loose tablets near the rim.
  for(let i=0;i<94;i++){
    const [x,z]=polar(rng()*TAU,.42+.376*rng()),y=ground(x,z);
    const w=.125+.68*rng()**2;
    if(keeper(x,z)<.83||close(x,z).d<1.53||hypot(x,z)<4)continue;
    crag(m,rng,[x,y,z],w,w*.71,w*.58,rng(),1.041,true);
  }
  for(const [x,z,w,h,d] of [[29,4,3.1,2.7,2.32],[-27,11,3,2,1.67],[19,21,2,1.2,1.21],
    [32,-16,2.41,1.74,2.8],[-39,2,3.5,2.93,2.73],[26,18,2.45,1.8,1.89],[-5,-27,2.65,2.07,2.15]]){
    for(let i=0;i<6;i++){
      const k=i?.135+.48*rng():1,u=x+(rng()-.5)*w*(i?3:0),v=z+(rng()-.5)*d*(i?3:0);
      crag(m,rng,[u,-.14,v],w*k,h*k,d*k,.5*rng());
      rocks.push({x:u,z:v,w:w*k,d:d*k,top:h*k*.81});
    }
  }
  return rocks
}
export const lanterns=[];
export function walkway(m,rng){
  lanterns.length=0;
  for(const [i,r] of road.entries()){
    const rise=abs(r.a[1]-r.b[1]);
    const n=max(Math.round(r.len/(i<4?.434:.337)),Math.ceil(rise/.205));
    const step=rise/n,k=r.len/n;
    const width=i<5?1.62:1.47;
    for(let j=0;j<n;j++){
      const p=mix(r.a,r.b,(j+.5)/n);
      const y=p[1];
      if(i<5){
        m.block(above(p,-.177+.0037*(j%2)),width+.114*rng(),.32+step,k+.076,
          stain(0xc0996b,.916+.171*rng()),r.yaw);
      }else{
        m.block(above(p,-.24),width,.482,k+.018,0x655c55,r.yaw);
        if(i>=7){
          const height=min(p[1]+.726+i*.031,1.47+max(0.,(p[2]-10.65)*.406));
          const blocks=Math.ceil(height/.56),depth=height/blocks;
          for(let l=0;l<blocks;l++){
            m.block(above(p,-.392-(l+.5)*depth),width-.095-.019*sin(l*1.763+j*.1),depth+.004,k+.057,
              stain(0x756e67,.935+.086*cos(l*1.711+j*.61)),r.yaw)
          }
        }
        m.block(above(p,-.021-.004*(j%2)),width+.057,.135,k+.042,stain(0xb7a18b,.85+rng()*.237),r.yaw);
      }
      if(i<4||j%4||(i>4&&!j))continue;
      for(const s of [-1,1]){
        if(s>0&&i<=5)continue;
        const q=plus(p,mul(r.side,s*(width*.5+.022)));
        m.block(above(q,.276),.101,1.306,.113,0x8e6341,r.yaw);
        m.block(above(q,.966),.136,.091,.141,0x534539,r.yaw);
      }
    }
    // Rest both ends of each sloped handrail on a terminating upright.
    if(i>=4)for(const s of [-1,1]){
      if(s>0&&i<=5)continue;
      const end=plus(r.b,mul(r.side,s*(width*.5+.022)));
      if(i===6&&s>0){
        const start=plus(r.a,mul(r.side,.757));
        m.block(above(start,.279),.115,1.375,.113,0x845738,r.yaw)
      }
      const next=road[i+1];
      if(next){
        const other=plus(r.b,mul(next.side,s*((i<4?.81:.735)+.022)));
        for(const h of [.498,.91])m.rod(above(end,h),above(other,h),.087,.092,0x684832)
      }
      m.block(above(end,.291),.117,1.361,.115,0x82593d,r.yaw);
      m.block(above(end,.968),.136,.081,.136,0x534539,r.yaw);
      for(const h of [.498,.91]){
        const side=mul(r.side,s*(width*.5+.022));
        m.rod(plus(above(r.a,h),side),plus(above(r.b,h),side),.087,.092,0x684832)
      }
    }
    if(i%2===1||i===0){
      const spot=plus(mix(r.a,r.b,.217),mul(r.side,i<4?-.961:-.901));
      signal(m,spot);lanterns.push(above(spot,1.076));
    }
  }
}
export function promontory(m){
  soil(m,dice(453));const rocks=slate(m,dice(7982211));walkway(m,dice(24));return rocks;
}
