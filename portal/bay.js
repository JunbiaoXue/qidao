/* Side view for a saved reef. Contents and positions follow the observation.
   Deliberately no live renderer, automatic population, touching, or feeding. */
window.BayPlate = (() => {
  'use strict';
  const {sin,cos,PI,abs,min,max} = Math, TAU = PI*2;
  const shapes = new Map();
  function shape(d) {
    if (!shapes.has(d)) shapes.set(d, new Path2D(d));
    return shapes.get(d);
  }
  function draw(c, image, shot, close=false) {
    const {scene:s,tick}=shot;
    const t=(s.tick??tick)/15;
    const poly=(d,f,b,w=1)=>{
      const p=shape(d);
      if(f){c.fillStyle=f;c.fill(p)}
      if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke(p)}
      return p;
    };
    const oval=(x,y,w,h,f,rot=0)=>{
      c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,rot,0,TAU);c.fill();
    };
    function line(x,y,m,n,u,v,col,w) {
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(m,n,u,v);
      c.strokeStyle=col;c.lineWidth=w;c.stroke();
    }
    function grad(y,h,...colors) {
      const g=c.createLinearGradient(0,y,0,h);
      colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
    }
    function glow(x,y,w,f) {
      const g=c.createRadialGradient(x,y,0,x,y,w);
      g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');oval(x,y,w,w,g);
    }
    function eye(x,y,r) {
      oval(x,y,r*1.4,r*1.4,'#fbeabc');
      oval(x+.35,y,r,r,'#061728');
      oval(x+r*.35,y-r*.33,r*.43,r*.43,'#f6ffff');
    }
    function fish(k) {
      // Heads face right. The long bill, trailing pennant, eyespot, caudal
      // spine and paired white saddles remain distinguishable at small sizes.
      const slim=k>=5, tall=k===0||k===3||k===4,
        h=[25,21,18,27,25,13,15,9.6][k];
      const col=['#ff9b30','#216eed','#ff7420','#ffc640','#ffd32d','#ef8170','#5dd4cb','#55c1ec'][k];
      const fin=['#ffbf54cf','#ffe219','#ff6c1b','#101d34','#f7dc39','#ee916bda','#6bbfd3bc','#fede57dd'][k];
      c.save();c.scale(1,h/20);
      if(k===2) {
        poly('M-29 -4Q-49 -20 -50 0Q-49 20 -29 4Z',fin,'#24252b',2.7);
        poly('M-26 -4Q-51 -20 -31 -23L7 -22 19 -11M-19 12Q-25 28 5 21L14 12',col,'#282427',2.8);
      } else {
        poly(slim?'M-29 -3Q-44 -8 -52 -22L-46 0 -52 22Q-44 8 -29 3Z':'M-23 -5Q-44 -8 -51 -17L-48 0 -51 17Q-44 8 -23 5Z',fin,k===1?'#142b38':'#fff7bb61',1);
        if(!slim)for(let j=-2;j<=2;j++)line(-47,j*5,-42,j*3,-28,j*.9,'#ffffe047',.9);
        if(tall||k===1) {
          poly('M-22 -9Q-31 -22 -11 -24Q9 -25 20 -11L0 -3ZM-25 5Q-29 26 5 23L19 14Z',grad(-28,-4,fin,col),'#fffece55',1);
          if(k===3)poly('M2 -17Q0 -40 -51 -48Q-20 -47 -9 -44Q13 -38 18 -13Z','#f7ffff');
          for(let j=-5;j<6;j++)line(j*4,-20+abs(j)*.8,j*3,-14,j*3,-10,'#fff8e76d',.75);
        }else poly('M-20 -9L-10 -23 13 -15L18 7 -19 20 -12 10Z',col+'ad');
      }
      const d=tall?'M-34 -3C-14 -6 -29 -22 -3 -21C20 -21 23 -5 43 1Q26 4 20 12C-9 32 -20 9 -24 7L-34 3Z':
        'M-35 -3C-23 -10 -14 -23 7 -19C21 -17 33 -11 42 0Q27 20 4 19C-15 19 -20 8 -35 3Z';
      c.save();c.clip(poly(d,grad(-19,18,col,col,k===5?'#ffc694':'#e9faff')));
      if(k===0){
        c.fillStyle='#fcf9e7';c.fillRect(-36,-23,82,46);
        for(let j=-2;j<=2;j++){
          line(j*15-6,-26,j*15+10,-7,j*15+6,27,'#342c26',8);
          line(j*15-6,-26,j*15+10,-7,j*15+6,27,col,6.5);
        }
        eye(-13,-15,4.8);
      }else if(k===1) {
        poly('M-36 -4Q-12 -27 24 -16Q-18 -17 12 -1Q-8 0 -26 13L-36 6Z','#0b1e37');
        oval(-7,-6,10,4.9,col,-.1);
        poly('M-34 -4L-21 0 -34 4Z',fin);
      }else if(k===2) {
        for(let j=-1;j<=1;j++){
          const x=j===-1?-27:j?20:-4;
          line(x,-20,x+9,-3,x-1,24,'#1e2630',j?8:12);
          line(x,-20,x+9,-3,x-1,24,'#fffef6',j?5.5:9);
        }
        oval(-4,-2,7,4,'#fffdf6');
      }else if(k===3) {
        c.fillStyle='#fffbea';c.fillRect(-36,-23,82,46);
        line(-25,-22,-12,-1,-14,25,'#0a1d29',10);
        line(7,-25,23,-3,9,23,'#0a1725',14);
        line(-9,-25,6,6,-5,23,col,9);
        poly('M27 -4L37 -6 42 8 25 5Z',col);
        oval(41,2,6,3,'#152433');
      }else if(k===4) {
        c.fillStyle=grad(-20,19,'#ffe870','#ffdd10','#eb9c0d');c.fillRect(-36,-23,82,46);
        oval(-22,1,5,1.5,'#fff6bf',-.07);
      }else if(k===7)poly('M-40 -4L-34 -22 29 -28 42 -4 23 -9Z','#ffdd5c');
      else if(k===5)line(13,-9,20,-1,34,3,'#d34d9c',2);
      c.fillStyle=grad(-22,23,'#fff5aa82','#d2eeff32','#045e7700','#094c7139','#0d426c7b');
      c.fillRect(-36,-23,82,46);
      if(!slim)for(let j=-4;j<4;j++)for(let i=-4;i<4;i++){
        const x=i*5,y=j*4.5+(i%2)*2;
        line(x+1,y-2,x-2,y,x+1,y+2,'#ffffff35',.5);
      }
      c.restore();
      poly('M13 -1Q5 -6 -5 6Q4 8 13 1Z',k===2?'#ff9b30cc':col+'98','#fffef082',.8);
      eye(tall?20:28,-5,slim?3.2:3.45);
      c.restore();
    }
    function resident(a){
      const {k,seed}=a;
      if(k<=7)return fish(k);
      if(k===8){
        for(let i=0;i<10;i++)line(-33+i*7,-4,-29+i*7+14*cos(i+seed),32,7*sin(i)-16+3*i,57+19*sin(i*5),'#d9ecff88',.77);
        poly('M-42 0C-40 -55 40 -55 42 0Q34 -8 25 0Q15 -8 7 0Q0 -7 -7 0Q-15 -8 -25 0Q-34 -8 -42 0Z',grad(-43,0,'#f3fdffd9','#c9abff73','#c4ddff99'),'#f8ffffd7',1.4);
        for(let j=0;j<4;j++)oval(11*cos(j*PI/2),-19+6*sin(j*PI/2),8,3.4,'#ffbcecaa',j*PI/2);
      }else if(k===9){
        poly('M-30 0Q-45 1 -50 8L-32 6M-25 1Q-39 17 -42 26Q-31 24 -17 5M8 4Q28 17 35 25Q34 4 20 0','#6f8d54');
        poly('M11 9Q26 8 39 -4Q48 -7 46 -12C42 -26 27 -19 25 -8L13 -5Z',grad(-23,4,'#a2b26d','#757e36','#efe6ba'));
        eye(38,-12,1.9);
        poly('M-38 8Q-29 -23 -8 -19Q11 -22 23 5Q3 14 -38 8Z',grad(-22,11,'#b99842','#6b7132','#3d4b39'),'#cab367',1.3);
        c.save();c.clip(shape('M-38 8Q-29 -23 -8 -19Q11 -22 23 5Q3 14 -38 8Z'));
        for(let j=-1;j<=1;j++)for(let i=-2;i<3;i++){
          c.save();c.translate(i*12.6+(j===0?0:6.3)-7,j*10.5-6);
          poly('M-6 3L-6 -3 0 -7 6 -3 6 3 0 7Z',null,'#252e24',.8);
          oval(1,-1,4,3,'#d69e5446');c.restore();
        }
        c.restore();
        poly('M19 1Q23 15 3 38Q7 11 11 3Z',grad(3,28,'#adac5d','#48654d'),'#c7b764',1);
        for(let j=0;j<7;j++)oval(14-j+.9*sin(j),5+j*3,1.8,1.2,'#dbcb8f');
      }else if(k===10) {
        line(-6,0,-30,8,-51,-5,'#285365',1.65);
        poly('M-24 0Q-1 -6 2 -23Q38 -6 40 0Q32 -3 23 5Q15 24 1 18Q-1 4 -24 0Z',grad(-23,21,'#244a64','#478592','#ccd3ab'));
        for(let i=0;i<16;i++)oval(14+sin(i*17)*13,cos(i*23)*7,1.26,1.26,'#4be5ff');
        eye(32,-1,1.25);
      }else if(k===11) {
        poly('M-6 38C-28 8 6 3 -6 -15C-27 -35 5 -55 14 -32L30 -26 28 -20 7 -22Q23 5 -2 15Q-13 26 -6 38Z',grad(-43,38,'#fff598','#f99f17','#bb6813'));
        line(-7,36,18,46,10,28,'#e29925',6);
        for(let i=0;i<10;i++)oval(5*sin(i*.5),5*i-30,3,1,'#ffefa5');
        eye(7,-33,2.8);
      }else if(k===12) {
        for(let i=0;i<7;i++){
          const x=(i-3)*14;
          line(0,4,x*.35,31,x,18+6*cos(i),'#d45737',8);
          line(1,3,x*.35,27,x,17+6*cos(i),'#ffaf77',2);
        }
        oval(0,-8,18,24,grad(-31,10,'#ff9656','#b34320'));
        for(let i=0;i<22;i++)oval(13*sin(i*2.7),-9+13*cos(i),.96,1.4,'#ffd1a3');
        for(const j of [-1,1])eye(j*12,-2,3.5);
      }else if(k===13) {
        for(let j=0;j<8;j++)line(-22+6*j,-1,-28+6*j,10,-29+6*j,19,'#fac3a5',1.5);
        line(-40,9,-9,-20,29,-2,'#ff573e',12);
        line(-39,5,-8,-24,28,-5,'#fff8d6',3);
        for(let j=0;j<3;j++)line(23,-4,43,-39+13*j,72,-7+8*j,'#fff6d7',1.1);
        eye(26,-4,2.4);
      }else if(k===14) {
        for(let i=0;i<5;i++)line(2,3,-11+i*7,9,-18+i*11,16,'#bb6637',4.6);
        oval(-9,-6,27,22,grad(-28,17,'#fad4b2','#be7546','#702f20'),.25);
        for(let r=1;r<26;r+=4)line(-11-r*.64,-6+r*.6,-11-r,-6-r,-10+r,-6-r*.28,'#fff1bd70',1.9);
        oval(16,1,14,10,'#eb7024');eye(21,-6,3.3);
      }else if(k===15) {
        for(let j=0;j<5;j++){
          c.rotate(TAU/5);
          poly('M-16 4L-5 -32Q1 -63 8 -28L16 5Z',grad(-43,-1,'#ffc672','#f56c31','#d8400e'));
          for(let i=0;i<6;i++)oval(3*sin(i*5),-11-5*i,1.5,1.6,'#ffd39e');
        }
      }else if(k===16){
        oval(0,3,38,13,'#b77264');
        for(let i=0;i<35;i++){
          const x=36*sin(i*17),y=-16-13*cos(i*3.5)-.14*(34-abs(x));
          const ink=seed>.5?'#50ad96':'#eb8970';
          line(x*.76,1,x*.5,-16,x,y,ink,5);
          oval(x,y,3.4,4,grad(y-4,y+3,'#ffeba2',ink));
        }
      }else{
        for(let i=1;i<=19;i++){
          const x=sin(6*i)*49,y=cos(i*11)*10;
          glow(x,y,7,'#94f5f6af');oval(x,y,1.6,1.6,'#efffff');
        }
      }
    }
    function pose(a){
      c.save();c.translate(a.x,a.y);const dir=cos(a.a)>=0?1:-1;
      if(![8,12,15,16,17].includes(a.k)){
        c.scale(dir,1);c.rotate(a.pitch||0)
      }
      const size=a.L/100;
      c.scale(size*(a.k<8?.36+.64*abs(cos(a.a)):1),size);
      c.globalAlpha=min(1,max(.43,.9+a.z/520));
      resident(a);c.restore();
    }
    c.save();c.lineJoin='round';c.lineCap='round';
    const focus=s.young?.[0]||s.nests?.[0]||s.animals?.find(a=>a.k===2)||{x:800,y:480};
    const z=close?2.25:1;
    c.scale(z,z);
    c.translate(-max(0,min(1600-1600/z,focus.x-800/z)),-max(0,min(900-900/z,focus.y-450/z-38)));
    c.drawImage(image,0,0,1600,900);
    const night=s.light.stage==='夜间', shade=night?.52:.17*max(0,1-(s.light.height||0));
    c.fillStyle='rgba(6,18,55,'+shade+')';c.fillRect(0,0,1600,900);
    for(const a of [...s.animals||[]].sort((a,b)=>a.z-b.z))pose(a);
    for(const a of s.nests||[]){
      if(a.laid>s.at/1000)continue;
      for(let j=0;j<a.count;j++){
        const x=a.x+(j-(a.count-1)/2)*13.4,y=a.y-4+2*j;
        oval(x,y,6.4,7.7,'#ebe9b6b2');oval(x,y+1,4.1,5.8,'#ffc467');oval(x-2,y-1,2,2,'#fffffc');
      }
    }
    for(const a of s.young||[]){
      const now=s.at/1000,unit=x=>max(0,min(1,x));
      const g=.23+.31*unit((now-a.born)/(a.grown-a.born))+.46*unit((now-a.grown)/max(1,(a.mature||now)-a.grown));
      const p=a.id*2.399963%TAU, v=t*(.265+.043*sin(p))+p,
        wave=v*3.31+p, u=v+.134*sin(wave)+.045*sin(2*wave);
      const x=a.x+(45+118*g)*sin(u)+8.2*sin(v*1.84+p);
      const y=a.y-35-51*g+(14+35*g)*cos(.73*v+p)+8*sin(1.52*u);
      pose({...a,L:88*g,x,y,z:290,a:cos(u)>0?0:PI});
    }
    if(night){
      c.fillStyle='#061e522b';c.fillRect(0,0,1600,900);
      glow(532,33,760,'#b5ebfc31');
    }
    for(let j=1;j<=165;j++){
      const x=790+sin(j*43.17)*802,y=(911*j+14*sin(j*13.8)+930)%900;
      oval(x,y,.56+j%5*.28,.56+j%5*.28,'#ddffff73');
    }
    c.restore();
  }
  return {draw};
})();
