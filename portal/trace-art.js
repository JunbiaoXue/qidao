/* Field drawings for a single simulated firefly. The bright dots below
 * are positions at phase crossings, not samples of a luminous trail. */
globalThis.QiTraceArt=(()=>{
  'use strict';
  const A=QiAfterglow,S=QiSwarm;
  const {sin,cos,PI,min,max,hypot}=Math,tau=2*PI;
  const serif='"Songti SC","Noto Serif CJK SC","Source Han Serif CN",Georgia,serif';
  const sans='"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
  const mono='"Avenir Next",ui-monospace,"SF Mono",monospace';
  const gold='#ffe79b',mint='#95f3db',navy='#0b2f35',ink='#183f3b';
  const pad=n=>String(n).padStart(2,'0');
  function surface(w,h){
    const el=document.createElement('canvas');el.width=w;el.height=h;return el
  }
  const type=(c,str,x,y,size,color,weight=500,face=sans,align='left',m=4000)=>{
    c.fillStyle=color;c.textAlign=align;c.textBaseline='alphabetic';
    c.font=weight+' '+size+'px '+face;c.fillText(str,x,y,m)
  };
  const disc=(c,x,y,r,color)=>{
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
  };
  const line=(c,x,y,u,v,color,w=1)=>{
    c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
  };
  function halo(c,x,y,r,color,opacity=1){
    const a=c.createRadialGradient(x,y,0,x,y,r);
    a.addColorStop(0,color+'ff');a.addColorStop(.11,color+'97');
    a.addColorStop(.376,color+'3c');a.addColorStop(1,color+'00');
    c.save();c.globalAlpha*=opacity;c.fillStyle=a;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
  }
  function reticle(c,x,y,r,color='#fff8d1'){
    c.save();c.lineCap='round';c.lineWidth=max(1.3,r*.102);
    c.shadowBlur=r*.255;c.shadowColor='#061f27';c.strokeStyle=color;
    c.beginPath();
    for(let i=0;i<4;i++){
      const d=i*PI/2;
      c.moveTo(x+r*cos(d+.262),y+r*sin(d+.262));c.arc(x,y,r,d+.262,d+1.31)
    }
    c.stroke();c.restore()
  }
  function marker(c,fly,ratio=1,label=true){
    const {width:w,height:h}=c.canvas,r=max(12.5*ratio,(w+h)*.012);
    const x=fly.x*w,y=fly.y*h;
    const side=x<w*.52?1:-1;
    // A rim in the lens separates the warm point from moonlit water.
    const v=fly.level;
    c.save();
    const shade=c.createRadialGradient(x,y,r*.12,x,y,r*.94);
    shade.addColorStop(0,'#071a2080');shade.addColorStop(.58,'#061e2465');shade.addColorStop(1,'#0c212800');
    disc(c,x,y,r,shade);
    if(v>.012){
      halo(c,x,y,r*1.22,gold,Math.pow(v,.68));
      disc(c,x,y,r*(.057+.175*v**.57),'#ffd886');
      disc(c,x,y,r*(.029+.116*v**.57),'#fffee6')
    }else disc(c,x,y,r*.105,'#214043');
    c.restore();
    reticle(c,x,y,r);
    if(!label)return;
    const dir=y/h>.475?-1:1;
    c.save();c.lineWidth=max(1,ratio);c.strokeStyle='#fff5c1ca';c.shadowBlur=5*ratio;c.shadowColor='#051524';
    c.beginPath();c.moveTo(x+r*.856*side,y+dir*r*.856);c.lineTo(x+r*2*side,y+dir*r*2);
    c.lineTo(x+side*r*2.462,y+dir*r*2);c.stroke();
    type(c,pad(fly.id%48+1),x+side*r*2.68,y+dir*r*2+.31*r,max(11.3*ratio,r*.83),'#fff6d8',650,mono,side>0?'left':'right');
    c.restore()
  }
  function focus(c,scene,id){
    const {width:w,height:h}=c.canvas;
    const x=scene.flies[id].x*w,y=scene.flies[id].y*h;
    const g=c.createRadialGradient(x,y,0,x,y,.65*max(w,h));
    g.addColorStop(0,'#03152300');g.addColorStop(.19,'#0315230e');g.addColorStop(1,'#03152350');
    c.fillStyle=g;c.fillRect(0,0,w,h)
  }
  function trail(c,model,id,elapsed){
    const {width:w,height:h}=c.canvas;
    const first=max(elapsed-5,0),last=elapsed;
    c.save();c.globalCompositeOperation='screen';c.lineCap='round';
    let prior;
    for(let j=0;j<=36;j++){
      const t=first+(last-first)*j/36,f=S.flight(model.flies[id],model.start/S.FPS+t);
      if(prior)line(c,prior.x*w,prior.y*h,f.x*w,f.y*h,'#ffe7a8'+Math.floor(5+141*j/36).toString(16).padStart(2,'0'),1+w*.0013);
      prior=f
    }
    c.restore()
  }
  // A single affine transform for the illustrated plate and hit testing.
  // Positions retain their side, trajectory and relative distances in the
  // original 16:9 bay. The crop never follows the playhead.
  function layout(model,id,w,h){
    let x0=1,x1=0,y0=1,y1=0;
    const course=[];
    for(let i=0;i<=model.steps;i+=3){
      const {x,y}=S.flight(model.flies[id],(model.start+i)/S.FPS);
      x0=min(x,x0);x1=max(x,x1);y0=min(y,y0);y1=max(y,y1);
      course.push([x,y])
    }
    const sx=16/9,scale=min(w*.81/(sx*(x1-x0)||1),h*.57/(y1-y0||1));
    const project=(x,y)=>[w*.5+scale*(x-(x1+x0)*.5)*sx,h*.531+scale*(y-(y1+y0)*.5)];
    const marks=A.points(S,model,id).map(p=>{
      const [x,y]=project(p.x,p.y);
      return {s:p.s,x,y,z:p.z}
    });
    return {project,marks,course:course.map(p=>project(...p))}
  }
  function chart(c,layout,zero=-1,scale=1,scene){
    const {width:w,height:h}=c.canvas,{course,marks}=layout;
    c.save();
    const fade=c.createLinearGradient(0,0,w,h);
    fade.addColorStop(0,'#071e30');fade.addColorStop(.55,'#0c3841');fade.addColorStop(1,'#061e2b');
    c.fillStyle=fade;c.fillRect(0,0,w,h);
    if(scene){
      c.globalAlpha=.18;c.drawImage(scene,0,0,w,h);c.globalAlpha=1;
      const shade=c.createLinearGradient(0,0,0,h);
      shade.addColorStop(0,'#02142065');shade.addColorStop(.41,'#092d33bd');shade.addColorStop(1,'#0719220c');
      c.fillStyle=shade;c.fillRect(0,0,w,h)
    }
    const u=scale;
    for(let i=0;i<=12;i++){
      const x=w*(.059+i*.882/12);line(c,x,h*.162,x,h*.818,'#96cff019',1);
      line(c,x,h*.141,x,h*.149,'#ade6ee8c',1.2*u);
    }
    for(let i=0;i<=6;i++){
      const y=h*(.161+.654*i/6);
      line(c,w*.059,y,w*.941,y,'#b4e7f41c',1);line(c,w*.045,y,w*.052,y,'#ade6ee8c',1.2*u)
    }
    const rng=S.dice(1727);
    for(let i=0;i<216;i++){
      disc(c,rng()*w,rng()*h,(.28+rng()*.61)*u,rng()>.27?'#fffcd44f':'#94ffe496')
    }
    c.globalCompositeOperation='screen';c.lineCap='round';c.lineJoin='round';
    c.strokeStyle='#98dcdc34';c.lineWidth=max(1.2,u*.89);c.beginPath();
    for(const [x,y] of course)c.lineTo(x,y);
    c.stroke();
    for(const p of marks){
      const r=(.92+.71*p.z)*u;
      const color=zero>0&&p.s>=zero?'#56fdd9':'#ffe18a';
      halo(c,p.x,p.y,r*6.27,color,.71);
      disc(c,p.x,p.y,r*1.25,color+'d7')
    }
    c.restore()
  }
  function onChart(c,layout,scene,id,elapsed,zero=-1,scale=1){
    const {project,marks,course}=layout,a=scene.flies[id];
    const p=project(a.x,a.y),u=scale;
    const i=marks.findLastIndex(x=>x.s<=elapsed+1e-7);
    c.save();
    const color=zero>0&&elapsed>=zero?mint:gold;
    for(let j=max(0,i-5);j<=i;j++){
      const m=marks[j];
      c.globalAlpha=.88-.132*(i-j);
      halo(c,m.x,m.y,10*u,color,.84);disc(c,m.x,m.y,2.16*u,'#fffbe9')
    }
    c.globalAlpha=1;
    reticle(c,...p,13.5*u);
    disc(c,...p,4*u,'#06242a');disc(c,...p,2.72*u,color);
    c.restore()
  }
  function nearest(layout,x,y,range){
    let best=null;
    for(const p of layout.marks){
      const gap=hypot(p.x-x,p.y-y);
      if(gap<range){range=gap;best=p}
    }
    return best
  }
  // Bin all recorded model steps. A narrow spike cannot fall between
  // columns even on a small screen. Heights refer to the whole bay.
  function histogram(c,model,end,zero=-1){
    const {width:w,height:h}=c.canvas;
    c.clearRect(0,0,w,h);
    const n=max(27,Math.floor(w/(h*.059))),dx=w/n;
    const q=end/model.seconds;
    for(let i=0;i<n;i++){
      const a=Math.floor(i*model.steps/n),b=Math.floor((i+1)*model.steps/n);
      let high=0,mid=0;
      for(let j=a;j<=b;j++){
        const v=model.lights[j];high=max(high,v);mid+=v
      }
      mid/=b-a+1;
      const size=(.075+.789*high/A.count)*h;
      const k=zero>0&&i/n*model.seconds>=zero;
      const color=k?mint:gold;
      c.fillStyle=i/n<=q?color:'#92bec2a2';
      c.globalAlpha=.391+.687*mid/A.count;
      c.fillRect(dx*i,h*.935-size,dx*.65,size);
    }
    c.globalAlpha=1;
    if(zero>0){
      line(c,w*zero/model.seconds,0,w*zero/model.seconds,h,'#bffbe4cb',max(1,h*.023))
    }
  }
  function duration(s){
    const v=Math.round(s),n=Math.floor(v/60);
    return n?(n+' 分钟'+(v%60?' '+(v%60)+' 秒':'')):(Math.round(s*10)/10)+' 秒'
  }
  function summary(rows,id){
    const f=rows[0],g=rows[1],p=f.scene.flies[id],q=g.scene.flies[id];
    const a=f.m.lit,b=g.m.lit;
    const old=p.level>A.lit,newer=q.level>A.lit;
    if(old&&newer&&a===1&&b>1)return '第一张留影里，整片湾只有它亮着。第二张里，亮着的 '+b+' 只萤火虫中又有它。';
    if(old&&newer&&b===1&&a>1)return '第一张里，它和另外 '+(a-1)+' 只一起亮着。到第二张，只有它还在发光。';
    if(old&&newer)return '两次留影都拍到了它的亮光。点「光迹」，可以看看它一路飞过的地方。';
    if(!old&&!newer)return '两次留影都没拍到它发亮。沿着光迹走，看看这段时间里它闪了几次。';
    if(old)return '第一张里，它在发光。拍第二张时，它恰好没有发光。';
    return '第一张里，它没有发光。第二张里，它是湾里亮起的 '+b+' 只萤火虫之一。'
  }

  function card(rows,model,id,year,title){
    const W=1720,H=2416,m=95,w=W-m*2;
    const sheet=surface(W,H),c=sheet.getContext('2d');
    const elapsed=year?A.elapsed(rows,model,A.midnight(year)):-1;
    const a=rows[0].stamp,b=rows[1].stamp;
    const d=A.date(a).replaceAll('-','.'),e=A.date(b).replaceAll('-','.');
    const mark=year?A.clock(a)+'  —  '+A.clock(b):d+'    '+A.clock(a)+'  —  '+A.clock(b);
    const count=model.peaks[id].length,first=rows[0].scene;
    const left=surface(1478,840),right=surface(1478,840),g=QiMarsh.create();
    function shot(surface,q){
      const scene=surface.getContext('2d');
      g.paint(scene,q.scene,{plain:true});marker(scene,q.scene.flies[id],2.36,false)
    }
    try{shot(left,rows[0]);shot(right,rows[1])}finally{g.dispose()}
    const sky=surface(w,901),s=sky.getContext('2d');
    const outline=layout(model,id,w,sky.height);
    chart(s,outline,elapsed,2.08,left);
    type(s,A.name(id)+'　·　闪光位置',66,79,31,'#e2efd7',550);
    type(s,mark,w-66,80,29,'#c7e8e5',460,mono,'right');
    if(year){
      disc(s,81,835,9,gold);disc(s,314,835,9,mint);
      type(s,'零点以前',102,844,25,gold);type(s,'零点以后',335,844,25,mint);
    }else{
      disc(s,81,835,9,gold);type(s,'闪光峰值',108,844,25,gold)
    }
    type(s,'一点，一次闪光的峰值',w-66,844,25,'#bedada',410,sans,'right');
    const insect=surface(546,523);
    const brightest={...first.flies[id],level:1};
    QiLamp.paint(insect.getContext('2d'),brightest,first.t,true);
    c.fillStyle='#f5efdc';c.fillRect(0,0,W,H);
    const rnd=S.dice(6912);
    for(let i=0;i<54000;i++){
      c.fillStyle=rnd()>.5?'#95684313':'#fffdf454';
      c.fillRect(rnd()*W,rnd()*H,rnd()*3.62,.62+rnd()*.94)
    }
    const muted='#507167',red='#ab4d2e';
    const station=title+'　　/　　第 '+first.night+' 夜';
    line(c,m,80,W-m,80,ink,3);
    type(c,'栖 岛　·　自 然 观 察 站',m,146,28,ink,650,sans,'left',665);
    type(c,'发光记录   /   '+A.name(id),W-m,146,27,muted,570,sans,'right');
    type(c,year?'零点的萤火':'一只萤火虫的光迹',m-6,291,100,ink,680,serif,'left',1090);
    type(c,station,m,370,32,muted,580,sans,'left',762);
    type(c,d===e?d:d+'   —   '+e,W-m,370,32,red,520,mono,'right',693);
    // Fine double rule echoes the engraving on a pocket watch.
    c.strokeStyle=red;c.lineWidth=3;c.beginPath();c.arc(W-208,244,69,0,tau);c.stroke();
    c.lineWidth=1.8;c.beginPath();c.arc(W-208,244,61,0,tau);c.stroke();
    for(let j=0;j<12;j++){
      const x=cos(tau*j/12),y=sin(tau*j/12);
      line(c,W-208+x*51,244+y*51,W-208+x*61,244+y*61,red,2.4)
    }
    c.save();c.translate(W-208,244);c.rotate(-.164);
    type(c,pad(id%48+1),0,19,58,red,650,serif,'center');c.restore();
    c.drawImage(sky,m,416);
    c.save();c.beginPath();c.rect(m,1317,w,352);c.clip();
    c.drawImage(insect,42,1281,444,426);c.restore();
    type(c,duration(model.seconds)+'里',509,1440,43,ink,530,serif);
    type(c,'它闪了',509,1562,54,ink,580,serif);
    type(c,String(count),701,1572,113,red,520,serif,'left',235);
    type(c,'次',709+min(c.measureText(String(count)).width,235),1562,54,ink,580,serif);
    line(c,1072,1382,1072,1598,'#9aa797',2);
    type(c,'同一片水面',1129,1446,30,muted,610);
    type(c,'最多有 '+model.lights[model.crest]+' 只同时发亮',1129,1510,33,ink,560,sans,'left',490);
    type(c,'约 '+A.clock(A.at(rows,model,model.crest/S.FPS)),1129,1576,33,red,510,mono);
    line(c,m,1651,W-m,1651,'#98a594',1.8);
    const y=1695;
    for(const [j,im] of [left,right].entries()){
      const x=m+j*791;
      const caption=year?(j?'元日留影':'岁末留影'):(j?'后一张':'前一张');
      const r=rows[j];
      c.drawImage(im,x,y,739,420);
      type(c,caption,x,y+65+420,31,ink,590);
      type(c,A.clock(r.stamp),x+168,y+65+420,31,muted,420,mono);
      type(c,r.m.lit+' 只发亮',x+739,y+65+420,30,ink,560,sans,'right');
    }
    line(c,m,2248,W-m,2248,ink,2);
    type(c,'下方两张为模拟留影。光迹与统计据同一夜的模型复演。',m,2319,26,muted,450,sans,'left',1087);
    type(c,'芦苇湾　/　上海时间',W-m,2319,26,muted,510,sans,'right');
    return sheet
  }
  return {surface,focus,marker,trail,layout,chart,onChart,nearest,histogram,duration,summary,card}
})();
