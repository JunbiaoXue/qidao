/* Yimu soil section. Only depth is measured by the model. The fine root
   architecture and geology are a stable illustration shared by paired views. */
(()=>{
  'use strict';
  const {min,max,abs,cos,sin,sqrt,PI,floor}=Math;
  const W=980,H=410,x0=411,y0=128;
  const terrain=x=>95+3*sin(.022*x)+1.6*sin(.087*x)+.85*cos(.31*x);
  let plate;
  function earth(c,r){
    const pick=list=>list[floor(r()*list.length)];
    const pebble=['#796759','#a48864','#8e6c4b','#846f56','#7d6750','#665647','#ae8f67'];
    function ellipse(x,y,a,b,t,f){
      c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,t,0,PI*2);c.fill()
    }
    function bed(){
      c.beginPath();c.moveTo(0,H);
      for(let x=0;x<=W;x+=2)c.lineTo(x,terrain(x)+r()*2-1);
      c.lineTo(W,H);c.closePath();
    }
    // Strata share one continuous displacement field. The parent rock doesn't
    // move when soil moisture, the time of day or the camera scale changes.
    const key=new Float32Array(65536);
    for(let i=0;i<key.length;i++)key[i]=r()-.5;
    function noise(x,y){
      const a=floor(x),b=floor(y),i=(a+b*197)&65535;
      let fx=x-a,fy=y-b;fx*=fx*(3-2*fx);fy*=fy*(3-2*fy);
      return (key[i]*(1-fx)+key[i+1&65535]*fx)*(1-fy)+(key[i+197&65535]*(1-fx)+key[i+198&65535]*fx)*fy
    }
    const top=84,scale=2,im=c.createImageData(W*scale,(H-top)*scale),pixels=im.data;
    const lut=[[46,32,24],[81,52,33],[112,72,44],[122,77,49],[113,67,40],[98,56,35],[104,66,44],[84,51,38],[65,42,35],[52,39,35]];
    let p=0;
    const pw=im.width,ph=im.height;
    for(let j=0;j<ph;j++){
      const y=j/scale+top;
      for(let i=0;i<pw;i++){
        const x=i/scale,m=noise(x*.012,y*.03),n=noise(x*.045,y*.09),f=noise(x*.126,y*.18);
        const z=min(8.99,max(0,(y-99+32*m+12*n+4*f)/36)),a=floor(z),mix=z-a;
        const light=15*m+11*n+14*f+11*noise(x*.425,y*.58)+18*(r()-.5)+4*sin(y*.65+12*m+5*n+2*f);
        for(let k=0;k<3;k++)pixels[p++]=lut[a][k]*(1-mix)+lut[a+1][k]*mix+light*(1-k*.18);
        pixels[p++]=y>102||y>terrain(x)+r()*1.8-1?255:0
      }
    }
    c.putImageData(im,0,top*scale);
    c.save();bed();c.clip();
    for(let i=0;i<8700;i++){
      const x=r()*W,y=91+r()*321,a=.35+3.5*r()**5,b=a*(.28+r()*.52),t=(r()-.5)*1.25;
      if(a>2.3)ellipse(x-.35,y+.64,a,b,t,'#efbd8252');
      ellipse(x,y,a,b,t,pick(['#2d201c72','#f8d39447','#321d1794','#bf8d5154','#21151344']))
    }
    for(let i=0;i<310;i++){
      const x=r()*W,y=93+r()*320;
      let size=1.4+12*r()**5;
      if(abs(x-x0)<75&&y<170)size*=.27;
      c.save();c.translate(x,y);c.rotate((r()-.5)*1.35);c.scale(size,size*(.32+r()*.5));
      ellipse(-.11,.24,1.24,.94,0,'#27130d60');
      const g=c.createLinearGradient(.3,-.94,-.06,.87);
      g.addColorStop(0,'#c0a679');g.addColorStop(.18,pick(pebble));g.addColorStop(.7,'#564335');g.addColorStop(1,'#392a21');
      c.beginPath();c.moveTo(-1,.24);
      c.quadraticCurveTo(-.94,-.52,-.32,-.72-r()*.39);c.lineTo(.59,-.58);
      c.quadraticCurveTo(.92,-.44,1,.21);c.quadraticCurveTo(.81,.72,.17,.76);
      c.lineTo(-.56,.63);c.closePath();c.fillStyle=g;c.fill();
      c.strokeStyle='#f7cd913e';c.lineWidth=.07;c.stroke();
      c.clip();
      for(let j=0;j<12;j++)ellipse(2*r()-1,2*r()-1,.02+r()*.12,.06,r(),j%2?'#f3d5a531':'#190b0a55');
      c.restore()
    }
    // Faded older fibres and neighbouring grass roots along the cut bank.
    for(let i=0;i<135;i++){
      let x=r()*W,y=terrain(x)-1;
      if(abs(x-419)<94)continue;
      let a=(r()-.5)*1.78;
      const n=8+floor(28*r()**2);
      for(let j=0;j<n;j++){
        a=a*.88+(r()-.5)*1.05;
        const X=x+5*sin(a),Y=y+4*cos(a);
        c.lineWidth=(1-j/n)*1.12+.18;c.strokeStyle=i%3?'#2a180e79':'#d8aa6d66';
        c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);
        if(r()<.34)c.quadraticCurveTo(X+6*cos(a),Y-4*sin(a),X+9*cos(a),Y+8);
        c.stroke();x=X;y=Y
      }
    }
    const shade=c.createRadialGradient(430,193,108,431,190,525);
    shade.addColorStop(0,'#21120900');shade.addColorStop(.64,'#24171220');shade.addColorStop(1,'#170e0b8c');
    c.fillStyle=shade;c.fillRect(0,84,W,H);
    c.restore();
  }
  function verge(c,r,s){
    const pick=list=>list[floor(r()*list.length)];
    function ellipse(x,y,a,b,t,f){
      c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,t,0,PI*2);c.fill()
    }
    const grass=[
      ['#55522c','#707734','#9eab4a','#d6d887','#e2cf70'],
      ['#2b4421','#44642b','#698534','#9eb450','#c2ce6d'],
      ['#504122','#88602c','#ad802f','#d7993d','#f3cb70'],
      ['#51402f','#776047','#846637','#b3955b','#d9bf87']
    ][s];
    // Blade clusters, seed heads and fragments of leaf litter.
    for(let i=0;i<142;i++){
      const x=r()*W,y=terrain(x)+2+r()*4,h=(8+34*r()**2)*min(1,abs(x-418)/64);
      for(let j=0;j<13;j++){
        const dx=h*(r()-.56)*1.63,dy=(.18+r()*.89)*h,bend=dx*.23+2*r();
        c.fillStyle=pick(grass);c.beginPath();c.moveTo(x,y);
        c.quadraticCurveTo(x+bend,y-dy*.74,x+dx,y-dy);
        c.quadraticCurveTo(x+bend+1.4,y-dy*.68,x+1.4,y);c.fill()
      }
      if(h>29&&r()<.54){
        const dx=h*(r()-.5)*1.2;
        c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x,y-h,x+dx,y-h*1.42);
        c.strokeStyle=grass[2];c.lineWidth=.74;c.stroke();
        for(let j=0;j<11;j++)ellipse(x+dx*(1-j*.026)**2,y-h*1.42+j*1.2,2.17,.83,j%2?1.07:-1.07,grass[3+j%2])
      }
    }
    for(let i=0;i<1350;i++){
      const x=r()*W,y=terrain(x)+r()*11-6,a=.75+5*r()**4,t=(r()-.5)*1.38;
      ellipse(x-.3,y+.55,a,a*.49,t,'#20190fa3');
      ellipse(x,y,a,a*.42,t,y<terrain(x)?pick(grass):pick(['#614428','#816238','#997349','#493221','#64412b']))
    }
    for(let i=0;i<62;i++){
      const x=r()*W,y=terrain(x)-1+r()*6;
      if(abs(x-422)<41)continue;
      c.save();c.translate(x,y);c.rotate((r()-.5)*1.23);c.scale(.46+r(),.43+r()*.6);
      c.beginPath();c.moveTo(-14,-6);c.quadraticCurveTo(0,0,11,-3);c.quadraticCurveTo(9,5,-4,2);c.closePath();
      c.fillStyle=pick(['#995024','#ac6430','#d49c4e','#87462b','#815430']);c.fill();
      c.strokeStyle='#ffcd777d';c.lineWidth=.6;c.beginPath();c.moveTo(-12,-4);c.quadraticCurveTo(-2,1,16,-1);c.stroke();c.restore()
    }
  }
  window.YimuRoots=function(c,v,env){
    const {out,s,reference,rng,seedBody,leaf,dot,grad,curve,line,clamp,isSeed}=env;
    const D=v.root,scale=reference?.rootScale||clamp(228/max(8,D),2,32);
    out.camera={rootScale:scale};
    if(!plate||plate.seed!==v.seed){
      const img=document.createElement('canvas');img.width=W*2;img.height=H*2;
      const soil=img.getContext('2d');soil.scale(2,2);soil.lineCap=soil.lineJoin='round';
      earth(soil,rng(v.seed^729133));plate={img,seed:v.seed}
    }
    if(plate.season!==s){
      const edge=plate.edge||document.createElement('canvas');
      edge.width=W*2;edge.height=232;
      const turf=edge.getContext('2d');turf.scale(2,2);turf.lineCap=turf.lineJoin='round';
      verge(turf,rng(v.seed^865063),s);plate.edge=edge;plate.season=s
    }
    c.save();c.drawImage(plate.img,0,0,W,H);c.drawImage(plate.edge,0,0,W,116);
    const top=clamp(v.top/35),deep=clamp(v.lower/120);
    const wet=grad(0,92,0,400,['#28191400','rgba(42,25,23,'+top*.36+')','rgba(23,23,32,'+deep*.43+')','rgba(20,29,36,'+deep*.63+')']);
    c.fillStyle=wet;c.fillRect(0,92,W,320);
    const r=rng(v.seed+1128);
    for(let i=0;i<182;i++){
      const x=r()*W,y=113+r()*287,k=clamp((y-174)/96),amp=top*(1-k)+deep*k;
      const n=clamp((amp-r())*4),a=(1.3+r()*3.3)*n;
      if(a<.35)continue;
      dot(x,y,a,a*.61,'#1617197a',-.29);dot(x+.28,y+.44,a*.85,a*.45,'#98c3bc48',-.25);
      dot(x+a*.27,y-a*.26,a*.37,.39,'#cce9dfb8',-.33)
    }
    // The taproot's vertical projection is exactly D cm at the locked scale.
    // Lateral attachment depths are fixed in centimetres so new growth does
    // not resample the old root system on the next day of the time lapse.
    const size=1.46+8.3*(1-Math.exp(-D/52)),end=y0+D*scale;
    const tap=d=>x0+scale*(isSeed||v.height<4?1:clamp(d*scale/26))*((-.18*sin(d*1.26)-.067*sin(d*2.83))/(1+d*.1)
      +d*(.056*sin(9*Math.log1p(.074*d))+.024*sin(18*Math.log1p(.18*d))));
    const woody=clamp((D-13)/25);
    const ochre=(a,b)=>'rgb('+a.map((x,i)=>Math.round(x+woody*(b[i]-x))).join(',')+')';
    const pale=ochre([215,162,97],[145,98,60]);
    if(isSeed||v.height<4){
      const k=.67,x=x0+35*k,y=y0-13*k;
      c.save();c.translate(x-2,y+3);c.rotate(-.27);c.scale(1,.72);
      const hollow=c.createRadialGradient(0,0,30,0,0,44);
      hollow.addColorStop(0,'#1d100ded');hollow.addColorStop(.42,'#2015119e');hollow.addColorStop(1,'#1d100d00');
      dot(0,0,44,44,hollow);c.restore();
      seedBody(x,y,k)
    }
    const roots=[];
    if(D>0){
      const n=max(3,Math.ceil((end-y0)/2));
      const main=[];
      for(let i=0;i<=n;i++){
        const t=i/n,d=t*D;
        main.push([tap(d),y0+scale*d,size*(1-t)**.85+.36])
      }
      roots.push({points:main,order:0});
      function lateral(x,y,sign,span,depth,w,order,R){
        const n=max(3,Math.ceil(span/3)),points=[];
        const m=R()*4,a=R()*6,b=R()*6,k=R()*.34-.11;
        const f=order===1?.11:.16;
        for(let i=0;i<=n;i++){
          const t=i/n;
          const X=x+sign*span*(t+f*t*(1-t)*sin(t*7+a)+.036*t*sin(t*16+b));
          const Y=y+depth*t*(.7+.3*t)+span*t*(1-t)*(k+f*cos(m+8*t)+f*.62*sin(19*t+b))+.64*t*sin(a+t*31);
          points.push([X,max(110,min(end,Y)),w*(1-t)**1.32+.21])
        }
        roots.push({points,order});
        if(order<3&&span>11){
          // The child order is independent of the current parent length.
          // This keeps existing feeder roots attached during time lapse.
          const total=order===1?12:6,spacing=order===1?10:7;
          for(let i=0;i<total;i++){
            const t=.1+.81*(i+R()*.67)/total;
            const at=t*n,prev=floor(at),next=prev+1;
            const [u,z,width]=points[prev].map((p,j)=>p+(points[next][j]-p)*(at-prev));
            const growth=clamp((span-spacing*(i+.55))/16);
            const down=(i%3!==0||z<145),length=growth*span*(.15+.38*R())*(1-t*.69);
            const h=min(end-z-2,length*(.47+.58*R()));
            const h2=down?h:-min(z-111,h*.65);
            const dir=R()<.22?-sign:sign;
            const reach=min(length*(.21+.65*R()),(dir===1?578-u:u-194)*.9);
            const random=rng(floor(R()*4294967295));
            if(reach>2&&h>2)lateral(u,z,dir,reach,h2,width*.45,order+1,random)
          }
        }
      }
      if(!isSeed){
        const birth=[.85,1.29,1.86,2.49,3.1,3.86,4.83,5.98,7.4,9.1,11.1,13.5,16.27,19.45,23.1,27.3,32.1,37.6,43.9,51,59,68,78,89,101];
        for(let j=0;j<birth.length;j++){
          const d=birth[j],maturity=D-d-1.92;
          if(maturity<=0)break;
          const R=rng(v.seed^Math.imul(j+73,229327));
          const x=tap(d),y=y0+d*scale,side=j%2===0?-1:1;
          const stretch=(j%4<2?.81:.44)*(.65+.48*R());
          const span=min(maturity*stretch*scale,side>0?563-x:x-206);
          const depth=min(end-y-2,span*(.12+R()*.56+(j%4>=2?.95:0)));
          if(span>1&&depth>1)lateral(x,y,side,span,depth,size*stretch*.57*(1-d/D),1,R)
        }
      }
      // Underpaint the cast shadows first and the pale, actively growing tips last.
      for(let j=roots.length-1;j>=0;j--){
        const {points,order}=roots[j];
        if(order>1)continue;
        c.beginPath();c.moveTo(points[0][0]-1,points[0][1]+1.6);
        for(const [x,y] of points)c.lineTo(x-1,y+1.6);
        c.strokeStyle='#210d096e';c.lineWidth=points[0][2]+1;c.stroke()
      }
      const young=grad(0,y0,0,end,[pale,ochre([210,162,104],[185,129,73]),'#e3b579','#ffe5af']);
      for(let j=roots.length-1;j>=0;j--){
        const {points,order}=roots[j];
        const n=points.length-1;
        const left=[],right=[];
        for(let i=0;i<=n;i++){
          const [x,y,w]=points[i],a=points[max(0,i-1)],b=points[min(n,i+1)];
          const dx=b[0]-a[0],dy=b[1]-a[1],t=w/(Math.hypot(dx,dy)||1);
          left.push([x-dy*t,y+dx*t]);right.push([x+dy*t,y-dx*t])
        }
        c.beginPath();
        for(const [x,y] of left)c.lineTo(x,y);
        for(let i=n;i>=0;i--)c.lineTo(right[i][0],right[i][1]);
        c.closePath();c.fillStyle=order>1?'#f4d5a0b8':young;c.fill();
        if(order<2){
          for(const z of [-.74,-.35,.18,.6]){
            c.beginPath();
            for(let i=0;i<=n;i++){
              const [x,y]=points[i],off=z+.09*sin(.31*i+z*8);
              c.lineTo(x+off*(right[i][0]-x),y+off*(right[i][1]-y))
            }
            c.lineWidth=min(.92,.14*points[0][2]+.18);
            c.strokeStyle=z===-.74?'#713f228a':z===-.35?'#91542a60':'#ffefb76b';c.stroke()
          }
        }
        const last=points[n];
        dot(last[0],last[1],order<2?.58:.31,order<2?.76:.46,'#fff3d1bf')
      }
      // Delicate root hairs remain just behind the tip, never below the ruler.
      c.beginPath();
      for(const {points,order} of roots){
        if(order===3)continue;
        for(let i=floor(points.length*.57);i<points.length-1;i++){
          const [x,y,w]=points[i];
          for(const sign of [-1,1]){
            const dx=(.7+3.4*r())*sign,dy=-1.9+3.8*r();
            c.moveTo(x,y);c.quadraticCurveTo(x+dx*.51,y+dy-.87,x+dx+sign*w,min(end,y+dy))
          }
        }
      }
      c.lineWidth=.38;c.strokeStyle='#ffedba94';c.stroke()
    }
    if(isSeed||v.height<4){
      // Keep the hilum on the fixed origin when comparing the first days.
      if(D>0)dot(x0,y0,1.54,1.7,'#e6b978');
      if(!isSeed){
        const y=58-v.height*7.7;
        curve(x0,y0,400,88,420,y,'#48371a',5.3);
        curve(x0,y0,401,88,420,y,grad(0,y,0,y0,['#83aa4b','#61802c','#d5c977','#caa56a']),4.6);
        curve(x0+.8,y0,402,88,421,y,'#def4a296',1.15);
        leaf(420,y,-1.09,24,10,'#44782f');leaf(420,y,1.14,29,11,'#7ca23b');
        leaf(420,y,-.3,9,4,'#87ab31')
      }
    }else{
      const w=clamp(.7+sqrt(v.height)*.95,2.35,21);
      const young=v.height<21,base=x0+9;
      const body=grad(base-w,0,base+w,0,young?['#544521','#5b7835','#89a14a','#c6ca77']:['#332217','#604225','#876034','#a88150','#684526']);
      c.beginPath();c.moveTo(x0-size,y0+1);
      c.bezierCurveTo(x0-size+1,105,base-w*.76,98,base-w,82);
      c.quadraticCurveTo(base-w*.8,62,base-w-3,-3);c.lineTo(base+w,-3);
      c.quadraticCurveTo(base+w+1,43,base+w,76);
      c.bezierCurveTo(base+w,109,x0+size+2,107,x0+size,y0+1);c.closePath();
      c.fillStyle=body;c.fill();
      c.save();c.clip();
      const trunk=rng(v.seed^8451);
      for(let j=0;j<36;j++){
        const x=base+(trunk()-.5)*w*2.21,y=trunk()*130-26;
        curve(x,y,x+trunk()*3-2,y+12,x+2.7*trunk()-1.7,y+8+trunk()*34,j%3?'#3e26176d':'#ffdda96b',.45+1.1*trunk())
      }
      c.fillStyle=grad(0,86,0,130,['#3c2e1700','#6d4524a0',pale]);
      c.fillRect(381,86,72,46);c.restore();
      for(const offset of [-.74,-.35,.18,.6]){
        const x=x0+size*offset;
        curve(x,y0+2,x,114,x+7+offset*w*.18,96,offset<0?'#64351e6b':'#eac59656',.78)
      }
      for(let i=0;i<4;i++){
        const d=i%2?1:-1,k=w*(1+trunk()*.94);
        curve(base,80,base+k*d*.22,93,base+k*d,98,'#6f4c2c',w*.34);
        curve(base,79,base+k*d*.22+1,92,base+k*d,97,'#cdac796e',w*.12)
      }
    }
    // Calibrated major and minor ticks, and the measured endpoint.
    const axis=586,step=scale>17?2:scale>8?5:scale>4?10:20;
    const ink='#fff1d6';
    c.fillStyle=grad(axis-12,0,axis+57,0,['#1b120c00','#21161030','#1b120c00']);c.fillRect(axis-12,113,69,254);
    line(axis,y0,axis,y0+228,'#fff2cf96',.93);
    c.textAlign='left';c.textBaseline='middle';c.font='500 12px system-ui';
    for(let j=0;j*step*scale/5<=228.01;j++){
      const y=y0+j*step*scale/5,big=j%5===0;
      if(D>0&&abs(y-end)<11)continue;
      line(axis-(big?7:3),y,axis+(big?3:0),y,big?ink:'#fff1d6a0',big?1:.76);
      if(big){c.fillStyle=ink;c.fillText(j?String(j*step/5):'0 cm',axis+8,y)}
    }
    if(D>0&&end<=383){
      c.save();c.setLineDash([2,4]);line(tap(D)+6,end,axis-4,end,'#ffd78d98',.94);c.restore();
      dot(axis,end,3.2,3.2,'#ffda85');
      c.fillStyle='#ffe6a9';c.font='600 13px system-ui';c.fillText(Number(D.toFixed(2))+' cm',axis+8,end)
    }
    c.restore()
  };
  window.YimuRoots.clear=()=>{plate=null}
})();
