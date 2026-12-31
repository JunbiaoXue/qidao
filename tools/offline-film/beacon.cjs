'use strict';
// The lighthouse is the same linocut as the letterhead. Separate the inks
// before exposing them to the camera; the sea and birds are live drawings.
const U=require('./common.cjs');
const {createCanvas,Path2D,loadImage,PI,tau,sin,cos,sqrt,abs,min,max,round,pow,exp,floor,sat,mix,ease,smooth,rnd,context,art,vignette}=U;
async function divide(night,width){
  const o=context();
  o.run('portal/client',s=>{
    let code=s.split('// Export a wide, unlabelled')[0];
    for(const [token,name]of [
      ["    path('M0 0H1160V190",'sky'],
      ['    circle(xSun,ySun,night?128','sun'],
      ['    // Stratified clouds','cloud'],
      ['    // Draw several ridges','cliffs'],
      ["    path('M0 186H1160V318",'sea'],
      ['    // Tapered cuts','cuts'],
      ['    // Island reflection','reflection'],
      ["    path('M673 243",'rock'],
      ['    // Rocks in the surf','bottom'],
      ['    if(rain){','veil']
    ]){
      if(!code.includes(token))throw Error('Missing drawing '+name);
      code=code.replace(token,"    next('"+name+"',art);art='';\n"+token)
    }
    code=code.replace("art+='<g class=\"qt-beacon\">';","art+='<g class=\"qt-beacon\" opacity=\"0\">';");
    return code+'\n globalThis.drawCoast=drawCoast;})();'
  });
  const map={};let last='defs';
  o.next=(k,v)=>{map[last]=v;last=k};
  o.drawCoast({},{stage:night?'night':'dusk',roam:true,rain:false});
  const images={};
  for(const [name,x,y,w,h]of [['sky',300,0,852,190],['sun',300,0,852,190],['cloud',300,0,852,190],['cliffs',300,0,852,192],
    ['sea',300,185,852,133],['reflection',720,185,425,123],['rock',650,30,495,240],['bottom',520,200,630,118]]){
    const res=Math.max(2.4,width/430);
    const src=map.defs.replace('width="100%" height="100%" viewBox="0 0 1160 318"',
      'width="'+Math.ceil(w*res)+'" height="'+Math.ceil(h*res)+'" viewBox="'+[x,y,w,h].join(' ')+'"').replace(/<filter[\s\S]+?<\/filter>/,'')+map[name]+'</svg>';
    const im=await loadImage(Buffer.from(src));images[name]=(c,dx=0,dy=0)=>c.drawImage(im,x+dx,y+dy,w,h);
  }
  return images
}
function flock(a,x,y,z,t,q,bank){
  const {on,off,fill,line,dot}=a;
  const theta=q+t*5.7,glide=.5+.5*sin(t*2.65+q);
  const u=sin(theta)*(.15+glide*.78),v=sin(theta-.73)*(.2+glide*.76);
  on(x,y+.45*cos(theta),z,bank+.17*sin(q+t*.8));
  for(const side of [-1,1]){
    on(0,0,side*(.83+side*.1),0,1);
    const shoulder=6.6+u*11,tip=5+u*6+v*13;
    const d='M.1 1 Q7 '+(-shoulder-1.2)+' 15 '+(-shoulder)+' Q24 '+(-shoulder+1)+' 32 '+(-tip)+
       ' Q27 '+(3-tip)+' 23 '+(-tip*.42-shoulder*.58+2.9)+' Q17 '+(4-shoulder)+' 15 '+(4.7-shoulder)+' Q9 '+(5-shoulder)+' 1.7 3Z';
    fill(d,side===1?'#1d3438':'#273640');
    const wing='M.7 -1.5 Q8 '+(-shoulder-2.1)+' 16 '+(-shoulder-.7)+' L26 '+(-tip*.67-shoulder*.33)+
      ' Q18 '+(-shoulder+1.1)+' 14 '+(1-shoulder)+' Q9 '+(1.7-shoulder)+' 2 1Z';
    fill(wing,side===1?'#ffe8b5':'#ead2ae');
    off()
  }
  fill('M-2 1L-4 5L2 4.5L4 3.4L2 .3Z','#102633');
  dot(.2,.67,2.7,2.1,'#36464d',-.1);
  dot(.9,-.6,2.2,1.37,'#fff3ce');
  dot(1.4,-.6,.36,.36,'#121c24');off()
}
function grasses(a,x,y,scale,time,night,seed){
  const {on,off,fill,line,dot,c}=a,r=rnd(seed);
  const dark=night?'#051b24':'#14242c',leaf=night?'#0b3034':'#35383d',edge=night?'#73948c':'#cc9460';
  on(x,y,scale);
  for(let j=0;j<46;j++){
    const h=19+r()*73,u=-42+r()*85,v=-r()*20;
    const z=r()*4+turb(u,time)*.6;
    const angle=(r()-.5)*1.92-.11+sin(time*1.6+u*.039)*.043;
    on(u,v,1,angle);
    const bend=z*6;
    const d='M-1 0Q-4 '+(-h*.87)+' '+bend+' '+(-h)+' Q0 '+(-h*.57)+' 3 0Z';
    fill(d,j%2?dark:leaf);
    if(j%3===1)line('M-1.6 -4Q-4 '+(-h*.87)+' '+bend+' '+(-h),edge,.55);
    if(j%8===0){
      on(bend,-h,1,.44);
      fill('M0 2Q-7 -8 -1 -28Q6 -11 0 2',leaf);
      line('M-1 -1Q-4 -13 -1 -28',edge,.8);
      for(let k=0;k<8;k++){
        const y=-23+k*2.6;
        line('M0 '+y+'l'+(k%2?4:-3.8)+' -8',k%3===0?edge:leaf,1.1)
      }
      off()
    }
    off()
  }
  off()
}
const turb=(u,t)=>sin(t*2.4+u*.04)*cos(t*.71);
module.exports=async(W,H,index)=>{
  const night=index===8,D=await divide(night,W);
  const r=rnd(8737),waves=[],stars=[],mist=[],glimmers=[];
  for(let i=0;i<1120;i++){
    const p=r()**1.48;
    waves.push([360+r()*775,187+135*p,(.41+p)*(.7+r()*33),.16+r()*(.25+1.4*p),r()*tau,r()])
  }
  for(let i=0;i<64;i++)stars.push([360+r()*754,r()*123,r()*tau]);
  for(let i=0;i<90;i++)mist.push([r()*143-64,r()*95,r()*7,r()*.76+.14]);
  for(let i=0;i<161;i++)glimmers.push([r(),r(),r()*tau,r()]);
  const sunX=night?720:751,light=night?'#e7f7e0':'#ffe1a1',foam=night?'#91d1c9':'#fee0aa';
  return (c,t)=>{
    const a=art(c),{on,off,fill,rect,lg,line,dot,glow}=a;
    const q=smooth(t,-1.7,14.8),theta=.87*t-.6;
    const dx=(night?-1:1)*(q-.4),vw=night?mix(435,562,q):mix(565,449,q),k=W/vw;
    const cx=night?mix(824,748,q):mix(720,791,q),cy=night?mix(154,159,q):mix(159,158,q);
    on(W*.5,H*.5,k);c.translate(-cx,-cy);
    D.sky(c);
    // A parallax stage with distinct displacements for each distance.
    on(dx*48,0);
    if(night){
      D.sun(c);
      for(const [x,y,p]of stars){
        const f=pow(.5+.5*sin(.94*t+p),5);
        if(f>.14&&abs(x-720)>25){
          c.save();c.globalAlpha*=f;
          dot(x,y,.57,.62,'#fff7d5');glow(x,y,1.2,2.8,'#a5d7ff',.7);c.restore()
        }
      }
      const v=smooth(t,1.85,4.05);
      if(v>0&&v<1){
        on(846-105*v,16+45*v,1,-.404);
        c.globalAlpha*=sin(PI*v);
        fill('M0 -.25L64 0L0 .37Z',lg(0,0,64,0,'#fff8cd','#f9f4db00'));
        glow(0,0,2,2,'#fff4c7');off()
      }
    }else{
      D.sun(c,67,13-12*q);
      glow(sunX,145,134,120,'#ff993c',.28+.08*sin(.74*t));
    }
    D.cloud(c,t*.76);
    D.cliffs(c);off();
    D.sea(c);
    // The sea reaches slightly beyond the original frame on the first and last handles.
    rect(300,317,840,24,night?'#071f2e':'#0a2b39');
    rect(300,-30,841,30,night?'#071928':'#2a465f');
    const sun=sunX+48*dx;
    glow(sun,191,72,15,night?'#65b5b9':'#ffa559',night?.17:.45);
    D.reflection(c,2*sin(theta),.95*sin(t*1.085));
    for(const [x,y,d,z,p,m]of waves){
      const h=(y-186)/135,r=t*(1+.57*m)+p;
      const edge=sun+sin(h*15+theta)*6;
      const gleam=exp(-(((x-edge)/(18+53*h))**2)*1.9);
      const crest=pow(.5+.5*sin(r*1.55+h*70),2.5);
      const tone=gleam>.2&&m>.22?light:m>.46?foam:night?'#072236':'#132e36';
      const u=x+3*sin(r)+.75*t,z0=y+(sin(r*.7)+sin(h*31+theta))*h*2;
      const len=d*(.5+crest*.62),ht=z*(.7+crest*.43);
      c.globalAlpha=sat((.09+m*.17+gleam*(.32+.52*crest))*(.5+.5*crest));
      c.beginPath();c.moveTo(u-len*.6,z0+.45*ht);
      c.lineTo(u+len*.49,z0-ht*.69);c.lineTo(u+len*.09,z0+ht*.48);c.lineTo(u-len*.05,z0+ht*.15);c.closePath();
      c.fillStyle=tone;c.fill()
    }
    c.globalAlpha=1;
    for(const [u,v,q,w]of glimmers){
      const y=188+122*u**1.35;
      const x=sun+(v-.5)*(u*104+24)+sin(t*.83+q)*6;
      const f=sin(q+t*(1.2+w)+u*100)*.5+.5;
      if(f<.33)continue;
      c.globalAlpha=f**2*(.4+u*.5);
      dot(x,y,w*(u*9+2.1),.12+u*.5,light,-.044);
      if(f>.91&&u>.28&&w>.4){
        glow(x,y,u*9,u*5,light,.61);
        if(w>.86)glow(x,y,.5,4,light,.72)
      }
    }
    c.globalAlpha=1;
    // Running before a gentle crosswind. Wake dissipates astern.
    const bx=(night?615:560)+t*4.98+dx*14,by=(night?207:213)+sin(t*1.8)*.9;
    for(let j=0;j<34;j++){
      const h=j/34,f=h*44,yy=by+1.9+abs(sin(j*3))*h*6;
      dot(bx-f+sin(h*6+t),yy,2+h*4,.25+.17*sin(j+t),night?'#aad4d26b':'#fcdfa68e');
      if(!(j%2))dot(bx+1.7*sin(t*1.52+j*.7),by+2+.64*j,6-h*4,.45,night?'#cbecdb82':'#ffe8bd79')
    }
    on(bx,by,night?.83:1,.085*sin(t*1.85)+.04*sin(t*.8));
    fill('M-15 -2L14 -3L9 1H-10Z','#17252a');
    line('M1 -28V-1','#10252c',.89);
    fill('M0 -27L-2 -5L-13 -5Q-4 -18 0 -27','#fff1c8');
    fill('M3 -23L4 -6L13 -6Q6 -13 3 -23',night?'#a7cbbe':'#efb878');
    line('M0 -27l-6 '+(-1+sin(3*t)),'#b34b23',.9);
    if(night)glow(0,-3,5,5,'#ffb946',.74);
    off();
    const beam=cos(t*.82+(night?.51:1.27));
    on(900,73,-beam,0,1);
    if(abs(beam)>.1){
      c.globalAlpha=sat(abs(beam)*.66)*(night?1:.55);
      fill('M0 -3L540 -43V76L0 4Z',lg(0,0,540,0,'#fff9c8ce','#ffe38c33','#ffda9200'))
    }
    off();
    for(let j=0;j<7;j++){
      const x=829+j*33+sin(t*.34+j)*2.3,y=234+sin(t*1.18-j*.6)*2.2;
      dot(x,y,45,4,'#c6dbd5bb')
    }
    D.rock(c);
    const wink=pow(.5+.5*sin(t*.82+(night?.51:1.27)),12);
    glow(900,73,19+wink*34,14+wink*24,'#ffc04b',.57+.41*wink);
    glow(900,73,62*wink+12,1.26,'#ffd471',.88*wink);
    glow(900,73,3,20,'#ffe198',.66*wink);
    glow(867,180,13,9,'#ff9443',.28);
    for(const [dx,h,p,size]of mist){
      const w=(p+t*.5)%2;
      if(w<1){
        const x=860+dx*1.9+sin(t+w*7+p);
        const top=x<786?247:x<834?250:256;
        const y=top-4*w*(1-w)*h*.12;
        c.globalAlpha=sin(PI*w)*.64;
        dot(x,y,size*.51,size*.37,foam)
      }
    }
    c.globalAlpha=1;
    D.bottom(c,dx*-19,1.3);
    if(!night)for(const [x,y,s,k]of [[831,102,.45,2],[801,91,.6,1],[859,77,.25,5],[932,80,.28,3],[758,85,.31,.75]]){
      flock(a,x-t*(5.9+11*s),y-9*sin(t*.71+k)-t*.9,s,t,k,-.12+.12*sin(t*.6+k))
    }
    for(let j=0;j<(night?7:5);j++)grasses(a,446+j*31-dx*104,350+14*sin(j*7.45),.74+.48*sin(j*7.3),t,night,4665+j);
    if(!night)flock(a,1145-t*56,142+41*sin((t-1)*.59)-t*4.7,1.38+.33*cos(t*.35),t,2.3,.11+.21*sin(t*.38));
    off();
    vignette(c,night?.32:.22);a.grain(.019)
  }
};
