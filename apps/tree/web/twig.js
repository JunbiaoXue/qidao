/* Shared field-illustration tools for the close-up lens. Coordinates are in
 * local units on a nominal 1000 × 560 plate. Off-screen layers cache only paint. */
'use strict';
window.Twig = (() => {
  const {sin,cos,PI,atan2,hypot,max,min,pow} = Math, TAU=PI*2;
  const limit=(x,a=0,b=1)=>min(b,max(a,x));
  const ease=t=>(t=limit(t))*t*(3-2*t);
  const rise=(t,a,b)=>ease((t-a)/(b-a));
  const wave=(t,a,b,c,d)=>rise(t,a,b)-rise(t,c,d);
  const random=seed=>()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  function surface(w,h){
    const sheet=document.createElement('canvas');
    sheet.width=Math.ceil(w);sheet.height=Math.ceil(h);
    return sheet;
  }
  function kit(c){
    c.lineCap=c.lineJoin='round';
    function finish(f,s,width,path){
      if(f){c.fillStyle=f;path?c.fill(path):c.fill()}
      if(s){c.lineWidth=width;c.strokeStyle=s;path?c.stroke(path):c.stroke()}
    }
    function dot(x,y,a,b,f,rot=0,s,w=1){
      c.beginPath();c.ellipse(x,y,a,b,rot,0,TAU);finish(f,s,w)
    }
    function shape(d,f,s,w=1){finish(f,s,w,typeof d==='string'?new Path2D(d):d)}
    function mask(d){
      c.save();c.clip(typeof d==='string'?new Path2D(d):d);
    }
    function line(x,y,X,Y,s,w=1){
      c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);finish(null,s,w)
    }
    function arc(x,y,m,n,X,Y,s,w=1){
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(m,n,X,Y);finish(null,s,w)
    }
    function pen(x,y,m,n,X,Y,f,w=1){
      const d=hypot(X-x,Y-y)||1, ox=.5*w*(Y-y)/d,oy=.5*w*(x-X)/d;
      c.beginPath();c.moveTo(x+ox,y+oy);
      c.quadraticCurveTo(m+ox,n+oy,X,Y);
      c.quadraticCurveTo(m-ox,n-oy,x-ox,y-oy);
      c.closePath();finish(f)
    }
    function stops(g,colors){
      colors.forEach((v,i)=>Array.isArray(v)?g.addColorStop(v[0],v[1]):g.addColorStop(i/(colors.length-1),v));
      return g
    }
    const grad=(x,y,X,Y,...colors)=>stops(c.createLinearGradient(x,y,X,Y),colors);
    const orb=(x,y,r,...colors)=>stops(c.createRadialGradient(x,y,0,x,y,r),colors);
    const place=(x,y,theta=0,sx=1,sy=sx)=>{c.save();c.translate(x,y);c.rotate(theta);c.scale(sx,sy)};
    return {c,dot,shape,mask,line,arc,pen,grad,orb,place,restore:()=>c.restore()}
  }

  // A layer can be re-used with a different pose without resampling the whole scene.
  function layer(box,ratio,paint){
    const [x,y,w,h]=box, sheet=surface(w*ratio,h*ratio);
    const p=kit(sheet.getContext('2d'));
    p.c.setTransform(sheet.width/w,0,0,sheet.height/h,-x*sheet.width/w,-y*sheet.height/h);
    paint(p);
    return c=>c.drawImage(sheet,x,y,w,h)
  }

  function leaf(p,x,y,a,l,w,warm=0,seed=1,rich=false){
    const {c,place,dot,shape,arc,line,grad,restore,mask,pen}=p,r=random(seed*1597);
    place(x,y,a,l/200,w/155);
    const edge='M0 0 Q9 -21 23 -39 C43 -57 61 -65 83 -77 Q113 -68 159 -22 C179 -8 187 -5 203 -1 Q175 5 163 15 C141 34 119 62 84 74 C52 62 14 38 0 0Z';
    const colors=warm===2?['#573123','#a83418','#cb4817','#e98629','#fac444']:
      warm===1?['#80462c','#b55528','#d98727','#e19b29','#edcf68']:
      warm===3?['#103228','#1a4532','#235636','#3e733c','#97ae45']:
      ['#183d24','#2d6528','#648e2c','#9ebd3d','#d4d956'];
    shape(edge,grad(40,70,120,-80,...colors),'#fff7c179',1.05);
    mask(edge);
    shape('M0 0 Q65 -8 201 -1L130 97L0 30Z','#16443235');
    for(let i=0;i<8;i++) for(const z of [-1,1]){
      const k=9+i*19,j=-4*sin(k/63),u=51-i*.65,o=z*(i<4?54+i*9:79-i*5);
      pen(k+1,j,k+23,o*.32,k+u,o*.91,'#382a1329',4-i*.3);
      pen(k,j-1,k+22,o*.32-1,k+u,o*.91,'#fff6bb83',2.35-i*.18);
      if(rich)for(let h=1;h<7;h++){
        const t=h/7,xx=k+42*t+(u-42)*t*t,yy=j+o*(.64*t+.27*t*t);
        arc(xx,yy,xx+7,yy+z*3,xx+12,yy+z*10,'#fff6bb56',.53)
      }
    }
    if(rich)for(let i=0;i<420;i++)dot(200*r(),r()*142-71,r()**3*1.82+.18,r()*.85+.13,i%3?'#efe7b437':'#14261326',r());
    pen(0,0,53,-9,203,0,'#fff2b6b3',3.6);pen(0,2,53,-8,188,0,'#33232058',1.4);
    restore();restore();
  }

  // Lit gaps in the canopy. Low resolution paint is intentional in the defocused planes.
  function canopy(p,kind,seed){
    const {c,dot,grad,orb}=p,r=random(seed+8826);
    const winter=kind==='bulbul'||kind==='blackbird',damp=kind==='moss',bee=kind==='bee';
    const colors=damp?['#b6cf8f','#519074','#225455','#112f34']:
      winter?['#fef6cf','#edc898','#aaa294','#758179','#34545a']:
      bee?['#fff5c4','#abcf91','#599575','#2e6961','#21424a']:
      ['#ffed99','#bbce5b','#6eae54','#316547','#142f30'];
    const far=surface(465,360),g=kit(far.getContext('2d'));
    g.c.scale(.375,.375);g.c.translate(120,200);
    g.c.fillStyle=g.grad(344,-105,611,652,...colors);g.c.fillRect(-120,-200,1240,960);
    for(let j=0;j<35;j++){
      const x=(r()-.5)*2100+500,y=r()*680;
      g.c.globalAlpha=.16+r()*.26;
      g.arc(x,850,x+r()*320-120,y*.48,x+680*r()-300,-310,j%4?colors.at(-1):'#fff4cb',3+r()**2*135);
      for(let i=0;i<15;i++){
        const warm=winter?(r()>.4?2:1):(r()<.46?3:0);
        leaf(g,x+r()*400-200,y+r()*280-140,r()*TAU,70+275*r(),60+175*r(),warm,seed+i);
      }
    }
    g.c.globalAlpha=1;
    const beamX=bee||winter?212:770;
    g.dot(beamX,80,605,560,g.orb(beamX,80,530,damp?'#cff2d4d5':'#ffeeb9fa','#fff1bc00'));
    for(let j=0;j<100;j++){
      const x=r()*1260-135,y=r()*940-185,s=6+r()**2*69;
      g.dot(x,y,s,s,j%3?'#fff7cc36':'#f7fffe55')
    }
    c.save();
    c.filter='blur(19px)';
    c.drawImage(far,-166,-246,1332,1052);
    c.restore();
    for(let i=0;i<172;i++){
      const x=r()*1200-100,y=r()*960-207,s=1.1+pow(r(),3)*54;
      c.globalAlpha=(1-r()*.9)*(.42+.7*limit(1-(y-20)/360));
      dot(x,y,s,s,orb(x,y,s,'#ffffed22',[.77,'#ffffec25'],[.89,'#fff4c93c'],'#fffdda00'));
    }
    c.globalAlpha=1;
    c.fillStyle=orb(beamX,36,810,winter?'#ffe8b54f':'#fff9bc4b','#ffffb400','#00211b35');
    c.fillRect(-120,-200,1240,960);
    c.fillStyle=grad(0,455,0,700,'#10232200','#18221a89');
    c.fillRect(-120,455,1240,290);
  }

  // Tarnished grey-green bark and small flakes of lichen.
  function wood(p,x,y,X,Y,a,b,seed,detail=1){
    const {c,place,shape,dot,line,grad,mask,arc,pen,restore}=p,r=random(seed);
    const len=hypot(X-x,Y-y);
    place(x,y,atan2(Y-y,X-x),1,1);
    const k=(a+b)*.5, flake=.7+.6*r();
    const path=new Path2D();
    path.moveTo(0,-a);
    const rim=(t,edge)=>(a+t*(b-a))*edge+sin(t*PI)*k*.09;
    const n=Math.round(6+len*.21);
    for(let i=1;i<=n;i++)path.lineTo(i*len/n,rim(i/n,-1)+k*.067*(r()-.5));
    path.quadraticCurveTo(len+b*1.7,0,len,b);
    for(let i=n;i>=0;i--)path.lineTo(i*len/n,rim(i/n,1)+k*.078*(r()-.5));
    path.quadraticCurveTo(-a*1.75,-a*.1,0,-a);
    shape(path,grad(0,-k,0,k,'#e7bc80','#986b4a','#77604b','#604736','#352b29','#271d1d','#533b2c'));
    mask(path);
    for(let i=0;i<Math.min(900,detail*len*1.8);i++){
      const ax=-a*.5+r()*(len+k),z=r()*2-1,y0=rim(ax/len,z),h=k*(.036+r()**2*.23),m=2+4*r()*k;
      c.globalAlpha=.3+r()*.65;
      const ink=i%3?'#170f1359':z<.34?'#ffecc36b':'#ab947e4d';
      pen(ax,y0,ax+m*.5,y0-h*(r()-.5),ax+m,y0+h*(r()-.5),ink,h);
      if(i%4===0)arc(ax,y0,ax+m*.38,y0-h*.3,ax+m*.63,y0-h,'#15191c6b',.35+h*.12);
    }
    if(k>7)for(let i=0;i<detail*len/19;i++){
      const ax=r()*len,z=r()*1.76-.98,yy=rim(ax/len,z),v=k*(.03+.23*r())*flake;
      c.globalAlpha=.5+r()*.39;
      for(let j=0;j<14;j++){
        const xx=ax+v*r()*3,h=yy+v*(r()-.5),w=.35+v*r()*.64;
        dot(xx,h,w,w*.6,j%2?'#9eaa79a3':'#b0b7957c',r()*.7);
        if(j%4===0)dot(xx,h-w*.25,w*.87,w*.22,'#ffffcb7c');
      }
    }
    c.globalAlpha=1;restore();restore()
  }

  function drop(p,x,y,r,alpha=1){
    const {c,dot,grad,arc,orb,place,restore}=p;
    place(x,y,0,r/10);
    c.globalAlpha*=alpha;
    dot(1,3,10,8,orb(2,3,10,'#06120ab3','#0b221100'));
    dot(0,0,9.9,9.2,grad(0,-10,0,9,'#fff9c897','#c0ffad33','#12291281','#77992cbc','#e6ff8a9b'),.02,'#e6ffca61',.68);
    dot(-3.5,-5.35,3.7,1.7,'#f8fff8ee',-.54);
    dot(.6,-6.9,1,.92,'#ffffffbc');
    arc(0,7,6,6.8,8,2,'#fffacf9c',1.2);
    restore()
  }
  function dust(p,seed,time,humid=false){
    const {dot,c}=p,r=random(seed+8127);
    for(let i=0;i<68;i++){
      const X=(r()*1320+time*(r()*7+4))%1320-160,Y=r()*780-90+17*cos(X*.018+time*r())+9*sin(time*.28+r()*7);
      const z=(1+r()**2*3.4)*(humid?.62:.83);
      c.globalAlpha=(.5+.5*sin(time*r()+i))*.43;
      dot(X,Y,z,z,i%5===0?'#fff5db':'#ffecac');
    }
    c.globalAlpha=1
  }
  function field(kind,seed,ratio){
    const backdrop=layer([-100,-186,1200,942],.86,p=>canopy(p,kind,seed));
    return (p,t)=>{backdrop(p.c);dust(p,seed,t,kind==='moss')};
  }
  return {kit,layer,random,limit,ease,rise,wave,leaf,wood,drop,dust,field,surface}
})();
