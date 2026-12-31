'use strict';
/* Pure canvas microscope. Coordinates in slide cells. Rendering has its own
   deterministic noise and never consumes a draw from the physics engine. */
const Microscope=(()=>{
  const Bay=typeof module!=='undefined'&&module.exports?require('./reef.js'):Basin
  const TAU=Math.PI*2,{sin,cos,abs,exp,sqrt}=Math
  function dice(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
  const rnd=dice(63),cloud=Array.from({length:164},()=>[rnd()*48,rnd()*32,rnd(),rnd()*TAU])
  const grains=Array.from({length:188},()=>[rnd(),rnd()*TAU,rnd(),rnd()*15,rnd()])
  function dot(c,x,y,r,fill,stroke,width){
    c.beginPath();c.arc(x,y,r,0,TAU)
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
  }
  function glow(c,x,y,r,a,b,end){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,a);if(b)g.addColorStop(.45,b);g.addColorStop(1,end||'rgba(0,0,0,0)')
    dot(c,x,y,r,g)
  }
  // A tapered posterior, rounded anterior and an asymmetric oral furrow.
  function edge(t,bend,f=1){
    const u=cos(t),v=sin(t),groove=exp(-((u-.24)**2)*8)
    const x=f*2.83*u
    const y=f*v*(1.245+.21*u-.27*groove*(v>0?1:0))+.115*u-bend*(1-u*u)
    return [x,y]
  }
  function outline(c,bend,f=1){
    c.beginPath()
    for(let j=0;j<=112;j++){const [x,y]=edge(j*TAU/112,bend,f);if(j)c.lineTo(x,y);else c.moveTo(x,y)}
    c.closePath()
  }
  function stroke(c,col,width){c.lineWidth=width;c.strokeStyle=col;c.stroke()}
  function vacuole(c,x,y,r,t){
    c.save();c.translate(x,y);c.rotate(.2*sin(t*.35))
    glow(c,0,0,r*1.8,'#052d35d4','#14494e8b')
    const open=.65+.27*sin(t)-.08*sin(2*t)
    for(let j=0;j<8;j++){
      c.rotate(TAU/8);c.beginPath();c.moveTo(0,.025)
      c.quadraticCurveTo(r*1.12,-.083,r*(1.35+.2*cos(j*2)),.014)
      c.quadraticCurveTo(r*1.09,.084,0,-.025)
      c.fillStyle='#8dfad0a8';c.fill();stroke(c,'#ccfff4a6',.009)
    }
    const q=r*open,g=c.createRadialGradient(-q*.3,-q*.25,.01,0,0,q)
    g.addColorStop(0,'#14505e');g.addColorStop(.72,'#26807f');g.addColorStop(1,'#9bf3d3')
    dot(c,0,0,q,g,'#e0fff1',.016);dot(c,-q*.27,-q*.42,q*.19,'#e7fff9e6')
    c.restore()
  }
  function organism(c,p,tm){
    const b=.078*sin(1.8*tm),beat=tm*(p.mode==='back'?-10:p.mode==='reserve'?2.6:8.2)
    c.save()
    c.lineJoin='round';c.lineCap='round'
    c.save();c.scale(1,.53);glow(c,0,0,4.6,'#41ceb837','#1ab3af24');c.restore()
    // Individual filaments beat with a traveling phase lag.
    for(let j=0;j<158;j++){
      const t=j*TAU/158,u=cos(t),v=sin(t),[x,y]=edge(t,b)
      const phase=beat+10*t,l=.18+.06*sin(phase)+.05*cos(t*31)
      const tx=-v,ty=u*.62,h=.145*cos(phase+.5)*(v>0?1:-1)
      const dx=u*l*.98-.072,dy=v*l
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+dx*.66+tx*h*.25,y+dy*.68+ty*h*.25,x+dx+tx*h,y+dy+ty*h)
      stroke(c,'rgba(192,255,240,'+(.49+.21*sin(phase))+')',.013)
    }
    outline(c,b);const glass=c.createLinearGradient(-.26,-1.18,.21,1.23)
    glass.addColorStop(0,'#a2e9cce6');glass.addColorStop(.19,'#61bdaeac');glass.addColorStop(.65,'#2e8e87cf');glass.addColorStop(.94,'#79ddbcdd');glass.addColorStop(1,'#d1f7d4da')
    c.fillStyle=glass;c.fill();stroke(c,'#cbfff2',.049)
    outline(c,b,.968);stroke(c,'#124c55e0',.027)
    outline(c,b,.942);stroke(c,'#bcffdea1',.028)
    c.save();c.clip()
    for(let j=0;j<9;j++){
      c.beginPath();const f=j/8
      for(let k=0;k<=32;k++){
        const t=k*Math.PI/32,[x,y]=edge(t,b,.98),op=edge(-t,b,.98)
        c.lineTo(x,op[1]*(1-f)+y*f+.035*sin(k*.53+tm*1.5))
      }
      stroke(c,'#e5ffef26',.012)
    }
    glow(c,-1.1,-.25,1.67,'#a7feae48');glow(c,1,.41,1.25,'#d4f39944')
    for(const [f,t,r,k,g] of grains){
      const [x,y]=edge(t+.09*sin(tm*.58+k),b,.93*sqrt(f))
      const radius=.012+.072*r**3
      dot(c,x,y,radius,g<.25?'#d9ec9c93':g<.67?'#224a50a1':'#6df2d575',r>.6?'#dcffe6a3':'#94e6c789',.009)
      if(r>.73)dot(c,x-radius*.3,y-radius*.41,radius*.26,'#faffebce')
    }
    // Crescent macronucleus, a smaller adjacent micronucleus, and oral groove.
    c.save();c.translate(-.34,-.15-b);c.rotate(-.27+.05*sin(tm*.6))
    glow(c,0,0,1,'#332248d9','#44376365')
    c.beginPath();c.moveTo(-.74,-.04);c.bezierCurveTo(-.66,-.56,.29,-.6,.63,-.26)
    c.bezierCurveTo(.97,.08,.57,.48,.15,.25);c.bezierCurveTo(-.22,.04,-.75,.61,-.74,-.04)
    const nuc=c.createLinearGradient(.01,-.44,.1,.38)
    nuc.addColorStop(0,'#e9c3e7');nuc.addColorStop(.42,'#b793bf');nuc.addColorStop(.88,'#674f8d')
    c.fillStyle=nuc;c.fill();stroke(c,'#f9d9e1cb',.025)
    c.save();c.clip()
    for(const [f,t,r] of grains.slice(0,84))dot(c,cos(t)*f*.77,-.09+sin(t)*f*.43,.006+.031*r,r>.5?'#eedcfd9f':'#633f7189')
    c.restore()
    dot(c,.03,.4,.106,'#70528a','#ffdfef',.017);dot(c,.013,.361,.026,'#e6e1ff')
    c.restore()
    c.beginPath();c.moveTo(.04,.72-b);c.bezierCurveTo(.24,.26-b,.74,.18-b,1.69,.75-b)
    c.bezierCurveTo(1.17,.58-b,.67,.47-b,.04,.72-b)
    c.fillStyle='#0c49589c';c.fill();stroke(c,'#c7f2c3db',.022)
    for(let j=0;j<20;j++){const x=.24+j*.06,y=.49+.39*(x-.73)**2-b;c.beginPath();c.moveTo(x,y+.04);c.lineTo(x-.048 +.032*sin(beat+j),y-.07);stroke(c,'#ddf6d888',.011)}
    vacuole(c,1.77,-.03-b,.18+.2*(p.volume??.5),tm*2.5)
    if(p.pump>.05)dot(c,1.77,-.03-b,.27+(1-p.pump)*.3,null,'rgba(182,231,255,'+p.pump+')',.03)
    if(p.power>.02)glow(c,-.8,.42,1,'rgba(255,217,128,'+p.power*.92+')','#ffb6542c')
    vacuole(c,-1.79,-.16-b,.25,tm*2.5+Math.PI)
    for(let j=0;j<6;j++){
      const t=tm*.23+j*TAU/6,[x,y]=edge(t,b,.69)
      const r=j===0?.145:.095
      dot(c,x,y,r,j===0&&p.store?'#b9f395d9':'#19494e7f','#cefcdca0',.013)
      dot(c,x-r*.35,y-r*.38,r*.2,'#eaffc8dc')
    }
    c.restore()
    for(let j=0;j<116;j++){
      const [x,y]=edge(j*TAU/116,b,.908)
      dot(c,x,y,.016,'#d6ffe2d9')
    }
    c.beginPath();for(let j=57;j<109;j++){const [x,y]=edge(j*TAU/112,b,.985);c.lineTo(x,y)}
    stroke(c,'#f3ffefcb',.022);c.restore()
  }
  function water(make){
    const a=make(1440,960),c=a.getContext('2d'),r=dice(47)
    c.scale(30,30)
    c.fillStyle='#04131f';c.fillRect(0,0,48,32)
    glow(c,18,9,33,'#124451','#0c303e');glow(c,40,30,25,'#093b45bb','#092d4242')
    for(let n=0;n<92;n++)glow(c,r()*48,r()*32,.6+8*r(),n%3?'#42aaab0b':'#1226364a')
    for(let n=0;n<5200;n++){
      const x=r()*48,y=r()*32,v=r(),s=.009+.04*v**9
      dot(c,x,y,s,'rgba(160,220,213,'+(.055+.25*r())+')')
    }
    for(let n=0;n<190;n++){
      const x=r()*48,y=r()*32,radius=.04+.43*r()**3
      glow(c,x,y,radius*1.66,'#8fe5cf24','#4d947511')
      if(n%3===0)dot(c,x,y,radius*.48,'#03223121','#aaf4d42b',.015)
    }
    // Flecks of inert slide sediment.
    for(let i=0;i<25;i++){
      const x=r()*48,y=r()*32
      c.save();c.translate(x,y);c.rotate(r()*TAU);c.scale(.74+r()*.6,.7+r()*.5)
      for(let j=0;j<40;j++){
        const u=r()-.5,v=r()-.5
        dot(c,u*1.25,v*.36+.3*u*u,r()*.063,j%3?'#6ba69d25':'#aeb5784f')
      }
      c.restore()
    }
    return a
  }
  // The same relief mask drives collision and rendering. Small grains and
  // refracted light are visual only. Cache the expensive mineral textures.
  function terrain(make,hab){
    const a=make(1920,1280),c=a.getContext('2d'),r=dice(7738)
    c.scale(40,40)
    function facet(x,y,R,col,n=8,hard=.17){
      const points=[]
      for(let j=0;j<n;j++){
        const t=TAU*(j+r()*.36)/n,v=R*(1-r()*hard)
        points.push([x+cos(t)*v,y+sin(t)*v])
      }
      c.beginPath()
      for(const [u,v] of points)c.lineTo(u,v)
      c.closePath()
      const g=c.createLinearGradient(x-R*.4,y-R,x+R*.6,y+R)
      g.addColorStop(0,col[0]);g.addColorStop(.44,col[1]);g.addColorStop(1,col[2])
      c.fillStyle=g;c.fill();stroke(c,'#04162384',.035*R)
      for(let j=0;j<n;j++){
        const [u,v]=points[j],[i,k]=points[(j+1)%n]
        c.beginPath();c.moveTo(u,v);c.lineTo(i,k);c.lineTo(x-R*.12,y-R*.15)
        c.fillStyle=j<n/2?'rgba(0,10,20,'+r()*.2+')':'rgba(205,255,223,'+r()*.15+')';c.fill()
        c.beginPath();c.moveTo(u,v);c.lineTo(i,k);stroke(c,v<y?'#bbf5f27e':'#212e4245',R*.023)
      }
    }
    const slate=['#75a6a6','#365862','#081827'],umber=['#b79a69','#655c49','#1b2b30'],blue=['#6589ae','#2b445e','#0d162c']
    for(const [q,tones,fill] of [[Bay.warm,umber,'#b78a4657'],[Bay.cool,blue,'#081434c0']]){
      glow(c,q.x,q.y,10.7,fill,fill.slice(0,7)+'3b')
      c.save();c.translate(q.x,q.y)
      for(let j=0;j<25;j++){
        c.beginPath()
        const radius=1.4+.33*j
        for(let i=0;i<130;i++){
          const t=i*TAU/130,d=radius*(1+.18*sin(t*3+j*.042)+.062*cos(t*6)+.019*sin(10*t+j*.41))
          c.lineTo(cos(t)*d,sin(t)*d*.75)
        }
        c.closePath();stroke(c,q===Bay.warm?'#f3cc831a':'#6ab7e521',.03+r()*.04)
      }
      for(let j=0;j<840;j++){
        const t=TAU*r(),d=6*sqrt(r()),x=cos(t)*d,y=sin(t)*d*.8
        dot(c,x,y,.01+r()**5*.06,q===Bay.warm?'#e9c89648':'#9ac6ec39')
      }
      for(let j=0;j<39;j++){
        const t=TAU*r(),d=3.4+1.5*r()
        facet(d*cos(t),d*.8*sin(t),.06+.2*r()**2,tones,7,.31)
      }
      c.restore()
    }
    for(const o of Bay.rocks(hab)){
      c.save();c.translate(o.x,o.y);c.scale(o.r,o.r)
      const palette=o.x<24?slate:blue
      glow(c,.28,.36,2.25,'#010f20e8','#000a18bb')
      for(let j=0;j<84;j++){
        const a=TAU*r(),l=1+r()**2*.63
        facet(cos(a)*l,sin(a)*l,.02+.105*r()**4,r()>.2?palette:umber,6,.28)
      }
      facet(0,0,1.03,palette,15,.07)
      for(let j=0;j<8;j++){
        const t=j*TAU/8
        facet(.64*cos(t),.64*sin(t),.34+.09*r(),palette,9,.25)
      }
      facet(-.04,-.06,.59,palette,11,.14)
      for(let j=0;j<185;j++){
        const t=r()*TAU,d=.96*sqrt(r()),x=d*cos(t),y=d*sin(t),s=.003+r()**4*.035
        dot(c,x,y,s,r()>.48?'#03132161':'#c4e8da4b')
        if(s>.024)dot(c,x-.007,y-.004,s*.72,'#0918267e','#b3ece144',.005)
      }
      c.restore()
    }
    for(let i=0;i<2;i++){
      const q=Bay.wells[i]
      c.save();c.translate(q.x,q.y)
      glow(c,0,0,4.25,q.ink+'65','#172e3550')
      for(let j=0;j<108;j++){
        const a=r()*TAU,l=.75+r()**2*1.42
        facet(cos(a)*l,sin(a)*l,.025+.12*r(),i?blue:slate,6,.21)
      }
      for(let j=0;j<21;j++){
        c.rotate(TAU/21);const h=.24+r()*.52
        c.beginPath();c.moveTo(-.11,.55);c.lineTo(-.08,.6+h*.72);c.lineTo(.05,.65+h);c.lineTo(.12,.72);c.closePath()
        c.fillStyle=q.ink+(j%2?'53':'97');c.fill();stroke(c,q.ink+'cc',.018)
        c.beginPath();c.moveTo(.05,.65+h);c.lineTo(0,.6);stroke(c,'#d6fff2bd',.019)
      }
      dot(c,0,0,.65,'#062231',q.ink+'8f',.054)
      dot(c,0,0,.47,'#061a25',q.ink+'5a',.03)
      c.restore()
    }
    return a
  }
  function fountains(c,s,tm){
    const h=s.hab
    for(let j=0;j<2;j++){
      const q=Bay.wells[j],on=h.active===j
      c.save();c.translate(q.x,q.y)
      if(on){
        glow(c,0,0,5.3,q.ink+'97',q.ink+'29')
        glow(c,0,0,1.27,'#f3fff9da',q.ink+'80')
        for(let n=0;n<55;n++){
          const t=(n*.618+tm*.24)%1,theta=n*13.5+t*.36,d=.06+t*t*3.7
          c.globalAlpha=.95*(1-t**2)
          dot(c,d*cos(theta),d*sin(theta),.025+.05*(.5+.5*sin(n*5)),n%4?'#c2ffdc':q.ink)
        }
        c.globalAlpha=1
      }
      dot(c,0,0,.18,on?'#edfff3':'#537686')
      c.restore()
    }
  }
  function labels(c,s,u,width,pose,boxes){
    // Normalise text size to CSS pixels and draw it below the moving body.
    const sc=48/(width||880)
    function tag(x,y,text,ink){
      c.save();c.translate(x,y);c.scale(sc,sc)
      c.font='500 12px "PingFang SC","Microsoft YaHei",sans-serif';c.textAlign='center';c.textBaseline='middle'
      const w=c.measureText(text).width+17
      // Test in habitat units so device pixel ratio does not change hit boxes.
      const a=(w/2+3)*sc,b=13*sc
      if(x<a||x>48-a||y<b||y>32-b||
         Math.hypot(Math.max(0,Math.abs(x-pose.x)-a),Math.max(0,Math.abs(y-pose.y)-b))<1.9||
         boxes.some(q=>Math.abs(x-q.x)<a+q.a&&Math.abs(y-q.y)<b+(q.b||b))){c.restore();return}
      boxes.push({x,y,a})
      c.beginPath();c.roundRect(-w/2,-10,w,20,7);c.fillStyle='#02171ec2';c.fill()
      c.fillStyle=ink;c.fillText(text,0,.2);c.restore()
    }
    Bay.wells.forEach((p,i)=>tag(p.x,p.y-2.65,p.name+(s.hab.active===i?' · 供能':''),s.hab.active===i?'#d2fff1':'#aec3c7'))
    tag(Bay.warm.x,Bay.warm.y-2.5,'暖浅滩','#ffd29d')
    tag(Bay.cool.x,Bay.cool.y+2.5,'背光湾','#abd5ff')
  }
  function stream(c,k,tm,zoom){
    if(abs(k)<.014)return
    c.save();c.lineCap='round'
    for(let j=0;j<60;j++){
      const x=2.7+(j%10)*4.75,y=2.2+Math.floor(j/10)*5.4
      const v=Bay.field(x,y,k),d=Math.hypot(v.x,v.y)
      if(d<.018)continue
      c.save();c.translate(x,y);c.rotate(Math.atan2(v.y,v.x))
      const l=1.4+4*d,phase=((tm*.38+j*.63)%1)*2-1
      c.globalAlpha=(1-phase*phase)*Math.min(.75,.24+2*d)
      c.beginPath();c.moveTo(-l/2+phase,0);c.lineTo(l/2+phase,0)
      c.moveTo(l/2+phase-.22,-.13);c.lineTo(l/2+phase,0);c.lineTo(l/2+phase-.22,.13)
      stroke(c,'#acedf4',.05/Math.sqrt(zoom));c.restore()
    }
    c.restore()
  }
  function probes(c,s,pose){
    const p=s.cell.signal
    if(!s.cell.alive||!p?.probes)return
    c.save();c.translate(...p.origin);c.setLineDash([.10,.12])
    dot(c,0,0,2.4,null,'#defcf558',.034)
    c.setLineDash([])
    for(const [dx,dy,meal,f,T,light,touch,wall] of p.probes){
      const ink=touch>.05?'#cfacff':wall>.045?'#ffffff':f>.1?'#f784ca':light>.04?'#ffdf79':T>1.08?'#ff985f':T<.92?'#79beff':'#72f5ad'
      dot(c,dx*2.4,dy*2.4,.105+Math.min(.12,.008*meal),ink,'#08242d',.035)
    }
    c.beginPath();c.moveTo(0,0);c.lineTo(4.2*cos(p.target),4.2*sin(p.target));stroke(c,'#dcfff1af',.04)
    c.restore()
  }
  function create(make){
    const bg=water(make),f=make(48,32),fc=f.getContext('2d'),im=fc.createImageData(48,32)
    const extra=make(48,32),ec=extra.getContext('2d'),nut=ec.createImageData(48,32)
    let last=null,sites=[],specks=[],relief=null,mask=-1
    function refresh(pix){
      if(last===pix)return
      last=pix;sites=[];specks=[]
      for(let i=0;i<1536;i++){
        const v=pix[i],dt=((v&255)-49)/48,meal=(v>>>8)&127,rep=(v>>>15)&127
        const x=i%48+.5,y=Math.floor(i/48)+.5
        const stock=Math.min(1,((v>>>23&63)+meal)/18)
        nut.data[4*i]=67;nut.data[4*i+1]=248;nut.data[4*i+2]=147;nut.data[4*i+3]=Math.round(180*stock**1.6)
        if(v&4194304)sites.push([x,y])
        const warm=Math.max(dt,0),cold=Math.max(0,-dt)
        const a=warm*1.6+cold*1.6+meal*.087+rep*.087
        if(a>0){
          im.data[4*i]=(warm*410+cold*48+meal*4.4+rep*20)/a
          im.data[4*i+1]=(warm*140+cold*208+meal*22+rep*4)/a
          im.data[4*i+2]=(warm*59+cold*407+meal*13+rep*17)/a
        }
        im.data[4*i+3]=a<.053?0:Math.min(175,a*125)
        for(let n=0;n<2;n++){
          const total=n?rep:meal
          if(total)for(let j=0;j<Math.min(5,Math.ceil(total/2));j++){
            const k=i*7+j+n*34
            specks.push([x+.39*sin(k*3.57),y+.38*cos(k*1.97),n,k,total])
          }
        }
      }
      fc.putImageData(im,0,0);ec.putImageData(nut,0,0)
    }
    function draw(c,w,h,s,pose,zoom,tm,opts={}){
      const u=Math.max(w/48,h/32,Math.min(w/48,h/32)*zoom)
      const ox=Math.max(0,Math.min(48-w/u,pose.x-w/(2*u)))
      const oy=Math.max(0,Math.min(32-h/u,pose.y-h/(2*u)))
      refresh(s.pix)
      c.save();c.setTransform(u,0,0,u,-ox*u,-oy*u)
      c.imageSmoothingEnabled=true
      c.drawImage(bg,0,0,48,32)
      const newMask=s.hab.mask+':'+JSON.stringify(s.hab.extra)
      if(mask!==newMask){relief=terrain(make,s.hab);mask=newMask}
      c.drawImage(relief,0,0,48,32)
      const tags=[]
      for(const p of s.life?.patches||[]){
        const ink=({acid:'#ff9c73',alkali:'#a8abff',fresh:'#75d9fc',salt:'#ffafe0'})[p.k]
        c.save();c.globalAlpha=Math.max(0,1-(s.t-p.t)/1800)
        glow(c,p.x,p.y,7.2,ink+'98',ink+'45')
        dot(c,p.x,p.y,2.65+.2*sin(tm*3),null,ink+'aa',.067)
        const a=1.18,b=.62
        if(Math.hypot(pose.x-p.x,pose.y-p.y)<2.7||tags.some(t=>Math.abs(t.x-p.x)<a*2&&Math.abs(t.y-p.y)<b*2)){c.restore();continue}
        tags.push({x:p.x,y:p.y,a,b})
        c.fillStyle='#efffff';c.font='bold .78px sans-serif';c.textAlign='center';c.fillText(({acid:'酸',alkali:'碱',salt:'高渗',fresh:'低渗'})[p.k],p.x,p.y+.32)
        c.restore()
      }
      if(opts.foodMap)c.drawImage(extra,0,0,48,32)
      if(opts.stream)stream(c,s.hab.k,tm,zoom)
      fountains(c,s,tm)
      c.fillStyle='rgba(51,135,133,'+(.073*s.day)+')';c.fillRect(0,0,48,32)
      if(opts.sites)for(const [x,y] of sites)dot(c,x,y,.098,'#ffda7166','#ffdc80bc',.014)
      for(const [x,y,r,t] of cloud){
        const px=x+sin(tm*.13+t)*.63,py=y+cos(tm*.2+t)*.4
        const rad=.025+.087*r**2
        dot(c,px,py,rad,r>.92?'#91edda26':'#a0e4da61',r>.92?'#affeeb5b':null,.017)
      }
      c.drawImage(f,0,0,48,32)
      for(const [x,y,n,k,total] of specks){
        const q=.046+.006*Math.min(total,9)
        dot(c,x+.077*sin(k+tm*.93),y+.08*cos(k+tm),q,n?'#fd8fd7de':'#97ffc4ef')
      }
      for(const a of s.pulses){
        const t=(s.t-a.t)/a.d
        c.save();c.globalAlpha=(1-t)**.55
        if(a.k==='light'){
          glow(c,a.x,a.y,4.7+a.v*.75,'#fffacfec','#ffcf5473')
          dot(c,a.x,a.y,2.4+a.v*.38,null,'#ffe49888',.033)
        }else for(let j=0;j<3;j++)dot(c,a.x,a.y,.17+(t+j*.24)*(a.v+1.35),null,'#dfdeffab',.035)
        c.restore()
      }
      if(s.cue){
        const q=s.cue,t=(s.t-q.t)/80,ink=q.id?'#ffbe60':'#63e9ff'
        c.save();c.translate(q.x,q.y);c.globalAlpha=Math.min(1,(1-t)*4)
        glow(c,0,0,2.75,ink+'47',ink+'17')
        dot(c,0,0,.12,ink)
        dot(c,0,0,.59+.07*sin(4*TAU*t),null,ink,.048)
        if(q.id)dot(c,0,0,.78+.07*sin(4*TAU*t),null,ink,.035)
        for(let j=0;j<2;j++){
          const v=(2*t+.5*j)%1
          c.save();c.globalAlpha*=1-v;c.rotate(v*.52);c.setLineDash([.3,.12])
          dot(c,0,0,.9+1.8*v,null,ink,.048);c.restore()
        }
        c.restore()
      }
      if(typeof HandUI!=='undefined')HandUI.paint(c,s,false,opts.handCursor)
      if(opts.trail){
        const tr=s.trail
        for(let i=0;i<tr.length-1;i++){
          const [x,y]=tr[i]
          c.beginPath();c.moveTo(x,y);c.lineTo(...tr[i+1]);stroke(c,'rgba(144,228,211,'+(.35*(i+1)/tr.length)+')',.042/Math.sqrt(zoom))
          if(i%3===1)dot(c,x,y,.058/Math.sqrt(zoom),'#a5edda60')
        }
      }
      for(const a of s.markers){
        const t=(s.t-a.t)/95
        if(t<1){c.save();c.globalAlpha=(1-t)*.84;dot(c,a.x,a.y,.55+t*(2+a.v),null,Slide.colors[a.k],.045/Math.sqrt(zoom));c.restore()}
      }
      if(opts.labels&&zoom<1.3)labels(c,s,u,opts.width,pose,tags)
      c.save();c.translate(pose.x,pose.y);c.rotate(pose.a)
      if(s.cell.alive)organism(c,s.cell,tm)
      else {
        const dt=s.t-s.cell.deadAt
        c.globalAlpha=Math.max(0,1-dt/155)
        for(const [f,t,r] of grains){const [x,y]=edge(t,0,f+dt/59);dot(c,x,y,r*.1,'#b5edcf9e')}
      }
      c.restore()
      if(opts.sensors)probes(c,s,pose)
      if(opts.pointer){
        const {x,y,color,level}=opts.pointer
        c.save();c.globalAlpha=.52;c.setLineDash([.16,.14]);dot(c,x,y,1.65+level*.39,null,color,.043/sqrt(zoom))
        c.restore();dot(c,x,y,.09,color)
      }
      c.restore()
      return {u,ox,oy}
    }
    return {draw}
  }
  return {create}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=Microscope
