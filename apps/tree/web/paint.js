/* Static plate and a separate, light motion layer. Tree geometry comes from the recorded shoots. */
window.YimuPaint=(()=>{
  const {sin,cos,PI,min,max,abs}=Math,TAU=PI*2;
  const skies=new Map();
  const palette=[['#517039','#719939','#96b451','#98ac45','#c1c96f','#e0c468','#b76a3d'],['#174536','#225438','#306a42','#447d43','#628f42','#83a453','#a8bc60'],['#772c21','#a4311c','#b74820','#cf5125','#da6827','#e6892b','#efae49'],['#7e4227','#985a34','#bb7845','#d3a665','#be8e4b','#cfaa72','#a58150']];
  const season=v=>{let m=Yimu.cal(v.at).m;return m===12||m<3?3:m<6?0:m<9?1:2};
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  function night(v){
    const {hour,doy}=Yimu.cal(v.at),span=12+2*sin((doy-81)/365*TAU);
    return hour<Math.ceil(12-span/2)||hour>=Math.ceil(12+span/2)
  }
  function sky(s,evening=false){
    const key=s+4*Number(evening);
    let plate=skies.get(key);
    if(!plate){plate=window.hillArt(s,evening);plate.evening=evening}
    skies.delete(key);skies.set(key,plate);
    if(skies.size>3)skies.delete(skies.keys().next().value);
    return plate
  }
  const soft=new WeakMap();
  function unfocused(bg){
    if(!soft.has(bg)){
      const im=document.createElement('canvas');im.width=392;im.height=164;
      const b=im.getContext('2d');b.filter='blur(4px)';b.drawImage(bg,-9,-5,410,174);
      b.filter='none';
      const r=rng(8921);
      for(let i=0;i<160;i++){
        const x=392*r(),y=164*r(),a=1+r()**2*11;
        b.fillStyle=i%3?'#fff5b932':'#fff7e619';b.globalAlpha=.24+r()*.4;
        b.beginPath();b.arc(x,y,a,0,TAU);b.fill()
      }
      soft.set(bg,im)
    }
    return soft.get(bg)
  }
  function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
  function draw(c,v,angle,selected,climate,bg,reference){
    const s=season(v),colors=palette[s],dark=['#3e5733','#244734','#623825','#4c4b3f'][s],light=['#c3cf7b','#afd485','#e7ae57','#d4c396'][s],bark=['#523a26','#493825','#502f23','#43372c'][s];
    const isSeed=!v.branches.length,soil=angle==='soil',close=angle==='close';
    const out={soil,close,isSeed,red:v.red,night:bg?.evening??night(v),season:s,points:[],glints:[],honey:null,perch:null};

    const dot=(x,y,a,b,f,rot=0)=>{c.beginPath();c.ellipse(x,y,a,b,rot,0,TAU);c.fillStyle=f;c.fill()};
    const line=(x,y,X,Y,col,w=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
    function curve(x,y,m,n,X,Y,col,w=1){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(m,n,X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
    function grad(x,y,X,Y,stops){let g=c.createLinearGradient(x,y,X,Y);stops.forEach((color,i)=>g.addColorStop(i/(stops.length-1),color));return g}
    function leaf(x,y,a,len,width,color,detail=true){
      c.save();c.translate(x,y);c.rotate(a);c.scale(width,len);
      c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-.3,-.08,-.65,-.3,-.87,-.45);c.quadraticCurveTo(-.45,-.77,-.16,-.85);c.lineTo(0,-1.05);c.lineTo(.11,-.86);c.quadraticCurveTo(.51,-.73,.84,-.38);c.quadraticCurveTo(.6,-.16,0,0);c.fillStyle=color;c.fill();
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.44,-.12,.84,-.38);c.quadraticCurveTo(.47,-.74,.08,-.86);c.lineTo(0,-1);c.fillStyle='#fdf0a629';c.fill();
      c.restore();
      if(detail&&len>6){c.save();c.translate(x,y);c.rotate(a);curve(0,1,width*.06,-len*.4,0,-len*.92,'#fbebac95',max(.45,len*.016));
        if(len>17)for(let i=1;i<5;i++){let Y=-len*.145*i;for(let k of [-1,1])curve(0,Y,width*.36*k,Y-.12*len,width*(.64-.077*i)*k,Y-.23*len,'#fae6a076',max(.34,len*.009))}
        c.restore()}
    }
    const seedBody=(x,y,k)=>window.YimuShore.seed(c,v,x,y,k,rng);
    c.setTransform(c.canvas.width/980,0,0,c.canvas.height/410,0,0);
    c.lineCap=c.lineJoin='round';c.globalAlpha=1;
    c.fillStyle='#a5bcba';c.fillRect(0,0,980,410);
    if(bg)c.drawImage(close?unfocused(bg):bg,0,0,980,410);
    if(soil)window.YimuRoots(c,v,{out,s,reference,rng,leaf,seedBody,curve,dot,line,grad,clamp,isSeed});
    else if(isSeed){
      window.YimuShore.surface(c,v,close,s,rng,out.night);
      if(v.stage==='dead'){c.fillStyle='#51473344';c.fillRect(0,0,980,410)}
    }else{
      const {bs,chosen,scale,xy}=window.YimuCrown(c,v,{out,s,colors,bark,close,reference,selected,rng,leaf,curve,dot,line,grad,clamp});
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
        const [x,y]=xy(host.x,host.y),white=v.visitor==='白头鹎';
        out.perch={x,y};c.save();c.translate(x,y);
        const k=clamp(scale*.9,.76,1.12);c.scale(k,k);
        const feather=(x,y,X,Y,w,body,rim)=>{
          const a=Math.atan2(Y-y,X-x),l=Math.hypot(X-x,Y-y);
          c.save();c.translate(x,y);c.rotate(a);
          c.fillStyle=grad(0,-w,0,w,[rim,body,'#182324']);
          c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.38,-w*1.47,l,-w*.26);
          c.quadraticCurveTo(l*1.08,0,l,.36*w);c.quadraticCurveTo(l*.39,w,0,0);c.fill();
          curve(0,0,l*.48,-w*.24,l-.4,0,'#c9bb944c',.34);c.restore()
        };
        for(let j=0;j<2;j++){
          const u=-5+7*j;
          line(u-1,-9,u+2,-4,'#442f22',1.4);line(u+2,-4,u,0,'#49362d',1.12);
          curve(u-3,1,u-2,-2,u+3,.38,'#624838',1.15)
        }
        for(let j=0;j<4;j++)feather(3,-13,30+j*1.1,-6+j*1.64,2,'#323732','#696848');
        dot(-1,-15,13,8.4,grad(-7,-24,-6,-6,white?['#52512a','#8c8b5e','#d6d1b2','#e3dfce','#827e63']:['#171c20','#212724','#3c403d','#1d2224']),.35);
        dot(-10,-21,7.4,8.6,white?'#dbd7c5':'#313333',-.44);
        for(let j=0;j<8;j++)feather(-8,-21+j*.57,15+j*.67,-13+j*.92,3.25,white?'#515335':'#2b3030',white?'#898946':'#53544c');
        dot(-2,-19,8.5,4.4,grad(0,-25,0,-14,white?['#878347','#58603a','#3e432c']:['#323632','#202523','#2a2925']),.39);
        for(let j=0;j<28;j++)curve(-8+j%7*1.6,-21+Math.floor(j/7)*1.38,-6+j%7*1.6,-20+Math.floor(j/7)*1.38,-5+j%7*1.6,-18+Math.floor(j/7)*1.38,'#d2c47839',.53);
        dot(-11.7,-24.9,7.3,6.86,grad(-10,-32,-12,-20,['#45463b','#171b19','#24231e']));
        if(white){
          curve(-14,-28.75,-8,-31,-6,-22.4,'#fff7db',2.9);
          dot(-9.1,-22,1.92,1.2,'#eee2c9',-.54);dot(-12,-18.5,3.7,2,'#efead5',.4)
        }
        c.fillStyle=white?'#2b2621':'#e3a338';c.beginPath();c.moveTo(-17,-26);c.lineTo(-26,-23.55);c.lineTo(-17,-22.72);c.fill();
        line(-24,-23.55,-17,-24.2,'#110e0d',.43);
        dot(-14,-25.1,1.47,1.45,white?'#9f9872':'#cf953c');dot(-14,-25.1,1.1,1.1,'#0c0e09');dot(-13.55,-25.5,.36,.36,'#fff');
        c.restore()
      }
      if(selected){const b=out.points.find(p=>p.i===selected);if(b){c.strokeStyle='#fffce3';c.lineWidth=2;c.beginPath();c.arc(b.x,b.y,11,0,TAU);c.stroke();dot(b.x,b.y,4,4,'#e39d31')}}
    }
    if(out.night&&!soil){
      c.fillStyle=grad(0,0,0,410,['#041a3200','#061e3707','#061a355c','#00132b8c']);c.fillRect(0,0,980,410)
    }else if(climate?.cloud>68&&!soil){c.fillStyle='#45657718';c.fillRect(0,0,980,410)}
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
    if(!data.close&&(flash>0||data.night)){
      const q=1.2+.4*sin(t*.8),g=c.createLinearGradient(819,198,535,198);
      g.addColorStop(0,'#fff8bd99');g.addColorStop(1,'#fff8bd00');c.fillStyle=g;c.beginPath();c.moveTo(819,198);c.lineTo(524,186-34*q);c.lineTo(524,218-34*q);c.fill();
      dot(819,198,4,4,'#ffed96')
    }
    // Reeds at the near edge bend in the same gust. Tips travel farther
    // than the base and settle a little after the leaf blades.
    if(!data.close&&!data.isSeed){
      c.lineCap='round';
      const wind=clamp((weather?.wind??8)/28,.14,1.4);
      const sway=wind*(sin(t*1.26)+.31*sin(t*2.6));
      for(let i=0;i<60;i++){
        const side=i%2?-1:1,h=22+55*(.5+.5*cos(i*8.86)),x=side===1?i*2.44:980-i*2.08;
        const X=x+(sin(i*1.35)*.3+.1*side+.12*sway+.03*cos(i+t*2))*h,Y=415-h;
        c.beginPath();c.moveTo(x-1.8,412);c.quadraticCurveTo(x,395-h*.48,X,Y);
        c.quadraticCurveTo(x+2,395-h*.48,x+1.8,412);
        c.fillStyle=data.night?'#0a1b20bb':data.season>=2?['#63401db2','#795326bd','#c79c47b3'][i%3]:['#142c1d9e','#3f592aaa','#848d4696'][i%3];c.fill();
        if(!(i%5)){
          c.beginPath();c.ellipse(X,Y,1.15,4.4,(X-x)/h+.11,0,TAU);
          c.fillStyle=data.night?'#82938a78':'#c49952b6';c.fill()
        }
      }
    }
    const dust=data.night?14:35;
    for(let i=0;i<dust;i++){
      const x=(i*293.67+t*(2+i%3))%980,y=(data.night?274:54)+(i*61.77)%(data.night?115:223)+8*sin(t*.54+i);
      const a=.49+.48*cos(i+t*1.44);
      if(data.night&&data.season===1)dot(x,y,3.6*a,3.6*a,'rgba(240,255,139,'+a*.15+')');
      dot(x,y,.26+a*.72,.31+a*.78,'rgba(255,246,190,'+a*.73+')')
    }
    if(!data.close)for(let i=0;i<31;i++){
      c.fillStyle='rgba(255,249,205,'+(.13+.13*sin(i*1.4+t*1.6))+')';c.fillRect(666+i*19.5%272,267+i*17.3%21,3+13*(.5+.5*sin(i+t)),.71)
    }
    if(weather?.rainMM>.15){
      c.lineWidth=1;c.strokeStyle='#e7f3f688';c.beginPath();
      for(let i=0;i<min(250,40+weather.rainMM*12);i++){let x=(i*678+1950-(t*59)%980)%980,y=(i*65.33+t*345)%430-10;c.moveTo(x,y);c.lineTo(x-2,y+9)}c.stroke()
    }else if(data.season===2&&data.red>.1&&!data.close){
      for(let i=0;i<7;i++){
        const a=i+t*1.27,x=237+i*57+39*sin(a*.56),y=112+(i*92+t*19)%265;
        c.save();c.translate(x,y);c.rotate(a+.27*cos(a*1.2));c.scale(.22+abs(.87*sin(a)),1);
        c.globalAlpha=clamp((y-112)/71)*clamp((377-y)/20);
        c.beginPath();c.moveTo(0,-5.5);c.quadraticCurveTo(-2.2,-3,-4,.65);c.quadraticCurveTo(-2,4.4,0,4.6);
        c.quadraticCurveTo(2,4.4,4,.65);c.quadraticCurveTo(2.2,-3,0,-5.5);
        c.fillStyle=['#b64b1f','#a73118','#e38f30'][i%3];c.fill();
        c.beginPath();c.moveTo(0,6);c.lineTo(0,-4.8);c.strokeStyle='#f7c170b8';c.lineWidth=.52;c.stroke();c.restore()
      }
    }else if(!data.night&&data.season<2&&!data.perch&&data.glints.length>3){
      let x=424+sin(t*.45)*122+cos(t*.83)*49,y=189+sin(t*.93)*30+cos(t*.68)*27;
      if(data.glints.length>3){x=data.glints[1][0]+22*sin(t);y=data.glints[1][1]+12*cos(t*1.3)}
      dot(x,y,4,2.8,'#56361c');dot(x-1,y,1,2.7,'#d9a83e');dot(x+2,y-2,3.55,1+abs(2.6*sin(t*14)),'#fff9e0ca')
    }
  }
  return {sky,draw,motion,season,night}
})();
