'use strict';
const U=require('./common.cjs');
const {art,mix,smooth,sin,cos,exp,PI,min,max,rnd}=U;
module.exports=async (W,H)=>{
  const o=U.context(['fly-shell']);o.Math=Math;
  o.run('portal/fly-art',s=>s
    .replace('const extend=feeding?57+4*cos(t*1.05):16+1.7*sin(t*.3)', 'const extend=16+p.taste*(41+4*cos(t*1.05))+1.7*sin(t*.3)')
    .replace('X=143+24*high;Y=76+k*14;angle=-.83+.31*high-.26*k', 'X=mix(X,143+24*high,p.clean);Y=mix(Y,76+k*14,p.clean);angle=mix(angle,-.83+.31*high-.26*k,p.clean)')
    .replace('fold=.78','fold=1-.22*p.clean')
    .replace('3.76','3.14').replace('3.76','3.14'));
  o.run('portal/orchard-floor',s=>s.replace('macro?1.45','macro?'+(W>=1700?'3.05':'1.35')));
  const A=o.FlyArt.create(),B=o.OrchardFloor,plate=B.background(0,true);
  const a=-.215,dx=cos(a),dy=sin(a),dist=41/.61*5.24,X=817,Y=515,D=X+305*dx,E=Y+305*dy;
  const shaft=(c,t,z)=>{
    const {on,off,dot,line,gl,glow,rect}=art(c);
    on(D,E,z,-.09,z*(.998+.006*cos(t*4.4)));
    dot(23,24,104,78,gl(23,24,104,'#04150eab','#0318148a','#042b2900'));
    glow(38,43,60,41,'#cff37d',.55);
    // Film the reflection through a moving pupil.
    const rim=80,mask=new U.Path2D();
    mask.ellipse(0,0,rim,rim*.972,.06,0,2*PI);c.save();c.clip(mask);
    rect(-90,-90,180,180,gl(-29,-15,101,'#b8f9f769',[.43,'#165257ae'],[.69,'#10343ddb'],[.85,'#204446dc'],'#cbfdc6d4'));
    c.save();c.globalAlpha=.32;
    on(0,0,-.22,.15);c.translate(-D,-E);plate.draw(c);off();
    c.restore();
    rect(-88,-88,176,176,gl(0,0,85,'#0c3b4d99','#1f767754','#68addc08'));
    glow(32,40,64,40,'#adffe4',.66,'screen',-.81);
    glow(-39,-39,41,42,'#b5faff',.47);
    const r=rnd(432);
    for(let i=0;i<101;i++){
      const x=171*r()-82+7*sin(t*.53+i),y=140*r()-75+10*sin(t*.61+i*2),d=.09+r()**4*.97;
      dot(x,y,d,d,i%2?'#a9fbdda8':'#d1fff677')
    }
    for(let i=0;i<3;i++){
      const h=(t-4.6)*.88-i;
      if(h<=0||h>=1.9)continue;
      c.save();c.globalAlpha=.51*sin(h*1.653);
      c.beginPath();c.ellipse(-62,-8,h*64,h*64,0,0,2*PI);c.strokeStyle='#dcffff';c.lineWidth=.645;c.stroke();c.restore();
    }
    c.restore();
    line(mask,'#c1dfafc7',1.52);
    line('M-60 -44 Q-32 -86 13 -72','#eaffeb9e',3);
    line('M53 44 Q37 71 12 73','#bbffffda',1.43);
    dot(-32,-47,22,11,'#effff9d6',-.6);
    dot(-55,-22,5,5,'#ffffff');dot(-59,-10,2.4,2.2,'#ecfffd');
    dot(14,48,8.6,3.2,'#ebfffaae',-.37);
    glow(-39,-43,27,30,'#cefff1',.67);
    off()
  };

  return (c,t)=>{
    const {on,off,glow}=art(c);
    const land=smooth(t,2.07,-.56),up=smooth(t,7.85,8.68),air=land+up;
    const transit=smooth(t,1.81,4.56);
    const stride=dist*(1-transit),z=air*22;
    const x=X-dx*stride-681*land+547*max(0,t-8.41)**1.59+22*air*sin(3*t);
    const y=Y-dy*stride-140*land-149*up-167*max(0,t-8.41)**1.69+17*air*cos(5*t);
    const clean=smooth(t,6.56,6.89)*smooth(t,7.97,7.56);
    const taste=smooth(t,4.36,4.84)*smooth(t,6.53,6.26);
    const p={s:clean?'groom':taste>.91?'sip':air>.5?'flight':'walk',taste,v:2.2*smooth(t,1.9,2.5)*smooth(t,4.56,3.99),
      turn:-.105*sin(t*1.94),z,clean,dust:.33,travel:(dist-stride)*12.6*.61/41};
    const drink=smooth(t,3.22,5.48)*smooth(t,8.34,6.06);
    const magnify=smooth(t,8.88,12.58),approach=smooth(t,-.15,2.96);
    const width=mix(mix(1352,864,approach)+222*up,437,drink)*exp(-2.42*magnify);
    const cx=mix(mix(mix(650-78*sin(PI*approach),X-35,transit),X+158,drink),D,smooth(t,7.89,11.09));
    const cy=mix(mix(mix(482,Y,approach),Y-34,drink),E,smooth(t,7.98,10.85));
    const mag=W/width,half=width/2+1;
    on(W/2,H/2,mag);c.translate(-U.sat(cx,half,1560-half),-U.sat(cy,half*9/16,980-half*9/16));plate.draw(c);
    shaft(c,t,1-.043*smooth(t,4.72,6.31)+.006*taste*cos(t*5.2));
    if(t<10.46){
      on(x,y,1+air*.105,a+.055*land-.28*up+.11*air*sin(3*t));
      A.paint(c,p,t*5.41,mag);off()
    }
    off();
    glow(W*.16,H*.12,W*.435,H*.65,'#ffe896',.204*(1-magnify));
    U.vignette(c,.51,.48,.49);
  }
}
