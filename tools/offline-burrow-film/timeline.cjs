'use strict';
const {shots}=require('./shots.js');
const {span}=require('./text.cjs');
const path=require('node:path');
const count=2500,fps=25;
const name=(dir,i,n)=>path.join(dir,String(i).padStart(2,'0')+'-'+String(n).padStart(4,'0')+'.jpg');
const plan=Array.from({length:count},(_,n)=>{
 const plates=shots.filter(s=>n>=s.a&&n<s.b);
 if(plates.length<1||plates.length>2)throw Error('Count '+n);
 const [first,second]=plates;
 if(second&&first.b-second.a!==second.over)throw Error('Overlap '+n);
 const w=second?(n-second.a+.5)/second.over:0;
 return {plates,alpha:w*w*(3-2*w)}
});
const chapters=[';FFMETADATA1','title=三号的五十天','artist=栖岛 · 自然观察站','album=蚁境','comment=蚁境独立模拟 · 画面由三维模型重建'];
span.forEach((s,i)=>chapters.push('[CHAPTER]','TIMEBASE=1/1000','START='+s.first*40,'END='+(span[i+1]?.first??count)*40,'title='+s.name));
const keys=span.map(s=>s.first/fps).join(',');
module.exports={name,plan,keys,count,fps,metadata:chapters.join('\n')+'\n'};
