'use strict'
// Original top-down botanical scene. World units are projected into a viewport on the client.
;(function(root){
const PI=Math.PI,T=2*PI,C=Math.cos,S=Math.sin
function create(make){
 const field=make(1800,1116)
 const g=field.getContext('2d')
 function rnd(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
 function grad(g,x,y,r,colors){
   const z=g.createRadialGradient(x,y,.001,x,y,r);colors.forEach((color,i)=>z.addColorStop(i/(colors.length-1),color));return z
 }
 function oval(g,x,y,a,b,fill,ang=0,stroke=null,w=1){
   g.beginPath();g.ellipse(x,y,Math.max(.01,a),Math.max(.01,b),ang,0,T)
   if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
 }
 function line(g,pts,color,w=1){
   g.beginPath();g.moveTo(pts[0],pts[1])
   for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1])
   g.strokeStyle=color;g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.stroke()
 }
 function glow(g,x,y,r,col){oval(g,x,y,r,r,grad(g,x,y,r,[col,col.slice(0,7)+'00']))}
 function leaf(g,x,y,a,size,index){
   const random=rnd(index*93821+7),w=size*(.16+random()*.135)
   g.save();g.translate(x,y);g.rotate(a);g.scale(size/100,w/22)
   g.beginPath();g.moveTo(0,0);g.bezierCurveTo(30,-39,82,-15,100,-3);g.bezierCurveTo(71,4,38,47,0,0)
   const palette=[['#132c27','#467344','#1c412c'],['#1a372a','#668044','#2e4b29'],['#123433','#397556','#1e513a'],['#274635','#8e8e47','#495629']][index%4]
   const gr=g.createLinearGradient(0,-16,6,18);palette.forEach((c,i)=>gr.addColorStop(i/2,c))
   g.shadowColor='#04170ec9';g.shadowBlur=18;g.shadowOffsetY=8;g.fillStyle=gr;g.fill();g.shadowColor='transparent'
   g.clip();g.fillStyle='#072c2980';g.fillRect(0,0,100,27)
   for(let i=0;i<18;i++){
     let u=5+i*5.2;for(let d of [-1,1])line(g,[u,-u*.026,u+11,d*9,u+14,d*19],'#cee69126',.42)
   }
   for(let i=0;i<90;i++)oval(g,100*random(),42*random()-21,.36+random()*.73,.43,random()>.5?'#0e2c2440':'#dbdd782c')
   line(g,[0,0,42,-.7,100,-3],'#cadf8991',.85)
   g.restore()
 }
 function drop(g,x,y,r){
   g.save();g.translate(x,y);g.shadowColor='#081918bc';g.shadowOffsetY=r*.26;g.shadowBlur=r*.55
   oval(g,0,0,r,r,grad(g,0,-.22*r,1.28*r,['#5a948a42','#3e736794','#c0ffffc9']),0,'#d5fffdaa',Math.min(1,r*.12))
   g.shadowColor='transparent';oval(g,-r*.32,-r*.43,r*.35,r*.17,'#ecfffeda',-.64)
   oval(g,r*.36,r*.4,r*.11,r*.1,'#eafff7ae');g.restore()
 }
 function rock(g,x,y,r,i){
   let rand=rnd(i+702);g.save();g.translate(x,y);g.rotate(.71+i*4.7)
   g.shadowColor='#081915ee';g.shadowBlur=r*.56;g.shadowOffsetY=r*.21
   g.beginPath()
   for(let j=0;j<27;j++){const a=j*T/27,k=r*(1+rand()*.078);g.lineTo(k*C(a),k*S(a)*.92)}
   g.closePath();g.fillStyle=grad(g,-r*.34,-r*.64,r*1.75,['#9b9875','#6c725b','#414838','#202e27']);g.fill();g.shadowColor='transparent';g.clip()
   for(let j=0;j<490;j++){
      const a=rand()*T,t=r*Math.sqrt(rand()),v=rand()
      oval(g,t*C(a),t*S(a),r*(rand()*.06+.003),r*(rand()*.039+.005),v<.4?'#c5c78040':'#101e2036',a)
   }
   for(let j=0;j<36;j++)oval(g,r*(rand()*.76-.67),r*(rand()*.38-.98),r*rand()*.102,r*rand()*.06,'#adc36750')
   g.restore()
 }
 function backdrop(rocks){
   const R=rnd(794);g.save();g.scale(1.8,1.8)
   g.fillStyle=grad(g,464,249,690,['#64724b','#42563a','#294131','#102b27','#071f1d']);g.fillRect(0,0,1000,620)
   for(let i=0;i<1300;i++){
     const x=R()*1000,y=R()*620,r=R()*36+5
     glow(g,x,y,r,R()>.54?'#daba4f17':'#061c1c2a')
   }
   for(let i=0;i<16700;i++){
     const r=.15+R()**4*2.17
     oval(g,R()*1000,R()*620,r,.56*r,R()>.5?'#d8c48b31':'#0518134b',T*R())
   }
   for(let i=0;i<100;i++){
     const x=R()*1000,y=R()*620,a=T*R(),s=1+R()*4
     line(g,[x,y,x+s*C(a),y+s*S(a)],'#d8c58d57',1.7)
   }
   for(let i=0;i<51;i++){
     let x=R()*1000,y=R()*620,a=R()*T
     if(i%4===0)y=-15;else if(i%4===1)y=632;else if(i%4===2)x=-16;else x=1012
     a=Math.atan2(300-y,500-x)+(R()-.5)*2
     for(let k=0;k<4;k++)leaf(g,x,y,a+(R()-.5)*1.65,35+R()**2*119,(i+1)*4+k)
   }
   for(const [x,y,a,r,n] of [[-15,330,-.3,201,1],[1018,570,-2.24,204,2],[1030,443,3.12,117,4],[170,656,-.77,157,1],[638,-15,2.3,160,0],[360,-53,1.2,142,3],[38,52,.3,224,4],[880,604,-2.81,144,6]])leaf(g,x,y,a,r,n)
   for(const [x,y,r] of [[41,305,7],[77,295,4],[97,90,8],[109,97,3],[947,477,6],[918,490,2],[566,39,4],[102,553,4],[239,565,5]])drop(g,x,y,r)
   rocks.forEach((o,i)=>{
     rock(g,o.x,o.y,o.r,i)
     for(let k=0;k<9;k++){
       const a=R()*T,u=o.r+R()*12
       rock(g,o.x+u*C(a),o.y+u*S(a),3+R()*6,k)
     }
     for(let k=0;k<13;k++){
       const a=2.5+R()*.8
       leaf(g,o.x+C(a)*o.r,o.y+S(a)*o.r,a+R()*1.65-1.1,8+R()*32,k)
     }
   })
   g.fillStyle=grad(g,490,305,650,['#10211a00','#10211a00','#0016148d']);g.fillRect(0,0,1000,620)
   g.restore()
 }
 function food(g,o,t){
   const r=(o.kind===2?18:28)*(.42+.58*Math.sqrt(o.q/110))
   g.save();g.translate(o.x,o.y);g.rotate(o.id*1.64)
   if(o.kind===2){glow(g,0,0,51,'#84d5e358');drop(g,0,0,r)}
   else{
     glow(g,0,0,68,o.kind===1?'#fb775553':'#f0d86472')
     g.shadowOffsetY=5;g.shadowColor='#0a130ebf';g.shadowBlur=13
     if(o.kind===0){
       oval(g,0,0,r,r*.94,'#d8a947',0,'#ffdc83',1.4);g.shadowColor='transparent'
       oval(g,0,0,r*.88,r*.84,grad(g,0,0,r,['#ecbd65','#ffe7a0','#fff1bd','#f5cc66']))
       for(let i=0;i<3;i++){
         g.rotate(T/3)
         line(g,[0,0,r*.6,0],'#efb665',1.5)
         for(let j=-1;j<=1;j+=2)oval(g,.21*r,j*r*.09,2.1,1.12,'#a4793e',j*.25)
         for(let j=0;j<7;j++)oval(g,r*(.67+.082*C(j))*C(j*.3),r*.67*S(j*.3),.91,.74,'#e9b45d99')
       }
     }else{
       oval(g,0,0,r,r*.87,'#892f42');g.shadowColor='transparent'
       for(let i=0;i<3;i++){
         const m=[12,7,1][i]
         for(let j=0;j<m;j++){
           const a=j*T/m,d=[.74,.388,.08][i]*r,p=d*C(a),q=d*S(a)*.93
           oval(g,p,q,.313*r,.30*r,grad(g,p-2,q-3,.44*r,['#ffbe95','#e34d56','#8c223d','#631835']))
           oval(g,p-1,q-2,1.11,.68,'#ffe088',a)
         }
       }
       for(let k=0;k<4;k++)leaf(g,-r*.7,0,PI*.72+k*.55,r*.68,k)
     }
     for(let k=0;k<3;k++){
       const a=k*2.09+o.id,h=(t*.019+k*.31)%1
       oval(g,(r+35*h)*C(a), (r+35*h)*S(a),1.7-h,1.7-h,'rgba(255,231,162,'+(1-h)*.84+')')
     }
   }
   g.restore()
 }

 function insect(g,f,t,scale=1){
   const airborne=f.z>3,phase=f.travel*.34,clean=f.s==='groom',eating=f.s==='feed'||f.s==='sip'
   g.save();g.translate(f.x+5+f.z*.29,f.y+5+f.z*.27);g.rotate(f.a);g.scale(scale,scale)
   g.globalAlpha=airborne?.4:.9;g.scale(1,.57);glow(g,-6,0,45,'#081107e5');g.restore()
   g.save();g.translate(f.x,f.y-f.z*.72);g.rotate(f.a);g.scale(scale*(1+.005*f.z),scale*(1+.005*f.z))
   for(const d of [-1,1]){
     for(let i=0;i<3;i++){
       const p=phase+(d===1?PI:0)+i*PI,amp=Math.min(f.v/4,1)
       let x=8-8*i,u=x+(1-i)*7,v=d*(i===1?14:13)
       let dx=(1-i)*25+(i===1?2:0)+C(p)*5.5*amp,dy=d*(24+(i===1?1:-6)-3*amp*Math.max(0,S(p)))
       if(clean&&i===0){dx=23+4*S(t*1.8);dy=d*(7+4*C(t*1.8));u=19;v=d*13}
       if(airborne){dx-=12;dy*=.55;v*=.68}
       const tipx=dx+3.3*(1-i),tipy=dy+2*d
       line(g,[x,2*d,u,v,dx,dy,tipx,tipy],'#251b12',2.08)
       line(g,[x,2*d,u,v,dx,dy],'#d49442',.89);oval(g,u,v,1.44,1.44,'#422915')
       line(g,[tipx,tipy,tipx+1.9,tipy+d*.75],'#271916',.91)
     }
   }
   g.save();g.translate(-17,0);g.scale(1+.022*S(t*.35),1+.033*S(t*.35))
   oval(g,0,0,18,10.4,grad(g,-2,-4,16,['#ffdc75','#e69a29','#97501d','#281c19']),0,'#3b2216',1.2)
   g.clip()
   for(let i=-2;i<=2;i++){
     g.beginPath();g.moveTo(i*6-4,-12);g.quadraticCurveTo(i*6+3,0,i*6-4,12)
     g.strokeStyle=i<0?'#281b17':'#4d2716';g.lineWidth=i<=-1?3.1:2.1;g.stroke()
   }
   oval(g,-.5,-4.15,13,1.6,'#ffe7aa55');g.restore()
   oval(g,0,0,13,11,grad(g,3,-4,15,['#ffc770','#bc792f','#80451f','#2c1d17']),0,'#231810',1.26)
   for(let k=-1;k<=1;k++)line(g,[-8,k*4,7,k*4],'#4c2a1f9c',1.6)
   for(const d of [-1,1]){
     g.save();g.scale(1,d);g.translate(3,6);g.rotate(airborne?-1.19-.43*S(t*8):-.245-.047*S(t*.3))
     g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-13,-5,-41,-6,-44,2);g.bezierCurveTo(-46,9,-38,15,-24,12);g.quadraticCurveTo(-8,8,0,0)
     const q=g.createLinearGradient(-42,12,-4,-4)
     for(const [a,b] of [[0,'#d6f7ed9a'],[.27,'#b6eeffab'],[.51,'#fffcffc9'],[.69,'#fff4c794'],[1,'#e7fdf5b8']])q.addColorStop(a,b)
     g.fillStyle=q;g.fill();g.strokeStyle='#edffeeba';g.lineWidth=1.5;g.stroke();g.clip()
     for(const a of [[1,0,-21,0,-43,3],[1,0,-15,5,-34,8,-44,9],[-12,1,-20,5,-32,14],[-31,1,-35,8],[-20,6,-17,12]])line(g,a,'#5246309c',.65)
     line(g,[-1,0,-20,-2,-38,0],'#fff9e1db',1.12);g.restore()
   }
   g.save();g.translate(15.4,0);g.rotate(.04*S(t*.47))
   oval(g,0,0,8.1,10.4,'#c37e36',0,'#46291e',1.1)
   if(eating){const l=13+S(t*1.6)*1.7;line(g,[5,0,l,0],'#2d1c0e',2);oval(g,l,0,1.4,2.8,'#66341b')}
   for(let d of [-1,1]){
     line(g,[5,d*2,10,d*4,13,d*6+S(t*.68)],'#251e12',.94)
     line(g,[10,d*4,14,d*3],'#251e12',.65)
     oval(g,1,d*6,6.5,5.55,grad(g,3,d*6-2,8,['#ffab79','#ed3926','#a60f0c','#4c1518']),d*.4,'#502415',1)
     for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)if(i*i+j*j<10)oval(g,i*1.71+.65,d*6+j*1.7,.35,.38,'#ffa05b91')
     oval(g,3,d*6-2,1.61,1.1,'#fff5dfd0',-.4)
     oval(g,5,d*2,1.2,.91,'#281a14')
   }
   g.restore();g.restore()
 }
 let ready=false
 function draw(out,w,view={}){
   if(!ready){backdrop(w.rocks);ready=true}
   const g=out.getContext('2d'),t=view.t??w.t,f=view.f||w.f
   const z=view.zoom||1,unit=Math.max(out.width/1000,out.height/620,Math.min(out.width/1000,out.height/620)*z)
   const width=out.width/unit,height=out.height/unit
   const left=Math.max(0,Math.min(1000-width,f.x-width/2)),top=Math.max(0,Math.min(620-height,f.y-height/2))
   g.save();g.scale(unit,unit);g.translate(-left,-top)
   g.drawImage(field,0,0,1000,620)
   g.fillStyle='rgba(6,17,42,'+(1-w.brightness)*.68+')';g.fillRect(0,0,1000,620)
   if(w.lightspot)glow(g,w.lightspot.x,w.lightspot.y,214,'#fff4acaa')
   for(const h of w.hazards){
     g.save();g.globalAlpha=Math.min(1,h.left/34)
     glow(g,h.x,h.y,127,'#cd4f96b3')
     for(let i=0;i<13;i++)oval(g,h.x+C(i*9+t*.02)*(i*3),h.y+S(i*9+t*.02)*(i*3),2.5,2.5,'#f69dbb')
     oval(g,h.x,h.y,15,15,'#6d2843',0,'#f6acb7',1.3)
     for(let d of [-1,1])line(g,[h.x-5,h.y-5*d,h.x+5,h.y+5*d],'#ffebe7',2.9)
     g.restore()
   }
   for(const b of w.life?.blocks||[]){
     g.save();g.translate(b.x,b.y);const r=b.r
     oval(g,4,8,r+7,r+6,'#0d140ba3')
     oval(g,0,4,r,r,'#51362a',0,'#332018',3)
     oval(g,0,0,r,r,grad(g,-9,-16,r*1.6,['#e6bd84','#ba8349','#603922']),0,'#472b1e',3)
     for(let k=1;k<7;k++)oval(g,1-k,2,r*k/7.8,r*k/7.2,null,.48,'#763a238a',1.75)
     line(g,[1,1,7,-13,11,-14,15,-33],'#724729',2.3);g.restore()
   }
   for(const o of w.items){
     food(g,o,t)
     if(o.rot>.18){
       g.save();g.globalAlpha=o.rot*.85
       const r=(.42+.58*Math.sqrt(o.q/110))*28
       oval(g,o.x,o.y,r*.94,r*.92,'#70421b')
       for(let j=0;j<o.rot*18;j++)oval(g,o.x+.76*r*S(j*11),o.y+.54*r*C(j*1.8),1.4+j%3,1.1+j%2,'#352816')
       g.restore()
     }
   }
   const pulse=w.life?.pulse
   if(pulse){
     const ink=pulse.id?'#ffcf77':'#79e1ff'
     glow(g,pulse.x,pulse.y,85,ink+'78')
     for(let j=0;j<2;j++){
       const r=25+((t-pulse.at+20*j)%40)*1.72
       oval(g,pulse.x,pulse.y,r,r,null,0,ink,2.2)
     }
   }
   if(view.trail!==false)for(let i=1;i<w.trail.length;i++){
     const a=w.trail[i-1],b=w.trail[i];line(g,[a[0],a[1],b[0],b[1]],'rgba(240,239,172,'+(.6*i/w.trail.length)+')',2.4)
   }
   if(w.wind){
     g.save();g.translate(w.wind.x,w.wind.y);g.rotate(w.wind.a)
     for(let k=0;k<13;k++){let x=(t*13+k*51)%168-64,y=S(k*4.2)*35;line(g,[x,y,x+18,y],'#d4f7f7ac',2)}
     g.restore()
   }
   if(w.touch)oval(g,w.touch.x,w.touch.y,52,52,null,0,'#ffdcb0b9',2)
   for(let j=1;j<=25;j++){
     const x=500+C(j*35+t*.00084)*487,y=302+S(j*17+t*.0015)*301
     glow(g,x,y,2+j%4,'#fff3b852')
   }
   if(typeof HandUI!=='undefined')HandUI.paint(g,w,true,view.handCursor)
   insect(g,f,t,view.scale||1.27)
   if(w.life?.rain){
     const n=w.life.rain
     g.fillStyle=n>1?'#86bbdd20':'#86bbdd10';g.fillRect(0,0,1000,620)
     for(let k=1;k<61*n;k++){
       const y=(k*239+t*(28+3*(k%7)))%650
       const x=(k*121+700-y*.22)%1050
       line(g,[x,y,x-2*n,y+8*n],'#d3f6ff7a',1.6)
       if(k%4===0){const f=(t*.09+k*.27)%1;oval(g,k*119%1000,k*171%620,14*f,6*f,null,0,'rgba(211,241,255,'+(.55-.5*f)+')',1.35)}
     }
   }
   if(f.s==='sleep'){
     g.font='bold 18px Georgia';g.fillStyle='#ebf7fb';g.fillText('z Z',f.x+27,f.y-25+S(t/5)*3)
   }
   g.restore()
   return {left,top,z,width,height}
 }
 return {draw,insect}
}
root.Scene={create}
})(typeof window==='undefined'?globalThis:window)
