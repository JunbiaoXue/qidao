import {T,vec,PI,sin,sqrt,max,mix,lerp,part,ink,rod,ball} from './lathe.js';
const up=vec(0,1,0),gold=ink(0xde8532,.429,0,8,.113),dark=ink(0x452014,.43),chitin=ink(0x7d3f19,.51,0,8);

function stalk(parent,r,s,kind){
  const g=part(parent);
  if(kind!==2){
    rod(g,kind?gold:chitin,[0,0,0],[0,1,0],r,s,9);
    ball(g,dark,0,1,0,s*1.324,.066,s*1.324,10);
    ball(g,gold,0,.12,0,r*1.184,.129,r*1.17,10);
    const n=kind===1?10:5;
    for(let i=0;i<n;i++){
      const h=(i+1)/(n+1),d=1-i%2*2,w=mix(r,s,h);
      rod(g,dark,[0,h,d*w*.94],[.046,h+.05,d*(w+.082)],.0089,.0008,5)
    }
  }else{
    // Five short tarsomeres and the pair of fine claws.
    for(let i=0;i<5;i++){
      const y=.2*i,d=(i%2?1:-1),v=r*(1-i*.081);
      rod(g,i<2?gold:chitin,[0,y,0],[0,y+.219,0],v,v*.914,7);
      rod(g,dark,[0,y+.153,d*v],[.017,y+.244,d*(v+.06)],.009,.001,4);
      ball(g,dark,0,y+.191,0,v,.013,v,7)
    }
    for(const d of [-1,1])rod(g,dark,[0,.913,.013*d],[0,1.,.057*d],.017,.006,5)
  }
  const v=vec();
  return (a,b)=>{
    v.subVectors(b,a);
    g.position.copy(a);g.scale.y=max(.00001,v.length());
    g.quaternion.setFromUnitVectors(up,v.normalize())
  }
}
export function hinge(a,b,hint,l,m){
  const v=b.clone().sub(a);
  const d=max(.000001,v.length());v.multiplyScalar(1/d);
  const along=(d*d+l*l-m*m)/max(.000001,2*d);
  const height=sqrt(max(0.,l*l-along*along));
  const side=hint.clone().addScaledVector(v,-hint.dot(v)).normalize();
  return a.clone().addScaledVector(v,along).addScaledVector(side,height)
}
export function stepper(root,insect,floor){
  const legs=[];
  const {body,pair}=insect;
  for(const s of [-1,1])for(let i=0;i<3;i++){
    const start=vec(.427-.411*i,-.243,.309*s);
    const toe=vec([1.58,.135,-1.856][i],0,[1.131,1.58,1.266][i]*s);
    toe.y=floor(toe.x,toe.z)+.0178;
    const anchor=toe.clone().add(vec((i-1)*.352,.283,-.217*s));
    const end=vec();
    const upper=stalk(root,.083,.049,0),lower=stalk(root,.058,.034,1),endJoint=stalk(root,.03,.018,2);
    const l=[.981,1.038,1.297][i],m=[1.124,1.224,1.412][i];
    const hint=vec([.513,.17,-.422][i],.735,s*.687);
    const rest=hint.clone(),local=pair[s===-1?0:1],comb=vec();
    legs.push({i,s,local,l,m,toe,start,upper,lower,endJoint,a:vec(),b:vec(),c:vec(),d:vec(),hint,rest,anchor,end,comb})
  }
  const die=new T.Matrix4();
  return {legs,step(t,u,wash,lift){
    root.updateWorldMatrix(true,true);
    die.copy(root.matrixWorld).invert();
    for(const q of legs){
      const {i,s,local,a,b,c,d,anchor,hint,rest,comb}=q;
      a.copy(q.start).applyMatrix4(body.matrix);
      d.copy(q.toe);c.copy(anchor);hint.copy(rest);
      if(i===0&&wash>.0001){
        const n=.46+.506*sin(8.297*u+s*.447);
        const xx=.178+.451*sin(n*PI),yy=.754-1.469*n;
        comb.set(xx,yy,s*sqrt(max(.032,1.-xx*xx-yy*yy))).normalize().multiplyScalar(1.039);
        comb.applyMatrix4(local.matrixWorld).applyMatrix4(die);
        d.lerp(comb,wash);d.y+=.184*sin(PI*wash);
        c.lerp(comb.add(vec(.243,-.341,.237*s)),wash);
        hint.lerp(vec(.33,-.831,1.44*s),wash)
      }
      if(lift>.0001){
        const tangle=vec([.72,-.32,-1.425][i],-.72+.071*sin(14.*t+i),.793*s);
        d.lerp(tangle.applyMatrix4(body.matrix),lift);
        c.lerp(tangle.add(vec(.331,.246,.031*s)),lift);
        hint.lerp(vec(.233,.13,.883*s),lift)
      }
      b.copy(hinge(a,c,hint,q.l,q.m));q.upper(a,b);q.lower(b,c);q.endJoint(c,d)
    }
  }}
}
