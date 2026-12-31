/* First growing season, from two seed leaves to a woody shoot.
 * The stem uses the saved shoot and measured height. A stable set of
 * illustrative petioles follows its curve. Nothing advances the clock. */
'use strict';
window.YimuShoot=(()=>{
 const {sin,cos,PI,abs,sqrt,min,max,round,hypot}=Math;
 const mix=(a,b,t)=>a+(b-a)*t;
 const limit=(x,a=0,b=1)=>max(a,min(b,x));
 function tuft(c,x,y,k,rng,seed,late){
   const {dot,lin,glow}=YimuLeaves.ink(c),R=rng(seed+2297);
   c.save();c.translate(x,y);
   const shadow=(x,y,w,h,a)=>{
     c.save();c.translate(x,y);c.scale(1,h/w);c.globalAlpha=a;
     dot(0,0,w,w,glow(0,0,w,'#071607dc'));c.restore()
   };
   shadow(-49,5,144,18,.78);shadow(0,3,47,9,.82);
   for(let i=0;i<8;i++)shadow(-116+i*13,3+R()*15,13+R()*26,2+R()*3,.48);
   const moss=late?['#42291d','#6f4420','#a6712c','#d3974a','#f0db83']:['#192318','#293819','#45612c','#748e35','#e4ed79'];
   const stones=['#a57748','#534531','#4c391d','#a3945f','#816039','#79624a'];
   for(let i=0;i<196;i++){
     const d=R()**2*2.3+1.2,w=1+R()*4.3;
     const u=(R()-.5)*42*k,t=R()-.5;
     const v=t*6*k;
     dot(u-1,v+1.1,w*1.34,d*.66,'#1e150d89');
     dot(u,v,w,d*.76,stones[i%6],.09*sin(i));dot(u+w*.13,v-d*.37,w*.52,d*.25,'#f6c18042',-.07)
   }
   for(let i=0;i<128;i++){
     const u=(R()-.5)*151,v=R()*14+2;
     const n=Math.floor(R()*3);
     if(abs(u)<6||abs(u)>34&&i%3)continue;
     for(let j=0;j<4;j++){
       const dx=(R()-.5)*12,h=2+R()**1.6*9,w=.41+.67*R();
       c.beginPath();c.moveTo(u-w,v);c.quadraticCurveTo(u-.7+dx*.14,v-h*.61,u+dx,v-h);
       c.quadraticCurveTo(u+.84+dx*.48,v-h*.36,u+w,v);
       c.fillStyle=lin(u,v,u+dx,v-h,[[0,moss[0]],[.72,moss[n+1]],[1,moss[n+2]]]);c.fill()
     }
   }
   c.restore()
 }
 function winterBud(c,u,v,k,slope){
   const {lin,dot,bend}=YimuLeaves.ink(c);
   c.save();c.translate(u,v);c.rotate(slope);c.scale(k,k);
   dot(.08,.04,1.66,1.41,lin(-1.46,0,1.46,0,[[0,'#46281c'],[.54,'#795634'],[1,'#ce9952']]),-.31);
   for(let j=0;j<7;j++){
     const side=j%2?-1:1,t=j/6,h=9.6-5.24*t;
     const x=.33+side*(.18+t*1.67),start=-1.61+t*2.47;
     c.beginPath();c.moveTo(.12-.91*side,start);
     c.bezierCurveTo(-side*2.06,start-1.57,-.29*side,-h+2.48,x,-h);
     c.quadraticCurveTo(side*(1.42+1.66*t),-h*.34,side*1.32,start-.29);c.quadraticCurveTo(.09,start+.49,.12-.91*side,start);c.closePath();
     c.fillStyle=lin(-1.72,0,1.88,-.27,[[0,'#3a2218'],[.33,'#6d2a16'],[.64,j%3?'#9d4422':'#ae5c23'],[.84,'#cf8541'],[1,'#613720']]);c.fill();
     c.lineWidth=.076;c.strokeStyle='#502919';c.stroke();
     c.save();c.clip();
     for(let i=0;i<14;i++){
       const q=-1.3+i*.18;
       bend(q*.56,start+.7,q*1.73,-h*.51,x+q,-h-.3,i%3?'#ffe6ac65':'#2e1c168f',.048)
     }
     c.restore();
     bend(-.56*side,start-.13,-side,-h*.33,x,-h,'#fbd69dbd',.078);
     dot(x,-h+.17,.109,.16,'#eab16c')
   }
   bend(-1.55,.32,-.89,1.07,1.26,.33,'#e6b368',.21);
   dot(.41,-2.32,.38,.12,'#fff4c873',-.6);
   c.restore()
 }
 function bud(c,u,v,k,slope,late){
   const {lin,dot,bend}=YimuLeaves.ink(c);
   c.save();c.translate(u,v);c.rotate(slope);c.scale(k,k);
   for(const j of [-1,1,0]){
     const h=j?4.71:7.68;
     c.beginPath();c.moveTo(-1,.1);
     c.quadraticCurveTo(-1.7+j*.58,-2.61,j*2.83,-h);
     c.quadraticCurveTo(1.5+j*.52,-2.35,1,.31);c.closePath();
     const colors=late?['#321b11','#a14624','#e2ae74']:['#622e1a','#b97121','#fde481'];
     c.fillStyle=lin(-1,0,1.46,-.28,[[0,colors[0]],[.67,colors[1]],[1,colors[2]]]);c.fill();
     bend(j*.47,-.08,j*1.53+.24,-2.13,j*2.83,-h,colors[2],.16)
   }
   dot(.89,-1.91,.22,.31,'#fffac8');c.restore()
 }
 function cotyledon(c,x,y,side,size,tilt){
   const {lin,bend}=YimuLeaves.ink(c);
   c.save();c.translate(x,y);c.scale(side*size,size);c.rotate(tilt);
   bend(0,0,.15,-.08,.29,-.075,'#65882c',.035);
   c.beginPath();c.moveTo(.23,-.075);
   c.bezierCurveTo(.43,-.222,.79,-.291,.966,-.15);
   c.bezierCurveTo(1.11,-.03,.74,.125,.53,.041);
   c.quadraticCurveTo(.32,-.017,.23,-.075);
   c.fillStyle=lin(.4,.048,.37,-.29,[[0,'#3d6925'],[.66,'#a3cc4e'],[1,'#f8fd93']]);c.fill();
   c.strokeStyle='#fffbadab';c.lineWidth=.006;c.stroke();
   bend(.14,-.066,.57,-.123,.982,-.109,'#efffa488',.014);
   c.restore()
 }
 function water(c,x,y,k){
   const {dot,glow}=YimuLeaves.ink(c);
   dot(x-.37*k,y+.54*k,1.09*k,.81*k,'#14361e77');
   const g=c.createRadialGradient(x+.27*k,y-.62*k,.08*k,x,y,k);
   for(const [z,col] of [[0,'#f6fffff2'],[.16,'#edfbd2cb'],[.43,'#2b58485a'],[.73,'#203c2c9e'],[.89,'#dcff95a8'],[1,'#f9ffa6ab']])g.addColorStop(z,col);
   dot(x,y,k,k,g);dot(x-.19*k,y+.61*k,k*.47,k*.18,'#faffc7ca',.24);
   dot(x+k*.36,y-.52*k,k*.19,k*.16,'#fffff3');
   dot(x+.26*k,y-.57*k,k*1.49,k*1.49,glow(x+.26*k,y-.57*k,k*1.49,'#fffff368'))
 }
 function stem(c,point,w,H,v,late,rng){
   const {lin,dot,bend}=YimuLeaves.ink(c);
   const tones=late?['#382420','#65432c','#866343','#b48248','#d5b674']:['#2d3921','#59742b','#859332','#b9c949','#f8ed96'];
   const R=rng(v.seed*8649);
   const wide=u=>w*(1-.56*u);
   c.beginPath();
   for(const sign of [-1,1]){
     for(let j=0;j<=36;j++){
       const u=sign<0?j/36:1-j/36,{x,y}=point(u);
       c.lineTo(x+sign*wide(u)*.5,y)
     }
   }
   c.closePath();c.save();c.clip();
   const bottom=point(0),top=point(1);
   c.fillStyle=lin(bottom.x,bottom.y,top.x,top.y,[[0,'#53341e'],[.21,late?tones[0]:'#52552a'],[.56,tones[1]],[.93,tones[2]],[1,tones[3]]]);
   c.fillRect(min(bottom.x,top.x)-64,top.y-4,abs(top.x-bottom.x)+128,H+16);
   for(let i=0;i<=12;i++){
     const d=i/12-.5,ramp=.09+.34*max(0,1-abs(i/12-.78)*1.6);
     c.beginPath();
     for(let j=0;j<=30;j++){
       const u=j/30,{x,y}=point(u);
       c.lineTo(x+wide(u)*d,y)
     }
     c.strokeStyle=i===12?'#ffffc6df':i>=10?'#ecf49b71':i<3?'#27200fb8':tones[i<=5?1:i<7?2:3]+'77';
     c.lineWidth=w*(ramp*.23+.041);c.stroke()
   }
   for(let i=0;i<132;i++){
     const u=R(),{x,y}=point(u),d=R()-.5;
     const opacity=i%4?'#f7edb675':'#381e1788';
     dot(x+d*wide(u),y,.065+w*.039,R()**3*1.29+.12,opacity,-.04)
   }
   c.restore()
 }

 function arrange(v,close,scale,rng,late){
    const b=v.branches[0],n=b.off?0:b.n,R=rng(v.seed*757+62);
    const visitors=v.visitor==='食叶幼虫'&&v.perch===b.i;
    const age=limit(v.height/12);
    const stalk=limit(scale*6,close?120:59,close?185:104)*(.45+.55*age);
    const first=n>1?.145:.49,flip=R()>.5?1:-1;
    const leaves=[];
    for(let i=0;i<n;i++){
      const q=(i+.64+.114*sin(i*9.83))/(n+.02),u=first+(.994-first)*q;
      const sign=(i%2?1:-1)*flip;
      const bitten=visitors&&i===max(0,n-2);
      const depth=sin(i*2.38+b.angle*7+.31)*.69+(R()-.5)*.34,z=bitten?1:depth;
      const light=(.4+R()*.39)+u*.22-.11*z,red=R()<v.red;
      const tone=limit(round(2.6+3.9*light+1.71*z+R()*1.48-(late?.52:0)),3,10);
      const long=stalk*(1.06-.24*abs(q-.62)-.28*q**4)*(.89+.22*R())*(bitten?1.18:1);
      const rotation=.39-.74*q+(R()-.5)*.48,turn=bitten?-.067:rotation;
      const face=.62+.38*cos(i*1.81+1.9)*.71+.12*R(),pitch=bitten?.84:limit(face,.26,.94);
      const direction=-.06-q*.74+(R()-.5)*.5;
      const stalkAngle=bitten?-.48:direction;
      const stalkLen=long*(.46+R()*.23);
      const nudge=sin(i*1.82)*.18;
      // Retain one indicative margin after a first-year visit, without
      // inventing another visitor or carrying the mark into next year's flush.
      const scar=bitten||b.bites>0&&n>1&&i===max(0,n-2);
      leaves.push({i,sign,bitten,scar,z,u,q,red,tone,long,turn,pitch,stalkAngle,stalkLen,nudge,
        shape:(i*3+5)%10,phase:R()*6.283})
    }
    return leaves
 }
 function sprig(c,v,opt){
   const {out,s,close,reference,selected,rng,live,weather}=opt;
   const {lin,dot,bend,line,glow}=YimuLeaves.ink(c);
   const b=v.branches[0],late=s>=2;
   const h=max(0,v.height||0);
   const budView=close&&late&&b.n===0&&h>5&&v.stage==='tree';
   const eye=close?(budView?151:165):0;
   const base=close?max(438,eye+h*(budView?62:24.7)):351;
   const extent=close?base-eye:min(254,60+235*(1-Math.exp(-h/16.7)));
   const scale=reference?.scale??extent/max(h,2.8);
   const X=reference?.dx??(close?423-b.x*scale:425);
   const Y=reference?.dy??base;
   const H=reference?max(.02,h*scale):extent,stemWidth=limit(b.r*scale*2,close?7:4.3,budView?39:close?14:7.4);
   out.camera={scale,dx:X,dy:Y};out.clusters=[];out.hits=[];out.blades=[];
   const child=v.stage==='tree'&&h<6&&Yimu.cal(v.at).m<9;
   const leaves=arrange(v,close,scale,rng,late).sort((a,b)=>a.z-b.z);
   for(const l of leaves)l.art=YimuLeaves.blade(l.shape,l.tone,l.red,l.scar,true);
   const dew=weather?.rainMM>.08||!late&&Yimu.cal(v.at).hour<=10&&(weather?.cloud??0)>54;
   const reach=b.x*scale;
   function shade(){
     if(out.night){
       c.fillStyle=lin(0,0,0,410,[[0,'#041a3216'],[.51,'#04173458'],[1,'#01132b94']]);
       c.fillRect(0,0,980,410)
     }else if(weather?.cloud>68){
       c.fillStyle='#274f5611';c.fillRect(0,0,980,410)
     }
   }
   // The plate contains everything behind the moving shoot. Never copy the
   // overlay, text, interaction highlights or a neighbouring comparison.
   if(!close)tuft(c,X,Y,limit(stemWidth*.33,.81,1.74),rng,v.seed,late);
   let bg;
   if(live){
     const sx=c.canvas.width/980,sy=c.canvas.height/410;
     const edge=close?0:104,width=close?980:683;
     bg=document.createElement('canvas');bg.width=round(sx*width);bg.height=c.canvas.height;
     const x=round(edge*sx);
     bg.getContext('2d',{alpha:false}).drawImage(c.canvas,-x,0);
     out.wind=(t,climate=weather)=>{
       c.save();c.setTransform(1,0,0,1,0,0);
       c.drawImage(bg,x,0);c.restore();
       c.save();c.beginPath();c.rect(x/sx,0,bg.width/sx,bg.height/sy);c.clip();expose(t,climate);c.restore()
     }
   }
   function expose(t,wind){
     out.blades.length=out.hits.length=out.points.length=0;out.perch=null;out.honey=null;out.diner=false;
     const amplitude=t==null?0:limit((wind?.wind??8)/19,.19,1.24);
     t=t??0;
     const breeze=p=>amplitude*(.72*sin(p*1.26)+.22*sin(p*2.6)+.16*sin(p*.41+3.51));
     const puff=breeze(t),push=(close?13.6:8.75)*puff;
     function point(u){
       const bend=limit(H*.046,0,close?18:9);
       const shift=reach*u+bend*(sin(PI*u*1.775+.452)*sin(PI*u)**.7+.089*sin(u*18.93))+push*u**1.62;
       return {x:X+shift,y:Y-H*u+push*push*.016*u**2}
     }
     const hit=(a,d)=>out.hits.push({i:b.i,x:d.x,y:d.y,fromX:a.x,fromY:a.y});
     function foliage(l){
       const p=point(l.u),left=l.sign,angle=(t*.68+l.phase);
       const flutter=amplitude*(.064*sin(t*1.94+l.phase)+.036*cos(5.1*t+l.u*6.2)+.034*sin(angle));
       const v0=breeze(t-l.u*.43-l.nudge)*left;
       const a=l.stalkAngle+flutter*.48+v0*.047;
       const x=p.x+left*l.stalkLen*cos(a),y=p.y+l.stalkLen*sin(a);
       const r=l.turn+flutter*.87+v0*.087;
       const m=l.long/100*(1+.018*v0),q=limit(l.pitch-.096*v0+flutter*.48,.19,1);
       const side=left*m,tx=(x+p.x)/2,ty=(y+p.y)/2-l.long*.125;
       const baseX=p;
       const Ycut=y-l.long*1.32;
       if(Ycut>410||y+l.long<0)return;
       out.blades.push({branch:b.i,index:l.i,shape:l.shape,tone:l.tone,red:l.red,
         scar:l.scar,bitten:l.bitten,x,y,side:left,r,m,q});
       const pigment=l.red?'#8d3217':l.q>.74?'#98521e':'#656227';
       const weight=limit(l.long*.024,.78,3.21);
       bend(p.x,p.y,tx,ty,x,y,pigment,weight);
       bend(p.x+.19,p.y-.44,tx+.19,ty-.34,x+.13,y-.23,l.red?'#ffb26f':'#e4d870',weight*.38);
       const width=stemWidth*(1-l.u*.61);
       dot(baseX.x,baseX.y,width*.63,width*.43,late?'#824025':'#889944',left*-.38);
       bend(baseX.x-width*.49,p.y+.42,p.x,p.y+width*.37,p.x+width*.61,p.y-.13,'#46291382',limit(width*.125,.29,1.41));
       c.save();c.translate(x,y);c.scale(left,1);c.rotate(r);c.scale(m,m);
       const local=(u,v)=>({x:x+side*(cos(r)*u-sin(r)*v),y:y+m*(sin(r)*u+cos(r)*v)});
       c.save();c.scale(1,q);c.drawImage(l.art.image,-4,-51,110,102);
       YimuLeaves.glands(c,l.red);
       if(dew&&!l.bitten){
         water(c,32,8,2.42);water(c,39,12,.91);
         if(l.i%3===1){water(c,63,-11,2.12);water(c,47,-13,.87)}
       }
       c.restore();
       if(l.bitten){
         const larva=YimuLeaves.diner(c,l.art,t,q);
         const pos=local(larva.x,larva.y);
         out.perch={...pos,radius:m*26,i:b.i,head:local(...larva.head)};
         out.diner=true
       }
       c.restore();
       hit(p,{x,y});
       let root={x,y};
       for(const u of [18,34,58,78,100]){
         const at=local(u,l.art.mid(u)*q);
         hit(root,at);root=at;
         if(u===34||u===58)hit(local(u,l.art.margin(u,-1)*q),local(u,l.art.margin(u,1)*q))
       }
       if(!out.honey&&x>215&&x<704&&y>78&&y<302)out.honey={x,y}
     }

     c.lineJoin=c.lineCap='round';
     for(const leaf of leaves)if(leaf.z<0)foliage(leaf);
     stem(c,point,stemWidth,H,v,late,rng);
     const tip=point(1);
     // Axillary buds and small scars remain after the leaves have fallen.
     if(late&&h>5){
       const slots=limit(round(h/3.41)+2,4,13);
       for(let i=0;i<slots;i++){
         if(i<leaves.length)continue;
         const u=.16+.814*(i+.623)/slots,p=point(u),side=i%2?1:-1;
         const w=stemWidth*(1-.56*u);
         if(p.y>470)continue;
         dot(p.x+side*w*.36,p.y,w*.42,w*.32,'#442417',-.31*side);
         dot(p.x+side*w*.39,p.y-.3,w*.35,w*.17,'#d49756',-.31*side);
         if(budView){
           winterBud(c,p.x+side*w*.46,p.y-3.6,3.12,.61*side);
           for(let j=-1;j<=1;j++){
             dot(p.x+side*w*.37+2.62*j,p.y+1.66-.46*side*j,.68,.61,'#69411b')
           }
         }else bud(c,p.x+side*w*.46,p.y-.36,close?1.39:.73,.48*side,true)
       }
     }
     if(child){
       const level=point(.33+.67*limit(1-h/3.6));
       const len=(close?107:41)*(1-.38*limit(h/6));
       for(const sign of [-1,1]){
         const theta=(sign===1?-.56:-.32)+.13*amplitude*sin(t*1.1+sign);
         cotyledon(c,level.x,level.y,sign,len,theta);
         hit(level,{x:level.x+sign*len*cos(theta),y:level.y+len*sin(theta)})
       }
     }
     if(!b.off&&v.stage!=='dead'){
       if(budView)winterBud(c,tip.x,tip.y,5.37,b.angle+.095+push*.004);
       else bud(c,tip.x,tip.y,close?2:1.22,b.angle+push*.006,late)
     }
     for(const leaf of leaves)if(leaf.z>=0)foliage(leaf);
     if(!close){
       dot(X,Y+1,stemWidth*1.13,2.71,'#24180dae');
       for(let j=0;j<9;j++){
         const a=j*1.4-5;
         const h=1.83+3.58*(.5+.5*sin(j*2.76));
         bend(X+a,Y+2,X+a,Y+2-h*.8,X+a+.49*a,Y-h,late?'#8d5e2e':'#789343',1.07)
       }
     }
     for(let i=0;i<8;i++)hit(point(i/8),point((i+1)/8));
     out.points.push({...tip,i:b.i,fromX:X,fromY:Y});
     out.foliage=leaves.length;out.visitorBranch=out.diner?b.i:null;
     if(selected&&!close){
       c.beginPath();c.arc(tip.x,tip.y,8.5,0,2*PI);c.strokeStyle='#fff8dba8';c.lineWidth=1.1;c.stroke()
     }
     shade()
   }
   expose(null,weather);
   return out
 }
 return {draw:sprig,arrange}
})();
