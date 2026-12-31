/* A fruit is drawn from its point of attachment. The gill fan curves behind
   the stipe; the near veil and cap close in front of it. No external assets. */
(function(root){
  'use strict';
  const {sin,cos,abs,PI,min,max,sqrt,pow}=Math,TAU=2*PI;
  const clamp=x=>min(1,max(0,x)),mix=(x,y,t)=>x+(y-x)*t;
  const smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
  const rng=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const type=[
    {top:['#ffe695','#fbbb42','#d16918','#995023','#71301e'],edge:'#ffdd79',rim:'#fff0ac',
      shadow:'#6a2717',spleen:'#a44f1b',fold:['#702816','#c37031','#eda952','#ffdf88'],stipe:['#9b522c','#efd5a3','#fff3d5','#e6af73','#b56d3c','#663520']},
    {top:['#edfadb','#9fdcd6','#5f9fa1','#496180','#34475c'],edge:'#baece6',rim:'#ecffed',
      shadow:'#203045',spleen:'#325569',fold:['#383654','#6b6984','#90b2b6','#dae7d8'],stipe:['#626681','#cde0d8','#f1f9ec','#b7cad0','#8c92ad','#55506c']},
    {top:['#ffe2c6','#f4a599','#cc5d75','#923a62','#672c47'],edge:'#ffb7ae',rim:'#ffe3c8',
      shadow:'#5b1a3b',spleen:'#983852',fold:['#682a46','#ae4d64','#de9193','#ffd9b2'],stipe:['#93485a','#f1cbbe','#fff3dc','#e7b7ad','#c2797b','#6b3345']}
  ];
  const cache=new Map(),scale=3,L=-92,T=-170,W=184,H=180;
  function bake(c,seed,kind,age,day,wet){
    const pal=type[kind]||type[0],random=rng(Math.imul(seed^0x834a,257));
    const heightScale=.968+random()*.072;
    const spread=smooth(.17,.515,age),young=smooth(0,.435,age),old=smooth(.79,.996,age);
    const stem=(5+84*young)*heightScale*(1-.36*old);
    const bend=(random()-.5)*22,lean=((random()-.5)*26+sin(seed)*6)*young;
    const tilt=((random()-.5)*.33+lean*.0045+(lean>=0?.48:-.48)*old)*(.22+.78*young);
    const radius=(4+11*smooth(0,.14,age)+39.5*spread)*(.89+random()*.2)*(1-.15*old);
    const crown=(6+24*smooth(0,.18,age)+(kind===1?9:kind===2?17:14)*spread)*(1-.48*old)*(.87+random()*.18);
    const gill=(.42+spread*(11+random()*6))*(1-.3*old);
    const asym=(random()-.5)*.24,baseSeed=random()*TAU;
    const width=(1.9+young*4.2+1*smooth(0,.14,age))*(1-.18*old);
    const center=f=>lean*f+sin(f*PI)*(.5*young*bend)+.8*young*sin(2*PI*f+baseSeed)*sin(PI*f);
    const thick=f=>width*(.86+.69*(1-f)**5+.33*f**4+.059*sin(6*f+baseSeed));
    const paint=color=>{c.fillStyle=color;c.fill()};
    function line(col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
    function ellipse(x,y,rx,ry,col,a=0){
      c.beginPath();c.ellipse(x,y,max(.008,rx),max(.008,ry),a,0,TAU);paint(col)
    }
    function gradient(g,colors){colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
    const linear=(x,y,u,v,...colors)=>gradient(c.createLinearGradient(x,y,u,v),colors);
    const glow=(x,y,r,...colors)=>gradient(c.createRadialGradient(x,y,0,x,y,max(.01,r)),colors);
    const path=(x,y)=>{c.beginPath();c.moveTo(x,y)};
    const to=(x,y)=>c.lineTo(x,y);
    function aroundHead(){c.save();c.translate(lean,-stem);c.rotate(tilt)}
    const randPhase=TAU*random();
    // Elliptic, scalloped margin of a shallow, tilted bowl.
    const uneven=a=>.014*sin(5*a+baseSeed)+.01*cos(8*a+randPhase)+.007*sin(15*a+baseSeed)+.005*cos(29*a)+.004*sin(53*a);
    function rim(a){
      const r=1+uneven(a);
      return [r*radius*cos(a),sin(a)*gill+(uneven(a)*1.36+.021*sin(4*a+baseSeed)+old*.092*sin(7*a+randPhase))*radius]
    }
    function rimPath(){
      c.beginPath();for(let i=0;i<=220;i++){const [x,y]=rim(i*TAU/220);i?to(x,y):c.moveTo(x,y)}c.closePath()
    }
    function dew(x,y,r,s=1){
      c.save();c.translate(x,y);c.scale(r,r*s);
      ellipse(.16,.42,.99,.86,'#451b183e');
      ellipse(0,0,1,.98,linear(-.33,-1,.19,1,'#ffe6a686','#4e2c1c54','#964c2729','#f5d18e87','#fff7cbf5'));
      ellipse(-.34,-.49,.34,.21,'#fffff7dd',-.6);
      ellipse(.15,-.63,.085,.115,'#fffefaec');
      ellipse(.22,.62,.41,.13,'#ffe8bba0',-.34);
      c.restore()
    }
    c.lineCap=c.lineJoin='round';
    c.save();c.scale(1,.22);
    ellipse(2,0,width*3.8,width*3.8,glow(2,0,width*3.8,'#1c100fb8','#190c094a','#21111000'));
    c.restore();
    // The visible gills have alternating lengths and a backlit outer edge.
    aroundHead();
    rimPath();paint(linear(radius*.38,-gill,0,gill*1.31,...pal.fold));line(pal.shadow,.69);
    c.save();c.clip();
    ellipse(-.7*radius,2,radius,gill*2,glow(-.7*radius,1,radius,pal.edge+'af',pal.edge+'00'));
    const segments=97+(seed&15);
    for(let j=0;j<segments;j++){
      const a=TAU*(j+random()*.16)/segments;
      const [x,y]=rim(a);
      const start=j%2===0?.045+.055*random():.27+.4*random(),near=sin(a);
      const cx=cos(a)*radius*(.31+random()*.05)+.84*sin(a),cy=gill*(near*.68-.025)+.35;
      const x0=radius*start*cos(a),y0=near*gill*pow(start,.7)-gill*.14*(1-start);
      const dx=mix(cx,x,start*.66),dy=mix(cy,y,start*.66);
      path(x0,y0);c.quadraticCurveTo(dx,dy,x,y);
      line(pal.shadow+(j%2?'77':'b0'),.46+.43*abs(near));
      path(x0+.13,y0+.19);c.quadraticCurveTo(dx-.26,dy+.69,x-.23,y+.14);
      line(pal.rim+(j%3?'9a':'df'),.24+.24*abs(near));
      if(j%4===2){
        path(dx*.29+x*.71,dy*.29+y*.71);c.lineTo(x-.9*near,y-.22);
        line(pal.rim+'95',.23)
      }
    }
    ellipse(1,-1,radius*.85,gill,glow(1,-1,radius*.75,pal.shadow+'de',pal.shadow+'42',pal.shadow+'00'));
    c.restore();
    rimPath();line(pal.rim+'b5',.78);
    c.restore();
    function stemPoint(f,p){return [center(f)+thick(f)*p,-stem*f]}
    function stalk(){
      path(...stemPoint(0,-1));
      for(let j=1;j<=48;j++)to(...stemPoint(j/48,-1));
      c.quadraticCurveTo(lean,-stem-min(gill*.45,3.2),...stemPoint(1,1));
      for(let j=47;j>=0;j--)to(...stemPoint(j/48,1));
      c.quadraticCurveTo(.2,2.1,...stemPoint(0,-1));
      c.closePath()
    }
    // Stipe, with fine longitudinal fibrils following its bend.
    stalk();paint(pal.stipe[1]);c.save();c.clip();
    c.fillStyle=pal.shadow;c.fillRect(lean-18,-stem-5,36,6);
    for(let j=0;j<=64;j++){
      const v=j/64,u=(j+1.4)/64,w=thick(v),cx=center(v);
      path(...stemPoint(v,-1.1));to(...stemPoint(u,-1.1));to(...stemPoint(u,1.1));to(...stemPoint(v,1.1));
      paint(linear(cx-w,-stem*v,cx+w,-stem*v,...pal.stipe))
    }
    for(let j=0;j<144;j++){
      const k=random()*2-1,a=random()*.96,len=.027+random()**2*.41;
      path(...stemPoint(a,k));
      for(let m=1;m<=7;m++)to(...stemPoint(a+len*m/7,k+(.01+random()*.013)*sin(m*.78+j)));
      line(j%3===0?pal.shadow+'51':'#fffee966',.09+random()*.31)
    }
    c.fillStyle=linear(0,0,0,-stem,'#3b271be6','#401b0b19','#fff4b200',pal.shadow+'26',pal.shadow+'89',pal.shadow+'ed');
    c.fillRect(-60,-stem-3,120,stem+8);
    c.restore();
    path(...stemPoint(.11,-1));for(let i=5;i<=35;i++)to(...stemPoint(i/40,-1));
    line('#ffefa39c',.42);
    // Curving gill ends meet the downy shoulder at the top of the stalk.
    c.save();c.translate(lean,-stem);
    ellipse(.5,0,width*1.57,width*.63,glow(.5,-.05,width*1.57,pal.shadow+'d5',pal.shadow+'7a',pal.shadow+'00'));
    for(let m=-9;m<=9;m++){
      const q=m/9;
      path(q*width*1.94,-gill*(.1+.13*abs(sin(m))));
      c.quadraticCurveTo(q*width*.76,-gill*.17,q*width*.71,width*.25*(1-.68*abs(q)));
      line(m%3?pal.shadow+'73':pal.fold[2]+'54',.32);
    }
    c.restore();
    // Thin semitransparent cap. Slope flattens smoothly as the cap opens.
    aroundHead();
    function profile(v){
      const f=v+asym*(1-v*v);
      const shape=pow(max(0,1-v*v),.39+spread*(kind===1?.42:kind===2?.63:.54))*(1+.029*sin(5*v+baseSeed)+.022*cos(8*v-randPhase));
      const p=shape+(kind===2?.12:.047)*spread*Math.exp(-35*v*v)+old*.16*sin(v*8)*shape;
      return [radius*f,-crown*p]
    }
    function bell(){
      path(...rim(PI));
      for(let i=1;i<=90;i++)to(...profile(-1+i/45));
      for(let i=0;i<=122;i++)to(...rim(-PI*i/122));
      c.closePath()
    }
    bell();paint(linear(-radius*.85,-crown*.75,radius*.74,-crown*.04,...pal.top));
    c.save();c.clip();
    const mainGlow=glow(-.44*radius,-crown*.75,radius*1.36,pal.top[0]+'cf',pal.top[1]+'52',pal.top[2]+'08',pal.top[4]+'4c');
    const lay=g=>{c.fillStyle=g;c.fillRect(-radius*1.14,-crown*1.28,radius*2.28,1.58*crown)};
    lay(mainGlow);
    lay(linear(0,-crown,0,0,pal.shadow+'48',pal.top[2]+'1a',pal.edge+'20',pal.edge+'a8',pal.rim+'e3'));
    // Radial striations visible through the translucent lower surface.
    for(let i=0;i<145;i++){
      const a=-PI*(i+.4*random())/145,[x,y]=rim(a),s=cos(a),u=.48+.46*random();
      const ax=asym*radius,ay=-crown*.99;
      const bx=radius*(s*.76+asym*.22),by=-crown*(.65-.2*abs(s));
      const xx=mix(mix(ax,bx,u),mix(bx,x,u),u),yy=mix(mix(ay,by,u),mix(by,y,u),u);
      path(xx,yy);c.quadraticCurveTo(mix(bx,x,u),mix(by,y,u),x,y);
      line(i%2?pal.shadow+'32':pal.rim+'52',(.11+.58*random())*(.2+.8*young));
    }
    // Fine cap cuticle and scattered small fragments of the veil.
    for(let j=0;j<840;j++){
      const x=(random()*2-1)*radius,y=-random()*1.15*crown;
      const z=.05+random()**6*.65;
      ellipse(x,y,z,z*(.21+random()*.66),j%4?pal.shadow+'20':pal.rim+'68',x/radius*.54)
    }
    for(let j=0;j<31;j++){
      const x=radius*(random()*1.9-.95),y=-crown*(.42+random()*.62),d=.19+random()**2*1.12;
      ellipse(x,y,d,d*.55,pal.shadow+'60',x/radius*.45);
      ellipse(x-.14,y-.34,d*.86,d*.43,pal.rim+'ac',x/radius*.45)
    }
    c.save();c.translate(-radius*.4,-crown*.75);c.rotate(-.39);c.scale(1,.48);
    ellipse(0,0,radius*.53,radius*.53,glow(-2,0,radius*.51,'#fff8d5a3','#ffffeb37','#fffbc600'));c.restore();
    for(let j=0;j<9;j++){
      const x=radius*(random()*1.55-.84),y=-crown*(.27+random()*.53);
      const size=(.48+random()**2*1.88)*(.3+.7*young),oval=.77+random()*.32;
      if(j<1+wet*8)dew(x,y,size,oval)
    }
    c.restore();
    path(...rim(0));for(let j=1;j<=122;j++)to(...rim(-PI*j/122));
    line(pal.top[4]+'8c',1.6);line(pal.rim,.87);
    path(...profile(-.98));for(let j=1;j<=53;j++)to(...profile(-.98+j*.023));
    line(pal.top[0]+'9e',.62);
    if(wet>.26&&young>.2){
      const [x,y]=rim(seed%2?.25:2.89);dew(x,y+1.58,1.48,1.54)
    }
    c.restore();
    for(let i=0;i<31;i++){
      const x=(random()-.5)*width*3.26,y=-random()*min(stem*.4,9);
      path(x,y);c.quadraticCurveTo(x*.87,y-1,x+(random()-.5)*6,1+random()*1.9);
      line(i%4?'#edddad62':'#705334d8',.15+random()*.56)
    }
    for(let i=0;i<18;i++){
      const z=random(),x=(z-.5)*width*3.4,y=-random()*2.4-.95*Math.sin(.37*i);
      ellipse(x,y,.54+random()*.92,.37+random()*.55,i%4?'#593e2ca9':'#9b7c55b9',i)
    }
    c.globalCompositeOperation='source-atop';
    const tint=(col,k)=>{if(k>0){c.globalAlpha=k;c.fillStyle=col;c.fillRect(L,T,W,H)}};
    tint('#603d27',old*.54);tint('#0b2138',(1-day)*.49);
    c.globalCompositeOperation='destination-out';
    c.globalAlpha=1;
    c.fillStyle=linear(0,-3,0,3,'#00000000','#00000062','#000000fe');
    c.fillRect(-25,-3,50,9);
  }
  function sprite(c,seed,kind,age,day,wet,variant){
    const key=seed+':'+kind+':'+variant;
    const stage=age>=.52&&age<.79?.6:Math.round(age*180)/180;
    const light=Math.round(day*14)/14,rain=Math.round(wet*6)/6;
    const stamp=[stage,light,rain].join(',');
    let cell=cache.get(key);
    if(cell?.stamp===stamp)return cell.img;
    if(!cell){
      const w=Math.round(W*scale),h=Math.round(H*scale);
      const img=typeof document!=='undefined'?document.createElement('canvas'):new c.canvas.constructor(w,h);
      img.width=w;img.height=h;
      cell={img};
      if(cache.size>=24)cache.delete(cache.keys().next().value);
      cache.set(key,cell)
    }
    const b=cell.img.getContext('2d');
    b.clearRect(0,0,cell.img.width,cell.img.height);
    b.save();b.scale(scale,scale);b.translate(-L,-T);
    bake(b,seed,kind,stage,light,rain);
    b.restore();cell.stamp=stamp;return cell.img
  }
  root.paintCap=function paintCap(c,spec){
    const {kind=0,seed=1,t=0}=spec,age=clamp(spec.age??.6),day=clamp(spec.light??1),wet=clamp(spec.rain||0);
    if(age>=1)return;
    const img=sprite(c,seed,kind,age,day,wet,spec.variant);
    c.save();
    c.globalAlpha*=1-smooth(.935,1,age);
    c.rotate((.004+.008*wet)*sin(.9*t+seed)+.003*cos(1.8*t+seed*.39));
    c.drawImage(img,L,T,W,H);
    c.restore()
  };
})(typeof window==='undefined'?globalThis:window);
