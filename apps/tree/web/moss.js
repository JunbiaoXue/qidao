/* The centimetres below a single seed. Layer order matters: duff, shadow,
   seed, radicle and only then the little grains that hide its tip. */
'use strict';
window.YimuMoss=(()=>{
 const {abs,sin,cos,max,min,PI}=Math;
 const span=PI*2;
 const clamp=(x,a=0,b=1)=>max(a,min(b,x));
 function pebble(c,x,y,k,R,shade=1){
   const {dot,lin,glow}=YimuLeaves.ink(c);
   const swatches=[['#2b211c','#4f3222','#a9764b'],['#211d15','#695139','#bc9d72'],['#241d15','#3f3324','#766146'],['#1c1b13','#443222','#866035'],['#1d1810','#573518','#a97945'],['#2d1b10','#744726','#c88c5a']];
   const colors=swatches[~~(R()*swatches.length)];
   c.save();c.translate(x,y);
   c.scale(k*(.87+.87*R()),k*(.46+.65*R()));
   c.rotate(R()*.61-.24);
   dot(-.36,.69,1.51,.71,'#100d0bd0');
   c.beginPath();
   for(let j=0;j<12;j++){
     const a=j/12*span,rad=.7+R()*.44;
     if(!j)c.moveTo(0,rad);
     else c.lineTo(sin(a)*rad,cos(a)*rad)
   }
   c.closePath();
   c.fillStyle=lin(.26,-1,-.36,.97,[[0,colors[2]],[.34,colors[1]],[.83,colors[0]],[1,'#130f0d']]);c.fill();
   c.clip();
   if(k>.73){
     for(let i=0;i<31;i++){
       const x=R()*2-1,y=R()*2-1,r=.01+R()**3*.21;
       dot(x,y,r,r*.74,i%3?'#ecb56531':'#20150c78',R()*.71)
     }
     if(R()<.47)dot(.48,-.61,.32,.084,'#fff6c7aa',.37)
   }
   if(shade<1){
     c.fillStyle='#140f0bbb';c.globalAlpha=1-shade;c.fillRect(-2,-2,4,4)
   }
   c.restore()
 }
 function tuft(c,x,y,k,R,s,light){
   const {dot,lin,bend}=YimuLeaves.ink(c);
   const green=s<=1?['#1b2c1f','#304727','#4d7326','#8eab36','#c0c74a','#fffb9d']:['#332619','#453622','#6f571f','#8a852f','#c1aa39','#ffe888'];
   c.save();c.translate(x,y);
   c.scale(k,k);c.lineCap='round';
   dot(-1,.3,4.2,1.7,'#1a110a99');
   const h=.8+R()*.58;
   for(let j=0;j<7;j++){
     const d=(R()-.5)*.93+j*.56-1.6,n=h*(1.61+4.5*R())*(1-.17*abs(d));
     const x=d+.67*d*R(),y=-n;
     bend(d*.68,.52,d*.8,-n*.87,x,y,green[0],.28);
     for(let f=0;f<9;f++){
       const a=f/9,u=d*.68+(x-d*.68)*a**1.64,v=.38+(y-.38)*a;
       const len=n*(.35-.19*a)*(.64+.55*R()),angle=d*.11+(f%2?1:-1)*(.34+R()*.89);
       const z=clamp(~~(a*.97+R()*2+light*1.83),0,4);
       c.save();c.translate(u,v);c.rotate(angle);
       c.beginPath();c.moveTo(0,0);
       c.quadraticCurveTo(-.61*len,-.44*len,.02*len,-len);
       c.quadraticCurveTo(.57*len,-.29*len,0,0);c.closePath();
       c.fillStyle=lin(-len*.07,0,len*.17,-len,[[0,green[max(z-1,0)]],[.63,green[z]],[1,green[z+1]]]);c.fill();
       if(f>3)bend(0,0,.06,-.6*len,.02*len,-len,'#fcff955a',.042);
       c.restore()
     }
   }
   if(R()<.47){
     const x=R()*4-2,y=-6-9*R();
     bend(.07,0,-.46,-5,x,y,'#442519',.26);bend(.16,.4,-.34,-5,x+.09,y,'#b08549',.095);
     c.save();c.translate(x,y);c.rotate(.52*x);
     dot(0,-.61,.46,1.04,lin(-.49,-1,.39,-.6,[[0,'#54331b'],[.54,'#985014'],[.91,'#f19228'],[1,'#fcbf45']]),.06);
     dot(.17,-.9,.093,.49,'#ffd795');dot(.08,-1.53,.34,.24,'#4b2e19');c.restore()
   }
   c.restore()
 }
 function drop(c,x,y,k){
   const {dot,bend}=YimuLeaves.ink(c);
   c.save();c.translate(x,y);c.scale(k,k);
   dot(-.27,.24,1.26,1.04,'#28220fc4',.31);
   const g=c.createRadialGradient(.35,-.45,.14,0,0,1);
   for(const [t,clr] of [[0,'#f9fff2bb'],[.31,'#adc8c88e'],[.66,'#303525b9'],[.93,'#cce575d4'],[1,'#f6e8b2']])g.addColorStop(t,clr);
   dot(0,0,1,.98,g);
   bend(-.74,.39,-.42,.98,-.08,.73,'#ffffad',.143);
   dot(.33,-.45,.26,.19,'#fff',.35);
   dot(.59,-.14,.076,.074,'#fff');c.restore()
 }
 function ground(c,v,s,x,y,k,rng){
   const {lin,dot}=YimuLeaves.ink(c),R=rng(v.seed+597);
   c.save();c.translate(x,y);c.scale(k,k);
   for(let i=0;i<1288;i++){
     const X=(R()-.5)*331,Y=21+R()*66,h=.096+R()**4*2.13;
     const fade=clamp((161-abs(X))*.013)*clamp((86-Y)/23)*clamp((Y-21)/10);
     if(fade<.15)continue;
     c.globalAlpha=fade;pebble(c,X,Y,h,R,.28+R()*.72)
   }
   for(let i=0;i<137;i++){
     const X=(R()-.5)*296,Y=22+R()*52;
     c.globalAlpha=clamp((149-abs(X))*.022)*clamp((74-Y)/21);
     if(abs(X)<32||abs(X)<64&&Y>30)continue;
     const h=.41+R()**2*1.74;
     tuft(c,X,Y,h,R,s,.21+R()*.64);
     if(R()<.19)drop(c,X+.6*h,Y-4*h,h*(.33+.58*R()))
   }
   c.restore()
 }
 function shadow(c){
   const {dot,glow}=YimuLeaves.ink(c);
   const cast=(x,y,w,h,a)=>{
     c.save();c.translate(x,y);c.scale(1,h/w);c.globalAlpha=a;
     dot(0,0,w,w,glow(0,0,w,'#140909ff'));c.restore()
   };
   cast(-46,35,93,15,.76);
   cast(-13,33,78,17,.94);
   cast(-6,34,59,9.2,1);
   cast(-6,32,42,7,.99)
 }
 function root(c,v,rng){
   if(!(v.root>0))return;
   const {dot,lin,bend}=YimuLeaves.ink(c),R=rng(v.seed+1287);
   // Only the exposed bend is visible from above. Depth below its entry
   // into the soil is drawn separately against the ruler in the section.
   const growth=.93+.07*clamp(v.root/.67);
   const pos=(t,k=0)=>{
     const x=-35.68-18.41*(1-(1-clamp(t*1.44))**2.22)+1.59*t*t;
     const y=13+10.24*t+14.4*t*t;
     const a=Math.atan2(10.24+28.8*t,-18.41*1.44*2.22*(1-clamp(t*1.44))**1.22+3.18*t);
     const r=(2.48-.42*t+.41*sin(t*4.61)+.13*sin(t*17))*(.55+.45*clamp(t*10));
     return [x+k*r*sin(a),y-k*r*cos(a)]
   };
   const arc=(sign,r)=>{
     for(let i=0;i<=24;i++){
       const p=pos(growth*(sign>0?i/24:1-i/24),r);
       if(!i&&sign===1)c.moveTo(...p);else c.lineTo(...p)
     }
   };
   const trace=(u,w,col)=>{
     c.beginPath();arc(1,u);arc(-1,w);c.closePath();c.fillStyle=col;c.fill()
   };
   c.save();c.translate(-.41,1.29);trace(-1.16,1.08,'#20140896');c.restore();
   trace(-1,1,'#815730');trace(-.96,.98,'#b28258');trace(-.86,.86,'#d1b187');trace(-.73,.72,'#eed5ac');
   trace(-.45,.51,'#f4e4bf');trace(.08,.68,'#fff6d2');trace(.31,.61,'#fffde4');trace(.41,.47,'#ffffef');
   const on=c.createLinearGradient(-44,11,-51,35);
   on.addColorStop(0,'#643c18d3');on.addColorStop(.18,'#ffc76f49');on.addColorStop(.48,'#fcfbeb11');
   on.addColorStop(.73,'#79532e44');on.addColorStop(1,'#4c2c17de');
   trace(-1,1,on);
   dot(...pos(0),.99,1.15,'#a98b64',-.59);
   dot(...pos(.036,.42),.83,.36,'#f6e2b4',-.58);
   for(let i=0;i<267;i++){
     const u=R()*growth,h=(R()-.5)*1.76;
     dot(...pos(u,h),.018+R()*.16,.04+R()*.17,i%3?'#7c543230':'#f8ffffc0')
   }
   for(let i=0;i<33;i++){
     const t=.09+R()*.62;
     bend(...pos(t,-.71),...pos(t+.021,0),...pos(t+.009,.5),i%2?'#fffbdb6c':'#ac8a5621',.075)
   }
   for(let i=0;i<32;i++){
     const side=i%2?1:-1,t=.61+R()*.31;
     const [x,y]=pos(t,side*.92);
     const l=R()**1.3*2.67+.59;
     bend(x,y,x+.61*side*l,y+.21*l,x+l*side,y+(.8*R()-.3)*l,i%3?'#f7e3bdbe':'#c0ab9486',.083)
   }
   c.save();c.translate(-35.58,13.07);c.rotate(-.51);
   bend(-.61,-2.04,.48,-1.35,-.26,-.44,'#53432a',.56);
   bend(.04,-1.52,.28,.2,-.31,1.63,'#251c11aa',.22);
   bend(-1.07,1.46,-.42,.63,.26,.94,'#f6d996',.21);c.restore()
 }
 let top,token;
 function cover(c,v,s,x,y,k,rng){
   c.save();c.translate(x,y);c.scale(k,k);
   const key=[v.seed,s].join('/');
   if(!top||token!==key){
     top=document.createElement('canvas');top.width=1100;top.height=288;token=key;
     const a=top.getContext('2d');a.scale(6,6);a.translate(90,-12);
     const R=rng(v.seed+9487);
     const {dot}=YimuLeaves.ink(a);
     dot(-52,36,10,4.24,'#1d120e');
     for(let j=0;j<58;j++){
       const u=-52+(R()-.5)*16;
       pebble(a,u,32.76+R()*8,.53+R()**2*1.41,R,.35+R()*.27)
     }
     for(let i=0;i<316;i++){
       const u=(R()-.5)*152+sin(i*.51)*7.3,y=32.01+R()**2*13+1.39*sin(u*.271)+.91*cos(u*.076);
       a.globalAlpha=clamp((80-abs(u))*.028);
       pebble(a,u,y,.18+R()**3*2,R,u>21?.74:.17+clamp(abs(u)/36)*.56)
     }
     a.globalAlpha=1;
     for(let i=0;i<18;i++){
       const u=(R()-.5)*142;
       if(abs(u)<26||u<0&&u>-59)continue;
       const y=34+R()*10,h=.29+.76*R();
       tuft(a,u,y,h,R,s,u>0?.78:.41);
       if(R()<.37)drop(a,u,y-3.41*h,h*.95)
     }
     for(const [u,y,h] of [[-69,34,1.62],[-62,35,.89],[-44,38,1.09],[-34,33,.52],[19,35,.57],[28,33,.56],[41,39,1.33],[48,36,1.16],[58,36,1.44],[67,37,1.62]]){
       tuft(a,u,y,h,R,s,u>0?.84:.6)
     }
     for(const [u,y,h] of [[-70,28,1],[-44,35,.7],[27,31,.5],[41,33,1.06],[60,38,1.5]])drop(a,u,y,h)
   }
   c.drawImage(top,-90,12,1100/6,48);c.restore()
 }
 return {ground,shadow,root,cover,clear(){top=null}}
})();
