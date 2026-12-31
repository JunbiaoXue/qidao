/* Painted from a midrib and two separate margins. In leaf space the stalk
 * ends at (0,0) and x increases toward the acuminate tip. All coordinates
 * are illustrative. No new leaf or visitor is added to a saved branch. */
'use strict';
window.YimuLeaves=(()=>{
 const {min,max,abs,sin,cos,round,sqrt,PI}=Math,TAU=PI*2;
 const clip=(x,a=0,b=1)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
 const smooth=x=>(x=clip(x),x*x*(3-2*x));
 const random=seed=>()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
 const cache=new Map();
 const cool=['#0b2722','#0d3523','#12472c','#195637','#266933','#418332','#669d36','#83b034','#a5c844','#b4d94c','#c8e660','#edf597','#fffbb4'];
 const ember=['#331728','#511229','#7b1728','#98201e','#b01e13','#c93814','#dd5113','#ed6319','#f88a25','#f8a533','#f6bd49','#fbdc76','#ffe39a'];
 function canvas(w,h){
   const el=document.createElement('canvas');el.width=w;el.height=h;return el
 }
 function ink(c){
   const grad=(g,p)=>{
     for(const [u,col] of p)g.addColorStop(u,col);
     return g
   };
   return {
    line:(x,y,u,v,col,w=.3)=>{
      c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()
    },
    bend:(x,y,m,n,u,v,col,w=.3)=>{
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(m,n,u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()
    },
    dot:(x,y,a,b,col,ang=0)=>{
      c.beginPath();c.ellipse(x,y,a,b,ang,0,TAU);c.fillStyle=col;c.fill()
    },
    lin:(x,y,u,v,p)=>grad(c.createLinearGradient(x,y,u,v),p),
    glow:(x,y,r,col)=>grad(c.createRadialGradient(x,y,0,x,y,r),[[0,col],[1,col.slice(0,7)+'00']])
   }
 }
 function plan(shape=0,bitten=false){
   const V=random(130+49127*shape),r=()=>V()-.5;
   const a=r()*9,b=r()*15,k=r()*15,lift=12.8*sin(2.37*shape+.71);
   const x0=34+r()*12,w=32+r()*5,phase=shape*1.7301+.1;
   const off=r()*5,pin=r()*1.4;
   const mid=x=>{
     const t=x*.01;
     return a*sin(PI*t)+b*t*t+k*t*(t-.63)*t+lift*t*t*t*t
   };
   const bites=[[54.6,3.1,3.1],[59.9,3.8,4.8],[65.7,3.9,5.7],[71.3,3.3,4.3],[75.6,2.3,2.3]];
   const span=(x,sign)=>{
     const t=clip(x/100),p=(x0+sign*off)/100;
     if(t===0||t===1)return 0;
     const u=t<p?t/p:(1-t)/(1-p);
     const h=t<p?(1-(1-u)**1.62)**.58:(1-(1-u)**(1.41+pin*.13))**1.27;
     const tip=1-(.56+pin*.085)*smooth((t-.715)/.25);
     const wave=1+.021*sin(phase+sign*x*.34)+.009*cos(x*.58+sign*1.51)+.012*sin(sign*x*.13+phase);
     return max(0,h*(w+sign*2.3*sin(phase+t*PI))*tip*wave)
   };
   function margin(x,sign){
     let y=mid(x)+sign*span(x,sign);
     if(bitten&&sign<0){
       let notch=0;
       for(const [cx,w,h] of bites){
          const d=abs((x-cx)/w);
          if(d<1)notch=max(notch,h*sqrt(1-d*d))
       }
       y+=notch
     }
     return y
   }
   const half=(c,sign,join=false)=>{
     const steps=bitten&&sign<0?340:84;
     for(let i=0;i<=steps;i++){
       const x=100*(sign>0?steps-i:i)/steps;
       if(i||join)c.lineTo(x,margin(x,sign));else c.moveTo(x,margin(x,sign))
     }
   };
   const path=c=>{c.beginPath();half(c,-1);half(c,1,true);c.closePath()};
   return {mid,margin,span,half,path}
 }
 function paint(shape,tone,red,cut,fine){
   const K=fine?4:1.2,im=canvas(round(110*K),round(102*K)),c=im.getContext('2d');
   c.scale(K,K);c.translate(4,51);c.lineJoin=c.lineCap='round';
   const {lin,dot,line,bend,glow}=ink(c),{mid,span,half,path}=plan(shape,cut);
   const seed=14+16468*shape,R=random(seed),tint=i=>(red?ember:cool)[clip(round(tone+i),0,12)];
   const top=R()>.37?-1:1;
   path(c);
   c.fillStyle=lin(3,21,96,-18,[[0,tint(-3)],[.18,tint(-1)],[.49,tint(0)],[.84,tint(2)],[1,tint(4)]]);c.fill();
   c.save();c.clip();
   // Two faces of the same fold see different amounts of transmitted light.
   for(const sign of [-1,1]){
    const bright=sign===top;
    c.save();c.beginPath();half(c,sign);
    for(let i=0;i<=32;i++){
      const x=100*(sign===1?i:32-i)/32;c.lineTo(x,mid(x))
    }
    c.closePath();c.clip();
    const y=mid(50),g=bright?[[0,'#fffbaf45'],[.37,'#edff970c'],[.73,'#21391931'],[1,'#fff1922d']]:
      [[0,'#0a291665'],[.36,'#20432616'],[.8,'#f5f69d1e'],[1,'#d9ffbf47']];
    c.fillStyle=lin(42,y,48,y+34*sign,g);c.fillRect(-1,-50,103,100);
    const pairs=7+(shape%2);
    let last=null;
    for(let j=0;j<pairs;j++){
      const x=2.9+j*79/pairs+R()*1.55+(sign<0?.17:1.3);
      const X=min(95,x+(j===0?17.5:j===1?21:23)-9*(x*.01)**1.4+R()*3.4);
      const Y=mid(X)+sign*span(X,sign)*(.92+.045*R());
      const y=mid(x),kx=.48*x+.52*X-1.3,ky=Y*.71+y*.29-sign*1.27;
      const point=t=>[x*(1-t)**2+2*kx*t*(1-t)+X*t*t,y*(1-t)**2+2*ky*t*(1-t)+Y*t*t];
      const shade=sign<0?'#17351d41':'#30251523';
      const main=j===0?.82:j<5?.54:.4;
      for(let i=0;i<(fine?26:8);i++){
         const u=R()*2-1;
         bend(x+u*3.5,y,kx+u*2.6,ky-1.5*u,X+u*2.2,Y+u,u>0?'#fcff9108':'#0a260e08',.2+R()*.4)
      }
      if(last){
        const n=fine?12:4;
        for(let i=1;i<n;i++){
          const f=clip(i/n+R()*.048),p=point(f),q=last(clip(f+.09+R()*.105));
          const x2=mix(q[0],p[0],.41+R()*.24),y2=mix(q[1],p[1],.6)+sign*(R()*2-1);
          const col=fine?'#f8ffb549':'#fffec13b',w=.11+R()*.125;
          bend(...q,x2,y2,...p,col,w);
          if(fine){
            const e=point(clip(f+.058)),m=mix(p[0],q[0],.33),z=mix(p[1],q[1],.41);
            bend(...e,m-.73,z-1,m,z,col,.11);
            if(i%2)line(m,z,p[0]+.48,p[1],shade,.12)
          }
        }
      }
      last=point;
      bend(x,y,kx,ky+sign*.39,X,Y,shade,main*1.3);
      c.beginPath();c.moveTo(x-main*.92,y);c.quadraticCurveTo(kx-main*.6,ky,X,Y);
      c.quadraticCurveTo(kx+main*.57,ky,x+main*.89,y);
      c.fillStyle=bright?'#fff7bba4':'#dceba191';c.fill();
      const p=point(.84);
      bend(...p,X-1,Y+.4,X+1,Y*.96+mid(X)*.04,'#ffffbe64',.25);
      if(fine)for(let k=0;k<4;k++){
        const u=point(.44+k*.138),v=point(.535+k*.138),w=point(.652+k*.114);
        bend(...u,v[0]-1,v[1]+sign*2.1,w[0]-1,w[1],'#fff6a86b',.22)
      }
    }
    c.restore()
   }

   const patches=fine?27:11;
   for(let i=0;i<patches;i++){
     const x=2+R()*80,y=mid(x)+(R()-.55)*60,r=4+R()**2*18;
     const col=red?(i%3?'#ffbb362a':'#82001234'):(i%3?'#fffc8a25':'#0e2c202e');
     dot(x,y,r,r,glow(x,y,r,col))
   }
   if(fine){
     // A fine net of cells, plus a handful of incidental marks that stay
     // in the same places when a blade turns red.
     c.beginPath();
     for(let i=0;i<1260;i++){
       const x=R()*95,y=R()*79-39;
       c.moveTo(x,y);c.lineTo(x+.31,y+R()*.74);c.lineTo(x+.64+R()*.23,y+.34);c.lineTo(x+.77,y-.22)
     }
     c.strokeStyle='#faffb023';c.lineWidth=.18;c.stroke();
     for(let i=0;i<480;i++){
       const x=R()*99,y=R()*76-38,sz=.12+R()**5*.39;
       dot(x,y,sz,sz*.83,i%3?'#12502327':'#fff2b255')
     }
     for(let i=0;i<14;i++){
       const x=R()*77+6,y=mid(x)+span(x,1)*(.52+R()*.47)*(i%2?1:-1);
       const s=.18+.37*R();
       dot(x,y,s*1.7,s*1.61,'#ffee6266');dot(x,y,s,s,'#722e1c8c')
     }
   }
   // Taper the midrib down to its final hairline. One edge catches the sky.
   for(const [offset,w,col] of [[.59,1.98,'#26341e77'],[0,1.54,red?'#ffcd87':'#dae677'],[-.31,.58,'#fffee1d8']]){
     c.beginPath();
     for(let i=0;i<=50;i++)c.lineTo(2*i,mid(2*i)+(offset-w*.5)*(1-i/57));
     for(let i=50;i>=0;i--)c.lineTo(2*i,mid(2*i)+(offset+w*.5)*(1-i/57));
     c.closePath();c.fillStyle=col;c.fill()
   }
   dot(7,mid(7)-2,10,10,glow(7,mid(7)-2,10,'#f9ffb74c'));
   c.restore();
   path(c);c.lineWidth=fine?.42:.73;c.strokeStyle=lin(3,29,44,-33,[[0,'#443f1373'],[.62,'#feef8b96'],[1,'#fff8d5da']]);c.stroke();
   if(cut){
     const edge=plan(shape,true);c.beginPath();
     for(let i=0;i<=152;i++){
       const x=51+.18*i,y=edge.margin(x,-1);if(i)c.lineTo(x,y);else c.moveTo(x,y)
     }
     c.strokeStyle='#97411ed7';c.lineWidth=1.48;c.stroke();c.strokeStyle='#fbf9a4';c.lineWidth=.72;c.stroke()
   }
   return im
 }
 function blade(shape,tone,red=false,cut=false,fine=false){
   const key=[shape,tone,red?1:0,cut?1:0,fine?1:0].join('-');
   let entry=cache.get(key);
   if(!entry){
     entry={image:paint(shape,tone,red,cut,fine),...plan(shape,cut),fine};
     const limit=fine?18:92;
     let n=0,oldest;
     for(const [id,value] of cache)if(value.fine===fine){
       n++;oldest??=id
     }
     if(n>=limit)cache.delete(oldest)
   }
   cache.delete(key);cache.set(key,entry);
   return entry
 }
 function glands(c,red){
   const {dot,line}=ink(c);
   for(const sign of [-1,1]){
     const x=.21,y=1.94*sign;
     line(-2,0,x,y*.78,red?'#974330':'#7f973b',1.18);
     dot(x,y,1.29,1.11,'#384b22');dot(x+.22,y-.2,1.09,.89,red?'#b77425':'#a3af37');
     dot(x+.55,y-.39,.48,.36,'#ffffbf')
   }
 }
 // Segment centres follow the same curved rim as the feet. In projected
 // views the leaf can turn edge-on while the larva retains its thickness.
 function diner(c,leaf,t=0,ratio=1){
   const {lin,dot,line,bend,glow}=ink(c),at=x=>leaf.margin(x,-1)*ratio;
   const n=11,cycle=t*2.14,feed=smooth(.5+.67*sin(cycle*.81-1.1));
   const pulse=sin(cycle*.54),nodes=[];
   for(let i=0;i<=n;i++){
     const v=i/n,phase=cycle-i*.69;
     const x=15.5+40*v+1.3*pulse+sin(phase)*.53;
     const y=at(x),r=(3.45+1.12*sin(PI*v))*(1+.04*cos(phase));
     const h=3.8+4.8*sin(PI*v)**.67+1.13*sin(phase)*sin(PI*v)+(1-feed)*3.23*v**5;
     nodes.push({x,y:y-h,r,f:y,v})
   }
   c.save();c.lineJoin=c.lineCap='round';
   for(const [i,p] of nodes.entries()){
     const {x,y,f}=p;
     dot(x,f+.87,4.26,1.6,'#15250938',.047);
     if(![0,3,4,5,6,9,10,11].includes(i))continue;
     const trueFoot=i>=9,k=trueFoot?1.22:2.14;
     const lift=(.5+.5*cos(cycle*1.38-i*1.97))**3*(trueFoot?1.7:.57);
     const a=trueFoot?x+1.28:x-.67,b=at(a)-lift+.34;
     bend(x,y-1,a-1,b-.44,a,b,'#283415',k+1);
     bend(x+.13,y-1,a-.51,b-1,a,b-.32,trueFoot?'#9d532a':'#a5a840',k);
     line(a-.46,b,a+.99,b-.24,trueFoot?'#3c210c':'#8b541e',.86)
   }
   for(let i=0;i<=n;i++){
     const {x,y,r}=nodes[i],q=nodes[max(0,i-1)],p=nodes[min(n,i+1)];
     const a=Math.atan2(p.y-q.y,p.x-q.x);
     c.save();c.translate(x,y);c.rotate(a);
     const light=lin(0,-r,0,r,[[0,'#f3fb9b'],[.28,'#c3d83c'],[.47,'#779e20'],[.62,'#51772a'],[.68,'#ffde69'],[.8,'#e1b942'],[.84,'#45632a'],[1,'#28421c']]);
     dot(0,0,r*.97+.5,r,'#5d6419');dot(0,-.21,r*.97+.38,r-.18,light);
     bend(-1.58,-r*.83,-2.46,-r*.12,-2.02,r*.5,'#39431c9f',.48);
     bend(-1.13,-r*.8,-2,-r*.13,-1.5,r*.37,'#fff792aa',.39);
     dot(.32,-.53,.54,.44,'#273611');
     dot(.49,-.63,.16,.17,'#fff');
     line(.33,-r+.52,-.43,-r-1.72,'#fffacaab',.27);
     c.restore()
   }
   const {x,y}=nodes[n],X=x+3.53,Y=mix(y-.18,at(x+3.53)-3.67,feed)+.42*sin(cycle*4.27);
   line(x,y,X,Y,'#5c671c',6.1);
   line(x+.07,y-1.14,X,Y-.52,'#d5c736',2.96);
   dot(X,Y,4.78,4.29,'#431e10',.68);
   dot(X+.47,Y-.4,4.08,3.95,lin(X+.71,Y-4.12,X,Y+3.1,[[0,'#ffde85'],[.48,'#ad5122'],[1,'#642611']]),.44);
   dot(X+2,Y-.62,.93,.93,'#351506');dot(X+2.36,Y-.91,.38,.36,'#ffeab2');
   dot(X-.48,Y-2.31,1.36,.67,'#fffada95',-.49);
   bend(X+2.89,Y+1.23,X+4.73,Y+1.86,X+5.24,Y+3.26,'#532912',.41);
   line(X+3.07,Y+1.97,X+3.25+feed,Y+3.59,'#29130a',1.12);
   line(X+1.92,Y+2.9,X+2.2+feed,Y+3.67,'#2d150d',.88);
   c.restore();
   return {x:mix(nodes[0].x,X,.65),y:nodes[7].y,head:[X,Y]}
 }
 return {blade,plan,ink,glands,diner,clear:()=>cache.clear()}
})();
