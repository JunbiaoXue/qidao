import {paths} from '../headland/icons.js';
import {states} from './sun.js';
import {subjects} from './views.js';
import sheet from './plates.webp';
import styles from './print.css';

const shapes={...paths,
  back:'M20 12H4m7-7-7 7 7 7',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
  grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
  up:'M6 15l6-6 6 6',down:'M6 9l6 6 6-6',
  gallery:'M4 16V4h16v12ZM7 20h10M7 12l3-3 3 3 2-2 2 2',
  wind:'M4 8h11c5 0 4-7 0-4M2 12h17c4 0 3 6 0 4m-14 0h6c4 0 3 7-1 4',
  leaf:'M5 19Q2 3 21 3q0 19-16 16ZM3 21 16 8M8 16v-5m3 2h5',
  water:'M12 2C10 7 5 10 5 15a7 7 0 0 0 14 0c0-5-5-8-7-13ZM9 15q0 3 3 3',
  level:'M3 10h18M5 14h14M8 18h8',roll:'M2 7l20 9m-15 2h14M17 4v6l-2.5-2.5M17 10l2.5-2.5',
  clear:'M5 8a8 8 0 1 1-.4 7M3 3v6h6',slow:'M20 11a8 8 0 1 1-2.4-5M12 8v4l3 2M17 3h4v4',
  a:'M9 19h6M5 21h14M3 17q9-9 18 0M9 10a3 3 0 1 1 6 0a3 3 0 1 1-6 0M12 2v1',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2M12 17v.2'
};
export const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+shapes[k]+'"/></svg>';
const button=(k,g,n,t='',prop='')=>'<button type="button" data-act="'+k+'" title="'+n+'" aria-label="'+n+'" '+prop+'>'+
  (g?icon(g):'')+(t?'<span>'+t+'</span>':'')+'</button>';
const group=(name,t,extra='')=>'<div class="glass '+extra+'" role="group" aria-label="'+name+'">'+t+'</div>';
const popup=(k,g,n,t='',extra='')=>button(k,g,n,t,'aria-controls="'+k+'" aria-expanded="false" '+extra);
export const sheetAt=i=>(i%4)*100/3+'% '+Math.floor(i/4)*50+'%';
const start=(a,n,t='')=>'<section class="drawer '+a+'" id="'+a+'" aria-label="'+n+'" hidden><div class="heading"><div><strong>'+n+'</strong>'+t+'</div>'+button('close'+a,'close','收起'+n)+'</div>';
const pics=subjects.map(({i,id,title,label})=>'<button data-act="look-'+id+'" aria-label="'+title+'"><i class="contact" style="background-position:'+sheetAt(i)+'"></i><span><small>'+String(i+1).padStart(2,'0')+'</small> '+label+'</span></button>').join('');
const slider=(name,label,lo,hi)=>'<label><span>'+label+'</span><input type="range" min="'+lo+'" max="'+hi+'" value="0" id="'+name+'" aria-label="'+label+'"><output id="'+name+'Value" for="'+name+'">0°</output></label>';
export function mount(host,opts){
  const root=document.createElement('div');root.className='yimuViewer';
  host.replaceChildren(root);
  const doc=root.attachShadow({mode:'open'});
  const offline=opts.offline;
  const skies=['day','rain','dusk','night'];
  const instruction=offline?'乌桕叶片图鉴 · 离线版':'微距重建 · 不影响树的生长';
  const arrow=offline?'':button('leave','back','回到一木','','class="solo"');
  doc.innerHTML=`
<style>${styles}</style>
<div class="viewer" aria-label="一叶之间" data-busy="true">
 <div class="window" id="window"></div>
 <div class="framing" aria-hidden="true"></div>
 <div id="label" hidden><i></i><span></span></div>
 <div class="controls">
  <div class="origin">
   ${arrow}
   <button data-act="leaves" class="signature" aria-controls="leaves" aria-label="换一片叶子" aria-expanded="false" title="换一片叶子">
    <b>一叶之间</b>${icon('down')}
    <small id="whose"></small>
   </button>
  </div>
  <div class="lights">
   ${group('选择光线',skies.map(k=>button('sky-'+k,k,states[k].name)).join(''),'sky')}
   ${button('cycle','rain','切换光线','','class="solo cycle"')}
   ${button('photo','photo','拍照并下载高清原图','','class="solo"')}
   ${button('hide','eye','隐藏界面 (H)','','class="solo"')}
  </div>
  <div class="caption" aria-live="polite" aria-atomic="true">
   <div class="locator"><span id="serial"></span><i></i><span id="origin"></span></div>
   <div class="title" id="title"></div><div class="note" id="note"></div>
   ${button('low','a','贴近叶面','','hidden')}
  </div>
  <div class="lower">
   <div class="guide">
    ${popup('help','help','如何观察','','class="solo"')}
    <span>拖动环视　·　轻点对焦　·　双击靠近</span>
   </div>
   ${group('微距镜头',
       button('prev','left','上一个镜头')+
       popup('shots','grid','镜头目录','叶面')+
       button('next','right','下一个镜头')+'<i></i>'+
       button('pause','pause','暂停画面')+
       button('tour','way','自动巡镜','巡镜'),'walk')}
   <div class="tools">
    ${popup('water','water','滴水','滴水','class="solo"')}
    ${group('观察倍率',button('minus','minus','缩小')+button('home','','镜头复位','1×')+button('plus','plus','放大'),'zoom')}
   </div>
  </div>
  ${start('shots','镜头目录','<small>沿着叶脉，去看看它的访客</small>')}
   <div class="contactSheet">${pics}
    ${button('wander','way','循环巡镜','巡镜')}
   </div>
  </section>
  ${start('leaves','换一片叶子')}
   <div id="leafList"></div>
   <p id="originNote"></p>
  </section>
  ${start('water','叶上滴水','<small id="dropCount"></small>')}
   <div class="waterbar">
    ${button('add','plus','添一滴','添一滴')}
    ${button('pipette','water','点叶滴水','点叶滴水')}
    ${button('slow','slow','四分之一速度','慢放')}
   </div>
   ${slider('angle','叶尖朝下',-25,34)}
   ${slider('side','向前倾斜',-23,23)}
   <div class="waterbar">
    ${button('tip','roll','压低叶尖','压低叶尖')}
    ${button('flat','level','放平','放平')}
    ${button('reload','clear','复原水珠','复原')}
   </div>
   <p id="waterHint">把两滴水放得近一些，看它们汇成一滴。慢慢压低叶尖，哪一滴会先滑走？</p>
  </section>
  ${start('help','如何观察')}
   <p>拖动转向，双指或滚轮缩放。按住右键拖动或双指平移。轻点一处对焦，双击拉近并跟随它。点击倍率回到初始镜头。</p>
   <p>在左上角换叶。左右键切换镜头，空格暂停，按 H 隐藏界面，按 R 复位。切换光线后，按 P 拍下一张不带按钮的照片。</p>
   <p>${offline?'每片叶子都取自乌桕图鉴。':'主树或推演中的叶片沿用当时的叶形、叶色和缺口。没有叶片时，可以从图鉴里选一片。'}叶脉、枝梢、姿态、水珠与光线是示意。访蜜工蚁与蚁境独立，图鉴演示不会增加来访记录。</p>
   <p>滴水只作用于眼前这片叶子，离开或换叶后复原。</p>
   ${button('showLeaves','leaf','选一片叶','选一片叶')}${button('clearView','flat','重置镜头','重置镜头')}
  </section>
 </div>
 ${button('reveal','restore','显示界面 (H)','','class="solo reveal" hidden')}
 <div id="toast" role="status" hidden></div>
 <div class="loading"><i>${icon('leaf')}</i><b>一叶之间</b><span role="status">正在展开叶片</span><small>${instruction}</small>${offline?'':button('return','back','返回一木','返回一木')}</div>
</div>`;
  const $=id=>doc.getElementById(id);
  const el=doc.querySelector('.viewer');
  el.style.setProperty('--sheet','url("'+sheet+'")');
  const btn=k=>doc.querySelector('[data-act="'+k+'"]');
  return {doc,root,el,$,btn}
}
