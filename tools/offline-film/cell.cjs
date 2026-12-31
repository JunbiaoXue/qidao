'use strict';
const U=require('./common.cjs');
const {art,mix,smooth,sin,cos,max,rnd,exp,PI}=U;
module.exports=async(W,H)=>{
  const o=U.context();o.Math=Math;
  o.run('portal/cell-art',s=>s.replace('detail>3.05?3.9','detail>3.05?5.46'));
  o.run('portal/drop',s=>s.replace('root.CellScope={','root.CellScope={slide,floaters,'));
  const A=o.CellArt.create(),B=o.CellScope,P=o.CellArt.lights[0],slide=B.slide(0,W/H);
  return (c,t)=>{
    const {on,off,dot,glow,rect,gl,lg}=art(c);
    const r=rnd(80122),p=t+2;
    const near=smooth(t,2.26,7.34),end=smooth(t,8.22,11.88);
    const drift=(p*.018+.077*near-.06*end);
    c.drawImage(slide,-W*drift,-H*(.11+.04*sin(t*.53)),W*1.54,H*1.54);
    glow(W*.17,H*.32,H*.63,H*.54,'#38c2b9',.19);
    const sea=smooth(t,8.78,12.69);
    glow(.54*W,.12*H,W*.81,H*1.48,'#1ab3d7',.42*sea);
    c.save();c.globalAlpha=.75;
    B.floaters(c,W,H,P,2+p*1.3);c.restore();
    // Two parallax planes drifting at different speeds and depths.
    for(let i=0;i<135;i++){
      const b=r(),phase=r()*2*PI,d=H*(.002+.005*r()**3+.014*b**5);
      const x=((r()+5-(.04+b*.029)*p-.045*near+.006*sin(t+phase))%1*1.5-.23)*W;
      const y=(r()*1.28-.088+sin(phase+t*.67)*.054-.016*t+.039*sin(t*.65))*H;
      if(x<-.12*W||x>1.12*W||y<-.12*H||y>1.12*H)continue;
      if(i%10===0||d>.009*H)glow(x,y,d*5,d*5,i%4?'#629fc2':'#e2f768',.22);
      dot(x,y,d,d,gl(x,y,d,'#0c264761',i%4?'#41ffc054':'#c8f39362','#51c2cc00'));
      if(i%4===0)dot(x-d*.3,y-d*.26,d*.22,d*.22,'#dafff1a6')
    }
    const angle=-.19+.113*sin(t*.72-2.45)+.05*cos(.41*t+.36);
    const aim=smooth(t,4.82,8.02),dolly=smooth(t,-.6,4.1);
    const cx=mix(-536,-36,dolly)+183*end,cy=mix(86,-4,dolly)+17*sin(.96*p)*(1-near);
    const view=mix(mix(1391,821,dolly),282,near)+733*end;
    const k=W/view;
    const pump=t=>smooth(t,-.05,.055)*exp(-2.59*max(t,0));
    const f=t<3.43?t-3.32:t<7.74?t-7.63:t<11.4?t-11.29:t-15.35;
    const pulse=pump(t-3.32)+pump(t-7.63)+pump(t-11.29);
    const state={mode:'feed',volume:.035+.96*smooth(f,-3,-.08)*smooth(f,.107,-.09),
      pump:pulse,store:1,power:.7*smooth(t,4.57,5.64)*smooth(t,6.3,5.66)};
    on(W/2+k*cx,H/2+k*cy,k,angle);
    c.translate(-mix(-102,137,aim)*near*(1-end),-9*near*(1-end));
    A.paint(c,state,5.8+t*.91,0,W>1344?5.3:2.91);
    off();
    // Lift the colour temperature toward the shafts in the reef.
    const h=smooth(t,10.4,12.5);
    glow(.63*W,.14*H,W*.5,H*.73,'#78f9eb',.41*h);
    on();c.globalAlpha*=.26*h;rect(0,0,W,H,lg(0,0,0,H,'#39dab8','#1471ae'));off();
    U.vignette(c,.39)
  }
}
