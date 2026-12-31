/* Each plate starts at the same attachment, phase and scalloped rim as the
   woodland drawing. The miniature's folds are also the lines of its print.
   An artistic reconstruction of the island's imaginary fungi. */
(function(root){
 'use strict';
 const {sin,cos,PI,sqrt,abs,exp,pow,min,max,round,floor}=Math,TAU=2*PI;
 const G=root.Grove,{clamp,mix,hash}=G,Shape=root.CapShape;
 const soft=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
 const lerp=(a,b,t)=>a.map((u,i)=>mix(u,b[i],t));
 const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
 const tint=(p,x)=>{
   const v=clamp(x)*(p.length-1),j=min(p.length-2,floor(v));
   return lerp(p[j],p[j+1],v-j)
 };
 function acts(age){return age<.26?'初生':age<.51?'展伞':age<=.79?'散孢':'衰退'}
 function catalog(w){
   return w.caps.filter(f=>f.h+f.delay<=w.h)
     .sort((a,b)=>a.h+a.delay-b.h-b.delay).map((f,i)=>{
     const begin=f.h+f.delay,last=min(w.h,begin+f.span-1),burst=begin+Math.ceil(f.span*.51);
     const ripe=begin+round(f.span*.62);
     return {...f,begin,burst,ripe,last,log:w.log,id:i+1,living:last===w.h,
       tag:G.names[f.k]+' · '+String(i+1).padStart(2,'0'),siblings:w.caps.reduce((n,s)=>n+(s.h===f.h&&s.source===f.source&&s.h+s.delay<=w.h),0)}
   })
 }
 function number(w,f){
   return catalog(w).find(q=>q.seed===f.seed&&q.source===f.source&&q.h===f.h)?.id
 }
 function preferred(rows,h){
   const score=f=>{
     const a=(h-f.begin)/f.span;
     return (h<=f.last&&a>=.51&&a<=.79?10:h<=f.last&&a>=.34&&a<.91?6:f.last>=f.burst?4:h<=f.last?2:0)
       +f.scale-.004*max(0,h-f.last)-.5*abs(clamp(a)-.63)
   };
   return rows.reduce((a,b)=>!a||score(a)<score(b)?b:a,null)
 }
 function anatomy(f,age){
   const s=Shape.anatomy(f.seed,f.k,age),{phase,baseSeed,spread,segments,old,young,radius:R,crown:H}=s;
   const folds=[],r=s.random;
   for(let j=0;j<segments;j++){
     const a=TAU*(j+r()*.16)/segments,base=j%2===0?.045+.055*r():.27+.4*r();
     // Consume the third draw used by the woodland curve.
     const wave=r()-.5,reach=.978-.036*hash(f.seed+j*8713);
     const turn=(t)=>a+((.052*sin(a*3+phase)+.08*wave)*(1-t)+(.012+.01*wave)*sin(4*a+5*t+baseSeed)*(1-t)
       +.009*sin(t*10+phase+3*a)+.002*sin(25*t+16*a)+.0012*sin(40*t+8*a+wave))*(.45+.55*spread);
     folds.push({a,base,reach,turn,wave,j})
   }
   const st=sin(s.tilt),ct=cos(s.tilt),ripple=a=>s.uneven(a);
   const cap=(x,y,z)=>[x*ct+y*st,y*ct-x*st,z];
   // The margin droops irregularly, the stipe is rooted below the centre
   // of the fan. Use the cap's own coordinates for the turning camera.
   function position(t,a,top){
     const u=cos(a),v=sin(a),rim=ripple(a),q=t*(1+rim*t),j=s.lift(a);
     const x=R*(u*q+s.asym*(1-t*t)*(top?1:0)),z=R*v*q;
     const curtain=R*j*t*t*t,dimple=.032*sup(t)*cos(6*a+baseSeed+3*t)*sin(t*PI*.78);
     let y;
     if(top){
       const profile=pow(max(0,1-t*t),.39+spread*(f.k===1?.42:f.k===2?.63:.54));
       const h=profile*(1+.029*sin(5*t*u+baseSeed)+.022*cos(8*t*u-phase)+dimple+old*.16*sin(t*u*8));
       y=H*(h+(f.k===2?.12:.047)*spread*exp(-35*t*t))+.019*R
        +R*(.0026*sin(segments*a+phase+t*5)+.0015*sin(53*a+2*t))*t**5-curtain
     }else y=roof(t,a)-curtain;
     return [x,y,z]
   }
   function roof(t,a){
     return H*(1-t)*(.56-.375*spread+.07*sin(PI*t)+.028*cos(6*a+phase)*t)
   }
   function thickness(t,b){
     const u=clamp((t-b.base)/(b.reach-b.base));
     return pow(max(0,sin(u*PI)),.38)*(.87+.33*b.wave+.18*sin(u*5+phase)+.045*cos(16*u+b.a*5)
      +.02*cos(38*u+b.a*12)+.012*sin(54*u+baseSeed+18*b.a))
   }
   function crest(t,b,v=1,offset=0){
     const a=b.turn(t)+offset,p=position(t,a,false);
     p[1]-=R*(.055+.159*spread)*v*thickness(t,b);
     return cap(...p)
   }
   return {...s,folds,cap,position,crest,age,f}
 }
 const sup=x=>x*x*(3-2*x);
 // Each rectangular parametric patch is tessellated into two triangles per
 // cell. Vertex colours carry local scattering, occlusion and fine markings.
 function sculpt(g,fine=true){
   const {radius:R,pal,position,cap,crest,stem,baseSeed,phase,spread,old,folds,f:{k,seed}}=g;
   const top=pal.top.map(rgb),side=pal.fold.map(rgb),rim=rgb(pal.rim),skin=pal.stipe.map(rgb),edge=rgb(pal.edge);
   const count=fine?178000:34000;
   const points=new Float32Array(count*3),paint=new Float32Array(count*3);
   const index=new Uint32Array(count*6);
   let n=0,tri=0;
   function pt(v,col){
     const i=3*n++;points[i]=v[0];points[i+1]=v[1];points[i+2]=v[2];
     paint[i]=col[0];paint[i+1]=col[1];paint[i+2]=col[2]
   }
   function grid(rows,cols,fn){
     for(let i=0;i<=rows;i++){
       const start=n;
       for(let j=0;j<=cols;j++){
         fn(i/rows,j/cols,i,j);
         if(i===rows||j===cols)continue;
         const t=start+j,u=t+1+cols;
         index[tri++]=t;index[tri++]=u;index[tri++]=u+1;
         index[tri++]=t;index[tri++]=u+1;index[tri++]=t+1
       }
     }
   }
   const l=fine?1:.4;
   const dim=(p,q,w=0)=>[p[0]*q+w,p[1]*q+w,p[2]*q+w];
   const blush=(a,t)=>.54-.39*cos(a-.57)-.11*cos(a*3-phase+1.1*t);
   const salt=(a,t,i,j)=>.98+.02*sin(83*a+12*t)+.02*sin(129*a+3*t+phase)+.053*(hash(seed+i*173+j)-.5);
   // Stalk, with twisted fibres tapering into the gills.
   const toe=max(0,4.5*R-stem);
   grid(fine?90:36,fine?178:68,(s,q,i,j)=>{
     const v=clamp((s-.165)/.835);
     const a=q*TAU,u=cos(a),w=sin(a),x=g.center(v)-g.lean,y=stem*(v-1)+g.crown*.28*v**9-toe*max(0,1-s/.165);
     const bend=.12*sin(v*7+baseSeed)+.025*sin(v*18+phase),b=a+bend;
     const rr=g.thick(v)*(.984+.029*sin(4*b+phase)+.023*sin(6*b+baseSeed)+.008*cos(37*b)+.006*cos(79*b));
     const z=rr*w+R*.08*sin(PI*v)*sin(baseSeed);
     const occlusion=(.98-.49*pow(v,3.5)-.29*pow(1-v,4))*(.12+.88*soft(0,.18,s));
     const flux=.25+.19*cos(a+.85)+.18*pow(max(0,-u),3)+.18*max(0,-w);
     const glint=.058*sin(b*37)+.04*cos(79*b+v*2)+.042*cos(b*120)+.085*(hash(seed+i*57+j*21)-.5);
     const tone=tint(skin,.41+.33*cos(a+.49)-.08*cos(2*a-1.5)+.115*v+.09*old);
     pt([x+rr*u,y,z],dim(lerp(tone,skin[5],.45*v**4),(.67+flux+glint)*occlusion))
   });
   // Dark interstices of the umbrella.
   grid(round(18*l),round(216*l),(u,v)=>{
     const a=v*TAU;
     pt(cap(...position(u,a,false)),dim(tint(side,.042+.39*u**3),.8+blush(a,u)*.18))
   });
   for(const b of folds){
     const m=fine?round(58-22*b.base):round(19-7*b.base);
     // Each fold has two steep walls and a translucent rounded lip.
     const curve=fine?[[-1,-.03],[-1,.19],[-1,.56],[-.93,.85],[-.78,.948],[-.55,.989],[0,1],[.55,.989],[.78,.948],[.93,.85],[1,.56],[1,.19],[1,-.03]]:
       [[-1,-.03],[-1,.78],[-.48,.99],[.48,.99],[1,.78],[1,-.03]];
     grid(m,curve.length-1,(u,q,i,j)=>{
       const t=mix(b.base,b.reach,u),[across,depth]=curve[j];
       const edgeLight=soft(.78,1,depth);
       const a=b.turn(t),A=.69+.25*cos(phase+a+u*.6)+.09*sin(a*5+t);
       const ink=.084+.165*t+.215*depth+.145*blush(a,t)+.178*across*cos(a+.63)+.15*b.wave;
       const flesh=tint(side,ink+.051*cos(8*a+baseSeed+t*2));
       const w=across*(.0047+.0014*b.wave+.00084*sin(17*t+a)+.0027/(t+.21))*(.72+.28*sin(u*PI));
       const trans=lerp(side[2],rim,.37+.4*blush(a,t)+.12*across);
       const col=lerp(flesh,trans,edgeLight*.87);
       const shade=.53+.26*t+.19*depth+.18*A+.036*across+.03*sin(33*t+4*a)+.015*sin(109*t+5*a)+.066*(hash(b.j*1e4+i*33+j)-.5);
       pt(crest(t,b,depth,w),dim(col,(.62+soft(.09,.5,t)*.38)*shade*(1-old*.14)))
     })
   }
   // Cap mantle and the thin rolled margin.
   const az=fine?488:162;
   grid(fine?64:25,az,(v,q,i,j)=>{
     const t=sin(v*1.57079632679),a=q*TAU,x=position(t,a,true),light=blush(a,t);
     const d=.16+.43*(1-light)*t+.16*sin(2*a-.48)*t-.13*cos(t*6+phase+4*a)*t+.26*old+.09*cos(5*a-phase+t*3)*t;
     const groove=.036*sin(folds.length*a+phase+t*5)+.035*cos(91*a+8*t)+.019*sin(164*a+7*t);
     const u=tint(top,d+.14*t+.08*sin(3.1*t+phase)*t+.25*groove);
     const sun=.124*max(0,sin(a+2.7)*t+.19)**6;
     const border=soft(.80,1,t);
     const col=lerp(u,tint([edge,rim],soft(.97,1,t)),border*.71);
     pt(cap(...x),dim(col,(.86+.145*light+.085*sin(t*7+phase)+sun+groove*(.3+.92*t))*salt(a,t,i,j),sun*56))
   });
   grid(fine?6:3,az,(t,q)=>{
     const a=q*TAU,p=lerp(position(1,a,true),position(1,a,false),t);
     const k=1+.007*sin(t*PI);p[0]*=k;p[2]*=k;
     pt(cap(...p),dim(lerp(rim,side[2],.2*t),.82+.19*blush(a,t)+.12*sin(PI*t)+.031*cos(127*a)))
   });
   if(n>count)throw RangeError('mesh capacity');
   return {n,tri,points,paint,index,g}
 }
 root.Gill={anatomy,sculpt,catalog,preferred,acts,soft,number}
})(globalThis);
