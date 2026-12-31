/* An island on the cover. Drawn in the browser at the requested print size. */
window.QiBinding=(()=>{
  'use strict';
  const tau=2*Math.PI;
  const serif='"Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC",serif';
  const sans='"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
  const tags={first:'初见',change:'变化',return:'重逢',ask:'疑问',special:'偏爱',night:'夜观'};
  const emblems={
    first:'M-23 14 Q-12 7 0 13 Q13 7 23 14 M-14 5 A14 14 0 0 1 14 5 M0 -16V-24 M-18 -9 -24 -15 M18 -9 24 -15 M-10 20H10',
    change:'M-1 23Q0 2 18 -14 M0 11Q-15 1 -1 -10Q6 -17 24 -19Q22 14 3 12 M0 15Q-13 12 -19 1 M-4 6Q-16 9 -23 -7Q-10 -7 -7 -2',
    return:'M0 24V-7 M0 3Q-31 30 -22 3Q-37 -28 -11 -14L0 -3Q32 -29 23 1Q28 21 10 12L0 3 M-6 -22L0 -10L6 -22 M-24 -8L-6 0 M24 -8L6 0',
    ask:'M-14 -9Q-13 -22 0 -22Q16 -22 15 -10Q15 -3 5 1Q0 4 0 9 M0 17v3',
    special:'M0 -24Q3 -5 21 -1Q4 2 0 22Q-3 3 -22 -1Q-3 -4 0 -24 M-18 -22V-12 M-23 -17H-13 M18 12V22 M13 17H23',
    night:'M3 -22A22 22 0 1 0 21 11Q-4 18 -5 -4Q-6 -16 3 -22 M15 -21V-4 M7 -12H23'
  };
  function badge(ctx,tag,x,y,s,ink='#b24f37') {
    ctx.save();ctx.translate(x,y);ctx.scale(s/100,s/100);ctx.strokeStyle=ink;ctx.fillStyle=ink;
    ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(0,0,47,0,tau);ctx.stroke();
    ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,42,0,tau);ctx.stroke();
    ctx.translate(0,-12);ctx.lineWidth=3.2;ctx.stroke(new Path2D(emblems[tag]));
    ctx.font='bold 18px '+serif;ctx.textAlign='center';ctx.fillText(tags[tag],0,38);
    ctx.restore();
  }
  function random(seed){
    return ()=>{seed=seed*16807%2147483647;return seed/2147483647}
  }
  function linen(c,w,h){
    const rand=random(301);
    const cm=c.createImageData(w,h),bytes=cm.data;
    const grain=new Float32Array(w);
    for(let x=0;x<w;x++)grain[x]=rand()*5-2;
    for(let y=0,k=0;y<h;y++){
      const weft=rand()*4-1,shimmer=9*Math.sin(y*19/h)+4*Math.cos(y*44/h);
      const line=(y/h-.1)**2;
      for(let x=0;x<w;x++,k+=4){
        const a=x/w, u=a-.58;
        const shine=1-line*.19-u*u*.42;
        let tone=rand()*13-6+grain[x]+weft+((x^y)&1?2:-3)+.12*shimmer;
        if(rand()<.027)tone+=rand()*20;
        bytes[k]=19*shine+tone*.8;bytes[k+1]=75*shine+tone;bytes[k+2]=71*shine+tone*.96;bytes[k+3]=255;
      }
    }
    c.putImageData(cm,0,0)
  }
  function cover(width=900,count=0,span='',bound=true){
    const sheet=document.createElement('canvas');sheet.width=width;sheet.height=Math.round(width*Math.SQRT2);
    const c=sheet.getContext('2d');
    linen(c,sheet.width,sheet.height);
    c.scale(width/1200,sheet.height/1697);c.lineCap=c.lineJoin='round';
    const r=random(907),tau=Math.PI*2,sea='#144944',deep='#0d3b36';
    const foil=c.createLinearGradient(0,130,1170,1550);
    [['#b99256',0],['#dbc187',.1],['#ffedb3',.23],['#e1b977',.39],['#f6dc98',.61],['#c69655',.8],['#f6d6a2',1]].forEach(([a,b])=>foil.addColorStop(b,a));
    const path=(s,l=0,color=foil,fill=null)=>{
      const p=typeof s==='string'?new Path2D(s):s;
      if(fill){c.fillStyle=fill;c.fill(p)}
      if(l){c.lineWidth=l;c.strokeStyle=color;c.stroke(p)}return p;
    };
    const br=(s,col=foil)=>path(s,0,col,col);
    const stroke=(width,color=foil)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke()};
    function circle(x,y,r,fill,outline=0,color=foil){
      c.beginPath();c.arc(x,y,r,0,tau);if(fill){c.fillStyle=fill;c.fill()}if(outline)stroke(outline,color);
    }
    function type(str,x,y,size,spacing,font=serif,weight=500,col=foil){
      c.save();c.textBaseline='alphabetic';c.fillStyle=col;c.font=weight+' '+size+'px '+font;
      const a=Array.from(str);x-=(c.measureText(str).width+spacing*(a.length-1))/2;
      for(const ch of a){c.fillText(ch,x,y);x+=c.measureText(ch).width+spacing}
      c.restore();
    }
    function dazzle(x,y,s,b=1){
      c.save();c.translate(x,y);c.scale(s*.01,s*.01*b);
      br('M0 -100Q5 -7 55 0Q4 6 0 100Q-6 8 -55 0Q-6 -10 0 -100');c.restore()
    }
    function twig(x,y,a,len,scale=1){
      c.save();c.translate(x,y);c.rotate(a);
      const n=Math.ceil(len/25),bow=28*scale;
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-bow,-len*.61,0,-len);stroke(2.5*scale);
      for(let j=1;j<n+1;j++){
        const p=j/n,dx=-bow*(2*p*(1-p)),dy=-len*(1.22*p-.22*p*p);
        for(let side=-1;side<=1;side+=2){
          const span=scale*(9+51*Math.sin((p*.92+.04)*Math.PI))*(.88+.24*r());
          c.save();c.translate(dx,dy+side*4);
          c.rotate(side*(1.24-p*.6));
          c.scale(side*span/100,span/100);
          br('M0 1C6 -29 -40 -78 13 -109C2 -65 54 -44 0 1');
          path('M0 4Q8 -47 4 -75',3,sea);
          c.restore();
        }
      }
      c.restore()
    }
    if(bound){
      const edge=c.createLinearGradient(0,0,116,0);
      for(const [p,k] of [[0,'#062926c7'],[.04,'#f8efc01c'],[.15,'#0e342e21'],[.48,'#00181947'],[.58,'#021213b7'],[.67,'#f1ecd620'],[.79,'#0b322911'],[1,'#ffffff00']])edge.addColorStop(p,k);
      c.fillStyle=edge;c.fillRect(0,0,116,1697);
      c.save();c.globalAlpha=.64;c.setLineDash([9,10]);path('M66 5V1691',2);c.restore();
      for(let y of [122,150,1547,1575])path('M4 '+y+'h50',5);
      c.translate(33,0);c.scale(.966,.966);c.translate(0,29);
    }
    path('M68 121q54 0 54 -54H1078q0 54 54 54V1576q-54 0 -54 54H122q0 -54 -54 -54Z',4);
    path('M83 135q48 -3 53 -52H1064q5 50 53 52V1562q-48 3 -53 52H136q-5 -50 -53 -52Z',1.7);
    for(let j of [1,-1]){
      const x=j===1?81:1119;
      for(let y of [83,1614])dazzle(x,y,20,.91);
    }
    type('栖岛',600,186,37,24,serif,600);
    path('M424 172H510M690 172H776',2);circle(410,172,4,foil);circle(790,172,4,foil);
    type('自然手记',600,335,108,31,serif,620);
    type('F I E L D    N O T E S',600,406,27,3,'Georgia,serif');
    const arch='M239 1122V861A361 361 0 0 1 961 861V1122Q600 1384 239 1122Z';
    path('M224 1130V861A376 376 0 0 1 976 861V1130Q600 1403 224 1130Z',2.2);
    const ap=path(arch,6);
    c.save();c.clip(ap);
    // A sun over the channel and shafts of light in the stippled sky.
    c.save();c.translate(491,788);
    for(let i=0;i<128;i++){
      const a=i*tau/128;
      let s=r()*9+104,f=(i%4===0?153:73)+r()*68;
      c.globalAlpha=.65+r()*.30;
      c.beginPath();c.moveTo(Math.cos(a)*s,Math.sin(a)*s);c.lineTo(Math.cos(a)*(s+f),Math.sin(a)*(s+f));stroke(i%2?1.3:2.4);
    }
    c.restore();
    circle(491,788,94,null,2.7);circle(491,788,82,foil);
    for(let i=0;i<140;i++){
      let x=240+r()*726,y=488+r()*382;
      if(Math.hypot(x-491,y-788)<210)continue;
      circle(x,y,r()*1.9+.8,foil)
    }
    for(const [x,y,b] of [[590,592,10],[782,579,12],[842,729,14],[398,662,6]])dazzle(x,y,b);
    for(const [x,y,k]of [[592,668,.85],[640,639,.64],[569,634,.36],[805,688,.48],[879,644,.52]]){
      c.save();c.translate(x,y);c.rotate(-.21);c.scale(k,k);
      br('M-48 -6Q-17 -11 0 4Q8 -14 46 -19Q14 -8 2 13Q-18 -2 -48 -6');c.restore()
    }
    function ridge(base,amp,offset){
      const p=new Path2D();p.moveTo(210,1012);
      const trace=[];
      for(let x=209;x<990;x+=6){
        const t=x/70+offset;
        const y=base+(Math.sin(t*1.5)+.35*Math.sin(t*3.5)+.26*Math.sin(t*6.65)+r()*.16)*amp;
        trace.push([x,y]);p.lineTo(x,y);
      }
      p.lineTo(990,1012);p.closePath();path(p,2.8,foil,sea);
      c.save();c.clip(p);
      for(const [x,y]of trace){c.beginPath();c.moveTo(x,y);c.lineTo(x-40-r()*9,y+38+r()*34);stroke(1.25)}
      c.restore()
    }
    ridge(916,41,2.1);ridge(952,23,7.4);
    c.fillStyle=sea;c.fillRect(210,978,810,320);path('M219 978H986',4);
    for(let j=0;j<33;j++){
      let x=170-r()*62;
      const y=984+j*8;
      while(x<972){
        const len=r()*106+9,h=y+2.7*Math.sin(x*.039+j);
        const peak=Math.abs(x+len*.5-480)<44+r()*(y-972)*.6;
        c.beginPath();c.moveTo(x,h);c.quadraticCurveTo(x+len*.5,h+(r()-.5)*3.6,x+len,h);
        stroke(peak?3+r()*3:1+r()*1.6);x+=len+7+r()*30;
      }
    }
    // The headland is shaded with broken lines following the rock faces.
    const cliff='M474 1071L518 1056L545 1032L595 1019L643 970L686 948L692 922L740 893L843 903L884 890L912 874L1012 858V1098L865 1115L731 1092L673 1071Z';
    const rock=path(cliff,4,foil,deep);
    c.save();c.clip(rock);
    for(let j=0;j<67;j++){
      let x=531+j*8,y=958-Math.min(123,Math.max(0,x-650)*.45)+r()*12;
      c.beginPath();c.moveTo(x,y);
      for(let k=0;k<23;k++){
        const nx=x-5.5+Math.cos(x*.024+y*.065)*6+r()*1.6;
        y+=5+r()*6;
        if(r()>.12)c.lineTo(nx,y);
        else c.moveTo(nx,y+4);
        x=nx;
      }
      stroke(1.35+r()*2.8);
    }
    c.restore();
    for(const [x,y,s] of [[742,1096,1.8],[806,1120,1.2],[428,1091,1],[556,1080,1]]){
      c.save();c.translate(x,y);c.scale(s,s);path('M0 0L18 -14L32 -10L41 1Z',2,foil,sea);
      br('M0 0L18 -14L12 0Z');c.restore();
    }
    // Windswept pines.
    function pine(x,y,h){
      c.save();c.translate(x,y);c.scale(h/140,h/140);
      path('M0 0Q-12 -44 4 -77Q11 -108 0 -125',6);
      for(let j=0;j<7;j++){
        const z=-41-15*j,side=j%2?1:-1,extent=(74-j*8)*side;
        c.beginPath();c.moveTo(0,z+9);c.quadraticCurveTo(extent*.5,z-15,extent,z-5);stroke(4);
        for(let i=0;i<43;i++){
          let t=r()-.45,px=extent*.6+t*(90-j*9);
          circle(px,z-7+Math.sin(t*14)*3+Math.cos(t*9)*3-r()*10,2.1+r()*3.3,foil);
        }
      }
      c.restore();
    }
    pine(926,882,141);pine(860,902,84);pine(968,877,80);pine(617,991,62);
    // Lighthouse and the keeper's house.
    path('M710 917L722 756H772L786 903Q748 915 710 917Z',4,foil,deep);
    br('M711 915L722 756H748V911Z');
    br('M716 817L776 791L778 825L715 851Z');
    br('M716 817L748 803V838L715 851Z',sea);
    path('M726 879V827M731 800v-18',4,deep);
    br('M729 912V891Q738 879 746 891V912Z',deep);
    path('M717 758L699 740H795L776 758Z',3,foil,deep);
    path('M702 738V720H792V738M718 720V739M777 720V739',3);
    path('M723 737V681H771V737Z',4,foil,deep);
    br('M712 682L747 661L782 682Z');path('M747 674V642',4);circle(747,640,4,foil);
    circle(747,706,13,foil);
    path('M714 699L461 644L704 724Z',1.7);
    c.save();c.globalAlpha=.23;br('M714 699L461 644L704 724Z');c.restore();
    path('M648 963V928L670 909L692 928V951Z',3,foil,deep);br('M674 907H710L727 927H691Z');
    path('M692 927H723V949L692 951Z',3,foil,deep);
    br('M663 958V935H677V958Z M701 944V935H711V944Z');
    // A lone sail.
    path('M308 1042L322 1054H395L408 1042Z',3,foil,deep);
    path('M352 1037V957',3);br('M345 969Q342 1011 309 1035H345Z M359 975V1035L391 1030Z');
    c.restore();
    for(let side of [1,-1]){
      c.save();if(side<0){c.translate(1200,0);c.scale(-1,1)}
      twig(361,1323,-.76,277,1);twig(233,1236,-.31,224,.84);twig(182,913,.02,241,.8);
      path('M447 1359Q119 1305 161 854',2.8);
      for(let j=0;j<13;j++){
        const y=j*18;circle(151+j*.4,972-y,2.3+r()*1.8,foil);
      }
      for(let j=0;j<3;j++)dazzle(147+j*39,628-j*51,j===1?13:8);
      c.restore();
    }
    dazzle(600,1327,28);path('M472 1327H554M646 1327H728',2.4);
    type(span||'栖 岛  ·  自 然 观 察 站',600,1462,39,5,serif,520);
    type(count?'收录 '+count+' 则观察':'从一张留影开始',600,1542,28,7,sans);
    return sheet
  }
  return {serif,sans,tags,badge,cover,random}
})();
