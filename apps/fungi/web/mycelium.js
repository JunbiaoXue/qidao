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
 function spore(c,n,t,accent){
   const k=n.k,seed=hash(n.id+46);
   c.save();c.translate(n.x,n.y);c.rotate(seed*4-.82);
   halo(c,0,0,26,colors[k]+'50');
   c.scale(1.18,.86);circle(c,0,1.2,8.4,'#140f0dc0');
   circle(c,0,0,7.95,colors[k]);circle(c,0,0,7.31,shade(c.createRadialGradient(-3.3,-3.2,.1,-1,0,8.62),'#fff9dc',colors[k],['#a3632d','#346769','#934b64'][k],'#452312'));
   for(let j=0;j<29;j++){const a=hash(j)*6.28,r=sqrt(hash(j+41))*6;circle(c,cos(a)*r,sin(a)*r,.17+hash(j+717)*.32,j%2?'#ffedc481':'#5c301264')}
   circle(c,-2,-3,1.22,'#fffbced6');c.restore();
   if(accent){
     c.lineWidth=.8;c.strokeStyle=colors[k]+'ba';c.beginPath();c.arc(n.x,n.y,13+.7*sin(t*1.2),0,TAU);c.stroke()
   }
 }
 // A filament bundle has one conducting core, long slightly divergent strands,
 // and fine hyphae which feather out into the surrounding wood.
 function threads(c,w,layer,graph,fast){
   const colony=w.nodes,counts=new Float32Array(colony.length);
   const flow=layer==='flow',map=layer==='map',rot=layer==='rot';
   for(let i=colony.length-1;i>0;i--){
     const n=colony[i];if(n.parent>=0)counts[n.parent]+=1+counts[i]
   }
   c.lineCap=c.lineJoin='round';
   const pale=['#fff1c5','#bbede1','#ffe1e8'],middle=['#e9c68d','#87c8c6','#e697b0'];
   for(const p of colony){
     if(p.parent<0)continue;
     const b=colony[p.parent],k=p.k,r=mini(p.id),dx=p.x-b.x,dy=p.y-b.y,dist=hypot(dx,dy);
     const nx=-dy/dist,ny=dx/dist,sway=(r-.5)*1.85;
     const thick=flow?min(4.1,.63+sqrt(graph.load[p.id])*.33):min(3.57,.63+Math.log(1+counts[p.id])*.31);
     const bx=(b.x+p.x)/2+nx*sway,by=(b.y+p.y)/2+ny*sway;
     const faded=clamp(.95-w.cells[G.cell(p.x,p.y)].taken*.4,.54,1);
     if(!fast){
       if(thick>1.6)path(c,'#190b08a0',thick+1.36,b.x,b.y+1.72,bx,by+1.72,p.x,p.y+1.72);
       // Tapered capillary offshoots. Their position is invariant across hours.
       const cnt=flow?1:rot?0:1+floor(mini(421+p.id)*4);
       for(let j=0;j<cnt;j++){
         const a=hash(p.id*497+j+87),z=hash(p.id*607+j+200),sign=j%2?1:-1;
         const u=mix(b.x,p.x,a),v=mix(b.y,p.y,a);
         const angle=atan2(dy,dx)+sign*(.25+z*.86),len=3+13*a;
         const ex=u+len*cos(angle),ey=v+len*sin(angle);
         const mx=u+dx*.6+nx*z*.4,my=v+dy*.6+ny*z*.4;
         path(c,middle[k]+(a>.46?'8a':'65'),.26+z*.36,u,v,mx,my,ex,ey);
         if(a>.62)path(c,pale[k]+'69',.31,mix(u,ex,.25)+.5*(mx-u),mix(v,ey,.25)+.5*(my-v),mx+dx*.8,my+dy*.8,ex+nx*sign*6,ey+ny*sign*6)
       }
       if(thick>1.15&&!rot){
         const s=(r-.5)*5.2;
         path(c,middle[k]+'78',.57,b.x+nx*s,b.y+ny*s,bx+nx*s*1.34,by+ny*s*1.34,p.x+nx*s*.84,p.y+ny*s*.84);
         path(c,middle[k]+'48',thick*2.68,b.x,b.y,bx,by,p.x,p.y)
       }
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
   for(const e of w.links){
     const a=colony[e.a],b=colony[e.b];
     path(c,pale[e.k]+(flow?'a2':'c9'),1.03,a.x,a.y,(a.x+b.x)/2+1.74,(a.y+b.y)/2-1.65,b.x,b.y);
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
 function carve(c,w){
   const r=G.random(w.seed);
   for(const cell of w.cells){
     const amount=cell.taken/cell.rich;
     if(amount<.2)continue;
     const sx=cell.x+8*r()-4,sy=cell.y+7*r()-3;
     c.save();c.translate(sx,sy);c.rotate((r()-.56)*.48);c.scale(1,.48);
     c.globalAlpha=.62*amount**.84;
     halo(c,0,0,14+amount*15,'#130906e5');
     if(amount>.4)for(let j=0;j<6;j++){
       const x=(r()-.5)*23,y=(r()-.5)*23,s=1+r()*4.8;
       path(c,'#d8984e88',.89,x,y,x+2,y+1.8,x+s*1.2,y+1);path(c,'#160a08c1',1+r()*2,x,y-.9,x+3,y+.5,x+s*1.23,y-.67)
     }
     c.restore()
   }
 }
 function shine(c,w,t,mode,transport){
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
   let cache,previous,layout,signature='';
   function rebuild(w,mode,busy,k){
     const factor=busy?1:min(2.7,max(1.65,k));
     const image=cache?.width===Math.ceil(1200*factor)?cache:canvas(1200*factor,492*factor),c=image.getContext('2d');
     c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,image.width,image.height);
     c.scale(factor,factor);c.translate(0,-228);
     layout=network(w);
     if(mode==='rot'||mode==='map')heatmap(c,w,mode);
     if(!busy)carve(c,w);
     if(mode==='flow'){c.fillStyle='#0b18278a';c.fillRect(0,239,1200,481)}
     threads(c,w,mode,layout,busy);cache=image;previous=w
   }
   function draw(c,w,opt={}){
     const {layer='normal',t=0,selected=null,since=-10,scale=1,fast=false,sub=0}=opt;
     const weather={...w.sky,t,decay:w.decay};
     c.save();c.lineJoin=c.lineCap='round';forest.draw(c,weather);
     const stamp=layer+(fast?'L':scale>2.1?'H':'M');
     if(previous!==w||signature!==stamp||cache?.hour!==w.h){rebuild(w,layer,fast,scale);signature=stamp;cache.hour=w.h}
     c.drawImage(cache,0,228,1200,492);
     shine(c,w,t,layer,layout);
     for(const n of w.roots)spore(c,n,t,layer==='map'||w.h<12);
     if(layer!=='rot'){
       let i=0;
       for(const tip of w.tips){
         const p=w.nodes[tip.p],u=sin(t*1.6+i++);
         if(layer!=='normal'||w.h<42||selected===p.id){
           halo(c,p.x,p.y,9+u*2,colors[p.k]+'67');circle(c,p.x,p.y,1.43+.41*u,'#fff4be')
         }
         const len=(2+sub*3)*(.88+.09*u);
         const x=p.x+cos(tip.angle)*len,y=p.y+sin(tip.angle)*len;
         stroke(c,p.x,p.y,x,y,colors[p.k]+'ce',.79);circle(c,x,y,.9,'#fffad2')
       }
     }
     air(c,w,t,weather);
     const mushrooms=G.caps(w,w.h+sub).sort((a,b)=>b.scale-a.scale);
     for(const f of mushrooms){
       c.save();c.translate(f.x,f.y);c.scale(f.scale,f.scale);
       window.paintCap(c,{...weather,seed:f.seed,kind:f.k,age:f.age,variant});c.restore();spores(c,f,t)
     }
     trace(c,w,selected,t,since,scale);
     c.restore()
   }
   return {draw,route,dispose(){cache=null;previous=null;if(!shared)forest.dispose?.()}}
 }
})();
