/* Normalized pen paths so printing, narrow screens and retina displays can
   use exactly the same marks. No pointer coordinates are sent until save. */
window.QiInk=(()=>{
  'use strict';
  const colors=['#ffe075','#fffdf3','#ff7658','#6cf4ce','#112e34'];
  const labels=['藤黄','象牙白','朱红','薄荷','墨绿'];
  const tools=['铅笔','箭头','圈选','荧光笔'];
  const lines={
    pencil:'M4 20l1-4L17 4q1-1 2 0l1 1q1 1 0 2L8 19l-4 1M15 6l3 3M12 20h8',
    point:'M5 19 19 5M6 5h13v13',oval:'M19 6C12 2 2 9 3 15S18 22 21 12Q22 6 12 5',
    dye:'M4 20l2-4 4 3-6 1M6 14l2-3 8-8 5 5-8 8-3 1zM9 11l4 4M15 20h6',
    undo:'M4 5v7h7M5 11q6-8 13-2 3 3 2 9',redo:'M20 5v7h-7M19 11Q13 3 6 9 3 12 4 18',
    trash:'M3 6h18m-13 0V3h8v3M5 6l1 15h12l1-15m-9 4v7m4-7v7',
    fold:'M6 3h12v18l-6-4-6 4zM9 9h6m-3-3v6',note:'M12 5C8 3 5 3 2 4v15q5-2 10 1 5-3 10-1V4q-5-1-10 1v15',
    refresh:'M4 10a8 8 0 1 1 1 6M4 4v6h6',lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
    pdf:'M5 3h9l5 5v5M13 3v6h6M5 3v18h5M17 13v8m-4-4 4 4 4-4',back:'M19 12H4l6-6m-6 6 6 6',
    page:'M4 3h10l5 5v13H4z M13 3v6h6M8 13h7M8 17h5',
    check:'M4 13l5 5L20 6',right:'M5 12h14m-6-6 6 6-6 6',
    close:'M6 6l12 12M6 18 18 6',find:'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0'
  };
  function icon(key,size=18){
    const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
    for(const [k,v]of Object.entries({viewBox:'0 0 24 24',width:size,height:size,fill:'none',stroke:'currentColor',
      'stroke-width':1.75,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))svg.setAttribute(k,v);
    p.setAttribute('d',lines[key]);svg.append(p);return svg
  }
  function mark(c,path){
    const [tool,tone,x,y,u,v]=path;
    c.save();
    c.lineCap='round';c.lineJoin='round';c.strokeStyle=colors[tone];
    c.lineWidth=tool===3?39:tool===2?5.4:6.6;
    if(tool===3)c.globalAlpha=.37;
    else{
      c.shadowBlur=3;c.shadowOffsetY=1.3;
      c.shadowColor=tone===4?'#f6f2c983':'#142021b3'
    }
    c.beginPath();
    if(tool===1){
      c.moveTo(x,y);c.lineTo(u,v);
      const a=Math.atan2(v-y,u-x),r=Math.min(38,.4*Math.hypot(u-x,v-y));
      for(const b of [a+.5,a-.5]){c.moveTo(u,v);c.lineTo(u-r*Math.cos(b),v-r*Math.sin(b))}
    }else if(tool===2){
      const rx=Math.max(4,Math.abs(u-x)/2),ry=Math.max(4,Math.abs(v-y)/2);
      c.ellipse((x+u)/2,(y+v)/2,rx,ry,0,0,Math.PI*2);
    }else{
      c.moveTo(x,y);
      for(let j=4;j<path.length-2;j+=2){
        c.quadraticCurveTo(path[j],path[j+1],(path[j]+path[j+2])/2,(path[j+1]+path[j+3])/2);
      }
      c.lineTo(path.at(-2),path.at(-1));
    }
    c.stroke();c.restore()
  }
  function draw(c,paths,w=c.canvas.width,h=c.canvas.height){
    c.save();c.scale(w/1600,h/900);
    c.beginPath();c.rect(0,0,1600,900);c.clip();
    for(const path of paths)mark(c,path);
    c.restore()
  }
  function install(layer,bar,initial,bounds,changed,message){
    let paths=initial.slice(),history=[],active=null,down=null,tool=1,ink=0,ticket=0,locked=false;
    const points=()=>paths.reduce((n,p)=>n+(p.length-2)/2,0);
    const picker=(name,key,fn)=>{
      const b=document.createElement('button');
      b.type='button';b.title=name;b.setAttribute('aria-label',name);
      if(key)b.append(icon(key,19));
      b.onclick=fn;bar.append(b);
      return b
    };
    const sep=()=>bar.append(document.createElement('i'));
    const brushes=tools.map((name,j)=>picker(name,['pencil','point','oval','dye'][j],()=>{tool=tool===j?-1:j;sync()}));
    sep();
    const pans=labels.map((name,j)=>{
      const b=picker(name,null,()=>{ink=j;if(tool<0)tool=1;sync()});b.className='nb-swatch';b.style.setProperty('--pigment',colors[j]);
      return b
    });
    sep();
    const undo=picker('撤销','undo',()=>{if(paths.length&&!active){history.push(paths.pop());apply()}});
    const redo=picker('重做','redo',()=>{if(history.length&&!active){paths.push(history.pop());apply()}});
    function sync(){
      brushes.forEach((v,j)=>v.setAttribute('aria-pressed',String(j===tool)));
      pans.forEach((v,j)=>v.setAttribute('aria-pressed',String(j===ink)));
      undo.disabled=!paths.length||!!active;
      redo.disabled=!history.length||!!active;
      layer.classList.toggle('drawing',tool>=0&&!locked);
      layer.setAttribute('aria-label',tool<0?'暂停标注':'标注照片，当前用'+labels[ink]+tools[tool]);
      bar.inert=locked;
    }
    function paint(){
      if(ticket)return;
      ticket=requestAnimationFrame(()=>{
        ticket=0;
        const c=layer.getContext('2d');c.clearRect(0,0,layer.width,layer.height);
        draw(c,active?[...paths,active]:paths);
      })
    }
    function apply(){sync();paint();changed()}
    function point(e){
      const r=layer.getBoundingClientRect();
      const t=(v,n)=>Math.round(Math.max(0,Math.min(n,v)));
      return [t((e.clientX-r.left)*1600/r.width,1600),t((e.clientY-r.top)*900/r.height,900)]
    }
    const warning=()=>message('纸面已经画满，可以撤销几笔再继续。');
    function move(e,last=false){
      if(!active||down!==e.pointerId)return;
      const [x,y]=point(e);
      const dist=Math.hypot(x-active.at(-2),y-active.at(-1));
      if(tool===1||tool===2){active[4]=x;active[5]=y}
      else if(dist>=(last?1:4)){
        if(points()+active.length/2-1>=bounds.points){warning();return}
        active.push(x,y);
      }
      paint()
    }
    function finish(e,cancel=false){
      if(!active||down!==e.pointerId)return;
      if(!cancel)move(e,true);
      const path=active;active=null;down=null;
      if(!cancel&&(path.length>6||Math.hypot(path[2]-path[4],path[3]-path[5])>4)){
        if(paths.length>=bounds.strokes||points()+path.length/2-1>bounds.points)warning();
        else{history=[];paths.push(path)}
      }
      apply()
    }
    layer.onpointerdown=e=>{
      if(active||locked||tool===-1||!e.isPrimary||e.button!==0)return;
      if(paths.length>=bounds.strokes||points()+2>bounds.points){warning();return}
      e.preventDefault();layer.setPointerCapture(e.pointerId);down=e.pointerId;
      const start=point(e);active=[tool,ink,...start,...start];sync()
    };
    layer.onpointermove=moveEvent=>move(moveEvent);
    layer.onpointerup=e=>finish(e);
    layer.onpointercancel=layer.onlostpointercapture=e=>finish(e,true);
    sync();paint();
    return {
      paths:()=>paths.slice(),lock:v=>{locked=v;sync()},
      undo:()=>undo.click(),redo:()=>redo.click(),pending:()=>!!active
    }
  }
  return {colors,tools,labels,draw,install,icon}
})();
