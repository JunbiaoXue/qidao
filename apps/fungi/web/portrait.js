/* A pair of opposing observation plates. The right-hand tracing is
   available only after this individual actually reached the dispersal stage.
   Before that, the second half shows a plain side view. */
(function(root){
 'use strict';
 const {SporePress:P,Grove:G,Gill}=root,{surface}=P,{min,max,abs,floor,ceil,round}=Math;
 const serif='"Songti SC","STSong","Noto Serif CJK SC",serif',numeral='Baskerville,"Times New Roman",serif';
 const pad=n=>String(n).padStart(2,'0');
 function paper(f,h,cam,night=false,opt={}){
   const print=h>=f.burst,age=(h-f.begin)/f.span,name=G.names[f.k],g=Gill.anatomy(f,age);
   const single=!!(print&&opt.single),w=single?2100:2688,H=single?2400:1860;
   const dest=surface(w,H),c=dest.getContext('2d');
   const {text:ink,label:umber}=P.style(night),ochre=night?'#f4c87e':'#975629',rust=night?'#ef946f':'#ad4227';
   function label(title,x,y,size=34,color=ink,weight=500,align='left',limit=w-196,font=serif){
     c.fillStyle=color;c.textAlign=align;c.font=weight+' '+size+'px '+font;
     c.fillText(title,x,y,limit)
   }
   function rule(x,y,end,color=ink+'6f',weight=1.7){
     c.fillStyle=color;c.fillRect(x,y,end-x,weight)
   }
   function stamp(x,y){
     c.save();c.translate(x,y);c.rotate(-.037);c.fillStyle=rust;
     c.beginPath();c.roundRect(0,0,59,102,9);c.fill();
     c.lineWidth=1.32;c.strokeStyle='#ffefca';c.beginPath();c.roundRect(5,5,49,92,6);c.stroke();
     label('栖',29,44,33,'#ffefd7',700,'center',44);label('島',29,85,35,'#ffefd7',700,'center',44);
     c.restore()
   }
   function printSide(x,y,s){
     const imprint=Gill.anatomy(f,.62);
     const field=P.rub(imprint,s),im=P.stain(field,imprint,h,night);
     P.rose(c,x,y,s*.5,im,cam.angle,night);im.width=im.height=1
   }
   function render(x,y,w,h,settings){
     const artist=root.Prism.create(),mist=root.Mist.create(),im=surface(w,h),ctx=im.getContext('2d');
     const mesh=Gill.sculpt(g,true);
     try{
       mist.air(ctx,g,settings);artist.draw(ctx,mesh,settings,true);mist.glass(ctx,g,settings,artist);
       c.drawImage(im,x,y)
     }finally{artist.dispose();mist.dispose();im.width=im.height=1}
   }
   const code=pad(f.log)+' / '+pad(f.id);
   const top='栖 岛　　林 下 手 记　　 ／ 　　菌 落';
   const caption='朽木 '+pad(f.log)+'　·　小伞 '+pad(f.id)+'　　'+G.clock(h);
   const reading=G.clock(f.begin)+' 探出木面　／　'+(h-f.begin)+' 小时后　'+Gill.acts(age);
   P.fiber(c,w,H,night,f.seed);
   rule(102,86,w-102,ink+'bb',2);
   label(top,102,156,33,umber,600);
   label(caption,w-102,156,33,ink,530,'right');
   if(single){
     printSide(w*.5,H*.475,1710);
     label(name+'的孢子印',100,2167,71,ink,620);
     label(g.segments+' 道菌褶　·　'+reading,105,2242,32,ink,470);
     label('栖岛模拟　 /　 形态与颜色为示意',w-202,2242,27,umber,400,'right');
     stamp(w-165,2147);rule(102,2300,w-102,ink+'aa');
     return dest
   }
   stamp(101,227);
   label(name+'的小伞',196,317,92,ink,650);
   label('第 '+f.log+' 块朽木上的第 '+f.id+' 朵　／　'+reading,760,310,34,ink,510,'left',1350);
   label('No.  '+code,w-104,317,62,umber,470,'right',400,numeral);
   const edge=103,view=1248,upper=394;
   render(edge,upper,view,1090,{...cam,samples:1.42});
   rule(edge,1520,edge+view);
   label('Ⅰ　'+(cam.elevation<-.34?'仰看菌褶':cam.elevation>.56?'伞顶':'侧影'),edge,1590,44,ink,650);
   label(name+'　／　'+Gill.acts(age),edge+view,1588,33,umber,600,'right');
   if(print)printSide(1975,938,1034);
   else render(1415,upper,1170,1090,{...cam,px:0,py:0,zoom:1,elevation:cam.elevation<-.25?.22:-.86});
   rule(1415,1520,w-edge);
   label('Ⅱ　'+(print?'孢子印':cam.elevation<-.25?'伞缘':'伞下'),1415,1590,44,ink,650);
   label(g.segments+' 道菌褶',w-edge,1588,33,umber,600,'right');
   label('从同一处菌丝分出的这一簇，已记录到 '+f.siblings+' 朵小伞。',edge,1660,32,ink,470);
   label(print?'沿每一道菌褶的曲线投下色点，留下这朵伞的纹路。':'此时还没有散孢，先把小伞的两个侧面并排收下。',1415,1660,32,ink,470);
   rule(102,1713,w-102,ink+'aa');
   label('林下观察　／　栖岛模拟时间　　形态、颜色与漂落轨迹为示意',103,1784,29,umber,520);
   label('F I E L D    N O T E S      •      Q I D A O',w-104,1786,27,ink,440,'right',870,numeral);
   return dest
 }
 root.FoldPortrait={paper}
})(globalThis);
