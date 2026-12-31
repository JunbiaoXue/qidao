/* Six views from one local calendar. The year and all captions come from the
 * same preview that supplies the stops. No image or model data leaves the tab. */
'use strict';
window.YimuPrint=(()=>{
 const W=2400,M=96,G=48,C=1080,H=644,STEP=856;
 const serif='"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",serif';
 const sans='"PingFang SC","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif';
 const roman='Baskerville,"Bodoni 72","Times New Roman",serif';
 const ink='#193d33',faint='#4a5f52',rust='#ad492d';
 const open=(width,height)=>{
   const im=document.createElement('canvas');
   im.width=width;im.height=height;return im
 };
 const names={
   year:'乌桕的第一年',canopy:'乌桕枝头的访客'
 };
 const labelled=(v,key)=>({
   seed:['种子落在岸边','蜡层磨薄的地方，露出了一点黑色。'],
   root:['胚根入土','种皮裂开了。胚根长到 '+Number(v.root.toFixed(2))+' 厘米。'],
   shoot:['幼芽破土','两片子叶已经张开'+(v.leaves?'，真叶也冒了头。':'，还没有长出真叶。')],
   larva:['叶上的缺口','幼虫在第 '+v.perch+' 号枝上取食，枝上还剩 '+(v.branches[v.perch-1]?.n??0)+' 片叶。'],
   red:['叶色渐红','树高 '+v.height+' 厘米。枝头还挂着 '+v.leaves+' 片叶。'],
   winter:['芽留在枝头',v.leaves?'叶柄脱落处留下一道细痕。':'最后一片叶已落。来年，新枝会从芽里伸出。'],
   spring:['新叶满枝','这棵树高 '+(v.height/100).toFixed(2)+' 米，树冠上有 '+v.leaves+' 片叶。'],
   diner:['食叶幼虫','沿着第 '+v.perch+' 号枝的叶缘，可以看见一排缺口。'],
   bee:['访花蜂','树梢开了 '+v.flowers+' 串花。访花蜂落在第 '+v.perch+' 号枝。'],
   pod:['青果','枝上已有 '+v.fruit+' 枚蒴果，果皮仍然是青色的。'],
   bulbul:['白头鹎','白头鹎衔走一粒种子，枝上还剩 '+v.seeds+' 粒。'],
   blackbird:['乌鸫','乌鸫也来吃白籽。枝上还剩 '+v.seeds+' 粒。']
 })[key];
 function title(c,x,y,style,color,t,anchor='left',width=2100){
   c.font=style;c.fillStyle=color;c.textAlign=anchor;c.textBaseline='alphabetic';
   c.fillText(t,x,y,width)
 }
 function line(c,x,y,u,v,col,w=2){
   c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 function seal(c,x,y){
   c.save();c.translate(x,y);c.lineCap='round';c.lineJoin='round';
   c.strokeStyle=rust;c.lineWidth=4;
   c.strokeRect(.5,.5,56,101);
   for(const [x1,y1,x2,y2] of [[10,24,46,24],[10,60,46,60],[28,46,28,92],[27,60,10,85],[29,60,46,85]]){
     line(c,x1,y1,x2,y2,rust,4.7)
   }
   c.restore()
 }
 function ornament(c,adult){
   c.save();c.translate(1838,346);c.rotate(-.088);
   const tip=(x,y,x1,y1,u,v,a,k,j,sign=1)=>{
     c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x1,y1,u,v);
     c.strokeStyle=adult?'#884325':'#776425';c.lineWidth=4.8;c.stroke();
     const art=YimuLeaves.blade(j,7-j%4,adult&&j!==1,j===4,true);
     c.save();c.translate(u,v);c.rotate(a);c.scale(k,k*sign*.83);
     c.drawImage(art.image,-4,-51,110,102);YimuLeaves.glands(c,adult);c.restore()
   };
   c.lineCap='round';
   const {bend}=YimuLeaves.ink(c);
   bend(-91,9,82,-34,191,-148,'#694831',8.2);
   bend(-91,7.9,82,-35.2,193,-150,'#bea04c',2.34);
   tip(-11,-17,10,-93,-11,-156,-2.65,2.02,1,-1);
   tip(51,-43,96,-27,141,-28,.083,2.17,7,1);
   tip(165,-126,207,-184,232,-191,-.277,1.99,5,1);
   tip(106,-79,110,-148,95,-193,-1.92,1.18,2,-1);
   tip(8,-24,-73,-49,-131,-40,3.28,1.63,4,-1);
   c.restore()
 }
 function header(c,mode,year,h){
   const adult=mode==='canopy';
   c.fillStyle='#f7f4e9';c.fillRect(0,0,W,h);
   seal(c,M+3,74);
   title(c,M+101,108,'500 35px '+sans,ink,'栖 岛   自 然 观 察 站');
   title(c,M+101,168,'italic 44px '+roman,faint,'Triadica sebifera');
   title(c,M-3,329,'600 118px '+serif,ink,names[mode]);
   ornament(c,adult);
   line(c,M,386,W-M,386,'#506450',2);
   line(c,M,h-136,W-M,h-136,'#738067',2);
   title(c,M,h-62,'500 34px '+sans,ink,year+' 年    /    '+(adult?'成年四季':'种子的第一年')+'    ·    估算气候下的独立推演');
   title(c,W-M,h-62,'34px '+sans,faint,'枝、叶与来访者依据推演记录绘制，姿态及细部为示意。','right')
 }
 function panel(c,v,row,i,image,alone){
   const x=M+(i%2)*(C+G),y=430+Math.floor(i/2)*STEP,width=alone?2*C+G:C;
   const u=({spring:.517,red:.517,larva:.484,diner:.438,bee:.455,blackbird:.48,bulbul:.48})[row.key]||.433;
   const zoom=({larva:1.16,diner:1.52,bee:1.57,pod:1.68,winter:1.58})[row.key]||1;
   const yFocus=({larva:.411,diner:.399,bee:.43,pod:.447,winter:.411})[row.key]||.5;
   const scale=Math.max(width/image.width,H/image.height)*zoom;
   const a=Math.min(0,Math.max(width-image.width*scale,width*.5-u*image.width*scale));
   c.save();c.beginPath();c.rect(x,y,width,H);c.clip();
   const b0=Math.min(0,Math.max(H-image.height*scale,H*.5-yFocus*image.height*scale));
   c.imageSmoothingQuality='high';c.drawImage(image,x+a,y+b0,image.width*scale,image.height*scale);
   c.restore();
   c.strokeStyle='#17352624';c.lineWidth=2;c.strokeRect(x+1,y+1,width-2,H-2);
   const [heading,detail]=labelled(v,row.key);
   const b=y+H;
   title(c,x,b+72,'italic 51px '+roman,rust,'0'+(i+1));
   line(c,x+81,b+35,x+81,b+72,'#9a8f6f',2);
   title(c,x+108,b+72,'600 52px '+serif,ink,heading);
   title(c,x+width,b+68,'500 39px '+sans,faint,row.label,'right');
   title(c,x,b+135,'36px '+sans,faint,detail,'left',width)
 }
 async function sheet(first,mode,rows,progress=async()=>true){
   if(!rows.length||rows.length>6||!names[mode])throw Error('Empty calendar');
   const w=structuredClone(first),year=Yimu.cal(first.createdMs+first.tick*3600000).y;
   const height=430+Math.ceil(rows.length/2)*STEP+142,im=open(W,height);
   const ctx=im.getContext('2d',{alpha:false}),exposure=open(1960,820),p=window.YimuPaint;
   header(ctx,mode,year,height);
   for(const [i,row] of rows.entries()){
     if(!await progress(i,rows.length))return null;
     const tick=first.tick+24*row.day;
     if(tick<w.tick)throw Error('Calendar dates must increase');
     Yimu.advance(w,tick-w.tick,null);
     const v=Yimu.view(w);
     if(Yimu.cal(v.at).date!==row.date)throw Error('Outdated calendar');
     const bg=p.sky(p.season(v),p.night(v));
     p.draw(exposure.getContext('2d'),v,row.angle,row.branch,v.climate,bg);
     panel(ctx,v,row,i,exposure,i===rows.length-1&&i%2===0)
   }
   exposure.width=exposure.height=1;
   return {image:im,name:'一木-'+names[mode]+'-'+year+'年推演'}
 }
 return {sheet,names}
})();
