/* Static plate and a separate, light motion layer. Tree geometry comes from the recorded shoots. */
window.YimuPaint=(()=>{
  const {sin,cos,PI,min,max,abs}=Math,TAU=PI*2;
  const skies=new Map();
  const palette=[['#517039','#719939','#96b451','#98ac45','#c1c96f','#e0c468','#b76a3d'],['#174536','#225438','#306a42','#447d43','#628f42','#83a453','#a8bc60'],['#772c21','#a4311c','#b74820','#cf5125','#da6827','#e6892b','#efae49'],['#7e4227','#985a34','#bb7845','#d3a665','#be8e4b','#cfaa72','#a58150']];
  const season=v=>{let m=Yimu.cal(v.at).m;return m===12||m<3?3:m<6?0:m<9?1:2};
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  function sky(s){
    if(!skies.has(s)){
      skies.set(s,new Promise(resolve=>{
        const im=new Image();
        im.onload=()=>resolve(im);im.onerror=()=>resolve(null);
        im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(window.hillArt(s))
      }))
    }
    return skies.get(s)
  }
  function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
  function draw(c,v,angle,selected,climate,bg,reference){
    const s=season(v),colors=palette[s],dark=['#3e5733','#244734','#623825','#4c4b3f'][s],light=['#c3cf7b','#afd485','#e7ae57','#d4c396'][s],bark=['#523a26','#493825','#502f23','#43372c'][s];
    const day=Yimu.cal(v.at).doy,isSeed=!v.branches.length,soil=angle==='soil',close=angle==='close';
    const out={soil,close,night:false,season:s,points:[],glints:[],honey:null,perch:null};
    let r=rng(v.seed+17),pick=a=>a[Math.floor(r()*a.length)];
    const dot=(x,y,a,b,f,rot=0)=>{c.beginPath();c.ellipse(x,y,a,b,rot,0,TAU);c.fillStyle=f;c.fill()};
    const line=(x,y,X,Y,col,w=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
    function curve(x,y,m,n,X,Y,col,w=1){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(m,n,X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
    function grad(x,y,X,Y,stops){let g=c.createLinearGradient(x,y,X,Y);stops.forEach((color,i)=>g.addColorStop(i/(stops.length-1),color));return g}
    function field(y,col,d){
      c.beginPath();c.moveTo(0,410);
      for(let x=0;x<=984;x+=4)c.lineTo(x,y+d*(sin(x*.017)+.37*sin(x*.053+.83))+.8*r());
      c.lineTo(980,410);c.closePath();c.fillStyle=col;c.fill()
    }
    function leaf(x,y,a,len,width,color,detail=true){
      c.save();c.translate(x,y);c.rotate(a);c.scale(width,len);
      c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-.3,-.08,-.65,-.3,-.87,-.45);c.quadraticCurveTo(-.45,-.77,-.16,-.85);c.lineTo(0,-1.05);c.lineTo(.11,-.86);c.quadraticCurveTo(.51,-.73,.84,-.38);c.quadraticCurveTo(.6,-.16,0,0);c.fillStyle=color;c.fill();
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.44,-.12,.84,-.38);c.quadraticCurveTo(.47,-.74,.08,-.86);c.lineTo(0,-1);c.fillStyle='#fdf0a629';c.fill();
      c.restore();
      if(detail&&len>6){c.save();c.translate(x,y);c.rotate(a);curve(0,1,width*.06,-len*.4,0,-len*.92,'#fbebac95',max(.45,len*.016));
        if(len>17)for(let i=1;i<5;i++){let Y=-len*.145*i;for(let k of [-1,1])curve(0,Y,width*.36*k,Y-.12*len,width*(.64-.077*i)*k,Y-.23*len,'#fae6a076',max(.34,len*.009))}
        c.restore()}
    }
    function tuft(x,y,h,alpha){
      c.save();c.translate(x,y);c.globalAlpha=alpha;
      for(let i=0;i<10;i++){
        const k=(r()-.5)*h*1.36,l=h*(.26+r()*.74);
        c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(k*.6,-l*.85,k,-l);
        c.quadraticCurveTo(k*.43,-l*.72,-1,0);c.fillStyle=pick([dark,light,colors[0],'#8e974d','#878448']);c.fill()
      }
      c.restore()
    }
    function meadow(top,near){
      const extra=near?57:18;
      field(top+5,grad(0,top,0,410,[light,'#8a7440','#493f32','#38362a']),6);
      for(let i=0;i<380;i++){
        let x=980*r(),y=top+6+r()*(407-top),k=(y-top)/110;
        dot(x,y,1+r()*(2+8*k),.8+3*r()*k,pick(['#4e3c299c','#382e226d','#f9dd9766','#ede1b455','#93644795']),r()-.5);
      }
      for(let i=0;i<170;i++){
        let x=980*r(),y=top+14+r()*60;
        if(abs(x-425)<120)continue;
        tuft(x,y,8+r()*extra,.4+r()*.6)
      }
      const rich=['#894526','#b05b2f','#c88540','#a89a51','#cb8536','#736738'];
      for(let i=0;i<42;i++){
        const x=r()*980,y=top+15+(386-top)*r();
        if(abs(x-422)<70)continue;
        leaf(x,y,PI*(r()>.5?.54:-.52)+.7*(r()-.5),12+extra*r(),8+.34*extra*r(),pick(rich))
      }
    }
    function seedBody(x,y,k){
      c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.29);
      dot(0,7,51,34,'#4f361e6b');
      c.beginPath();c.moveTo(-50,2);c.bezierCurveTo(-51,-24,-24,-42,0,-41);c.bezierCurveTo(36,-42,54,-25,50,2);c.bezierCurveTo(44,28,27,37,-6,36);c.bezierCurveTo(-23,35,-44,27,-50,2);c.closePath();
      c.fillStyle=grad(21,-35,-24,39,['#fffde4','#eee6c6','#dcc9a1','#b69b72','#7b613e']);c.fill();
      c.save();c.clip();
      for(let i=0;i<410;i++){
        let X=r()*102-51,Y=r()*85-44,j=r()*1.5+.15;
        dot(X,Y,j,j*.68,i%2?'#76633f27':'#fffde36e')
      }
      c.restore();
      curve(-36,-22,-6,-47,31,-33,'#fffde582',2.3);
      curve(-50,2,-36,11,-25,9,'#98734a',1.5);
      dot(-38,3,6,2.5,'#956e49',.2);dot(-38,3,3.5,1.6,'#473728',.2);
      if(v.phase>.66||v.root>0){line(-41,3,-23,-3,bark,1.5);line(-23,-3,-18,-12,bark,1.1);line(-23,-3,-8,-5,bark,.6)}
      c.restore()
    }
    function soilPlate(){
      const floor=89;
      field(floor,grad(0,83,0,410,['#78543d','#90623d','#6e4638','#4c362b']),5);
      for(let j=0;j<3;j++)field(162+j*68,['#916a454a','#53261f31','#44302430'][j],15);
      for(let i=0;i<1900;i++){
        let x=r()*980,y=floor+10+r()*316,k=r()**4*5+.6;
        dot(x,y,k,k*(.5+r()*.42),pick(['#4c301a55','#dfaf675c','#edc99740','#46352782','#9f7a5342']),r()*2)
      }
      for(let i=0;i<130;i++)tuft(r()*980,88+r()*14,8+r()*32,.7);
      for(let i=0;i<150;i++){
        const y=106+r()*280,wet=y<210?v.top/35:v.lower/120;
        if(r()>wet)continue;
        let x=980*r();curve(x,y,x-2,y+3,x-1,y+8,'#bbe4de4a',1.8)
      }
      if(isSeed)seedBody(427,113,.52);
      else if(v.height<4&&v.stage==='tree'){
        const tip=58-v.height*8;
        seedBody(427,113,.52);
        curve(411,128,439,87,423,tip,'#385a24',5);
        curve(412,128,440,87,424,tip,'#c0d782',1.5);
        leaf(423,tip,-1.19,26,12,'#3e7033');leaf(423,tip,1.07,29,13,'#638a39')
      }else{
        curve(411,128,428,89,426,66,'#e9bf85',clamp(2+v.root*.31,2,27));
        curve(426,95,425,56,418,0,bark,clamp(v.height/9,2,39));
        curve(428,95,428,56,421,0,'#ddb26a',clamp(v.height/56,1,6))
      }
      const depth=reference?.rootScale||clamp(228/max(8,v.root),2,32);
      out.camera={rootScale:depth};
      const base=128;
      // Depth ruler stays tied to centimetres even in a paired, locked view.
      const step=depth>17?2:depth>8?5:depth>4?10:20;
      const axis=568;
      line(axis,base,axis,base+228,'#fff3d67a',1);
      c.fillStyle='#fff3d6';c.font='13px system-ui';c.textAlign='left';
      for(let j=0;j*step*depth<=229;j++){
        const y=base+j*step*depth;
        line(axis-6,y,axis+3,y,'#fff3d6af',1);
        c.fillText(j===0?'0 cm':String(j*step),axis+8,y+4)
      }
      if(v.root>0){
        const scale=reference?.rootScale||clamp(228/max(8,v.root),2,32),length=min(253,v.root*scale),from=base;
        let x=411,y=from;
        for(let i=1;i<=30;i++){
          let X=x+sin(i*1.35+3)*length*.018,Y=from+length*i/30;
          const width=(1-i/33)*clamp(1.6+v.root*.27,1,22);
          line(x,y,X,Y,'#ebc68b',width);line(x-width*.23,y,X-width*.23,Y,'#fff3c9',width*.27);
          if(!isSeed&&i%2===0){let side=i%4===0?1:-1,L=(.26+.57*r())*(1-i/38)*length;
            curve(X,Y,X+side*L*.6,Y-5,X+side*L,Y+L*.32,'#efcf9e',max(1,width*.31));
            for(let j=0;j<8;j++){let k=j/9,x1=X+side*L*(1.2*k-.2*k*k),y1=Y-10*k*(1-k)+L*.32*k*k;
              curve(x1,y1,x1+side*L*.13,y1+L*.09,x1+side*L*.12,y1+L*(.09+r()*.19),'#f0c993',1.1)}
          }
          x=X;y=Y
        }
      }
    }
    c.setTransform(c.canvas.width/980,0,0,c.canvas.height/410,0,0);c.lineCap='round';c.lineJoin='round';
    c.fillStyle='#a5bcba';c.fillRect(0,0,980,410);if(bg)c.drawImage(bg,0,0,980,410);
    if(soil)soilPlate();
    else if(isSeed){
      const k=close?2.46:1,x=423,y=close?244:304;
      meadow(close?249:293,true);
      dot(x,y+29*k,79*k,9*k,'#382b2091',.03);dot(x,y+29*k,52*k,7*k,'#322617bd');
      for(let i=0;i<16;i++){
        let side=i%2?1:-1,X=x+side*(70+r()*160),Y=346+r()*70;
        if(close&&abs(X-x)<150)continue;
        let L=65+121*r();
        curve(X,Y,X+(r()-.5)*32,Y-L*.8,X+side*L*.28,Y-L,pick([dark,'#687034','#999653']),2);
        for(let j=2;j<7;j++){
          const t=j/7;
          leaf(X+side*L*.28*t*t,Y-L*(1.6*t-.6*t*t),side*(j%2?.86:-.59),13+16*r(),6+11*r(),pick([light,'#6b7c37','#8b8f44','#abb359']))
        }
      }
      if(v.root>0)curve(x-35*k,y+12*k,x-44*k,y+48*k,x-22*k,y+min(118,36*k+19*v.root),'#f0d7a9',3*k);
      seedBody(x,y,k);
      for(let i=0;i<20;i++)tuft(x-140+r()*295,y+33*k+r()*26,10+21*r(),.93);
      leaf(x-58*k,y+43*k,-1.21,91,34,'#b36629');leaf(x+53*k,y+45*k,1.31,71,33,'#a58843');
      if(v.stage==='dead'){c.fillStyle='#51473344';c.fillRect(0,0,980,410)}
    }else {
      const bs=v.branches,treeX=425,treeY=352,chosen=bs.find(b=>b.i===selected)||bs[bs.length-1];
      const h=max(v.height,9),spread=Math.max(12,...bs.map(b=>abs(b.x)));
      const scale=reference?.scale || (close?clamp(160/max(4,chosen.len),2.8,26):Math.min(7.6,299/h,301/spread));
      const dx=reference?.dx??(close?treeX-(chosen.x+chosen.x0)*scale/2:treeX),dy=reference?.dy??(close?203+(chosen.y+chosen.y0)*scale/2:treeY);
      out.camera={scale,dx,dy};
      const mass=new Float32Array(bs.length+1).fill(1);
      for(let i=bs.length-1;i>=0;i--){const u=bs[i];if(!u.off)mass[u.parent]+=mass[u.i]}
      const xy=(x,y)=>[dx+x*scale,dy-y*scale];
      if(v.stage==='tree'&&v.height<2&&!close){
        const dy=treeY-27-v.height*6;
        curve(treeX,treeY,treeX+5,treeY-12,treeX,dy,'#567330',3);
        leaf(treeX,dy,-1.13,16,8,'#3e7033');leaf(treeX,dy,1.07,18,8,'#638a39')
      }
      if(!close){dot(treeX,355,Math.min(190,h*scale*.56),10,'#1b301c35');if(v.seasons>1)for(let j=0;j<5;j++){
        curve(treeX,343,treeX+sin(j*2)*15,357,treeX+sin(j*2)*37,360,bark,3.5)
      }}
      const leaves=[];
      for(const b of bs){
        let [x,y]=xy(b.x0,b.y0),[X,Y]=xy(b.x,b.y);
        if(b.off){X=x+(X-x)*.2;Y=y+(Y-y)*.2}
        if(max(x,X)<-70||min(x,X)>1050||max(y,Y)<-90||min(y,Y)>500)continue;
        const R=rng(v.seed+b.i*1023),w=clamp(b.r*scale*(b.children?1.78:1.37)+Math.sqrt(mass[b.i])*.67,.84,40),m=(x+X)*.5+((R()-.5)*.14)*(y-Y),n=(y+Y)*.5+(R()-.5)*(x-X)*.13;
        curve(x,y,m,n,X,Y,bark,w);
        if(w>6){curve(x-w*.24,y,m-w*.25,n,X-w*.15,Y,'#2b211c7c',w*.21);
          curve(x+w*.08,y,m+w*.11,n,X+w*.20,Y,'#fdde9533',w*.11)}
        if(w>3)curve(x+w*.23,y,m+w*.25,n,X+w*.17,Y,'#ebc18370',w*.23);
        if(b.off){dot(X,Y,w*.57,w*.4,'#edbf87');continue}
        if(X>0&&Y>0&&X<980&&Y<410)out.points.push({x:X,y:Y,i:b.i,fromX:x,fromY:y});
        if(b.children===0)dot(X,Y,1.58,2.45,'#63361e',b.angle);
        for(let i=0;i<b.n;i++){
          const k=(i+.8)/b.n,px=x*(1-k)**2+2*m*(1-k)*k+X*k*k,py=y*(1-k)**2+2*n*(1-k)*k+Y*k*k,
          a=b.angle+(i%2?1:-1)*(.53+1.34*R()),l=(.72+R()*.53)*clamp(scale*5.4,10.6,close?72:47),
          spot=R(),col=(spot<v.red?palette[2]:s===2||s===3?palette[1]:colors)[min(6,Math.floor(R()*5+2*b.light))];
          const xp=px+sin(a)*l*.46,yp=py-cos(a)*l*.46;
          leaves.push({xp,yp,a,l,col,px,py});
          if(xp>274&&xp<567&&yp>84&&yp<298&&(!out.honey||R()<.014))out.honey={x:xp,y:yp};
          if(out.glints.length<20&&spot<.12)out.glints.push([xp,yp])
        }
      }
      for(const e of leaves){
        line(e.px,e.py,e.xp,e.yp,'#776b36',Math.max(.5,e.l*.028));leaf(e.xp,e.yp,e.a,e.l,.55*e.l,e.col)
      }
      const pts=bs.filter(b=>b.children===0&&!b.off&&b.len>1);
      if(pts.length){
        for(let i=0;i<Math.min(180,v.seeds+v.flowers+v.fruit);i++){
          let b=pts[(i*37+1)%pts.length],[x,y]=xy(b.x,b.y);
          const size=clamp(scale*1.63,1.7,7);
          if(v.flowers){line(x,y,x+4,y-19,'#b4a444',1.1);for(let n=0;n<8;n++)dot(x+n*.5+sin(n*3.8)*1.7,y-n*2.49,size*.66,size*.71,'#efda76')}
          else {let xx=x+sin(i*2.31)*9,yy=y+5+cos(i)*4;
            line(x,y,xx,yy,bark,1.1);dot(xx,yy,size+1,size+.7,'#4e3922');dot(xx-.56,yy-.5,size,size,v.seeds?'#fff5da':'#88944b')}
        }
      }
      if(v.moss>.12&&!close){
        const R=rng(v.seed+153);
        for(let i=0;i<50*v.moss;i++)dot(treeX-6+R()*9,treeY-3-R()*34,2.6+R()*3,1+R()*2,R()>.4?'#849242':'#5e742c',R()*2);
      }
      const host=bs.find(b=>b.i===v.perch&&!b.off)||bs.find(b=>b.x*scale>90&&b.y*scale>54&&!b.off)||chosen;
      if(v.visitor&&['食叶幼虫','访花蜂'].includes(v.visitor)){
        const [x,y]=xy(host.x,host.y);
        if(v.visitor==='访花蜂'){
          out.perch={x:x+8,y:y-4};
          c.save();c.translate(x+8,y-18);c.rotate(.25);
          dot(-3,-5,7,4,'#edffffda',.58);dot(4,-5,6,4,'#edffffbd',-.57);
          dot(0,0,8,4.7,'#eeae28');line(-2,-4,-3,4,'#5c3b28',2.3);line(3,-3,2,4,'#5c3b28',2);
          dot(-7,0,3.7,3.5,'#493826');dot(-8,-1,1,1,'#f6edb5');c.restore()
        }else{
          out.perch={x,y:y+10};
          for(let i=0;i<6;i++){const dx=x+i*3-8,dy=y-4-Math.sin(i*.75)*4;
           dot(dx,dy,3.1,3.1,'#414a22');dot(dx,dy-.4,2.8,2.6,i===5?'#bf7038':'#d3dd67');dot(dx,dy-1,1,1,i===5?'#28180e':'#568a37')}
        }
      }else if(v.visitor&&!close){
        const tree=host;
        const [x,y]=xy(tree.x,tree.y);out.perch={x,y};c.save();c.translate(x,y);
        line(-6,-10,-8,0,bark,1.35);line(1,-11,2,-1,bark,1.35);
        line(4,-13,29,-4,'#3d4540',6);dot(0,-15,16,9,v.visitor==='白头鹎'?'#eee5cc':'#302f2c',.3);
        dot(3,-17,14,5.6,'#525940',.28);dot(-12,-25,8,7,'#282d28');
        if(v.visitor==='白头鹎')dot(-9,-26,3.6,5.6,'#f8f4e5');
        line(-18,-25,-26,-23,v.visitor==='白头鹎'?bark:'#ccb16c',2);dot(-15,-26,1,1,'#fef4de');c.restore()
      }
      if(selected){const b=out.points.find(p=>p.i===selected);if(b){c.strokeStyle='#fffce3';c.lineWidth=2;c.beginPath();c.arc(b.x,b.y,11,0,TAU);c.stroke();dot(b.x,b.y,4,4,'#e39d31')}}
      if(!close&&v.red>0)for(let i=0;i<70*(1-v.leaf);i++)leaf(236+r()*438,357+r()*46,(r()-.5)*PI,8+r()*9,5+r()*4,pick(palette[2]));
    }
    let hr=Yimu.cal(v.at).hour;
    const dayH=12+2*Math.sin((day-81)/365*TAU);
    out.night=hr<Math.ceil(12-dayH/2)||hr>=Math.ceil(12+dayH/2);
    if(out.night&&!soil){c.fillStyle='#0018359b';c.fillRect(0,0,980,410);
      for(let i=0;i<90;i++){let x=r()*980,y=r()*125;if(x<200||x>690||isSeed)dot(x,y,r()*.72+.24,r()*.72+.24,'#fff4cead')}
      dot(766,104,30,30,'#edeacc');dot(819,198,5,5,'#ffe59f')
    }else if(climate?.cloud>68&&!soil){c.fillStyle='#45657728';c.fillRect(0,0,980,410)}
    return out
  }
  function motion(c,data,t,weather,flash){
    c.setTransform(c.canvas.width/980,0,0,c.canvas.height/410,0,0);c.clearRect(0,0,980,410);
    if(!data)return;
    const dot=(x,y,a,b,f)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fillStyle=f;c.fill()};
    if(data.soil){
      for(let i=0;i<23;i++){let y=104+(t*4+i*183.3)%287;dot((i*321.41)%980,y,1.25,3,'rgba(212,232,216,'+(.16+.13*Math.sin(t+i))+')')}
      return
    }
    if(flash>0||data.night){
      const q=1.2+.4*sin(t*.8),g=c.createLinearGradient(819,198,535,198);
      g.addColorStop(0,'#fff8bd99');g.addColorStop(1,'#fff8bd00');c.fillStyle=g;c.beginPath();c.moveTo(819,198);c.lineTo(524,186-34*q);c.lineTo(524,218-34*q);c.fill();
      dot(819,198,4,4,'#ffed96')
    }
    for(let i=0;i<47;i++){
      let x=(i*293.67+t*(2+i%3))%980,y=19+(i*61.77)%256+8*sin(t*.54+i);
      let a=(.54+.46*cos(i+t*1.44));
      dot(x,y,.55+a,.55+a,'rgba(255,246,190,'+(a*.86)+')')
    }
    for(let i=0;i<25;i++){
      c.fillStyle='rgba(255,249,205,'+(.13+.13*sin(i*1.4+t*1.6))+')';c.fillRect(666+i*19.5%272,267+i*17.3%21,3+13*(.5+.5*sin(i+t)),1.55)
    }
    if(weather?.rainMM>.15){
      c.lineWidth=1;c.strokeStyle='#e7f3f688';c.beginPath();
      for(let i=0;i<min(250,40+weather.rainMM*12);i++){let x=(i*678+1950-(t*59)%980)%980,y=(i*65.33+t*345)%430-10;c.moveTo(x,y);c.lineTo(x-2,y+9)}c.stroke()
    }else if(data.season===2){
      for(let i=0;i<7;i++){
        let a=i+t*.89,x=100+i*111+48*sin(a),y=92+(i*92+t*14)%291;c.save();c.translate(x,y);c.rotate(a);
        dot(0,0,1.4+abs(2*sin(a)),5,'#a35427ac');c.restore()
      }
    }else if(!data.night&&data.season<2&&!data.perch&&data.glints.length>3){
      let x=424+sin(t*.45)*122+cos(t*.83)*49,y=189+sin(t*.93)*30+cos(t*.68)*27;
      if(data.glints.length>3){x=data.glints[1][0]+22*sin(t);y=data.glints[1][1]+12*cos(t*1.3)}
      dot(x,y,4,2.8,'#56361c');dot(x-1,y,1,2.7,'#d9a83e');dot(x+2,y-2,3.55,1+abs(2.6*sin(t*14)),'#fff9e0ca')
    }
  }
  return {sky,draw,motion,season}
})();
