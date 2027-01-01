// The console is attached only when the small boat is first launched. No
// account or aquarium data is interpreted as markup.
const drawings={
 up:'<path d="m5 11 7-7 7 7M12 4v12M4 20h16"/>',
 eye:'<path d="M2 12c5-9 15-9 20 0-5 9-15 9-20 0Z"/><circle cx="12" cy="12" r="3.6"/>',
 moon:'<path d="M20.4 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.4 14Z"/>',
 sun:'<circle cx="12" cy="12" r="4.23"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.6 1.6M17.4 17.4 19 19M5 19l1.6-1.6M17.4 6.6 19 5"/>',
 photo:'<path d="M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/>',
 audio:'<path d="M3 10h3l5-4v12l-5-4H3zM15.3 8.2Q19 12 15.3 16M18 5q7 7 0 14"/>',
 silent:'<path d="M3 10h3l5-4v12l-5-4H3zM16 9l5 6m0-6-5 6"/>',
 cross:'<path d="m6 6 12 12M6 18 18 6"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9.3A3 3 0 1 1 13.8 12q-1.8 1-1.8 2M12 17v.3"/>',
 map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
 play:'<path d="M6 4.5v15L20 12Z" fill="currentColor"/>',
 pause:'<path stroke-width="3.7" d="M8 5.5v13m8-13v13"/>',
 prev:'<path d="m15.5 5-7 7 7 7"/>',
 next:'<path d="m8.5 5 7 7-7 7"/>',
 nest:'<ellipse cx="8" cy="11" rx="5.34" ry="7.63" transform="rotate(13 8 11)"/><circle cx="8.2" cy="12.4" r="2"/><path d="M15 7c2-3 6 1 6 6 0 3.5-2.8 7-6 7q-2.1 0-3.25-1.97"/>',
 sail:'<circle cx="12" cy="12" r="9"/><path d="m17 7-7 3-3 7 7-3Z"/>',
 route:'<circle cx="5" cy="17" r="2.2"/><circle cx="18.6" cy="6" r="2.2"/><path d="M7.5 17H17c3.3 0 3.3-5 0-5H7c-4 0-4-6 0-6h9"/>',
 zoomIn:'<path d="M12 5v14M5 12h14"/>',
 zoomOut:'<path d="M5 12h14"/>',
 deep:'<path d="M4 5h16M12 8v12m-6-6 6 6 6-6"/>',
 fins:'<path d="M3 12c5-8 10-7 15-2l4-3-1 5 1 5-4-3C12 19 8 19 3 12Z"/><circle cx="8" cy="11.5" r=".54"/>'
}
export const icon=(name:keyof typeof drawings)=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+drawings[name]+'</svg>'
function button(id:string,label:string,key:keyof typeof drawings|null=null,text=''){
 return '<button type="button" data-reef="'+id+'" aria-label="'+label+'" title="'+label+'">'+(key?icon(key):'')+(text?'<span>'+text+'</span>':'')+'</button>'
}
export function instruments(){
 const box=document.createElement('dialog')
 box.id='atoll'
 box.setAttribute('aria-label','游光 · 礁林之间')
 box.innerHTML=`
 <div class="aWindow" tabindex="0" role="img" aria-label="水下漫游。轻点生物跟拍，拖动环顾，滚轮或双指调焦。WASD 移动，R 上浮，F 下潜，H 隐藏界面。"></div>
 <div class="aVeil"></div>
 <div class="aTop">
  <div class="aLogo">${button('exit','上浮，回到游光','prev','上浮')}
   <div><b>礁林之间</b><small>游光　/　珊瑚浅湾</small></div>
  </div>
  <div class="aGroup">
   ${button('tone','切换日光和月色','moon')}
   ${button('audio','水下声音','silent')}
   ${button('photo','保存无界面 4K 照片','photo')}
   ${button('hide','纯净画面','eye')}
   ${button('help','操作说明','help')}
  </div>
 </div>
 <div class="aGears">
  ${button('in','拉近画面','zoomIn')}
  <small class="aScale">1×</small>
  ${button('out','拉远画面','zoomOut')}
 </div>
 <div class="aTag"><span></span><small></small></div>
 <aside class="aCard" hidden>
  <div class="aRow"><small></small>${button('back','结束跟拍','cross')}</div>
  <h2></h2><em></em><p></p>
  <div class="aLine"></div>
  <div class="aBar">${button('detail','打开潜镜','eye','潜镜')}${button('family','查看这一窝','nest','这一窝')}${button('peer','换一位住客','next','下一位')}</div>
 </aside>
 <div class="aFins">
  <div class="aStick" aria-hidden="true"><i></i></div>
  <div>${button('rise','向上游','up')}${button('sink','向下游','deep')}</div>
 </div>
 <div class="aNav">
  <div class="aStory">
   <small></small><strong></strong><p></p>
  </div>
  <div class="aTimeline">
   <time></time><input type="range" aria-label="导览进度" min="0" max="136" step=".01" value="0"><time>02:16</time>
  </div>
  <div class="aRow">
   <div class="aGroup aLaunch">
    ${button('map','潜点与住客','map','潜点')}
    ${button('brood','育幼区','nest','育幼')}
    ${button('sail','自由潜水','sail','自由潜')}
    ${button('reel','水下导览','route','导览')}
   </div>
   <div class="aGroup aRate">
    ${button('prev','上一幕','prev')}
    ${button('pause','暂停画面','pause')}
    ${button('next','下一幕','next')}
    ${button('rate','切换镜头速度',null,'1×')}
   </div>
  </div>
 </div>
 <div class="aHint"></div>
 <div class="aFlash" role="status" hidden></div>
 <div class="aShade" hidden>
  <section class="aPanel">
   <div class="aRow"><h2></h2>${button('close','关闭面板','cross')}</div>
   <div class="aSwitch">${button('spots','选择潜点',null,'潜点')}${button('list','选择住客',null,'住客')}${button('nests','选择育幼区',null,'育幼')}</div>
   <div class="aBody"></div>
  </section>
 </div>`
 document.body.append(box)
 const one=<E extends HTMLElement=HTMLElement>(s:string)=>box.querySelector<E>(s)!
 const btn=(id:string)=>one<HTMLButtonElement>('[data-reef="'+id+'"]')
 return {box,one,btn,pane:one('.aWindow'),strip:one<HTMLInputElement>('input')}
}
