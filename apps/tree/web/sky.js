/* 江岸. A single fixed viewpoint across seasons. The plate is painted only
   when a season or night exposure first enters the landscape cache. */
window.hillArt=(()=>{
  const {sin,cos,PI,min,max,abs,exp,floor}=Math,TAU=2*PI;
  const mix=(a,b,t)=>a+(b-a)*t,clamp=t=>min(1,max(0,t)),smooth=t=>t*t*(3-2*t);
  const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const random=rng(878),values=Float32Array.from({length:65536},random);
  function field(x,y){
    const i=floor(x),j=floor(y),a=smooth(x-i),b=smooth(y-j);
    const u=(j&255)*256,v=((j+1)&255)*256,p=i&255,q=(i+1)&255;
    return mix(mix(values[u+p],values[u+q],a),mix(values[v+p],values[v+q],a),b)
  }
  const canvas=(w,h)=>{const im=document.createElement('canvas');im.width=w;im.height=h;return im};
  // Cloud density and relief are shared by the day and night exposures.
  let vapour,paper;
  function cloudBank(){
    const im=canvas(980,250),c=im.getContext('2d'),data=c.createImageData(im.width,im.height),p=data.data;
    const density=new Float32Array(im.width*im.height);
    for(let y=0,i=0;y<im.height;y++)for(let x=0;x<im.width;x++,i++){
      let u=x/94,v=y/34.67+.14*sin(u*1.46),value=0;
      const cover=.23*field(u*.58+32,v*.46+42);
      for(let f=.51;f>.009;f*=.53){
        value+=field(u,v)*f;
        const z=u;u=1.8*z-.98*v+21;v=.98*z+1.8*v+5
      }
      density[i]=clamp((value+cover-.618)*5.6)
    }
    for(let y=0,i=0;y<im.height;y++)for(let x=0;x<im.width;x++,i++){
      const a=density[i];
      if(a===0)continue;
      const light=clamp(.31+1.08*(a-(density[i-im.width*4+1]??a))+.4*(a-(density[i-im.width]??a)));
      p[i*4]=mix(174,255,light);p[i*4+1]=mix(164,252,light);p[i*4+2]=mix(162,237,light);
      p[i*4+3]=a*clamp(y/21+.3)*clamp((230-y)/91)*230
    }
    c.putImageData(data,0,0);return im
  }
  function tooth(){
    const im=canvas(263,263),c=im.getContext('2d'),grain=c.createImageData(263,263),p=grain.data;
    const r=rng(404);
    for(let i=0;i<p.length;i+=4){
      p[i]=p[i+1]=p[i+2]=r()>.52?255:0;
      p[i+3]=r()*r()*23
    }
    c.putImageData(grain,0,0);return im
  }
  return function hillArt(step,night=false){
    const s=max(0,min(3,step|0)),choose=(a,b,d,e,n)=>night?n:[a,b,d,e][s];
    const im=canvas(2940,1230),c=im.getContext('2d');
    c.scale(3,3);c.lineCap='round';c.lineJoin='round';
    let r=rng(76);
    const pick=items=>items[floor(r()*items.length)];
    function stops(g,colors){colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g}
    const vert=(a,b,...colors)=>stops(c.createLinearGradient(0,a,0,b),colors);
    const across=(a,b,...colors)=>stops(c.createLinearGradient(a,0,b,0),colors);
    const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
    const line=(x,y,u,v,color,w)=>{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=w;c.stroke()};
    const dot=(x,y,a,b,color,rot=0)=>{c.beginPath();c.ellipse(x,y,a,b,rot,0,TAU);c.fillStyle=color;c.fill()};
    function poly(color,...p){
      c.beginPath();c.moveTo(p[0],p[1]);
      for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
      c.closePath();c.fillStyle=color;c.fill()
    }
    function mist(x,y,w,h,...colors){
      c.save();c.translate(x,y);c.scale(w,h);
      rect(-1,-1,2,2,stops(c.createRadialGradient(0,0,0,0,0,1),colors));c.restore()
    }
    const sky=choose(
      ['#77b3c1','#d8e7db','#ffefc9','#f2d7b5'],
      ['#4c97b7','#a7d6de','#ffeac4','#efd7b1'],
      ['#77a1ae','#e7cec0','#ffda9a','#e9a170'],
      ['#6696af','#c5d6dd','#f7e4d5','#e6c0a5'],
      ['#08182f','#183653','#345777','#83738a']);
    const air=choose('#fbe8cb','#ffeaca','#ffe0a9','#f8eae1','#62758e');
    const sun=choose('#fff5c7','#fff5da','#ffdfa2','#fff3d6','#a8d4fe');
    const ink=choose('#223f3a','#143c37','#44392d','#253940','#101f31');
    const warm=choose('#fbe3a7','#f9e8b0','#ffcf84','#eedaba','#9fbcce');
    const water=choose(
      ['#f4e1be','#a6cbc1','#75acac','#516f6b'],
      ['#f8e0ae','#8ec4c0','#52939b','#415e5a'],
      ['#ffdb99','#cfb791','#8b9c93','#72675a'],
      ['#f7e1cc','#adc6d1','#708faa','#485e71'],
      ['#78859e','#3b5976','#233e5d','#112e4a']);
    rect(0,0,980,254,vert(0,236,...sky));
    if(night){
      for(let i=0;i<396;i++){
        const x=980*r(),y=195*r(),a=.12+.63*r()**5;
        dot(x,y,a,a,pick(['#f4e4c390','#f7f1ebb0','#d2e3ff9a']));
        if(a>.67)mist(x,y,2.9,2.9,'#e6f6ff78','#b2d7ff00')
      }
    }
    mist(766,104,415,255,sun+(night?'45':'ea'),sun+(night?'10':'72'),sun+'00');
    mist(766,104,159,133,sun+(night?'87':'fe'),sun+(night?'28':'85'),sun+'00');
    if(!vapour)vapour=cloudBank();
    c.globalAlpha=choose(.33,.48,.44,.27,.099);
    c.drawImage(vapour,0,0,980,250);c.globalAlpha=1;
    const rad=night?21:24;
    mist(766,104,rad*2.35,rad*2.35,night?'#e7f5ffcc':'#fffdebdc',night?'#aacaff61':'#ffe99c97',sun+'00');
    dot(766,104,rad,rad,night?'#edf6ff':vert(80,128,'#fffff2','#fff9cf'));
    if(night){
      for(let i=0;i<135;i++){
        const a=r()*TAU,k=18*r()**.5;
        dot(766+cos(a)*k,104+sin(a)*k,.4+r()*2.6,.4+r()*2,'#7997be20',a)
      }
    }
    for(let i=0;i<50;i++){
      const x=r()*1000-23,y=55+r()*110,w=12+r()*71,h=.89+r()**3*3;
      mist(x,y,w,h,night?'#b1cdef10':'#fffae548',sun+'00')
    }
    if(!night)for(const [x,y,k,q] of [[861,98,.75,.18],[880,91,.53,-.12],[877,111,.5,.06],[128,119,.44,.21],[111,112,.66,-.14]]){
      c.save();c.translate(x,y);c.rotate(q);c.scale(k,k);c.fillStyle=ink+'d9';
      c.beginPath();c.moveTo(-10,-4);c.quadraticCurveTo(-3,-5,0,-1);
      c.quadraticCurveTo(4,-6,10,-7);c.quadraticCurveTo(3,-4,1,1);
      c.lineTo(-.55,1.7);c.quadraticCurveTo(-3,-3,-10,-4);c.fill();c.restore()
    }
    // Receding foothills. Broad folded profiles are overlaid with progressively
    // finer ridges. Keep the low saddle open behind the lighthouse.
    const ranges=choose(
      ['#c5beb0','#9eadab','#719991','#46756c','#345e57'],
      ['#b4b8ad','#8ea8a1','#659185','#3f746d','#295349'],
      ['#d6a179','#c38d68','#a77959','#7b674d','#544f3e'],
      ['#c1b6b8','#9da0ae','#7b8b9b','#617789','#465660'],
      ['#526680','#455971','#344862','#243950','#182f45']);
    function ridge(j,x){
      const u=x/92+j*27,v=j*13+91;
      const large=field(u*.63,v)*.53+field(u*1.85,v)*.26+field(u*4.6,v)*.12+field(u*9.1,v)*.06+field(u*21,v)*.03;
      const edge=abs(x-508)/501,valley=exp(-((x-758)**2)/23000);
      return 169+j*22-(large-.5)*(122-j*12)-edge*edge*(43+j*4)+valley*(15-j*2)+3*(field(u*41,v)-.5)
    }
    for(let j=0;j<5;j++){
      r=rng(764+j*105);
      const trace=new Float32Array(982);
      const base=ranges[j],trees=base+'be',lit=air+'26';
      for(let x=0;x<982;x++)trace[x]=ridge(j,x)+r()*(.72+j*.26);
      c.beginPath();c.moveTo(0,252);
      for(let x=0;x<982;x++)c.lineTo(x,trace[x]);
      c.lineTo(981,252);c.closePath();c.fillStyle=vert(127+j*21,259,base,base,air);c.fill();
      c.save();c.clip();
      for(let x=0;x<980;x+=3+r()*7){
        const i=floor(x),y=trace[i],k=trace[min(981,i+8)]-trace[i];
        if(y>250)continue;
        const l=19+r()*48;
        poly(k>0?air+'0c':ink+'09',x,y-5,x+13,y-12,x+26+l*.55,y+l*.69,x+l*.45,y+l,x+l*.28,y+24)
      }
      if(j>1)for(let i=0;i<690;i++){
        const x=r()*980,y=trace[floor(x)]+r()*23;
        if(y>248)continue;
        const sz=.2+r()*1.8;
        dot(x,y,sz*2,sz,pick([lit,ink+'10',base+'60']))
      }
      c.restore();
      if(j>1){
        c.beginPath();c.moveTo(0,trace[0]+1);
        for(let x=0;x<980;x+=.33+r()*1.1){
          const y=trace[floor(x)];
          const h=(j-1)*(.45+r()**2*1.9);
          c.lineTo(x,y+1);c.lineTo(x+.37,y-h);c.lineTo(x+.94,y+.78)
        }
        c.lineTo(980,252);c.lineTo(0,252);c.closePath();
        c.fillStyle=vert(145+j*18,248,trees,base+'50',base+'00');c.fill()
      }
      if(j<4)for(let n=0;n<9;n++){
        const x=r()*980,y=trace[floor(x)]+r()*23+11;
        mist(x,y,70+r()*135,6+r()*17,air+(night?'34':'5d'),air+'00')
      }
    }
    // Thin pockets of valley fog dissolve the far shore into the water.
    for(let i=0;i<15;i++){
      const x=i*67+32,y=245+5.6*sin(i);
      mist(x,y,83,13+3*cos(i),air+(night?'41':'87'),air+'00')
    }
    mist(755,204,286,91,sun+(night?'22':'6b'),sun+'00');
    const shoreY=250;
    rect(0,shoreY,980,161,vert(shoreY,363,...water));
    // The ridge and headland reflections share the same contours as the coast.
    function reflect(x,y,width,depth,opacity){
      const fragment=canvas(width*3,depth*3),b=fragment.getContext('2d');
      b.drawImage(im,x*3,(y-depth)*3,width*3,depth*3,0,0,width*3,depth*3);
      for(let i=0;i<depth*3;i+=2){
        c.globalAlpha=opacity*(1-i/(depth*3))**.8;
        c.drawImage(fragment,0,depth*3-i-2,width*3,2,x+(r()-.5)*(4+i*.12),y+i/3,width,2/3+.02)
      }
      c.globalAlpha=1
    }
    reflect(0,shoreY,980,76,.38);
    mist(766,257,159,94,sun+(night?'5e':'a4'),sun+'00');
    function waves(count,x0,width,y0,depth){
      for(let i=0;i<count;i++){
        const k=r(),x=x0+r()*width,y=y0+k*depth;
        const w=(1+r()**2*27)*(.7+k*.6),h=(.1+.68*r()**2)*(.8+k*.63);
        dot(x,y,w,h,pick([ink+'1d',water[3]+'23',sun+'36',sun+'25']),.009*(r()-.5))
      }
    }
    waves(1840,0,980,250,106);
    for(let i=0;i<244;i++){
      const k=r(),x=766+(r()+r()+r()-1.5)*(18+k*85),y=250+k*89;
      const a=r()**3;
      dot(x,y,1+a*13,.2+.37*r(),pick([sun+'d4',sun+'ac',night?'#edf5ffde':'#fffcefbf']));
      if(a>.86)mist(x,y,15,2,sun+'a2',sun+'00')
    }
    function island(){
      const deep=night?'#122236':ink,face=night?'#2b3a4b':choose('#816954','#6a6954','#855b40','#6a6360'),trim=night?'#647889':warm;
      const leaf=choose(['#355841','#4f7047','#70834a'],['#1e493d','#376446','#557948'],['#585634','#93502c','#ad672e'],['#394b4f','#5a6360','#88714d'],['#17273a','#233649','#263e4c']);
      r=rng(465);
      const hill=x=>259.9-24.2*exp(-((x-819)**2)/2930)-2.4*sin(x*.1)+2.1*field(x*.14,20);
      c.beginPath();c.moveTo(677,261);
      for(let x=678;x<937;x+=2)c.lineTo(x,min(261,hill(x)+1));
      c.lineTo(938,261);c.fillStyle=deep;c.fill();
      for(let x=691;x<936;x+=2+r()*5){
        let y=hill(x),w=1+r()*9,h=r()*(260-y);
        if(y>=260)continue;
        poly(face,x-w,y+h,x,y+w*.18,x+w*.55,y-2,x+w*1.8,y+h,x+w*.22,y+h*.89);
        poly(deep+'c2',x,y+w*.18,x+w*.55,y-2,x+w*1.8,y+h,x+w*.22,y+h*.89);
        line(x-w,y+h,x,y+w*.18,trim+'6a',.55)
      }
      for(let x=689;x<939;x+=.8+r()*3){
        const y=hill(x),k=1+r()*3.8;
        if(y>=260)continue;
        dot(x,y,k*1.64,k,deep);
        for(let j=0;j<7;j++)dot(x+(r()-.5)*2*k,y-r()*k,r()*k*.56+.35,r()*k*.41+.23,pick(leaf))
      }
      // Wind-shaped pines frame the lantern, leaving its window unobstructed.
      for(const [x,h,lean] of [[753,10,-4],[764,15,-3],[777,23,-5],[790,19,-6],[800,27,-8],[863,19,3],[875,16,5],[888,12,4]]){
        const y=hill(x)+1,X=x+lean;
        line(x,y,X,y-h,deep,h*.064);
        for(let j=0;j<6;j++){
          const t=(j+4)/9,u=x+lean*t,v=y-h*t,dx=(j%2?1:-1)*h*(.48-t*.32);
          line(u,v+4,u+dx,v,deep,h*.04);
          const w=h*(.48-t*.24);
          for(let n=0;n<21;n++){
            const a=(r()-.5)*1.8,b=-r()*(1-a*a)*w*.55;
            dot(u+dx+a*w,v+b,w*(.18+r()*.36),w*(.06+r()*.18),n<16?deep:leaf[0],r()*.3-.3)
          }
        }
      }
      const wall=night?'#b0ac92':'#fcede0',shadow=night?'#566171':'#b1a28a',tile=night?'#643d37':'#a54e33';
      poly(wall,835,240,835,230,844,223,853,230,853,240);
      rect(847,230,14,10,shadow);
      poly(tile,832,231,842,222,854,222,864,231,847,231,842,225,835,231);
      poly(deep+'36',835,231,842,225,847,231,861,231,861,233,848,233,842,226,835,232);
      line(833.5,230,842,222.2,trim+'83',.68);
      line(842,222.2,854,222.2,trim+'83',.68);
      rect(839,232,3,8,deep);rect(851,233,3,3,night?'#ffc76e':deep);
      rect(856,233,2,3,night?'#ffd694':deep);line(847,231,863,231,deep,.8);
      poly(across(812,826,wall,wall,shadow,face),811,238,814.8,203,823.2,203,827,238);
      poly(across(813,825,night?'#744739':'#c85a32',tile,night?'#412937':'#703528'),813,218,814,210,824,210,825,218);
      poly(deep+'a5',813.8,203,824.5,203,823.8,207,815,205);
      rect(818,213,1.35,2.4,deep);rect(818,221,1.35,2.8,deep);
      rect(817,231,3.4,7,deep);dot(818.7,231,1.7,1.7,deep);
      rect(809.7,202,18.6,1.7,deep);rect(812.5,193,13,8.8,deep);
      rect(813.6,194,10.8,7.5,night?'#fbb350':'#eebab0');rect(814,194.2,9.8,7,night?'#ffed99':'#ffefbe');
      for(let x=810.6;x<828;x+=2.8)line(x,199,x,202,deep,.4);
      line(810.2,199,827.8,199,deep,.48);
      for(const x of [816,822])line(x,194,x,202,deep,.65);
      poly(across(811,827,tile,tile,deep),810,193.5,813,192,816.6,187.4,819,186,822,187.6,825,192,828,193.5);
      line(811,193,818,186.7,trim+'be',.57);
      rect(810,193,18,.85,deep);line(819,187,819,182,deep,.7);dot(819,182,1,1,tile);
      rect(808,237,20,2,face);rect(807,237,23,1,trim);
      for(let x=806;x<836;x+=4)line(x,237,x,234,deep,.46);
      line(806,234.5,834,234.5,deep,.38);
      if(night){
        mist(819,198,43,40,'#ffc26988','#ffb44528','#ffb44500');
        mist(819,198,12,12,'#fffaefee','#ffd36192','#ffc34500');
        dot(819,198,2.9,2.9,'#fffbd7')
      }
      for(let i=0;i<80;i++){
        const x=700+235*r(),y=hill(x)+2+r()*4;
        if(y<260)dot(x,y,.7+r()*3,.3+r()*1.6,pick([leaf[1],leaf[0],face,deep]))
      }
      line(695,261,927,261,water[1]+'cc',.45);
      reflect(662,261,300,72,.61);waves(255,664,293,261,44);
      for(let i=0;i<41;i++)dot(815+(r()-.5)*32,262+r()*51,1+r()*5,.24+r()*.38,night?'#ffcf7694':sun+'8d')
    }
    island();
    r=rng(1843);
    for(let i=0;i<81;i++){
      const x=759+(r()+r()+r()-1.5)*59,y=271+63*r(),a=r()**2;
      dot(x,y,.7+a*6,.21+a*.31,night?'#dcefffba':'#fffce1d7');
      if(a>.69)mist(x,y,6+a*6,2+a*2,sun+'92',sun+'00')
    }
    // shoreline grasses
    r=rng(907);
    const bank=choose(
      ['#e5d595','#b9bc69','#859653','#526b3e','#3a573c','#222e24'],
      ['#d8d47a','#94ad51','#638841','#396637','#234834','#152a25'],
      ['#fbd591','#d9a557','#bc7f3c','#88603b','#564635','#402d22'],
      ['#e6ccb0','#cead80','#ab8f69','#847154','#565246','#3c3934'],
      ['#687e8d','#486575','#364d5a','#243c4d','#142a35','#0e1d2b']);
    const edge=x=>307+17*sin((x-495)/185)+16*sin((x-608)/346)+8*sin((x-691)/64)+5*field(x/36,4)+1.5*field(x/5,0);
    function bankStrip(y0,y1,color){
      c.beginPath();c.moveTo(-1,410);
      for(let x=-1;x<=981;x+=2)c.lineTo(x,edge(x)+y0+y1*(field(x*.024,y0+4)-.5));
      c.lineTo(981,410);c.fillStyle=color;c.fill()
    }
    bankStrip(0,1,vert(276,410,bank[0],bank[1],bank[3],bank[4]));
    for(let band=0;band<10;band++){
      const y0=band*11+5;
      bankStrip(y0,12+band*3,bank[min(5,1+floor(band/2))]+'43');
      for(let i=0;i<165;i++){
        const x=980*r(),y=edge(x)+y0+r()*11;
        if(y>=416)continue;
        const a=field(x*.023,band*.14)+r()*.34;
        dot(x,y,(.4+r()*9)*(1+band*.15),.5+r()*3.2,bank[min(5,max(0,floor((y-299)/26+2-a*2)))]+(a<.6?'70':'54'),(r()-.5)*.26)
      }
    }
    mist(697,361,226,53,warm+(night?'12':'55'),warm+'00');
    // Clumps follow the arc of the bank and become more distinct near the viewer.
    function grass(x,y,h,slope,color,width){
      const q=x+slope*h;
      c.beginPath();c.moveTo(x-width*.5,y);c.quadraticCurveTo(x+slope*h*.29-width*.5,y-h*.71,q,y-h);
      c.quadraticCurveTo(x+slope*h*.32+width*.4,y-h*.68,x+width*.5,y);c.fillStyle=color;c.fill()
    }
    for(let row=0;row<6;row++){
      for(let j=0;j<216;j++){
        const x=980*r(),y=edge(x)+(row?6+23*(row-1)+r()*28:3+r()*7);
        if(y>440)continue;
        const k=.4+row*.29,L=(4+11*r())*k,a=.2*sin(x*.09)-.22,b=min(4,floor(row*.63+field(x/41,y/29)*2));
        const shade=bank[b+1]+'93',light=bank[max(0,b-1)]+'bb';
        for(let n=0;n<7;n++){
          grass(x+9*(r()-.5),y,L*(.29+.77*r()),a+(r()-.5)*1.57,n<5?shade:light,.36+k*.76*r())
        }
        if(row>0)dot(x,y,1.2+5.7*r(),.38+r(),pick([ink+'51',warm+'55',bank[5]+'60']))
      }
    }
    // Patches of light, soil and low growth break up the meadow.
    for(let i=0;i<89;i++){
      const x=i*11.3,y=edge(x)+4+r()*8;
      for(let n=0;n<18;n++)grass(x+r()*12,y+r()*4,3+r()*7,r()*2-.9,pick([bank[0]+'97',bank[1]+'aa',bank[2]+'8c']),.31+r()*.43)
    }
    for(let i=0;i<56;i++){
      const x=r()*980,y=edge(x)+36+r()*92,w=12+r()**1.6*79;
      if(y>423)continue;
      mist(x,y,w,1+w*.16,...(i%3===0?[bank[0]+'44',bank[0]+'00']:[bank[5]+'4f',bank[5]+'00']))
    }
    for(let i=0;i<35;i++){
      const x=980*r(),y=edge(x)+18+r()*104;
      if(y>417||abs(x-425)<38)continue;
      const pollen=choose(i%3?'#fffbe9':'#f4a7a5',i%3?'#ffe8a5':'#f5f4d4','#ffcf66','#ceb584','#b7c2c9');
      for(let j=0;j<12;j++){
        const X=x+36*(r()-.5),Y=y+13*(r()-.5),h=3+r()*11,a=(s<2?.44:.33)+.89*r();
        line(X,Y,X-2,Y-h,ink+'ab',.37);
        for(let k=0;k<4;k++)dot(X-2+cos(k*1.57)*a*.57,Y-h+sin(k*1.57)*a*.45,a*.61,a*.64,pollen+'dd');
        dot(X-2,Y-h,a*.44,a*.39,bank[2])
      }
    }
    // Reeds and wild oats on the edges, keeping the open centre quiet.
    for(const side of [-1,1]){
      mist(side<0?45:961,383,271,101,bank[5]+'df',bank[5]+'00');
      for(let j=0;j<151;j++){
        const d=r()**1.63,x=side<0?d*229:980-d*218;
        const y=edge(x)+6+r()*124,h=(21+r()*65)*(1-.88*d),slope=(r()-.6)*1.03*side;
        const g=vert(y-h,y,pick([bank[1],bank[2],bank[3]]),bank[4]);
        for(let i=0;i<6;i++)grass(x+r()*7,y,h*(.31+.52*r()),slope+(r()-.5)*1.34,g,.67+1.86*r());
        if(j%3===1){
          const X=x+slope*h,Y=y-h;
          c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+slope*h*.35,y-h*.69,X,Y);c.strokeStyle=bank[4];c.lineWidth=.54;c.stroke();
          const l=3+r()*7,theta=Math.atan(1.8*slope);
          for(let n=0;n<13;n++){
            const f=n/13,k=(n%2-.5)*1.7*(1-f);
            dot(X+l*f*sin(theta)+k,Y-l*f*cos(theta),.47,.8+l*.12,pick([bank[2],bank[3],bank[1]]),theta+k*.41)
          }
          dot(X+l*sin(theta),Y-l*cos(theta),.4,1.9,bank[0],theta)
        }
      }
    }
    for(let side=0;side<2;side++){
      mist(side?980:0,410,257,90,ink+'a0',ink+'00');
      for(let i=0;i<88;i++){
        const d=r()**1.69,x=side?980-268*d:268*d,h=9+(28+r()*42)*(1-d);
        const tint=vert(416-h,424,bank[3]+'cf',bank[5]+'ef');
        for(let j=0;j<5;j++)grass(x+r()*9,421,h*(.53+r()*.65),1.52*(r()-.55),tint,.84+r()*2.84)
      }
    }
    if(!paper)paper=tooth();
    c.setTransform(1,0,0,1,0,0);
    if(night){
      const tint=['#527377','#245f59','#a06440','#637aa7'][s];
      rect(0,0,im.width,im.height,tint+'0e')
    }
    c.globalAlpha=night?.36:.48;
    rect(0,0,im.width,im.height,c.createPattern(paper,'repeat'));
    return im
  }
})();
