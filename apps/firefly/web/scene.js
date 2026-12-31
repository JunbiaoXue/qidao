/* 萤汀 · light, water and movement */
globalThis.QiMarsh = (()=>{
  'use strict';
  const {sin,cos,sqrt,min,max,abs,PI,pow,exp}=Math;
  const {ease,dice,clamp,TAU}=QiSwarm;
  const {spec,under,over,glow,line,oval,wash,grad,shape,spear,canvas,mix}=QiShore;
  const colors=['#f9d647','#c6ed75','#ffd88a','#bcff93'];
  const color=a=>colors[Math.floor(a.tint*colors.length)]||colors[0];
  const screen=(c,fn)=>{c.save();c.globalCompositeOperation='screen';fn();c.restore()};
  function bloom(col) {
    const im=canvas(128,128), c=im.getContext('2d');
    wash(c,64,64,64,'#fffcd2f1',[.04,'#fff291cc'],[.092,col+'91'],[.227,col+'4d'],[.443,col+'21'],[.74,col+'09'],col+'00');
    return im;
  }
  function mist() {
    const im=canvas(840,172), c=im.getContext('2d'), r=dice(41721);
    for(let i=0;i<390;i++) {
      const x=r()*752+44, y=74+24*sin(x*.011)+24*(r()+r()-1);
      c.save();c.translate(x,y);c.scale(.5+r(),.18+.49*r());
      glow(c,0,0,19+r()*49,'#8aebe2',.11);c.restore();
    }
    return im;
  }
  function build(p) {
    const rnd=dice(349061),stars=[],reflections=[],blades=[];
    for(let i=0;i<19;i++) {
      const x=p.W*(.01+.94*rnd()),y=296*rnd();
      if((x-p.mx)**2+(y-p.my)**2>p.radius**2*2)stars.push([x,y,rnd()*TAU]);
    }
    for(let i=0;i<324;i++) {
      const day=i%5!==0, cy=day?p.lake+(p.lake-p.my)*.91:p.lake+67*p.s;
      const half=day?193:63*p.s, dx=(rnd()+rnd()-1)*(day?101:32)*p.s;
      const v=(2*rnd()-1);
      reflections.push([(day?p.mx:p.towerX)+dx,cy+v*half,(.86-rnd()*.53)*(1-abs(v)),rnd()*TAU,(1+7*rnd())*p.s,day]);
    }
    for(const d of [-1,1])for(let i=0;i<27;i++) {
      const f=rnd(),x=(d<0?0:p.W)-d*(.02+f*.26)*p.W;
      const y=913,h=(35+192*rnd())*p.s*(1.13-f*.8);
      blades.push([x,y,h,d*(rnd()-.74)*h*.44,rnd()*TAU,1+4*rnd()]);
    }
    return {land:under(p),front:over(p),fog:mist(),blobs:colors.map(bloom),p,stars,reflections,blades};
  }
  function sky(c,cache,t,secret) {
    const {stars,p}=cache,{W,towerX,lake,s}=p;
    screen(c,()=>{
      for(const [x,y,k] of stars) {
        const v=.52+.45*sin(k+t*.95);
        c.globalAlpha=v; glow(c,x,y,9*s,'#9edffa',.53);
        oval(c,x,y,1.05*s,1.13*s,'#dcffff');
        if (v>.86) {
          c.globalAlpha=(v-.86)*4.9;
          line(c,x-3*s,y,x+3*s,y,.73,'#bbf4ff');line(c,x,y-4*s,x,y+4*s,.59,'#d6fffc');
        }
      }
      const u=((t+27)%82)/2.65;
      if (u<1) {
        const x=W*(.19+.38*u),y=24+125*u;
        c.globalAlpha=sin(u*PI)*.78;
        const g=c.createLinearGradient(x-92*s,y-41*s,x,y);g.addColorStop(0,'#c0d8ff00');g.addColorStop(1,'#c3ffee');
        spear(c,x-92*s,y-41*s,x,y,1.9*s,0,g);glow(c,x,y,6*s,'#9cf3ff');
      }
      c.globalAlpha=1;
      const x=towerX,y=lake+1-95*s;
      const angle=sin(t*.2164+.53);
      const reach=angle*.54*W;
      if(abs(angle)>.09) {
        c.save();c.translate(x,y);c.rotate(-.082*sin(t*.39));
        const ray=c.createLinearGradient(0,0,reach,0);
        ray.addColorStop(0,'#ffe4a3bb');ray.addColorStop(.34,'#ffedb651');ray.addColorStop(1,'#fff8da00');
        c.globalAlpha=.33*abs(angle);
        shape(c,ray,0,-2.5*s,reach,-28*s,reach,16*s,0,2.5*s);
        c.restore();
      }
      const pulse=secret>=0&&secret<4?.62*pow(.5+.5*sin(secret*5.3),3):.27*(1-abs(angle))**4;
      glow(c,x,y,(34+pulse*69)*s,'#ffb441',.26+pulse);
      if(secret>=0&&secret<22) {
        for(let i=0;i<9;i++) {
          const q=(secret-.59*i)/14;
          if(q<0||q>=1) continue;
          const x1=x+s*(30+i*12)+(.27+.09*sin(i))*W*q;
          const y1=p.lake-12-327*q+s*(sin(q*6+i)*11-4*i);
          const r=s*(1.65+1.4*sin(i*.61)**2);
          c.globalAlpha=ease(q*12)*(1-ease((q-.6)*2.5));
          glow(c,x1,y1,8*r,'#ffaf3c',.88);
          oval(c,x1,y1,r*.88,r*1.26,'#ffa847');
          line(c,x1-r*.7,y1+r*.79,x1+r*.7,y1+r*.79,.86,'#fff5bc');
        }
      }
    });
  }
  function boat(c,p,t) {
    const s=p.s*.97, x=p.boatX+sin(t*.141)*7*s, y=p.lake+48*s+1.23*sin(t*1.37);
    c.save();c.translate(x,y);c.scale(s,s);
    oval(c,0,2,36,3,'#02182ebf');line(c,-54,2,27,2,.8,'#b5cfc763');
    c.rotate(.019*sin(t*1.61));
    shape(c,'#071d29',-31,-10,-16,-6,23,-7,36,-12,27,-1,19,2,-20,2,-27,-4);
    shape(c,'#684434',-30,-10,-17,-8,27,-9,35,-12,26,-6,-18,-5);
    line(c,-28,-9,-16,-7,.88,'#d3beb0');line(c,-16,-7,24,-8,.84,'#93887c');
    line(c,23,-8,39,8,1.36,'#181d29');line(c,34,3,40,9,2.56,'#151c27');
    c.fillStyle='#0c1e2d';c.fillRect(-6,-12,13,4);
    line(c,-16,-8,-16,-26,1.52,'#051724');line(c,-18,-26,-9,-26,1.5,'#152438');
    c.fillStyle='#ffc763';c.fillRect(-13,-24,4,6);
    glow(c,-11,-21,17,'#ff9c37',.93);
    line(c,-10,-22,-10,-19,1.9,'#fff7af');
    c.restore();
    for(let i=0;i<11;i++) {
      const f=sin(i*1.3+t*2.5), dx=(f*2-11)*s,dy=(i*3+7)*s;
      line(c,x+dx-1.5*s,y+dy,x+dx+(.5+f)*4*s,y+dy,.78*s,'#ffc85f85');
    }
  }
  function circle(c,x,y,r,col,alpha,width=1) {
    c.save();c.globalAlpha*=alpha;c.strokeStyle=col;c.lineWidth=width;
    c.beginPath();c.ellipse(x,y,r,.24*r,0,0,TAU);c.stroke();c.restore();
  }
  function river(c,cache,t,link,opts) {
    const {p,reflections,fog}=cache;
    const {W,lake,H,s}=p;
    screen(c,()=>{
      for(const [x,y,k,j,r,day] of reflections) {
        const h=t*2.26+x*.009;
        const v=sin(y*.16+h)*.61+.31*cos(j+t*2.96);
        const u=x+5*s*sin(j+h*.63),dy=y+1.62*cos(h+j*.31);
        c.globalAlpha=clamp(k*(.69+v));
        line(c,u-r,dy,u+r*(1+v),dy,.5+r*.154,day?'#c2eeff':'#ffbd61');
      }
      for(let i=0;i<4;i++) {
        const z=(t*.17+i*.239)%1;
        const q=Math.floor(t*.17+i*.239);
        const x=(.49+.33*cos(i*2.8+q*5.4))*W, y=488+93*(1+sin(q*3.69+i*5.42));
        c.globalAlpha=1;
        circle(c,x,y,79*s*z,'#89cdde',.24*sin(PI*z)*(1-z));
        if(z>.16)circle(c,x,y,65*s*(z-.16),'#bedee6',.17*sin(PI*z)*(1-z));
      }
    });
    boat(c,p,t);
    c.save();
    c.globalAlpha=.19+(1-link)*.56;
    c.drawImage(fog,W*(-.18+.116*sin(t*.042)),lake-91,1.35*W,168);
    c.globalAlpha=.64*(1-link);
    const k=sin(.043*t+.19);
    c.drawImage(fog,W*(.131+.103*k),lake-28,.77*W,188+66*k);
    c.globalAlpha=.43*(1-link);
    c.drawImage(fog,W*(.107-.074*k),lake+63,.84*W,275);
    c.restore();
    for(const b of opts.ripples||[]) {
      const q=(opts.time-b.born)/2.9;
      if(q<0||q>=1)continue;
      const x=W*b.x, y=H*b.y;
      for(let i=0;i<4;i++) {
        const a=q-.083*i;
        if(a<0)continue;
        circle(c,x,y,(26+137*s)*a**.68,'#bce4ed',.65*(1-a)**2*(1-i*.13),.76+s*(1-a));
      }
    }
  }
  function mirror(c,flies,t,p,blobs) {
    const {W,H,s}=p;
    screen(c,()=>{
      for(const a of flies) {
        if(a.level<.09)continue;
        const alt=max(0,a.water-a.y);
        const y=(a.water+alt*.76)*H;
        if(y>H+22) continue;
        const x=a.x*W+s*2*cos(a.angle+t*1.55), r=(7+15*a.z)*s;
        const j=a.level*(.82-1.47*alt)*(.34+a.z*.62);
        c.globalAlpha=clamp(j*.78);
        c.drawImage(blobs[Math.floor(a.tint*4)],x-r,y-r*2,r*2,4*r);
        const col=color(a);
        for (let i=-2;i<=2;i++) {
          const q=sin(t*3.6+a.angle+i*1.38);
          const dy=(i*4.7+q*1.56)*s, u=x+q*5*s;
          const w=(3+i*.34+q*1.65)*s;
          c.globalAlpha=clamp(j*(.7+.3*q));
          line(c,u-w,y+dy,u+w,y+dy,1.65*s,col);
        }
      }
    });
  }
  function small(c,x,y,r,theta,t,a) {
    c.save();c.translate(x,y);c.rotate(theta);
    c.scale(r,r);
    const wing=.77+.28*sin(t*31.62+a.angle);
    oval(c,.51,-.35,.64,wing*.23,'#dbfafa8c',-.74);
    oval(c,.61,.34,.71,wing*.19,'#c9ebef6c',.67);
    oval(c,.49,0,.76,.286,'#251713');
    oval(c,1,0,.32,.293,'#bd6c31');
    oval(c,1.19,0,.21,.217,'#162333');
    c.restore();
  }
  function aerial(c,cache,frame,opts) {
    const {p,blobs,blades}=cache;
    const {W,H,s}=p,{t,flies}=frame;
    const time=opts.reduced?0:t;
    const selected=opts.selected;
    // The visible paths are samples made by this view, never backfilled tracks.
    if(opts.trails) {
      c.save();c.globalCompositeOperation='screen';
      for(let i=1;i<opts.trails.length;i++) {
        const track=opts.trails[i], last=opts.trails[i-1];
        if(!track||!last)continue;
        const age=t-track.t;
        if(age<0||age>4.25||track.t-last.t>.49)continue;
        for(let j=0;j<track.flies.length;j++) {
          if(selected!=null&&selected!==j&&!opts.all)continue;
          const a=track.flies[j],b=last.flies[j];
          c.globalAlpha=(.12+.62*a.level)*clamp(1-age/4.25);
          line(c,b.x*W,b.y*H,a.x*W,a.y*H,(selected===j?2.7:1.23)*s,color(a));
        }
      }
      c.restore();
    }
    if(opts.mark&&selected!=null) {
      const a=flies[selected];
      for(const j of opts.mark) {
        const b=flies[j];
        if(!a||!b)continue;
        line(c,a.x*W,a.y*H,b.x*W,b.y*H,.97*s,(a.id<QiSwarm.HALF)===(b.id<QiSwarm.HALF)?'#f4fda442':'#8deeff4c');
      }
    }
    // Smaller and distant individuals are closer to the plane of the reeds.
    const points=[];
    for(const a of flies) {
      const z=a.z, v=a.level;
      const tiny=(.32+.91*z*z)*(.87+a.span*.27)*s;
      const x=a.x*W, y=a.y*H;
      const r=(2.94+v*1.08)*tiny;
      if (tiny>.82)small(c,x,y,r*.88,a.angle+.52*sin(time*.68+a.angle),time,a);
      if (v<.6)oval(c,x,y,max(.74,r*.73),max(.74,r*.73),'#192c20ac');
      const radius=(14+38*z*z)*s*(.78+.49*v);
      points.push({x,y,r,radius,a,v,col:color(a)});
    }
    screen(c,()=>{
      for(const {x,y,r,radius,a,v,col} of points) {
        const d=radius;
        c.globalAlpha=(.09+.91*v**.72)*(.69+a.z*.3);
        c.drawImage(blobs[Math.floor(a.tint*4)],x-d,y-d,2*d,2*d);
        c.globalAlpha=.23+.77*v**.48;
        oval(c,x,y,max(.83,r),max(.8,r*.93),col);
        if(v>.08) {
          c.globalAlpha=clamp(.3+.88*v);
          oval(c,x,y,max(.67,r*.69),max(.64,r*.65),'#fffedb');
        }
      }
    });
    for(const [x,y,h,lean,k,r] of blades) {
      const swing=sin(time*.68+k)*.031*h + sin(.43*time+x*.021)*.05*h;
      spear(c,x,y,x+lean+swing,y-h,r,(lean+swing)*.66,'#031924');
    }
    for(const b of opts.ripples||[]) {
      const q=(opts.time-b.born)/1.47;
      if(q<0||q>=1)continue;
      c.save();c.globalAlpha=(1-q)**2;
      const x=b.x*W,y=b.y*H;
      c.globalCompositeOperation='screen';
      glow(c,x,y,(34+q*139)*s,'#f7cf42',.97);
      oval(c,x,y,6*s*(1-q),6*s*(1-q),'#fff4c7');
      c.restore();
    }
    if(selected!=null&&flies[selected]&&!opts.plain) {
      const a=flies[selected], x=a.x*W,y=a.y*H,r=(18+sin(time*2)*1.63)*s+7;
      c.save();c.strokeStyle='#f7ffd6';c.lineWidth=1.55;
      for(let i=0;i<4;i++) {
        const theta=i*PI/2;
        c.beginPath();c.arc(x,y,r,theta+.36,theta+1.23);c.stroke();
      }
      c.restore();
    }
  }
  function create() {
    let cache;
    const drop=()=>{
      if(!cache)return;
      for(const a of [cache.land,cache.front,cache.fog,...cache.blobs])a.width=a.height=1;
      cache=null;
    };
    function paint(c,frame,opts={}) {
      const {width,height}=c.canvas;
      if(!width||!height)return;
      const {t,night,seed,link,flies}=frame;
      if (!cache || cache.p.width!==width || cache.p.height!==height || cache.p.kind!==(night-1)%4) {
        drop();cache=build(spec(width,height,night,seed));
      }
      const {p,land,front,blobs}=cache;
      const {W,H}=p;
      c.save();c.setTransform(width/W,0,0,height/H,0,0);
      c.drawImage(land,0,0,W,H);
      const time=opts.reduced?0:t;
      sky(c,cache,time,opts.secret??-1);
      river(c,cache,time,link,opts);
      mirror(c,flies,time,p,blobs);
      c.drawImage(front,0,0,W,H);
      aerial(c,cache,frame,opts);
      c.restore();
      return p;
    }
    return {paint,drop,dispose:drop};
  }
  function pick(frame,x,y,width,height,range=25) {
    if (!frame) return null;
    let best=Infinity, id=null;
    for (const a of frame.flies) {
      const d=Math.hypot((a.x-x)*width,(a.y-y)*height);
      const score=d+3.3*(1-a.level)+.54*(1-a.z);
      if(d<=range&&score<best){best=score;id=a.id}
    }
    return id;
  }
  return {create,pick,color};
})();
