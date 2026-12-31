import {paths as coast} from '../headland/icons.js';

const paths={...coast,
  sun:coast.day,amber:coast.dusk,late:coast.night,shower:coast.rain,
  window:'M3 3h18v18H3V3Zm9 0v18M3 11h18M2 21h20',
  previous:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
  loupe:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M9 7a3 3 0 0 0-2.5 3',
  new:'M5 19 19 5M8 5h11v11',
  travel:'M7 20A8.1 8.1 0 0 1 7 4m10 0a8.1 8.1 0 0 1 0 16M10 8l6 4-6 4Z',
  desk:'M3 9h18v3H3zM5 12v9m14-9v9M8 9V6h8v3M6 6l2-3h8l2 3M12 9v3M5 16h14',
  signs:'M3 5h16l3 3-3 3H3Zm18 9H5l-3 3 3 3h16ZM12 2v3m0 6v3m0 6v2',
  stamp:'M4 17v-2c0-2 3-2 5-3 2-2-1-4-1-6a4 4 0 1 1 8 0c0 2-3 4-1 6 2 1 5 1 5 3v2ZM5 21h14',
  pen:'m4 15 3-5 6-4 5 5-4 6-5 3-6 1ZM3 21l7-7M13 6l4-4 5 5-4 4m-8 3a2 2 0 1 1 3-3 2 2 0 0 1-3 3Z',
  page:'M3 5q4-3 9 0 5-3 9 0v14q-4-3-9 0-5-3-9 0V5Zm9 0v14M6 9h3m-3 3h2m7-3h3m-3 3h2',
  info:'M21 12a9 9 0 0 1-18 0 9 9 0 0 1 18 0ZM12 11v6m0-10v.6',
  download:'M12 3v13m-5-5 5 5 5-5M3 17v4h18v-4',
  turn:'M21 11a9 9 0 1 0-3 8m3-14v6h-6',
  key:'M17 9a3.8 3.8 0 1 0-5 3v9m0-9a3.8 3.8 0 1 0 5-3M9 21h6m-6-3h3',
  flip:'M7 6a8 8 0 0 1 13 5m-4-1 4 2 2-4M17 18a8 8 0 0 1-13-5m4 1-4-2-2 4M12 8v8',
  lower:'M12 3v13m-6-6 6 6 6-6M4 20h16',
  breeze:'M2 8h8a2.5 2.5 0 1 0-2.5-2.5M3 12h15a3 3 0 1 0-3-3M2 16h10a2.5 2.5 0 1 1-2.5 2.5',
  tap:'M4 8a5 5 0 1 1 10 0M9 15V8a1.6 1.6 0 1 1 3 0v4c4 0 7 1 7 4l-1 5H9l-5-6c-1-2 2-3 5 0Z',
  bulb:'M2 9l3-6h14l3 6Zm4 0a6 6 0 0 0 12 0M12 15v6M6 21h12M20 9v5',
  tree:'M19 3C22 17 16 20 7 17 3 8 8 3 19 3ZM3 21 16 8M8 16l6-1m-3-2V9',
  firefly:'M12 7v11m-4-7-4-3-1 6m5 0-3 2 2 4m9-9 4-3 1 6m-5 0 3 2-2 4M9 6 6 3m9 3 3-3M10 7a2 2 0 1 1 4 0c5 4 1 13-2 14-3-1-7-10-2-14ZM8 14h8',
  ciliate:'M18 6C8-2-3 14 6 19c9 5 21-7 12-13Zm-1 7a3 2 0 1 1-6 0 3 2 0 1 1 6 0ZM7 12h.2M17 9h.2M6 6 5 5m7-2V1m7 6 2-2M5 17l-2 2m14-1 1 2',
  fungi:'M2 12C4 0 20 0 22 12c-4 3-16 3-20 0ZM10 14l-1 5c0 3 6 3 6 0l-1-5M8 9l1-1m6 1h1',
  tide:'M3 12c4-6 10-7 15-2l4-3-1 5 1 5-4-3C12 19 7 18 3 12ZM9 9v6m-3-3h.2M2 7V6',
  ants:'M5 14c-5-2-3-8 1-6q5 1 3 5Zm4-1 5 1m0 0c-2-4 6-6 7 0s-5 6-7 0ZM3 8 2 5m5 3 1-5m3 9-1-5 3-2m-1 9-2 5-3 1m6-6 1 6 4 1',
  flybrain:'M10 5 8 2m6 3 2-3M9 8C5 5-1 17 4 19c4 1 7-8 7-10m4-1c4-3 10 9 5 11-4 1-7-8-7-10M9 8a3 3 0 1 1 6 0m-6 9 3 5 3-5M10 15h4'
};
export const el=(tag,style='',words)=>{
  const n=document.createElement(tag);
  if(style)n.className='ds-'+style;
  if(words!==undefined)n.textContent=words;
  return n
};
export const div=(style,words)=>el('div',style,words);
export const span=(words,style)=>el('span',style,words);
export const label=(b,title)=>{b.title=title;b.setAttribute('aria-label',title)};
export const pressed=(b,v)=>b.setAttribute('aria-pressed',String(!!v));
export const replace=(n,s)=>{if(n.textContent!==s)n.textContent=s};
export function icon(k,size=18){
  const space='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(space,'svg'),p=document.createElementNS(space,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  svg.setAttribute('width',size);svg.setAttribute('height',size);
  p.setAttribute('d',paths[k]||paths.info);svg.append(p);
  return svg
}
export function paint(b,words,glyph,hide=false,size=18){
  b.replaceChildren();label(b,words);
  if(glyph)b.append(icon(glyph,size));
  if(!hide)b.append(span(words));
  return b
}
export function button(words,fn,glyph='',cls='pill',hide=false,size=18){
  const n=paint(el('button',cls),words,glyph,hide,size);
  n.type='button';n.onclick=fn;return n
}
export function anchor(words,to,glyph='',cls='pill'){
  const n=paint(el('a',cls),words,glyph);
  n.href=to;
  return n
}
export const tick=()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)));
