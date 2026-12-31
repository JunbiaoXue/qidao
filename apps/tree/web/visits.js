/* Life at branch scale. All text derived from the same daily state as the painting. */
'use strict';
window.TreeVisits=function({open,lens,view,mode,branchPanel,replay,close,archive}){
 const $=id=>document.getElementById(id),cal=window.Yimu.cal;
 const lives=[
  ['食叶幼虫','嫩叶期','天气温和、叶片充足时，幼虫偶尔取食一片叶。当天受光叶量和养分收入会随之改变。','larva'],
  ['访花蜂','抽花序后','晴朗少雨时，来访的蜜蜂会增加授粉记录，影响这个生长季的结实数量。','bee'],
  ['白头鹎与乌鸫','蒴果开裂后','枝上有白籽时，两种鸟都有机会来取食。每次来访带走一粒种子。','bird'],
  ['树干上的苔藓','第三个生长季起','表层潮湿时，树干基部的苔色逐渐铺开。模型以此示意长期湿度，不计入树的消耗。','moss']
 ];
 function visitors(){
  const v=view();if(!v)return;
  const live=mode()==='live';
  const rows=lives.map(([name,period,description,key])=>{
    const active=key==='moss'?v.moss>.12:!!v.visitor&&name.includes(v.visitor);
    const record=v.events.find(e=>e.key.startsWith(key+'-'));
    let status=active?(key==='moss'?'正在生长':'今日来访'):record?'本季或往年已见':'尚未见到';
    const date=record?' 最近一次季内首访在 '+cal(record.at).date+'。':'';
    const near=active&&v.perch&&key!=='moss'?'<button data-branch="'+v.perch+'">所在枝条 #'+v.perch+'</button>':'';
    const show=record?'<button data-visit="'+key+'">'+(live?'查看当日日影':'回到来访日')+'</button>':'';
    const looks=key==='bird'?'<button data-eyepiece="bulbul">近看白头鹎</button><button data-eyepiece="blackbird">近看乌鸫</button>':'<button data-eyepiece="'+key+'">手镜近看</button>';
    return '<article class="row living"><div class="line"><b>'+name+'</b><span class="'+(active?'present':'')+'">'+status+'</span></div><time>'+period+'</time><p>'+description+date+'</p><div class="links">'+near+show+looks+'</div></article>'
  }).join('');
  open('树上居民','<p class="small">'+(live?'主树':'独立推演')+'　·　'+cal(v.at).date+'　·　按模拟日记录，图中位置为示意。</p>'+rows+'<p class="small">只列出当前时间线中最近保留的到访记录。</p>'+(live?'<button class="primary" id="findVisitor">去成年四季看访客</button>':''));
  for(const el of document.querySelectorAll('[data-eyepiece]'))el.onclick=()=>{close();lens.open(el.dataset.eyepiece)};
  if(live)$('findVisitor').onclick=()=>{document.querySelector('[data-mode="canopy"]').click();visitors()};
  for(const el of document.querySelectorAll('[data-visit]'))el.onclick=()=>{const evt=v.events.find(e=>e.key.startsWith(el.dataset.visit+'-'));if(evt){if(!live)replay(evt);else archive(cal(evt.at).y,cal(evt.at).date)}};
  const branch=document.querySelector('[data-branch]');
  if(branch)branch.onclick=()=>branchPanel(+branch.dataset.branch)
 }
 function soil(){
  const v=view();if(!v)return;
  const up=v.uptake;
  const bar=(title,value,max)=>'<div class="layer"><div class="line"><b>'+title+'</b><span>'+value+' / '+max+' mm</span></div><meter value="'+value+'" min="0" max="'+max+'"></meter></div>';
  open('雨水去了哪里','<p class="small">'+cal(v.at).date+'　·　'+(mode()==='live'?'主树':'独立推演')+'</p>'+
    bar('表层存水',v.top,35)+bar('深层存水',v.lower,120)+
    '<p>当前根深 '+Number(v.root).toFixed(2)+' cm。'+(v.stage==='tree'?'随着根系深入，树会从深层吸取更多水分。':'破土前，模型根据土壤湿度调节萌发和胚根生长。')+'</p>'+
    (up?'<h3>上一日的水分流动</h3><p class="small">单位为毫米，统计了 '+up.count+' 小时的模拟量。</p><dl class="balance">'+
      [['降雨',v.log[0].rain],['表层蒸发',up.evap],['表层向下渗漏',up.leak],['根从表层吸收',up.top],['根从深层吸收',up.lower]].map(([a,b])=>'<div class="line"><dt>'+a+'</dt><dd>'+b.toFixed(2)+'</dd></div>').join('')+'</dl><p class="small">表层渗漏中 86% 可进入深层，剩余流失。深层也有自然排水。细根形状为示意。</p>':'<p>第一天结束后，可以看到蒸发、渗漏与根部吸水量。</p>')+
    '<div class="links"><button id="waterRecord">生长记录</button><button id="toRain">试试不同降雨</button></div>');
   $('waterRecord').onclick=()=>$('checkLog').click();
   $('toRain').onclick=()=>$('lab').click()
 }
 return {visitors,soil}
};
