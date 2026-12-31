/* Bridge between the canvas and the disposable 3D leaf. No network
 * requests apart from the lazy, same-origin rendering bundle. */
'use strict';
window.TreeBough=(()=>{
 const key=b=>b.branch+'.'+(b.index+1);
 function locate(blades,x,y){
   // Invert the same four canvas transforms, in reverse painter's order.
   // The outline also cuts through the nibbled areas of a damaged leaf.
   if(!blades)return null;
   for(let i=blades.length-1;i>=0;i--){
     const b=blades[i],dx=(x-b.x)*b.side/b.m,dy=(y-b.y)/b.m;
     const c=Math.cos(b.r),s=Math.sin(b.r),along=dx*c+dy*s;
     if(!(along>=0&&along<=100))continue;
     const across=(dy*c-dx*s)/b.q;
     if(Math.abs(across)>82)continue;
     const {margin}=window.YimuLeaves.plan(b.shape,b.scar);
     if(across>=margin(along,-1)&&across<=margin(along,1))return b
   }
   return null
 }
 function roster(v,blades,branch,choice){
   const living=new Map(v?.branches?.filter(b=>!b.off).map(o=>[o.i,o.n]));
   const first=choice?key(choice):'';
   const order=(o)=>key(o)===first?6:o.branch===branch&&o.bitten?5:
     o.branch===branch?4:o.bitten?3:o.scar?2:1;
   return [...(blades||[])].reverse().filter(o=>o.index>=0&&o.index<living.get(o.branch))
    .sort((a,b)=>order(b)-order(a)).slice(0,12)
    .map(({branch,index,shape,tone,red,scar,bitten})=>({branch,index,shape,tone,red,scar,bitten}))
 }
 function reconstruct(v,branch=0){
   if(!v?.branches?.length||!v.branches.some(o=>o.n&&!o.off))return [];
   const work=document.createElement('canvas');work.width=490;work.height=205;
   try{
     return window.YimuPaint.draw(work.getContext('2d'),v,branch?'close':'tree',branch,v.climate,null).blades||[]
   }finally{work.width=work.height=1}
 }
 function capture({view,marks,mode,branch=0,choice=null,lens,lamp,specimen}){
   const use=marks?.blades?.length&&(!branch||marks.blades.some(b=>b.branch===branch));
   const art=use?marks.blades:reconstruct(view,branch);
   const blades=roster(view,art,branch,choice);
   const date=view?.at?window.Yimu.cal(view.at).date.replaceAll('-','.'):null;
   const noLeaf=view?.branches?.some(b=>b.n&&!b.off)?'这幅画面里没有可取的真叶。':
     view?.stage==='tree'?'这时枝头没有真叶。':'这时还没有展开的真叶。';
   return {mode,blades,date,lens,lamp,specimen:choice?key(choice):specimen,noLeaf}
 }
 let pending,active;
 function load(){
   if(window.YimuBough)return Promise.resolve(window.YimuBough);
   if(!pending)pending=new Promise((resolve,reject)=>{
     const script=document.createElement('script');
     const fail=()=>{script.remove();pending=null;reject(Error('Bough unavailable'))};
     script.src='bough.js';
     script.onerror=fail;
     script.onload=()=>window.YimuBough?resolve(window.YimuBough):fail();
     document.head.append(script)
   });
   return pending
 }
 function open(opts,onReturn){
   const modal=document.getElementById('leafRoom');
   if(active||modal.open)return;
   const context={};active=context;
   let cleanup;
   const wait=document.createElement('div');
   wait.className='prepareLeaf';
   const head=document.createElement('h2'),note=document.createElement('p');
   head.textContent='一叶之间';note.textContent='正在打开微距镜头…';note.setAttribute('role','status');
   const leave=document.createElement('button');
   function exit(){if(modal.open)modal.close()}
   leave.type='button';leave.textContent='返回一木';leave.onclick=exit;
   wait.append(head,note,leave);modal.replaceChildren(wait);
   modal.addEventListener('close',()=>{
     if(active!==context)return;
     active=null;cleanup?.();modal.replaceChildren();onReturn?.()
   },{once:true});
   modal.showModal();
   load().then(api=>{
     if(modal.open&&context===active)cleanup=api.open(modal,{...opts,exit})
   }).catch(()=>{
     if(!modal.open||context!==active)return;
     modal.replaceChildren(wait);
     note.textContent='暂时无法载入镜头。可以返回一木，稍后再试。'
   })
 }
 return {open,locate,capture,roster}
})();
