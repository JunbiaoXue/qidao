import {paths as base} from '../headland/icons.js';
const paths={...base,
  book:'M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM12 6v14M6 9h2m8 0h2m-12 4h2',
  optics:'M3 7h4m4 0h10m-18 10h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  left:'M15 5.8 8.7 12l6.3 6.2',right:'M9 5.8 15.3 12 9 18.2',up:'M5.7 15 12 8.7l6.3 6.3',
  down:'M5.7 9 12 15.3l6.3-6.3',
  reveal:'M15 20h6v-6M9 4H3v6M21 10V4h-6M3 14v6h6M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  expand:'M10 14 19 5m-7 0h7v7M17 14v5q0 1-1 1H5q-1 0-1-1V8q0-1 1-1h5',
  tour:'M5 18a8 8 0 1 1 14.2-.5M5 13v5h-4M10 9l5 3-5 3z',
  films:'M2.5 5h19v14h-19ZM6 5v14m12-14v14M3 10h3m12 0h3M3 14h3m12 0h3m-11-4.5 4 2.5-4 2.5z',
  copy:'M9 9h12v12H9zM15 5V3H3v12h2',
  guide:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9q0-3 3-3 3.4 0 3 3-.2 1-2 2.4-1 .7-1 2.6m0 3h.01',
  stack:'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
  homeView:'M5.7 11.2a6.5 6.5 0 1 0 1.7-4.4L3 11m0-6v6h6'
};
const series={
  share:'M12 2C11 5 5 11 5 15c0 9 14 9 14 0 0-4-6-10-7-13ZM9 13q-1 4 2 5',
  room:'M2 14c0-4 3-9 9-9s11 2 11 9c0 4-3 5-8 5H8q-6 0-6-5ZM6 13q1-4 5-4M17 14h1',
  side:'M2 19q6-2 10-1t10 0M3 12h18M11 2q4 0 4 4t-4 4-5-4 5-4ZM17 7l3 2m-15 6h4',
  touch:'M4 20l-2-8 8-8q7-4 10 2m-3 1 1.5 3 1-2.5M5 20l5-8 10 2',
  brood:'M7 7c6-7 11-5 9 0-2 6-15 7-9 0Zm7 9c0-5 7-10 8-5s-7 13-8 5Zm-10-2c3-1 10 4 8 7-3 4-14-5-8-7Z',
  eye:'M20 12a8 9 0 1 1-16 0 8 9 0 1 1 16 0M8 10l4-2 4 2v4l-4 2-4-2zM8 10 5 8m11 2 3-2m-3 6 3 2M8 14l-3 2m7-8V4m0 12v4',
  jaw:'M5 4Q1 16 10 21l-2-5 2-1-2-3 2-2-1-5zM19 4q4 12-5 17l2-5-2-1 2-3-2-2 1-5z',
  scar:'M3 17q-1-12 7-13t11 5l-3 2 3 2-1 6-8 1ZM8 13q2-3 8-2-3 4-8 2Zm3 3 5 1',
  toe:'M2 6q2-3 5-3l6 8 1 4 4 2 2 2-3 2m3-2h2M13 12l-3 2-3-6-5-2M9 12l3 5 5 2',
  nurse:'M9 13Q3 17 5 20q3 3 7-4M10 12l2-4 5 3-3 4-4-3ZM13 7q2-6 6-4t0 6l-3-1M9 10 4 7m9 8 4 5m0-7 5 2M7 13H1',
  plan:'M4 3v17h16V3ZM4 10h6l4 4h6M12 5v6m-2 3v6M17 8h.1',
  tail:'M3 12C3 4 18 0 21 9s-7 14-14 10q-4-2-4-7ZM7 7q-2 4 2 12M12 5q-4 7 2 15M16 5q-3 8 2 13'
};
export function symbol(key,svg=false){
  return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(svg?series[key]:paths[key])+'"/></svg>'
}
// Only available within the portal. The downloaded study stays self-contained.
export function playOnIsland(host,index=0){
  if(!location.pathname.startsWith('/apps/ants/'))return null;
  const a=el('a','reel','看这一幕的短片 ↗',host);
  a.href='/#screen/third/'+(index+1);
  a.rel='noopener';
  a.target='_blank';
  return a
}
export function el(tag,cls='',text,host){
  const n=document.createElement(tag);
  if(cls)n.className='dn-'+cls;
  if(text!=null)n.textContent=text;
  host?.append(n);
  return n
}
export function icon(button,key,title){
  button.innerHTML=symbol(key);
  if(title){button.title=title;button.setAttribute('aria-label',title)}
  return button
}
export function button(parent,cls,label,title,click,key){
  const n=el('button',cls,null,parent);n.type='button';
  if(title){
    n.setAttribute('aria-label',title);
    n.title=title
  }
  if(key)n.innerHTML=symbol(key);
  if(label)el('span','',label,n);
  n.onclick=click;return n
}
export function check(node,on){node.setAttribute('aria-pressed',String(!!on))}
export const pad=x=>String(x).padStart(2,'0');
export const clock=h=>'第 '+(1+Math.floor(h/24))+' 天 '+pad((h+14)%24)+':00';
export const round=v=>Number((+v).toFixed(1));
export const percent=v=>round(100*v)+'%';
