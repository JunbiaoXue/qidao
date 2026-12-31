// The order number is local to the drawing, not a new permanent leaf ID.
export const examples=[
  {key:'larva',title:'虫咬的叶子',scar:true,bitten:true,shape:7,tone:7},
  {key:'summer',title:'一片青叶',shape:6,tone:5},
  {key:'young',title:'嫩叶初展',shape:9,tone:10},
  {key:'autumn',title:'秋日的红叶',shape:1,tone:7,red:true}
];
export function prepare(opts){
  const specimens=(opts.blades||[]).filter(b=>b&&Number.isInteger(b.shape)&&b.shape>=0&&b.shape<10
    &&Number.isInteger(b.index)&&Number.isInteger(b.branch))
    .map(o=>({...o,title:o.branch+' 号枝 · '+(o.index+1),key:o.branch+'.'+(o.index+1),tree:true}));
  const sets=[...specimens,...examples];
  const item=sets.find(o=>o.key===opts.specimen)||sets[0];
  const name=opts.mode==='live'?'主树':opts.mode==='year'?'第一年推演':
    opts.mode==='archive'?'主树日影':opts.mode==='film'?'主树留影':'成年推演';
  function credit(leaf){
    return leaf.tree?name+' · '+(opts.date||''):'叶片图鉴 · '+leaf.title
  }
  function sign(leaf,actor,still=false){
    if(still)return '浏览器未开启三维显示 · 静态图鉴';
    const status=leaf.tree?leaf.branch+' 号枝 · 第 '+(leaf.index+1)+' 片':'乌桕图鉴';
    if(actor==='worker'||actor==='larva'&&!leaf.bitten)return status+' · 访客演示';
    if(actor==='larva'&&leaf.bitten&&leaf.tree)return status+' · 幼虫重建';
    if(leaf.tree)return status+' · 微距重建';
    return status+' · 独立演示'
  }
  const subtitle=o=>o.bitten?'食叶幼虫':o.scar?'留有缺口':o.red?'秋色':o.tone>8?'浅绿':'青绿';
  function populate($){
    const list=$('leafList');
    function heading(text){
      const tag=document.createElement('h3');tag.textContent=text;list.append(tag)
    }
    const sorted=[...specimens].sort((a,b)=>a.branch-b.branch||a.index-b.index);
    for(const leaf of [...sorted,...examples]){
      if(leaf===sorted[0])heading(credit(leaf)+' · 枝号与叶序');
      if(leaf===examples[0])heading('乌桕图鉴 · 四片叶子');
      const btn=document.createElement('button'),canvas=document.createElement('canvas');
      canvas.width=132;canvas.height=122;canvas.setAttribute('aria-hidden','true');
      const image=window.YimuLeaves.blade(leaf.shape,leaf.tone,leaf.red,leaf.scar).image;
      canvas.getContext('2d').drawImage(image,0,0,132,122);
      btn.className='choice';btn.type='button';btn.dataset.act='choose-'+leaf.key;
      const label=document.createElement('span'),detail=document.createElement('small');
      label.textContent=leaf.title;detail.textContent=subtitle(leaf);
      label.append(detail);btn.append(canvas,label);list.append(btn)
    }
    $('originNote').textContent=(specimens.length?'取自打开镜头的那一刻。叶序从枝条基部往上数。':
      opts.offline?'':opts.noLeaf||'这个季节枝头没有叶子。')+'换叶会复原水珠和倾角。'
  }
  return {sets,item,credit,sign,populate}
}
