import * as T from 'three';
import {sat,random,mix,clip,sin,sqrt,min,max,hypot,floor} from '../burrow/form.js';

// Leaf space in hundredths of a blade. The same atlas feeds both surfaces,
// the water lens and the translucent edge. No footage or downloaded textures.
const inPlane=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);
const Q=(a,b,c,t)=>inPlane(inPlane(a,b,t),inPlane(b,c,t),t);
const arc=(a,b,c,d,t)=>inPlane(Q(a,b,c,t),Q(b,c,d,t),t);

// Intersect a cell with one perpendicular bisector. Neighbours are drawn
// from a jittered grid. Short lengths disappear and some endings branch
// inside an areole. The map is continuous through the capillary mesh.
function cut(points,x,y,a,b){
  const dx=a-x,dy=b-y,u=.5*(x+a),v=.5*(y+b);
  let out=[],p=points.at(-1),s=(p[0]-u)*dx+(p[1]-v)*dy;
  for(const q of points){
    const t=(q[0]-u)*dx+(q[1]-v)*dy;
    if((s>0)!==(t>0))out.push(inPlane(p,q,s/(s-t)));
    if(t<=0)out.push(q);
    s=t;p=q
  }
  return out
}
function meshwork(c,leaf,R,space,weight,strength){
  const {margin}=leaf;
  const n=Math.ceil(102/space)+6;
  const points=[];
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)points.push([
    space*(i-3+.92*R())-1,space*(j-3+.92*R())-51
  ]);
  const warp=([x,y])=>[x+.18*sin(.74*y+.457*x)+.26*sin(.294*y-.133*x),
    y+.11*sin(1.79*x+1.03*y)+.25*sin(.443*x-.136*y)];
  c.lineWidth=weight;
  c.strokeStyle='rgba(255,0,0,'+strength+')';
  let count=0;
  c.beginPath();
  for(let i=2;i<n-2;i++)for(let j=2;j<n-2;j++){
    const [x,y]=points[i*n+j];
    if(y<margin(x,-1)-2||y>margin(x,1)+2)continue;
    const s=space*2;
    let p=[[x-s,y-s],[x+s,y-s],[x+s,y+s],[x-s,y+s]];
    for(let k=i-2;k<=i+2;k++)for(let l=j-2;l<=j+2;l++){
      if(k!==i||l!==j)p=cut(p,x,y,...points[k*n+l])
    }
    const ring=p.map(warp);
    for(let a=0,b=p.length-1;a<p.length;b=a++){
      if(p[b][1]>p[a][1]||R()<.078)continue;
      const left=ring[a],right=ring[b],d=dist(left,right);
      if(d<space*.089)continue;
      const m=warp(inPlane(p[a],p[b],.5));
      c.moveTo(...left);
      c.quadraticCurveTo(m[0]+d*(R()-.5)*.29,m[1]+d*(R()-.5)*.29,...right);
      if(d>space*.58&&R()<.57){
        const centre=warp([x,y]);
        const near=inPlane(m,centre,.37+.46*R());
        c.moveTo(...m);c.lineTo(...near);
        if(R()<.66){
          c.lineTo(near[0]+space*.18,near[1]+space*.078);
          c.moveTo(...near);c.lineTo(near[0]-space*.078,near[1]+space*.234)
        }
      }
    }
    if(++count%520===0){c.stroke();c.beginPath()}
  }
  c.stroke()
}

export function net(leaf){
  const {mid,span,shape}=leaf,R=random(159+shape*3311);
  const order=[];
  const rows=(sign)=>{
    const on=(x,w)=>[x,mid(x)+sign*span(x,sign)*w];
    const ribs=[];
    // A long basal pair. The upper laterals gradually rotate into the tip.
    const start=[1.62,8.47,19.56,31.46,44.68,56.83,67.26,75.72,83.27,90.31,95.6];
    const end=[15.58,26.91,40.27,53.38,65.41,74.78,81.34,86.72,92.3,96.3,98.92];
    for(let i=0;i<start.length;i++){
      const f=i<7?1:1-i*.064;
      const a=start[i]+(sign>0?.81:-.142)*f+(R()-.5)*min(1.14,2.64*f);
      const x=end[i]+(sign>0?.672:-.346)*f+(R()-.5)*min(1.3,2.36*f);
      const s=.84+R()*.094,w=sign*span(x,sign)*s;
      const b=on(a,0),e=on(x,s);
      const f1=i===0?.128:.204+R()*.107;
      const m=[mix(a,x,f1),mix(mid(a),mid(x),f1)+w*.362];
      const n=[mix(a,x,.573),mix(mid(a),mid(x),.573)+w*.847];
      const at=t=>{
        const p=arc(b,m,n,e,t);
        const x=p[0],z=mid(x),height=span(x,sign);
        const edge=sat((a-41)/33);
        p[1]=z+sign*min(.962*height,mix(max(0,(p[1]-z)*sign),height*s*t**1.054,edge));
        return p
      };
      ribs.push({a,x,at,i});
      const width=(i===0?.488:i<5?.392:.281)*max(.38,1-a*.0076);
      order.push({at,width,h:.89,kind:'side'})
    }
    // The first secondary and the margin share the basal strip.
    for(let j=0;j<8;j++){
      const t=.149+j*.103,r=ribs[0].at(t),p=on(.87+13.67*t*t,.949);
      const control=inPlane(r,p,.45);control[1]+=sign*.98;
      order.push({at:u=>Q(r,control,p,u),width:.157,h:.49})
    }
    for(let i=1;i<ribs.length;i++){
      const now=ribs[i],last=ribs[i-1];
      const f=clip((now.x-last.x)*.017+.666+R()*.106,.58,.891);
      const a=last.at(1),b=now.at(f);
      const halo=on(mix(last.x,now.x,.497),.957);
      const elbow=on(mix(last.x,now.x,.298),.947);
      const rail=t=>arc(a,elbow,halo,b,t);
      order.push({at:rail,width:mix(.234,.079,i/10),h:.665});
      const rows=max(4,Math.round(2.8+span(now.a,sign)*.237));
      for(let j=0;j<rows;j++){
        const p=(j+R()*.36+.47)/rows;
        const u=clip(p+.081,.03,.993),v=clip(f*p+.02+R()*.09,.02,f);
        const A=last.at(u),B=now.at(v),lim=min(.99,dist(A,B)*.119);
        const l=inPlane(A,B,.314),r=inPlane(A,B,.691);
        l[1]+=sign*lim*(.12+R());r[1]+=sign*lim*(R()-.373);
        const bend=t=>arc(A,l,r,B,t);
        order.push({at:bend,width:.096+.084*R(),h:.449+R()*.162});
        const k=R()*.4+.309,M=bend(k);
        const N=R()>.54?last.at(min(1,u+.4/rows)):now.at(min(f,v+.431/rows));
        const q=inPlane(M,N,.587);q[0]+=.42*(R()-.32);
        order.push({at:t=>Q(M,q,N,t),width:.084,h:.362});
        if(j===0){
          const c=[mix(now.a,last.a,R()*.31+.26),0];c[1]=mid(c[0]);
          order.push({at:t=>Q(c,[c[0]+1,mix(c[1],M[1],.644)],M,t),width:.188,h:.615})
        }
      }
      for(let j=0;j<4;j++){
        const p=on(mix(last.x,now.x,(j+.37)/4),.989);
        const r=rail((j+.23)/4);
        const m=inPlane(r,p,.52);m[0]-=.43;
        order.push({at:t=>Q(r,m,p,t),width:.11,h:.431})
      }
    }
  };
  rows(-1);rows(1);
  order.push({at:t=>[t*100,mid(t*100)],width:1.336,h:1,kind:'main'});
  return order.sort((a,b)=>a.width-b.width)
}

export function atlas(leaf,lean=false){
  const size=lean?1536:2560,R=random(199151+leaf.shape*3361);
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;
  const c=canvas.getContext('2d',{alpha:false});
  c.scale(size/102,size/102);c.translate(1,51);
  c.lineCap='round';c.lineJoin='round';
  meshwork(c,leaf,R,lean?.814:.652,.066,.245);
  const vein=net(leaf);
  for(const {at,width,h,kind} of vein){
    const n=kind==='main'?136:kind==='side'?32:10;
    const line=[];
    for(let i=0;i<=n;i++){
      const [x,y]=at(i/n);
      const radius=.5*width*(kind?1-.906*i/n:.81+R()*.323);
      line.push({x,y,r:radius})
    }
    const outline=(k,r)=>{
      c.beginPath();
      for(const side of [-1,1])for(let i=0;i<=n;i++){
        const j=side===1?n-i:i;
        const {x,y,r}=line[j],a=line[max(j-1,0)],b=line[min(j+1,n)];
        const d=hypot(a.x-b.x,a.y-b.y)||1;
        c.lineTo(x+side*k*r*(a.y-b.y)/d,y+side*k*r*(b.x-a.x)/d)
      }
      c.closePath();c.fillStyle='rgba(255,0,0,'+r+')';c.fill()
    };
    if(kind){
      outline(5.87,.074);outline(2.087,.236);
      outline(1.21,.641);outline(.848,h)
    }else{
      outline(2.14,.097);outline(.914,h)
    }
  }
  function touch(x,y,r,col){
    const g=c.createRadialGradient(x,y,r*.14,x,y,r);
    g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
  }
  c.globalCompositeOperation='lighter';
  for(let i=0;i<372;i++){
    const x=R()*100,k=R()<.5?-1:1;
    const y=leaf.mid(x)+k*leaf.span(x,k)*R();
    touch(x,y,.89+R()**2.7*19,i%4?'#0000ff2f':'#0000ff16')
  }
  for(let i=0;i<91;i++){
    const x=3+R()*91,k=R()<.5?-1:1;
    const y=leaf.mid(x)+k*leaf.span(x,k)*(.136+.869*Math.sqrt(R()));
    const extent=.089+.396*R()**4;
    const r=i%6===1?extent*1.236:extent*.548;
    touch(x,y,r*2.37,'#00ff0030');
    touch(x,y,r,'#00ff00ef');
    if(i%8===1){
      for(let j=0;j<8;j++)touch(x+R()*1.4-.69,y+R()*1.2-.6,.052+R()*.17,'#00ff00da')
    }
  }
  for(const sign of [-1,1]){
    c.beginPath();
    for(let i=0;i<=536;i++)c.lineTo(i*100/536,leaf.margin(i*100/536,sign));
    c.lineWidth=.36;c.strokeStyle='#ff000097';c.stroke()
  }
  if(leaf.scar){
    c.beginPath();
    for(let i=0;i<=300;i++)c.lineTo(51.5+.088*i,leaf.margin(51.5+.088*i,-1));
    c.lineWidth=.528;c.strokeStyle='#00ff00ce';c.stroke();
    c.lineWidth=1.83;c.strokeStyle='#00ff002d';c.stroke()
  }
  const map=new T.CanvasTexture(canvas);
  map.flipY=false;map.colorSpace=T.NoColorSpace;map.anisotropy=4;map.needsUpdate=true;
  return {map,vein}
}
export function detail(){
  const n=384,R=random(71338),data=new Uint8Array(n*n*4);
  for(let j=0;j<data.length;j++)data[j]=floor(R()*256);
  const texture=new T.DataTexture(data,n,n,T.RGBAFormat);
  texture.minFilter=T.LinearMipMapLinearFilter;texture.magFilter=T.LinearFilter;
  texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.generateMipmaps=true;texture.needsUpdate=true;
  return texture
}
