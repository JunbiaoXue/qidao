/* 一木 • same fixed camera, wood and fruiting twigs through the seasons. */
window.hillArt=function treeArt(step){
  const s=Math.max(0,Math.min(3,step|0)),season=a=>a[s], id='wk'+(treeArt.n=(treeArt.n||0)+1)+'-';
  const round=x=>Math.round(x*10)/10,pt=(x,y)=>round(x)+' '+round(y),{cos,sin,PI}=Math;
  let seed=952;const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(r()*a.length)];
  const sky=season(['#b4d5ce','#93c4c5','#d6ceae','#99b4bf']),light=season(['#ffefc6','#ffefd2','#ffce92','#f5e7ce']),
    lake=season(['#8cbeb3','#6baba9','#a1b1a1','#829da8']),hills=season(['#60958a','#427e7a','#827b61','#596e7a']),
    deep=season(['#2e584c','#163f3d','#524d37','#34454c']),ground=season(['#84924e','#486e41','#ae773e','#9e9077']),
    bank=season(['#c6ce89','#9fb779','#e5b56e','#d1bfa0']),bark=season(['#4c4335','#393a2e','#4a352c','#433b37']),
    leaf=season([['#577833','#769834','#98ad43','#b2be5e','#c3cd76','#d8d280','#ca8158'],['#1b4939','#265b3c','#366f40','#458443','#599044','#7b9e49','#99b555'],['#853026','#a02a1a','#bd4120','#cf5322','#db6722','#df8729','#f4ae3c'],['#8a4527','#9f552b','#aa6734','#ad682f','#b37d4d','#c89458','#d19461']]);
  let out=[],back=[],wood=[],front=[],berries=[],groundBits=[];
  function rect(x,y,w,h,f,o=1){return '<rect x="'+round(x)+'" y="'+round(y)+'" width="'+round(w)+'" height="'+round(h)+'" fill="'+f+'" opacity="'+o+'"/>'}
  function path(d,f,stroke='none',w=0,o=1){return '<path d="'+d+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="'+round(w)+'" opacity="'+o+'"/>'}
  function line(d,c,w=1,o=1){return path(d,'none',c,w,o)}
  function oval(x,y,a,b,c,o=1){return '<ellipse cx="'+round(x)+'" cy="'+round(y)+'" rx="'+round(a)+'" ry="'+round(b)+'" fill="'+c+'" opacity="'+o+'"/>'}
  function grad(n,a,b){return '<linearGradient id="'+id+n+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'}
  function url(n){return 'url(#'+id+n+')'}
  out.push('<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 980 410" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+season(['春日乌桕展叶','夏日绿荫与花序','秋日乌桕变色','冬日乌桕白籽和白头鹎'])+'" stroke-linecap="round" stroke-linejoin="round" style="display:block"><defs>',
    grad('sky',sky,light),grad('lake',light,lake),grad('meadow',bank,ground),
    '<filter id="'+id+'grain"><feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="3" stitchTiles="stitch" seed="8"/><feColorMatrix type="saturate" values="0"/></filter>',
    '<g id="'+id+'leaf"><path d="M0 0Q-3 -2 -5 -7Q-3 -11 -1 -13L.1 -17L1.4 -13Q4 -10 5 -6Q3 -2 0 0Z" fill="currentColor"/><path d="M0 1L0 -13M0 -5L-3 -8M0 -8L2 -10" stroke="#fdf2b7" fill="none" stroke-width=".52" opacity=".38"/></g></defs>',
    rect(0,0,980,253,url('sky')),oval(766,104,39,39,'#fffbdf',.21),oval(766,104,31,31,'#fff6cf',.91));
  for(let i=0;i<50;i++){
    let x=r()*1000,y=40+r()*151,w=10+r()*120;
    out.push(path('M'+pt(x,y)+'q'+pt(w*.4,-1-r()*6)+' '+pt(w,0)+'q'+pt(-w*.5,1+r()*2)+' '+pt(-w,0),'#fff8df','none',0,round(.07+.21*r())));
  }
  for(let j=0;j<3;j++){
    let d='M-2 253';for(let x=-2;x<=990;x+=4){
      let y=197+j*19+9*sin(x/45+j)+7*sin(x/28-j)+13*sin(x/122+j*.48)+4*sin(x/12)+3*r();
      d+='L'+pt(x,Math.min(251,y));
    }out.push(path(d+'V253Z',hills,'none',0,[.19,.24,.41][j]))
  }
  for(let [x,y,k] of [[864,99,1],[896,87,.72],[882,114,.55],[118,143,.6],[102,138,.85]]){
    out.push(line('M'+pt(x-10*k,y-5*k)+'q'+pt(6*k,0)+' '+pt(10*k,5*k)+'q'+pt(1*k,-5*k)+' '+pt(9*k,-8*k),deep,1.2*k,.84))
  }
  out.push(rect(0,251,980,159,url('lake')));
  for(let i=0;i<450;i++){
    let x=r()*980,y=252+r()*112,w=1+r()*27;
    out.push(rect(x,y,w,.3+r()*.9,r()>.48?hills:'#fff7d8',round(.08+r()*.27)))
  }
  for(let i=0;i<70;i++){let a=r(),x=763+(r()-.5)*(20+a*116);out.push(rect(x,252+a*89,3+r()*20,.8,'#fff4c7',.65))}
  out.push(path('M660 260Q704 253 736 254L766 248Q786 235 807 234L834 232Q854 236 871 249L901 253L925 260Z',hills));
  for(let i=0;i<82;i++){let x=713+r()*183,y=257-24*Math.exp(-Math.pow((x-819)/54,2));out.push(oval(x,y,2+r()*6,2+r()*6,r()>.5?hills:deep,.7))}
  out.push(path('M689 260Q746 255 780 244L856 244Q870 250 927 260Z',deep),
    path('M811 239L815 203H823L828 239Z','#f7e6c1'),path('M820 239L819 203H823L828 239Z','#9a8471'),
    rect(812,202,14,2,deep),rect(814,194,10,8,bark),rect(816,195,6,6,'#fff4b2'),path('M811 194L819 187L827 194Z','#ad4c2e'),
    line('M819 187V183',bark,1),rect(817,211,2,4,bark),rect(817,226,3,6,bark),
    path('M839 243V230L847 225L855 230V243Z','#dac6a2'),path('M836 231L847 223L858 231Z','#975139'),rect(846,234,3,6,deep));
  for(let i=0;i<16;i++)out.push(rect(711+r()*180,260+r()*8,r()*27,1,hills,.42))
  out.push(path('M0 281Q165 317 318 303Q462 289 631 321Q790 356 980 329V410H0Z',url('meadow')),
    path('M0 347Q175 319 367 348T716 371T980 363V410H0Z',ground,'none',0,.52),
    oval(370,364,222,15,deep,.16),oval(399,361,106,8,deep,.21));
  for(let i=0;i<380;i++){
    let x=r()*980,y=Math.max(325,362-44*Math.pow((x-800)/850,2))+r()*75,h=2+r()*11;
    groundBits.push(line('M'+pt(x,y)+'q'+pt(-1,-h*.68)+' '+pt(-h*.5,-h)+'M'+pt(x,y)+'l'+pt(h*.42,-h*.82),pick([bank,deep,ground,'#f3d596']),.5+r(),round(.19+.5*r())));
  }
  for(let j=0;j<2;j++)for(let i=0;i<53;i++){
    let x=j?980-r()*147:r()*143,y=(j?369:321)+r()*46,h=12+55*r(),a=(r()-.5)*33;
    out.push(line('M'+pt(x,y)+'q'+pt(a*.2,-h*.72)+' '+pt(a,-h),deep,.6+r(),.67));
    if(i%4===0)out.push(line('M'+pt(x+a,y-h)+'l'+pt(a*.24,-h*.23),bark,2.7,.77));
  }
  out.push(...groundBits,'<rect width="980" height="410" filter="'+url('grain')+'" opacity=".135" style="mix-blend-mode:multiply"/></svg>');
  return out.join('').replace('width="100%" height="100%"','width="1568" height="656"');
};
