// Reuse the woodland's own profile and turning law for each fold. Its
// scripts normally attach to window. Here they share a private namespace so
// opening the desk cannot change the live album's version of the renderer.
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const base=fileURLToPath(new URL('../../apps/fungi/web/',import.meta.url));
const require=createRequire(import.meta.url);

export const hour=314;
export function collection(){
  const G=require(base+'grove.js');
  const w=G.compute(1,hour);
  const rows=w.caps.slice().sort((a,b)=>a.h+a.delay-b.h-b.delay);
  const living=rows.map((f,index)=>{
    const begin=f.h+f.delay;
    return {id:index+1,k:f.k,seed:f.seed,name:G.names[f.k],scale:f.scale,begin,span:f.span,
      burst:begin+Math.ceil(f.span*.51),age:(hour-begin)/f.span}
  }).filter(f=>f.age>=0&&f.age<1);
  if(living.map(f=>f.id).join()!=='5,6,7,8,9,10')throw Error('Revisit the woodland arrangement.');
  return living
}
// Six slides of one and the same worker. Use just her fields from the
// independent film colony. The site, engine and DAO are never bundled.
export function slides(){
  const frames=require('../burrow/album.cjs')();
  const views=[2,5,7,8,11,12].map(plate=>{
    const {state,label}=frames[plate-1];
    const {hour,month,date}=state;
    const a=state.ants.find(x=>x.id===3);
    if(!a||!a.alive)throw Error('Lost the ant in frame '+plate);
    const {id,stage,size,progress,age,fullness}=a;
    return {plate,hour,month,date,label,id,stage,size,progress,age,fullness}
  });
  if(views.at(-1).hour-views[0].hour!==1200)throw Error('Expected 50 observation days.');
  return views
}
export const woodland={
  name:'woodland',
  setup({onResolve,onLoad}){
    onResolve({filter:/^qidao:slides$/},()=>({path:'album.js',namespace:'film'}));
    onLoad({filter:/.*/,namespace:'film'},()=>({contents:'export default '+JSON.stringify(slides())}));
    onResolve({filter:/^qidao:pressed$/},()=>({path:'leaves.js',namespace:'folio'}));
    onLoad({filter:/.*/,namespace:'folio'},async()=>{
      const leaves=await readFile(new URL('../../apps/tree/web/leaves.js',import.meta.url),'utf8');
      return {contents:`
        const scope={};
        (function(window){${leaves}})(scope);
        export const plan=scope.YimuLeaves.plan;
      `}
    });
    onResolve({filter:/^qidao:woodland$/},()=>({path:'folds.js',namespace:'samples'}));
    onLoad({filter:/.*/,namespace:'samples'},async()=>{
      const [cap,folds]=await Promise.all(['fruit.js','folds.js'].map(f=>readFile(base+f,'utf8')));
      const props=JSON.stringify(collection());
      return {resolveDir:base,contents:`
        import Grove from './grove.js';
        const scope={Grove};
        (function(window,globalThis){
          ${cap}
          ${folds}
        })(scope,scope);
        export const Gill=scope.Gill,hour=${hour},items=${props};
      `}
    })
  }
};
