/* 萤汀 · painted lake. All shapes and textures are generated at the display
 * resolution. The mountains and the shore are also the source for the reflection. */
globalThis.QiShore = (() => {
  'use strict';
  const {abs, sin, cos, sqrt, PI, min, max, floor, exp, pow} = Math;
  const {dice, TAU, ease, clamp} = QiSwarm;
  const mix = (x, y, t)=>x+(y-x)*t;
  const random = dice(32590), lattice = Float32Array.from({length:65536}, random);
  function noise(x,y) {
    const i=floor(x), j=floor(y), a=ease(x-i), b=ease(y-j);
    const l=i&255, r=(i+1)&255, u=(j&255)*256, d=((j+1)&255)*256;
    return mix(mix(lattice[u+l],lattice[u+r],a),mix(lattice[d+l],lattice[d+r],a),b);
  }
  function texture(x,y) {
    return .49*noise(x,y)+.265*noise(x*2.04+81,y*2.01+9)+.14*noise(x*4.23,y*4.26)
      +.073*noise(x*8.72,y*8.64)+.032*noise(x*17.1+70,y*17.34);
  }
  function stops(g, colors) {
    colors.forEach((p,i)=>Array.isArray(p)?g.addColorStop(...p):g.addColorStop(i/(colors.length-1),p));
    return g;
  }
  const grad=(c,y,dy,...colors)=>stops(c.createLinearGradient(0,y,0,y+dy),colors);
  function wash(c,x,y,r,...colors) {
    c.fillStyle=stops(c.createRadialGradient(x,y,0,x,y,r),colors);
    c.fillRect(x-r,y-r,2*r,2*r);
  }
  function glow(c,x,y,r,color,v=1) {
    const a=c.globalAlpha;
    c.globalAlpha=a*v;
    wash(c,x,y,r,color+'b0',[.2,color+'65'],[.58,color+'16'],color+'00');
    c.globalAlpha=a;
  }
  function oval(c,x,y,rx,ry,fill,rot=0) {
    c.beginPath(); c.ellipse(x,y,rx,ry,rot,0,TAU); c.fillStyle=fill; c.fill();
  }
  function line(c,x,y,a,b,w,col) {
    c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.moveTo(x,y);c.lineTo(a,b);c.stroke();
  }
  function shape(c,col,...xy) {
    c.beginPath(); c.moveTo(xy[0],xy[1]);
    for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);
    c.closePath(); c.fillStyle=col; c.fill();
  }
  function spear(c,x,y,ex,ey,width,bend,col) {
    const dx=ex-x, dy=ey-y, len=sqrt(dx*dx+dy*dy)||1, u=-dy/len, v=dx/len;
    const mx=x+dx*.46+bend*u, my=y+dy*.46+bend*v;
    c.beginPath(); c.moveTo(x,y);
    c.quadraticCurveTo(mx+u*width,my+v*width,ex,ey);
    c.quadraticCurveTo(mx-u*width,my-v*width,x,y); c.fillStyle=col; c.fill();
  }
  function canvas(w,h) {
    if (typeof document==='undefined')return new OffscreenCanvas(w,h);
    const im=document.createElement('canvas');im.width=w;im.height=h;return im;
  }
  function spec(width, height, night=1, seed=7) {
    const W=900*width/height, H=900, portrait=W<880;
    const s=min(1.2,max(.55,W/1260)), lake=426;
    const kind=(((night-1)%4)+4)%4, tone=[
      ['#081635','#123965','#2e698f','#6aa5ae','#dfb991','#3e839b','#154058','#061c2b'],
      ['#141436','#2d396f','#505f91','#9e87a1','#e8bc95','#4e7797','#183451','#081a2f'],
      ['#041d30','#0b3959','#17637b','#4f9897','#b8b898','#347980','#0b3946','#061a22'],
      ['#071332','#14325a','#345c8a','#648cab','#a6bace','#456f97','#142f4b','#051a28']
    ][kind];
    const mx=W*(portrait?.587:.628), my=portrait?215:176, radius=61*s;
    return {W,H,width,height,s,lake,mx,my,radius,portrait,kind,tone,seed,night,
      towerX:W*(portrait?.232:.258), boatX:W*(portrait?.29:.338)};
  }
  function begin(im,p) {
    const c=im.getContext('2d');
    c.setTransform(im.width/p.W,0,0,im.height/p.H,0,0);
    c.lineJoin='round';c.lineCap='round';
    return c;
  }
  function cloud(c,p) {
    const {W,kind,lake,mx,my,radius}=p;
    const w=max(260,min(980,Math.ceil(W*.63))), h=245;
    const im=canvas(w,h), ctx=im.getContext('2d'), data=ctx.createImageData(w,h);
    const value=data.data, offset=kind*8;
    for (let y=0;y<h;y++) {
      const v=y/h;
      for(let x=0;x<w;x++) {
        const u=x/w, i=(y*w+x)*4;
        const glow=exp(-3.2*((mx/W-u)**2+(my/lake-v)**2));
        const d=sqrt((mx-W*u)**2+(my-lake*v)**2);
        const haze=.065*noise(x*.035,y*.069);
        const n=texture(u*5.2+offset+18.9,v*11.3+66+haze);
        const lo=texture(u*3.1+7,v*2.2+kind);
        const a=ease((n+.32*lo+.18*v-.774)*4.9)*ease((d-radius*.8)/radius);
        const light=clamp(.52*glow+.38*v+(n-.48)*1.8);
        value[i]=mix(31,198,light)+v*26;
        value[i+1]=mix(70,211,light);
        value[i+2]=mix(116,224,light);
        value[i+3]=a*(48+53*v);
      }
    }
    ctx.putImageData(data,0,0);c.drawImage(im,0,0,W,lake);
  }
  function moon(c,p) {
    const {mx:x,my:y,radius:r}=p, rnd=dice(3329);
    c.save();c.translate(x,y);
    c.globalCompositeOperation='screen';
    wash(c,0,0,r*6.5,'#76dfff84',[.22,'#66d4ff55'],[.5,'#53baff25'],'#4999ff00');
    wash(c,0,0,r*2.3,'#fffaba99',[.39,'#ffebad88'],[.5,'#c7f4ef45'],'#9df2ff00');
    c.globalCompositeOperation='source-over';
    c.strokeStyle='#dcffff24';c.lineWidth=1.1;c.beginPath();c.arc(0,0,1.9*r,0,TAU);c.stroke();
    oval(c,0,0,r,r,grad(c,-r,r*2,'#fffef1','#fffad8','#ffecb2'));
    c.clip();
    for (let i=0;i<25;i++) {
      const a=(rnd()*2-1)*r, b=(rnd()*2-1)*r, size=(.04+rnd()*.21)*r;
      for(let j=0;j<38;j++) {
        const d=rnd()*size,theta=rnd()*TAU;
        oval(c,a+cos(theta)*d,b+sin(theta)*d,size*rnd()*.56,size*rnd()*.43,
          i%4===0?'#fffff718':'#b3896b09',theta);
      }
    }
    wash(c,0,0,r,'#fffefa22',[.86,'#fffef044'],'#fffffdc2');
    c.restore();
  }
  function sky(c,p) {
    const {W,lake,tone,kind,mx,my,s}=p,rnd=dice(3181+kind);
    c.fillStyle=grad(c,0,lake,tone[0],[.36,tone[1]],[.69,tone[2]],[.84,tone[3]],tone[4]);
    c.fillRect(0,0,W,lake+5);
    c.save();c.globalCompositeOperation='screen';
    wash(c,W*.16,355,W*.45,'#e8776828','#c6819c00');
    for (let i=0;i<34;i++) {
      const x=W*rnd(),y=295-x*.31+30*sin(x*.009)+80*rnd();
      glow(c,x,y,70+120*rnd(),i%3?'#80d1fe':'#d0a0ed',.036);
    }
    for(let i=0;i<W*1.05;i++) {
      const x=W*rnd(), y=(i%3===0 ? 303-x*.31+29*sin(x*.009)+95*(rnd()+rnd()-1) : rnd()*361);
      const r=(.28+1.2*pow(rnd(),7))*s;
      c.globalAlpha=(.26+.64*rnd())*ease((372-y)/220);
      if(r>1.21*s)glow(c,x,y,r*6,'#c2edff',.57);
      oval(c,x,y,r,r,i%7?'#c5eeff':'#fff0c3');
    }
    c.restore();cloud(c,p);moon(c,p);
    c.save(); c.globalAlpha=.45;
    for(let i=0;i<43;i++) {
      const x=rnd()*W, y=240+rnd()*138;
      const w=(40+180*rnd())*s;
      spear(c,x-w,y+4,x+w,y-1,rnd()*4,2,i%2?'#cfdbef47':'#efe3d051');
    }
    c.restore();
  }
  function pine(c,x,y,h,col,rnd) {
    line(c,x,y,x,y-h,h*.021,col);
    for(let i=0;i<5;i++) {
      const b=y-h*(.65-.136*i), w=h*(.046+.032*i);
      shape(c,col,x,b-h*.35,x-w*(.74+rnd()*.42),b,x+w*.3,b-h*.04,x+w,b+h*.013);
      if (h>22)for (let j=0;j<5;j++) {
        const off=h*.056*j, len=w*(1-j*.155)*(.76+rnd()*.46);
        shape(c,col,x,b-off-h*.13,x+len,b-off+rnd()*h*.043,x,b-off-h*.036,x-len*.85,b-off+rnd()*h*.049);
      }
    }
  }
  function islands(c,p) {
    const {W,s,lake,mx,kind}=p, rnd=dice(2739);
    for(let layer=0;layer<5;layer++) {
      const level=lake-94+layer*22;
      const far=layer<2;
      const peak=(u)=>{
        const hill=(.5+sin(u*7.4+layer*1.84)*.17 + .39*sin(u*9.69-layer*2.6));
        const gap=1-.75*exp(-((u-.63)**2)*17);
        const b=layer===4 ? .14+.82*ease(abs(u-.54)*3) : .67;
        return level-((4-layer)*9 + 102*(texture(u*5.4+14,layer*21+7)-.5) + 23*(texture(u*24.8+56,layer*11.3+16)-.5) + 6*(noise(u*124,54)-.5)
          +hill*63)*gap*b-(layer===4?3:-4);
      };
      const fill=[
        ['#5b7c9e','#abb6b9'],['#3f668b','#7998a9'],['#234e74','#6795a5'],
        ['#163957','#46768b'],['#0b273d','#214562']
      ][layer];
      if (kind===1&&far)fill[0]=layer===0?'#7a75a1':'#495f89';
      const g=grad(c,level-78,82,fill[0],fill[1]);
      c.beginPath();c.moveTo(0,lake+1);
      for(let x=0;x<=W+2;x+=1.23)c.lineTo(x,min(lake,peak(x/W)));
      c.lineTo(W+2,lake+1);c.closePath();c.fillStyle=g;c.fill();
      if(layer<4) {
        for(let i=0;i<290;i++){
          const u=rnd(), y=peak(u),L=min(54,lake-y-5);
          if(L<4)continue;
          const v=y+L*(.29+rnd()*.42),x=u*W;
          spear(c,x,v+2,x+L*.74,v+9,rnd()*6,3,i%4?'#0a2b500a':'#fffee40b');
        }
      }
      if(!far) {
        for(let i=0;i<W/(1.34*s);i++) {
          const x=rnd()*W,y=peak(x/W)+2, h=(2+rnd()**2*(layer-1)*6.7)*s;
          if (layer===4 && abs(x/W-.52)<.18 && rnd()<.83)continue;
          if(y<lake+3)pine(c,x,y,h,fill[0]+'a2',rnd);
        }
      }
      if(layer<4) {
        c.fillStyle=grad(c,level-45,50,'#87c6dc00','#97d2dd43');
        c.fillRect(0,level-45,W,50);
      }
    }
    const x=mx;
    c.save();c.translate(x,lake-24);c.scale(4.8,1);
    wash(c,0,0,84,'#ffdea858','#ffecbd06','#ffeabe00');c.restore();
    for(let j=0;j<2;j++){
      c.save();c.translate(j?W:0,lake);c.scale(j?-s:s,s);
      const len=(j?.313:.345)*W/s;
      const ridge=q=>1-pow(q,.6);
      for(let pass=0;pass<2;pass++) {
        const shade=pass?'#061929':'#0b2a40';
        const span=pass?len*.59:len;
        for(let x=0;x<span;x+=2) {
          const taper=ridge(x/span);
          const top=-(32+92*taper)*taper*noise(x*.019,j+pass*7)-1;
          c.fillStyle=shade;c.fillRect(x,top,2.5,-top+1);
          if(rnd()<.6)pine(c,x,top+3,(22+rnd()*106)*taper+1,shade,rnd);
        }
      }
      c.restore();
    }
    for (let i=0;i<61;i++) {
      const x=rnd()*W, y=lake-3-rnd()**2*8;
      if (abs(x/W-.43)<.1||x/W>.677&&x/W<.82) {
        glow(c,x,y,5*s,'#ffba6a',.65);
        oval(c,x,y,1.1*s,.68*s,'#ffe6a4');
      }
    }
  }
  function station(c,p) {
    const {W,s,lake,towerX}=p,rnd=dice(837);
    c.save();c.translate(towerX,lake+1);c.scale(s,s);
    const island='#071d2c', timber='#081b29', slate='#122c42', glass='#fff4ad', roof='#3d2933';
    shape(c,island,-158,0,-135,-8,-81,-11,-60,-18,-37,-24,20,-22,62,-10,110,-4,115,0);
    for(let i=0;i<240;i++) {
      const x=(rnd()*2-1)*112, y=-3-(1-abs(x)/112)*18;
      oval(c,x,y,1+6*rnd(),rnd()*4,i%5?island:'#15344c');
    }
    for (let i=0;i<22;i++) {
      const t=rnd(),x=-24-t*95;
      pine(c,x,-5-(1-t)*15,(1-t)*(15+47*rnd())+5,island,rnd);
    }
    // A cottage, a rail around the lantern room, and a narrow pier.
    c.fillStyle=slate;c.fillRect(9,-35,42,21);
    shape(c,'#263747',39,-41,51,-34,51,-13,31,-13,31,-34);
    shape(c,roof,4,-32,14,-43,42,-43,33,-32);
    line(c,33,-32,42,-43,2,timber);line(c,42,-43,55,-31,2,timber);
    line(c,42,-43,55,-31,.88,'#a2c6d7');
    c.fillStyle=timber;c.fillRect(21,-49,4,9);
    for(const x of [17,23,37,44]) {
      c.fillStyle=glass;c.fillRect(x,-28,3,5);
      glow(c,x+1,-26,9,'#ff9d41',.8);
    }
    c.fillStyle=slate;c.fillRect(54,-9,56,2);
    for(let i=0;i<5;i++)c.fillRect(59+12*i,-13,1.8,15);
    shape(c,grad(c,-84,65,'#e0cab0','#437499'),-12,-20,-7,-83,7,-83,13,-20);
    shape(c,'#8a4545',-8,-70,8,-70,9,-58,-9,-58);
    shape(c,'#112539aa',-12,-20,-7,-83,1,-83,0,-20);
    shape(c,slate,-7,-80,-14,-87,14,-87,7,-80);
    c.fillStyle=timber;c.fillRect(-8,-101,16,14);
    c.fillStyle=glass;c.fillRect(-7,-100,14,10);
    for(let i=-1;i<=1;i++)line(c,i*5,-100,i*5,-90,.84,'#72392d');
    line(c,-14,-93,14,-93,1,timber);
    for(let i=-2;i<=2;i++)line(c,i*7,-93,i*7,-87,.87,timber);
    line(c,-14,-87,14,-87,2,'#967467');
    shape(c,roof,-12,-100,-3,-107,0,-110,4,-107,12,-100);
    line(c,0,-107,0,-117,1.4,timber);
    line(c,1,-108,11,-101,1,'#a3bcce');
    for(let y=-72;y<-22;y+=15){
      c.fillStyle=timber;c.fillRect(2,y,3.4,6);
      c.fillStyle='#ffcb78';c.fillRect(3,y+.4,2,4.5);
    }
    c.fillStyle=timber;c.fillRect(-2,-33,6,11);
    oval(c,1,-33,3,4,timber);
    c.save();c.globalCompositeOperation='screen';
    glow(c,0,-95,43,'#ffab42',.9);glow(c,0,-95,18,'#ffdb73',1);
    oval(c,0,-95,3.8,3.8,'#fff8e4');c.restore();
    c.restore();
  }
  function reflect(c,p,land) {
    const {W,H,lake,tone,mx,my,s,towerX}=p, rnd=dice(1574);
    c.fillStyle=grad(c,lake,H-lake,tone[5],[.31,tone[6]],tone[7]);
    c.fillRect(0,lake,W,H-lake);
    const w=min(1520,p.width), h=min(454,Math.ceil(p.height*(H-lake)/H));
    const waves=canvas(w,h),g=waves.getContext('2d');
    g.drawImage(land,0,0,land.width,land.height*lake/H,0,0,w,h);
    const top=g.getImageData(0,0,w,h).data,field=g.createImageData(w,h), dots=field.data;
    for(let j=0;j<h;j++){
      const t=j/h, swell=sqrt(t), fy=j*.66, shift=sin(t*16);
      const opacity=.57-.46*swell;
      for(let i=0;i<w;i++){
        const u=i*W/w;
        const r=noise(u*.041+shift,fy)-.5;
        const wave=noise(u*.01+1.4*r,fy*.236+41)-.5;
        const f=r*.78+wave*.65;
        const y=max(0,min(h-1,floor((1-t*1.016+(swell*.136+.014)*f)*h)));
        const x=min(w-1,max(0,i+floor((wave*.67+r*.92)*(swell*49+4)*w/W)));
        const src=4*(w*y+x),out=4*(j*w+i);
        const v=1+wave*.31;
        dots[out]=top[src]*v; dots[out+1]=top[src+1]*v; dots[out+2]=top[src+2]*v;
        dots[out+3]=255*(opacity+.13*f);
      }
    }
    g.putImageData(field,0,0);
    c.drawImage(waves,0,lake,W,H-lake);
    c.save();
    c.fillStyle=grad(c,lake,220,'#7fbed02a','#106c9000');
    c.fillRect(0,lake,W,220);
    c.globalCompositeOperation='screen';c.translate(mx,lake);c.scale(.51*s,1.56);
    wash(c,0,77,243,'#8de3ff58','#8ed5ed22','#9ddfff00');
    c.restore();
    for(let i=0;i<5400*s;i++) {
      const x=rnd()*W, t=rnd()**1.57, y=lake+t*(H-lake);
      const r=s*(.7+rnd()**3*(16+t*47));
      c.globalAlpha=(.08+.21*rnd())*(1-.6*t);
      const light=abs(x-mx)<s*(20+t*213)&&rnd()>.17;
      const color=rnd()<.58?'#061f38':light?'#befaff':'#5aabc0';
      if(i%4===0)spear(c,x-r,y-.8,x+r,y+.4,1.5+t*1.7,1.1,color);
      else line(c,x-r,y,x+r,y,(.33+1.6*rnd())*(.54+t),color);
    }
    c.globalAlpha=1;
    const gleam=(at,y,spread,r,gold) => {
      c.save();c.globalCompositeOperation='screen';c.translate(at,y);
      c.save();c.scale(.6,1.3);
      wash(c,0,0,r,gold?'#ffaf5675':'#ffffdd6e',gold?'#ffa23e19':'#c5fcff23','#98d7fc00');c.restore();
      for(let i=0;i<480;i++) {
        const dy=(rnd()+rnd()-1)*r,dx=(rnd()+rnd()-1)*spread;
        const w=(.5+rnd()**2*13)*s;
        c.globalAlpha=(1-abs(dy)/r)*(1-abs(dx)/spread)*rnd();
        if(y+dy<lake)continue;
        line(c,dx-w,dy,dx+w,dy+.23,(.4+rnd()*1.3)*s,gold?'#ffbd67':'#fff8bf');
      }
      c.restore();
    };
    gleam(towerX,lake+67*s,25*s,95*s,true);
    gleam(mx,lake+(lake-my)*.99,107*s,243,false);
    for(let i=0;i<56;i++) {
      const y=lake+2+rnd()**2*38;
      const x=abs((rnd()-.5)*2), w=rnd()*W*.092;
      line(c,x*W-w,y,x*W+w,y,.4+.93*rnd(),i%3?'#acddf636':'#fcf3cc2f');
    }
  }
  function under(p) {
    const land=canvas(p.width,p.height), c=begin(land,p);
    sky(c,p);islands(c,p);station(c,p);
    const im=canvas(p.width,p.height), bg=begin(im,p);
    bg.drawImage(land,0,0,p.W,p.H);
    reflect(bg,p,land);
    land.width=1;land.height=1;
    return im;
  }
  // The long twigs remain separate from the branch, so a breeze can move them.
  function willow(c,p) {
    const {W,s,portrait}=p, rnd=dice(817);
    const side=W+12*s, span=W*(portrait?.255:.286), y0=portrait?93:76;
    c.save();
    for(let layer=0;layer<6;layer++) {
      const a=layer<2 ? -.18 : .14+layer*.09;
      const len=span*(layer===0?1:.45+rnd()*.54);
      const Y=layer===0?-34:y0*(.5+layer*.16)+rnd()*54;
      function bark(f) {
        return Y-(sin(f*1.9+a)*.82+f*a)*134*s+12*s*sin(f*6+layer);
      }
      for(let n=0;n<70;n++) {
        const f=n/70, g=f+1/70, wide=(1-f)**1.71*18*s+.46;
        line(c,side-f*len,bark(f),side-g*len,bark(g),wide,'#061728');
        line(c,side-f*len,bark(f)+wide*.3,side-g*len,bark(g)+wide*.3,wide*.139,'#174150');
      }
      const tint=layer<2?['#164055','#183d51','#112e48','#164658','#1d4a57']:
        ['#041427','#081c2c','#052131','#0b3041','#113749'];
      const count=30*len/(260*s);
      for(let j=0;j<count;j++) {
        const f=rnd(), x=side-f*len, y=bark(f)-3;
        const h=(34+rnd()*174+(layer===5?34:0))*s*(1-.56*f);
        const lean=(-11+26*rnd())*s, k=rnd()*TAU;
        let ax=x,ay=y;
        for(let i=1;i<=21;i++) {
          const t=i/21, b=x+lean*t+3*s*(sin(k+t*7)-sin(k)), d=y+h*t;
          line(c,ax,ay,b,d,(1-t*.8)*1.14*s,tint[1]);
          const v=(i%2===0?1:-1)*(.28+.59*rnd()), size=(13+rnd()*24)*s*(1-.36*t);
          const ex=b+v*size,ey=d+size;
          const col=tint[floor(rnd()*tint.length)];
          spear(c,b,d,ex,ey,(1.7+4.3*rnd())*s,-v*size*.6,col);
          if (v<0&&rnd()<.29) spear(c,b-.35*s,d,ex,ey,1.28*s,-v*size*.71,'#69a9a747');
          ax=b;ay=d;
        }
      }
    }
    c.restore();
  }
  function pad(c,x,y,r,rnd,front) {
    const theta=rnd()*TAU, d=.095+rnd()*.16;
    c.save();c.translate(x,y);
    oval(c,0,r*.063,r*1.18,r*.365,'#0417298a');
    line(c,-r*1.3,r*.103,r*1.2,r*.103,.68,'#61abbb59');
    c.scale(1,.275+rnd()*.107);
    c.beginPath();
    c.moveTo(0,0);
    const a0=theta+d;
    for(let k=0;k<=46;k++) {
      const a=a0+(TAU-2*d)*k/46, v=r*(.971+.029*sin(a*9)+.042*rnd());
      c.lineTo(cos(a)*v,sin(a)*v);
    }
    c.closePath();
    const colors=front?['#397669','#17504c','#0a2832']:['#397877','#164653','#132d3b'];
    if (rnd()<.35)colors[1]=front?'#435738':'#23565a';
    c.fillStyle=grad(c,-r,2*r,...colors); c.fill();
    c.strokeStyle=front?'#7ea68094':'#a5e1cd80';c.lineWidth=.044*r;c.stroke();
    c.clip();
    for(let i=0;i<11;i++) {
      const b=theta+i*.572;
      spear(c,0,0,cos(b)*r,sin(b)*r,.039*r,.09*r,'#b2f0a739');
    }
    for(let i=0;i<18;i++) {
      const k=(rnd()-.5)*2*r, j=(rnd()-.5)*2*r;
      oval(c,k,j,.056*r,.047*r,i%2?'#effdb41c':'#06192636');
    }
    c.restore();
  }
  function lily(c,x,y,r,rnd) {
    c.save();c.translate(x,y);c.scale(r,r);
    oval(c,0,0,1.12,.23,'#071d3180');
    glow(c,0,-.36,1.74,'#fff2ba',.3);
    for(let j=0;j<3;j++) {
      const n=9-j;
      for(let i=0;i<n;i++) {
        const t=(i/(n-1)-.5)*2, z=1-abs(t);
        const a=t*(1.18-.27*j)+.075*(rnd()-.5);
        const d=1.1-j*.19+(rnd()-.6)*.22;
        const ex=sin(a)*d,ey=-cos(a)*d*(.62+.29*z)+j*.058;
        const col=grad(c,ey,-ey+.12,j===0?'#cce7f5':'#fffbe1',j===0?'#8cacc6':'#eeeacb','#4b82a6');
        spear(c,0,-.08,ex,ey,.31-.039*j,-t*.225,col);
        spear(c,.014,-.08,ex,ey,.04,-t*.12,'#fffbe1bb');
      }
      if(j===1)for(let i=0;i<19;i++) {
        oval(c,(rnd()-.5)*.46,-.27-rnd()*.26,.048,.091,i%2?'#ffec9f':'#dc9943');
      }
    }
    c.restore();
  }
  function lilies(c,p) {
    const {W,s,portrait}=p,rnd=dice(6329);
    for (const [u,v,r,n] of [
      [.802,534,11,15],[.112,593,19,22],[.39,589,11,9],[.765,653,22,24],
      [.249,739,34,25],[.625,841,44,18]
    ]) {
      const pads=[];
      for(let i=0;i<n;i++) {
        if (portrait&&i%2) continue;
        const b=r*s*(.35+.88*rnd());
        const x=u*W+(rnd()+rnd()-1)*min(W*.175,r*7.7*s),y=v+(rnd()+rnd()-1)*r*2;
        if(x<0||x>W) continue;
        if(pads.some(p=>(p.x-x)**2+((p.y-y)*2.9)**2<(.82*(p.r+b))**2)) continue;
        pads.push({x,y,r:b});
      }
      pads.sort((a,b)=>a.y-b.y);
      for(const a of pads)pad(c,a.x,a.y,a.r,rnd,v>700);
      if(v>567) {
        const sorted=pads.sort((a,b)=>b.r-a.r);
        for (let j=0;j<(n>20?2:1);j++) {
          const a=sorted[j*2];if(a)lily(c,a.x+a.r*.41,a.y+a.r*.17,a.r*(j?.38:.59),rnd);
        }
      }
    }
  }
  function reed(c,x,y,h,lean,rnd,side,shade,tip) {
    const tone = shade ? ['#02131c','#061e26','#0c2a30','#0c3433','#1c4642']
      : ['#062231','#103942','#155254','#2f6a60','#608875'];
    const ex=x+lean,ey=y-h;
    const color=tone[1+floor(rnd()*3)], thick=h*.0082;
    const g=grad(c,ey,h,tone[4],color,tone[0]);
    const bend=(rnd()-.4)*.24*h;
    const midx=x+lean*.47+bend;
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(midx,y-h*.38,ex,ey);
    c.lineWidth=max(.59,thick);c.strokeStyle=g;c.stroke();
    if(tip===1) {
      const kx=(ex-midx)*.42, ky=h*.24;
      c.save();c.translate(ex,ey);c.rotate(Math.atan2(kx,ky));
      line(c,0,0,0,-h*.17,max(.9,h*.029),shade?'#382528':'#73503c');
      line(c,-h*.009,-h*.009,-h*.009,-h*.168,h*.005,shade?'#7b563d':'#c29151');
      line(c,-h*.003,-h*.18,0,-h*.226,h*.004,'#b3af74');
      for(let i=0;i<23;i++)oval(c,(rnd()-.5)*h*.025,-h*.169*rnd(),h*.002,h*.005,'#bf97563b');
      c.restore();
    } else if(tip===2) {
      for(let i=0;i<33;i++) {
        const t=rnd(),k=h*.173*t;
        const dx=ex+lean*.31*t+side*h*.059*t*t;
        const length=h*.046*(1-t*.78);
        const xt=dx+(rnd()-.5)*length*2;
        spear(c,dx,ey-k,xt,ey-k-length,h*.008,0,i%2?'#b9c594a4':'#e9d29a91');
      }
    }
    for(let i=0;i<5;i++){
      const a=i%2?side:-side, f=i*.134+.11;
      const qx=x*(1-f)**2+2*(1-f)*f*midx+ex*f*f;
      const qy=y-h*(2*.38*f*(1-f)+f*f);
      const w=a*(.18+.41*rnd())*(1-f*.72)*h;
      const ty=qy-h*(.15+.36*rnd())*(1-f*.66);
      const bx=qx+w, by=ty+abs(w)*.8, curve=-abs(w)*.67;
      const d=(.008+rnd()*.036)*h;
      const col=grad(c,ty,qy-ty,tone[2+floor(rnd()*3)],tone[0]);
      spear(c,qx,qy,bx,by,d,a*curve,col);
      if(rnd()<.56)spear(c,qx,qy,bx,by,d*.138,a*(curve-d*.63),'#98c69a4b');
    }
  }
  function rim(c,p) {
    const {W,s,portrait}=p,rnd=dice(612803);
    for(const side of [-1,1]) {
      const x0=side===1?0:W;
      for(let j=0;j<3;j++) {
        const y0=[502,640,806][j] + (side===1?0:32);
        const span=[.125,.165,.217][j]*W;
        c.fillStyle='#061b2a';
        c.beginPath();c.moveTo(x0,y0-79);
        for(let i=0;i<=94;i++){
          const t=i/94, x=x0+side*span*t;
          const v=(1-t)*(1+.32*sin(t*18));
          const y=y0-52*v;
          c.lineTo(x,y-rnd()*11);
        }
        c.lineTo(x0,y0+15); c.fill();
        for (let i=0;i<(portrait?42:76);i++) {
          const t=rnd(), x=x0+side*span*t, y=y0-rnd()*11;
          const h=(.38+.84*rnd())*(1.14-.65*t)*[57,93,173][j]*s;
          const lean=(rnd()-.4)*h*.7;
          reed(c,x,y,h,side*lean,rnd,side,j===2,i%17===1?2:(i%11===0?1:0));
        }
        for(let i=0;i<48;i++) {
          const x=x0+side*span*rnd(), y=y0+rnd()*16;
          line(c,x-8*s,y,x+rnd()*26*s,y,.61+rnd(),i%5?'#09273580':'#5aa9ab78');
        }
      }
    }
    for(const side of [1,-1]) {
      const extent=W*(side===1?.45:.39);
      for(let j=0;j<2;j++)for(let i=0;i<(portrait?49:84);i++){
        const t=rnd(), x=(side===1?0:W)+extent*t*side, y=919+rnd()*22;
        const h=(.47+rnd()*.72)*pow(1.08-t,1.53)*s*(j===0?283:205);
        const lean=side*(rnd()-.34)*h*.49;
        reed(c,x,y,h+24,lean,rnd,side,j===1,i%18===1?1:i%11===3?2:0);
      }
    }
    // Finer blades break up the silhouette at the bottom of the frame.
    for(let i=0;i<350;i++){
      const x=rnd()*W,h=(.22+.78*rnd())*(25+abs(x/W-.53)*201)*s;
      const lean=(rnd()-.5)*1.1*h;
      spear(c,x,919,x+lean,919-h,h*.091,h*(rnd()-.5)*.58,i%4?'#02111c':'#092733');
    }
  }
  function over(p) {
    const im=canvas(p.width,p.height), c=begin(im,p);
    willow(c,p);lilies(c,p);rim(c,p);
    c.save();c.translate(p.W*.49,430);c.scale(p.W/1600,1);
    wash(c,0,0,861,'#02132100',[.55,'#03132100'],[.9,'#000d2258'],'#000919a6');c.restore();
    return im;
  }
  return {spec,begin,canvas,under,over,grad,wash,glow,shape,line,oval,spear,reed,noise,mix,stops};
})();
