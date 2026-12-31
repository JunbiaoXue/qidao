/* Client-side plates and print sheets. No photographs or personal writing
   are sent to a conversion service. Pages are processed sequentially. */
(build=>{
  // The keeper's desk shares this compositor, including in its standalone
  // edition, without requiring the portal's notebook or installing globals.
  if(typeof module!=='undefined'&&module.exports)module.exports=build({}).volume;
  else window.QiPress=build(QiBinding)
})(binding=>{
  'use strict';
  const {serif,sans,tags,cover,badge}=binding;
  const W=1200,H=1697,edge=90,w=W-edge*2;
  const printGreen='#154c41',ink='#183e36',muted='#536a60',rule='#c8c8ae',paper='#faf7eb';
  const words=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh',{granularity:'grapheme'}):null;
  const glyphs=s=>words?Array.from(words.segment(s),g=>g.segment):Array.from(s);
  function wrap(c,s,width){
    const lines=[];
    for(const p of s.split('\n')){
      let line='',x=0;
      for(const ch of glyphs(p)){
        const advance=c.measureText(ch).width;
        if(line&&x+advance>width&&!/^[，、。！？；：」』）】…,.!?]/u.test(ch)){
          const move=/[（「《【『]$/u.test(line)?line.slice(-1):'';
          if(move)line=line.slice(0,-1);
          lines.push(line);line=move;x=c.measureText(move).width;
        }
        line+=ch;x+=advance;
      }
      lines.push(line)
    }
    return lines
  }
  function surface(w,h){
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;return canvas
  }
  function date(t){return QiFilm.iso(t).replaceAll('-','.')}
  function heading(item,name){
    const angle=QiFilm.angles[item.app]?.find(([key])=>key===item.perspective)?.[1]||'留影';
    return name+'   /   '+angle
  }
  function time(item,frame){return frame.m.checkpoint||item.stamp}
  function title(item,frame){return item.title||QiFilm.describe(item.app,frame.m).title}
  function image(c,photo,item,x,y,width){
    c.save();c.translate(x,y);
    const height=width*9/16;
    c.drawImage(photo,0,0,width,height);
    QiInk.draw(c,item.strokes,width,height);
    c.restore()
  }
  function card({item,frame},name,photo){
    const sheet=surface(1920,1374),c=sheet.getContext('2d');
    c.fillStyle=paper;c.fillRect(0,0,sheet.width,sheet.height);
    image(c,photo,item,48,48,1824);
    c.fillStyle=printGreen;c.font='500 31px '+sans;
    c.fillText('栖 岛     ·     '+heading(item,name)+'     '+QiFilm.label(time(item,frame)),58,1152,1540);
    c.fillStyle=ink;c.font='bold 56px '+serif;
    c.fillText(title(item,frame),55,1237,1570);
    c.fillStyle=muted;c.font='32px '+sans;
    c.fillText(QiLetters.readings(item.app,frame.m).map(([k,v])=>k+'  '+v).join('     ·     '),58,1311,1580);
    if(item.tag){c.save();c.translate(1754,1225);c.rotate(-.16);badge(c,item.tag,0,0,181);c.restore()}
    else QiFilm.stamp(c,1754,1225,85,'#a8472e');
    return sheet
  }
  function* sheets({item,frame},name,photo,number,page=1,width=1800) {
    const note=title(item,frame),stamp=time(item,frame);
    const chart=surface(10,10),measure=chart.getContext('2d');
    measure.font='600 46px '+serif;
    const lines=wrap(measure,note,w-154);
    measure.font='29px '+serif;
    const body=item.body?wrap(measure,item.body,w-25):[];
    let pos=0,cont=0;
    while(!cont||pos<body.length){
      const sheet=surface(width,Math.round(width*Math.SQRT2)),c=sheet.getContext('2d'),layers=[];
      c.fillStyle=paper;c.fillRect(0,0,sheet.width,sheet.height);c.scale(width/W,sheet.height/H);
      function write(text,x,y,size,color,font=sans,weight=400,max=w,align='left'){
        if(!text)return;
        c.fillStyle=color;c.font=weight+' '+size+'px '+font;
        const width=Math.min(c.measureText(text).width,max);
        if(align==='right')x-=width;
        c.fillText(text,x,y,max);layers.push({text,x,y,size,width})
      }
      function line(y,x=edge,to=W-edge,color=rule,weight=1.2){
        c.strokeStyle=color;c.lineWidth=weight;c.beginPath();c.moveTo(x,y);c.lineTo(to,y);c.stroke()
      }
      const n=String(number).padStart(2,'0');
      write('栖 岛    /    自 然 手 记',edge,100,23,printGreen,sans,600);
      write(heading(item,name)+'      '+QiFilm.label(stamp),W-edge,100,23,muted,sans,500,700,'right');
      line(131,edge,W-edge,printGreen,2);
      let y=212;
      for(const s of lines){write(s,edge,y,46,ink,serif,600,w-140);y+=61}
      if(item.tag){
        c.save();c.translate(1047,214);c.rotate(-.105);badge(c,item.tag,0,0,117);c.restore();
        layers.push({text:tags[item.tag],x:1016,y:242,size:19,width:56})
      }else{QiFilm.stamp(c,1047,214,56,'#a54a34')}
      if(!cont){
        y+=22;image(c,photo,item,edge,y,w);y+=w*9/16;
        const facts=QiLetters.readings(item.app,frame.m);
        const each=w/facts.length;
        facts.forEach(([k,v],j)=>{
          write(k,edge+each*j,y+55,22,muted,sans,400,each-14);
          write(v,edge+each*j,y+104,30,ink,serif,600,each-19)
        });
        y+=137;line(y);
      }
      y+=58;
      write(cont?'手 记   /   续 '+cont:'手 记',edge,y,23,printGreen,sans,600);
      if(item.created)write('写于 '+date(item.created),W-edge,y,20,muted,sans,400,254,'right');
      y+=65;
      for(;y<=1514;y+=49){
        if(pos<body.length)write(body[pos++],edge+5,y,29,ink,serif,400,w-8);
        line(y+15,edge,W-edge,'#dedbcc',1.1);
      }
      line(1557);
      write('留影 '+n+'   ·   '+QiFilm.describe(item.app,frame.m).clock,edge,1611,21,muted,sans,400,735);
      write('模拟观察     /     '+String(page++).padStart(2,'0'),W-edge,1611,21,muted,sans,400,270,'right');
      yield {sheet,layers};
      cont++
    }
  }
  // Every visible line also has a searchable Unicode layer. The blank Type 3
  // glyphs carry only text metrics. The actual fonts and illustrations are
  // rasterized together so the printed page matches the browser.
  function volume(stock){
    const card=stock==='postcard';
    const [pageWidth,pageHeight]=card?[432,288]:[420,594];
    const [viewWidth,viewHeight]=card?[3000,2000]:[W,H];
    const pageSize=pageWidth+' '+pageHeight;
    const encoder=new TextEncoder(),chunks=[],offset=[0],kids=[],fonts=[];
    let length=0,sequence=2;
    const put=part=>{if(typeof part==='string')part=encoder.encode(part);chunks.push(part);length+=part.size??part.byteLength};
    const allocate=()=>++sequence;
    const begin=n=>{offset[n]=length;put(n+' 0 obj\n')};
    const end=()=>put('\nendobj\n');
    const object=(n,body)=>{begin(n);put(body);end()};
    const stream=(n,header,data)=>{
      if(typeof data==='string')data=encoder.encode(data);
      begin(n);put('<<'+header+' /Length '+(data.size??data.byteLength)+' >>\nstream\n');
      put(data);put('\nendstream');end()
    };
    const hex=n=>n.toString(16).padStart(2,'0');
    const code=s=>s.split('').map(c=>c.charCodeAt(0).toString(16).padStart(4,'0')).join('');
    const numbers=n=>String(+n.toFixed(3));
    const lookup=new Map();
    function assign(ch){
      if(lookup.has(ch))return lookup.get(ch);
      if(!fonts.length||fonts.at(-1).list.length>=250)fonts.push({id:allocate(),cmap:allocate(),list:[],key:'F'+fonts.length});
      const font=fonts.at(-1),n=font.list.push(ch);
      const data={font,id:hex(n)};lookup.set(ch,data);return data
    }
    function typeset(layers,used){
      let result='';
      const scale=pageWidth/viewWidth;
      for(const {text,x,y,size,width}of layers){
        const letters=Array.from(text);
        if(!letters.length||!width)continue;
        const dx=scale*width/letters.length,dy=size*scale;
        result+='BT 3 Tr '+numbers(dx)+' 0 0 '+numbers(dy)+' '+numbers(x*scale)+' '+numbers(pageHeight*(1-y/viewHeight))+' Tm\n';
        let current=null,run='';
        const flush=()=>{if(run)result+='/'+current.key+' 1 Tf <'+run+'> Tj\n';run=''};
        for(const ch of letters){
          const {font,id}=assign(ch);used.add(font);
          if(font!==current){flush();current=font}
          run+=id;
        }
        flush();result+='ET\n'
      }
      return result
    }
    function resources(){
      const empty=allocate();stream(empty,'','1000 0 d0\n');
      for(const {id,cmap,list,key}of fonts){
        let map='/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Qi'+key+' def\n/CMapType 2 def\n1 begincodespacerange\n<00> <ff>\nendcodespacerange\n';
        for(let i=0;i<list.length;i+=90){
          const part=list.slice(i,i+90);
          map+=part.length+' beginbfchar\n';
          part.forEach((ch,j)=>{map+='<'+hex(i+j+1)+'> <'+code(ch)+'>\n'});map+='endbfchar\n'
        }
        map+='endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend';
        stream(cmap,'',map);
        const names=list.map((_,j)=>'/n'+(j+1));
        object(id,'<< /Type /Font /Subtype /Type3 /FontBBox [0 -200 1000 800] /FontMatrix [.001 0 0 .001 0 0] '+
          '/CharProcs << '+names.map(k=>k+' '+empty+' 0 R').join(' ')+' >> /Resources << >> '+
          '/Encoding << /Type /Encoding /Differences [1 '+names.join(' ')+'] >> /FirstChar 1 /LastChar '+list.length+
          ' /Widths ['+'1000 '.repeat(list.length)+'] /ToUnicode '+cmap+' 0 R >>')
      }
    }
    put('%PDF-1.7\n%\u00e2\u00e3\u00cf\u00d3\n');
    async function add(sheet,layers=[]){
      const jpeg=await new Promise(resolve=>sheet.toBlob(resolve,'image/jpeg',.94));
      if(!jpeg)throw Error('image');
      if(length+jpeg.size>236*1024*1024)throw Error('large');
      const pic=allocate(),contents=allocate(),page=allocate(),used=new Set();
      stream(pic,' /Type /XObject /Subtype /Image /Width '+sheet.width+' /Height '+sheet.height+
        ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode',jpeg);
      stream(contents,'','q '+pageWidth+' 0 0 '+pageHeight+' 0 0 cm /P Do Q\n'+typeset(layers,used));
      const refs=[...used].map(f=>'/'+f.key+' '+f.id+' 0 R').join(' ');
      object(page,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pageSize+'] /Resources << /XObject << /P '+
        pic+' 0 R >> /Font << '+refs+' >> >> /Contents '+contents+' 0 R >>');
      kids.push(page+' 0 R')
    }
    function finish(){
      resources();
      object(1,'<< /Type /Catalog /Pages 2 0 R /Lang (zh-CN) /PageLayout /OneColumn >>');
      object(2,'<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.join(' ')+'] >>');
      const info=allocate();object(info,'<< /Title <feff'+code(card?'栖岛 · 守塔人的明信片':'栖岛 · 自然手记')+'> /Creator (Qidao) >>');
      const index=length;
      put('xref\n0 '+offset.length+'\n0000000000 65535 f \n');
      for(let i=1;i<offset.length;i++)put(String(offset[i]).padStart(10,'0')+' 00000 n \n');
      put('trailer\n<< /Size '+offset.length+' /Root 1 0 R /Info '+info+' 0 R >>\nstartxref\n'+index+'\n%%EOF\n');
      return new Blob(chunks,{type:'application/pdf'})
    }
    return {add,finish}
  }
  async function print(items,names,read,step,signal){
    const stop=()=>signal?.throwIfAborted();
    const queue=items.slice().sort((a,b)=>a.stamp-b.stamp||a.created-b.created);
    if(!queue.length)throw Error('empty');
    const from=date(queue[0].stamp),to=date(queue.at(-1).stamp),span=from===to?from:from+' — '+to;
    const v=volume(),size=queue.length>96?1264:1800;
    let page=1;
    stop();
    const board=cover(size,queue.length,span,false);
    await v.add(board,[{text:'栖岛',x:551,y:186,width:98,size:37},{text:'自然手记',x:336,y:335,width:528,size:108},
      {text:span,x:280,y:1462,width:640,size:39},{text:'收录 '+queue.length+' 则观察',x:460,y:1542,width:280,size:28}]);
    board.width=1;
    for(const [i,meta]of queue.entries()){
      stop();step(i,queue.length);
      const data=await read(meta,signal);
      stop();
      if(meta.revision!==data.item.revision||data.item.retired)throw Error('changed');
      const {item,frame}=data;
      const photo=await QiPlates.still(item.app,frame,1600,900,item.perspective);
      try{
        for(const {sheet,layers}of sheets(data,names[item.app],photo,i+1,page,size)){
          stop();await v.add(sheet,layers);sheet.width=1;page++;
        }
      }finally{photo.close?.()}
    }
    stop();return v.finish()
  }
  return {card,heading,time,title,wrap,sheets,print,volume}
});
