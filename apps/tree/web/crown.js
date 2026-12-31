/* The plate follows recorded branch endpoints and leaf counts. Perspective,
 * surface detail and the side of a blade facing the sun are illustrative. */
(function(){
  'use strict';
  const {sin,cos,PI,min,max,abs,sqrt,hypot,floor}=Math;
  const greens=['#14342c','#1c4631','#27552e','#32652f','#45782e','#5a8932','#75a138','#97b341','#b9cb50','#d7da6a','#e0e989'];
  const reds=['#501625','#701828','#861d22','#a4281f','#b32916','#cb3918','#df4916','#e76518','#ef8a20','#f5a927','#ffcb44'];
  const atlas=new Map();
  let vignette,beyond;
  // A branch that merely crosses the line of sight sits behind the focal
  // plane. Downsampling keeps this separation even on canvases without filter.
  function background(c,through){
    if(!beyond){
      beyond=document.createElement('canvas');beyond.width=392;beyond.height=164
    }
    const b=beyond.getContext('2d');
    b.save();b.filter='blur('+(through?2.45:1.69)+'px)';
    b.drawImage(c.canvas,-4,-2,400,168);b.restore();
    c.save();c.globalAlpha=.998;c.drawImage(beyond,4,2,384,160,0,0,980,410);c.restore()
  }
  // Outside the focal plane the soft image fades in continuously along the
  // same limbs. This also avoids a visible cut at a branch junction.
  function depthOfField(c){
    if(!vignette){
      vignette=document.createElement('canvas');vignette.width=490;vignette.height=205
    }
    const b=vignette.getContext('2d');
    b.clearRect(0,0,490,205);b.save();b.filter='blur(2.35px)';
    b.drawImage(c.canvas,0,0,490,205);b.filter='none';
    const mask=b.createRadialGradient(212,98,58,212,98,217);
    mask.addColorStop(0,'#fff0');mask.addColorStop(.43,'#ffffff42');
    mask.addColorStop(.85,'#fffffff7');mask.addColorStop(1,'#fff');
    b.globalCompositeOperation='destination-in';b.fillStyle=mask;b.fillRect(0,0,490,205);b.restore();
    c.drawImage(vignette,0,0,980,410)
  }
  // Pre-paint a small set of blades. At branch scale, the same plate has
  // enough resolution for the secondary veins and the turned lower edge.
  function blade(warm,tone,shape){
    const key=Number(warm)*100+tone*4+shape;
    if(atlas.has(key))return atlas.get(key);
    const image=document.createElement('canvas');image.width=136;image.height=160;
    const c=image.getContext('2d'),swatch=warm?reds:greens;
    const tint=k=>swatch[max(0,min(10,tone+k))];
    c.translate(68,149);c.scale(1.44,1.44);c.lineCap='round';c.lineJoin='round';
    const curl=[0,7,-8,4][shape],lift=[0,7,-3,5][shape],mid=curl*.53;
    const rim=c.createLinearGradient(-32,0,19,-91);
    rim.addColorStop(0,tint(-2));rim.addColorStop(.42,tint(-1));rim.addColorStop(.82,tint(1));rim.addColorStop(1,tint(2));
    const edge=()=>{
      c.beginPath();c.moveTo(0,0);
      c.bezierCurveTo(-12,-4,-27+mid,-21-lift,-38+mid,-38-lift);
      c.bezierCurveTo(-38+mid,-45-lift,-17+mid,-70,-6+curl,-81);
      c.quadraticCurveTo(-2+curl,-87,curl*1.48,-99);
      c.bezierCurveTo(3+curl,-91,4+curl,-83,10+curl,-77);
      c.bezierCurveTo(19+mid,-67,36+mid,-50+lift,38+mid,-43+lift);
      c.bezierCurveTo(27+mid,-22+lift,12,-6,0,0);c.closePath()
    };
    edge();c.fillStyle=rim;c.fill();
    c.save();c.clip();
    const fold=c.createLinearGradient(0,-18,21,-69);
    fold.addColorStop(0,'#16332226');fold.addColorStop(.44,'#ffeea932');fold.addColorStop(.9,'#ffffc138');
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(mid*.4,-58,curl*1.4,-98);
    c.lineTo(61,-100);c.lineTo(61,0);c.fillStyle=fold;c.fill();
    for(let j=0;j<6;j++){
      const y=6+j*12,dx=mid*(y/91+.62*(y/90)**2),span=[28,36,33,26,19,10][j];
      for(const sign of [-1,1]){
        const x=dx+span*sign+mid*.34;
        const tip=-y-21+sign*lift*.7;
        c.beginPath();c.moveTo(dx,-y);c.bezierCurveTo(x*.53,-y-9,x*.7,tip+3,x,tip);
        c.lineWidth=j<3?.75:.56;c.strokeStyle='#fff9c367';c.stroke();
        for(let n=0;n<3;n++){
          const k=.29+.21*n;
          c.beginPath();c.moveTo((1-k)*dx+k*x,-y+(tip+y)*k);
          c.quadraticCurveTo((k+.13)*x,-y+(tip+y)*k-4,(k+.16)*x,-y+(tip+y)*k-9);
          c.lineWidth=.46;c.strokeStyle='#fff4bb48';c.stroke()
        }
      }
    }
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(mid*.4,-58,curl*1.4,-98);
    c.strokeStyle='#1e241d63';c.lineWidth=2.4;c.stroke();c.strokeStyle='#fbf3bca9';c.lineWidth=1.23;c.stroke();
    c.restore();edge();c.lineWidth=.75;c.strokeStyle=tone>4?'#ffed949c':'#deeea752';c.stroke();
    atlas.set(key,image);return image
  }

  window.YimuCrown=function(c,v,{out,s,close,reference,selected,rng,curve,dot,line,grad,clamp}){
    const bs=v.branches,chosen=bs.find(b=>b.i===selected)||bs[bs.length-1];
    const young=v.seasons===1,emerging=young&&v.stage==='tree'&&v.height<6&&Yimu.cal(v.at).m<9;
    const h=max(v.height,9),spread=max(12,...bs.map(b=>abs(b.x)));
    // Frame short seedlings more closely until their stem fills the plate.
    // A paired exposure always uses the supplied scale and origin.
    const seedScale=young?7.6+49*clamp(1-v.height/26)/max(.01,v.height):7.6;
    const wide=min(seedScale,292/max(.01,v.height),young?Infinity:301/spread);
    const magnified=young?max(12,395/max(.01,v.height)):clamp(235/max(4,chosen.len),5,28);
    const scale=reference?.scale||(young&&v.height===0?(close?26:7.6):close?magnified:wide);
    const visit=close&&v.visitor&&chosen.i===v.perch;
    const bird=visit&&(v.visitor==='白头鹎'||v.visitor==='乌鸫');
    const larval=v.visitor==='食叶幼虫'&&v.perch;
    const flank=chosen.angle<0?-1:1;
    const dx=reference?.dx??(visit?(bird?343:v.visitor==='访花蜂'?456:425-86*flank)-chosen.x*scale:close?425-(young?chosen.x:chosen.x*.71+chosen.x0*.29)*scale:425);
    const dy=reference?.dy??(visit?(bird?190:v.visitor==='访花蜂'?246:243)+chosen.y*scale:close?max(453,young?127+chosen.y*scale:198+(chosen.y*.71+chosen.y0*.29)*scale):352);
    const inFocus=b=>close&&(b.i===chosen.i||b.parent===chosen.i||!visit&&(b.i===chosen.parent||b.parent===chosen.parent));
    const xy=(x,y)=>[dx+x*scale,dy-y*scale];
    out.camera={scale,dx,dy};
    const mass=new Float32Array(bs.length+1).fill(1),depth=new Float32Array(bs.length+1);
    for(let i=bs.length-1;i>=0;i--){
      const b=bs[i];if(!b.off)mass[b.parent]+=mass[b.i]
    }
    const wood=young&&s<2?['#392f20','#51421c','#7a7829','#b6bc47','#e2d58c']:['#271e1c','#412e28','#5a4438','#8a6d55','#bfa073'];
    const twigs=[],leaves=[],segments=[];
    const hits=out.hits=[],clusters=out.clusters=[],mounted=out.blades=[];
    let diner;
    function hit(i,fromX,fromY,x,y){
      if(max(x,fromX)>=0&&min(x,fromX)<=980&&max(y,fromY)>=0&&min(y,fromY)<=410)
        hits.push({i,x,y,fromX,fromY})
    }
    // Elliptical penumbra and small disconnected shadows, cast to the left.
    function shadow(x,y,w,l,alpha){
      c.save();c.translate(x,y);c.scale(w,l);
      const g=c.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,'#122213bc');g.addColorStop(.65,'#13211662');g.addColorStop(1,'#0f282000');
      c.globalAlpha=alpha;dot(0,0,1,1,g);c.restore()
    }
    if(!close){
      const width=min(242,max(19,h*scale*.26+spread*scale*.58));
      const R=rng(v.seed+32);
      shadow(dx-width*.33,dy+7,width,6+width*.058,.21+v.leaf*.31);
      for(let i=0;i<min(70,bs.length*3+3);i++){
        const d=R()*2-1;
        shadow(dx+width*(d-.32),dy+2+R()*16,(.08+R()*.23)*width,1+R()*5,.05+v.leaf*.13)
      }
      shadow(dx-2,dy+1,min(width*.65,65),6,.94)
    }
    function drawLeaf(x,y,angle,len,warm,tone,shape,aspect,cut=false,id=0,index=-1){
      if(!window.YimuLeaves){
        c.save();c.translate(x,y);c.rotate(angle);
        const width=len*aspect;
        c.drawImage(blade(warm,tone,shape),-.4722*width,-1.035*len,width*.9444,len*1.111);
        c.restore();return
      }
      const art=YimuLeaves.blade(shape,tone,warm,cut,len>58&&(id===chosen.i||cut));
      const side=sin(angle)<0?-1:1,q=Math.atan2(-cos(angle),abs(sin(angle))),k=len/100;
      if(id&&index>=0)mounted.push({branch:id,index,shape,tone,red:warm,scar:cut,
        bitten:cut,x,y,side,r:q,m:k,q:aspect});
      c.save();c.translate(x,y);c.scale(side,1);c.rotate(q);c.scale(k,k);
      c.save();c.scale(1,aspect);c.drawImage(art.image,-4,-51,110,102);
      if(len>43)YimuLeaves.glands(c,warm);
      c.restore();
      if(cut){
        const local=(a,b)=>({x:x+k*side*(a*cos(q)-b*sin(q)),y:y+k*(a*sin(q)+b*cos(q))});
        const pose=t=>{
          c.save();c.translate(x,y);c.scale(side,1);c.rotate(q);c.scale(k,k);
          const larva=YimuLeaves.diner(c,art,t,aspect);
          out.perch={...local(larva.x,larva.y),radius:27*k,i:id,head:local(...larva.head)};
          c.restore()
        };
        const extent=k*104+2;
        diner={pose,bounds:[x-extent,y-extent,x+extent,y+extent]};
        out.diner=true;out.visitorBranch=id
      }
      c.restore()
    }
    for(const b of bs){
      let [x,y]=xy(b.x0,b.y0),[X,Y]=xy(b.x,b.y);
      const R=rng(v.seed+Math.imul(b.i,417637));
      const z=depth[b.i]=b.parent?clamp(depth[b.parent]*.62+(R()-.5)*1.3,-1,1):0;
      if(b.off){X=x+(X-x)*.2;Y=y+(Y-y)*.2}
      if(max(x,X)<-158||min(x,X)>1138||max(y,Y)<-158||min(y,Y)>568)continue;
      if(emerging&&b.len===0&&!reference){Y=close?144:dy-49;if(close)y=448}
      if(!b.off&&X>0&&Y>0&&X<980&&Y<410)out.points.push({x:X,y:Y,i:b.i,fromX:x,fromY:y});
      const vx=X-x,vy=Y-y,L=hypot(vx,vy);
      if(L<.03)continue;
      const nx=-vy/L,ny=vx/L;
      const w=young?clamp(b.r*scale*2,close?9:4.8,close?14:6.7):
        clamp(b.r*scale*(b.children?2.25:1.54)+sqrt(mass[b.i])*.69,.85,close?51:34);
      const parent=bs[b.parent-1];
      const turn=parent&&!young?sin(parent.angle-b.angle)*.16:0;
      const bend=((R()-.5)*.23+.033*nx+turn)*L,jog=((R()-.5)*.22-.28*turn)*L;
      const ax=x+.31*vx+nx*bend,ay=y+.31*vy+ny*bend;
      const bx=x+.71*vx+nx*jog,by=y+.71*vy+ny*jog;
      const taper=b.off?.8:b.children?.67:.36;
      // Offsetting the same curve generates continuous bark furrows and
      // narrow, light-catching ridges along a tapering branch.
      function point(t,q=0){
        const u=1-t,d=q*w*(1-t*(1-taper));
        return [x*u**3+3*u*t*(u*ax+t*bx)+X*t**3+d*nx,
                y*u**3+3*u*t*(u*ay+t*by)+Y*t**3+d*ny]
      }
      twigs.push(segments[b.i]={b,x,y,X,Y,nx,ny,w,L,ax,ay,bx,by,point,taper});
      if(!b.off){
        const n=clamp(Math.ceil(L/21),2,22);
        let a=[x,y];
        for(let j=1;j<=n;j++){
          const p=point(j/n);hit(b.i,...a,...p);a=p
        }
      }
      // Leaf positions stay attached to the same shoot during comparisons.
      const count=b.n,span=clamp(scale*9.2,close?41:16.7,close?94:46);
      const flip=R()<.5?-1:1;
      for(let i=0;i<count;i++){
        const base=emerging?.47:.14;
        const t=base+(1-base)*(i+.38+.55*R())/count;
        const [px,py]=point(t),sign=(i%2?1:-1)*flip;
        const perspective=z*.65+(R()-.5)*.9,front=inFocus(b)?1+perspective*.29:clamp(perspective,-1,.6);
        const l=span*(.69+R()*.61)*(young?.52+.48*clamp(v.height/12):1)*(1-.32*t**5);
        const a=b.angle*.64+sign*(.26+R()*.92+(1-t)*.53);
        const k=l*(.31+.57*R());
        const xp=px+sin(a)*k,yp=py-cos(a)*k;
        const angle=a+sign*(.32+R()*.84-.46*t);
        const spot=R(),warm=spot<v.red,light=clamp(.55*b.light+.24*(1-Y/360)+.23*nx-.23+.12*sign+.26*t);
        const tone=clamp(floor(1.3+4.4*light+2.1*perspective+(close&&b.i===chosen.i?.78:0)+4*(R()-.5)+(s===0?1.6:0)),0,9);
        const shape=floor(R()*4),aspect=.26+.85*sqrt(R());
        const dinner=b.i===larval&&i===count-1;
        // A damaged blade belongs to the same end node at every magnification.
        // Open its visible side towards the reader, leaving its base on the stem.
        if(dinner){
          const side=b.angle<0?-1:1,long=close?137:l*1.09;
          leaves.push({px,py,xp:px+long*.38*side,yp:py-long*.32,
            angle:side*(1.49-.12*spot),l:long,warm,tone:max(6,tone),shape,
            aspect:.86,front:1.6,i:b.i,index:i,dinner:true});
          continue
        }
        if(xp<-l||xp>980+l||yp<-l||yp>410+l)continue;
        leaves.push({px,py,xp,yp,angle,l,warm,tone,shape,aspect,front,i:b.i,index:i});
        if(xp>274&&xp<567&&yp>84&&yp<298&&(!out.honey||spot<.015))out.honey={x:xp,y:yp};
        if(out.glints.length<20&&spot<.12)out.glints.push([xp,yp])
      }
    }
    function woodwork(t){
      const {b,x,y,X,Y,nx,ny,w,L,ax,ay,bx,by,point,taper}=t;
      const R=rng(v.seed+b.i*659 + 1328);
      const twig=w<2,live=b.year===v.seasons&&v.stage==='tree'&&s<2;
      const shades=young?wood:live?['#3f301a','#674728','#8e692e','#a69c45','#e6cb76']:wood;
      function strand(d,q){
        const f=d*w,H=q*w*taper;
        c.moveTo(x+nx*f,y+ny*f);
        c.bezierCurveTo(ax+nx*(.72*f+.28*H),ay+ny*(.72*f+.28*H),
          bx+nx*(.36*f+.64*H),by+ny*(.36*f+.64*H),X+nx*H,Y+ny*H)
      }
      if(twig){
        c.beginPath();strand(0,0);c.strokeStyle=shades[1];c.lineWidth=w*.81;c.stroke()
      }else{
        const sun=nx-.68*ny>0?1:-1;
        // Each bark ribbon turns with the branch. Lighting is strongest
        // on the upper right and falls off at the silhouette.
        const F=w*.54,H=w*taper*.51;
        c.beginPath();strand(-.54,-.51);
        c.bezierCurveTo(X-nx*H+ny*H*1.23,Y-ny*H-nx*H*1.23,X+nx*H+ny*H*1.23,Y+ny*H-nx*H*1.23,X+nx*H,Y+ny*H);
        c.bezierCurveTo(bx+nx*(.36*F+.64*H),by+ny*(.36*F+.64*H),
          ax+nx*(.72*F+.28*H),ay+ny*(.72*F+.28*H),x+nx*F,y+ny*F);
        if(b.parent)c.bezierCurveTo(x+nx*F-ny*F*1.29,y+ny*F+nx*F*1.29,x-nx*F-ny*F*1.29,y-ny*F+nx*F*1.29,x-nx*F,y-ny*F);
        c.closePath();
        c.fillStyle=shades[1];c.fill();
        c.save();c.clip();
        function band(lo,hi,col){
          const a=hi*w*sun,h=a*taper;
          c.beginPath();strand(lo*sun,lo*sun);
          c.lineTo(X+nx*h,Y+ny*h);
          c.bezierCurveTo(bx+nx*(.36*a+.64*h),by+ny*(.36*a+.64*h),
            ax+nx*(.72*a+.28*h),ay+ny*(.72*a+.28*h),x+nx*a,y+ny*a);
          c.closePath();c.fillStyle=col;c.fill()
        }
        band(-.46,-.18,shades[0]+'ba');band(-.07,.48,shades[2]);
        band(.13,.48,shades[3]+'b9');band(.32,.42,shades[4]+'bb');
        if(w>5)band(-.33,-.25,'#fff2d020')
        if(w>3.1){
          const amount=min(140,floor(w*1.35+L*.16));
          for(let i=0;i<amount;i++){
            const f=R(),q=R()-.5,k=min(1,f+.035+R()*.28);
            const a=point(f,q),m=point((f+k)/2,q+.13*(R()-.5)),end=point(k,q+(R()-.5)*.15);
            curve(...a,...m,...end,R()<.58?'#1f110e81':'#fff3c759',.15+w*R()*.048);
            if(i%3===0)dot(...a,.31+w*.064,.28+w*.024,'#f2d5af72',Math.atan2(ny,nx))
          }
          if(v.moss>.08&&b.year<=3){
            for(let i=0;i<min(164,L*2)*v.moss;i++){
              const f=R()**1.64,q=-(.48-.45*R()*abs(cos(f*16)))*sun;
              const [u,vv]=point(f,q),k=.25+w*.09*R();
              dot(u,vv,k,k*(.75+R()),R()<.53?'#4d5a28be':'#748137c5');
              dot(u+.1,vv-k*.45,k*.36,k*.31,'#bec66a9e')
            }
          }
        }
        c.restore()
      }
      const previous=segments[b.parent];
      if(previous&&previous.w>2&&previous.L>1){
        // Carry bark grain around the crotch instead of ending both limbs
        // in a circular cap. The ridges meet the edges of both paths.
        const pw=previous.w*previous.taper,sun=nx-.68*ny>0?1:-1;
        const f=min(.42,pw*1.6/previous.L),k=min(.44,max(pw,w)*1.62/L);
        for(let j=0;j<7;j++){
          const q=(j-3)/9,shade=j<2?wood[0]:j<4?wood[1]:j<6?wood[2]:wood[3];
          const a=previous.point(1-f,q*sun*.76),d=point(k,q*sun);
          const mx=x+(previous.nx*pw+nx*w)*q*sun*.56;
          const my=y+(previous.ny*pw+ny*w)*q*sun*.56;
          const start=previous.point(1-f,(q+.14)*sun*.76),end=point(k,(q+.11)*sun);
          c.beginPath();c.moveTo(...a);c.quadraticCurveTo(mx,my,...d);
          c.lineTo(...end);c.quadraticCurveTo(mx+(previous.nx*pw+nx*w)*.07*sun,my+(previous.ny*pw+ny*w)*.07*sun,...start);
          c.closePath();c.fillStyle=shade+'ac';c.fill()
        }
      }
      if(b.off){
        dot(X,Y,w*taper*.55,w*taper*.34,'#4c2b1b',b.angle);
        dot(X,Y,w*taper*.4,w*taper*.22,'#e5b277',b.angle)
      }else if(!b.children){
        const size=clamp(scale*.36,.48,2.66);
        dot(X+ny*size*.73,Y-nx*size*.73,size*.73,size*1.58,live?'#9e5c2a':'#602c19',b.angle);
        dot(X+size*.28+ny*size,Y-nx*size,size*.27,size*.8,'#e9b370',b.angle);
      }
    }
    function collar(t){
      if(close||t.b.parent||t.w<3.8)return;
      const {w,point}=t;
      const R=rng(v.seed+390);
      const [x,y]=point(0);
      for(let i=0;i<7;i++){
        const k=i%2?1:-1,u=x+k*w*(.7+R()*1.42),v=y+1+4*R();
        const [bx,by]=point(min(.68,w/t.L)*(.42+R()*.48),(.16+.2*R())*k);
        const g=grad(bx,by,u,v,[wood[2]+'00',wood[1],wood[1]+'ae',wood[0]+'00']);
        c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(x+w*k*.49,y-.7,u,v);
        c.quadraticCurveTo(x+w*k*.12,y+3,bx,by);c.fillStyle=g;c.fill();
        curve(bx,by,x+w*k*.52,y-.56,(x+u)*.5,(v+y)*.5,wood[3]+'7a',.07*w)
      }
      for(let i=0;i<57;i++){
        const xx=x+w*(R()-.5)*3.8,yy=y+R()*6+.6;
        const k=.7+R()*2;
        if(i%3)dot(xx,yy,k,k*.55,i%2?'#3e362779':'#f0b6717e',R()-.5);
        else curve(xx,yy,xx-1,yy-3,xx+(R()-.5)*5,yy-k*3,s===1?'#64843e':'#988142',.75)
      }
    }
    // A visiting larva belongs to one recorded branch. Never relocate it to
    // another leaf when a visitor zooms in on an unrelated shoot.
    const hostLeaf=window.YimuLeaves&&leaves.find(l=>l.dinner);
    // Place far leaves behind supporting wood, then bring the near side
    // forward in two passes so the trunk remains visible through openings.
    function leafLayer(lo,hi,guest=false){
      for(const l of guest?[hostLeaf]:leaves){
        if(!guest&&(l.front<lo||l.front>=hi||l===hostLeaf))continue;
        const {px,py,xp,yp,angle,l:len,warm,tone,shape,aspect}=l;
        const w=max(.4,.022*len);
        if(close||len>20){
          hit(l.i,px,py,xp,yp);hit(l.i,xp,yp,xp+sin(angle)*len,yp-cos(angle)*len)
        }
        curve(px,py,(px+xp)*.5,(py+yp)*.5-len*.14,xp,yp,warm?'#9c401d':'#717233',w);
        drawLeaf(xp,yp,angle,len,warm,tone,shape,aspect,guest,l.i,l.index)
      }
    }
    leafLayer(-2,-.27);
    for(const t of twigs)if(!inFocus(t.b))woodwork(t);
    if(twigs.length)collar(twigs[0]);
    leafLayer(-.27,.20);leafLayer(.20,.65);
    if(close){
      if(!young)background(c,visit);
      for(const t of twigs)if(inFocus(t.b))woodwork(t);
      leafLayer(.65,2)
    }
    if(emerging){
      // Two seed leaves unfurl before the first true foliage is recorded.
      const u=twigs[0],tip=u?u.point(.24+.76*clamp(1-(v.height-1)/3)):[dx,dy];
      const [x,y]=tip;
      const size=(close?61:32)*(1-.28*clamp(v.height/6)),k=1.07+.044*v.height;
      for(const sign of [-1,1]){
        const xx=x+sin(k)*size*.53*sign,yy=y-cos(k)*size*.53;
        curve(x,y,xx*.5+x*.5,yy-size*.1,xx,yy,'#6f8b27',size*.077);
        drawLeaf(xx,yy,k*sign,size,false,7+sign,sign===1?1:2,.79);
        hit(bs[0].i,x,y,xx+sign*sin(k)*size,yy-cos(k)*size)
      }
    }
    const tips=bs.filter(b=>b.children===0&&!b.off&&b.len>1);
    window.YimuSeedhead?.paint(c,v,clusters,tips,xy,segments,close,scale,chosen);
    if(v.red>0&&!close){
      const R=rng(v.seed+77);
      for(let i=0;i<min(84,12+bs.length)*(1-v.leaf);i++){
        const x=dx+(R()-.5)*min(530,spread*scale*2.7),y=dy+R()*49;
        const size=4+R()*11;
        dot(x-1,y+2,size*.75,size*.18,'#321d1948');
        drawLeaf(x,y,PI*(R()>.5?.5:-.5)+(R()-.5)*.7,size,true,floor(R()*7+2),i%4,.22+R()*.38)
      }
    }
    if(close&&!young)depthOfField(c);
    if(hostLeaf)leafLayer(0,0,true);
    return {bs,chosen,scale,xy,segments,diner}
  };
  window.YimuCrown.clear=()=>{vignette=beyond=null;atlas.clear()}
})();
