/* Render the observation again at print resolution, from the selected
   sample and its local camera settings. No screen capture or account fields. */
(function(root){
'use strict'
function draw(desk,frame,opt){
 const cv=document.createElement('canvas')
 cv.width=2400;cv.height=1600
 const c=cv.getContext('2d'),UI=root.FinderPanel,{s}=frame
 const artist=desk.create(),fly=s.fly,point=desk.points[opt.point]
 const ink=fly?'#ffda9e':'#aeffdf',paper=fly?'#131f13':'#06242b',hair=ink+'64'
 const song='"Songti SC","STSong","Noto Serif CJK SC",serif',sans='"PingFang SC","Microsoft YaHei",sans-serif'
 function line(x,y,x1,y1){
  c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.strokeStyle=hair;c.lineWidth=1.2;c.stroke()
 }
 function print(txt,x,y,font,tint='#fff9e7',align='left',max=2060){
  c.textBaseline='middle';c.font=font;c.fillStyle=tint;c.textAlign=align;c.fillText(txt,x,y,max)
 }
 try{
  const v=artist.draw(c,frame,{...opt,margin:[187,98,318,98],steady:true})
  if(!v.macro&&opt.resource)root.FinderField?.mark(c,v,opt.resource,2)
  if(v.macro&&opt.labels){
   const coords=UI.layout(desk.points,frame,v,2)
   coords.forEach((a,i)=>{
    UI.lead(c,a,2,'#fffcdf')
    const label=desk.points[i].name,w=54+label.length*30
    c.beginPath();c.roundRect(a.tx-w/2,a.ty-30,w,60,29)
    c.fillStyle=paper+'f5';c.fill();c.strokeStyle=ink+'af';c.lineWidth=1.2;c.stroke()
    print(label,a.tx,a.ty+1,'500 29px '+sans,'#f1fff8','center')
   })
  }
  c.fillStyle=paper+'fe';c.fillRect(0,0,2400,155);c.fillRect(0,1321,2400,279)
  line(0,155,2400,155);line(0,1320,2400,1320)
  const phase=s.slotName+'   /   '+(opt.film?'片刻回看':'取景记录')
  print('栖 岛    /    '+[...opt.name].join(' '),93,78,'600 44px '+song,ink,'left',365)
  print(phase,475,79,'29px '+sans)
  print(s.clock+'    ·    第 '+s.t.toLocaleString('zh-CN')+' 步',2304,78,'30px '+sans,'#f6ffe8','right')
  const field=!v.macro&&opt.resource,detail=field?[field.value,field.distance]:desk.describe(frame,point?.id)
  print(desk.caption+'    ·    '+(point?.name||field?.title||desk.station),93,1403,'600 61px '+song)
  print((fly?'F-01':'P-'+String(s.serial).padStart(2,'0'))+'     /     '+desk.lights[opt.light].name+'     /     '+detail.filter(Boolean).join('    ·    '),2305,1406,'32px '+sans,ink,'right',1230)
  line(93,1467,2305,1467)
  const phrase=point?.tip||s.reason||s.detail||s.label||desk.station
  print(phrase.replace(/[。，]$/u,'')+'。　'+desk.note,93,1520,'27px '+sans,'#d9e9dc','left',2210)
  return cv
 }finally{artist.destroy()}
}
root.FinderPlate={draw}
})(globalThis)
