/* A portable facsimile of an already verified night. Only two projections
 * and the values used to paint and scrub the interval cross the boundary.
 * No seed, URL of the station, account information or saved world required. */
((root,factory)=>{
  const api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.QiTraceBook=api
})(globalThis,()=>{
  'use strict';
  const parts=['/trace.css','/film.js','/apps/firefly/swarm.js','/apps/firefly/shore.js',
    '/apps/firefly/scene.js','/apps/firefly/insect.js','/afterglow.js','/trace-art.js','/trace.js'];
  function ration(value,keys){
    return Object.fromEntries(keys.split(' ').map(k=>{
      if(typeof value[k]!=='boolean'&&!Number.isFinite(value[k]))throw Error('Bad field');
      return [k,value[k]]
    }))
  }
  function plate(x){
    const {stamp,tick,m,scene}=x;
    return {...ration({stamp,tick},'stamp tick'),m:ration(m,'lit link night west east sync'),
      scene:{...ration(scene,'t night link'),flies:scene.flies.map(f=>ration(f,'id x y z water phase level angle span tint'))}}
  }
  function bytes(data){
    const a=new Uint8Array(data.buffer,data.byteOffset,data.byteLength);
    const bits=[];
    for(let i=0;i<a.length;i+=16384)bits.push(String.fromCharCode(...a.subarray(i,i+16384)));
    return btoa(bits.join(''))
  }
  function build(sources,{year,rows,model,id,moment}){
    const [css,...scripts]=sources;
    if(sources.length!==parts.length||sources.some(x=>typeof x!=='string'||x.length<40||/<\/(style|script)/i.test(x)))throw Error('Missing reference');
    if(!rows||rows.length!==2||!model||model.error||model.flies.length!==96||model.phase.length!==(model.steps+1)*96)throw Error('Incomplete replay');
    const flies=model.flies.map(a=>ration(a,'id span angle tint side seat depth drift height free'));
    const verified={...ration(model,'start steps seconds offset crest dark all'),flies,
      peaks:model.peaks.map(row=>row.map(Number)),phase:bytes(model.phase),lights:bytes(model.lights)};
    const reserve=JSON.stringify({year:year||null,rows:rows.map(plate),model:verified,id,moment}).replaceAll('<','\\u003c');
    const stamp=year?'零点的萤火':'一只萤火虫的光迹';
    const header='<!doctype html><html lang="zh-CN"><meta charset="utf-8">'+
      '<meta name="viewport" content="width=device-width,initial-scale=1">'+
      '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; img-src data: blob:; connect-src \'none\'; base-uri \'none\'; form-action \'none\'">'+
      '<title>'+stamp+' · 栖岛</title><link rel="icon" href="data:,"><style>'+css+'</style>'+
      '<body class="qi-site"><main id="display"></main><noscript>请在启用 JavaScript 的浏览器中打开这份萤火记录。</noscript>\n';
    const footer='<script type="application/json" id="roll">'+reserve+'</script>\n'+
      '<script>(()=>{\n'+
      'const el=document.getElementById("roll"),bound=JSON.parse(el.textContent);el.remove();\n'+
      'const {rows,model}=bound;\n'+
      'const read=data=>Uint8Array.from(atob(data),c=>c.charCodeAt(0));\n'+
      'model.phase=new Float32Array(read(model.phase).buffer);model.lights=read(model.lights);\n'+
      'const stamp=rows[1].stamp,album=[{id:"firefly",start:rows[0].stamp,end:stamp}],names={firefly:"萤汀"};\n'+
      'const key=String(bound.year||rows[0].stamp),prefix="#flash/"+key+"/";\n'+
      'const [id,where]=location.hash.startsWith(prefix)?location.hash.slice(prefix.length).split("/"):[String(bound.id),bound.moment];\n'+
      'QiTrace.open(document.getElementById("display"),{names,album,stamp,bound},key,id,where);\n'+
      '})();</script></body></html>\n';
    return header+scripts.map(x=>'<script>\n'+x+'\n</script>\n').join('')+footer
  }
  async function save(props,filename,signal){
    const sources=await Promise.all(parts.map(async p=>{
      const res=await fetch(p,{cache:'no-store',mode:'same-origin',signal});
      const type=res.headers.get('content-type')||'';
      if(!res.ok||!type.includes(p.endsWith('.css')?'text/css':'javascript'))throw Error('Could not read '+p);
      return res.text()
    }));
    if(signal.aborted)return;
    const html=build(sources,props);
    const file=new Blob([html],{type:'text/html;charset=utf-8'});
    const url=URL.createObjectURL(file),a=document.createElement('a');
    a.href=url;a.download=filename+'.html';document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000)
  }
  return {parts,build,save}
});
