/* A shared drawing surface for the living log, its history and local forks. */
(function(){
 'use strict';
 const G=window.Grove,{clamp,hash,mix,band,colors}=G,{sin,cos,abs,min,max,sqrt,atan2,hypot,floor}=Math;
 const TAU=Math.PI*2;
 function shade(g,...s){for(let i=0;i<s.length;i++)g.addColorStop(i/(s.length-1),s[i]);return g}
 function circle(c,x,y,r,fill){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
 function halo(c,x,y,r,color){circle(c,x,y,r,shade(c.createRadialGradient(x,y,0,x,y,r),color,color.slice(0,7)+'20',color.slice(0,7)+'00'))}
 function path(c,col,width,x,y,bx,by,u,v){
   c.lineWidth=width;c.strokeStyle=col;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(bx,by,u,v);c.stroke()
 }
 function stroke(c,x,y,u,v,col,r){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=r;c.stroke()}
 function mini(seed){return hash(seed*31217+256)}
 function canvas(w,h){const a=document.createElement('canvas');a.width=Math.ceil(w);a.height=Math.ceil(h);return a}
 function route(w,id){
   const list=[];let p=w.nodes[id];while(p){list.push(p);p=w.nodes[p.parent]}
   return list
 }
 function network(w){
   // Recompute a shortest-hop route to the nearest current sink, including
   // bridges. Each pocket contributes once to its connected paths.
   const n=w.nodes.length,lanes=Array.from({length:n},()=>[]),queue=[];
   const to=new Int32Array(n).fill(-1),load=new Float32Array(n),flow=[];
   function join(a,b){lanes[a].push(b);lanes[b].push(a)}
   for(const node of w.nodes)if(node.parent>=0)join(node.id,node.parent);
   for(const e of w.links)join(e.a,e.b);
   const caps=G.caps(w);
   for(const origin of w.roots){
     const sources=caps.filter(a=>a.k===origin.k&&a.age<.86);
     for(const s of sources.length?sources:[{source:origin.id}]){
       if(to[s.source]!==-1)continue;
       to[s.source]=s.source;queue.push(s.source)
     }
   }
   for(let i=0;i<queue.length;i++){
     const a=queue[i];
     for(const b of lanes[a])if(to[b]===-1){to[b]=a;queue.push(b)}
   }
   for(let i=n-1;i>=0;i--){
     const a=queue[i],p=w.nodes[a],cell=w.cells[G.cell(p.x,p.y)];
     load[a]+=(cell.rich-cell.taken+.06)/(cell.counts[p.k]||1);
     if(a!==to[a])load[to[a]]+=load[a];
     if(load[a]>.37&&mini(a+613)<min(.65,.044+.035*sqrt(load[a])))flow.push(a)
   }
   return {to,load,flow}
 }
 function spore(c,n,t,accent,px){
   const k=n.k,seed=hash(n.id+46);
   c.save();c.translate(n.x,n.y);c.rotate(seed*4-.82);
   halo(c,0,0,26,colors[k]+'50');
   c.scale(1.18,.86);circle(c,0,1.2,8.4,'#140f0dc0');
   circle(c,0,0,7.95,colors[k]);circle(c,0,0,7.31,shade(c.createRadialGradient(-3.3,-3.2,.1,-1,0,8.62),'#fff9dc',colors[k],['#a3632d','#346769','#934b64'][k],'#452312'));
   for(let j=0;j<29;j++){const a=hash(j)*6.28,r=sqrt(hash(j+41))*6;circle(c,cos(a)*r,sin(a)*r,.17+hash(j+717)*.32,j%2?'#ffedc481':'#5c301264')}
   if(px>4){
     const r=G.random(811+k*67+n.id),alpha=band(px,4,13);
     c.globalAlpha=alpha*.78;
     for(let j=0;j<510;j++){
       const a=r()*TAU,s=sqrt(r())*7.15,x=cos(a)*s,y=sin(a)*s;
       const radius=.015+r()**3*.115;
       circle(c,x,y,radius,'#44271a6d');circle(c,x-.3*radius,y-.53*radius,radius*.68,'#fff4d2c0')
     }
     for(let j=0;j<144;j++){
       const a=j/144*TAU+r()*.018,s=6.93+r()*.61;
       stroke(c,cos(a)*s,sin(a)*s,cos(a+.019)*7.89,sin(a+.019)*7.89,j%2?'#fffae7c1':'#663b267a',.035+r()*.07)
     }
     c.globalAlpha=1
   }
   circle(c,-2,-3,1.22,shade(c.createRadialGradient(-2.32,-3.25,.1,-2,-3,1.25),'#ffffffe0','#fffbceb0','#fff9cf0a'));c.restore();
   if(accent){
     c.lineWidth=.8;c.strokeStyle=colors[k]+'ba';c.beginPath();c.arc(n.x,n.y,13+.7*sin(t*1.2),0,TAU);c.stroke()
   }
 }
 // A filament bundle has one conducting core, long slightly divergent strands,
 // and fine hyphae which feather out into the surrounding wood.
 // Build the tangent at a junction from the longest continuing branch.
 // Neighbouring segments then carry their fibres across the same cross-section.
 function bundles(nodes){
   const n=nodes.length,counts=new Float32Array(n),next=new Int32Array(n).fill(-1);
   for(let i=n-1;i>=0;i--){
     const parent=nodes[i].parent;
     if(parent<0)continue;
     counts[parent]+=1+counts[i];
     if(next[parent]<0||counts[i]>counts[next[parent]])next[parent]=i
   }
   const axes=nodes.map(p=>{
     const a=nodes[p.parent]||p,b=nodes[next[p.id]]||p;
     const dx=b.x-a.x,dy=b.y-a.y,len=hypot(dx,dy)||1;
     return {x:-dy/len,y:dx/len}
   });
   return {counts,axes,next}
 }
 function inView(v,p,r=0){
   return p.x>=v.x-r&&p.x<=v.x+v.w+r&&p.y>=v.y-r&&p.y<=v.y+v.h+r
 }
 const silk=[
   ['#7f4925','#bd8545','#f8d398','#fff8d3','#fff5c2','#b67a40'],
   ['#214448','#467e84','#83cecc','#d9fff1','#c4eee2','#508688'],
   ['#68354b','#ba6482','#ec99b3','#ffe4de','#ffcec9','#9d5070']
 ];
 // Share the tangent, width and strand offsets at each joint of a cord.
 // A gradient across a straight segment would end abruptly at the bend.
 function filaments(c,seg,graph,detail,pass){
   const {axes,next,counts}=graph,{b,p,nx,ny,thick}=seg;
   const id=p.id,col=silk[p.k],continues=next[b.id]===id;
   const nb=continues?axes[b.id]:{x:nx,y:ny},np=axes[id];
   const r1=thick*.5,r0=continues?min(3.57,.63+Math.log(1+counts[b.id])*.31)*.5:r1;
   const arm=hypot(p.x-b.x,p.y-b.y)/3;
   const ax=b.x+nb.y*arm,ay=b.y-nb.x*arm;
   const bx=p.x-np.y*arm,by=p.y+np.x*arm;
   if(pass===0){
     c.strokeStyle=seg.tone;c.lineWidth=thick;
     c.beginPath();c.moveTo(b.x,b.y);c.bezierCurveTo(ax,ay,bx,by,p.x,p.y);c.stroke();
     return
   }
   const alpha=c.globalAlpha*detail;
   if(pass===1){
     // Curved rims catch the light according to each endpoint's normal.
     function rim(lo,hi,tone,strength){
       const s0=clamp((nb.y+.28*nb.x)*2,-1,1)*r0,s1=clamp((np.y+.28*np.x)*2,-1,1)*r1;
       const u=s0*lo,v=s1*lo,w=s0*hi,z=s1*hi;
       c.globalAlpha=alpha*strength;c.fillStyle=tone;
       c.beginPath();c.moveTo(b.x+nb.x*u,b.y+nb.y*u);
       c.bezierCurveTo(ax+nb.x*u,ay+nb.y*u,bx+np.x*v,by+np.y*v,p.x+np.x*v,p.y+np.y*v);
       c.lineTo(p.x+np.x*z,p.y+np.y*z);
       c.bezierCurveTo(bx+np.x*z,by+np.y*z,ax+nb.x*w,ay+nb.y*w,b.x+nb.x*w,b.y+nb.y*w);
       c.closePath();c.fill()
     }
     rim(-1,.43,col[3],.37);rim(-.86,.14,col[3],.31);rim(-.75,-.46,col[4],.35);
     rim(.43,1,col[1],.17);rim(.71,1,col[1],.23);
     return
   }
   const size=thick>1.15?13:6;
   for(let i=0;i<size;i++){
     const u=(i+.5)/size*2-1,seed=id*907+i*41;
     const a=r1*(u+(hash(seed)-.5)*.24);
     const start=r0*(u+(hash(b.id*907+i*41)-.5)*.24);
     const offset=r1*(hash(seed+4)-.5)*.47;
     const x=b.x+nb.x*start,y=b.y+nb.y*start;
     const endX=p.x+np.x*a,endY=p.y+np.y*a;
     const cx=ax+nb.x*(start+offset),cy=ay+nb.y*(start+offset);
     const dx=bx+np.x*(a+offset),dy=by+np.y*(a+offset);
     const r=.022+.061*hash(i*41+17);
     c.globalAlpha=alpha*(.33+hash(i*41+3)*.24);
     c.beginPath();c.moveTo(x,y);c.bezierCurveTo(cx,cy,dx,dy,endX,endY);
     c.lineWidth=r*1.54;c.strokeStyle=i%4===1?col[0]:col[1];c.stroke();
     c.lineWidth=r;c.strokeStyle=i%3?col[3]:col[4];c.stroke();
     if(detail>.43&&i%2===0){
       const f=.12+.76*hash(seed+2),g=1-f;
       const sx=x*g*g*g+3*g*f*(g*cx+f*dx)+endX*f*f*f;
       const sy=y*g*g*g+3*g*f*(g*cy+f*dy)+endY*f*f*f;
       const rad=.048+.095*hash(seed+7);
       c.globalAlpha=alpha*.6;
       circle(c,sx,sy,rad,col[1]);circle(c,sx,sy-.29*rad,rad*.66,col[3]);
       circle(c,sx-.32*rad,sy-.56*rad,rad*.21,'#fff')
     }
   }
 }
 function threads(c,w,layer,graph,fast,view){
   const colony=w.nodes,{counts}=graph;
   const flow=layer==='flow',map=layer==='map',rot=layer==='rot';
   const detail=!fast&&!flow&&!rot?band(view.px,3.5,10):0;
   const closeup=[];
   c.lineCap=c.lineJoin='round';
   const pale=['#fff1c5','#bbede1','#ffe1e8'],middle=['#e9c68d','#87c8c6','#e697b0'];
   for(const p of colony){
     if(p.parent<0||!inView(view,p,38))continue;
     const b=colony[p.parent],k=p.k,r=mini(p.id),dx=p.x-b.x,dy=p.y-b.y,dist=hypot(dx,dy);
     const nx=-dy/dist,ny=dx/dist,sway=(r-.5)*1.85;
     const thick=flow?min(4.1,.63+sqrt(graph.load[p.id])*.33):min(3.57,.63+Math.log(1+counts[p.id])*.31);
     const bx=(b.x+p.x)/2+nx*sway,by=(b.y+p.y)/2+ny*sway;
     const faded=clamp(.95-w.cells[G.cell(p.x,p.y)].taken*.4,.54,1);
     if(!fast){
       if(thick>1.6){
         const shade=1.72-.93*detail;
         if(detail>.4){
           for(const size of [1.45,.82,.34])path(c,'#1909091c',thick+size,b.x,b.y+shade,bx,by+shade,p.x,p.y+shade)
         }else path(c,'#190b0873',thick+1.36,b.x,b.y+shade,bx,by+shade,p.x,p.y+shade);
       }
       // Tapered capillary offshoots. Their position is invariant across hours.
       const cnt=flow?1:rot?0:1+floor(mini(421+p.id)*4);
       for(let j=0;j<cnt;j++){
         const a=hash(p.id*497+j+87),z=hash(p.id*607+j+200),sign=j%2?1:-1;
         const u=mix(b.x,p.x,a),v=mix(b.y,p.y,a);
         const angle=atan2(dy,dx)+sign*(.25+z*.86),len=3+13*a;
         const ex=u+len*cos(angle),ey=v+len*sin(angle);
         const mx=u+dx*.6+nx*z*.4,my=v+dy*.6+ny*z*.4;
         path(c,middle[k]+(a>.46?'8a':'65'),(.26+z*.36)*(1-.53*detail),u,v,mx,my,ex,ey);
         if(detail>.1){
           const h=(u+2*mx+ex)/4,l=(v+2*my+ey)/4;
           c.globalAlpha=detail;
           path(c,pale[k]+'bc',.06+z*.052,u,v-.065,mx,my-.065,ex,ey-.065);
           path(c,pale[k]+'79',.04,h,l,mix(h,ex,.58)+nx*sign,my+dy*.28,ex+nx*(1+z*2),ey+ny*(1+z*2));
           const dr=.047+z*.052;
           circle(c,ex,ey,dr,pale[k]+'c0');
           c.globalAlpha=1
         }
         if(a>.62)path(c,pale[k]+'69',.31-detail*.207,mix(u,ex,.25)+.5*(mx-u),mix(v,ey,.25)+.5*(my-v),mx+dx*.8,my+dy*.8,ex+nx*sign*6,ey+ny*sign*6)
       }
       if(thick>1.15&&!rot){
         const s=(r-.5)*5.2;
         path(c,middle[k]+'78',.57-detail*.39,b.x+nx*s,b.y+ny*s,bx+nx*s*1.34,by+ny*s*1.34,p.x+nx*s*.84,p.y+ny*s*.84);
         c.globalAlpha=1-detail*.94;
         path(c,middle[k]+'48',thick*2.68,b.x,b.y,bx,by,p.x,p.y);
         c.globalAlpha=1
       }
     }
     if(detail){
       closeup.push({p,b,bx,by,nx,ny,thick,faded,tone:map?colors[k]:middle[k]});
       continue
     }
     const tone=map?colors[k]:flow?'#9aabab':middle[k];
     c.globalAlpha=rot?.42:flow?.39:faded;
     path(c,tone,thick,b.x,b.y,bx,by,p.x,p.y);
     if(!fast&&thick>.7&&!rot){
       c.globalAlpha=flow?.45:.89;
       path(c,pale[k],thick*.38,b.x,b.y-.36,bx,by-.36,p.x,p.y-.36)
     }
     c.globalAlpha=1
   }
   // Lay down all shadows first. Each coating spans the joints of the last
   // pass, so the fibres at a bend are never cut off by the next segment.
   if(detail){
     for(const seg of closeup){
       const {p,b,bx,by,thick,faded}=seg;
       c.globalAlpha=mix(faded,1,detail);
       filaments(c,seg,graph,detail,0);
       if(detail<1&&thick>.7){
         c.globalAlpha=.89*(1-detail);
         path(c,pale[p.k],thick*.38,b.x,b.y-.36,bx,by-.36,p.x,p.y-.36)
       }
     }
     for(const pass of [1,2])for(const seg of closeup){
       c.globalAlpha=seg.faded;
       filaments(c,seg,graph,detail,pass)
     }
     c.globalAlpha=1
   }
   for(const e of w.links){
     const a=colony[e.a],b=colony[e.b];
     if(!inView(view,a,25))continue;
     path(c,pale[e.k]+(flow?'a2':'c9'),1.03,a.x,a.y,(a.x+b.x)/2+1.74,(a.y+b.y)/2-1.65,b.x,b.y);
     if(detail){
       path(c,middle[e.k]+'9d',.49,a.x,a.y+.16,(a.x+b.x)/2+1.82,(a.y+b.y)/2-1.26,b.x,b.y+.13);
       path(c,pale[e.k]+'e9',.18,a.x,a.y-.17,(a.x+b.x)/2+1.69,(a.y+b.y)/2-1.94,b.x,b.y-.12)
     }
     if(map||flow){circle(c,a.x,a.y,2.1,colors[e.k]);circle(c,a.x,a.y,1.1,'#432b21')}
   }
   for(const a of G.caps(w)){
     const p=colony[a.source];
     for(let j=0;j<10;j++){
       const r=hash(j+91+a.seed),s=hash(j+192+a.seed)-.5;
       const x=p.x+s*3.5,y=p.y+r*2;
       const bx=mix(p.x,a.x,.64)+s*14,by=mix(p.y,a.y,.41)+s*6;
       path(c,middle[p.k]+'96',.31+r*.89,x,y,bx,by,a.x+s*7.3,a.y+1);
       if(j<6)path(c,pale[p.k]+'6b',.39,a.x+s*6,a.y+1,a.x+s*11,a.y+9,a.x+s*23,a.y+r*17)
     }
   }
 }
 function heatmap(c,w,mode){
   const thumb=canvas(G.COLS,G.ROWS),b=thumb.getContext('2d');
   for(const cell of w.cells){
     const x=floor(cell.x/25),y=floor((cell.y-240)/25);
     if(mode==='rot'){
       const a=cell.taken/cell.rich;
       b.fillStyle='rgb('+round(55+193*a)+','+round(130-47*a)+','+round(113-75*a)+')'
     }else b.fillStyle=cell.owner<0?'#211711':['#b47928','#168584','#ad5177'][cell.owner];
     b.fillRect(x,y,1,1)
   }
   c.save();c.globalAlpha=.54;c.imageSmoothingEnabled=true;c.drawImage(thumb,0,241,1200,450);c.restore()
 }
 const round=Math.round;
 function carve(c,w,v){
   const r=G.random(w.seed);
   for(const cell of w.cells){
     const amount=cell.taken/cell.rich;
     if(amount<.2)continue;
     const sx=cell.x+8*r()-4,sy=cell.y+7*r()-3;
     const angle=(r()-.56)*.48;
     if(!inView(v,cell,36)){
       // Consume the same pseudo-random sequence as an on-screen cavity.
       if(amount>.4)for(let i=0;i<24;i++)r();
       continue
     }
     c.save();c.translate(sx,sy);c.rotate(angle);c.scale(1,.48);
     c.globalAlpha=.62*amount**.84;
     halo(c,0,0,14+amount*15,'#130906e5');
     if(amount>.4)for(let j=0;j<6;j++){
       const x=(r()-.5)*23,y=(r()-.5)*23,s=1+r()*4.8;
       path(c,'#d8984e88',.89,x,y,x+2,y+1.8,x+s*1.2,y+1);path(c,'#160a08c1',1+r()*2,x,y-.9,x+3,y+.5,x+s*1.23,y-.67)
     }
     c.restore()
   }
 }
 function shine(c,w,t,mode,transport,v){
   const {to,flow,load}=transport;
   const active=mode==='flow';
   if(!active&&mode!=='normal')return;
   c.save();c.globalCompositeOperation='lighter';
   // Flow markers move along incident edges toward the current sinks.
   for(let i=0;i<flow.length;i+=active?1:4){
     const a=flow[i];let id=a;
     const time=(t*(active?3.3:1.4)+hash(a+65)*23)%18;
     for(let j=0;j<floor(time);j++)id=to[id];
     if(id===to[id])continue;
     const p=w.nodes[id],b=w.nodes[to[id]],k=p.k,amt=time%1;
     const x=mix(p.x,b.x,amt),y=mix(p.y,b.y,amt),size=(active?1.44:.72)*(.71+min(.88,sqrt(load[id])*.17));
     if(!inView(v,p,32))continue;
     c.globalAlpha=(active?.92:.43)*min(1,(18-time)*.72,time+.16);
     if(active)stroke(c,x,y,mix(x,p.x,.62),mix(y,p.y,.62),colors[k]+'ad',size*.67);
     halo(c,x,y,size*4.1,colors[k]+'a3');circle(c,x,y,size*.68,'#f8efd0')
   }
   c.restore()
 }
 function trace(c,w,id,t,start,z){
   if(!Number.isInteger(id)||!w.nodes[id])return;
   const list=route(w,id),p=list[0],frac=band(t-start,0,2.7),target=frac*(list.length-1);
   c.save();c.strokeStyle='#2b1512';c.lineWidth=5/z;c.lineCap=c.lineJoin='round';
   c.beginPath();c.moveTo(p.x,p.y);
   for(let j=1;j<=floor(target);j++)c.lineTo(list[j].x,list[j].y);
   const a=list[floor(target)],b=list[min(list.length-1,floor(target)+1)],x=mix(a.x,b.x,target%1),y=mix(a.y,b.y,target%1);
   c.lineTo(x,y);c.stroke();c.strokeStyle='#fff3ad';c.lineWidth=2.25/z;c.stroke();
   halo(c,x,y,17/z,'#ffc25df2');circle(c,x,y,3.1/z,'#fffbdd');
   c.lineWidth=1.44/z;c.beginPath();c.arc(p.x,p.y,(10+sin(t*3))/z,0,TAU);c.stroke();c.restore()
 }
 function air(c,w,t,weather){
   const r=G.random(18116);
   c.save();c.beginPath();c.rect(0,0,1200,244);c.clip();
   for(let i=0;i<66;i++){
     const a=240*r(),x=(1200*r()+9*sin(t*.3+i))%1200,y=a+6*sin(i+t*.86);
     c.globalAlpha=(.12+.28*(sin(i+t*.7)*.5+.5))*(1-weather.rain*.69);
     circle(c,x,y,.32+r()*1.33,'#ffeeba')
   }
   if(weather.rain>.06){
     c.globalAlpha=.21*weather.rain;c.strokeStyle='#e2f7ff';c.lineWidth=.94;c.beginPath();
     for(let i=0;i<165;i++){
       const y=(t*(210+80*r())+r()*300)%300-30,x=1240*r()-y*.18;
       c.moveTo(x,y);c.lineTo(x-1.7,y+8+r()*8)
     }
     c.stroke()
   }
   c.restore()
 }
 function spores(c,f,t){
   if(f.age<.51||f.age>.79)return;
   const r=G.random(f.seed);
   for(let i=0;i<34;i++){
     const s=(r()+t*.12)%1;
     const x=f.x+f.scale*((r()-.5)*60+s*(31+66*r())+sin(t+i)*5),y=f.y-f.scale*(88+s*(r()*79-70)+sin(i+t)*4);
     c.globalAlpha=.72*sin(s*Math.PI);circle(c,x,y,.44+r()*.8,colors[f.k])
   }
   c.globalAlpha=1
 }
 window.makeWoodland=function(shared,variant='main'){
   const forest=shared||window.makeForest();
   let cache,previous,layout,hour=-1,stamp='';
   function layerPaint(c,w,mode,view,fast){
     if(mode==='rot'||mode==='map')heatmap(c,w,mode);
     if(!fast)carve(c,w,view);
     if(mode==='flow'){c.fillStyle='#0b18278a';c.fillRect(0,239,1200,481)}
     threads(c,w,mode,layout,fast,view)
   }
   function drawNetwork(c,w,mode,v,fast){
     const {x,y,px}=v;
     if(y+v.h<227)return;
     // Draw motion directly on the display. Once settled, cache only the
     // exposed part of the wood, with precisely one texel per display pixel.
     const top=max(0,floor((227-y)*px));
     const width=round(v.w*px),height=round(v.h*px)-top;
     if(width<=0||height<=0)return;
     if(fast||v.moving||width>4096||height>4096||width*height>6500000){
       c.save();layerPaint(c,w,mode,v,fast||(v.moving&&px<3.1));c.restore();return
     }
     const key=[mode,x,y,px,width,height].join('/');
     if(key!==stamp){
       if(!cache)cache=canvas(width,height);
       if(cache.width!==width)cache.width=width;
       if(cache.height!==height)cache.height=height;
       const b=cache.getContext('2d');
       b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,width,height);
       b.setTransform(px,0,0,px,-x*px,-y*px-top);
       layerPaint(b,w,mode,v,false);stamp=key
     }
     c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(cache,0,top);c.restore()
   }
   function draw(c,w,opt={}){
     const {layer='normal',t=0,selected=null,since=-10,scale=1,fast=false,sub=0}=opt;
     let view=opt.view;
     if(!view){
       const m=c.getTransform(),px=m.a;
       view={x:-m.e/px,y:-m.f/px,w:c.canvas.width/px,h:c.canvas.height/px,px,moving:fast}
     }
     const weather={...w.sky,t,decay:w.decay,view};
     c.save();c.lineJoin=c.lineCap='round';forest.draw(c,weather);
     if(previous!==w||hour!==w.h){
       previous=w;hour=w.h;layout={...network(w),...bundles(w.nodes)};stamp=''
     }
     drawNetwork(c,w,layer,view,fast);
     shine(c,w,t,layer,layout,view);
     for(const n of w.roots)if(inView(view,n,30))spore(c,n,t,layer==='map'||w.h<12,view.px);
     if(layer!=='rot'){
       let i=0;
       for(const tip of w.tips){
         const p=w.nodes[tip.p],u=sin(t*1.6+i++);
         if(!inView(view,p,13))continue;
         if(layer!=='normal'||w.h<42||selected===p.id){
           halo(c,p.x,p.y,9+u*2,colors[p.k]+'67');circle(c,p.x,p.y,1.43+.41*u,'#fff4be')
         }
         const len=(2+sub*3)*(.88+.09*u);
         const x=p.x+cos(tip.angle)*len,y=p.y+sin(tip.angle)*len;
         stroke(c,p.x,p.y,x,y,colors[p.k]+'ce',.79);circle(c,x,y,.9,'#fffad2')
       }
     }
     if(view.y<245)air(c,w,t,weather);
     const mushrooms=G.caps(w,w.h+sub).sort((a,b)=>b.scale-a.scale);
     for(const f of mushrooms){
       if(f.y+f.scale*18<view.y||f.y-f.scale*183>view.y+view.h||
          f.x+f.scale*147<view.x||f.x-f.scale*95>view.x+view.w)continue;
       c.save();c.translate(f.x,f.y);c.scale(f.scale,f.scale);
       window.paintCap(c,{...weather,seed:f.seed,kind:f.k,age:f.age,variant,fruit:f});c.restore();spores(c,f,t)
     }
     trace(c,w,selected,t,since,scale);
     c.restore()
   }
   return {draw,route,dispose(){
     if(cache)cache.width=cache.height=1;
     stamp='';cache=null;previous=null;layout=null;if(!shared)forest.dispose?.()
   }}
 }
})();
