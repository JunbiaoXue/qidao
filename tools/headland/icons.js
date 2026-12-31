/* Small line drawings at a common optical weight. */
export const paths={
  back:'M14 5l-7 7 7 7M7 12h14',
  day:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2M12 21v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  dusk:'M2 16h20M6 16a6 6 0 1 1 12 0M5 20h14M12 2v2m-8 3 2 2m14-2-2 2',
  night:'M19.5 15a8 8 0 0 1-10-11 9 9 0 1 0 10 11ZM18 2l.9 3L22 6l-3.1.8L18 10l-1-3.2L14 6l3-.9Z',
  rain:'M4.5 15a4 4 0 0 1 1-7.9A6.4 6.4 0 0 1 18 8a3.9 3.9 0 0 1 1.5 7.1M10 14l-2.2 5m7.7-5-2.6 6.7',
  sound:'M3 10h4l5-5v14l-5-5H3ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
  mute:'M3 10h4l5-5v14l-5-5H3ZM16.5 9.5l5 5m-5 0 5-5',
  full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',shrink:'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6',
  pause:'M7 5v14M17 5v14',play:'M6 4l13 8-13 8Z',
  photo:'M2 9q0-2 2-2h3l1.8-3h6.4L17 7h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  eye:'M2 12q10-14 20 0Q12 26 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  restore:'M4 4h16v16H4ZM9 20v-7H4m9-4h4m-4 4h4',
  way:'M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0M9.87 10 17 7l-3.1 7L7 17Z',
  plus:'M4 12h16M12 4v16',minus:'M4 12h16',
  flat:'M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
  bay:'M2 15q2.5 2 5 0t5 0 5 0 5 0M2 20q2.5 2 5 0t5 0 5 0 5 0M6 11L13 3v8Zm10-6 3 6h-3Z',
  pier:'M4 9l2 7q6 5 12 0l2-7-8-3Zm8-3V3m0 3v10M3 20q2 2 4 0m10 0q2 2 4 0',
  house:'M3 10l9-7 9 7M5 9v11h14V9m-9 11v-7h4v7M16 6V3h2v5',
  lamp:'M4 21h16M7 21l1.6-10h6.8L17 21M6 11h12M9 10V6h6v4M8 6l4-3 4 3M12 3V1m0 14v2M2 5l3.5 1M2 10l3.5-1M22 5l-3.5 1M22 10l-3.5-1',
  pine:'M12 2 6.5 9h3l-5 5h3L3 19h18l-4.5-5h3l-5-5h3ZM12 19v3',
  flight:'M2 7q6-.7 10 4 3-6 10-7-6 4-9 12l2 3-3-1-3 2 1-4Q6 9 2 7Z',
  post:'M3 5h18v14H3zm0 0 9 8 9-8',
  arrow:'M4 12h16m-6-6 6 6-6 6',close:'M5 5l14 14M5 19 19 5',
  more:'M12.8 5a.8.8 0 1 1-1.6 0 .8.8 0 1 1 1.6 0M12.8 12a.8.8 0 1 1-1.6 0 .8.8 0 1 1 1.6 0M12.8 19a.8.8 0 1 1-1.6 0 .8.8 0 1 1 1.6 0'
};
export function icon(k){
  const space='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(space,'svg'),p=document.createElementNS(space,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  p.setAttribute('d',paths[k]);svg.append(p);
  return svg
}
