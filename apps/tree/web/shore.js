/* A wax-coated tallow seed, seen against a miniature landscape of moss. */
window.YimuShore=(()=>{
 'use strict';
 const {sin,cos,PI,abs,pow,max,min}=Math,T=PI*2;
 function gradient(g,...stops){stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
 function dot(c,x,y,a,b,col,r=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,r,0,T);c.fill()}
 function stem(c,x,y,m,n,u,v,col,w){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(m,n,u,v);c.stroke()
 }
 function seed(c,v,x,y,k,rng){
  const r=rng(365+v.seed),p=v.stage==='root'||v.root>0?1:v.phase||0;
  c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.29);
  c.fillStyle=gradient(c.createRadialGradient(20,-28,2,6,-12,55),'#fffef2','#f6efd7','#ebdfc7','#d2bca0','#95715a','#664b38');
  c.beginPath();c.moveTo(-48,3);c.bezierCurveTo(-52,-7,-40,-23,-23,-34);
  c.bezierCurveTo(-6,-43,15,-49,31,-36);c.bezierCurveTo(47,-25,54,-9,47,11);
  c.bezierCurveTo(41,27,23,37,1,36);c.bezierCurveTo(-18,36,-42,24,-48,3);c.closePath();c.fill();
  c.save();c.clip();
  // Tangential folds follow the seed coat around the hilum.
  for(let i=0;i<147;i++){
   const t=r()*T,a=cos(t),b=sin(t),m=r()*4-2;
   const X=2+51*a,Y=46*b;
   stem(c,-39,1,14+9*a+m,4+45*b,X,Y,i%3?'#ab8b670c':'#fffadb1d',.07+r()**3*.62)
  }
  for(let i=0;i<(k>1.3?4800:2300);i++){
   const u=r()*102-51,q=r()*89-48,a=.06+r()**4*.48;
   dot(c,u,q,a,a*(.4+.54*r()),r()<.4?'#9e724e42':'#fffef49c',r()*T);
   if(a>.59)dot(c,u+.18,q-.38,a*.76,a*.4,'#fffeda76')
  }
  for(let i=0;i<135;i++){
   const t=r()*T,h=r()**.78;
   const u=-34+cos(t)*h*15,q=3+sin(t)*h*10;
   dot(c,u,q,.14+r()*.72,.12+r()*.34,'#a3876549',t);
  }
  stem(c,-31,-29,8,-55,29,-35,'#fffff192',1.68);
  stem(c,28,-37,55,-14,47,9,'#fffad684',1.48);
  stem(c,-47,-2,-42,12,-22,8,'#7a543c66',1.3);
  dot(c,-37.5,2.6,7.3,3.8,'#f8e9c3',.34);
  dot(c,-37.8,2.4,6.9,3.05,'#886248',.34);
  dot(c,-36.4,3.25,5.7,1.86,'#3a291f',.22);
  dot(c,-39,1.9,3.2,.85,'#bb976a',.4);
  if(p>.46){
   const length=min(1,(p-.46)*1.92);
   for(const [path,size] of [[[[0,0],[6,1],[12,-2],[16,-1],[22,-6],[27,-5],[35,-9]],1.38],[[[12,-2],[12,-5],[16,-10],[16,-14],[20,-18]],.86],[[[16,-1],[19,3],[24,4],[27,7]],.7]]){
    c.save();c.translate(-38,3);c.scale(length,length);
    c.beginPath();for(const [i,[a,b]] of path.entries()){
     if(!i)c.moveTo(a,b);else c.lineTo(a,b)
    }
    c.strokeStyle='#654534';c.lineWidth=size;c.stroke();c.restore()
   }
  }
  c.restore();c.restore()
 }
 const moss=[['#31422a','#51632d','#829541','#aeb957','#e3d878'],['#1d392a','#3c5d2c','#6b8c33','#96aa45','#d9d569'],['#462c1d','#765120','#94642a','#bc872b','#f6c661'],['#3b3320','#595624','#7b7332','#aba149','#e3c67e']];
 let plate,stamp;
 function floor(v,s,close,rng,night){
  const k=close?2.55:1.15,x=423,y=close?219:280,base=y+k*30;
  const r=rng(87215+v.seed),pal=moss[s],dry=s>1;
  const im=document.createElement('canvas');im.width=2450;im.height=1025;
  const c=im.getContext('2d');c.scale(2.5,2.5);c.lineCap='round';
  const soil=t=>base-17+5*sin(t*.034)+sin(t*.068)*3-abs(t-x)*.046;
  function blade(X,Y,h,side,col,sz,tip){
   const lean=X+h*side;
   c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X-h*.06,Y-h*.84,lean,Y-h);
   c.quadraticCurveTo(X+sz,Y-h*.78,X+sz,Y);c.closePath();c.fillStyle=col;c.fill();
   if(tip)stem(c,X+sz*.42,Y,X,Y-h*.8,lean,Y-h,'#fff0a16e',.42)
  }
  function fern(X,Y,h,l){
   const stemX=X+h*l,stemY=Y-h;
   stem(c,X,Y,X+.16*h*l,Y-h*.88,stemX,stemY,pal[2],1.4);
   for(let j=2;j<22;j++){
    const f=j/22,g=1-f,u=X+h*l*(.32*g*f+f*f),q=Y-h*(1.76*g*f+f*f);
    const a=Math.atan2(-1.76+1.52*f,l*(.32+1.36*f));
    for(const sign of [-1,1]){
     let n=h*(.048+.16*(1-f)+.052*r()),a1=a+sign*(.73+r()*.56);
     c.save();c.translate(u,q);c.rotate(a1);
     c.fillStyle=gradient(c.createLinearGradient(0,1,n,0),pal[1],pal[1+Math.floor(r()*3)],pal[4]);
     c.beginPath();c.moveTo(0,0);c.bezierCurveTo(n*.2,-.25*n,n*.74,-.16*n,n,0);c.quadraticCurveTo(n*.57,.21*n,0,0);c.fill();
     stem(c,0,0,n*.45,.02*n,n*.94,0,'#ffffc356',.5);c.restore()
    }
   }
  }
  for(let j=0;j<1050;j++){
   const u=r()*980,h=(.16+r()**3)*min(104,11+abs(u-x)*.34,16+abs(u-813)*.43),by=soil(u)+15*r();
   c.globalAlpha=.21+r()*.51;
   blade(u,by,h,(r()-.5)*1.8,pal[Math.floor(r()*5)],1+r()*5,false)
  }
  c.globalAlpha=1;
  for(const [u,h,l] of [[72,129,.7],[278,68,-.36],[583,95,.75],[891,94,.43],[976,155,-.42]]){
   if(!close||abs(x-u)>195)fern(u,soil(u)+19,h,l)
  }
  c.beginPath();c.moveTo(0,410);for(let i=0;i<982;i++)c.lineTo(i,soil(i)+r()*5);
  c.lineTo(980,410);c.fillStyle=gradient(c.createLinearGradient(0,base-34,0,410),pal[2],'#745036','#443224','#282319');c.fill();
  for(let j=0;j<4100;j++){
   const u=r()*980,q=soil(u)+4+r()*(410-soil(u)),h=.36+r()**5*7;
   const a=r()-.6,col=['#281e197d','#472b16af','#c68f548e','#776142ad','#785b39aa'][j%5];
   dot(c,u,q+h*.41,h*1.3,h*.57,'#110d0b60',a);
   dot(c,u,q,h*1.41,h*.74,col,a);
   dot(c,u+h*.22,q-h*.55,h*.75,h*.13,'#ffdc8c42',a)
  }
  for(let j=0;j<520;j++){
   const u=r()*980,q=soil(u)+r()**1.6*(410-soil(u)),h=4+r()**2*15;
   if(abs(u-x)<k*73&&q>base+3&&r()<.87)continue;
   if(sin(u*.03+q*.07)+.4*sin(u*.075-q*.42)<-.59)continue;
   dot(c,u,q,1.24*h,.47*h,'#1c1b109a');
   for(let i=0;i<34;i++){
    const dx=(r()-.5)*h*2,dy=(.3+r())*h*(1-abs(dx/h)*.63),a=u+dx;
    const light=min(4,Math.floor(r()*2.7+dy/h*1.7));
    blade(a,q+r()*h*.25,dy,(r()-.5)*1.5,pal[light],.9+r()*2,i%6===0)
   }
  }
  for(let j=0;j<72;j++){
   const u=r()*980,q=soil(u)+r()*91;if(abs(u-x)<88*k||r()<.3)continue;
   const t=(r()-.5)*23,l=20+r()**2*56;
   stem(c,u,q,u+t*.15,q-l*.6,u+t,q-l,dry?'#bf8554':'#8c9a4b',.76);
   dot(c,u+t,q-l,1.95,4.1,dry?'#995430':'#a27234',t*.054);
   dot(c,u+t+.55,q-l-.84,.8,2.45,'#edbf6f',t*.054)
  }
  // A few backlit droplets provide scale for the coat.
  for(let j=0;j<32;j++){
   const u=r()*980,q=soil(u)+30*r(),h=r()**2*3.7+.6;
   dot(c,u,q+h*.36,h*1.2,h*.72,'#1c180e6b');
   dot(c,u,q,h,h,gradient(c.createRadialGradient(u+.32*h,q-.4*h,.1,u,q,h),'#eef3d9cc','#9baa8b52','#383c24ba','#f9f8bfaf'));
   dot(c,u+h*.32,q-h*.43,h*.24,h*.21,'#fff')
  }
  function litter(X,Y,theta,length,warm){
   c.save();c.translate(X,Y);c.rotate(theta);c.scale(length/100,length/100);
   const ochre=warm?['#7a3622','#bf5228','#d88337','#e0a54d','#a44e27']:['#432a20','#6f351d','#be632b','#dd9541','#934528'];
   dot(c,47,7,61,10,'#18180eb5');
   stem(c,-21,3,-7,-1,14,0,ochre[1],2);
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(9,-16,26,-23,42,-26);
   c.bezierCurveTo(57,-24,73,-11,85,-6);c.lineTo(102,-4);c.lineTo(84,-1);
   c.bezierCurveTo(64,6,52,10,37,10);c.quadraticCurveTo(14,10,0,0);
   c.fillStyle=gradient(c.createLinearGradient(0,-26,0,11),...ochre);c.fill();c.clip();
   for(let i=0;i<11;i++){
    const u=i*7.5;
    stem(c,u,1,u+8,-11,u+12,-27,'#f9c2649c',.77);
    stem(c,u,-1,u+11,7,u+17,11,'#7f372895',.68)
   }
   for(let i=0;i<230;i++)dot(c,r()*100,r()*39-27,.24+r()**3*2,.5+r()*.53,i%2?'#4c241c48':'#fed27349',r());
   stem(c,0,0,35,-6,101,-4,'#ffda8d',1);c.restore()
  }
  if(dry){
   litter(61,379,-.28,153,false);litter(676,339,.26,102,true);
   litter(346,348,2.97,close?149:93,true);litter(861,418,-.46,166,false);
   litter(502,361,.26,close?160:109,false)
  }
  c.fillStyle=gradient(c.createLinearGradient(0,341,0,417),'#180e0a00','#160e0a25','#140e0976');
  c.fillRect(0,341,980,70);
  return im
 }
 function surface(c,v,close,s,rng,night){
  const k=close?2.55:1.15,x=423,y=close?219:280;
  const key=[v.seed,s,close].join('/');
  if(key!==stamp){plate=floor(v,s,close,rng,night);stamp=key}
  c.drawImage(plate,0,0,980,410);
  c.save();c.translate(x,y);c.scale(k,k);
  dot(c,-8,33,74,13,gradient(c.createRadialGradient(-6,33,0,-6,33,67),'#160e09ef','#190e09aa','#1d160d00'));
  dot(c,-7,31.8,42,7,'#2713068f');
  if(v.root>0){
   const h=18+min(76,v.root*24);
   for(const [off,tone,w] of [[1,'#533522',6],[0,'#bc9668',5],[-.45,'#f7ddae',3],[.2,'#fff9d6',1.1]]){
    stem(c,-36+off,13,-58+off,24,-45+off,h*.67,tone,w);
    stem(c,-45+off,h*.67,-39,h,-56+off,h+5,tone,w*.58)
   }
  }
  c.restore();
  seed(c,v,x,y,k,rng);
  const r=rng(v.seed+77);
  for(let j=0;j<74;j++){
   const u=x+(r()-.5)*k*103,q=y+k*(36+.023*abs(u-x)+r()*3);
   if(abs(u-x)<k*19&&v.root>0)continue;
   const l=k*(.8+r()*4.9);
   dot(c,u,q+1,r()*k*3.1+k,k*(.61+r()*.9),j%2?'#372613':'#5a4422',r()*.6-.3);
   if(j%2===0){
    const a=(r()-.52)*l;
    stem(c,u,q,u+.4*a,q-l*.77,u+a,q-l,moss[s][1+j%3],l*.14);
    dot(c,u+a,q-l,l*.13,l*.26,moss[s][1+j%4],a/l)
   }
  }
 }
 return {seed,surface}
})();
