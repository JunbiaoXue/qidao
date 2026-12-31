/* A hand-built forest diorama. Grain follows the axis of the log, winding
   around buried knots. Only light, shifting fern fronds and dew move. */
(function(root){
'use strict';
const {PI,sin,cos,max,min,pow,sqrt,abs,floor}=Math,TAU=PI*2;
const clamp=x=>min(1,max(0,x)),mix=(a,b,x)=>a+x*(b-a);
function rand(s){
  const next=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
  next.seed=()=>s;return next
}
const outside=(v,x,y,rx,ry=rx)=>v&&(x+rx<v.x||x-rx>v.x+v.w||y+ry<v.y||y-ry>v.y+v.h);
function sheet(w,h,scale=1){
  const a=document.createElement('canvas');a.width=Math.ceil(w*scale);a.height=Math.ceil(h*scale);
  const c=a.getContext('2d');c.scale(scale,scale);c.lineCap=c.lineJoin='round';return c
}
function tint(g,...colors){for(let i=0;i<colors.length;i++)g.addColorStop(i/(colors.length-1),colors[i]);return g}
const grad=(c,x,y,u,v,...cols)=>tint(c.createLinearGradient(x,y,u,v),...cols);
const glow=(c,x,y,r,...cols)=>tint(c.createRadialGradient(x,y,0,x,y,r),...cols);
function fill(c,col){c.fillStyle=col;c.fill()}
function stroke(c,w,col){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function oval(c,x,y,rx,ry,col,a=0){
  c.beginPath();c.ellipse(x,y,max(.001,rx),max(.001,ry),a,0,TAU);fill(c,col)
}
function quad(c,x,y,a,b,u,v,size,col){
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,u,v);stroke(c,size,col)
}
function poly(c,col,...xy){
  c.beginPath();c.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);fill(c,col)
}
function lattice(r){
  const a=new Float32Array(512*512);for(let i=0;i<a.length;i++)a[i]=r()-.5;
  return (x,y)=>{
    const u=floor(x),v=floor(y),i=u&511,j=(u+1)&511,k=(v&511)*512,l=((v+1)&511)*512;
    const dx=x-u,dy=y-v,p=dx*dx*(3-2*dx),q=dy*dy*(3-2*dy);
    return mix(mix(a[k+i],a[k+j],p),mix(a[l+i],a[l+j],p),q)
  }
}
function heartwood(c,k){
  const r=rand(60008),noise=lattice(r),w=c.canvas.width,h=c.canvas.height;
  const data=c.createImageData(w,h),pixel=data.data;
  const fingers=[[131,161,48,21],[930,280,49,24],[384,378,63,30],[1114,67,37,18],[690,50,26,11],[573,283,20,11]];
  for(let j=0,i=0;j<h;j++){
    const y=j/k;
    for(let g=0;g<w;g++,i+=4){
      const x=g/k;
      let d=y,spot=0;
      for(let n=0;n<fingers.length;n++){
        const m=fingers[n],dx=(x-m[0])/m[2];
        if(abs(dx)>4.5)continue;
        const dy=(y-m[1])/m[3];
        const dist=dx*dx+dy*dy;
        if(dist>19)continue;
        const a=max(0,1-dist*.0526);
        d-=dy*m[3]*a*a*1.65/(.9+dist);
        if(dist<1.85)spot=(1-dist*.54)*(11*sin(sqrt(dist)*26+noise(.14*x,y*.2)*3)-27*max(0,1-1.2*dist))
      }
      const grain=noise(x*.014,y*.036),lump=noise(x*.043,y*.13);
      d+=6.7*sin(x*.006+y*.011)+3.4*sin(x*.015-y*.017)+6.4*grain+2.8*lump;
      const band=noise(x*.0038,d*.115),fleck=noise(x*.186,d*.48);
      const groove=sin(.71*d+1.63*band+fleck*.93);
      const ridge=noise(x*.041,d*.81),splint=noise(x*.081,d*1.98);
      const notch=clamp(.68*band+2.1*lump+1.8*fleck-.48);
      const pore=clamp(4*fleck-1.3)*clamp(2.3*ridge+.85);
      const grainLight=14*grain+14*lump+16*fleck+23*band+26*ridge+13*splint+spot-25*notch-21*pore
        +5*groove-13*max(0,-.79-groove)*5+(r()-.5)*12;
      const shade=1-.39*((x-572)/716)**2-.35*clamp((y-304)/155)-.44*clamp((58-y)/51);
      const red=(77+grainLight+noise(x*.004,y*.017)*34)*shade;
      pixel[i]=red+5;
      pixel[i+1]=red*.584+4+grain*4.2;
      pixel[i+2]=red*.372+4+grain*2.8;
      pixel[i+3]=255
    }
  }
  c.putImageData(data,0,0);
  return r.seed()
}
function patina(c,seed,view){
  const r=rand(seed);
  // Long split fibres, small pores and sunken cracks break the ring pattern.
  for(let i=0;i<7600;i++){
    const x=r()*1225-13,y=r()*480,len=.48+r()**4*22;
    const slope=.87*sin(x*.019-y*.023)+r()-.5;
    const tone=['#efa86029','#d1914830','#130c09a3','#190d0a75','#f9c57c24'][i%5];
    if(i%4===0){
      const s=.12+r()**3*2.2;
      if(outside(view,x,y,4))continue;
      oval(c,x-.3,y+.55,s*1.26,s*.56,'#ac693f54',slope*.25);
      oval(c,x,y,s*1.24,s*.64,'#130907a0',slope*.25)
    }else{
      const bend=r()-.5,width=.17+r()*.75;
      if(!outside(view,x+len*.5,y,len*.5+1,5))
        quad(c,x,y,x+len*.44,y+bend,x+len,y+slope*len*.095,width,tone)
    }
  }
  function crack(x,y,length,slope,d,sign){
    const steps=Math.ceil(length/5);let vy=slope;
    for(let i=0;i<steps;i++){
      const width=(.25+length*.008)*(1-i/steps)*(.55+.8*r());
      const u=x+(1+7*r())*sign;
      vy=vy*.56+(r()-.5)*.53+slope*.48;
      const v=y+vy*5+r()-.5;
      const mx=(x+u)*.5,my=(y+v)*.5+r()*.8;
      if(!outside(view,x,y,16,24)){
        quad(c,x,y+width,mx,my+width,u,v+width,width*.93,'#a15f364d');
        quad(c,x,y,mx,my,u,v,width*2.7,'#210f094b');
        quad(c,x,y,mx,my,u,v,width*1.12,'#110806b8');
      }
      if(d&&r()<.062)crack(x,y,length*.34,(r()-.45)*1.7,d-1,sign);
      x=u;y=v
    }
  }
  for(let i=0;i<63;i++)crack(r()*1200,r()*490,16+184*r()**2,(r()-.5)*.3,1,r()<.5?-1:1);
  // Shallow depressions where the outer bark has flaked away.
  for(let i=0;i<107;i++){
    const x=1200*r(),y=10+r()**2*485,s=6+25*r();
    const skip=outside(view,x,y,s+4);
    if(!skip)oval(c,x,y,s,s*.61,glow(c,x,y,s,'#11090592','#12080541','#180b0600'));
    for(let j=0;j<17;j++){
      const a=x+(r()-.5)*s*1.4,b=y+(r()-.5)*s*.48,z=.2+r()**2*3.5;
      if(skip)continue;
      const col=['#281510','#61341d','#21140e','#8a512d','#452314'][j%5];
      poly(c,'#140a08b8',a-z,b,a+z,b+.1,a+z*.6,b+z*.7,a-z*.53,b+z*.53);
      poly(c,col,a-z,b,a+z*.38,b-z*.56,a+z,b,a-z*.51,b+z*.35);
      if(j%2)quad(c,a-z,b,a,b-z*.36,a+z*.38,b-z*.56,.34,'#f4bc755c')
    }
  }
  rect(c,0,0,1200,489,grad(c,0,0,0,488,'#160e0a33','#1d100725','#160f0c10','#180f0d32','#090a0ca9'))
}
function hazeTree(c,r,x,base,w,lean,col){
  const b=base-340,top=x+lean,side=r()>.5?1:-1;
  c.beginPath();c.moveTo(x-w*1.6,base);
  c.bezierCurveTo(x-w,base-31,top-w*.78,b+41,top-w*.67,b);
  c.lineTo(top+w*.69,b);c.bezierCurveTo(top+w*.68,b+37,x+w*.47,base-42,x+w*1.76,base);fill(c,col);
  const y=26+r()*96,a=x+lean*(base-y)/340,length=35+r()*78;
  c.beginPath();c.moveTo(a,y);c.quadraticCurveTo(a+side*w*1.6,y-11,a+side*length,y-136);
  c.quadraticCurveTo(a+side*length*.44,y-25,a,y+w*1.8);fill(c,col)
}
function backdrop(){
  const r=rand(2973),c=sheet(1200,264,1.4);
  rect(c,0,0,1200,265,grad(c,0,0,0,245,'#4a6857','#7b9376','#3a6858','#183c31','#142b22'));
  rect(c,0,0,1200,265,glow(c,368,36,396,'#d8e5aa','#8dac81a9','#355d5000'));
  for(let layer=0;layer<4;layer++){
    const a=sheet(1220,282,.6+layer*.14),count=[51,29,17,8][layer];
    a.translate(10,10);
    const col=['#5169586d','#284c47ae','#143d35bf','#102b26df'][layer];
    for(let i=0;i<count;i++){
      const x=r()*1230-15;
      hazeTree(a,r,x,183+r()*83,(.6+r()**1.6)*[4,9,16,31][layer],(r()-.5)*119,col)
    }
    for(let i=0;i<1040-layer*160;i++){
      const x=1200*r(),y=r()<.63?260-r()**1.68*(130-layer*22):-25+r()**2*126;
      const q=2+r()**2*19;
      const tint=['#607c4485','#9cba735c','#3156379d','#132d25b8','#344e2b92','#87a34280','#17332a91'][i%7];
      oval(a,x,y,q*(1+.2*r()),q*.69,tint,(r()-.5)*1.5)
    }
    c.save();
    try{c.filter='blur('+[8,6,4,2.6][layer]+'px)'}catch{}
    c.drawImage(a.canvas,-10,-10,1220,282);c.restore()
  }
  // Narrow pools of light on the far side of the clearing.
  rect(c,0,0,1200,256,grad(c,0,0,1190,0,'#001613ab','#20342d20','#123f3716','#05201db0','#031813ad'));
  rect(c,0,0,1200,256,glow(c,326,43,346,'#ffefb9ae','#d5eba958','#afe6b500'));
  c.save();c.globalCompositeOperation='lighter';
  for(let j=0;j<31;j++){
    const x=188+r()**1.6*230,l=4+r()**2*62,dist=123+r()*207;
    poly(c,grad(c,x,0,x+dist,234,'#fffbc70c','#c0e69708','#efff9200'),x,-9,x+l,-10,x+dist+l*1.62,258,x+dist,256)
  }
  for(let j=0;j<245;j++){
    const x=r()<.47?167+r()*339:r()*1220-10,y=-14+r()**1.5*195,s=.72+12*r()**2;
    const col=j%3?'#fbef9d':'#bcd69f';
    const b=c.createRadialGradient(x,y,0,x,y,s);
    b.addColorStop(0,col+'5a');b.addColorStop(.71,col+'65');b.addColorStop(.84,col+'79');b.addColorStop(1,col+'00');
    c.globalAlpha=(.16+r()**2*.84)*(x>660?.56:1);
    oval(c,x,y,s,s,b)
  }
  c.restore();
  rect(c,0,0,1200,258,grad(c,0,18,0,241,'#10221d20','#08282219','#05292231','#031913ce'));
  return c.canvas
}
function dew(c,x,y,size){
  oval(c,x+.13,y+.3,size*1.12,size,'#13322872');
  oval(c,x,y,size,size*.94,glow(c,x-size*.31,y-size*.31,size*1.43,'#fafec7cd','#b4e4a470','#375634b2','#c3dc7fdb'));
  oval(c,x-size*.34,y-size*.41,size*.24,size*.15,'#ffffdfed',-.44)
}
function frond(c,x,y,height,bend,orient,seed,dark=false){
  c.save();c.translate(x,y);c.scale(orient,1);
  const r=rand(seed),density=14+floor(height/13);
  function at(f){return [bend*(f*.36+.64*f*f),-height*(f+.6*f*(1-f))]}
  for(let i=1;i<density;i++){
    const f=(i+.14)/density,[px,py]=at(f);
    for(const side of [1,-1]){
      const len=height*(.03+.23*pow(sin(f*PI),.8))*(.77+.24*r());
      const axis=Math.atan2(-height*(1.6-1.2*f),bend*(.36+1.28*f));
      const angle=axis+side*(1.29-.36*f)+r()*.08;
      const half=len*(.088+r()*.051);
      const palette=dark?['#183123','#32513a','#3a5440','#466349']:['#32552b','#678933','#4e742d','#a2b446','#84a640'];
      c.save();c.translate(px,py);c.rotate(angle);c.scale(1,side);
      const light=palette[floor(r()*palette.length)],depth=dark?'#0a281c':'#1e4124';
      c.beginPath();c.moveTo(0,0);
      for(let j=0;j<11;j++){
        const u=j/11,a=-Math.sin(PI*u)*half;
        c.lineTo(u*len,a*.94);c.lineTo((u+.06)*len,a*1.34)
      }
      c.lineTo(len,-half*.37);
      c.quadraticCurveTo(len*.66,half*1.5,0,0);
      fill(c,grad(c,0,-half,0,half,light,light,depth));
      quad(c,0,0,len*.6,-half*.13,len,-half*.37,.41,dark?'#83905e7e':'#c6d96794');
      if(!dark)for(let j=1;j<7;j++){
        const u=j*.125;
        quad(c,u*len,-u*half*.24,(u+.04)*len,-half*.65,(u+.12)*len,-half*.94*sin(u*PI),.31,'#c7d76476')
      }
      c.restore()
    }
  }
  quad(c,0,0,bend*.18,-height*.8,bend,-height,1.6,dark?'#233d21':'#54732c');
  quad(c,0,0,bend*.18,-height*.8,bend,-height,.58,dark?'#879844':'#dadf80');
  c.restore()
}
function floorLine(x){return 233+5.1*sin(.03*x)+2.4*sin(.057*x)-5.4*cos(.011*x)}
function moss(c,v){
  const r=rand(943),greens=['#426c34','#3e6428','#7b8d2c','#547925','#917b31','#7a9738','#557b3a','#a0b04f'];
  for(let i=0;i<33;i++){
    const x=1210*r();
    const height=31+r()**1.5*(x<235||x>950?96:33),bend=r()*68,side=r()>.5?1:-1;
    if(!outside(v,x,floorLine(x),bend+height*.35+3,height*1.35))
      frond(c,x,floorLine(x),height,bend,side,i*149+54,true)
  }
  for(let pass=0;pass<2;pass++){
    for(let j=0;j<390;j++){
      const x=-12+1220*r(),y=floorLine(x)-11+pass*18+(r()-.5)*9,size=5+21*r();
      const a=r()*.4-.2;
      if(outside(v,x,y,size))continue;
      oval(c,x,y,size,size*.78,grad(c,x,y-size*.79,x,y+size*.62,pass?'#657136':'#47652c','#234025','#101b14','#29170e'),a)
    }
  }
  // The lip is torn along the bark, so the floor never forms a ruler-straight seam.
  const rnd=rand(4440);
  for(let i=0;i<2800;i++){
    const x=1200*rnd(),y=floorLine(x)+rnd()*11-1,z=.45+rnd()**2*3.21;
    if(outside(v,x,y,z))continue;
    const col=['#45301b','#351a0e','#1a100b','#402116','#29190f'][i%5];
    const chip=v&&v.px>10?grad(c,x-z,y-z,x+z,y+z,'#724022',col,'#1d0f0a'):col;
    poly(c,chip,x-z,y,x-z*.54,y-z*.63,x+z*.52,y-z*.78,x+z,y,x+.63*z,y+z*.73,x-z*.2,y+z*.66);
    if(v&&v.px>12)quad(c,x-z*.81,y-.1*z,x-z*.18,y-.5*z,x+z*.32,y-.45*z,.047,'#f4b87940')
  }
  for(let j=0;j<4700;j++){
    const x=r()*1200,a=r()*.4-.2,s=.4+r()**2*5;
    const y=floorLine(x)+10+19*r()**2+3.5*sin(x*.23),h=s*(.31+r()*.55);
    if(outside(v,x,y,2*s))continue;
    const color=['#412315','#49301e','#5e3820','#72452c','#1d100e','#130d0b'][j%6];
    oval(c,x,y+h*.54,s*1.2,h,'#1b0b08b0',a);
    const gloss=v&&v.px>10?grad(c,x,y-h,x,y+h,'#784a2f',color,'#1f110c'):color;
    oval(c,x,y,s,h,gloss,a);
    if(s>1.8)oval(c,x,y-h*.5,s*.45,h*.17,'#c57f4150',a);
    if(v&&v.px>12&&s>1.1){
      quad(c,x-s*.69,y-h*.26,x-s*.46,y-h*.56,x+s*.46,y-h*.33,.054,'#df985243');
      quad(c,x-s*.42,y+h*.48,x,y+h*.67,x+s*.32,y+h*.4,.048,'#10070585')
    }
  }
  for(let i=0;i<3450;i++){
    const x=rnd()*1200,y=floorLine(x)-18+4.7*cos(.052*x)+4.3*sin(.136*x)-rnd()*11;
    const ht=1.21+rnd()*4.85,dr=(rnd()-.45)*3.67;
    const width=.44+rnd()*.72;
    if(outside(v,x,y,10))continue;
    const col=['#527425','#325124','#456e2d','#314921','#6b882f','#70852f','#40602a'][i%7];
    quad(c,x,y+7,x+dr,y+3,x+dr*.4,y-ht*.5,width,col);
    oval(c,x+dr*.4,y-ht*.5,ht*.32,ht*.12,col,dr*.37);
    if(i%3===1)oval(c,x+dr*.4-.41,y-ht*.5-.15,.71,.52,'#c2d16295')
  }
  for(let j=0;j<2400;j++){
    const x=r()*1200,f=r(),y=floorLine(x)+4+5*sin(.12*x)+2.9*cos(x*.053)-20*f+(.5-r())*13;
    const base=greens[floor(r()*8)],u=r()**2,ht=2+u*12,z=ht*(r()-.5)*1.36;
    const tip=x+z,ty=y-ht;
    if(outside(v,x,y,abs(z)+6,ht+6)){
      for(let n=0;n<6;n++)r();
      if(j%9===0)r();
      continue
    }
    quad(c,x,y,x+z*.1,y-ht*.6,tip,ty,.49,'#617539');
    for(let n=0;n<6;n++){
      const f=.24+n*.137;
      const py=y-f*ht,px=x+z*f*f,leaf=1.1+r()*1.82;
      const side=n%2?-1:1,green=n>=3?base:'#23471c';
      if(v&&v.px>6)leaflet(c,px+side*.55,py,leaf,green,-side*.84);
      else oval(c,px+side*.55,py,leaf,leaf*.38,green,-side*.84)
    }
    const tipColor=j%3?'#91ad3a':'#d8d867';
    if(v&&v.px>6)leaflet(c,tip,ty,1.22,tipColor,-.42,.82);
    else oval(c,tip,ty,1.22,.82,tipColor,-.42);
    if(j%9===0)dew(c,tip,ty-1,.36+r()*1.24)
  }
  // Scattered dew catches the light at different depths.
  for(let i=0;i<131;i++){
    const x=1200*rnd(),y=floorLine(x)-6-rnd()*27;
    const size=.51+rnd()**2*2.1;
    if(!outside(v,x,y,4))dew(c,x,y,size)
  }
  // A slender line of capsule stalks above the carpet of moss.
  for(let j=0;j<83;j++){
    const x=1200*r(),y=floorLine(x)-12+r()*8,ht=12+(x>240&&x<900?31:62)*r()**1.35;
    const dx=(r()-.44)*ht*.62;
    if(outside(v,x,y,abs(dx)+3,ht+3))continue;
    quad(c,x,y,x+dx*.28,y-ht*.62,x+dx,y-ht,.61,j%2?'#aa8436':'#a49345');
    oval(c,x+dx,y-ht,2.37,1.06,j%3?'#b47932':'#b0a84b',j*.86);
    oval(c,x+dx-.35,y-ht-.61,.97,.32,'#eada76')
  }
  for(let j=0;j<135;j++){
    let x=1200*r(),y=floorLine(x)+18,z=1.23+r()**2*48;
    for(let n=0;n<4;n++){
      const dx=(r()-.5)*z*.5;
      if(!outside(v,x,y,z+2))quad(c,x,y,x+dx,y+z*.15,x+dx*.48,y+z*.38,.38+n*.13,n%3?'#50301dd1':'#96643db3');
      x+=dx*.48;y+=z*.38;z*=.79
    }
  }
}
// All the small cuts use log coordinates. A cell's shape and lighting do not
// depend on the direction of travel, the selected layer or the screen size.
function fibres(c,v,size,opacity){
  const left=floor(v.x/size)-1,top=floor(v.y/size)-1;
  const right=floor((v.x+v.w)/size)+1,bottom=floor((v.y+v.h)/size)+1;
  c.save();c.globalAlpha=opacity;
  for(let j=max(-1,top);j<=bottom;j++)for(let i=left;i<=right;i++){
    const r=rand((Math.imul(i,823712327)^Math.imul(j,381564329)^Math.imul(size,65489571))>>>0);
    const bx=i*size,by=j*size;
    const axis=.092*sin(bx*.032+by*.081)+.084*cos(bx*.046-by*.063);
    for(let n=0;n<56;n++){
      const x=bx+r()*size,y=by+r()*size;
      const length=(.046+.82*r()**2)*size,d=(axis+.11*(r()-.5))*length;
      const depth=(.002+.005*r())*size,mid=y+d*.46+length*(r()-.5)*.08;
      const gold=n%3===1?'#ffc68139':'#e09c5e25';
      if(n%13===0){
        const radius=depth*(.74+r()*1.12),w=radius*(2+r()*3.4);
        if(outside(v,x,y,w*1.4))continue;
        oval(c,x,y+radius*.51,w*1.04,radius*1.04,'#dc955c4e',axis);
        oval(c,x,y,w,radius,'#1a0808b0',axis);
        if(size<20)oval(c,x,y-radius*.12,w*.67,radius*.63,'#0903027d',axis)
      }else{
        if(outside(v,x+length*.5,y,length*.54,abs(d)+depth*3+length*.08))continue;
        c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+length*.41,mid,x+length,y+d);
        c.quadraticCurveTo(x+length*.39,mid+depth*2,x,y);
        fill(c,n%2?'#10080377':gold);
        if(n%4===1)quad(c,x,y+depth,x+length*.41,mid+depth*1.6,x+length,y+d,depth*.46,gold)
      }
    }
  }
  c.restore()
}
function leaflet(c,x,y,len,color,angle,width=len*.38){
  c.save();c.translate(x,y);c.rotate(angle);
  c.beginPath();c.moveTo(-len,0);
  c.bezierCurveTo(-len*.32,-width*1.52,len*.33,-width*1.13,len,-width*.12);
  c.bezierCurveTo(len*.34,width*1.33,-len*.54,width*1.12,-len,0);
  fill(c,grad(c,0,-width,0,width,color,color,'#203715'));
  quad(c,-len,0,-len*.1,-width*.19,len,-width*.12,.044,'#d7e97883');
  if(len>1.4)for(let j=-2;j<2;j++){
    const u=j*.29;
    quad(c,u*len,-width*.11,(u+.08)*len,-width*.47,(u+.29)*len,-width*.63,.023,'#dfee7f61');
    quad(c,u*len,-width*.11,(u+.06)*len,width*.3,(u+.25)*len,width*.48,.023,'#e2ea842f')
  }
  c.restore()
}
// Cache just the visible foreground with a small pan margin. During gestures
// the same sheet follows the camera until a redraw is actually necessary.
function detail(prev,layers,v){
  const moving=!!v.moving;
  if(prev&&prev.x<=v.x&&prev.y<=v.y&&prev.x+prev.w>=v.x+v.w&&prev.y+prev.h>=v.y+v.h
     &&(moving?prev.px>v.px*.31:Math.abs(prev.px/v.px-1)<.003))return prev;
  const px=moving?max(v.px*.32,min(v.px*.66,sqrt(970000/(v.w*v.h)))):v.px;
  const pad=88;
  const width=Math.ceil(v.w*px)+pad*2,height=Math.ceil(v.h*px)+pad*2;
  const ctx=prev?prev.image.getContext('2d'):sheet(width,height);
  const image=ctx.canvas;
  if(image.width!==width)image.width=width;
  if(image.height!==height)image.height=height;
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,width,height);
  const bx=floor(v.x*px)-pad,by=floor(v.y*px)-pad;
  const area={image,x:bx/px,y:by/px,w:width/px,h:height/px,px};
  ctx.setTransform(px,0,0,px,-bx,-by);
  ctx.lineCap=ctx.lineJoin='round';
  if(area.y+area.h>231){
    ctx.save();ctx.translate(0,231);
    const box={...area,y:area.y-231};
    ctx.beginPath();ctx.rect(0,0,1200,489);ctx.clip();
    patina(ctx,layers.grainSeed,box);
    fibres(ctx,box,36,clamp((px-2.8)*.36)*.74);
    if(px>7)fibres(ctx,box,13,clamp((px-7)*.12)*.8);
    if(px>18)fibres(ctx,box,5,clamp((px-18)*.072)*.92);
    if(px>44)fibres(ctx,box,2,clamp((px-44)*.06));
    ctx.restore()
  }
  if(area.y<354)moss(ctx,area);
  return area
}

function bake(){
  const K=2,wood=sheet(1200,489,K),forest=sheet(1200,354,K);
  const grainSeed=heartwood(wood,K);
  // The out-of-focus forest and broad pigment washes stay small at any zoom.
  const wash=sheet(1200,720,1.5);
  wash.drawImage(wood.canvas,0,231,1200,489);patina(wood,grainSeed);
  forest.save();
  forest.beginPath();forest.moveTo(0,0);
  for(let x=0;x<=1200;x++)forest.lineTo(x,floorLine(x)+2);
  forest.lineTo(1200,0);forest.clip();forest.drawImage(backdrop(),0,0,1200,264);forest.restore();
  wash.drawImage(forest.canvas,0,0,1200,354);moss(forest);
  const moving=[];
  for(const [x,ht,dx,side,n] of [[-11,153,114,1,54],[139,108,79,1,36],[1211,167,168,-1,41],[1024,94,114,1,12],[1079,62,67,-1,72],[221,51,56,1,366]]){
    const c=sheet(260,206,K),off=side===1?(dx<0?155:48):207;
    frond(c,off,194,ht,dx,side,n);moving.push({img:c.canvas,x,y:floorLine(x)+3,ht,dx,side,off,seed:n})
  }
  return {wood:wood.canvas,forest:forest.canvas,moving,wash:wash.canvas,grainSeed}
}
root.makeForest=function(){
  let layers,region;
  return {
    draw(c,{light=1,rain=0,t=0,decay=0,view}={}){
      if(!layers)layers=bake();
      c.save();
      const near=view&&view.px>3.2;
      if(near){
        c.drawImage(layers.wash,0,0,1200,720);
        if(view.y+view.h>77){
          region=detail(region,layers,view);
          c.drawImage(region.image,region.x,region.y,region.w,region.h)
        }
      }else c.drawImage(layers.wood,0,231,1200,489);
      if(decay>.05||light<.98){
        c.globalAlpha=clamp(.18*decay+.135*(1-light));
        rect(c,0,234,1200,486,near?grad(c,0,234,0,268,'#0c0b0d00','#0c0b0d'):'#0c0b0d');c.globalAlpha=1
      }
      if(!near)c.drawImage(layers.forest,0,0,1200,354);
      for(const f of layers.moving){
        if(outside(view,f.x,f.y,abs(f.dx)+f.ht*.4+3,f.ht*1.4))continue;
        c.save();c.lineCap=c.lineJoin='round';c.translate(f.x,f.y);c.rotate((.013+.014*rain)*sin(.79*t+f.seed)+.007*cos(.37*t+f.seed*.79));
        if(near)frond(c,0,0,f.ht,f.dx,f.side,f.seed);
        else c.drawImage(f.img,-f.off,-194,260,206);
        c.restore()
      }
      const dim=clamp(1-light);
      if(dim>.02||rain>.02){
        c.globalAlpha=clamp(.79*dim+.11*rain);
        rect(c,0,0,1200,299,grad(c,0,136,0,298,'#06182b','#081a2b','#101827c0','#1e191300'));
        c.globalAlpha=1
      }
      c.restore()
    },
    dispose(){layers=region=null}
  }
};
})(window);
