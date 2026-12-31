/* A backlit leaf for the macro lens, drawn procedurally in three colour
   temperatures. The actual playfield lives on a separate orchard plate.
   Dew here belongs to the setting only, not to the simulated water supply. */
(function(root){
'use strict'
const {cos,sin,PI,sqrt,max,min,hypot,abs,floor,atan2}=Math,T=2*PI
const {linear,radial,oval,dot,line,arc,leaf,fleck,random,clamp,stroke,tile}=root.FlyShell
const lights=[
 {name:'晨光',chip:'#ffdb84',top:'#dbc86b',mid:'#76823e',vein:'#dae188',rim:'#c7de77',cold:'#183e29',low:'#0d2924',gold:'#fff9bb',dusk:'#ffed8e',bark:'#c57534'},
 {name:'林荫',chip:'#87d794',top:'#b1c665',mid:'#407457',vein:'#bdffc1',rim:'#95d087',cold:'#0c4237',low:'#08212a',gold:'#f9ffd5',dusk:'#61b490',bark:'#52975a'},
 {name:'月露',chip:'#97cefc',top:'#86bea8',mid:'#205672',vein:'#95d7ff',rim:'#70cec9',cold:'#0d2548',low:'#080f27',gold:'#bcf5ff',dusk:'#4fa5e8',bark:'#2c506f'}
]
function glow(c,x,y,r,fill){
 dot(c,x,y,r,radial(c,x,y,r,fill,fill.slice(0,7)+'00'))
}
function dew(c,x,y,r,P,usable=false){
 c.save();c.translate(x,y);c.scale(r,r)
 oval(c,.27,.29,1.37,1.03,radial(c,.22,.31,1.2,'#000e1694','#100f0043','#001a0c00'),null,0,.38)
 oval(c,.16,.23,1.022,.91,radial(c,.5,.65,1,P.vein+'91','#05211f35','#050e1a72'),null,0,.44)
 oval(c,0,0,1,.948,linear(c,-.4,-.9,.54,.93,'#d5effb85',usable?'#0e596cbd':'#173720b6','#20413763',usable?'#8fe9ffec':P.rim+'d7','#ffed9cad'),P.gold+'c1',.025)
 c.save();c.clip()
 glow(c,.37,.51,.7,usable?'#c7faffce':P.gold+'b5')
 arc(c,'#ffffff60',.034,-.15,-1,.04,-.1,.29,.65,.82,1)
 arc(c,usable?'#b8f7ffe4':P.vein+'97',.048,-.91,-.36,-.12,.19,.54,.19,1.1,.06)
 for(let i=1;i<8;i++)arc(c,'#e8f4d23d',.018,.16*i-.59,.06,.16*i-.57,.58,.17*i-.48,.73)
 c.restore()
 arc(c,'#effffac0',.057,-.91,-.1,-.68,-.97,.11,-1,.56,-.65)
 arc(c,'#d6f9ece3',.026,.94,.22,.73,1,-.05,1.11,-.42,.74)
 oval(c,-.38,-.54,.25,.122,'#faffffff',null,0,-.48)
 oval(c,.4,.52,.27,.13,'#fcffee61',null,0,-.53)
 dot(c,-.69,-.27,.068,'#ffffff')
 dot(c,.08,-.71,.047,'#eef6f7d3')
 c.restore()
}
function pinnate(c,x,y,r,a,P,rnd,light=false){
 c.save();c.translate(x,y);c.rotate(a);c.scale(r,r)
 const wash=linear(c,0,-.19,0,.19,P.cold,light?P.top:P.mid,P.rim,P.mid,P.cold)
 leaf(c,wash,P.rim+'7a',.011,0,0,.31,-.35,.66,-.21,1,.04,.68,.23,.25,.33,0,0)
 arc(c,P.vein+'b0',.013,-.12,0,.38,.08,.7,-.03,1,.04)
 for(let i=0;i<14;i++){
  const u=.01+.81*i/14,v=.14+.078*rnd(),y0=.093*cos((u-.33)*T)+.12
  for(let d of [-1,1]){
   const end=u+.12+.03*rnd()
   arc(c,P.rim+'6c',i%2===0?.005:.009,u,.024,end,y0*.44*d,end+.026,y0*.78*d)
  }
 }
 c.restore()
}
function bokeh(c,w,h,P,r,m){
 c.fillStyle=linear(c,0,-200,w*.65,h,P.top,P.mid,P.cold,P.low)
 c.fillRect(0,0,w,h)
 for(let i=0;i<130;i++){
  const x=r()*w,y=r()*h,sz=(r()**1.6*.21+.008)*h
  const color=[P.top,P.low,P.mid,P.rim][i%4]
  glow(c,x,y,sz,color+(i%5?'73':'ab'))
 }
 for(let i=0;i<108;i++){
  const x=r()*w,y=r()*h,sz=(.006+r()**2.2*.085)*h,hue=i%3?P.gold:P.vein
  const g=radial(c,x,y,sz,hue+'0a',hue+'21',hue+'33',hue+'21',hue+'00')
  dot(c,x,y,sz,g)
  if(i%5===0)dot(c,x,y,.62*sz,hue+'14',hue+'26',.8)
 }
 glow(c,w*.18,h*.21,w*.33,P.dusk+'87')
}
// The principal vein is a sequence of fine tapers. Secondary veins divide
// the leaf into fields of small polygonal cells without a texture bitmap.
function blade(c,P,r){
 c.save();c.translate(-131,827);c.rotate(-.318)
 const fill=linear(c,82,-565,218,369,P.top,P.mid,P.mid,P.cold,P.mid)
 const path=()=>leaf(c,fill,P.rim+'8f',3.6,0,0,221,-485,801,-753,1883,-72,1182,356,470,515,0,0)
 c.save();path();c.clip()
 for(let j=0;j<154;j++){
  const n=r()*1900,y=r()*1100-704,d=25+r()**2*231
  glow(c,n,y,d,(j%3?P.cold:P.rim)+(j%3?'46':'3c'))
 }
 const offset=x=>40*sin(x/1810*PI*.99)-x*.044
 for(let d of [-1,1])for(let i=-1;i<18;i++){
  const x=i*110+(d>0?41:17)+18*r(),y=offset(x)
  const L=(.53+.5*sin(clamp(x/1880)*PI))*(1+.11*r())
  const X=t=>x+L*(t*156+214*t*t)
  const Y=t=>y+d*(613*t-137*t*t)*L
  const side=d<0?P.vein+'65':P.vein+'53'
  for(let j=0;j<=25;j++){
   const t=j/26,dx=X(t),dy=Y(t)
   for(let side of [-1,1]){
    const v=.6+r()*.77,ex=dx+(-d*side*78+t*60)*v,ey=dy+(side*15+d*45)*v
    const ink=j%3?P.rim+'3a':P.vein+'4e'
    arc(c,ink,(.51+r()*.93)*L,dx,dy,ex*.5+dx*.5+9*r(),ey*.5+dy*.5,ex,ey)
    for(let k=1;k<6;k++){
     const w=k/6,bx=dx+(ex-dx)*w,by=dy+(ey-dy)*w
     line(c,P.vein+'27',.61,bx,by,bx+15*r()-7,by+10*d+10*(r()-.5))
    }
   }
  }
  for(let j=0;j<32;j++){
   const u=j/32,t=(j+1.1)/32,w=L*(1-u)*7
   line(c,P.cold+'80',w*1.25,X(u)+3,Y(u)+2,X(t)+3,Y(t)+2)
   line(c,side,w,X(u),Y(u),X(t),Y(t))
   line(c,P.vein+'74',.97,X(u)-2,Y(u)-.8,X(t)-2,Y(t)-.8)
  }
 }
 for(let i=0;i<17600;i++){
  const x=r()*1900,y=r()*1090-676,v=.22+1.68*r()**2
  oval(c,x,y,v*1.13,v*.77,i%3?P.low+'26':P.gold+'42',null,0,.2)
 }
 for(let j=0;j<174;j++){
  const u=j/174,t=(j+1.19)/174,x=1883*u,y=offset(x),xx=1883*t,v=offset(xx),w=.91+15*(1-u)
  line(c,P.low+'89',w*1.18,x,y+7,xx,v+7)
  line(c,P.vein+'aa',w,x,y,xx,v)
  line(c,P.top+'93',w*.29,x,y-w*.2,xx,v-w*.2)
  line(c,P.gold+'98',.74,x,y-w*.36,xx,v-w*.36)
 }
 c.fillStyle=linear(c,102,-579,1281,401,P.dusk+'55',P.cold+'58',P.cold+'45',P.low+'8d');c.fillRect(0,-758,1900,1253)
 c.restore()
 c.restore()
}
function background(m,macro){
 const P=lights[m],q=macro?1.45:.66
 return tile(0,0,1560,980,q,c=>{
  const r=random(392)
  bokeh(c,1560,980,P,r,m)
  if(macro){
   for(let i=0;i<10;i++)pinnate(c,1290+r()*400,1010+r()*70,250+400*r(),-PI*.89+r()*1.66,P,r,true)
   blade(c,P,r)
   const drops=[[347,374,23],[289,429,12],[246,450,5],[377,377,4],[1213,564,36],[1284,567,8],[1195,619,13],[1089,584,5],[976,722,29],[425,735,10],[1008,696,6],[1079,377,8],[198,643,37],[243,697,19],[318,693,3],[1163,292,12],[1252,315,26],[495,298,10]]
   for(const [x,y,s] of drops)dew(c,x,y,s,P)
   for(let i=0;i<185;i++)dew(c,250+r()*1080,305+r()*391,1+4*r()**2,P)
   c.fillStyle=linear(c,180,70,458,934,P.dusk+'49',P.low+'23','#02100d37')
   c.fillRect(0,0,1560,980)
  }
  glow(c,200,166,568,P.dusk+'75')
 })
}
function garden(m,rocks){
 const P=lights[m],r=random(8886)
 return tile(0,0,1000,620,2.5,c=>{
  c.fillStyle=linear(c,0,-350,730,798,P.top,P.mid,P.cold,P.low)
  c.fillRect(0,0,1000,620)
  for(let i=0;i<583;i++){
   const x=r()*1000,y=r()*620,s=18+96*r()**1.6
   glow(c,x,y,s,([P.top,P.cold,P.low,P.mid][i%4])+'53')
  }
  for(let i=0;i<7300;i++){
   const x=r()*1000,y=r()*620,a=r()*T,s=r()**4*7
   line(c,i%4?P.low+'3c':P.rim+'45',.37+r()**2*1.64,x,y,x+s*cos(a),y+s*sin(a))
  }
  for(let i=0;i<72;i++){
   const a=510*cos(T*i/72),b=330*sin(T*i/72),size=18+r()**2*54
   let x=500+a,y=310+b
   if(abs(a/510)>abs(b/330))x=a<0?-18:1016
   else y=b<0?-22:632
   pinnate(c,x,y,size,atan2(-b,-a)+r()*1.8-.9,P,r)
  }
  for(const [x,y,a,size] of [[1030,570,-2.88,195],[1067,343,-3.04,156],[-42,100,-.44,220],[85,-21,.5,126],[531,652,-2.68,180],[411,-32,1.06,143],[-56,327,-.14,149],[893,-78,1.29,180]]){
   for(let i=0;i<3;i++)pinnate(c,x,y,size*(1-i*.21),a+(i-1)*.35,P,r,i===1)
  }
  for(const o of rocks){
   const {x,y,r:a}=o
   oval(c,x+4,y+10,a*1.31,a*1.1,radial(c,x,y+8,a*1.23,'#071007ed','#050c06bb','#07150c00'))
   for(let i=0;i<14;i++){
    const q=2.4+i*.27,b=7+18*r()
    pinnate(c,x+a*.84*cos(q),y+a*.84*sin(q),b,q+.6*r(),P,r,true)
   }
   c.save();c.translate(x,y);c.scale(a,a)
   const w=linear(c,-.63,-1,.6,.8,'#cfb884','#8d7758','#696552','#383627','#2a2b23')
   leaf(c,w,'#41331c',.036,-1,0,-.86,-.92,-.3,-1.07,.18,-.96,.87,-.83,1.34,.44,.57,.74,-.06,1.19,-.78,.75,-1,0)
   c.clip()
   for(let j=0;j<816;j++){
    const u=r()*2-1,v=r()*2-1
    dot(c,u,v,.006+r()**2*.04,j%3?'#211e1a56':'#e6e7a75e')
   }
   for(let j=0;j<19;j++)arc(c,'#ffe9bd44',.009,-1,-.67+j*.064,-.14,-.8+j*.071,-.19,-.98+j*.086,.91,-.9+j*.077)
   for(let j=0;j<134;j++){
    const u=.5*r()-.61,v=2.1*r()-.91
    dot(c,v,u+r()*.24,.015+r()*.079,P.mid+'83',P.rim+'4b',.017)
   }
   c.restore()
  }
 })
}
root.OrchardFloor={lights,dew,glow,pinnate,garden,background}
})(globalThis)
