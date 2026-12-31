'use strict';

// Only touch known UI fragments. A new script or an unrelated string (including
// species, protocol headers and storage keys) must pass through unchanged.
const original = Object.freeze({
  ants:'蚁境', tree:'一木', fungi:'菌落', firefly:'萤汀', tide:'潮汐', genesis:'Genesis',
  evo7:'EvoWorld', ciliate:'纤游', flybrain:'果蝇'
});
const scripts = Object.freeze({
  ants:'/app.js', tree:'/app.js', fungi:'/app.js', tide:'/app.js', evo7:'/app.js',
  ciliate:'/neuro.js', flybrain:'/neuro.js'
});

function needsBrand(id, route) {
  return typeof id==='string' && Object.hasOwn(original,id) &&
    (route==='/' || route==='/index.html' || (typeof route==='string' && scripts[id]===route));
}

function nameOf(names,id) {
  const n=names && Object.hasOwn(names,id) ? names[id] : null;
  // This whitelist is deliberately safe in text, attributes, quoted JS
  // literals and filenames. Never interpolate an unchecked value.
  return typeof n==='string' && n===n.trim() && /^(?:\p{Script=Han}{1,8}|[A-Za-z0-9 ]{1,12})$/u.test(n)
    ? n : original[id];
}

function brand(id,route,source,names) {
  if (!needsBrand(id,route)) return source;
  const name=nameOf(names,id);
  let out=source;
  const put=(fragment,value)=>{out=out.replace(fragment,()=>value)};
  if (route==='/' || route==='/index.html') {
    // The shared viewfinder is optional. Standalone apps retain the
    // original control desk, including when a lens module is unavailable.
    if(id==='ciliate'||id==='flybrain'){
      const subject=id==='ciliate'?['cell-art','drop']:['fly-shell','fly-art','orchard-floor','orchard'];
      const optics=['diopter',...subject,'finder-field','finder-record','finder-panel','finder-plate','finder'];
      const tags='<link rel="stylesheet" href="/finder.css">'+optics.map(n=>'<script defer src="/'+n+'.js"></script>').join('');
      if(!out.includes('src="/finder.js"'))put('<script defer src="app.js',tags+'<script defer src="app.js');
    }
    put(/<title>[^<]*<\/title>/,'<title>'+name+' · 栖岛</title>');
    switch(id) {
      case 'ants':
        put('<span>蚁境</span><i></i>', '<span>'+name+'</span><i></i>');
        break;
      case 'firefly':
        put('<span id="name">萤汀</span>', '<span id="name">'+name+'</span>');
        break;
      case 'fungi':
        put('<span id="name">菌落</span>', '<span id="name">'+name+'</span>');
        break;
      case 'tree':
        put('</svg></span>一木</div>', '</svg></span>'+name+'</div>');
        put('栖岛　/　一木　·　自然观察','栖岛　/　'+name+'　·　自然观察');
        break;
      case 'tide':
        put('<span>潮汐　T I D E</span>','<span>'+name+'　珊瑚浅湾</span>');
        put('<b>潮汐</b><span>TIDE</span>','<b>'+name+'</b><span>珊瑚浅湾</span>');
        put('<span>潮 汐　 /　珊 瑚 浅 湾</span>','<span>'+name+'　 /　珊 瑚 浅 湾</span>');
        break;
      case 'genesis':
        put('<strong>GENESIS</strong>', '<strong>'+name+'</strong>');
        put('<footer><span>GENESIS OCEAN · R1.2','<footer><span>'+name+' · 原初海洋 · R1.2');
        break;
      case 'evo7':
        put('</svg>EvoWorld</div>','</svg>'+name+'</div>');
        break;
      case 'ciliate':
        put('<h1>纤游</h1><span id="sub">双泉岩湾</span>',
          '<h1>'+name+'</h1><span id="sub">草履虫 · 双泉岩湾</span>');
        put('</svg>纤游 · V3.1</b>','</svg>'+name+' · V3.1</b>');
        break;
      case 'flybrain':
        put('<h1>果蝇</h1><span id="sub">FlyBrain · 果园</span>',
          '<h1>'+name+'</h1><span id="sub">果蝇 · FlyBrain · 果园</span>');
        put('</svg>果蝇 · V3.1</b>','</svg>'+name+' · V3.1</b>');
        if (name!=='果蝇') put('<h2>果蝇观察室</h2>','<h2>'+name+' · 果蝇观察室</h2>');
        break;
    }
  } else {
    switch(id) {
      case 'ants': {
        const tree=nameOf(names,'tree');
        // The original application already handles replay. Allow an explicit
        // link to an individual in the current nest as well.
        put("if(q.has('moment')||q.has('grove'))history.replaceState(null,'',location.pathname)",
            "else if(!q.has('moment')&&/^[1-9][0-9]{0,8}$/.test(q.get('ant')))pick(+q.get('ant')); if(q.has('moment')||q.has('grove')||q.has('ant'))history.replaceState(null,'',location.pathname)");
        put('来自一木的一滴花蜜，落在了推演中的巢口。','来自'+tree+'的一滴花蜜，落在了推演中的巢口。');
        put("'来自一木的花蜜'", "'来自"+tree+"的花蜜'");
        put("x.fillText('蚁境  /  '+clock(v.hour)", "x.fillText('"+name+"  /  '+clock(v.hour)");
        put("a.download='蚁境-'+mode", "a.download='"+name+"-'+mode");
        break;
      }
      case 'tree':
        put('download="一木-\'+dayText(item.at)', 'download="'+name+'-\'+dayText(item.at)');
        break;
      case 'tide':
        put(/\.download="(?:\\u6F6E\\u6C50|潮汐)-"\+/i,'.download="'+name+'-"+');
        break;
      case 'evo7':
        put('download="EvoWorld-Founder-12.json"', 'download="'+name+'-Founder-12.json"');
        put("a.download='EvoWorld-'+b.id","a.download='"+name+"-'+b.id");
        break;
      case 'ciliate':
      case 'flybrain':
        put("const nick=fly?'果蝇':'纤游'",
          "const nick=fly?'"+nameOf(names,'flybrain')+"':'"+nameOf(names,'ciliate')+"'");
        break;
    }
  }
  return out;
}

module.exports={brand,needsBrand};
