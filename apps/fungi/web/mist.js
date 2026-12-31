/* The grove as seen from the height of a mushroom. Dust, droplets and
   falling flecks have their own focal planes. */
(function(root){
 'use strict';
 const {abs,sin,cos,PI,sqrt,min,max,floor,round,pow}=Math,TAU=2*PI;
 const G=root.Grove,{random,clamp,mix}=G,{soft}=root.Gill;
 function disk(c,x,y,r,col){
   c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
 }
 function ellipse(c,x,y,rx,ry,a,col){
   c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fill()
 }
 function shade(g,...stops){
   stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g
 }
 function pool(c,x,y,r,...colors){
   disk(c,x,y,r,shade(c.createRadialGradient(x,y,0,x,y,r),...colors))
 }
 function stroke(c,x,y,u,v,w,col){
   c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 function base(c,w,h,seed){
   const r=random(seed*137+1978),s=min(w,h);
   c.fillStyle=shade(c.createLinearGradient(0,0,.3*w,h),'#0b3637','#113834','#12382a','#1d3020','#091b1b');
   c.fillRect(0,0,w,h);
   pool(c,w*.24,h*.22,s*.99,'#fbf5bf','#bad59c66','#68a88226','#76782400');
   pool(c,w*.82,h*.64,s*.64,'#80a25966','#286b6444','#0f201800');
   for(let i=0;i<35;i++){
     const x=r()*w,y=r()*h,rad=s*(r()*.43+.094);
     pool(c,x,y,rad,...(i%3?['#020c1490','#0b201939','#0c221700']:['#97c29e36','#42734220','#97ad7300']))
   }
   // Soft, mossy boughs. Gradients keep the distant edges diffuse at any size.
   for(let j=0;j<12;j++){
     const x=r()*w,y=r()*h,d=s*(.05+r()*.245);
     c.save();c.translate(x,y);c.rotate((r()-.5)*1.5);
     c.fillStyle=shade(c.createLinearGradient(-d,0,d,0),'#01191300','#051d1dcc','#081f1bcb','#0318169a','#091c0d00');
     c.fillRect(-d,-h-w,d*2,(h+w)*2);c.restore()
   }
   const left=w*.23,up=.17*h;
   pool(c,left,up,s*.99,'#e4f8d1b8','#d7df922a','#8db87421','#76782400');
   for(let j=0;j<8;j++){
     c.save();c.translate(left+(r()-.33)*w*.41,up);c.rotate(-.45+(r()-.5)*.43);
     const d=(r()*.13+.03)*s;
     c.fillStyle=shade(c.createLinearGradient(-d,0,d,0),'#c9e0ba00','#f7fab116','#cae1b400');c.fillRect(-d,-2*h,d*2,4*h);c.restore()
   }
   const palettes=['#f3ecc6','#eff7cc','#d9e7cc','#83c8a9','#e7d186'];
   for(let i=0;i<239;i++){
     const u=i%3?r():.23+(r()+r()-1)*.36,v=r()*(i%3?.98:.65),x=w*u,y=h*v;
     const q=sqrt((u-.23)**2+(v-.19)**2),k=(i%3?.29:.68)*(.1+.63*(1-clamp(q*1.54))+.37*r());
     const rad=(.002+r()**3*.067)*s,color=palettes[floor(r()*5)];
     c.globalAlpha=k;
     pool(c,x,y,rad*1.15,color+'68',color+'60',color+'63',color+'80',color+'00');
     if(i%4===2)pool(c,x,y,rad*2,color+'49',color+'00')
   }
   c.globalAlpha=1;
   for(let i=0;i<118;i++){
     const x=w*r(),y=h*(.86+.24*r()),z=(r()*.117+.01)*s;
     const col=i%2?'#13220d':'#657137';
     pool(c,x,y,z,col+'bb',col+'af',col+'6d',col+'00')
   }
   // Defocused outlines of small ferns crossing the corners.
   for(let side of [1,-1]){
     c.save();c.translate(side===1?0:w,h);c.scale(side,1);
     for(let i=0;i<6;i++){
       const bend=.11+r()*.61,y=s*(.12+r()*.64),x=w*(r()-.06)*.22;
       const colors=['#0b211b','#06201c','#293c1a','#121f14','#456136'],col=colors[floor(r()*colors.length)];
       c.save();c.globalAlpha=.44+r()*.45;c.translate(x,0);c.rotate(bend);
       c.fillStyle=shade(c.createLinearGradient(-.018*y,0,.014*y,0),col+'00',col,col+'00');c.fillRect(-.018*y,-y,.032*y,y*2);
       for(let l=1;l<10;l++){
         const a=y*(l/10),v=y*(.16-.009*l);
         for(let sign of [1,-1]){
           c.save();c.translate(0,-a);c.rotate(sign*1.22);
           c.scale(v*.44,v*1.12);pool(c,0,-.9,1,col,col,col+'b7',col+'00');c.restore()
         }
       }
       c.restore()
     }
     c.restore()
   }
   pool(c,.5*w,.42*h,max(w,h)*.71,'#0a171600','#00101204','#0015144a','#021515bd')
 }
 function jewel(c,x,y,s,q,col,pal,drop=false){
   if(s<.28)return;
   c.save();c.translate(x,y);c.scale(s,q*s);
   if(drop){
     c.beginPath();c.moveTo(.72,.16);c.bezierCurveTo(.69,.91,-.83,1.29,-.92,.08);
     c.bezierCurveTo(-.94,-.49,-.3,-.68,0,-1.38);c.bezierCurveTo(.17,-.91,.76,-.45,.72,.16);c.closePath();c.clip()
   }else ellipse(c,.03,.22,1.07,.94,-.18,'#401a101d');
   const fill=shade(c.createLinearGradient(-.3,-1.15,.17,1),'#fff6cbcb','#abc1ad67',col+'65',pal.shadow+'a4',pal.shadow+'63',pal.edge+'b3','#fffaddf4');
   ellipse(c,0,0,1,1,0,fill);
   pool(c,0,0,1,'#deffd000','#e8fcff00','#f4f5c7ab');
   ellipse(c,-.28,-.46,.31,.174,-.46,'#fffce2e2');
   ellipse(c,-.36,-.42,.115,.087,-.49,'#fffffa');
   ellipse(c,.215,-.59,.093,.112,-.29,'#fff8e9c9');
   ellipse(c,.24,.68,.42,.111,-.4,'#fff9e5ae');
   if(s>4){
     c.beginPath();c.arc(0,-.012,.915,PI*.7,1.36*PI);
     c.strokeStyle='#fff5d698';c.lineWidth=.045;c.stroke()
   }
   c.restore()
 }
 function droplets(c,g,cam,occlusion){
   const {width:w,height:h}=c.canvas,p=root.Prism.view(g,cam,w,h);
   const r=random(g.f.seed*131),{pal,radius:R}=g;
   const drops=[];
   const add=(point,size,flat,a,b,col,drop)=>{
     const [x,y,z,s]=p.put(...point);
     if(occlusion&&!occlusion.visible(x,y,z,w,h,drop?.09:.035))return;
     drops.push({x,y,z,r:size*R*s,flat,a,b,col,drop})
   };
   const density=clamp(.53+(cam.wet||0)*.9);
   for(let i=0;i<1320;i++){
     const f=.08+sqrt(r())*.91,a=TAU*r(),n=r(),s=.0016+n**5*.0061;
     const v=g.position(f,a,true);
     if(i%4===0&&n>.7){
       add(g.cap(...v),s,.44,1,a,i%12===0?pal.shadow+'62':pal.rim+'91',false);
     }else if(i%6===1&&f>.58){
       add(g.cap(...v),s*.59,1.84,2,a,pal.rim+'62',false)
     }else if(s>.004&&i%6===3&&r()<.72*density){
       const size=s*(1+1.85*r()**2)*density;
       v[1]+=size*R*.18;add(g.cap(...v),size,.73,3,a,pal.shadow,false)
     }
   }
   for(let i=0;i<33;i++){
     const a=TAU*(r()+i)/33,rad=i===8||i===9?.04:.006+.022*r()**2;
     if(r()>density*.68&&i!==8)continue;
     const v=g.position(.999,a,false);
     v[1]-=rad*R*(.24+r()*.68);
     add(g.cap(...v),rad*clamp(.3+density*.74),1.12,3,a,pal.shadow,true)
   }
   const intro=.23+.65*r();
   for(let i=0;i<102;i++){
     const a=i%g.segments,t=mix(.33,.93,(intro+r())%1),b=g.folds[a],rad=.001+.0047*r()**4;
     if(t<b.base+.08||r()>density*.83)continue;
     add(g.crest(t,b,1.005),rad,1,3,0,pal.shadow,false)
   }
   drops.sort((a,b)=>a.z-b.z);
   for(const d of drops){
     c.globalAlpha=1-.41*soft(.66,1.22,abs(d.z-.17));
     if(d.a===3)jewel(c,d.x,d.y,d.r,d.flat,d.col,g.pal,d.drop);
     else ellipse(c,d.x,d.y,d.r,d.r*d.flat,d.b-cam.angle,d.col)
   }
   c.globalAlpha=1
 }
 function flecks(c,g,cam,time,occlusion){
   const {width:w,height:h}=c.canvas,s=min(w,h);
   const r=random(g.f.seed+1178),p=root.Prism.view(g,cam,w,h),{age}=g;
   const snow=age>=.51&&age<=.79;
   const offset=time*.32;
   c.save();
   // Start at a particular fold, then fall in world space and test against
   // the depth of the curved cap and stalk. The image is time-compressed.
   if(snow){
     for(let i=0;i<352;i++){
       const b=g.folds[floor(g.segments*r())],t=mix(b.base+.02,b.reach,r());
       const f=((time*(.118+r()*.123)+r())%1+1)%1;
       const at=g.crest(t,b,1.018);
       at[0]+=g.radius*f*(.16+.63*r()+.174*sin(.8*time+i*5));
       at[1]-=g.radius*f*(.93+r()*.98);
       at[2]+=g.radius*f*(r()*.92-.19+.23*cos(.35*time+i));
       const [x,y,d,scale]=p.put(...at),rad=(.0015+.0038*r()**2)*scale*g.radius;
       if(occlusion&&!occlusion.visible(x,y,d,w,h))continue;
       const k=soft(.75,1.23,abs(d-.12));
       c.globalAlpha=soft(0,.05,f)*soft(1,.53,f)*(.83-.5*k);
       const s=max(.53,rad*(1+k*1.46));
       if(s>1)pool(c,x,y,s*1.84,g.pal.rim,g.pal.edge+'82',g.pal.edge+'00');
       disk(c,x,y,s*.81,g.pal.rim)
     }
   }
   for(let i=0;i<74;i++){
     const x=r()*w+sin(offset+r()*30)*.028*w,y=(h*r()-.05*h*time*(.17+r()*.46)+10*h)%h,k=(.001+.0068*r()**3)*s;
     if(occlusion&&i%4!==0&&!occlusion.visible(x,y,-20,w,h))continue;
     c.globalAlpha=.11+.31*(1+cos(.68*time+i*2));
     if(k>1.2)pool(c,x,y,k*1.7,'#fff4b8be','#fff9c34c','#ede9da00');
     else disk(c,x,y,k,'#fff4c0b8')
   }
   c.restore()
 }
 function create(){
   let key='';
   const bg=document.createElement('canvas');
   function air(c,g,cam){
     const {width:w,height:h}=c.canvas;
     const scale=min(1,1280/max(w,h)),seed=g.f.log*3217+g.f.k*2741;
     const id=seed+'-'+round(w*scale)+'-'+round(h*scale);
     if(id!==key){
       key=id;bg.width=round(w*scale*1.12);bg.height=round(h*scale*1.12);
       base(bg.getContext('2d'),bg.width,bg.height,seed)
     }
     c.drawImage(bg,w*(-.06+.049*sin(cam.angle)),h*(-.06+.041*sin(cam.elevation)),w*1.12,h*1.12);
     c.save();c.fillStyle='#021a29';c.globalAlpha=.5*(1-(cam.light??.77));c.fillRect(0,0,w,h);c.restore()
   }
   function glass(c,g,cam,p){
     droplets(c,g,cam,p);flecks(c,g,cam,cam.t||0,p)
   }
   function dispose(){bg.width=bg.height=1;key=''}
   return {air,glass,droplets,flecks,dispose}
 }
 root.Mist={create}
})(globalThis);
