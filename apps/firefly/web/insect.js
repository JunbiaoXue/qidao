/* A magnified study of the currently selected individual. The pulse belongs
 * to that individual. The wings and limb articulation are an illustrative
 * slow view. They do not use a second animation timer for the light. */
globalThis.QiLamp = (() => {
  'use strict';
  const {sin,cos,PI,max,min}=Math;
  const {dice,clamp,TAU}=QiSwarm;
  const {grad,stops,oval,glow,spear,line,shape}=QiShore;
  function arc(c,x,y,ax,ay,bx,by,w,col) {
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();
    c.moveTo(x,y);c.quadraticCurveTo(ax,ay,bx,by);c.stroke();
  }
  function membrane(c,base,beat,alpha) {
    c.save();
    c.translate(4,12);c.scale(.9,.32+.75*(1+beat)*.5);c.rotate(base);
    c.globalAlpha=alpha;
    const g=grad(c,-13,43,'#244d62cc','#98d5dd9c','#90a3c563','#dcfcf7a0');
    c.beginPath();c.moveTo(0,0);
    c.bezierCurveTo(-18,-16,-72,-27,-109,1);
    c.bezierCurveTo(-115,8,-107,18,-83,23);
    c.bezierCurveTo(-40,31,-16,28,0,0);c.fillStyle=g;c.fill();
    c.lineWidth=.68;c.strokeStyle='#cddfded8';c.stroke();
    arc(c,-1,1,-45,-28,-106,4,1.24,'#25485abe');
    arc(c,-2,1,-54,-5,-95,20,1.24,'#2a45559d');
    arc(c,-2,1,-35,18,-73,24,.92,'#acc8ddcc');
    arc(c,-26,-5,-55,11,-67,25,.83,'#294558aa');
    arc(c,-7,1,-38,-14,-72,-12,.71,'#d4ebdc8f');
    arc(c,-36,-6,-74,5,-91,-7,.85,'#37294684');
    arc(c,-57,1,-77,9,-89,21,.79,'#3b41608a');
    for(let i=0;i<8;i++){
      const f=.13*i;
      arc(c,-54-4*i,-6+f*14,-58-4*i,4+f*13,-64-4*i,7+f*13,.41,'#f5ffc885');
    }
    c.restore();
  }
  function cover(c,t,intensity) {
    c.save();
    c.translate(17,11);c.rotate(-.53+.061*sin(t*2));c.scale(1.05,.87);
    const g=grad(c,-11,29,'#a69169','#141f29','#172f38','#385158','#967f52');
    c.beginPath();c.moveTo(0,-3);
    c.bezierCurveTo(-9,-17,-48,-13,-75,-4);
    c.bezierCurveTo(-93,1,-81,12,-58,15);
    c.bezierCurveTo(-32,17,-5,17,0,6);c.closePath();
    c.fillStyle=g;c.fill();c.lineWidth=1.33;c.strokeStyle='#b39a60';c.stroke();
    for(let i=0;i<6;i++) {
      const v=i*4;
      arc(c,-6,-4+.56*v,-36,-15+1.66*v,-74,-1+v*.51,.67,i%2?'#000d1c99':'#d8eacd49');
    }
    const rnd=dice(420);
    for(let i=0;i<70;i++) {
      const x=-73*rnd()-4;
      oval(c,x,rnd()*15-5,.68,.43,i%3?'#00051372':'#dbffdd34');
    }
    arc(c,-8,12,-56,21,-79,8,1,'rgba(253,230,140,'+(.16+intensity*.59)+')');
    c.restore();
  }
  function abdomen(c,v,col) {
    c.save();
    const bands=[[-67,-55,7,12],[-56,-45,12,14],[-46,-33,14,15],[-34,-21,15,16],
      [-22,-11,16,17],[-12,0,17,15],[0,11,15,12]];
    for(const [i,[x0,x1,w0,w1]] of bands.entries()) {
      const lit=i===1||i===2;
      const g=lit?grad(c,-w1,2*w1,'#a59049',col,'#ffedb5',col,'#75663b'):
        grad(c,-w1,2*w1,'#675c39','#202d35','#0c2029','#2a3531','#b3914e');
      c.beginPath();c.moveTo(x1,-w1);
      c.quadraticCurveTo(x0,-w0-1,x0-1,-w0+.23);
      c.bezierCurveTo(x0-6,-w0*.56,x0-5,.75*w0,x0-1,w0);
      c.lineTo(x1,w1);c.quadraticCurveTo(x1-3,0,x1,-w1);c.closePath();
      c.fillStyle=g;c.fill();c.strokeStyle='#090f18d9';c.lineWidth=1.26;c.stroke();
      c.save();c.clip();
      if(lit) {
        c.globalAlpha=1-v;
        c.fillStyle='#443720a6';c.fillRect(x0-6,-w1,25,w1*2);
        c.globalAlpha=1;
      }
      arc(c,x0,-w0+2,x0-4,0,x0,w0-2,.81,lit?'#fffabd99':'#b4c5ac6e');
      line(c,x0,-w0+1,x1,-w1+2,1.39,'#eaf1ca43');
      if(i>=3&&i<=5) {
        oval(c,x0+4,-w0*.59,3.75,1.1,'#0b111d8a');
        oval(c,x0+4,w0*.57,3.75,1.16,'#0b111d8a');
      }
      c.restore();
    }
    c.restore();
  }
  function leg(c,j,t,d) {
    const u=sin(t*3.2+j*1.7+d*.82);
    const x=30-13*j, y=7+2*j;
    const x1=[49,21,-20][j]+u*2,y1=[20,29,34][j]+u*1.2;
    const x2=x1+[12,-10,-16][j]+2.5*u, y2=y1+[15,16,18][j];
    const col='#090f14';
    for (const [a,b,k,l,w] of [[x,y,x1,y1,3.55],[x1,y1,x2,y2,2.1]]) {
      line(c,a,b,k,l,w+.95,col);
      line(c,a,b,k,l,w*.76,'#3c3026');
      line(c,a,b-.72,k-.53,l-.53,w*.24,'#b8a479');
    }
    oval(c,x1,y1,2.21,2.11,'#252932');
    oval(c,x1+.38,y1-.42,1,.72,'#d4b86d');
    const dx=[1,-.7,-1][j];
    let ax=x2,ay=y2;
    for(let n=0;n<4;n++) {
      const nx=ax+dx*(2.15+u), ny=ay+1.65+sin(n*.72);
      line(c,ax,ay,nx,ny,1.82-n*.27,col);ax=nx;ay=ny;
    }
    arc(c,ax,ay,ax+dx*2,ay+2.45,ax+dx*3.3,ay+1.36,.84,'#9a773e');
  }
  function feeler(c,t,d) {
    let x=52,y=4;
    for(let i=0;i<10;i++) {
      const angle=.41+.28*sin(t*2+.27*i+d)+.083*i;
      const k=i===0?6.6:4.35, dx=k*cos(angle),dy=k*sin(angle);
      const rx=x+dx, ry=y+dy;
      line(c,x,y,rx,ry,2.37-i*.102,'#0b1417');
      line(c,x+.22,y-.67,rx,ry-.57,.57,'#d6b886');
      oval(c,x,y,1.22-i*.043,1.17-i*.046,'#18242b');
      x=rx;y=ry;
    }
  }
  function head(c,t) {
    oval(c,23,1,20,17,'#080f13');
    oval(c,46,0,11.5,10.9,grad(c,-9,18,'#42443d','#09131a','#242933'));
    for(const d of [-1,1]){
      c.save();c.scale(1,d);
      const g=stops(c.createRadialGradient(49,8,.45,48,9,6.42),['#538184','#0b1924','#050e11','#ad7940']);
      oval(c,49,9,5.6,5.9,g);
      for(let i=0;i<6;i++)for(let j=0;j<6;j++){
        if((i-2.5)**2+(j-2.5)**2>8.5)continue;
        oval(c,44.96+i*1.6,4.73+j*1.74,.49,.55,'#a1cbe644');
      }
      oval(c,51,7,1.11,1.18,'#d9f8f8');
      feeler(c,t,d);c.restore();
    }
    const g=stops(c.createRadialGradient(35,-7,.7,31,1,21),['#ffc862','#ed753a','#b73927','#532329']);
    c.beginPath();c.moveTo(17,-15);c.bezierCurveTo(41,-23,46,-10,46,0);
    c.bezierCurveTo(46,16,36,20,17,15);c.quadraticCurveTo(21,0,17,-15);
    c.fillStyle=g;c.fill();c.lineWidth=1.38;c.strokeStyle='#e29343';c.stroke();
    oval(c,30,0,9,7.4,grad(c,-7,15,'#3f3533','#0e1722','#772c19'));
    arc(c,24,-13,40,-17,43,-5,1.46,'#ffdc95b5');
    arc(c,17,-14,21,0,17,14,1.12,'#3e201b');
    for(let i=0;i<10;i++)oval(c,34+4*cos(i*2),8+1.92*sin(i*4),.44,.55,'#3509128d');
  }
  function paint(c,a,t=0,reduced=false) {
    const {width,height}=c.canvas,v=a.level, s=min(width/234,height/248);
    const time=reduced?0:t;
    const col=QiMarsh.color(a);
    c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,width,height);
    c.translate(width*.53,height*.481+sin(time*1.86+a.angle)*s*2.3);
    c.scale(s,s);c.rotate(-.29+.064*sin(time*.973+a.angle));
    c.lineCap='round';c.lineJoin='round';
    glow(c,-48,0,92,col,.12+v*.49);
    for(const d of [-1,1]) {
      c.save();c.scale(1,d);
      for(let j=1;j>=0;j--)leg(c,j,time,d);
      const u=time*18.6+a.angle;
      if(!reduced)for(let j=1;j<=3;j++)membrane(c,-1.085+.26*sin(u-.24*j),cos(u-.24*j),.148);
      membrane(c,-1.085+.26*sin(u),cos(u),.79);
      c.restore();
    }
    c.save();c.rotate(-.021+.072*sin(time*1.7+a.angle));
    abdomen(c,v,col);c.restore();
    oval(c,11,0,15,15,grad(c,-15,30,'#877354','#25313a','#071321','#46342b'));
    for(const d of [-1,1]){
      c.save();c.scale(1,d);cover(c,time,v);leg(c,2,time,d);c.restore();
    }
    head(c,time);
    c.globalCompositeOperation='screen';
    const ly=3.4*sin(time*1.7+a.angle);
    glow(c,-46,ly,44,col,v*.95);
    glow(c,-46,ly,25,'#ffff9e',v);
    c.globalAlpha=v*.74;
    oval(c,-47,ly,10,9,'#fffdca');
    c.restore();
  }
  return {paint};
})();
