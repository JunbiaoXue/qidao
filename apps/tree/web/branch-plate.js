/* A selected still and three independent crops from this same visit. */
'use strict';
window.ResidentPrint=function(scene,report,t,focus){
  const {surface}=Twig;
  const {d,source,sentence}=report;
  const paper=surface(2440,1596),c=paper.getContext('2d');
  c.scale(2,2);c.fillStyle='#f9f5e8';c.fillRect(0,0,1220,798);
  const ink='#173930',umber='#864222',serif='"Songti SC","Source Han Serif SC","Noto Serif CJK SC",serif';
  function label(text,x,y,size,weight=400,face=serif,color=ink,align='left',max=1150){
    c.fillStyle=color;c.font=weight+' '+size+'px '+face;c.textAlign=align;c.fillText(text,x,y,max)
  }
  function rule(y){
    c.fillStyle='#a1a691';c.fillRect(54,y,1112,.84)
  }
  function still(x,y,w,h,time,aim){
    const im=surface(w*2,h*2);
    scene.paint(im.getContext('2d'),time,aim);
    c.drawImage(im,x,y,w,h);
    im.width=im.height=1
  }
  rule(39);
  label('栖 岛　/　一 木　　枝 头 手 镜',54,73,17,700,serif,umber);
  label(source,1166,73,18,500,serif,ink,'right',620);
  label(d.title,51,135,43,650,serif);
  label(d.name,1166,134,25,580,serif,ink,'right');
  still(54,171,811,490,t,focus);
  d.steps.forEach(([name,time,aim],i)=>{
    const y=171+i*168;
    still(891,y,275,117,time,aim);
    label('0'+(i+1)+'  /  '+name,891,y+144,17,600,serif,umber);
    label(time.toFixed(2)+' s',1166,y+144,16,400,'Georgia,serif',ink,'right')
  });
  label('主画面　'+t.toFixed(2)+' s　　'+sentence,54,701,20,500,serif,ink,'left',1054);
  rule(729);
  label(report.at?'日期与枝条取自生长历。来访动作与形态为示意。':'图鉴示意　·　不计入来访记录',54,764,15,440,serif,'#566956');
  label('枝头图版　/　0'+d.section,1166,764,16,520,serif,umber,'right');
  return paper
};
