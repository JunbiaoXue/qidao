'use strict';
{
 const $=s=>document.querySelector(s);
 const menu=$('#shot'),scrub=$('#frame'),frame=$('figure'),meter=$('output'),foot=$('footer');
 const save=$('#save'),stop=$('#stop'),exportAll=$('#render');
 const preview=$('#start'),multi=!!window.showDirectoryPicker&&!!crypto.randomUUID;
 const pad=(n,d=2)=>String(n).padStart(d,'0');
 const file=(s,n)=>pad(s.i)+'-'+pad(n,4)+'.jpg';
 const name=s=>pad(s.i+1)+'　'+book[s.plate-1].label;
 const notes=[
   '试着从第 0 帧慢慢移动。镜头从虚处落到蚁后的复眼上。',
   '蚁后封住了入口。离第一枚卵出现，还有三个多昼夜。',
   '巢里有了两枚卵。右边这枚是三号。触角会从它上面扫过。',
   '靠近三号。它比二号晚了十五个小时来到这里。',
   '八枚卵挤在一起，三号只有一端露在外面。',
   '三号先孵化了。二号还要再等二十七个小时。',
   '看三号怎样蜷起身体。旁边那枚浅色的茧里是七号。',
   '只隔了十六个小时，三号也结茧了。',
   '八枚茧中，三号在下层。镜头往后退，蚁后慢慢出现在画面里。',
   '刚羽化的三号有一双黑眼睛，身体还有些透光。',
   '沿用上一个镜头的位置。三十小时过去，三号的体色加深了。',
   '三号第一次接手照料幼体。它正在巢里活动。',
   '慢慢移动滑块，跟着三号的脚尖，看哪几只脚同时着地。',
   '三号第一次出巢，九小时后带着蚜虫蜜露回来了。',
   '两副口器之间，蜜露被轻轻拉长。',
   '三号从卵到工蚁，已经五十天了。蚁后身旁又添了三枚卵。'
 ];
 const hint=multi?'导出全部镜头会在所选文件夹内新建目录，写入 2,658 张 JPEG。请预留至少 12 GB 空间。':'可逐帧保存。要批量导出，请在支持目录选择的桌面浏览器打开。';
 const message=t=>{foot.textContent=t};
 const error=e=>message(e.name==='AbortError'?'已取消。':e.message+'　请检查剩余空间与 WebGL 2 支持。');
 let shot,H,focus,canvas,active=false;
 for(const s of shots)menu.add(new Option(name(s),s.i));
 exportAll.hidden=!multi;
 function lock(v){
   pause();preview.disabled=save.disabled=menu.disabled=scrub.disabled=v;
   stop.hidden=!v||!active;stop.disabled=false;exportAll.hidden=v||!multi
 }
 function clear(){
   if(H){H.dispose();H.renderer.forceContextLoss();H=null}
   frame.replaceChildren()
 }
 function select(s){
   clear();shot=s;menu.value=String(s.i);
   const stage=book[s.plate-1];
   canvas=document.createElement('canvas');frame.append(canvas);
   H=QiBurrow.create(canvas,{...stage,share:stage.lens==='share'});
   if(canvas.getContext('webgl2').isContextLost())throw Error('WebGL 2');
   focus=position(H,QiBurrow.cameras(H,stage.state),s);
   scrub.min=s.a;scrub.max=s.b-1;
   $('#note').textContent=notes[s.i]
 }
 function display(n,width=1280){
   if(canvas.width!==width)H.size(width,width*9/16);
   scrub.value=n;focus(n);
   meter.textContent=(n/25).toFixed(2)+' 秒　·　帧 '+pad(n,4);
   scrub.setAttribute('aria-valuetext',name(shot)+'，第 '+n+' 帧')
 }
 let raf=0;
 function pause(){
   cancelAnimationFrame(raf);raf=0;
   preview.setAttribute('aria-pressed','false');preview.textContent='预演镜头'
 }
 preview.onclick=()=>{
   if(raf)return pause();
   const t=performance.now(),from=Number(scrub.value)>=shot.b-1?shot.a:Number(scrub.value);
   function play(now){
     const n=Math.min(shot.b-1,from+Math.max(0,Math.floor((now-t)/40)));
     try{if(n!==Number(scrub.value))display(n)}
     catch(e){pause();error(e);return}
     if(n===shot.b-1)pause();else raf=requestAnimationFrame(play)
   }
   preview.textContent='暂停预演';preview.setAttribute('aria-pressed','true');raf=requestAnimationFrame(play)
 };
 function open(s,n=s.first){
   pause();
   try{select(s);display(n);preview.disabled=save.disabled=false;message(hint)}
   catch(e){error(e);preview.disabled=save.disabled=true}
 }
 menu.onchange=()=>open(shots[Number(menu.value)]);
 scrub.oninput=()=>{pause();try{if(H)display(Number(scrub.value))}catch(e){error(e)}};
 function expose(n){
   display(n,3840);
   return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
     if(blob?.size&&blob.type==='image/jpeg')resolve(blob);
     else reject(Error('图像编码失败'))
   },'image/jpeg',.991))
 }
 save.onclick=async()=>{
   lock(true);
   try{
     const n=Number(scrub.value),pic=await expose(n);
     const link=document.createElement('a');link.href=URL.createObjectURL(pic);link.download=file(shot,n);
     link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
   }catch(e){error(e)}
   finally{lock(false);scrub.oninput()}
 };
 stop.onclick=()=>{active=false;stop.disabled=true};
 exportAll.onclick=async()=>{
   const home=shot,here=Number(scrub.value);
   active=true;lock(true);
   let done=0,info;
   try{
     const parent=await window.showDirectoryPicker({mode:'readwrite'});
     if(!active)return;
     const label='burrow-'+crypto.randomUUID();
     const out=await parent.getDirectoryHandle(label,{create:true});
     for await(const entry of out.keys())throw Error('目标目录不为空，已停止');
     const total=shots.reduce((sum,s)=>sum+s.b-s.a,0);
     for(const s of shots){
       if(!active)break;
       select(s);
       for(let f=s.a;f<s.b&&active;f++){
         const jpg=await expose(f);
         const fileHandle=await out.getFileHandle(file(s,f),{create:true});
         const stream=await fileHandle.createWritable();
         try{await stream.write(jpg);await stream.close()}
         catch(e){await stream.abort().catch(()=>{});throw e}
         message(name(s)+'　'+(++done)+' / '+total)
       }
     }
     info=(done===total?'完成':'已停止')+'　已在 '+label+' 中保存 '+done+' 帧。'
   }catch(e){error(e);info=foot.textContent}
   finally{
     active=false;lock(false);open(home,here);
     if(info)message(info)
   }
 };
 addEventListener('pagehide',e=>{pause();if(!e.persisted){active=false;clear()}});
 // Start after the initial rack focus. The slider can return to frame zero.
 open(shots[0],113)
}
