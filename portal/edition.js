/* 栖岛邮局。Shanghai local time is the postmark, never a world's simulated age.
 * Every slot is a single ten-minute exposure window. A missing frame stays blank. */
globalThis.QiEdition=(()=>{
  'use strict';
  const F=QiFilm, SLOT=600000, HOUR=3600000, PI=Math.PI;
  const slot=stamp=>Math.floor(stamp/SLOT)*SLOT;
  const midnight=year=>Date.UTC(year,0,1)-8*HOUR;
  const stampOf=f=>f.m.checkpoint||f.stamp;
  const digits=n=>('0'+n).slice(-2);
  const faces={ants:'portrait',flybrain:'portrait',ciliate:'portrait',tide:'main',tree:'main',fungi:'portrait',firefly:'main'};
  const suites={
    ants:['#733920','#f9e4bd','黑园蚁'],tree:['#35593e','#f6eee0','乌桕'],
    tide:['#0b4863','#c4e8e1','珊瑚湾'],ciliate:['#204950','#bdded3','草履虫'],
    flybrain:['#63332a','#ffdfc4','果蝇'],fungi:['#684833','#f5ddb2','朽木'],
    firefly:['#284958','#d1e5c9','萤火虫'],lamp:['#a84129','#f4d6a3','栖岛']
  };
  function edition(stamp,year=null,eve=false,pick=stamp){
    const from=year?midnight(year)-(eve?SLOT:0):slot(pick);
    const title=year?(eve?'旧年的最后一班':'新年的第一班'):'岛上的同一刻';
    return {year,eve,title,from,to:Math.min(from+SLOT-1,stamp),
      night:year||F.at(from)<'06:00'||F.at(from)>='18:00',key:year?year+(eve?'/eve':''):String(from)};
  }
  function select(hint,part,env) {
    const {album,stamp}=env;
    const last=album.reduce((v,a)=>Math.max(v,a.end),0)||stamp;
    if(/^([1-9]\d{3})$/.test(hint)&&Number(hint)>=1971){
      const y=Number(hint),step=part==='eve'?SLOT:0;
      if(midnight(y)-step<=stamp)return edition(stamp,y,!!step);
    }
    const pick=/^[1-9]\d{11,12}$/.test(hint)&&Number(hint)<=stamp?Number(hint):last;
    return edition(stamp,null,false,pick);
  }
  function description(id,m) {
    const n=x=>Number(x).toLocaleString('zh-CN');
    switch(id){
      case 'ants':return m.workers?'工蚁 '+n(m.workers)+' 只':m.pupae?'蛹 '+n(m.pupae)+' 枚':
        m.larvae?'幼虫 '+n(m.larvae)+' 只':m.eggs?'卵 '+n(m.eggs)+' 枚':m.stage;
      case 'tree':return m.leaves?n(m.leaves)+' 片叶':m.stageLabel;
      case 'tide':return m.young?'幼鱼 '+n(m.young)+' 尾':m.eggs?'鱼卵 '+n(m.eggs)+' 枚':'常住 '+n(m.fish)+' 个';
      case 'fungi':return m.caps?'蘑菇 '+n(m.caps)+' 朵':n(m.branches)+' 处分枝';
      case 'flybrain':return n(m.spikes)+' 个神经元放电';
      case 'ciliate':return m.zone;
      case 'firefly':return n(m.lit)+' 只正发光';
    }
  }
  const serif='"Songti SC","STSong","Noto Serif CJK SC",serif';
  const ui='"PingFang SC","Hiragino Sans GB","Noto Sans CJK SC",sans-serif';
  const roman='"Baskerville","Times New Roman",serif';
  const mono='"SF Mono","Menlo","Consolas",monospace';
  function surface(w,h){
    const c=document.createElement('canvas');c.width=w;c.height=h;return c;
  }
  function draw(c,font,ink,t,x,y,align='left',max=2000){
    c.textAlign=align;c.fillStyle=ink;c.font=font;c.fillText(t,x,y,max);
  }
  function ring(c,x,y,r,w,ink){
    c.strokeStyle=ink;c.lineWidth=w;
    c.beginPath();c.arc(x,y,r,0,PI*2);c.stroke();
  }
  function band(c,x,y,w,h,ink,k=1) {
    c.lineWidth=1.1;c.strokeStyle=ink;
    for(let j=-4;j<=4;j++){
      c.beginPath();
      for(let t=0;t<=w;t+=1.4){
        const a=k*2*PI*t/w;
        c.lineTo(x+t,y+h*(.34*Math.sin(a+j*.21)+j*.035)+.17*h*Math.cos(4*a+j*.62));
      }
      c.stroke();
    }
  }
  function rosette(c,x,y,r,ink,paper,n) {
    c.save();c.translate(x,y);c.lineWidth=1.08;c.strokeStyle=ink;
    for(let j=0;j<13;j++){
      c.beginPath();
      for(let t=0;t<=720;t++){
        const a=t*PI/360,rad=r*(.756+.15*Math.sin(14*a+j*.39)+.05*Math.cos(28*a+1.3*j));
        c.lineTo(rad*Math.cos(a),rad*Math.sin(a));
      }
      c.stroke();
    }
    c.fillStyle=paper;c.beginPath();c.arc(0,0,.62*r,0,2*PI);c.fill();
    ring(c,0,0,r*.61,2,ink);ring(c,0,0,r*.55,.9,ink);
    draw(c,'bold '+Math.round(.59*r)+'px '+roman,ink,n,0,r*.185,'center',r*.94);
    c.restore();
  }
  // One continuous outline. The arcs are genuine transparent perforations
  // even when the stamp is removed from the album and saved separately.
  function cuts(c){
    c.beginPath();c.moveTo(0,0);
    for(const [x,y,t,steps] of [[0,0,0,36],[864,0,PI/2,27],[864,648,PI,36],[0,648,PI*1.5,27]]){
      c.save();c.translate(x,y);c.rotate(t);
      for(let j=0;j<steps;j++){
        c.lineTo(5+j*24,0);c.arc(12+j*24,0,7,PI,0,true);
      }
      c.lineTo(steps*24,0);c.restore();
    }
    c.closePath();
  }
  function cancel(c,x,y,r,time,color,turn=-.28) {
    c.save();c.translate(x,y);c.rotate(turn);c.scale(r/100,r/100);c.globalAlpha*=.9;
    ring(c,0,0,98,4,color);ring(c,0,0,89,1.8,color);
    c.lineWidth=2.4;c.strokeStyle=color;c.beginPath();
    for(const d of [-1,1]){
      c.moveTo(-84,27*d);c.lineTo(84,27*d);
    }
    c.stroke();
    draw(c,'bold 20px '+ui,color,'栖 岛 邮 局',0,-42,'center');
    draw(c,'bold 23px '+mono,color,F.iso(time).replaceAll('-','.'),0,8,'center',161);
    draw(c,'bold 23px '+mono,color,F.at(time),0,58,'center');
    c.lineWidth=3;
    for(let k=-2;k<=2;k++) {
      c.beginPath();c.moveTo(-109,k*17+5);
      c.bezierCurveTo(-162,k*17+24,-211,k*17-28,-289,k*17-2);c.stroke();
    }
    c.restore();
  }
  const W=864,H=648;
  function printStamp(item,meta,postmark=true) {
    const {id,frame,title,no,view,im}=item;
    const [ink,paper,topic]=suites[id];
    const when=frame?stampOf(frame):meta.time;
    const out=surface(W,H),c=out.getContext('2d');
    cuts(c);c.clip();
    const wash=c.createLinearGradient(0,0,W,H);
    wash.addColorStop(0,'#fffbee');wash.addColorStop(.52,paper);wash.addColorStop(1,'#fff8df');
    c.fillStyle=wash;c.fillRect(0,0,W,H);
    c.lineWidth=2.5;c.strokeStyle=ink;c.strokeRect(20,20,824,608);
    c.lineWidth=1;c.strokeRect(25,25,814,598);
    const iw=800,ih=498;
    c.imageSmoothingQuality='high';c.save();c.beginPath();c.rect(32,32,iw,ih);c.clip();
    const scale=Math.max(iw/im.width,ih/im.height);
    c.drawImage(im,(W-im.width*scale)/2,32+(ih-im.height*scale)/2,im.width*scale,im.height*scale);
    const shade=c.createLinearGradient(32,32,32,530);
    shade.addColorStop(0,'#0d1b3059');shade.addColorStop(.32,'#2a180200');shade.addColorStop(.69,'#152d2300');shade.addColorStop(1,'#060e20ba');
    c.fillStyle=shade;c.fillRect(32,32,iw,ih);
    // Fine, slightly offset lines of a second ink pass in the darker tones.
    c.save();c.globalAlpha=.097;c.fillStyle=paper;
    for(let y=32;y<530;y+=4)c.fillRect(32,y,iw,1);
    c.restore();
    c.shadowColor='#0b1a1ce6';c.shadowBlur=9;c.shadowOffsetY=2;
    const season=String(new Date(when+8*HOUR).getUTCFullYear());
    draw(c,'600 33px '+ui,'#fff8de','栖 岛',59,85);
    draw(c,'bold 23px '+roman,'#fff8de','Q I D A O',60,114);
    draw(c,'bold 44px '+roman,'#fff9db',season,805,88,'right');
    draw(c,'500 26px '+ui,'#fffbea',frame?topic+'  ·  '+(id==='fungi'&&view==='main'?'林下':F.angles[id].find(a=>a[0]===view)?.[1]||'留影'):'栖岛  ·  灯塔湾',59,504);
    draw(c,'600 28px '+mono,'#fffbea',F.short(when).replace('　',' '),805,504,'right');
    c.restore();
    c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(32,32,iw,ih);
    c.strokeStyle='#fffce6a0';c.lineWidth=1;c.strokeRect(37,37,iw-10,ih-10);
    rosette(c,88,577,45,ink,'#fff5da',digits(no));
    draw(c,'bold 51px '+serif,ink,[...title].join(' '),148,594,'left',196);
    c.save();c.globalAlpha=.53;band(c,335,577,172,39,ink,2);c.restore();
    draw(c,'500 34px '+ui,ink,frame?description(id,frame.m):meta.year?(meta.eve?'岁末纪念':'元日纪念'):'木刻插画',805,590,'right',283);
    if(postmark)cancel(c,774,355,102,when,'#fff9e2c9',-.34);
    return out;
  }
  function mark(base,time,where={},tint='linen'){
    const x=Math.min(W-68,Math.max(68,where.x??774));
    const y=Math.min(H-68,Math.max(68,where.y??355));
    const color=({linen:'#fff9e2ea',vermilion:'#bd3023ef',indigo:'#143650f5'})[tint]||'#fff9e2ea';
    const out=surface(W,H),c=out.getContext('2d');c.drawImage(base,0,0);
    c.globalCompositeOperation='source-atop';
    cancel(c,x,y,102,time,color,-.34+(x+y-1129)*.00018);
    return out;
  }
  async function expose(item,meta,angle,postmark) {
    const {id,frame}=item;
    const im=!frame?QiPostage.block(surface(1180,843),meta.night):
      await QiPlates.still(id,frame,1000,623,angle);
    try{return printStamp({...item,im,view:angle},meta,postmark)}
    finally{im.close?.()}
  }
  function sheet(items,meta) {
    const cols=items.length>6?4:items.length>4?3:2;
    const rows=Math.ceil(items.length/cols),gap=48,rim=110;
    const w=cols*W+(cols-1)*gap+2*rim,h=rows*H+(rows-1)*gap+518;
    const out=surface(w,h),c=out.getContext('2d'),gold='#e5c48a',ivory='#ffefd0';
    const warm=!!meta.eve,green=warm?'#361f34':'#0c262e',thread=warm?'#794241':'#285552';
    const ink=c.createLinearGradient(0,0,w*.6,h);
    ink.addColorStop(0,thread);ink.addColorStop(.74,green);ink.addColorStop(1,warm?'#452637':'#112d34');
    c.fillStyle=ink;c.fillRect(0,0,w,h);
    c.fillStyle='#dcc69b07';
    for(let i=0;i<w;i+=5)c.fillRect(i,0,1,h);
    for(let i=0;i<h;i+=4)c.fillRect(0,i,w,1);
    c.save();c.strokeStyle=gold;c.lineWidth=2;
    c.strokeRect(35,35,w-70,h-70);c.lineWidth=.9;c.strokeRect(44,44,w-88,h-88);
    c.globalAlpha=.24;
    for(let n=0;n<3;n++)band(c,0,130+n*.61*w,w,80+240*n,gold,2);
    c.restore();
    c.save();
    c.strokeStyle=gold;c.lineWidth=2.6;
    for(const x of [39,w-39])for(const y of [39,h-39]){
      c.beginPath();c.moveTo(x-20,y);c.lineTo(x+20,y);c.moveTo(x,y-20);c.lineTo(x,y+20);c.stroke();
      ring(c,x,y,12,2,gold);
    }
    c.restore();
    F.stamp(c,183,168,74,gold);
    draw(c,'500 32px '+ui,gold,'栖 岛   ·   自 然 观 察 站',303,121);
    draw(c,'bold 81px '+serif,ivory,meta.title,300,231);
    const date=F.iso(meta.time).replaceAll('-','.');
    draw(c,'bold 90px '+roman,ivory,date+'   '+F.at(meta.time),w-rim,177,'right');
    draw(c,'34px '+ui,gold,'上海时间    /    '+(meta.year?'跨年双联   '+(meta.eve?'I':'II'):'十分钟留影')+'     ·     '+items.length+' 枚',w-rim,235,'right');
    for(let i=0;i<items.length;i++) {
      const item=items[i],last=Math.floor(i/cols)===rows-1,extra=last?(cols*rows-items.length)/2:0;
      const x=rim+((i%cols)+extra)*(W+gap),y=307+Math.floor(i/cols)*(H+gap);
      c.save();c.shadowOffsetY=9;c.shadowOffsetX=1;c.shadowBlur=12;c.shadowColor='#0008';
      c.drawImage(item.canvas,x,y,W,H);c.restore();
    }
    draw(c,'36px '+ui,ivory,'栖 岛 邮 局     /     模拟留影与灯塔插画',rim,h-96);
    if(w>2600)band(c,w*.39,h-107,w*.22,36,'#f4d4999c',4);
    draw(c,'bold 38px '+roman,gold,'Q I D A O      ·      '+date.replaceAll('.','')+'–'+F.at(meta.time).replace(':',''),w-rim,h-96,'right');
    return out;
  }
  const views=(id,frame)=>(F.angles[id]||[]).filter(([k])=>k!=='under'||frame?.m.caps);
  // The header shows the actual collection time. Each illustrated pane carries
  // its own time, including the reef's most recent completed checkpoint.
  function arrange(entries,ed){
    const shots=entries.filter(({id,frame:f})=>Object.hasOwn(faces,id)&&
      Number.isSafeInteger(f?.stamp)&&f.stamp>=ed.from&&f.stamp<=ed.to);
    if(!shots.length)return null;
    const time=Math.min(...shots.map(s=>s.frame.stamp));
    const parts=[{id:'lamp',title:'灯塔'},...shots];
    const items=parts.map((v,i)=>({...v,no:i+1,view:faces[v.id]||'main'}));
    return {items,meta:{...ed,time}};
  }
  function twin(a,b){
    const out=surface(1728,1296),c=out.getContext('2d');
    for(const [n,item] of [a,b].entries()){
      const y=n*648,x=n?64:800;
      c.fillStyle=n?'#143944':'#492936';c.fillRect(0,y,1728,648);
      c.drawImage(item.canvas,x,y+48,736,552);
      const dx=n?893:93;
      const when=item.frame?stampOf(item.frame):item.time;
      draw(c,'500 28px '+ui,'#e9ce99','栖 岛 邮 局     /     '+item.title+'　·　跨年双联',dx,y+135);
      draw(c,'bold 65px '+serif,'#fff2d3',n?'新年的第一班':'旧年的最后一班',dx-4,y+240);
      draw(c,'bold 43px '+mono,'#ffeaca',F.label(when),dx,y+335);
      draw(c,'500 35px '+ui,'#f3dba9',item.frame?description(item.id,item.frame.m):'灯塔湾木刻',dx,y+428);
      band(c,dx,y+530,595,53,'#d8c59896',3);
      F.stamp(c,dx+625,y+406,61,'#ebbd83');
    }
    c.strokeStyle='#dfc480bb';c.lineWidth=2;c.strokeRect(24,24,1680,1248);
    return out;
  }
  return {SLOT,faces,suites,edition,select,arrange,mark,twin,views,stampOf,description,expose,sheet,slot,midnight};
})();
