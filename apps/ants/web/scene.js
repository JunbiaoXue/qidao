/* 蚁境 · the cutaway is a camera over the simulation's 0–100 coordinates.
   Rendering and animation are local only; no agent state is changed here. */
(() => {
'use strict';
const W=1200,H=640,G=192,TAU=Math.PI*2,{cos,sin,abs,max,min,sqrt,pow}=Math;
const X=p=>p.x*12,Y=p=>p.y*6.4,clamp=(x,a=0,b=1)=>min(b,max(a,x));
const mix=(a,b,t)=>a+(b-a)*t;
const tween=(a,b,t)=>a+Math.atan2(sin(b-a),cos(b-a))*t;
function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
const limbo = new Map();
function shape(d) {
  if (typeof d!=='string') return d;
  let p=limbo.get(d);
  if(!p){p=new Path2D(d);limbo.set(d,p)}
  return p;
}
window.createScene=function createScene(el,onPick=()=>{},roleColors={},lensChanged=()=>{},describe=()=>{}) {
  const main=document.createElement('canvas');
  if(el){
   main.setAttribute('aria-label','蚁巢剖面，拖动平移，滚轮或双指缩放，点选蚂蚁与巢室');
  main.style.cssText='display:block;width:100%;height:100%;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;';
   el.replaceChildren(main)
  }
  const screen=main.getContext('2d',{alpha:false});
  let c=screen,view=null,w=1,h=1,dpr=1,right=0,bottom=0,dirty=true,raf=0,stopped=false;
  let t=0,prevFrame=0,mode='normal',selected=null,manual=false,skyTime=14;
  let colony=[], poses=new Map(),land=null,fieldKey='',groundTex=null,frameHits=[],hot=null;
  const reduced=!el||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cam={x:600,y:260,k:1},goal={...cam};
  const save=()=>c.save(),restore=()=>c.restore();
  function tr(x,y,k=1,a=0){save();c.translate(x,y);if(a)c.rotate(a);if(k!==1)c.scale(k,k)}
  function fill(p,col){c.fillStyle=col;c.fill(shape(p))}
  function line(p,col,width=.9){c.lineWidth=width;c.strokeStyle=col;c.stroke(shape(p))}
  function seg(col,width,...pts){
    c.beginPath();c.moveTo(pts[0],pts[1]);for(let k=2;k<pts.length;k+=2)c.lineTo(pts[k],pts[k+1]);
    c.strokeStyle=col;c.lineWidth=width;c.stroke();
  }
  function dot(x,y,a,b,col,angle=0){
    c.beginPath();c.ellipse(x,y,max(.01,a),max(.01,b),angle,0,TAU);c.fillStyle=col;c.fill()
  }
  function rect(x,y,a,b,col){c.fillStyle=col;c.fillRect(x,y,a,b)}
  function tones(gr,stops){stops.forEach((v,i)=>gr.addColorStop(i/(stops.length-1),v));return gr}
  const grad=(a,b,...s)=>tones(c.createLinearGradient(0,a,0,b),s);
  const glow=(x,y,w,...s)=>tones(c.createRadialGradient(x,y,0,x,y,w),s);
  function curve(x,y,a,b,d,e,f,g){const q=new Path2D();q.moveTo(x,y);q.bezierCurveTo(a,b,d,e,f,g);return q}
  function canvas(width,height){const b=document.createElement('canvas');b.width=width;b.height=height;return b}
  function stone(x,y,s,rot,light=false){
    tr(x,y,s,rot);
    dot(-2,3,25,6,'#29181852');
    fill('M-25 2L-19 -10 -9 -15 8 -14 14 -10 19 -7 24 3 14 6 3 8 -19 6Z',grad(-15,8,...(light?['#ead4ab','#967d67','#4f3930']:['#ad8564','#754c3e','#432521'])));
    fill('M-21 -7L-11 -15 8 -14 14 -10 6 -9 -3 -4 -15 -3Z',light?'#efd8b8a0':'#f1bc7e47');
    fill('M10 -12L19 -7 24 3 10 6 14 3 9 0 3 2Z','#35272468');
    line('M-15 1L-8 0 -3 -5 3 -6 8 -11M-10 -11L-7 -12 -4 -12M10 1L14 0','#ffe6b879',.65);
    line('M-3 1L4 -2 7 0M-18 4L-13 2 -11 4 -4 6','#412a2560',1);restore()
  }
  function grass(x,y,s,color,r){
    const leaves=new Path2D();
    for(let j=0;j<12;j++){
      let z=(r()-.52)*s*1.55,a=s*(.26+r()*.8),b=.65+s*r()*.09;
      leaves.moveTo(x,y);leaves.quadraticCurveTo(x+z*.36,y-a,x+z,y-a*.9);
      leaves.quadraticCurveTo(x+z*.53,y-a*.92,x+b,y)
    }
    fill(leaves,color)
  }
  function root(x,y,sz,len,dx,j,r){
    const a=x+dx*.38+(r()-.5)*len*.31,b=y+len*.38;
    const tip=x+dx, ty=y+len;
    const d=curve(x,y,x+dx*.58,y+len*.32,a-(tip-a)*.25,b+len*.2,tip,ty);
    line(d,'#3c191774',sz+1.4);line(d,'#946443',sz);line(d,'#f2be798a',sz*.27);
    if(j<1)return;
    const p=x*.125+.375*((x+dx*.58)+a-(tip-a)*.25)+tip*.125;
    const q=y*.125+.375*(y+len*.32+b+len*.2)+ty*.125;
    root(p,q,sz*.59,len*.62,(r()-.5)*len,j-1,r);
    root(tip,ty,sz*.53,len*.62,(r()-.43)*len*.89,j-1,r);
    if(j>1)root(tip,ty,sz*.37,len*.43,(r()-.59)*len,j-1,r);
  }
  // Seamless, directional microrelief. All three magnifications share the
  // same physical origin so zooming never makes the soil swim.
  function texture(r){
    const N=512,M=N-1,tile=canvas(N,N),ctx=tile.getContext('2d'),im=ctx.createImageData(N,N);
    const h=new Float32Array(N*N);
    const ease=x=>x*x*(3-2*x);
    for(const [size,power] of [[8,1.05],[16,.7],[32,.51],[64,.39],[128,.30],[256,.21],[512,.14]]){
      const f=new Float32Array(size*size),k=size/N;
      for(let i=0;i<f.length;i++)f[i]=r()-.5;
      for(let y=0;y<N;y++){
        const v=y*k|0,vy=v*size,ny=(v+1)%size*size,q=ease(y*k-v);
        for(let x=0;x<N;x++){
          const u=x*k|0,nx=(u+1)%size,p=ease(x*k-u);
          const a=mix(f[vy+u],f[vy+nx],p),b=mix(f[ny+u],f[ny+nx],p);
          h[y*N+x]+=mix(a,b,q)*power
        }
      }
    }
    for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){
      const z=h[i],l=h[((y-1)&M)*N+((x-1)&M)],d=h[((y+1)&M)*N+((x+1)&M)];
      const v=(d-l)*1.6+z*.48+min(0,z+.16)*.8+.12*(r()-.5);
      const bright=v>.08;
      im.data.set(bright?[249,204,138,min(133,(v-.08)*106)]:[27,15,15,min(178,(.08-v)*153)],i*4)
    }
    ctx.putImageData(im,0,0);return tile
  }
  function grit(s,strength){
    save();c.scale(s,s);c.globalAlpha=strength;
    rect(LEFT/s,(G+2)/s,(RIGHT-LEFT)/s,(FLOOR-G)/s,c.createPattern(groundTex,'repeat'));restore()
  }
  function loam(){
    if(!groundTex)groundTex=texture(random(4109));
    grit(.76,.9);grit(.26,.52);
    const r=random(69244);
    // Mineral pockets, embedded crumbs and hairline fissures follow the strata.
    for(let i=0;i<800;i++){
      const x=LEFT+r()*1620,y=G+3+r()**1.55*610,z=.7+r()**2*5.8;
      const pale=i%5===0;
      if(i%6===0){
        let a=x,b=y;
        for(let j=0;j<11;j++){
          const u=a+(r()-.5)*9,v=b+r()*4;
          seg('#45201969',.24+(10-j)*.058,a,b,u,v);
          if(j%4===0)seg('#4626234f',.49,u,v,u+r()*10-5,v+r()*6);
          a=u;b=v
        }
      }
      for(let j=0;j<13;j++){
        const u=x+(r()-.5)*z*9,v=y+(r()-.5)*z*4;
        const s=(.12+r()**3)*z*.56,a=r()*1.3-.65;
        dot(u+.28,v+s*.55,s*1.25,s*.83,'#34191668',a);
        dot(u,v,s,s*.82,pale?'#d7ab78aa':j%3===0?'#5d3525ae':'#905437ab',a);
        if(s>.5)dot(u-s*.22,v-s*.37,s*.52,s*.19,pale?'#fff0bd98':'#ebb47272',a)
      }
    }
    // Fine roots pass behind the open cross-section.
    function fibre(x,y,len,v,d){
      const bias=(r()-.5)*len*.48,ex=x+v,ey=y+len;
      const p=curve(x,y,x+v*.72,y+.35*len,ex+bias,y+.67*len,ex,ey);
      line(p,'#341f1852',.57+d*.45);line(p,d?'#cb91638c':'#f4c9807a',.24+d*.32);
      if(d>0){
        fibre(ex,ey,len*(.4+r()*.48),v*.45+(r()-.5)*len*.66,d-1);
        const mx=x+v*.77+.375*bias;
        fibre(mx,y+len*.51,len*(.28+r()*.45),(r()-.5)*len,d-1)
      }
    }
    for(let j=0;j<58;j++)fibre(LEFT+r()*1620,G+1,13+r()**2*78,(r()-.5)*37,3);
    for(let j=0;j<54;j++)fibre(LEFT+r()*1620,G+1+r()*333,9+r()*27,(r()-.5)*21,2);
    grit(.45,.33)
  }
  function closeSoil(){
    const amount=clamp((cam.k*dpr-1.5)*.22);
    if(!amount||cam.y+h/(2*cam.k)<G)return;
    grit(.14,amount*.48);
    if(cam.k*dpr>6)grit(.066,clamp((cam.k*dpr-6)*.12)*.38)
  }
  // Fine grains at the lip resolve the contact plane at macro scale.
  let verge=null;
  function surfaceSoil(){
    if(cam.k*dpr<=3||cam.y-h/(2*cam.k)>G+9||cam.y+h/(2*cam.k)<G-4)return;
    if(!verge){
      const before=c,k=22,r=random(1996);
      verge=canvas(264*k,14*k);c=verge.getContext('2d');c.scale(k,k);c.translate(0,4);
      c.lineCap=c.lineJoin='round';
      rect(0,-1,264,10,grad(-1,9,'#61351400','#72422192','#3e240f2a','#3e240f00'));
      const colors=['#74452e','#65381e','#815535','#965c37','#4c2f23','#bf8f5d','#af7b48','#452618'];
      for(let i=0;i<930;i++){
        const x=r()*264,y=r()**2*8-.28+r()*.6,size=(r()**4*.84+.08)*(.63+r());
        const a=r()*.76-.38;
        for(const u of x<2?[x,x+264]:x>262?[x,x-264]:[x]){
          dot(u+.1,y+.22,size*1.15,size*.65,'#2b120d94',a);
          dot(u,y,size,size*.61,colors[i%8],a);
          dot(u-.06,y-.23*size,size*.58,size*.19,'#fad79670',a)
        }
      }
      for(let i=0;i<1700;i++){
        const x=r()*264,y=r()**2*6.3-.09+r()*.24,size=(.024+.24*r()**2);
        dot(x+.04,y+.061,size*1.32,size*.83,'#2e150e74',-.26);
        dot(x,y,size,size*.82,colors[i%8]);
        dot(x-.03,y-.29*size,.49*size,.18*size,'#ffda9996',-.11)
      }
      c=before
    }
    save();c.globalAlpha=clamp((cam.k*dpr-3)/5);
    for(let x=LEFT;x<RIGHT;x+=264)if(x<=cam.x+w/(2*cam.k)&&x+264>cam.x-w/(2*cam.k))c.drawImage(verge,x,G-4,264,14);
    restore()
  }
  const LEFT=-210,RIGHT=1410,FLOOR=810;
  function makeLand(){
    const r=random(14741),summer=view.month<9&&view.month>=5,fall=view.month>=9&&view.month<=11;
    const k=2.15;land=canvas((RIGHT-LEFT)*k,(FLOOR-G+92)*k);
    c=land.getContext('2d');c.scale(k,k);c.translate(-LEFT,-G+92);c.lineCap=c.lineJoin='round';
    for(let i=0;i<184;i++)grass(LEFT+r()*1620,G+3,9+r()**2*48,summer?['#89934a','#a5a94f','#627941'][i%3]:['#b5a66a','#9f815b','#b29752'][i%3],r);
    const layer=(base,depth,paint)=>{
      const d=new Path2D();d.moveTo(LEFT,FLOOR);
      for(let x=LEFT;x<=RIGHT;x+=3)d.lineTo(x,base+(sin(x*.016+depth)+.33*sin(x*.041)+.49*cos(x*.007)+.13*r())*depth);
      d.lineTo(RIGHT,FLOOR);d.closePath();fill(d,paint)
    };
    layer(G,1.9,grad(G,655,'#a97546','#885132','#673c29','#462a22','#311e1e'));
    layer(221,7,grad(220,395,'#6c351d5c','#eaa55a3d','#7340290c'));
    layer(293,12,grad(278,480,'#8d4e3385','#592b2355','#50251f29'));
    layer(382,16,grad(372,620,'#3c211b56','#44221923','#401a1716'));
    layer(496,21,grad(485,690,'#48251e64','#1f1519a6','#151017da'));
    for(let k=0;k<5;k++) {
      const a=new Path2D();
      for(let j=0;j<4000;j++){
        const x=LEFT+r()*1620,y=G+4+r()*(FLOOR-G),sx=r()**5*7+.4,sy=sx*(r()*.63+.21);
        a.moveTo(x,y);a.lineTo(x+sx*.3,y-sy);a.lineTo(x+sx,y-sy*.4);a.lineTo(x+sx*.52,y+sy*.38);a.closePath()
      }
      fill(a,['#ffce7852','#27141246','#391c1963','#f7af5b39','#f6d69927'][k])
    }
    for(let i=0;i<185;i++)stone(LEFT+r()*1620,G+24+r()*500,.08+r()**3*.7,(r()-.5)*1.6);
    for(const [x,y,k,a] of [[132,263,2.2,.08],[863,424,2.1,-.3],[201,453,1.8,.2],[392,358,.9,.4],[1037,302,1.47,.07],[636,476,1.25,-.4]])stone(x,y,k,a);
    for(const [x,l,v] of [[10,54,-10],[142,131,-45],[171,90,60],[318,60,-27],[458,36,-20],[716,56,61],[898,110,-49],[1033,137,67],[1197,64,-42]])root(x,G+2,3.1+r()*3,l,v,4,r);
    // A tiny ammonite print exposed in a deep soil layer.
    tr(819,489,1.12,-.55);
    const whorl=new Path2D();
    for(let i=.4;i<17;i+=.06){
      const s=.11*Math.exp(i*.302);whorl.lineTo(s*cos(i),s*sin(i));
      if(i>10&&i% .33<.06)seg('#c996636d',.87,s*cos(i),s*sin(i),s*1.56*cos(i+.1),s*1.56*sin(i+.1))
    }
    line(whorl,'#d5a06977',1.43);restore();
    for(const [x,y,k,a] of [[16,182,1.9,.06],[94,186,1.08,-.13],[233,184,1.75,-.15],[270,189,.62,.04],[391,189,.68,.22],[735,191,.42,-.17],[799,187,1.04,.02],[934,187,.84,.02],[1129,183,2.3,.08],[1177,187,.67,.22]])stone(x,y,k,a,true);
    for(let i=0;i<1890;i++){
      const x=LEFT+r()*1620,y=G+r()**2*23;
      dot(x,y,1+r()**4*6,.5+r()*2,['#39201ac7','#7c412c','#dfa064','#e2b971','#765632','#9c7337'][i%6],r()-.5)
    }
    for(let i=0;i<70;i++) {
      const x=LEFT+r()*(RIGHT-LEFT);if(x>490&&x<702)continue;
      grass(x,G+4,4+r()*21,fall?'#876031':['#536727','#829334','#9ba749'][i%3],r)
    }
    loam();
    c=screen;
  }
  function air(lit,rain,wind){
    // Behind the banks of grass, the horizon changes with the simulated sky.
    const r=random(891),twilight=lit<.38,night=lit<.1;
    rect(LEFT,-610,1620,G+620,grad(-43,G,...(night?['#112338','#204455','#85938b']:twilight?['#5b5961','#c28d72','#ffcf81']:['#67969e','#b8d1bb','#ffe5ac'])));
    if(night){
      for(let j=0;j<120;j++)dot(LEFT+1620*r(),-130+r()*238,r()+.25,.65,'#fffbd5ca')
    }
    const sunX=night?602:550+17*(skyTime-9),sunY=night?72:min(142,38+abs(skyTime-12)*12);
    dot(sunX,sunY,160,160,glow(sunX,sunY,160,night?'#d1eff690':'#fff4acda','#ffe9a000'));
    dot(sunX,sunY,night?17:23,night?17:23,night?'#e7f2e7':'#fffcd5');
    for(let i=0;i<10;i++){
      const x=LEFT+((i*195.7+t*(1.2+wind*.7))%1570);
      tr(x,20+61*abs(sin(i*2.1)),.5+i%3*.35);
      fill('M-92 5Q-82 1 -57 -1Q-44 -12 -32 -8Q-26 -17 -21 -14Q-6 -33 13 -22Q30 -24 41 -8Q50 -8 53 -5L109 1Q35 7 -92 5',grad(-25,8,'#fff9d899','#ffe8c708'));
      restore();
    }
    for(let j=0;j<3;j++){
      const d=new Path2D();d.moveTo(LEFT,G+4);
      for(let x=LEFT;x<=RIGHT;x+=4)d.lineTo(x,93+26*j+sin(x*.021+j*1.81)*8+sin(x*.009+j*3.8)*16+r()*4);
      d.lineTo(RIGHT,G+4);fill(d,(night?['#466168','#305054','#253c3e']:['#aab69a','#8b9d74','#74834c'])[j])
    }
    for(let j=0;j<132;j++){
      const x=LEFT+r()*1620;
      dot(x,155+sin(x*.018)*8,5+r()*19,14+r()*18,night?'#2e4246':j%3?'#7d8b51':'#909c5e')
    }
    for(let j=0;j<52;j++){
      const x=LEFT+r()*1620;
      tr(x,G,.4+r()*.79,(r()-.5)*.97+sin(x+t*1.9)*.068);
      fill('M0 0Q6 -54 -17 -97Q8 -80 7 -4Z','#435e37c9');
      if(j%2)fill('M2 0Q12 -45 31 -67Q23 -41 7 -4Z','#b8ac5bc2');
      restore()
    }
    if(rain>.05)rect(LEFT,-580,1620,G+590,'rgba(26,49,65,'+(.12+.32*rain)+')');
  }
  // A second, shallow plane of stems and seed heads. Four small wind-blown
  // groups repeat with a different phase, separate from the ground texture.
  const herbage=new Map();
  function meadow(n,kind){
    const key=n+kind;
    if(herbage.has(key))return herbage.get(key);
    const before=c,k=3,patch=canvas(206*k,117*k),r=random(85734+n*719);
    c=patch.getContext('2d');c.scale(k,k);c.translate(103,116);
    c.lineCap=c.lineJoin='round';
    const fall=kind==='秋',spring=kind==='春';
    for(let m=0;m<82;m++){
      const x=(r()-.5)*133,y=1+r()*3;
      const h=(6+r()**1.7*67)*(m<39?1:.64),dir=(r()-.5)*.95;
      const b=(r()-.5)*h*.55,p=1.14+1.88*r();
      tr(x,y,1,dir);
      const col=grad(-h,0,...(fall?['#ecca7e','#bc9250','#88613d']:m%4===1?['#bacc73','#6d9352','#374c32']:m%3?['#afba5b','#7d9647','#46532e']:['#80973c','#577038','#2f492d']));
      const v=new Path2D();v.moveTo(-p,0);v.bezierCurveTo(-4,-h*.38,b*.58,-h*.81,b,-h);
      v.bezierCurveTo(b*.85,-h*.67,p,-h*.65,p,0);v.closePath();
      fill(v,col);
      line(curve(-p,0,-4,-h*.38,b*.58,-h*.81,b,-h),'#fff5a187',.34);
      if(r()<.31)line(curve(0,0,-.74,-h*.44,b*.57,-h*.66,b,-h*.94),'#fde6806b',.23);
      restore()
    }
    for(let j=0;j<8;j++){
      const x=(r()-.5)*108,h=27+r()*57,d=(r()-.5)*54;
      const f=curve(x,3,x,-h*.42,x+.37*d,-h*.71,x+d,-h);
      line(f,fall?'#7e5a30':'#586733',1.21);
      line(f,'#f8da7fad',.39);
      tr(x+d,-h,.83+r()*.41,dir(h*.29,d*.63));
      if(j%3===1){
        for(let i=0;i<15;i++){
          const u=i/15,side=i%2?1:-1;
          const s=side*(1.19+1.2*sin(u*Math.PI));
          dot(s,-u*17,1.09,2.66,fall?'#c7a05f':spring?'#9fae50':'#d9af5b',s*.22);
          seg('#f7e5a4ca',.42,s,-u*17,2*s,-u*17-4.39)
        }
      }else{
        for(let i=0;i<6;i++){
          let u=(r()-.5)*12,v=-r()*9;
          seg('#789139',.52,0,1,u,v+1);
          dot(u,v,1.46,1.05,j%3?'#f1d78d':'#f2efd5');dot(u-.26,v-.33,.68,.51,'#fffde5')
        }
      }restore()
    }
    c=before;
    if(herbage.size>14)herbage.clear();
    herbage.set(key,patch);return patch
  }
  function highGrass(lit,rain,wind){
    const morning=skyTime<12,night=lit<.09,autumn=view.season==='秋';
    const sx=X(view.nest)+clamp((skyTime-12)*14,-120,120);
    const high=G-144+max(0,abs(skyTime-12)-2)*13;
    if(!view.winter){
      const r=random(9021);
      for(let i=0;i<22;i++){
        const x=LEFT+i*76+r()*12,z=.52+.69*r();
        if(abs(x-cam.x)>w/(2*cam.k)+140)continue;
        tr(x,G+2,z,.065*sin(t*(.87+wind)+x*.17)+wind*.061*sin(t*2.66+x*.013));
        c.globalAlpha*=night?.49:.78;
        c.drawImage(meadow(i%4,view.season),-103,-116,206,117);restore()
      }
    }
    const clarity=clamp(1-(view.weather.cloud||0)*.84-rain*.48);
    const tone=night?'#7297c33d':autumn?'#ffcc7b56':morning?'#ffda8d63':'#fff1b45e';
    rect(LEFT,-16,1620,G+16,grad(35,G,'#e6ede005',tone,night?'#23364614':'#fbeb9800'));
    save();c.globalAlpha=night?.39:.26+.74*clarity;
    dot(sx,high,190,190,glow(sx,high,190,night?'#b5d8ff77':'#fff2bfec',tone,'#ffc26400'));
    if(!night){
      const toward=morning?1:-1;
      for(let j=0;j<7;j++){
        const bias=j*(13+sin(t*.53+j*.61)*2)-42,x=sx+bias,end=x+123*toward+bias*.77;
        const p=new Path2D();p.moveTo(x,high-70);p.lineTo(end,G+1);p.lineTo(end+21+(j%3)*8,G+1);p.lineTo(x+11,high-70);p.closePath();
        fill(p,grad(high-70,G,'#fff5b400','#fff9cb21','#ffedb700'))
      }
      if(!view.winter){
        const noise=random(438831);
        for(let i=0;i<79;i++){
          const x=sx+(noise()-.5)*630,y=G-10-noise()*107,z=.9+noise()**2*5.7;
          if(abs(x-cam.x)>w/(2*cam.k)+10)continue;
          dot(x,y,z,z,glow(x,y,z,'#ffffe724','#ffffe621','#ffedc100'))
        }
      }
    }
    restore()
  }
  const leaves=new Map();
  function blade(fall,detail){
    const key=+fall+'/'+detail;
    if(leaves.has(key))return leaves.get(key);
    const mult=detail?15:4;
    const tile=canvas(67*mult,31*mult),old=c;
    c=tile.getContext('2d');c.scale(mult,mult);c.translate(2,21);c.lineCap=c.lineJoin='round';
    const cut='M0 0Q7 -11 16 -12L15 -13Q23 -16 30 -14Q37 -12 43 -13L42 -13.55Q53 -13 62 -18Q56 -11 47 -5L50 -5Q42 .5 34 2L35.5 2.5Q30 6 21 5Q13 7 0 0Z';
    fill(cut,grad(-18,8,...(fall?['#edc256','#b87928','#734926']:['#c0ce58','#769136','#204c2b'])));
    save();c.clip(shape(cut));
    const r=random(fall?6934:3461);
    fill('M-3 1Q32 -3 64 -19V7H-3Z',grad(-16,6,'#ffe87828','#031e1880','#34420d2b'));
    for(let m=0;m<12;m++){
      const x=r()*54,y=(r()-.66)*18,z=3+r()*10;
      dot(x,y,z,z,glow(x,y,z,m%2?'#fae98041':'#1f331e38','#32532100'))
    }
    if(detail){
      for(let j=0;j<650;j++){
        const x=r()*60,y=(r()-.68)*24,k=.013+.24*r()**3;
        dot(x,y,k,k*.88,j%3===0?'#f9ea9256':'#37613550',-.55)
      }
    }
    for(let i=0;i<9;i++){
      const x=3.4+i*5.7,y=-x*(.107+x*.0029),u=x/60;
      const dir=5.54+r()*6.2;
      for(const s of [-1,1]){
        const a=x+dir,b=y+(s<0?-1.24:.85)*sin(u*Math.PI)*11;
        const vein=curve(x,y,x+dir*.29,y+(b-y)*.51,x+dir*.79,y+(b-y)*.73,a,b);
        line(vein,'#29391755',.6);line(vein,'#e8e59499',.32);
        for(let m=1;m<4;m++){
          const v=m/4,xx=mix(x,a,v),yy=mix(y,b,v);
          seg('#e9e48d5b',.14,xx,yy,xx+4,yy+s*.58,xx+6,yy+s*1.53)
        }
      }
    }
    line('M0 0Q31 -4 62 -17.6','#dfef9cac',.91);
    line('M-1 .42Q32 -3.52 62 -17.11','#28441b64',.31);
    for(let i=0;i<16;i++){
      const x=4+r()*51,y=-x*.27+(r()-.51)*16;
      dot(x,y,.19+.38*r(),.43,fall?'#a64d2e92':'#7255288e',-.66)
    }
    restore();line(cut,'#f8d97d8b',.47);
    line('M.4 -.08Q7.3 -11.2 15.8 -12M21 -14.1Q25 -15 28 -14.5M42.3 -13.5Q53 -13 61.1 -17.8','#fff5b9bb',.57);
    c=old;leaves.set(key,tile);
    return tile
  }
  function leaf(x,y,k,a,fall){
    tr(x,y,k,a);c.drawImage(blade(!!fall,k*cam.k*dpr>8),-2,-21,67,31);
    const wet=(view.weather.rain||0)>.04||skyTime>=4&&skyTime<=8;
    if(wet&&sin(k*100+a*8)>.09){
      for(const [dx,dy,r] of [[29,-4.3,2.22],[33.6,-4.8,.97],[17,-8,.67]]){
        dot(dx+.73,dy+.36,r*1.18,r*.84,'#122b1dbb',-.28);
        dot(dx,dy,r,r*.88,glow(dx-r*.26,dy-r*.43,r*1.31,'#def2d785','#5b784da1','#316945aa','#e1f594eb'));
        dot(dx-r*.36,dy-r*.5,r*.31,r*.12,'#f9fff5e2',-.59);
        dot(dx+r*.36,dy+r*.35,r*.23,r*.12,'#edffc0b2',-.81)
      }
    }
    restore()
  }

  function flowers(x,s,wind,kind){
    const a=.063*sin(t*1.14+x)+wind*.14*sin(t*2.1+.1*x);
    tr(x,G+5,s,a);
    line('M0 0Q8 -52 -16 -83M-4 -49Q21 -55 26 -70M1 -14L-15 -31','#375020',3.5);
    line('M-1 -2Q6 -52 -17 -83M-4 -48Q19 -54 25 -70','#a1aa44',1.25);
    leaf(0,-20,.81,-.28,kind);leaf(-1,-33,.62,3.83,kind);leaf(-6,-55,.39,3.88,kind);
    for(const [u,v,k] of [[-16,-84,.9],[26,-71,.63]]){
      tr(u,v,k,.09*sin(t*.8+x)+x);
      for(let i=0;i<12;i++){
        c.rotate(TAU/12);
        fill('M-.4 -3Q-4.8 -9 -2.9 -13.4Q-1 -15.9 .19 -14.6Q2.15 -15.5 2.3 -12.1Q2.9 -9.3 -.4 -3Z',
          grad(-15,-3,...(i%3?['#fffdf4','#fff5d0','#e8b678']:['#fffbe4','#efddae','#c79561'])));
        seg('#d6b98592',.5,0,-4,.1,-11)
      }
      dot(0,0,5.8,5.4,glow(-2,-2,6,'#ffef74','#df8924','#955524'));
      for(let i=0;i<40;i++){
        const r=sqrt(i/40)*5.21;
        dot(r*cos(i*2.4),r*sin(i*2.4),.54,.51,i%2?'#fff384b3':'#9842128e')
      }
      restore()
    }
    restore()
  }
  function foodItem(f,wind){
    const x=X(f),q=clamp(f.amount/max(f.capacity,.001)),protein=f.type==='protein';
    if(!protein){
      const a=sin(t*1.5+x)*(.022+wind*.07);
      tr(x+33,G+2,1,a);
      line('M0 0Q4 -47 22 -80M0 -22L-33 -9M4 -34L-14 -61','#315221',4.7);
      line('M-1 0Q3 -48 21 -80M0 -23L-33 -10','#a4af49',1.18);
      const autumn=view.season==='秋';
      leaf(4,-31,.68,-.06,autumn);leaf(12,-61,.8,-.68,autumn);
      leaf(-1,-20,.95,3.25,autumn);leaf(-9,-54,.84,3.81,autumn);
      leaf(-14,-63,.67,-1.24,autumn);
      if(f.name?.includes('蚜')||f.id===1)for(let i=0;i<4;i++){
        tr(-20-i*9,-27+sin(i)*2,.9-.08*i,.12);
        seg('#2d321b',1,-5,3,-3,0,3,0,6,4);seg('#2d321b',1,2,1,6,-6);
        dot(0,0,4.4,3.7,grad(-4,3,'#bbd155','#50722c','#344222'));dot(4,0,1.6,1.6,'#2f3f1c');restore()
      }
      restore();
    }
    const size=clamp(.5+.58*sqrt(q),.42,1.2);
    const contact=G-4.34*size;
    if(q>0&&abs(cam.x-x)<w/(2*cam.k)+38){
      const detail=cam.k*size>5;
      tr(x,contact,size);
      if(protein)wingCase(f.id,detail);
      else syrup(1+.018*cos(t*1.87+x),.13*sin(t*1.48+x),detail);
      restore()
    }
    frameHits.push({id:'food:'+f.id,x,y:contact,rx:protein?20:12,ry:protein?15:10})
  }
  // Ground-scale food sources share the insects' contact plane. The shiny
  // membrane and the veins are attached to the wing case, not to the breeze.
  function wingCase(seed,detailed){
    const randomDot=random(17441+seed);
    dot(-5.6,4.26,14.5,1.85,'#20160d76',-.021);
    dot(-6.65,4.57,9.1,.97,'#24120893');
    tr(-.8,-.34,1,-.033);
    const wing='M-2 .15C2.5 -6.8 10 -14.61 17.3 -17.34Q22 -18.94 23.2 -15.4C25.5 -7.43 12.4 .97 -2 1.45Z';
    const pane=tones(c.createLinearGradient(1,-10,9,.87),['#d0e2bc55','#97c9ba71','#e8eac480','#d6b6bb58','#7bb1b750','#ede6b283']);
    fill(wing,pane);
    save();c.clip(shape(wing));
    line('M-1 .2Q9 -9 15 -13L23 -16M.5 -1L9 -9.41L16.8 -14.4L22 -15.27M8 -7.7Q11 -13.2 16 -17M5 -3.48L13.68 -7.28L18 -10.1L23.4 -10.72M8 -4.8L11.35 -2Q14.5 -2.21 16.9 -1.79M13.68 -7.2L16.4 -4.2Q18.6 -6.3 23 -7.37M18 -10.1L16.9 -13.42M-1 -.83Q11.7 -4.23 17 -2.5','#4e382485',.33);
    line('M-.27 .5Q9.3 -8.84 15.1 -12.8L23 -15.7M7 -4.1L13.8 -6.96L18.2 -9.86L23.3 -10.42','#fffad395',.23);
    if(detailed){
      for(let i=0;i<100;i++){
        const x=randomDot()*24,y=randomDot()*19-18;
        seg('#4a323243',.064,x,y,x+.67,y-.57);
        seg('#fbf6da85',.049,x,y+.1,x+.67,y-.47)
      }
      line('M4 -7.45Q14.05 -15.65 19.9 -16.84M19.99 -16.83Q21.01 -16.77 21.7 -16.26','#ffffe9b0',.39)
    }
    restore();
    line(wing,'#6a5136b3',.44);
    line('M.54 -3.2C6.1 -10.1 13.8 -16.3 19.01 -17.46Q22 -17.98 22.8 -15.42','#fffbd6ba',.27);restore();
    const body='M-17 1C-17.2 -5.2 -13.83 -8.5 -6.83 -7.97Q-3 -7.9 .83 -4.9L1.41 -3.5L3.3 -2.76L2.46 .46L3.31 2.44L1.44 4L-.88 3.46Q-6.1 6.46 -10.71 4.46C-13.52 4.5 -16.6 3 -17 1Z';
    fill(body,grad(-8.1,5.45,'#ba895b','#733e35','#392025','#140f12','#2f1315'));
    save();c.clip(shape(body));
    dot(-9,-5,10.2,3.8,glow(-9,-6,8.35,'#dbddca75','#87979757','#8d788300'));
    for(let j=0;j<4;j++){
      tr(-16+j*3.82,.25,1,.066);
      line('M.38 5.4Q-1.72 -2.1 3.14 -8.65','#1e1315',.72);
      line('M.81 4.56Q-1.1 -2.23 3.7 -8.2','#ebaa699e',.43);
      line('M2.04 -4.61Q2.62 -6.11 3.25 -6.5','#fff1caad',.3);restore()
    }
    if(detailed)for(let j=0;j<83;j++){
      const x=randomDot()*21-17,y=randomDot()*14-8;
      dot(x,y,.055+randomDot()*.1,.078,'#ffcb823e')
    }
    line('M-14.3 -4.4Q-10.8 -7.34 -7 -6.85M-6.27 -6.82L-4.8 -6.4','#ffdab888',.53);
    restore();
    line(body,'#46221c89',.36);
    for(const [x,y,angle] of [[-1,1,.54],[-5,3,-.17]]){
      tr(x,y,1,angle);
      line('M0 0L6.17 2.12L11.74 -1.11L14.96 -.23','#301b13',.69);
      line('M1.2 .08L5.4 1.6M6.4 1.72L8.25 .63','#d19761',.19);
      dot(6.17,2,.6,.56,'#533220');
      if(detailed)for(let j=1;j<=5;j++){
        const u=j/6,a=6.17+5.57*u,b=2.12-3.23*u;
        seg('#2e1b13aa',.13,a,b,a+.99,b+.67)
      }
      restore()
    }
    if(detailed)for(let j=0;j<18;j++){
      const x=randomDot()*27-15,y=4.4+randomDot()*.58;
      dot(x,y,.12+randomDot()*.34,.22,j%2?'#7c5031':'#c69861',randomDot()*2)
    }
  }
  function syrup(k,angle,detail){
    tr(0,0,1);c.scale(1+(k-1)*.16,1-(k-1)*.37);
    dot(.57,4.25,9.66,1.65,'#25170577');
    dot(-1.38,4.02,7.82,.75,grad(3.55,4.81,'#ffff97bb','#ebad1e2f'));
    const shape1='M-7.35 3.94C-8.93 1.17 -7.28 -6.52 -2.34 -7.87C3.68 -9.54 9.36 -2.83 8.13 3.39Q6.01 5.11 -.68 5.04Q-5.88 4.97 -7.35 3.94Z';
    fill(shape1,grad(-8.1,5.1,'#ffef996b','#f0ba4199','#cb6c207d','#f4a722d5','#fde798'));
    save();c.clip(shape(shape1));
    dot(.1,1,9,9,glow(0,1.8,8.9,'#fada699e','#ee992536','#a044077e','#ffe087bd'));
    // Refraction of a stem through the droplet and the lower caustic.
    fill('M-10 -6.2Q-4.7 -1.96 -.54 -5.27Q-1.39 -3.28 -9 -.13M-.4 -4.31Q6 -6.59 7.52 -1.07Q4.03 -3.7 -.4 -4.31','#663e135d');
    fill('M-8 1.41Q-5.66 4.46 -1.6 4.09Q5.29 4.01 7.55 1.55C4.68 4.56 -3.95 6.72 -8 1.41Z','#ffe878e7');
    dot(2.13,3.2,4.63,1.24,glow(2.09,3.4,4.15,'#fffdddcc','#ffbd3c62','#fcaa0e00'),-.14);
    line('M-7.16 1.48Q-6.76 -5.59 -1.58 -7.24Q.39 -7.45 2.04 -6.48','#fffcc0a6',.32);
    line('M7.18 .55Q7.07 2.6 5 3.48M4.06 3.85L2.99 3.99','#ffffb8bf',.32);
    dot(-3.12+angle,-5.12,2.21,.99,'#fffbe1df',-.55);
    dot(-5.71+angle,-3.16,.48,.58,'#ffffeed7',.3);
    dot(-.17+angle,-6.34,.59,.3,'#fefdecc6',-.13);
    dot(2.14,-6.39,1.64,.24,'#fff8b89c',.44);
    if(detail){
      const r=random(8733);
      for(let j=0;j<38;j++){
        const x=(r()-.5)*13,y=(r()-.61)*9.54,s=.046+.25*r()**3;
        dot(x,y,s,s,'#a5491673');dot(x-s*.17,y-s*.32,s*.7,s*.64,'#fffde3b3')
      }
    }
    restore();line(shape1,'#fff0a5c2',.27);
    for(const [x,y,b] of [[-10.54,4.14,.79],[-8.98,4.29,.44],[9.58,4.17,.59]]){
      dot(x,y,b,b*.81,glow(x-.28*b,y-.38*b,b,'#fffbd2','#efbe51','#b77418'));dot(x-.27*b,y-.32*b,b*.27,b*.16,'#fffced')
    }
    restore()
  }

  function landscape(lit,rain,wind){
    const key=[view.month,view.winter].join('/');
    if(!land||fieldKey!==key){fieldKey=key;makeLand()}
    // Below the lip the entire sky, meadow and food layer is occluded.
    // Keep the deep-soil tint, skipping hundreds of off-screen path commands.
    const top=cam.y-h/(2*cam.k);
    if(top>G+9){
      c.drawImage(land,LEFT,G-92,RIGHT-LEFT,FLOOR-G+92);
      if(lit<.5||rain>.2)rect(LEFT,-600,1620,1030,grad(G-80,G+70,'rgba(16,31,51,'+clamp(.6-lit+rain*.19,0,.73)+')','rgba(17,32,55,'+clamp(.4-lit*.8+rain*.21)+')','#0c182300'));
      return
    }
    air(lit,rain,wind);
    highGrass(lit,rain,wind);
    c.drawImage(land,LEFT,G-92,RIGHT-LEFT,FLOOR-G+92);
    const fall=view.season==='秋';
    if(!view.winter){
      for(const [x,s] of [[40,1.1],[206,.64],[372,1.06],[459,.54],[731,.65],[876,1.17],[1099,.54],[1180,.8]])if(abs(x-cam.x)<w/(2*cam.k)+108)flowers(x,s,wind,fall);
    }else{
      line('M-100 191Q161 191 305 189T612 191T1102 192T1410 190','#e5e7db',7);
    }
    for(const f of view.food||[])if(abs(X(f)-cam.x)<w/(2*cam.k)+128)foodItem(f,wind);
    if(lit<.5||rain>.2){
      rect(LEFT,-600,1620,1030,grad(G-80,G+70,'rgba(16,31,51,'+clamp(.6-lit+rain*.19,0,.73)+')','rgba(17,32,55,'+clamp(.4-lit*.8+rain*.21)+')','#0c182300'))
    }
    // A passing pair of fireflies is decorative, never added to the colony.
    const r=random(967);
    if(rain<.22&&!view.winter){
      for(let j=0;j<35;j++){
        let x=r()*1120+sin(t*.57+j*9)*32,y=G-r()*122+cos(t*.72+j)*9;
        if(lit<.22&&j%4===0)dot(x,y,10,10,glow(x,y,10,'#faffbc','#d6fa6144','#d3ff6300'));
        dot(x,y,.45+r()*.89,.6+r()*.58,lit<.22?'#ebffc883':'#fff7c987')
      }
    }
    if(rain>.015){
      const speed=174+rain*135;
      c.beginPath();
      for(let i=0;i<275*rain+14;i++){
        const d=(r()*400+t*speed) % 395,x=r()*1370-d*.17,y=d-210;
        c.moveTo(x,y);c.lineTo(x-1.9,y+7+r()*5)
      }
      c.lineWidth=.99;c.strokeStyle='#bce3f27d';c.stroke()
    }
  }
  // The cross-section is cut once, as a union. Casting the wall shadow on the
  // union keeps the connection between a gallery and a room completely open.
  let cutCache=null,earthGrain=null;
  function wallPoint(x,y,rx,ry,id,a){
    const u=cos(a),v=sin(a),r=1+.053*cos(3*a-id*1.4)+.039*sin(5*a+id)
      +.019*cos(11*a+id*6)+.014*sin(21*a-id*3)+.009*cos(39*a+id);
    return [x+Math.sign(u)*rx*abs(u)**.84*r,y+Math.sign(v)*ry*abs(v)**.82*r+ry*.037*sin(u*4+id)]
  }
  function chamber(x,y,rx,ry,id){
    const p=new Path2D(),r=random(id*127+343);
    for(let i=0;i<224;i++){
      const a=i*TAU/224,f=(r()-.5)*min(1.12,ry*.075);
      p.lineTo(...wallPoint(x,y,rx+f,ry+f,id,a))
    }
    p.closePath();return p
  }
  function branch(x,y,u,v,id){
    const dx=u-x,dy=v-y,amount=.044*cos(id*1.31);
    return curve(x,y,x+dx*.28+dy*amount,y+dy*.28-dx*amount,u-dx*.36-dy*amount,v-dy*.36+dx*amount,u,v)
  }
  // Two rough banks follow the same cubic as the centre of the walking route.
  function gallery(x,y,u,v,id,rad){
    const p=new Path2D(),dx=u-x,dy=v-y,len=Math.hypot(dx,dy)||1;
    const tx=dx/len,ty=dy/len,r=random(id*287+99),amount=.044*cos(id*1.31);
    const count=max(3,Math.ceil(len*1.5));
    for(const s of [1,-1])for(let i=0;i<=count;i++){
      const k=s>0?i/count:1-i/count,m=1-k,h=k*k*k+3*k*m*(.28*m+.64*k);
      const bend=3*k*m*(m-k)*amount*len;
      const radius=rad+.79*sin(18*k+s*id)+.54*cos(34*k-id)+.3*sin(73*k+s)+r()-.5;
      const cross=s*radius+bend;
      p.lineTo(x+dx*h+ty*cross,y+dy*h-tx*cross)
    }
    p.closePath();return p
  }
  // A small periodic clay height field. Grazing light reveals granules at
  // several scales without flickering as the simulation and camera advance.
  function grainField(){
    const r=random(52987),a=new Float32Array(512*512);
    for(let stride=1;stride<=64;stride*=2){
      const side=512/stride,grid=Float32Array.from({length:side*side},()=>r()-.5);
      for(let j=0,l=0;j<512;j++){
        const gy=Math.floor(j/stride),f=(j%stride)/stride,next=(gy+1)%side;
        for(let i=0;i<512;i++,l++){
          const gx=Math.floor(i/stride),g=(i%stride)/stride,nx=(gx+1)%side;
          a[l]+=mix(mix(grid[gy*side+gx],grid[gy*side+nx],g),mix(grid[next*side+gx],grid[next*side+nx],g),f)
        }
      }
    }
    const out=new Int8Array(a.length);
    for(let i=0;i<a.length;i++){
      const above=a[(i-512)&262143],left=a[(i-1)&262143];
      out[i]=clamp(12*a[i]+(2*a[i]-above-left)*13,-85,85)
    }
    return out
  }
  function relief(ctx,width,height,k,ox,oy){
    const data=ctx.getImageData?.(0,0,width,height);
    if(!data?.data)return;
    const rgb=data.data,d=new Uint16Array(width*height),edge=3*k;
    if(!earthGrain)earthGrain=grainField();
    // Two 3/4 chamfer sweeps approximate distance to solid earth. Distances
    // are in scene units so the thickness of each shadow survives zooming.
    for(let i=width+1;i<d.length-width-1;i++){
      if(rgb[i*4+3]>100)d[i]=min(d[i-1]+3,d[i-width]+3,d[i-width+1]+4,d[i-width-1]+4)
    }
    for(let i=d.length-width-2;i>width;i--){
      if(d[i])d[i]=min(d[i],d[i+1]+3,d[i+width]+3,d[i+width-1]+4,d[i+width+1]+4)
    }
    for(let j=1;j<height-1;j++){
      const row=((j+oy)&511)*512;
      for(let i=1,n=j*width+1;i<width-1;i++,n++){
        if(!d[n])continue;
        const q=n*4,grain=earthGrain[row+((i+ox)&511)];
        const v=d[n]/edge,gap=2*k;
        const down=(d[n-gap*width]-d[n+gap*width])/(gap*6),side=(d[n-gap]-d[n+gap])/(gap*6);
        const shadow=1-min(1,v/10),rim=max(0,1-v/2.5),stone=max(0,down*.89+side*.25);
        const dark=.98-shadow*shadow*(.70-.31*stone)-.16*rim;
        const fleck=grain*(.65-rim*.17)+rim*(stone*64+6);
        rgb[q]=max(26,rgb[q]*dark+fleck+rim*10);
        rgb[q+1]=max(16,rgb[q+1]*dark+fleck*.76+rim*7);
        rgb[q+2]=max(12,rgb[q+2]*dark+fleck*.56+rim*7)
      }
    }
    ctx.putImageData(data,0,0)
  }
  // Clods are asymmetric, embedded in the wall and individually undercut.
  function clod(x,y,size,ratio,a,light){
    tr(x,y,size,a);c.scale(1,ratio);
    dot(.17,.29,1.12,.97,'#25110e6a');
    fill('M-1 .18Q-1.01 -.66 -.32 -.87L.3 -.86Q.92 -.62 1 .18L.47 .76Q-.38 1.03 -1 .18Z',light);
    fill('M-1 .18L-.45 .42 .11 .32 .81 -.49 1 .18 .47 .76 -.51 .88Z','#27110d53');
    fill('M-.83 -.52L-.32 -.87 .3 -.86 .01 -.58 -.43 -.34Z','#ffe1a535');
    restore()
  }
  function chamberDetail(b){
    const {p,x,y,rx,ry,z}=b,r=random(3113*z.id+10);
    if(ry<6)return;
    save();c.clip(p);
    // Dark mineral pockets in the back wall and crumbs of lighter clay.
    for(let j=0;j<rx*1.2;j++){
      const u=r()*2-1,v=r()*.92-.79,xx=x+rx*u,yy=y+ry*v;
      const size=.24+r()**3*1.78,a=.9*(r()-.5);
      dot(xx,yy,size,size*.61,'#280e0833',a);
      dot(xx,yy-.51*size,size*.63,size*.18,'#f4c68f33',a)
    }
    // Loose dirt gathers in the low part of a chamber. A darker band at
    // the back shows where its nearly flat floor meets the excavated wall.
    const sill=new Path2D();
    sill.moveTo(x-rx*1.2,y+ry*1.3);
    for(let j=-1.2;j<=1.21;j+=.04){
      sill.lineTo(x+rx*j,y+ry*(.44-.21*j*j+.027*cos(j*18+z.id))+.81*(r()-.5))
    }
    sill.lineTo(x+rx*1.2,y+ry*1.3);sill.closePath();
    fill(sill,grad(y+.22*ry,y+ry,'#f9b26810','#ffbe713d','#ffba6123','#30151264'));
    for(let j=0;j<rx*2;j++){
      const u=r()*2-1,v=.46+r()*.59-.16*u*u;
      const xx=x+rx*u,yy=y+ry*v,a=.28+1.33*r()**2;
      dot(xx,yy,a,.09+a*.14,j%3?'#481e1452':'#f4ca8e7a',r()*.4-.2)
    }
    // A few branching root hairs are left hanging from the roof.
    for(let j=0;j<5;j++){
      const x0=x+rx*(j%2?1:-1)*(.37+.58*r()),y0=y-ry*1.26,l=ry*(.38+r()*.42);
      const dx=(r()-.48)*l*.42,ax=x0+dx,ay=y0+l;
      const strand=curve(x0,y0,x0-1.8,y0+.18*l,ax+2,ay-.4*l,ax,ay);
      line(strand,'#230f096b',.78);line(strand,'#d3ae7899',.32);
      line(curve(ax,ay,ax-1.4,ay+1.7,ax+.3,ay+3,ax-1.6,ay+4.4),'#f2cd9585',.13);
      line(curve(ax,ay,ax+2,ay+.5,ax+1,ay+1,ax+1.4,ay+2.2),'#d9b37b99',.165)
    }
    restore();
    // Fragments on the torn edge, kept away from the middle of the passage.
    for(let j=0;j<rx*1.68;j++){
      const a=r()*TAU,outer=r()*5-2,d=.31+r()**2*2.07;
      const [u,v]=wallPoint(x,y,rx+outer,ry+outer,z.id,a);
      if(abs(u-x)<13&&v<y||abs(v-y)<10&&abs(u-x)>.78*rx)continue;
      clod(u,v,d,.38+.58*r(),.9*(r()-.5),['#85492f','#a45f38','#73402b','#b07544','#5f372a'][j%5])
    }
  }
  function entrance(tip,end,n){
    const r=random(11917),height=clamp(2+sqrt(max(0,n.soil||0))*1.28,3,24);
    const palette=['#875138','#a96a3e','#73412b','#673c2c','#bd8455','#8e5936','#b67947'];
    dot(tip,G+2.5,53,3,'#32190e41');
    for(const s of [-1,1]){
      const y=G-height*(s>0?.79:1);
      tr(tip,G);c.scale(s,1);
      const hill=curve(9,3,10,y-G+1,14,y-G+3,24,(y-G)*.45);
      hill.bezierCurveTo(33,(y-G)*.17,40,1,57,3);
      hill.lineTo(9,3);hill.closePath();fill(hill,grad(y-G,5,'#b87943','#7a422b','#683620'));
      restore()
    }
    if(n.sealed){
      const length=min(22,(end-G)*.42);
      dot(tip,G+length-2,11,6,grad(G+length-5,G+length+4,'#30160fde','#23100900'));
      rect(tip-12,G-1,24,length,grad(G,G+length,'#bb7843','#9b5d38','#47251c'));
      for(let j=0;j<92;j++){
        const v=r(),q=r()-.5;
        clod(tip+q*23,G+length*v-2+.8*r(),1.4+2.7*r(),.48+r()*.54,r()-.5,v>.72?'#623725':palette[j%7])
      }
    }else{
      dot(tip,G+.8,12,4,grad(G-3,G+5,'#1b100e','#281412','#663a24'));
      for(let j=0;j<26;j++){
        const a=r()*Math.PI;
        clod(tip+12*cos(a),G+3*sin(a),.3+r()*1.53,.46+r()*.38,r()-.5,palette[j%7])
      }
    }
    for(let j=0;j<265;j++){
      const side=j%2?1:-1,f=r(),x=tip+side*(9+f*48),e=(side>0?.79:1);
      const y=G+3-r()*(height*e*(1-f)**1.55+4)+sin(f*8)*.91;
      clod(x,y,.47+r()**1.5*3.5*(1-.43*f),.55+.43*r(),r()*1.5-.75,palette[j%7])
    }
  }
  function buildCut(blobs,paths,tip,end,n){
    let left=tip-68,right=tip+68,base=end+21;
    for(const {x,y,rx,ry} of blobs){
      left=min(left,x-rx-15);right=max(right,x+rx+15);base=max(base,y+ry+16)
    }
    const ox=Math.floor(left),oy=G-36,width=Math.ceil(right-ox),height=Math.ceil(base-oy);
    const scale=min(8,Math.floor(3200/width)||1,Math.floor(sqrt(2100000/(width*height)))||1);
    const img=canvas(width*scale,height*scale),prior=c;
    c=img.getContext('2d');save();c.scale(scale,scale);c.translate(-ox,-oy);
    c.lineCap=c.lineJoin='round';
    save();c.beginPath();c.rect(ox,G-1,width,height);c.clip();
    for(const {p,x,y,u,v,rad} of paths){
      const tint=grad(min(y,v),max(y,v)+1,'#78422c','#985738','#764631');
      fill(p,tint);dot(u,v,rad,rad,tint)
    }
    for(const {x,y,rx,ry,p} of blobs){
      if(ry<4)continue;
      fill(p,grad(y-ry,y+ry,'#39221b','#5d3324','#9c5837','#bd7948','#915533'));
      save();c.clip(p);
      tr(x-rx*.11,y+ry*.09);c.scale(1,.77);
      dot(0,0,rx,rx,glow(0,0,rx,'#ffc78059','#fbb65e34','#ebae5a00'));
      restore();restore()
    }
    // Blend the pair of approaches to each opening into the same clay.
    c.globalCompositeOperation='source-atop';
    function blendMouth(b,dx,dy,r){
      if(!b||b.ry<4)return;
      const distance=Math.hypot(dx/b.rx,dy/b.ry)||1;
      const x=b.x+dx/distance,y=b.y+dy/distance;
      const color=dy<0&&abs(dy)>abs(dx)?'#613822':'#8e5032';
      dot(x,y,r,r,glow(x,y,r,color,color+'cf',color+'00'))
    }
    for(let j=0;j<blobs.length;j++){
      const {x,y,u,v,rad}=paths[j];
      const target=blobs[j],source=blobs.find(b=>b.z.id===target.z.from);
      blendMouth(target,x-u,y-v,rad*1.95);
      blendMouth(source,u-x,v-y,rad*1.95)
    }
    for(const {x,y,u,v,rad} of paths){
      const r=random(Math.floor(x+v*131)),dx=u-x,dy=v-y,length=Math.hypot(dx,dy)||1;
      for(let j=0;j<length*.8;j++){
        const f=r(),a=rad*(.45+r()*.67)*(r()>.5?1:-1);
        const xx=x+dx*f+dy/length*a,yy=y+dy*f-dx/length*a;
        const sz=.27+r()**2*1.37;
        dot(xx,yy,sz,sz*.43,j%4?'#3c180c70':'#ffe3ac6f',Math.atan2(dy,dx)+r()-.5)
      }
    }
    restore();
    relief(c,img.width,img.height,scale,ox*scale,oy*scale);
    for(const b of blobs)chamberDetail(b);
    if(paths.length)entrance(tip,end,n);
    // Wash ground texture over the displaced clods, also under magnification.
    if(groundTex){
      c.globalCompositeOperation='source-atop';c.globalAlpha=.74;
      c.scale(.32,.32);
      rect((tip-65)/.32,(G-33)/.32,130/.32,62/.32,c.createPattern(groundTex,'repeat'))
    }
    restore();c=prior;
    return {img,ox,oy,width,height}
  }
  function nestScene(){
    const n=view.nest,rooms=view.rooms||[];
    const tip=X(n),end=G+n.depth*6.4,exists=n.depth>.025||rooms.length;
    const key=[tip,n.depth,n.sealed,n.soil,...rooms.map(z=>[z.id,z.from,z.x,z.y,z.rx,z.ry])].join('/');
    if(!cutCache||cutCache.key!==key){
      const routes=new Path2D(),blobs=[],paths=[],spots=new Map(rooms.map(z=>[z.id,z]));
      const passage=(x,y,u,v,id,rad)=>{
        const d=branch(x,y,u,v,id);
        routes.addPath(d);paths.push({x,y,u,v,rad,p:gallery(x,y,u,v,id,rad)});return d
      };
      if(exists&&!rooms.some(rr=>!rr.from))passage(tip,G,tip,end,7,11.8);
      for(const z of rooms){
        const x=X(z),y=Y(z),rx=max(2,z.rx*12),ry=max(2,z.ry*6.4);
        const parent=spots.get(z.from);
        const d=passage(parent?X(parent):tip,parent?Y(parent):G,x,y,z.id,parent?9.9:11.8);
        blobs.push({z,x,y,rx,ry,p:chamber(x,y,rx,ry,z.id),d})
      }
      cutCache={key,routes,blobs,baked:exists?buildCut(blobs,paths,tip,end,n):null}
    }
    const {routes,blobs,baked}=cutCache;
    if(!baked){
      tr(tip,G);
      fill('M-5 -1L-2 8 5 14 2 21 3 28 0 20 2 14 -4 9 -7 1Z','#301f19');
      line('M4 13L9 14 11 17','#361b16',1.25);restore()
    }else c.drawImage(baked.img,baked.ox,baked.oy,baked.width,baked.height);
    for(let i=0;i<blobs.length;i++){
      // The physical cross-section changes on excavation. Occupancy, the
      // environmental overlays and the waterline are always live data.
      const b=blobs[i],z=b.z=rooms[i],{p,x,y,rx,ry}=b;
      frameHits.push({id:'room:'+z.id,x,y,rx:rx+1,ry:ry+1});
      const damp=clamp((z.humidity-.48)/.4);
      if(damp>.015&&ry>8){
        save();c.clip(p);c.globalAlpha=damp;
        fill(p,grad(y-ry,y+ry,'#1712124f','#34201a07','#2d1d2045'));
        // Pinpoint reflections from moist pores stay fixed to this wall.
        const r=random(19231+z.id);
        for(let j=0;j<29;j++){
          const u=(r()*.82+.1)*Math.PI,sz=.25+r()**3*.78;
          const [a,b]=wallPoint(x,y,rx-3,ry-3,z.id,-u);
          dot(a,b,sz,sz*.87,'#211514a6');
          dot(a+.17*sz,b+.29*sz,.63*sz,.33*sz,'#ccb7a28c',-.47);
          dot(a-.33*sz,b-.42*sz,.38*sz,.21*sz,'#ffecd8ee',-.62)
        }
        restore()
      }
      if(z.water>.005){
        save();c.clip(p);
        const level=y+ry-ry*z.water*1.91;
        rect(x-rx*1.2,level,rx*2.4,ry*2.2,grad(level,y+ry,'#96dad987','#3b777faa'));
        seg('#c9fff3db',.72,x-rx*1.2,level,x+rx*1.2,level);
        for(let j=0;j<6;j++){
          const u=x+sin(j*3.81)*rx*.85;
          seg('#ecfff6bd',.24,u,level+1.1,u+3,level+1.1)
        }
        restore()
      }
    }
    const tunnel=20;
    if(mode==='soil'){
      if(exists)line(routes,'#ffc157a6',tunnel*.62);
      for(const b of blobs)line(b.p,'#ffd786df',1.9);
      for(let j=0;j<3;j++) ring(tip,G-2,27+9*j,6+5*j,'#ffcf76a7',1.15)
    }else if(mode==='trails'||mode==='traffic'){
      for(const e of view.trails||[]){
        if(!(e.strength>0))continue;
        const d=new Path2D();d.moveTo(e.x1*12,e.y1*6.4);d.lineTo(e.x2*12,e.y2*6.4);
        c.globalAlpha=clamp(.22+.9*e.strength);
        line(d,'#135542',3.5+7*e.strength);
        save();c.setLineDash([3.6,6]);c.lineDashOffset=-t*4;line(d,'#8dffcc',1.8+3*e.strength);restore();
        c.globalAlpha=1
      }
    }
    const lens=['water','temperature','traffic','care'].includes(mode);
    if(lens&&!blobs.length){
      const moisture=mode==='water',heat=mode==='temperature';
      if(moisture||heat){
        const v=moisture?n.humidity:clamp((n.temp-4)/27);
        dot(tip,end,88,88,glow(tip,end,88,moisture?'#62d9eb8f':v>.58?'#ffaa5a90':'#89bdd089','#537dba00'))
      }
    }
    for(const {p,x,y,rx,ry,z,d} of blobs){
      const id='room:'+z.id;
      if(lens){
        const humidity=mode==='water',warm=mode==='temperature';
        const score=clamp(humidity?z.humidity:warm?(z.temp-3)/30:mode==='care'?z.brood/12:z.ants/20);
        const col=humidity?'#60ddf1':warm?'hsl('+(208-score*197)+' 85% 64%)':mode==='care'?'#ffc971':'#7cf4bb';
        save();c.globalAlpha=.13+score*.59;
        fill(p,col);if(mode==='traffic')line(d,col,2+score*9);restore();
        line(p,col,1.6)
      }
      if(id===selected||id===hot)line(p,id===selected?'#fff4bf':'#fde8afab',2/cam.k+.75)
    }
  }
  function ring(x,y,rx,ry,col,width){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.strokeStyle=col;c.lineWidth=width;c.stroke()
  }
  function brood(a,k,phase,detail){
    const p=clamp(a.progress||0),zoom=k*cam.k;
    const macro=detail&&(zoom>2.8||a.id===selected||a.id===hot);
    const seed=(a.id||0)*317+9641;
    if(a.stage==='egg'){
      tr(0,0,k);
      dot(.1,.62,4.57,2.51,'#21100d68');
      if(!macro){
        dot(0,0,4.38,2.37,'#f4e1b8');dot(-.67,-.72,2.97,1.24,'#fff7e1');
      }else{
        const shell='M-4.45 .05C-4.5 -1.66 -2.9 -2.48 -.55 -2.42C2 -2.38 4.31 -1.59 4.38 -.17C4.44 1.45 2.21 2.46 -.28 2.38C-2.86 2.3 -4.39 1.64 -4.45 .05Z';
        fill(shell,grad(-2.45,2.4,'#fffbee','#fff7dc','#f6e4bf','#daa975','#f2d898'));
        dot(-.88,-.33,2.91,1.72,glow(-1.3,-.6,3.1,'#fffdf5bd','#fff7d20b'));
        if(p>.28){
          save();c.globalAlpha*=clamp((p-.28)*1.3);
          line('M-2.36 -.39C-2.67 1.02 -.11 .25 1.11 .76S2.95 -.48 1.47 -.72','#ca8e533f',1.06);
          dot(1.27,-.63,.7,.62,'#bc753539');
          line('M-1.68 .62L-1.51 .11M-.89 .68L-.9 .13M-.13 .75L-.05 .18M.86 .85L.92 .38','#fff6da5c',.16);
          restore()
        }
        line(shell,'#ffe7b9b0',.13);
        line('M-3.85 -.91Q-3.11 -2.12 -.61 -2.03M.27 -2L1.17 -1.88','#fffffabb',.2);
        dot(-1.85,-1.26,1.21,.32,'#ffffffa6',-.1);dot(-3.32,-.84,.25,.21,'#fffff9d9');
        line('M1.1 2Q3.42 1.59 3.98 .39','#ffe8afa0',.15)
      }
      restore();return
    }
    if(a.stage==='larva'){
      // A short contraction progresses towards the front. The broad rear stays planted.
      const slow=view.winter,clock=t*(slow?.085:1)+phase*3.13;
      const pulse=pow(max(0,sin(.89*clock+.19*sin(clock*.45))),4)*(slow?.14:1);
      const flex=pulse*(.66+.34*sin(clock*3.4));
      tr(0,0,k*(.59+.41*sqrt(p)));
      line('M-6 -1.28C-7.84 6.57 4.55 8.2 6.15 .58','#27130c58',5.51);
      const n=13;
      function node(i){
        const u=i/n,turn=-.47+3.99*u+u*u*u*.33*flex;
        const x=-6.1*cos(turn)-.51*flex*u*u,y=4.34*sin(turn)-.58-.36*flex*u;
        const b=1.84+1.57*sin(Math.PI*clamp(1.06*u+.084))-.38*u;
        const q=Math.atan2(4.34*cos(turn),6.1*sin(turn));
        return {x,y,b,q}
      }
      if(!macro){
        for(let i=0;i<=n;i+=2){
          const {x,y,b,q}=node(i);
          dot(x,y,2.17,b,'#f3d8a8',q);
          if(detail)dot(x-.33,y-.72,1.69,b*.65,'#fff2cd',q)
        }
      }else{
        const nodes=Array.from({length:n+1},(_,i)=>node(i));
        const skin=new Path2D(),gut=new Path2D(),folds=new Path2D(),shine=new Path2D();
        const hairs=new Path2D(),r=random(seed);
        // Curved sides are joined across the back, so no gaps open during a stretch.
        for(let side of [-1,1]){
          for(let i=0;i<=n;i++){
            const j=side<0?i:n-i,{x,y,b,q}=nodes[j];
            const dx=side*sin(q)*b,dy=-side*cos(q)*b;
            const x1=x+dx*.94,y1=y+dy*.94;
            if(i){
              const prev=nodes[j+side];
              const x0=prev.x+side*sin(prev.q)*prev.b*.94,y0=prev.y-side*cos(prev.q)*prev.b*.94;
              skin.quadraticCurveTo((x0+x1)*.5+dx*.21,(y0+y1)*.5+dy*.21,x1,y1);
            }else{
              const nx=cos(q)*b,ny=sin(q)*b;
              if(side<0)skin.moveTo(x-dx*.94,y-dy*.94);
              skin.bezierCurveTo(x-dx*.87+nx*side*1.19,y-dy*.87+ny*side*1.19,x1+nx*side*1.19,y1+ny*side*1.19,x1,y1)
            }
            if(side<0&&i>0&&i<n){
              const sx=cos(q)*.56,sy=sin(q)*.56;
              folds.moveTo(x1,y1);folds.quadraticCurveTo(x+sx,y+sy,x-dx*.88,y-dy*.88);
              shine.moveTo(x1-sx*.35,y1-sy*.35);shine.quadraticCurveTo(x+sx*.37,y+sy*.37,x-dx*.5,y-dy*.5);
              if(i<11)gut.lineTo(x+dx*.13,y+dy*.13)
            }
            if(i>0&&i<n&&r()>.23){
              hairs.moveTo(x1,y1);hairs.quadraticCurveTo(x1+dx*.19,y1+dy*.19,x1+dx*.31-.47*cos(q),y1+dy*.31-.47*sin(q))
            }
          }
        }
        skin.closePath();
        fill(skin,grad(-5.6,7.2,'#f7e6bb','#fff6dc','#f1d7ae','#fff1cb','#e4b77e','#a66439'));
        save();c.clip(skin);
        line(gut,'#bd754e35',3.2);line(gut,'#b8794b2e',1.87);
        line(folds,'#85431f23',.64);line(folds,'#9143224b',.17);line(shine,'#fffbe27e',.22);
        for(let i=0;i<n;i++){
          const {x,y,b,q}=nodes[i];
          dot(x-.38,y-b*.44,.64,b*.41,glow(x-.61,y-b*.52,1.32,'#fffdefb4','#fffcdb00'),q);
          if(i>1&&i<11)dot(x-sin(q)*b*.62,y+cos(q)*b*.62,.135,.094,'#ae6e4594',q)
        }
        restore();line(skin,'#fde7bba8',.13);line(hairs,'#faecbe92',.083)
      }
      const tip=node(n);
      tr(tip.x,tip.y,1,tip.q-.24-.19*flex);
      dot(.85,.04,1.55,1.48,macro?grad(-1.43,1.49,'#b27041','#d6a565','#f4d9a7'):'#ba7b42');
      if(macro){
        dot(1.01,.54,.73,.41,'#fff4c683');
        line('M.52 -.96Q1.1 -.59 1.79 -.78M.67 .97Q1.15 .7 1.71 .81','#8b452d86',.15);
        for(const s of [-1,1])seg('#68371d',.25,1.86,s*.56,2.46,s*.36,2.51,s*(.21-.14*flex))
      }
      restore();restore();return
    }
    tr(0,0,k,-.05);
    dot(0,.81,11.77,5.55,'#25120d66');
    if(!macro){
      dot(0,0,11.64,5.19,p>.74?'#c69765':'#e1b57b');
      dot(-.43,-1.05,10.3,3.57,p>.74?'#e1bc8f':'#ffe1a9')
    }else{
      const silk='M-11.9 -.4C-11.77 -3.88 -7.98 -5.11 -3.42 -5.2C1.31 -5.26 6.72 -5.61 9.54 -3.76Q12.02 -2.12 11.91 .12C11.68 3.55 8.57 5.22 4.7 5.29C-1.11 5.43 -5.94 5.31 -8.44 4.27Q-12.08 2.73 -11.9 -.4Z';
      fill(silk,grad(-5.3,5.34,'#d3ac75','#ffebbc','#f7d79d','#e4b77b','#ae7041','#d9975c'));
      save();c.clip(shape(silk));
      if(p>.26){
        save();c.globalAlpha*=clamp((p-.26)*.6);
        dot(-4.79,.12,4.79,3.26,'#925836',.11);dot(2.17,.4,2.85,2.7,'#975831');
        dot(6.57,-.31,3.08,2.84,'#95522b',.07);
        line('M4 -.3L1 -2L-1 -3L-5 -2M4 .54L1 2.54L-2 2.36L-3 .76M7 .72Q6 2.46 4.19 2.67L2 1.91','#82412d',.6);
        if(p>.58){c.globalAlpha*=clamp((p-.58)*3);dot(7.13,-1.75,1.09,.75,'#452722',.35)}
        restore()
      }
      rect(-12,-6,24,12,grad(-5.4,5.42,'#ffde9c8b','#f8d39f08','#e8b17339','#89501e50'));
      const r=random(seed);
      for(const col of ['#965b343a','#fff8cb80','#fff1c57d']){
        const fibers=new Path2D();
        for(let i=0;i<52;i++){
          const x=-14+r()*25,y=r()*12-6,b=1.7+r()*10,h=(r()-.5)*7;
          fibers.moveTo(x,y);fibers.bezierCurveTo(x+b*.42,y+h*.24,x+b*.87,y+h+(r()-.5)*3,x+b,y+h)
        }
        line(fibers,col,.067)
      }
      dot(-2.2,-3.3,8.37,.81,'#fffde435',-.08);
      restore();line(silk,'#ffe9b883',.2);
      line('M-10.63 -2.39Q-8 -5.38 -.7 -5M4.07 -4.94Q8.94 -5.26 10.73 -2.31','#ffefc292',.21)
    }
    dot(-10.39,.31,.98,1.41,'#69361fdd',-.16);
    if(macro)dot(-10.62,-.08,.57,.78,glow(-10.66,-.31,.83,'#bc7843c2','#bc78430a'),-.16);
    restore()
  }
  // Only rigid cuticle plates are cached. Legs, feelers, jaws and the
  // articulation between plates stay independent at every magnification.
  const plates=new Map();
  function cuticle(key,x,y,w,h,paint){
    const k=cam.k*dpr>26?19:cam.k*dpr>9?13:6;
    key+='@'+k;
    let tile=plates.get(key);
    if(!tile){
      const prior=c;
      tile=canvas(w*k,h*k);c=tile.getContext('2d');
      c.scale(k,k);c.translate(-x,-y);c.lineCap=c.lineJoin='round';
      paint();c=prior;plates.set(key,tile);
      if(plates.size>75)plates.delete(plates.keys().next().value)
    }
    c.drawImage(tile,x,y,w,h)
  }
  function insect(a,phase,side,walking,detail,p){
    const queen=a.stage==='queen'||a.stage==='gyne',winged=a.stage==='gyne'||a.stage==='male';
    const pale=a.stage==='worker'?clamp(1-(a.progress||0)*1.25):0;
    const tint=Math.round(pale*6),soft=tint/6;
    const ochre=(dark,light)=>'rgb('+dark.map((v,i)=>Math.round(mix(v,light[i],soft))).join(',')+')';
    const shell=tint?ochre([21,17,17],[141,80,37]):'#141317';
    const joint=tint?ochre([62,32,19],[169,91,30]):'#3b211b';
    const copper=tint?ochre([153,85,41],[240,165,63]):'#a15c32';
    const gloss=tint?'#ffdc90':'#e6b475',rim=tint?'#ffe8b28e':'#f2bf7f80';
    const key=(side?'s':'d')+(queen?'q':a.stage==='male'?'m':'w')+tint;
    const fine=detail&&(queen||a.id===selected||a.id===hot||cam.k*(p.s||.3)>1.05);
    const turn=p.turn||0,touch=clamp(p.touch||0),tight=side?0:clamp(p.tight||0);
    const groom=side||!detail?0:(p.groom||0),rub=abs(groom),comb=clamp(p.comb||0);
    const care=side?null:p.look;
    const cycle=p.stride||0,step=walking?sin(cycle*TAU):0;
    const breath=(sin(phase*1.68+.82*sin(.53*phase))+.35*sin(phase*3.6))*.69;
    const sweep=sin(phase*1.28+.48*sin(phase*2.4)),bite=a.carry?.05:care?.scan>.01?.52*care.scan-.43*care.brush+.11*sin(phase*9.1)*care.press:touch*(.5+.5*sin(phase*10.5))+.1*abs(sweep);
    const headPitch=side?.07+.054*sweep+.26*touch:.16*turn+.27*groom+(.067*sweep+.024*sin(phase*4.3))*(1-rub)*(1-touch);
    const headTilt=care?mix(headPitch,.031*sin(care.r*47)+.013*sin(care.r*89),care.care):headPitch;
    const headY=side?-1+.42*sweep+2.9*touch:8*headTilt;
    const antennaX=25.1+(care?.brush||0)*.55,mx=cos(headTilt),my=sin(headTilt);
    const headPt=(x,y)=>[antennaX+x*mx-y*my,headY+x*my+y*mx];
    const ca=cos(p.rot||0),sa=sin(p.rot||0),size=p.s||1;
    const bodyY=side?-.52*abs(step)+touch*.64:step*.41*(1-tight);
    const scute=(lo,hi)=>grad(lo,hi,...(tint?[
      '#ffe4a5',ochre([85,74,68],[245,191,108]),ochre([42,33,30],[220,151,73]),
      shell,ochre([9,9,13],[106,59,23]),ochre([63,35,23],[183,101,40])]:
      ['#a48d6f','#625a50','#302d2b','#19191d','#101016','#171016','#693f27']));
    const glossCoat=(x,y,r)=>glow(x,y,r,'#ebf5ff65','#a0cada23','#6c9eaf00');
    // Short cuticular hairs. A fixed seed keeps them still between frames.
    function hairs(b,l,r,hi,n,seed){
      const rng=random(seed);
      for(let i=0;i<n;i++){
        const x=mix(b,l,rng()),y=mix(r,hi,rng()),a=(.23+rng()*.5)*Math.sign(y);
        const w=.06+rng()*.076,d=.41+rng()*1.15;
        const shine=i%3?'#fcd9a044':'#fbefcd6b';
        seg('#0505076c',w*1.31,x,y+.12,x-d,y+a+.07);
        seg(shine,w,x,y,x-d,y+a*.73);
        dot(x,y,.116,.065,'#1307098a',-.32);
        dot(x,y+.08,.084,.042,'#f9cc9b63',-.28)
      }
    }
    function stipple(rx,ry,n,seed){
      const r=random(seed);
      for(let j=0;j<3;j++){
        const group=new Path2D();
        for(let i=0;i<n;i++){
          const x=(r()-.5)*2*rx,y=(r()-.5)*2*ry;
          group.moveTo(x,y);group.lineTo(x-r()*.29,y+.04)
        }
        line(group,['#0100073b','#f2e3ce33','#fff2c821'][j],.06+j*.022)
      }
    }
    function eye(x,y,rx,ry,ang){
      tr(x,y,1,ang);c.scale(rx,ry);
      dot(0,0,1.13,1.1,'#c8995d88');
      dot(0,0,1.05,1.03,'#111115');
      dot(-.03,-.04,.94,.9,glow(-.32,-.47,1.45,'#c3d6d8','#494b4d','#171618','#06050a','#3b2822'));
      for(let i=-6;i<=6;i++)for(let j=-7;j<=7;j++){
        const px=.14*i+(j%2)*.07,py=j*.116;
        if(px*px+py*py<.8){
          dot(px,py,.062,.061,'#0303087b');
          dot(px-.014,py-.015,.04,.021,'#eddcd03f')
        }
      }
      dot(-.32,-.49,.23,.12,'#fff7dfce',-.48);dot(.17,-.63,.07,.07,'#fffade');
      restore()
    }
    function abdomen(){
      const outline='M0 0C0 -9 -10 -15 -21 -15.1C-33 -15.2 -43 -9.4 -46.5 -.7L-47.5 1.5Q-46 1.4 -45 3C-39 11.1 -29 14.7 -19 14Q-3 13 0 0Z';
      line(outline,rim,.77);fill(outline,scute(-15,14));
      save();c.clip(shape(outline));
      dot(-23,-7,31,19,glossCoat(-22,-9,21));
      // Overlapping abdominal tergites with translucent cuticle at each seam.
      for(const [x,w] of [[-39,7],[-32,9],[-23,10],[-13,12]]){
        tr(x,0);c.scale(w/10,1);
        const panel='M2 -16C-6 -8 -6 7 2 16H12Q4 0 12 -16Z';
        const seam='M2 -16C-6 -8 -6 7 2 16';
        fill(panel,tones(c.createLinearGradient(-5,0,8,0),['#00000961','#10101805','#ffdfba12','#ffb56822']));
        line(seam,'#0b0808ad',1.65);line(seam,'#e5b26e93',.76);
        line('M2 -15C-5 -6 -5 8 1 14','#2018139c',.73);
        line('M1 -14Q-3 -9 -3.7 -3','#f8dba571',.49);
        line('M1 -13Q6 -10 4 -6','#f5f6fa35',.69);
        dot(1,-9,3.5,1.25,'#fff3cc31',-.08);
        restore()
      }
      fill('M-44 -6Q-25 -13 -5 -5Q-18 -10 -43 -3Z','#d8eaff29');
      fill('M-42 -5C-28 -12 -19 -12 -12 -9Q-32 -9 -42 -5Z','#fff2cd55');
      line('M-31 -9.6Q-28 -10.5 -24 -10.4M-21 -10.6L-18 -10.4','#fffafaab',.38);
      line('M-39 3Q-21 14 -4 5','#efa15742',.88);
      if(side){
        line('M-45 1Q-22 9 -1 2','#090910c4',1);
        line('M-44 1.6Q-24 9.7 -2 2.6','#bc844d8c',.48)
      }
      tr(-22,0);stipple(24,16,1063,691);restore();
      hairs(-44,-2,-14.5,13,385,614);
      restore();
      for(let i=0;i<28;i++){
        const x=-45+i*1.51,v=sqrt(max(0,1-((x+23)/23)**2)),s=i%2?1:-1;
        seg('#f8d9986f',.117,x,12.8*s*v,x-2.05,15.2*s*v)
      }
      for(let i=-3;i<4;i++)seg('#e2aa6592',.12,-45,i*.72,-48-abs(sin(i))*.7,i*1.5)
    }
    function thorax(){
      const outline=side?'M-14 1Q-14 -5 -10 -8C-7 -15 6 -16 9 -10Q14 -8 14 -2Q14 7 5 6L-7 5Z':
        'M-14 0C-14 -6 -9 -8 -6 -9Q1 -13 8 -10Q13 -8 14 0Q13 8 8 10Q1 13 -6 9Q-9 8 -14 0Z';
      line(outline,rim,.74);fill(outline,scute(side?-14:-11,side?7:11));
      save();c.clip(shape(outline));
      if(side){
        fill('M-9 -7Q-4 -17 6 -13Q10 -12 6 -6Q0 -2 -9 -7Z',scute(-14,-4));
        fill('M8 -10Q12 -11 14 -3L11 3Q4 -3 8 -10',scute(-9,2));
        line('M-12 -3Q-9 -8 -6 -5L-5 2L1 4M-5 -3Q1 -1 5 -3L7 3M-2 -4L-1 -1','#120e12',1.1);
        line('M-11 -4Q-8 -7 -6 -4L-5.5 1M-4 -2Q3 0 5 -2L7 3M7 -8L10 -7','#c09d778a',.49);
        line('M-5 -11Q0 -14 5 -11M10 -7L11 -5','#fff5dabb',.69)
      }else{
        const neck='M4 -9Q13 -9 14 0Q13 9 4 9Q9 0 4 -9Z';
        const rear='M-2 -9Q-9 -3 -2 10Q-12 8 -12 0Q-12 -8 -2 -9';
        fill(rear,scute(-9,9));line(rear,'#07060b9e',.88);
        fill(neck,scute(-9,9));line(neck,'#130d0bbb',.92);
        fill('M-6 -6Q-2 -12 4 -7Q9 -3 5 5Q-3 10 -7 4Q-11 -2 -6 -6',scute(-8,7));
        line('M-7 -3Q-4 -9 2 -7M7 -7Q10 -7 11 -5M-11 -2Q-10 -5 -7 -6','#dddcc695',.68);
        line('M-6 5Q-1 10 4 6M6 8L9 7','#9c75449d',.76)
      }
      dot(2,-5,14,9,glossCoat(.3,-6,12));
      stipple(14,14,539,1112);
      hairs(-14,14,-14,9,214,4523);
      if(queen){
        for(const sideSign of side?[-1]:[-1,1]){
          tr(-3.8,sideSign*(side?5.1:7.5),1,-sideSign*(side?-.19:.26));
          dot(0,0,3.65,1.69,'#170f0e');dot(.2,0,2.81,1.19,'#754121');
          line('M-2 .1L-.2 -.53L2 .31M-3 1Q0 2 3 .78','#dfb072bc',.52);
          restore()
        }
      }
      restore()
    }
    function face(){
      const outline=side?'M-9 -4Q-7 -12 1 -11Q10 -11 11 -2Q12 4 8 8L4 10Q-8 8 -10 2Q-11 -1 -9 -4Z':
        'M-10 -4C-9 -10 -6 -11 -2 -11Q7 -11 10 -5Q12 0 10 5Q6 11 -2 11Q-9 11 -10 4Q-9 0 -10 -4Z';
      line(outline,rim,.85);fill(outline,scute(-11,11));
      save();c.clip(shape(outline));
      dot(-.4,-5,13,9,glossCoat(-.4,-5,10));
      stipple(12,11,361,948);
      hairs(-10,9,-10,10,188,332);
      restore();
      if(side){
        line('M-7 -6Q-3 -11 1 -9M-6 4Q0 9 5 8M6 -4L8 -4L10 0','#e6c091ac',.47);
        eye(-.48,-3,3.34,3.75,.19);
        dot(6.3,-2,1.63,1.6,'#201310');dot(6.1,-2.34,.8,.8,'#ce8f51')
      }else{
        for(const s of [-1,1]){
          save();c.scale(1,s);
          eye(.4,8.75,3.11,2.13,-.26);
          line('M-7 6Q-4 10 1 9M7 6L9 4M2 2Q6 2 8 4','#d1ae728b',.55);
          line('M-1 2Q4 1 6 3L9 2','#100f1499',1.04);
          dot(5.8,3.3,1.37,1.45,'#100b0b');dot(5.63,3.3,.79,.81,'#b6763a');
          for(let i=0;i<5;i++)seg('#e4ba828e',.23,9.2,1+i,12+i*.17,1+i*1.3);
          restore()
        }
        if(queen||winged)for(const [x,y] of [[-4,-2.1],[-4,2.1],[-2.5,0]]){
          dot(x,y,.9,.84,'#161319');dot(x+.15,y-.27,.37,.33,'#e6f7f596')
        }
        line('M-7 -5Q-2 -8 2 -5M6 -6L8 -5','#fff1dba6',.59)
      }
    }
    // Sweep a flexible chain from each scape. During grooming the foreleg
    // follows a point along the same chain as the antenna folds back.
    const feelers=[];
    let rake;
    function antenna(s){
      const g=groom*s>0?rub:0;
      const clock=phase*(s===1?1.03:.94)+s*1.84;
      const beat=clock*3.76+.89*sin(clock*3.28+.8);
      const scan=.6*sin(clock*2.5)+.4*sin(.87*clock);
      const baseX=5.9,baseY=side?-2:s*3.3;
      let aim=side?-.61+.38*s+.34*scan+.39*touch:
        s*mix(1.02+.32*scan-.2*touch-.45*tight,2.28-.67*comb,g);
      let bend=side?.27-.29*s+.35*sin(beat)+.18*touch:
        s*mix(-.22+.44*sin(beat)+.2*scan-.63*touch-.2*tight,3.38-.57*comb,g);
      // The distal segments lie on a short arc. Its chord and the rigid scape
      // form a triangle with the chosen point on the curved surface of the egg.
      let arc=0,finger=0;
      if(care&&detail&&care.scan>0){
        const lead=s>0?.046:0,q=care.r-lead;
        finger=pulse(q,.09,.141,.319,.151)*care.scan;
        const target=care.b;
        const ux=(target.x-p.sx)/size,uy=(target.y-p.sy)/size;
        const ax=ux*ca+uy*sa-antennaX,ay=uy*ca-ux*sa-headY;
        const radius=clamp(care.radius/size,2,8);
        const tickle=.48+.42*sin(q*43.8+s*.76)+.1*sin(q*113);
        const alpha=s*(1.86+.74*tickle);
        const rel=alpha+p.rot+headTilt-target.theta;
        const surface=target.a.stage==='egg'?target.s/size/Math.hypot(cos(rel)/4.4,sin(rel)/2.4):radius;
        const contact=surface*(.99+.13*sin(q*63+s));
        const dx=mx*ax+my*ay-baseX+contact*cos(alpha);
        const dy=my*-ax+mx*ay-baseY+contact*sin(alpha);
        const d=max(.01,Math.hypot(dx,dy));
        arc=-s*(.34+.17*sin(31*q)+.08*scan);
        const chord=1.7*sin(arc/2)/sin(arc/22);
        const elbow=dir(dx,dy)+s*Math.acos(clamp((d*d+14.6**2-chord**2)/(29.2*d),-1,1));
        aim=tween(aim,elbow,finger);
        const hooked=dir(dx-14.6*cos(elbow),dy-14.6*sin(elbow));
        bend=tween(bend,hooked,finger)
      }
      let x=baseX+14.6*cos(aim),y=baseY+14.6*sin(aim);
      const tip=[[x,y]];
      for(let j=detail?1:11;j<=11;j++){
        const u=j/11;
        const curl=u*(g*.47*s+(1-g)*(.4*scan+.245*sin(beat-u*.9)+.09*sin(beat*1.91-u*1.29)));
        const ang=bend+mix(curl,(j-6)/11*arc,finger);
        const len=detail?1.7:18.7;
        x+=len*cos(ang);y+=len*sin(ang);
        if(side)y=min(y,(21-headY-my*x)/mx);
        else y=s*max(.91,s*y);
        tip.push([x,y])
      }
      if(g&&detail){
        const z=1+comb*8.8,i=Math.floor(z),f=z-i;
        rake=headPt(mix(tip[i][0],tip[i+1][0],f),mix(tip[i][1],tip[i+1][1],f))
      }
      if(care&&detail){
        const [px,py]=headPt(x,y);
        care.tips.push({x:p.sx+size*(ca*px-sa*py),y:p.sy+size*(sa*px+ca*py),contact:finger})
      }
      feelers.push({s,baseX,baseY,tip})
    }
    if(care)care.tips=[];
    antenna(-1);antenna(1);
    function feel({baseX,baseY,tip}){
      const [bx,by]=tip[0];
      if(!detail){seg(joint,1.78,baseX,baseY,bx,by,...tip[1]);return}
      if(detail){
        seg(rim,1.97,baseX,baseY,bx,by);
        seg('#ffe39d36',1.47,...tip.flat())
      }
      seg(joint,1.34,baseX,baseY,bx,by);
      const phi=dir(bx-baseX,by-baseY);
      if(fine){
        tr(baseX,baseY,1,phi);
        fill('M0 -.26Q7 -1.2 14.6 -.61L14.6 .66Q9 .82 0 .26Z',grad(-.97,.84,'#cda06a',copper,joint,'#170d09'));
        line('M2.4 -.44L5.8 -.5M10 -.5L13 -.4','#fbd7ad9c',.131);
        for(let j=1;j<10;j++){
          const d=j*1.36,s=j%2?1:-1;
          seg('#ecc7997d',.085,d,s*.52,d+.88,s*(.91+.28*sin(j*4.8)))
        }
        restore()
      }else seg('#c480446c',.38,baseX,baseY-.36,bx,by-.35);
      seg(joint,.81,...tip.flat());
      dot(bx,by,1.22,1.18,joint);
      if(detail){
        dot(bx-.14,by-.27,.67,.59,'#b079447a');
        for(let i=1;i<tip.length;i++){
          const [x,y]=tip[i],[xx,yy]=tip[i-1],ang=Math.atan2(y-yy,x-xx);
          const k=i/11,g=.385+.082*k+.24*k**3;
          const u=(x+xx)*.5,v=(y+yy)*.5;
          dot(u,v,.89,g,i<7?joint:'#5e321e',ang);
          dot(u+.09*sin(ang),v-.09*cos(ang),.63,g*.49,'#e7a55463',ang);
          if(fine){
            dot(u-.14*cos(ang)+.18*sin(ang),v-.14*sin(ang)-.18*cos(ang),.35,g*.22,'#fee6b8a3',ang);
            const offset=ang+(i%2?1:-1)*1.17;
            seg('#fbd6a988',.089,u,v,u+(g+.63)*cos(offset),v+(g+.63)*sin(offset));
          }
        }
      }
    }
    function limb(x,y,xx,yy,b,d,col){
      const v=xx-x,u=yy-y,len=Math.hypot(v,u)||1;
      if(detail)seg('#e9b07146',b+.54,x,y,xx,yy);
      seg(col,b*.82,x,y,xx,yy);
      if(fine){
        dot((x+xx)*.5,(y+yy)*.5,len*.51,b*.58,col,Math.atan2(u,v));
        const nx=-u/len,ny=v/len;
        const back=tones(c.createLinearGradient(x-nx*b*.55,y-ny*b*.55,x+nx*b*.55,y+ny*b*.55),
          ['#331b1066','#bf7b424d','#fff2bd40','#2a150b72','#100908ad']);
        dot(x+v*.46,y+u*.46,len*.505,b*.58,back,Math.atan2(u,v));
        seg('#f8d291ad',.32,x+v*.18,y+u*.18-b*.31,x+v*.5,y+u*.5-b*.31);
        for(let k=0;k<d;k++){
          const px=x+v*(k+1)/(d+1),py=y+u*(k+1)/(d+1);
          const s=k%2?1:-1;
          seg('#42281dd1',.22,px,py,px+2*(v-s*u)/len,py+2*(u+s*v)/len)
        }
      }else if(detail)seg(copper,.65,x,y-.55,xx,yy-.55)
    }
    function hinge(x,y,r,col){
      dot(x,y,r,r*.94,col);
      if(fine){
        dot(x-.14,y-.12,r*.89,r*.87,glow(x-.42*r,y-.5*r,r*1.5,'#eec59b9c','#97533772','#26140b42'));
        dot(x-.29*r,y-.46*r,r*.28,r*.17,'#f8dfa6a1',-.23)
      }
    }
    // Stance covers 56% of a stride. In the camera plane the tarsal
    // claws keep their world coordinates until the foot actually lifts.
    const feet=p.feet||(p.feet=[]);
    function leg(s,j){
      const index=(s<0?0:3)+j,front=s>0;
      const f=(cycle+.5*((j+Number(front))%2)+1)%1;
      const u=clamp((f-.56)/.44),swing=sin(u*Math.PI);
      const g=j===0&&groom*s>0?rub:0;
      const stride=(p.reverse?-1:1)*25*(f<=.56?.28-f:.56*(u*u*(3-2*u)-.5));
      const hip=8-j*8,hipY=(side?3:s*3)+bodyY,bend=side&&s<0;
      const brace=p.dest.watch&&j===0;
      const yBase=side?(bend?19.75:22):s*([brace?21:22,29,23][j]*(1-tight*.45));
      const xBase=side?(bend?[39,6,-36]:[32,-7,-45])[j]:[brace?27:33,-4,-41][j];
      let ankleX=xBase+stride*(1-.34*turn*s),ankleY=yBase;
      const old=feet[index],stance=walking&&f<=.56;
      const onLand=Number.isFinite(p.sx)&&Number.isFinite(p.sy);
      const floor=side?(bend?19.75:22):yBase;
      if(stance&&old?.planted&&old.side===side&&f>=old.f&&onLand){
        const dx=(old.x-p.sx)/size,dy=(old.y-p.sy)/size;
        ankleX=clamp(dx*ca+dy*sa,xBase-10,xBase+10);
        if(!side)ankleY=clamp(dy*ca-dx*sa,yBase-6.2,yBase+6.2)
      }else if(!walking&&old?.side===side&&old.cycle===cycle){
        ankleX=old.ax;
        if(!side)ankleY=old.ay
      }
      if(old?.side===side&&walking&&(!stance||!old.planted||f<old.f)){
        const slew=abs(old.cycle-cycle)*62+abs(phase-old.t)*14;
        ankleX=clamp(ankleX,old.ax-slew,old.ax+slew);
        if(!side)ankleY=clamp(ankleY,old.ay-slew,old.ay+slew)
      }
      const footfall=p.contacts?.[index];
      if(footfall){
        const dx=(footfall.x-p.sx)/size,dy=(footfall.y-p.sy)/size;
        ankleX=dx*ca+dy*sa;ankleY=dy*ca-dx*sa
      }
      const lift=footfall?footfall.lift:walking?swing:old?max(0,old.lift-abs(phase-old.t)*6):0;
      feet[index]={side,cycle,f,lift,t:phase,planted:(footfall?!footfall.until:stance)&&onLand&&!g,ax:ankleX,ay:ankleY,
        x:p.sx+size*(ca*ankleX-sa*ankleY),y:p.sy+size*(sa*ankleX+ca*ankleY)};
      ankleY-=lift*(side?6.3:s*(3.4-tight));
      const foot=side?[7,-6,-8][j]:[7,-4,-8][j],reach=side?1.5:s*(3-tight);
      let ax=ankleX-foot,ay=ankleY-reach;
      if(g){
        ax=mix(ax,rake[0],g);ay=mix(ay,rake[1],g);
        ankleX=mix(ankleX,rake[0]+3.8,g);ankleY=mix(ankleY,rake[1]+s*5.2,g)
      }
      const baseX=hip+[2,-.5,-2.85][j],baseY=hipY+(side?1.75:s*3);
      // Solve the projected knee above its ankle. Shortening in a dorsal
      // view accounts for the femur lifting out of the plane of the ground.
      let kx,ky;
      if(side){
        const vx=ax-baseX,vy=ay-baseY,L=Math.hypot(vx,vy)||1;
        const a1=[14,12,18][j],a2=[18,19,24][j];
        const along=(L*L+a1*a1-a2*a2)/(2*L),rise=sqrt(max(0,a1*a1-along*along))*(j===0||j===1&&bend?1:-1);
        kx=baseX+(vx*along+vy*rise)/L;ky=baseY+(vy*along-vx*rise)/L
      }else{
        kx=mix([16,1,-21][j]+.29*(ax-xBase+foot),14.8+.21*(ax-18),g);
        ky=mix(s*([16,17,17][j]*(1-.46*tight)-lift)+.29*(ay-yBase+reach),s*11.3,g)
      }
      const color=bend?'#4a2e20':joint;
      if(!detail){
        seg(color,2.28,hip,hipY,kx,ky,ax,ay,ankleX,ankleY);return
      }
      if(fine){
        if(side)dot(ankleX-foot*.4,floor+.33,5.1-.7*lift,1.22,walking&&lift>.5?'#34190e27':'#2a160e79');
        else{
          const spread=2.2+lift*1.2;
          seg('#1a0d0a42',3.3,baseX-1,baseY+3,kx-1,ky+spread,ax-.3,ay+lift*.8,ankleX,ankleY+.48)
        }
      }
      limb(hip,hipY,baseX,baseY,3.1,0,color);
      limb(baseX,baseY,kx,ky,2.9,3,bend?color:shell);
      limb(kx,ky,ax,ay,1.94,5,color);
      if(!fine)limb(ax,ay,ankleX,ankleY,1.12,0,color);
      hinge(kx,ky,1.48,color);hinge(ax,ay,1.11,color);
      if(fine){
        hinge(baseX,baseY,1.7,color);
        // Five tarsal pieces flex above the point of purchase. Only the tip
        // stays planted through stance; the paired claws curl as it lifts.
        let px=ax,py=ay;
        const arc=side?-1:-s;
        const toe=dir(ankleX-ax,ankleY-ay);
        for(const [i,u] of [.39,.596,.75,.88,1].entries()){
          const dx=mix(ax,ankleX,u),dy=mix(ay,ankleY,u)+arc*sin(u*Math.PI)*(.63+.68*lift);
          const len=Math.hypot(dx-px,dy-py),ang=dir(dx-px,dy-py);
          tr(px,py,1,ang);
          const k=.59-.049*i;
          dot(len*.49,0,len*.57,k,color);
          seg('#d698628b',k*.38,len*.22,-k*.46,len*.72,-k*.52);
          dot(len,0,k*.71,k*.91,'#211111');
          seg('#593121ce',.165,len*.4,k*.45,len*.75+.76,k+.38);
          restore();px=dx;py=dy
        }
        tr(ankleX,ankleY,1,toe);
        for(const v of [-1,1]){
          save();c.scale(1,v*(side?.54:1));
          line('M-.12 0Q.34 .9 1.22 .83Q1.55 .73 1.56 .42',color,.35);
          line('M.12 .28Q.51 .78 1.19 .73','#d89c5b9e',.108);restore()
        }
        restore();
        seg(copper,.38,ax,ay,ax+2*Math.sign(foot),ay+(side?1.2:-s*1.3));
        if(g)seg('#dfa466',.55,ax,ay,ax-2.35*g,ay+s*1.6*g)
      }
    }
    for(const s of [-1,1])for(let j=2;j>=0;j--)if(!(side&&s>0)&&!(groom*s>0&&j===0))leg(s,j);
    tr(0,bodyY);
    dot(14,0,5.4,3.6,detail?scute(-3,4):shell,headTilt);
    dot(-15,0,9.4,2.3,joint);dot(-17,-1,3.3,5.4,detail?scute(-6,4):shell,-.23);
    if(fine)line('M-20 -1Q-19 -6 -17 -6L-15 -4','#d9ac798e',.63);
    tr(-19,side?-1:.1,queen?1:.8,(side?.035+.033*touch:.11*turn*(1-tight))+.016*breath+.02*step);
    c.scale(1+.007*breath,1+.017*breath);
    if(detail)cuticle(key+'a',-51,-18,54,36,abdomen);
    else dot(-22,0,24,15,shell);
    if(a.source>0&&/蜜|液|糖|花/.test(a.carry)){
      dot(-22,1,14,8,glow(-22,1,14,'#fac4688a','#da6f3838','#f18f3900'))
    }
    restore();
    tr(0,0,1,step*.009);c.scale(1,queen?1:.72);
    if(detail)cuticle(key+'t',-16,-16,33,30,thorax);
    else dot(0,0,14,9,shell);
    restore();restore();
    if(side)for(let j=2;j>=0;j--)leg(1,j);
    if(winged)for(const s of [-1,1]){
      tr(0,side?-4:0,1,(side?.18:s*.34)+.02*sin(phase*3+s));c.scale(1,s);
      fill('M0 1C-23 0 -58 -18 -60 -5C-59 3 -37 11 0 1','#f3ebd979');
      line('M0 1C-23 0 -58 -18 -60 -5C-59 3 -37 11 0 1M-4 1L-48 -6M-20 2L-33 -4M-42 -5L-48 2M-48 -6L-53 0M-15 1L-27 -3','#dbc690',.55);
      restore()
    }
    tr(antennaX,headY,1,headTilt);
    if(side)feel(feelers[0]);
    for(const s of [-1,1]){
      tr(6,side?5:4*s,1,side?.02+s*(.08+bite*.17):s*(bite*.36-.07));
      c.scale(1,side?.67*s:s);
      const jaw='M0 -1Q3 2 7 -1L10 -4L9 -1L8 -.8L8 .2L6 .63L5 1.7Q1 4 0 2Z';
      if(detail)line(jaw,'#e6a15782',1.04);
      fill(jaw,joint);line('M1 1Q6 2 8 -1',copper,.58);
      restore()
    }
    if(detail)cuticle(key+'h',-13,-14,28,28,face);
    else dot(0,0,11,10,shell);
    if(!side)feel(feelers[0]);
    feel(feelers[1]);
    if(a.carry&&!(a.carryId&&poses.has(a.carryId))){
      const text=String(a.carry);
      tr(20,side?5:0,1,-.17+.07*step);
      if(/土/.test(text))stone(0,0,.28,-.23,true);
      else if(/幼|卵|蛹/.test(text)){
        tr(0,0,1,.78);brood({stage:text.includes('幼')?'larva':text.includes('蛹')?'pupa':'egg'},1.1,0,true);restore()
      }else if(!/蜜|液|糖|花/.test(text)){
        dot(0,0,7.8,4.6,grad(-5,5,'#e6ab60','#aa5730','#4a271b'),.72);
        seg('#43251e',1,-5,-4,1,-1,3,4,8,7);
        seg('#65321d',.7,1,-1,6,-2,7,-4)
      }
      restore()
    }
    restore();
    if(groom)leg(groom>0?1:-1,0)
  }
  const young=a=>a.stage==='egg'||a.stage==='larva'||a.stage==='pupa';
  const phaseOf=id=>(Number(id)*2.314%9.7);
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
  const pulse=(x,start,rise,hold,fall)=>smooth((x-start)/rise)*(1-smooth((x-start-rise-hold)/fall));
  const dir=(x,y)=>Math.atan2(y,x);
  const angleGap=(a,b)=>Math.atan2(sin(b-a),cos(b-a));
  function circle(a){return a.stage==='egg'?4:a.stage==='larva'?7:10}
  // The simulation records one sample per hour. Spread overlapping specimens
  // on the visible face of their own room, without changing saved coordinates.
  // At founding, only the front arc of the clutch is accessible to the queen.
  // Keep food-dependent larvae within reach; never let her sweep through an egg
  // to reach one hidden at the back. These are camera coordinates only.
  function firstNursery(q,clutch,z){
    const rx=z.rx*12,ry=z.ry*6.4,cx=X(z),cy=Y(z);
    if(!q||!clutch.length||clutch.length>18||rx<52||ry<24||z.ants>4)return;
    const width=b=>b.s*(b.a.stage==='egg'?3.99:b.a.stage==='pupa'?9.33:5.24+2.69*sqrt(b.a.progress||0));
    const area=clutch.reduce((s,b)=>s+Math.PI*width(b)**2,0);
    const shrink=clamp(sqrt(rx*ry*.345/area),.58,1);
    const demand=q.a.action.includes('喂');
    const queue=[...clutch].sort((a,b)=>Number(a.a.stage!=='larva')-Number(b.a.stage!=='larva')||a.a.id-b.a.id);
    const placed=[],visits=[];
    const golden=Math.PI*(3-sqrt(5));
    for(const [i,b] of queue.entries()){
      b.s*=shrink;
      const r=width(b),u=phaseOf(b.a.id),seat=placed.length;
      let best=Infinity;
      // Three accessible positions form a shallow curve, with a free strip
      // under the leading legs. Back positions fan out from this crescent.
      const edge=cx+rx*.373+sin(u*7)*1.15;
      const lane=seat===0?-.042:seat===1?-.394:.317;
      const preferredX=i<3?edge:cx+rx*.56;
      const preferredY=i<3?cy+lane*ry+cos(u*2)*.65:cy+ry*.053;
      const start=i<3?preferredX:cx+rx*.575,top=i<3?preferredY:cy;
      for(let j=0;j<160;j++){
        const a=j*golden+u,rad=sqrt(j/159);
        const x=start+rx*rad*(i<3?.157:.279)*cos(a),y=top+ry*rad*(i<3?.22:.691)*sin(a);
        const boundary=((x-cx)/(rx-r))**2+((y-cy)/(ry-r))**2;
        if(boundary>.862||x-r<cx+rx*.279||i>=3&&x<cx+rx*.454)continue;
        let cost=Math.hypot(x-preferredX,y-preferredY)*.07+Math.max(0,boundary-.66)*.94;
        if(i<3)cost+=.17*abs(x-edge);
        for(const v of placed){
          const d=Math.hypot(v.x-x,v.y-y),want=(r+v.r)*1.06+.49;
          cost+=max(0,want-d)**2*1.43;
          if(cost>best)break
        }
        if(cost<best){best=cost;b.x=x;b.y=y}
      }
      placed.push({x:b.x,y:b.y,r});
      if(i>=3||demand&&b.a.stage!=='larva'||!Number.isFinite(best))continue;
      const tilt=clamp((b.y-cy+1.2)*.022,-.21,.235);
      const angle=b.theta-tilt;
      const extent=(b.a.stage==='egg'?1/Math.hypot(cos(angle)/4.38,sin(angle)/2.38):
        b.a.stage==='pupa'?1/Math.hypot(cos(angle)/11.5,sin(angle)/5.4):5.9+sqrt(b.a.progress||0)*1.86)*b.s;
      const distance=40.05*q.s+extent;
      const x=b.x-distance*cos(tilt),y=b.y-distance*sin(tilt);
      const clear=Math.hypot((x-cx-62*q.s*cos(tilt))/rx,(y-cy-62*q.s*sin(tilt))/ry)<.87;
      if(clear)visits.push({x,y,theta:tilt,child:b,radius:r})
    }
    if(visits.length&&/整理|喂养|检查/.test(q.a.action)){
      const rest=visits[0];
      q.x=rest.x-3.97;q.y=rest.y;q.site=rest.child;q.theta=rest.theta;
      q.watch=visits;
    }else if(!demand){
      q.x=cx-8;q.y=cy-ry*.07;q.theta=.023
    }
  }
  // A stop begins with one feeler, then the other. A short advance puts the
  // mandibular tips at the near edge of the egg. Legs are driven by distance.
  function broodWatch(p,b,settle){
    const visits=b.watch,n=visits.length;
    const elapsed=p.clock+1.68,cycle=9.8,index=Math.floor(elapsed/cycle),r=elapsed/cycle-index;
    const turn=n===1?0:n===2?index%2:[0,1,0,2,1,2,0,1,2][index%9],site=visits[turn];
    const head=site.child;
    const lean=pulse(r,.013,.204,.507,.222);
    const press=pulse(r,.215,.154,.155,.135);
    const brush=pulse(r,.345,.049,.047,.043)+.77*pulse(r,.491,.041,.052,.076);
    const open=pulse(r,.112,.17,.34,.15);
    const twist=.021*sin((r-.38)*23+turn)*brush;
    const reach=4.66*(1-press)+.48*(1-cos(35*r))*press-.22*brush;
    // Idle time is shared even when switching targets between visits.
    const angle=mix(b.theta,site.theta,lean)+twist;
    const x=mix(b.x,site.x-reach*cos(angle),lean),y=mix(b.y,site.y-reach*sin(angle),lean);
    const care=settle*open;
    const touch=settle*(press*.65+brush*.35);
    const scan=settle*pulse(r,.071,.159,.42,.139);
    p.touch=touch;
    p.look={id:head.a.id,stage:head.a.stage,b:head,scan,care,press:press*settle,brush:brush*settle,turn,r,radius:site.radius};
    if(index%3===2){
      p.comb=clamp((r-.772)/.19);
      p.groom=(index%2?-1:1)*pulse(r,.761,.051,.11,.062)*settle
    }
    return [mix(b.x,x,settle),mix(b.y,y,settle),mix(b.theta,angle,settle)]
  }
  function nurseContact(){
    const mother=poses.get(1),look=mother?.look;
    if(!look||!look.brush||mother.side||mother.a.carry)return;
    const baby=poses.get(look.id);
    if(!baby||baby.carrier||!baby.dest.baby||baby.a.room!==mother.a.room||baby.a.stage!=='egg')return;
    const dx=baby.x-mother.sx,dy=baby.y-mother.sy;
    if(abs(Math.hypot(dx,dy)-40*mother.s)>look.radius*1.33)return;
    const slip=look.brush*(look.turn%2?1:-1),a=mother.rot;
    baby.rot+=slip*.121;
    baby.sx+=baby.s*(cos(a)*look.brush*.33-sin(a)*slip*.27);
    baby.sy+=baby.s*(cos(a)*slip*.27+sin(a)*look.brush*.33)
  }

  function placeColony(list,v){
    const targets=new Map(),groups=new Map(),carried=new Set(list.map(a=>a.carryId).filter(Boolean));
    for(const a of list){
      const z=v.rooms[a.room-1],q=a.stage==='queen',baby=young(a);
      const dx=X(a)-12*a.px,dy=Y(a)-6.4*a.py;
      const surface=!z&&a.y<=30;
      let s=q?(surface?1:.57):a.stage==='gyne'?.54:.323*clamp(a.size||1,.62,1.25);
      let x=X(a),y=surface?G:Y(a),theta=surface?(dx<0?Math.PI:0):Math.hypot(dx,dy)>1?dir(dx,dy):phaseOf(a.id);
      if(z){
        if(!groups.has(z.id))groups.set(z.id,[]);
        const crowd=sqrt(z.ants+z.brood);
        if(baby)s=(a.stage==='egg'?.88:a.stage==='larva'?.74:.69)*clamp(1.26-sqrt(z.brood)*.114,.48,1);
        else if(q)s=clamp(.64-.014*crowd,.48,.625);
        else s*=clamp(1.12-.082*crowd,.47,1);
        if(q&&z.rx*12<24){
          s=.48;x=X(z);y=Y(z)-19;theta=Math.PI*.5
        }else if(q){
          s=min(s,z.rx*12/86);
          theta=.02;
          if(z.progress<1){
            const side=a.x<z.x?-1:1;
            x=X(z)+side*(z.rx*12*.89-46*s);y=Y(z);theta=side===1?0:Math.PI
          }else{
            x=X(z)+clamp((x-X(z))*.46,-5.2,6);
            y=Y(z)-z.ry*6.4*(z.brood?.17:.025)+clamp((y-Y(z))*.68,-2.5,2.5)
          }
        }else if(!baby){
          s=min(s,max(.14,z.rx*12/79));theta=cos(theta)>0?0:Math.PI
        }
      }else if(!surface){
        x=X(v.nest);theta=Math.PI/2;
        if(q){s=.5;y-=20}
      }
      let feeding=false;
      if(surface&&a.source&&/采集|切分/.test(a.action)){
        const food=v.food.find(f=>f.id===a.source);
        if(food){
          const edge=food.type==='sugar'?7:dx<0?3:16;
          const radius=edge*clamp(.5+.58*sqrt(food.amount/max(.001,food.capacity)),.42,1.2);
          x=X(food)-cos(theta)*(radius+40*s);
          feeding=true
        }
      }
      const target={a,z,x,y,s,theta,surface,baby,q,feeding,site:null};
      targets.set(a.id,target);
      if(z&&!carried.has(a.id))groups.get(z.id).push(target)
    }
    for(const members of groups.values()){
      const z=members[0].z,rx=z.rx*12,ry=z.ry*6.4,cx=X(z),cy=Y(z);
      const queen=members.find(b=>b.q);
      const clutch=members.filter(b=>b.baby).sort((a,b)=>a.a.id-b.a.id);
      const staff=members.filter(b=>!b.baby&&!b.q);
      const N=clutch.length;
      // Pack a clutch into a loose crescent along one edge of the room.
      // A stable per-specimen offset avoids rows of equally oriented eggs.
      const piles=[];
      for(let i=0;i<N;i++){
        const b=clutch[i],k=phaseOf(b.a.id),size=circle(b.a)*b.s;
        let score=Infinity;
        const edge=queen?.49:.03;
        for(let j=0;j<Math.min(80,25+N*3);j++){
          const rad=sqrt(j/(24+min(55,N*3))),ang=j*2.39996+k;
          const x=cx+rx*clamp(edge+rad*cos(ang)*(queen?1.27:.8),-.73,.73);
          const y=cy+ry*clamp((queen?.28:.17)+rad*sin(ang)*.97,-.5,.65);
          const xx=(x-cx)/rx,yy=(y-cy)/ry;
          if(xx*xx+yy*yy>.81)continue;
          let cost=Math.hypot(x-cx-edge*rx,y-cy-ry*.3)*.17;
          if(queen&&xx<.38)cost+=max(0,.36-yy)*68;
          if(queen&&xx<.05)cost+=max(0,.49-yy)*43;
          for(const other of piles){
            const r=(size+other.r)*.87;
            const d=((x-other.x)**2+(y-other.y)**2)/(r*r);
            cost+=max(0,1.11-d)*44;
            if(cost>score)break
          }
          if(cost<score){score=cost;b.x=x;b.y=y}
        }
        piles.push({x:b.x,y:b.y,r:size});
        b.theta=sin(k*12.3)*1.42+(i%2?.35:-.38);
        if(b.a.stage==='pupa')b.theta=1.07+.66*sin(i*4.76)
      }
      if(queen&&N){
        const hungry=queen.a.action.includes('喂');
        const needs=clutch.filter(b=>!hungry||b.a.stage==='larva');
        const candidates=needs.length?needs:clutch;
        const front=candidates.filter(b=>b.x>cx+rx*.27);
        const target=(front.length?front:candidates).reduce((best,b)=>abs(b.x-cx-rx*.49)+abs(b.y-cy)*.3<abs(best.x-cx-rx*.49)+abs(best.y-cy)*.3?b:best);
        queen.y=cy-ry*.19+clamp((Y(queen.a)-cy)*.38,-1.2,1.4);
        if(/整理|喂养|检查/.test(queen.a.action)&&target.x>cx+rx*.24){
          queen.site=target;
          queen.theta=clamp(dir(target.x-queen.x,target.y-queen.y),-.18,.32);
          queen.x=clamp(target.x-(43*queen.s+circle(target.a)*target.s)*cos(queen.theta),cx-5,cx+9);
          queen.y=clamp(target.y-(43*queen.s+circle(target.a)*target.s)*sin(queen.theta),cy-ry*.26,cy+ry*.014);
        }else queen.theta=.07
      }
      firstNursery(queen,clutch,z);
      // Use small, spatially stable landing places near the wall. Try nearby
      // positions before accepting an overlap in a crowded colony.
      const occupied=[];
      if(queen)occupied.push([queen.x-17*queen.s,queen.y,42*queen.s,16*queen.s]);
      for(const b of clutch)occupied.push([b.x,b.y,circle(b.a)*b.s*.79,circle(b.a)*b.s*.66]);
      staff.sort((a,b)=>a.a.id-b.a.id);
      let nurses=0;
      for(const b of staff){
        const a=b.a,k=phaseOf(a.id);
        const digs=/挖|整理巢壁/.test(a.action);
        const nurse=a.role==='nurse'&&N;
        const side=b.x>cx?1:-1;
        const mx=max(.8,rx*.92-b.s*55),my=max(0,ry*.85-b.s*20);
        const target=nurse?clutch[(nurses++*3+a.id)%N]:null;
        let best=Infinity;
        const dx=b.x,dy=b.y;
        for(let i=0;i<(staff.length>60?7:18);i++){
          const angle=k+2.4*i;
          let x=i?cx+mx*cos(angle)*(.72+.28*cos(i*3)):dx,y=i?cy+my*sin(angle):dy;
          if(target&&i<7){
            const ang=(i%2?Math.PI:0)+(i%3-1)*.66;
            x=target.x-cos(ang)*(b.s*44+circle(target.a)*target.s);
            y=target.y-sin(ang)*(b.s*44+circle(target.a)*target.s)
          }
          if(digs)x=cx+mx*side;
          x=clamp(x,cx-mx,cx+mx);y=clamp(y,cy-my,cy+my);
          let theta=target?dir(target.x-x,target.y-y):digs?(side===1?0:Math.PI):cos(k)>0?.12:Math.PI-.12;
          if(!digs&&abs(x-cx)>mx*.73&&!target)theta=x>cx?0:Math.PI;
          if(abs(sin(theta))>.63&&abs(y-cy)>my*.45)theta=cos(theta)<0?Math.PI:0;
          const hx=x-11*b.s*cos(theta),hy=y-11*b.s*sin(theta);
          const reachX=b.s*(16+19*abs(cos(theta))),reachY=b.s*(12+24*abs(sin(theta)));
          let score=Math.hypot(x-dx,y-dy)*.08+(digs?0:.4*i);
          if(target)score+=Math.hypot(x+cos(theta)*b.s*43-target.x,y+sin(theta)*b.s*43-target.y)*.54;
          for(const [px,py,ex,ey] of occupied){
            const ox=(hx-px)/(ex+reachX),oy=(hy-py)/(ey+reachY);
            score+=max(0,1-ox*ox-oy*oy)*27;
            if(score>=best)break
          }
          if(score<best){best=score;b.x=x;b.y=y;b.theta=theta}
        }
        if(target)b.site=target;
        occupied.push([b.x-11*b.s*cos(b.theta),b.y-11*b.s*sin(b.theta),b.s*(16+19*abs(cos(b.theta))),b.s*(12+24*abs(sin(b.theta)))])
      }
    }
    return targets
  }
  function makeRoute(old,dest,next){
    const rooms=next.rooms,n=next.nest,tip=X(n),first=rooms[0];
    const pts=[],legs=[];
    let length=0;
    function add(x,y){
      const prev=pts.at(-1);
      if(prev){
        const [ox,oy]=prev,l=Math.hypot(x-ox,y-oy);
        if(l<.01)return;
        legs.push({x:ox,y:oy,xx:x,yy:y,start:length,length:l,angle:dir(x-ox,y-oy)});
        length+=l
      }
      pts.push([x,y])
    }
    // Sample precisely the same cubic centreline as the tunnel renderer,
    // also when walking backwards up a branch.
    function gallery(child,reverse){
      const par=rooms[child.from-1],x=par?X(par):tip,y=par?Y(par):G,u=X(child),v=Y(child);
      const dx=u-x,dy=v-y,amount=.044*cos(child.id*1.31);
      for(let j=0;j<=14;j++){
        const f=reverse?1-j/14:j/14,b=1-f;
        const d=3*b*b*f*.28+3*b*f*f*.64+f*f*f,side=3*f*b*(1-2*f)*amount;
        add(x+dx*d+dy*side,y+dy*d-dx*side)
      }
    }
    if(old){
      add(old.x,old.y);
      // A quick second step must not cut the untravelled bend off a route.
      if(old.route&&old.distance<old.route.length-.01){
        for(const l of old.route.legs)if(l.start+l.length>old.distance+.01)add(l.xx,l.yy)
      }
      const from=old.a.room,to=dest.a.room;
      const ancestry=id=>{
        const res=[];
        while(id&&res.length<rooms.length){const r=rooms[id-1];if(!r)break;res.push(r);id=r.from}
        return res
      };
      if(from!==to&&first&&(!dest.q||from&&to)){
        const start=ancestry(from),end=ancestry(to);
        while(start.length&&end.length&&start.at(-1)===end.at(-1)){start.pop();end.pop()}
        const fromShaft=!from&&!old.dest.surface,toShaft=!to&&!dest.surface;
        if(!from&&!fromShaft)add(tip,G);
        for(const z of start){
          if(!z.from&&toShaft)add(X(z),Y(z));else gallery(z,true)
        }
        for(const z of end.reverse()){
          if(!z.from&&fromShaft)add(X(z),Y(z));else gallery(z,false)
        }
        if(!to&&!toShaft)add(tip,G)
      }else if(!from&&!to&&old.dest.surface!==dest.surface)add(tip,G)
    }
    add(dest.x,dest.y);return {pts,legs,length}
  }
  function actorPose(a,old,next,canMove,dest,fast){
    const prior=canMove&&old&&young(old.a)===young(a)?old:null;
    let route=makeRoute(prior,dest,next);
    const bundle=a.carryId&&poses.get(a.carryId);
    if(prior&&bundle&&young(bundle.a)&&bundle.a.room&&bundle.a.room!==a.room){
      // A nurse can have been in a third room one sample ago. Visit the
      // brood first and take it through the common ancestor of both rooms.
      const source=next.rooms[bundle.a.room-1],z=dest.z;
      const facing=z?dir(X(z)-X(source),Y(z)-Y(source)):0;
      const pickup={...dest,x:bundle.sx-cos(facing)*dest.s*42,y:bundle.sy-sin(facing)*dest.s*42,
        a:{...a,room:source.id},z:source};
      const approach=makeRoute(prior,pickup,next);
      const carry=makeRoute({...pickup,dest:pickup},dest,next);
      for(const leg of carry.legs)leg.start+=approach.length;
      route={pts:approach.pts.concat(carry.pts.slice(1)),legs:approach.legs.concat(carry.legs),
        length:approach.length+carry.length,pickup:approach.length,source:[bundle.sx,bundle.sy,bundle.rot]}
    }
    const phase=phaseOf(a.id),speed=dest.q?14:dest.baby?22:38;
    const angle=prior?.angle??dest.theta;
    const total=clamp(route.length/speed,.28,fast?.89:6.6);
    return {a,dest,phase,route,age:0,total,angle,distance:0,
      incoming:prior?.a.carry&&!prior.a.carryId&&!a.carry?prior.a:null,x:route.pts[0][0],y:route.pts[0][1],
      s:prior?.s??dest.s,side:prior?.side,flip:prior?.flip??0,stride:prior?.stride??phase,feet:prior?.feet,turn:0,walking:false,
      clock:prior?.clock??0,touch:0,comb:0,groom:0,tight:0,reverse:false}
  }
  // Move only in short bouts. A foot does not advance on a clock when
  // the body is stationary. The gaps between bouts belong to the feelers.
  function surfaceHeight(x){
    if(view.nest.depth<=.025)return 0;
    const u=x-X(view.nest),d=abs(u);
    const lip=clamp(2+sqrt(max(0,view.nest.soil||0))*1.28,3,24)*(u>0?.79:1);
    return smooth(d/11)*pow(1-clamp((d-11)/47),1.62)*lip*.86
  }
  // Small turns near the brood seldom add up to a full walking stride.
  // Plant two interleaved tripods in world coordinates. Only move the more
  // stretched tripod, allow it to land, then let the other one take weight.
  function footholds(p,dt,freeze){
    if(!p.look||freeze){p.contacts=null;return}
    const time=p.clock;
    let chosen=-1,largest=0,midair=false;
    const contacts=p.contacts||(p.contacts=[]);
    const ca=cos(p.rot),sa=sin(p.rot);
    for(let i=0;i<6;i++){
      const j=i%3,s=i<3?-1:1,ax=[27,-4,-41][j],ay=s*[21,29,23][j];
      const x=p.sx+p.s*(ca*ax-sa*ay),y=p.sy+p.s*(sa*ax+ca*ay);
      const foot=contacts[i]||(contacts[i]={x,y,lift:0,until:0,toX:x,toY:y,group:(i%2)});
      foot.vx=clamp((x-foot.toX)/max(dt,.001),-5.4,5.4);
      foot.vy=clamp((y-foot.toY)/max(dt,.001),-5.4,5.4);
      foot.toX=x;foot.toY=y;
      if(foot.until){
        const u=clamp(1-(foot.until-time)/foot.duration);
        foot.x=mix(foot.x0,foot.x1,smooth(u));foot.y=mix(foot.y0,foot.y1,smooth(u));
        foot.lift=sin(Math.PI*u);
        if(u===1)foot.until=0;else midair=true
      }
      const stretch=Math.hypot(x-foot.x,y-foot.y)/p.s;
      if(stretch>largest){largest=stretch;chosen=foot.group}
    }
    if(!midair&&largest>4.55&&dt>0){
      for(const f of contacts){
        if(f.group!==chosen)continue;
        f.x0=f.x;f.y0=f.y;
        f.x1=f.toX+f.vx*.139;f.y1=f.toY+f.vy*.139;
        f.duration=clamp(.117+Math.hypot(f.x1-f.x0,f.y1-f.y0)*.024,.133,.246);
        f.until=time+f.duration
      }
    }
  }
  function advancePose(p,dt,freeze=false){
    const {dest:b,a,phase,route}=p;
    const x0=p.x,y0=p.y,a0=p.angle;
    p.age=freeze?p.total:p.age+dt;
    const activity=view.winter?.075:1;
    if(!freeze)p.clock+=dt*activity;
    const f=clamp(p.age/p.total);
    const travelling=f<1&&route.length>.04;
    p.distance=route.length*(.26*smooth(f)+.74*f);
    const probing=/挖|拓宽|整理巢壁/.test(a.action),grooming=a.action==='清洁触角';
    const calm=/休息|越冬|硬化|休养|静息/.test(a.action);
    const seek=b.surface||/觅食|返回/.test(a.action);
    const period=b.q?(probing?3.97:10.9):calm?13.3:5.2+phase*.28;
    const r=((p.clock+phase*.79)%period)/period;
    const contact=pulse(r,.16,.19,.14,.16);
    let x=b.x,y=b.y,theta=b.theta,reverse=false;
    p.groom=p.comb=p.touch=0;p.look=null;
    if(travelling){
      const distance=p.distance;
      const leg=route.legs.find(v=>v.start+v.length>=distance)||route.legs.at(-1);
      const u=clamp((distance-leg.start)/leg.length);
      x=mix(leg.x,leg.xx,u);y=mix(leg.y,leg.yy,u);
      theta=leg.angle;
      if(route.length<23&&!b.surface&&abs(angleGap(theta,b.theta))>1.67){
        reverse=true;theta+=Math.PI
      }
      if(route.length<16&&!b.surface)theta=tween(b.theta,theta,.26);
      if(f>.8&&!b.surface)theta=tween(theta,b.theta,smooth((f-.8)*5))
    }else if(b.watch&&!freeze&&!view.winter){
      [x,y,theta]=broodWatch(p,b,route.length>.04?smooth((p.age-p.total)*1.42):1);
    }else if(!b.baby&&!freeze&&!view.winter){
      const settle=route.length>.04?smooth((p.age-p.total)*2):1;
      const stride=calm?0:b.feeding?1.2:seek?(b.q?12:5.8):probing?(b.q?3.5:2.5):b.site?(b.q?3:2.1):b.q?4:2;
      const visit=contact*settle;
      const offset=(b.site||probing||b.feeding?contact-1:contact)*stride*settle;
      x+=cos(theta)*offset;y+=sin(theta)*offset;
      if(!b.surface&&!calm&&b.z&&b.z.progress>=.5){
        // A quiet queen braces through the grooming stroke. Align the
        // slight body turn with each step, leaving the planted feet at rest.
        const pivot=b.q?contact:pulse(r,.12,.19,.21,.14)-.56*pulse(r,.73,.08,.03,.13);
        theta+=settle*(b.site?.046:b.q?.105:.22)*pivot;
      }
      if(grooming){
        p.comb=clamp((r-.58)/.31);
        p.groom=(Math.floor((p.clock+phase*.79)/period)%2?1:-1)*pulse(r,.58,.08,.15,.08)*settle
      }
      if(b.surface)y=G;
      if(b.site||probing||/采集|切分|试探/.test(a.action)){
        p.touch=visit*(.76+.24*sin(p.clock*(probing?10:6)+phase))
      }
    }
    const surface=y<=G+.15&&(b.surface||travelling&&y0<=G+.15&&b.a.stage!=='queen');
    if(surface)theta=cos(theta)<0?Math.PI:0;
    const delta=angleGap(a0,theta),cap=dt*(b.q?3.38:7.8);
    // On the surface a turning ant is foreshortened at the midpoint.
    if(surface&&p.side&&cos(a0)*cos(theta)<0&&!freeze)p.flip=.26;
    p.flip=surface&&!freeze?max(0,(p.flip||0)-dt):0;
    p.angle=freeze||b.baby||surface?theta:a0+clamp(delta,-cap,cap);
    p.s=freeze?b.s:mix(p.s,b.s,1-Math.exp(-dt*6));
    p.x=x;p.y=y;
    const dx=x-x0,dy=y-y0,length=Math.hypot(dx,dy);
    const turn=surface?0:angleGap(a0,p.angle);
    p.turn=dt&&!freeze?clamp(turn/(dt*3.8),-1,1):0;
    const distance=length/max(p.s,.08)+abs(turn)*14;
    p.walking=!!dt&&!freeze&&!b.baby&&!view.winter&&distance>.007;
    p.reverse=travelling?reverse:dx*cos(p.angle)+dy*sin(p.angle)<-.001;
    if(p.walking)p.stride+=distance/25;
    p.tight=surface||b.baby?0:1;
    if(!surface&&!b.baby){
      const z=b.z;
      if(z&&abs(x-X(z))<z.rx*12&&abs(y-Y(z))<z.ry*6.4)p.tight=clamp((16-z.ry*6.4)/10);
      if(travelling)for(const q of view.rooms){
        if(abs(x-X(q))<q.rx*10&&abs(y-Y(q))<q.ry*5){p.tight=0;break}
      }
    }
    p.side=surface;
    p.sx=x;p.sy=y-(surface&&!b.baby?22*p.s:0);p.rot=p.angle;
    if(p.flip>.13)p.rot+=Math.PI;
    if(surface&&!b.baby){
      const span=27*p.s,left=surfaceHeight(x-span),right=surfaceHeight(x+span);
      p.sy-=(left+right+2*surfaceHeight(x))*.25;
      p.rot+=Math.atan2(left-right,2*span)
    }
    if(!surface&&!b.baby&&y>=G&&y<G+12&&travelling)p.sy-=22*p.s*(1-smooth((y-G)/12));
    if(p.look||p.contacts)footholds(p,dt,freeze)
  }
  function attachLoad(p){
    const nurse=p.carrier;if(!nurse)return;
    const axis=nurse.rot,reach=42*nurse.s+circle(p.a)*p.s*.59;
    p.sx=nurse.sx+cos(axis)*reach;p.sy=nurse.sy+sin(axis)*reach;
    p.rot=axis+1.32;
    if(nurse.route.source&&nurse.distance<nurse.route.pickup+4){
      const [x,y,a]=nurse.route.source;
      const u=smooth((nurse.distance-nurse.route.pickup+2)/6);
      p.sx=mix(x,p.sx,u);p.sy=mix(y,p.sy,u);p.rot=tween(a,p.rot,u)
    }
  }
  function bitesOnArrival(p){
    return p.dest.feeding&&p.route.length>1&&p.distance<p.route.length-.5
  }
  function drawAnt(p){
    const {a,phase,s,rot,side:ground}=p,q=a.stage==='queen',imm=young(a),selectedHere=a.id===selected;
    let x=p.sx,y=p.sy;
    const radius=imm?circle(a)*s*1.24:47*s;
    p.radius=radius;
    if(abs(x-cam.x)>w/(2*cam.k)+80||abs(y-cam.y)>h/(2*cam.k)+76)return;
    const id=a.id,mark=selectedHere||id===hot;
    const hit={id,x:x-(imm?0:11*s*cos(rot)),y:y-(imm?0:11*s*sin(rot)),rx:imm?radius:radius*1.19,ry:imm?radius*.72:.52*radius,rot};
    frameHits.push(hit);
    if(mark&&!macroId){
      // Four quiet focus corners instead of a large ring over the feet.
      const ex=max(hit.rx*1.18,11/cam.k),ey=max(hit.ry*1.41,10/cam.k);
      const l=min(ex*.29,ey*.55,13/cam.k);
      tr(hit.x,hit.y,1,rot);
      for(const k of [-1,1])for(const j of [-1,1]){
        const u=k*ex,v=j*ey;
        seg('#211912ae',3.4/cam.k,u-k*l,v,u,v,u,v-j*l);
        seg(selectedHere?'#ffe5ac':'#dff5d5',1.42/cam.k,u-k*l,v,u,v,u,v-j*l)
      }
      restore()
    }
    const detailed=mark||q||s*cam.k>.66||colony.length<46;
    if(ground&&!imm){
      const slope=cos(rot)<0?rot-Math.PI:rot;
      dot(x-5*s,y+22*s,51*s,2.9*s,'#28190c51',slope)
    }
    tr(x,y,1,rot);
    if(ground&&cos(rot)<0)c.scale(1,-1);
    if(imm)brood(a,s,phase,detailed);
    else{
      c.scale(s,s);
      if(!ground){
        if(detailed){
          save();c.translate(-12+sin(rot)*4,cos(rot)*4);c.scale(1,.37);
          dot(0,0,66,66,glow(0,0,66,'#120906bf','#180c09a0','#23130d00'));restore()
        }else dot(-9,3,44,13,'#180f0c46')
      }
      if(p.flip)c.scale(.32+.68*abs(cos(Math.PI*p.flip/.26)),1);
      const visible=p.incoming&&p.age<p.total*.93?{...a,carry:p.incoming.carry,source:p.incoming.source}
        :bitesOnArrival(p)?{...a,carry:''}:a;
      insect(visible,p.clock+phase,ground,p.walking,detailed,p);
      if(p.touch>.36&&/挖|拓宽/.test(a.action)){
        for(let j=0;j<6;j++){
          const u=(p.clock*1.7+j*.326)%1;
          dot(43+5*cos(j*4)-u*11,(j%2?1:-1)*(2+j+u*6),1.8-u,.88,j%3?'#ba7d49':'#714327',j+u*4)
        }
      }
    }
    restore();
    if(mode==='work'&&roleColors[a.role]){
      // Screen-sized markers remain readable at the full-nest and individual scales.
      const r=(mark?4.4:colony.length>120?2.25:3.3)/cam.k;
      const cy=y-min(18,10/cam.k+radius*.48);
      dot(x,cy,r+1.2/cam.k,r+1.2/cam.k,'#1a120cd9');dot(x,cy,r,r,roleColors[a.role]);
    }
    if(a.source&&mode==='trails')ring(x,y,radius*.92,radius*.92,'#ffcb51',1.6/cam.k)
  }
  function overlays(){
    for(const obj of frameHits){
      const left=w*.5+(obj.x-cam.x)*cam.k,top=h*.5+(obj.y-cam.y)*cam.k;
      if(left<0||left>w||top<0||top>h)continue;
      if(typeof obj.id==='string'&&obj.id.startsWith('food:')){
        if(selected===obj.id||obj.id===hot||mode==='trails'){
          const f=view.food.find(z=>'food:'+z.id===obj.id);
          if(mode==='trails'&&f?.trail<=0&&obj.id!==hot&&selected!==obj.id)continue;
          ring(left,top,max(14,cam.k*15),max(14,cam.k*15),selected===obj.id?'#fff7bc':'#c3f4a9',1.9)
        }
      }
      if(typeof obj.id!=='string'||!obj.id.startsWith('room:')||mode==='normal'||mode==='trails')continue;
      const room=view.rooms.find(r=>'room:'+r.id===obj.id);
      if(!room)continue;
      const value={temperature:room.temp.toFixed(1)+'°',water:Math.round(room.humidity*100)+'%',traffic:room.ants+' 只',care:room.brood+' 枚',soil:Math.round(100*room.progress)+'%'}[mode];
      if(!value)continue;
      const y=top-obj.ry*cam.k-13;
      c.font='600 12px -apple-system,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
      const len=c.measureText(value).width+14;
      c.beginPath();c.roundRect(left-len/2,y-10,len,20,8);c.fillStyle='#261b15e0';c.fill();
      c.fillStyle='#fff2cc';c.fillText(value,left,y+.5)
    }
  }
  const mobile=()=>w<=720;
  const minScale=()=>max(w/(RIGHT-LEFT-10),h/1200);
  function bounded(z){
    z.k=clamp(z.k,minScale(),max(26,10*w/900));
    z.x=clamp(z.x,LEFT+w/(2*z.k)+1,RIGHT-w/(2*z.k)-1);
    z.y=clamp(z.y,-568+h/(2*z.k),FLOOR-h/(2*z.k)-1)
  }
  function point(id){
    const p=poses.get(id);
    if(p){
      const baby=young(p.a),scale=p.s;
      const size=baby?(p.a.stage==='egg'?13:p.a.stage==='larva'?19:25)*scale:134*scale;
      const x=p.sx??p.x,y=p.sy??p.y;
      const moving=p.age<p.total&&p.route.length>15;
      const vertical=p.dest.watch&&!moving?.243:max(abs(sin(p.rot??p.angle)),moving&&p.tight?.88:0);
      const px=p.carrier?p.carrier.s:scale;
      const pad=moving?1.11:1;
      return {x,y,size:max(10,size)*pad,high:baby?size*.84:px*(65+76*vertical)*pad}
    }
    for(const rm of view.rooms)if('room:'+rm.id===id)return {x:X(rm),y:Y(rm),size:2*rm.rx*12+50};
    for(const f of view.food)if('food:'+f.id===id)return {x:X(f),y:Y(f)-12,size:125};
    return null
  }
  let following=false,paused=false,wide=false,macroId=null;
  // Opt-in field captions describe the current rendering. No observations
  // are written to the colony's hourly journal.
  let lastCaption='';
  function caption(){
    if(macroId!==1)return;
    const mother=poses.get(1),look=mother?.look;
    let text='',who=null;
    if(look&&look.scan>.22){
      who=look.id;
      const action=look.press<.36?'触角探查':look.stage==='egg'?'轻拨蚁卵':look.stage==='larva'?'照料幼虫':'检查丝茧';
      text=action+' #'+who
    }else if(abs(mother?.groom||0)>.34)text='用前足清理触角';
    if(lastCaption!==text){
      lastCaption=text;
      describe(text,who)
    }
  }
  function clearMacro(){
    if(macroId!=null){macroId=null;lastCaption='';lensChanged(null);dirty=true}
  }
  function macro(id){
    if(!poses.has(id))return false;
    macroId=id;manual=false;following=true;selected=id;wide=false;
    lastCaption='';lensChanged(id);autoFrame();dirty=true;return true
  }
  function autoFrame(keepZoom=false){
    if(!view||manual)return;
    const obj=selected!=null&&following?point(selected):null;
    const N=view.nest;
    const iw=max(160,w-right),ih=max(155,h-max(mobile()?131:105,bottom)-92);
    let x=X(N),y=G,k;
    if(obj){
      x=obj.x;y=obj.y;
      k=macroId!=null?min(w*.81/obj.size,(h-142)*.89/obj.high,26)
        :min(iw*.74/obj.size,ih*.84/(obj.high??obj.size*.62),17);
      k=max(minScale(),k)
    }else if(wide){
      x=W*.5;y=H*.48;
      k=mobile()?max(minScale(),h/770):max(minScale(),min(w/W,h/(H*.96)))
    }else if(!view.rooms.length){
      // The first queen is the focal point even before the first gallery exists.
      x=X(N);y=G+N.depth*2.5+7;
      k=mobile()?min(iw/180,h/352):min(w/406,h/274)
    }else{
      let left=x-89,rightBound=x+89,base=G+88;
      for(const rm of view.rooms){
        left=min(left,X(rm)-12*rm.rx-28);rightBound=max(rightBound,X(rm)+12*rm.rx+28);base=max(base,Y(rm)+rm.ry*6.4+22)
      }
      x=(left+rightBound)/2;y=(base+G-61)*.5;
      k=min(iw/(rightBound-left),ih/(base-G+58),mobile()?iw/187:min(w/376,h/230))
    }
    if(!keepZoom||macroId!=null)goal.k=max(minScale(),k);
    const yAnchor=macroId!=null?h/2:(92+h-max(bottom,mobile()?144:125))/2;
    const xAnchor=(w-right)/2+(!mobile()&&!right&&!wide&&macroId==null&&!obj?max(0,min(64,w*.041)):0);
    goal.x=x+(w/2-xAnchor)/goal.k;
    goal.y=y+(h/2-yAnchor)/goal.k;
    bounded(goal)
  }
  function resize(){
    const bounds=el.getBoundingClientRect();
    w=max(1,bounds.width);h=max(1,bounds.height);
    dpr=min(devicePixelRatio||1,2,sqrt(3650000/(w*h)));
    main.width=Math.round(w*dpr);main.height=Math.round(h*dpr);
    if(!manual)autoFrame();bounded(goal);Object.assign(cam,goal);
    dirty=true
  }
  function update(next){
    if(!next?.nest)return;
    const first=!view||next.seed!==view.seed||next.sceneId!==view.sceneId;
    const delta=first?0:next.hour-view.hour;
    const nextPoses=new Map();
    const list=next.ants.slice();
    if(next.queen?.alive&&!list.some(a=>a.id===next.queen.id))list.unshift(next.queen);
    list.sort((a,b)=>(a.stage==='queen'?5:young(a)?2:1)-(b.stage==='queen'?5:young(b)?2:1));
    const targets=placeColony(list,next);
    for(const a of list){
      const old=first?null:poses.get(a.id);
      if(old&&delta===0&&old.a.stage===a.stage&&old.a.action===a.action&&old.dest.x===targets.get(a.id).x&&old.dest.y===targets.get(a.id).y&&X(old.a)===X(a)&&Y(old.a)===Y(a)){
        old.a=a;old.dest=targets.get(a.id);nextPoses.set(a.id,old);
      }else nextPoses.set(a.id,actorPose(a,old,next,!first&&!paused&&!reduced&&delta===1,targets.get(a.id),!!next.fastPlay))
    }
    view=next;skyTime=next.time??14;poses=nextPoses;colony=Array.from(poses.values());
    for(const p of colony)p.carrier=null;
    for(const p of colony)if(p.a.carryId&&poses.has(p.a.carryId))poses.get(p.a.carryId).carrier=p;
    for(const p of colony)if(p.sx==null)advancePose(p,0,paused||reduced);
    for(const p of colony)if(p.carrier)attachLoad(p);
    if(first||!poses.has(macroId))clearMacro();
    if(first){selected=null;following=false;manual=false;wide=false}
    if(selected!=null&&!point(selected)){following=false;selected=null}
    if(!manual)autoFrame();
    if(first||delta<0||abs(delta)>36||paused)Object.assign(cam,goal);
    dirty=true
  }
  function focus(id){
    clearMacro();
    if(id==null){
      following=false;selected=null;dirty=true;return true
    }
    if(!view||!point(id))return false;
    selected=id;following=true;wide=false;manual=false;autoFrame();dirty=true;return true
  }
  function reset(){
    clearMacro();
    manual=false;selected=null;following=false;wide=true;
    autoFrame();dirty=true
  }
  function zoom(factor,px=(w-right)*.5,py=(h-bottom)*.5){
    if(!Number.isFinite(factor)||factor<=0)return;
    clearMacro();
    const prior=goal.k;
    goal.k=clamp(prior*factor,minScale(),max(26,10*w/900));
    goal.x+=(px-w*.5)*(1/prior-1/goal.k);goal.y+=(py-h*.5)*(1/prior-1/goal.k);
    manual=true;following=false;bounded(goal);dirty=true
  }
  function draw(){
    if(!view)return;
    const weather=view.weather||{},rain=weather.rain||0,lit=weather.light??.8;
    c=screen;c.setTransform(dpr,0,0,dpr,0,0);c.lineCap=c.lineJoin='round';
    c.fillStyle='#49261e';c.fillRect(0,0,w,h);
    frameHits=[];
    tr(w*.5,h*.5,cam.k);c.translate(-cam.x,-cam.y);
    landscape(lit,rain,weather.wind||0);
    closeSoil();surfaceSoil();nestScene();
    let top;
    for(const p of colony){
      if(p.a.id===selected)top=p;
      else if(!p.carrier)drawAnt(p)
    }
    if(top)drawAnt(top);
    for(const p of colony)if(p.carrier&&p!==top)drawAnt(p);
    if(macroId!=null){
      restore();save();c.translate(w/2,h/2);c.scale(w,h);
      rect(-.5,-.5,1,1,glow(0,0,.66,'#14090700','#16090406','#1a0d0866'))
    }
    restore();overlays();
    dirty=false
  }
  function frame(ms){
    if(stopped)return;
    raf=requestAnimationFrame(frame);
    if(!view||document.hidden)return;
    const moving=abs(cam.x-goal.x)+abs(cam.y-goal.y)+abs(cam.k-goal.k)>.005;
    if(!moving&&!dirty&&(paused||reduced))return;
    if(!moving&&!dirty&&ms-prevFrame<(colony.length>100?46:macroId!=null?18:30))return;
    const dt=min(.08,max(.001,(ms-prevFrame)/1000));prevFrame=ms;
    if(!paused&&!reduced)t+=dt;
    for(const p of colony)advancePose(p,paused||reduced?0:dt,paused||reduced);
    for(const p of colony)if(p.carrier)attachLoad(p);
    nurseContact();
    if(following&&!manual)autoFrame(true);
    const u=reduced?1:1-Math.exp(-dt*(contacts.size?36:macroId!=null?19:10));
    for(const name of ['x','y','k'])cam[name]=abs(cam[name]-goal[name])<.001?goal[name]:mix(cam[name],goal[name],u);
    bounded(cam);draw();caption()
  }
  function pick(px,py){
    const x=(px-w/2)/cam.k+cam.x,y=(py-h/2)/cam.k+cam.y;
    let match=null,score=Infinity;
    for(const hit of frameHits){
      const dx=x-hit.x,dy=y-hit.y,ang=hit.rot||0,low=mobile()?14:8;
      const a=(dx*cos(ang)+dy*sin(ang))/max(low/cam.k,hit.rx);
      const b=(dy*cos(ang)-dx*sin(ang))/max(low/cam.k,hit.ry);
      if(a*a+b*b>1.09)continue;
      const priority=typeof hit.id==='number'?0:hit.id.startsWith('room:')?500:250;
      const value=priority+Math.hypot(dx,dy);
      if(value<score){score=value;match=hit.id}
    }
    return match
  }
  // A detached roll of film has no input handlers, observers or animation loop.
  // Each shot can be rendered independently, including in a worker.
  if(!el){
    paused=true;
    return {still(next,width,height,angle='nest'){
      if(w!==width||h!==height){
        main.width=w=width;main.height=h=height;dpr=1
      }
      t=0;view=null;poses.clear();selected=null;hot=null;
      update(next);
      const room=next.rooms.find(r=>r.id===next.queen?.room)||next.rooms[0];
      const queen=next.queen?.alive&&point(next.queen.id);
      if(angle==='queen'&&queen){
        cam.x=queen.x;cam.y=queen.y;
        cam.k=min(w*1.04/queen.size,h*.97/queen.high)
      }else if(angle==='colony'&&next.rooms.length){
        const left=min(X(next.nest)-64,...next.rooms.map(r=>X(r)-r.rx*12-24));
        const right=max(X(next.nest)+64,...next.rooms.map(r=>X(r)+r.rx*12+24));
        const y=max(...next.rooms.map(r=>Y(r)+r.ry*6.4+27));
        cam.x=(left+right)/2;cam.y=(y+G-52)*.5;
        cam.k=min(w/(right-left),h/(y-G+52))
      }else if(room&&room.progress>.43){
        cam.x=X(room);cam.y=Y(room);
        cam.k=min(w/(room.rx*24+40),h/(room.ry*12.8+26))
      }else if(queen){
        cam.x=queen.x;cam.y=queen.y;
        cam.k=min(w/(queen.size*1.66),h/(queen.high*1.31))
      }else{Object.assign(cam,goal)}
      bounded(cam);draw();return main
    }}
  }
  const contacts=new Map();
  const position=e=>{const b=main.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top}};
  function midpoint(){
    const [a,b]=contacts.values();
    return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(b.x-a.x,b.y-a.y)}:a
  }
  let tap=null,lastTap=0;
  main.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    main.setPointerCapture(e.pointerId);const p=position(e);
    contacts.set(e.pointerId,p);tap=contacts.size===1?p:null;
    main.style.cursor='grabbing';hot=null
  });
  main.addEventListener('pointermove',e=>{
    const p=position(e);
    if(!contacts.has(e.pointerId)){
      if(e.pointerType==='mouse'){hot=pick(p.x,p.y);main.style.cursor=hot!=null?'pointer':'grab';dirty=true}
      return
    }
    if(tap&&Math.hypot(p.x-tap.x,p.y-tap.y)<4)return;
    tap=null;const prev=midpoint();contacts.set(e.pointerId,p);const next=midpoint();
    clearMacro();manual=true;following=false;
    if(next.d&&prev.d)zoom(next.d/prev.d,next.x,next.y);
    goal.x-=(next.x-prev.x)/goal.k;goal.y-=(next.y-prev.y)/goal.k;
    bounded(goal);dirty=true
  });
  function release(e){
    if(!contacts.has(e.pointerId))return;
    contacts.delete(e.pointerId);
    if(e.type==='pointerup'&&tap){
      const id=pick(tap.x,tap.y);
      if(id==null&&performance.now()-lastTap<310)zoom(1.68,tap.x,tap.y);
      else{clearMacro();selected=id;following=false;onPick(id)}
      lastTap=performance.now();dirty=true
    }
    tap=null;main.style.cursor='grab'
  }
  for(const kind of ['pointerup','pointercancel','lostpointercapture'])main.addEventListener(kind,release);
  main.addEventListener('pointerleave',()=>{hot=null;dirty=true});
  main.addEventListener('wheel',e=>{
    e.preventDefault();const p=position(e);zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode===1?13:1)*.002,-.43,.43)),p.x,p.y)
  },{passive:false});
  const ro=new ResizeObserver(resize);ro.observe(el);resize();raf=requestAnimationFrame(frame);
  return {update,focus,reset,zoom,canvas:main,getSelection:()=>selected,
    layer(key){mode=key||'normal';dirty=true},
    pause(value=true){
      paused=!!value;lastCaption='';
      if(paused){
        for(const p of colony)advancePose(p,0,true);
        for(const p of colony)if(p.carrier)attachLoad(p);
        if(following&&!manual)autoFrame(true);
        Object.assign(cam,goal)
      }
      dirty=true
    },
    inset(r=0,b=0){right=clamp(+r||0,0,w*.8);bottom=clamp(+b||0,0,h*.8);if(!manual)autoFrame();dirty=true},
    macro,home(){clearMacro();wide=false;following=false;manual=false;selected=null;autoFrame();dirty=true},
    destroy(){stopped=true;cancelAnimationFrame(raf);ro.disconnect();main.remove();land=null;groundTex=null;verge=null;poses.clear();plates.clear();herbage.clear();leaves.clear();cutCache=null;earthGrain=null}
  }
};
})();
