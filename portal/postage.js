/* Two-ink relief print for the lighthouse correspondence. The edition year
 * and dates are typeset by the caller, so the original block can be reused. */
globalThis.QiPostage=(()=>{
  'use strict';
  const TAU=Math.PI*2,{sin,cos,floor,min,abs}=Math;
  const seed=initial=>()=>((initial=Math.imul(1664525,initial)+1013904223>>>0)/4294967296);
  function block(im,night=false) {
    const c=im.getContext('2d'),r=seed(7862),w=im.width,h=im.height;
    const light='#fff4ce',sand='#f4d69e',blue=night?'#204c60':'#57948e';
    const mist=night?'#387384':'#99b4a0',sea=night?'#144456':'#246a6b';
    const ink=night?'#06283a':'#0e4249',black=night?'#061e2b':'#10353a';
    const rust='#bd4d32',sun=night?'#fbe9ac':'#e97642',gold='#f6b054';
    c.save();c.scale(w/960,h/686);
    c.lineCap='round';c.lineJoin='round';
    function path(d,col,stroke=0) {
      const p=new Path2D(d);
      if(stroke){c.lineWidth=stroke;c.strokeStyle=col;c.stroke(p)}
      else {c.fillStyle=col;c.fill(p)}
    }
    function line(x,y,a,b,col,t=1) {
      c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=t;c.stroke();
    }
    function blob(x,y,rx,ry,col,theta=0) {
      c.beginPath();c.ellipse(x,y,rx,ry,theta,0,TAU);c.fillStyle=col;c.fill();
    }
    const rect=(x,y,u,v,col)=>{c.fillStyle=col;c.fillRect(x,y,u,v)};
    rect(0,0,960,690,night?'#12364a':light);
    const sky=c.createLinearGradient(0,0,0,390);
    sky.addColorStop(0,night?'#0e334a':'#5b948b');sky.addColorStop(.75,night?'#285970':'#e6d1a3');
    sky.addColorStop(1,night?'#d08b68':light);rect(0,0,960,402,sky);
    // Carved horizontal lines and the small irregularities of a second ink pass.
    for(let j=0;j<55;j++){
      const y=j*6.65;
      c.globalAlpha=r()*.14+.027;
      for(let x=-10;x<960;){
        const len=14+r()**2*233;
        blob(x+len*.5,y+r()*1.8,len*.64,.38+r()*.64,light);
        x+=len+2+r()*12;
      }
    }
    c.globalAlpha=1;
    for(let i=0;i<(night?283:31);i++) {
      const x=960*r(),y=r()*320;
      const k=night?r()*1.8+.39:r()*1.57;
      blob(x,y,k,k,light);
      if(i%26===0){
        blob(x,y,4.36*k,.57*k,light);blob(x,y,.44*k,3*k,light);
      }
    }
    for(let i=1;i<4;i++){
      c.beginPath();c.arc(324,243,132+i*14,0,TAU);c.strokeStyle=light;c.lineWidth=1;c.globalAlpha=.49/i;c.stroke();
    }
    c.globalAlpha=1;
    blob(324,243,129,129,sun);
    for(let j=0;j<56;j++){
      const t=j/56, d=129*Math.sqrt(1-(t*1.49-.49)**2);
      c.globalAlpha=.069+r()*.09;
      blob(324+(r()-.5)*15,181+t*191,d,.6+r()*.85,light);
    }
    c.globalAlpha=1;
    function cloud(x,y,s){
      c.save();c.translate(x,y);c.scale(s,s);
      path('M-193 3l56-7 18-6 29-1 18-6 12 1q18-18 39-19 20-6 43 9 18-4 45 11l49 5 14 5 58 5-76 2-84 6-115-3z',night?mist:light);
      path('M-137-4l40-2 49-10 21-2 18-7 25 5 20 3-26 3-38 1-42 8-41 1z',night?blue:sand);
      for(let i=0;i<9;i++)blob((r()-.5)*354,6+r()*17,r()*83,1.15,night?blue:light,-.023);
      c.restore();
    }
    cloud(45,151,.88);cloud(136,286,1.33);cloud(712,210,1.06);cloud(915,152,1.45);
    cloud(499,318,.81);
    function bird(x,y,d,k,col) {
      c.save();c.translate(x,y);c.rotate(k);c.scale(d,d);
      path('M-43 -16 Q-11 -15 0 0 Q11 -15 40 -16 Q15 -10 5 5 L0 8 L-6 5 Q-17 -9 -43 -16Z',col);
      path('M-41 -17Q-17 -17-1 -2M5 -3Q19-16 37-17',light,1.5);
      c.restore();
    }
    bird(488,86,.85,-.14,black);bird(544,125,.39,.24,ink);bird(411,67,.42,-.04,ink);
    bird(302,198,.61,.22,ink);bird(266,213,.29,.17,ink);
    for(let n=0;n<3;n++) {
      const base=363+n*21, tone=[mist,blue,sea][n];
      let points='M-20 430';
      const height=x=>base-(15+n*6)*(1+sin(x*.022+3*n))*(.79+.27*sin(x*.058))+r()*6
        -38*(1-n*.18)*sin(x*.008+1.24+n*.29)**2;
      for(let x=-10;x<980;x+=7)points+='L'+x+' '+height(x).toFixed(1);
      path(points+'V437H-15Z',tone);
      for(let i=0;i<63;i++){
        const x=r()*960;
        c.globalAlpha=r()*.52;line(x,height(x)+2,x-22,height(x)+44,light,.85+r()*1.35);
      }
      c.globalAlpha=1;
    }
    rect(0,404,960,302,sea);
    for(let k=0;k<112;k++) {
      const y=403+k*2.78, v=k/112;
      for(let x=-120;x<960;) {
        const n=9+r()**2*(81+v*204), a=x+r()*9;
        c.globalAlpha=.24+.44*r();
        const color=abs(a-325)<82+r()*v*54?(r()<.5?light:gold):r()<.5?mist:ink;
        blob(a+n*.33,y+r()*4,n*.59,.45+r()*(1.53+v),color,.017*(r()-.5));x+=n+11;
      }
    }
    c.globalAlpha=1;
    // Tiny sail passing through the reflection.
    path('M228 475l81-3-14 12-51 1z',black);
    path('M271 395L268 469 232 469Q260 441 271 395Z',light);
    path('M277 411L278 468 305 468Q282 447 277 411Z',gold);
    line(274,397,274,475,ink,2.5);
    blob(263,486,47,2,light);
    for(let k=0;k<15;k++) {
      const x=275+r()*27-17;blob(x,488+k*2.6,26*r(),1,ink);
    }
    path('M264 615l56-36 79-25 60-48 58-7 53-61L612 388l56-4 36 12 76-24 83-26 105-9v382H180z',black);
    path('M311 588l83-40 53-50 57-10 51-48 44-38 67-22 73 9 98-44 133-25v45l-125 47-53 15-31 42-101-15-77 59-108 5-36 31z',sea);
    path('M396 545l48-49 64-25 47-45 42-37 97-20 99-9 43-21 126-45 3 53-145 43-39 31-99-6-74 20-52 22-69 36z',night?'#a76c47':'#db9b54');
    path('M443 504l35-20 47-23 17-22 64-34 63-6 133-21 42-30 111-26',sand,5.5);
    for (let i=0;i<138;i++){
      const x=396+r()*613,y=578-(x-398)*.342+r()*134-21;
      const len=8+r()**2*79;
      c.globalAlpha=.13+r()*.61;
      path('M'+x+' '+y+'l'+len+' '+(-len*.82)+' -12 27z',r()<.62?blue:ink);
    }
    c.globalAlpha=1;
    function pine(x,y,h,shade) {
      c.save();c.translate(x,y);c.scale(h/170,h/170);c.rotate(-.09);
      path('M-4 0L2-170 7 0Z',shade);
      for(let i=0;i<16;i++){
        const b=-166+i*8.8,d=4+i*2.83;
        for(const side of [1,-1]){
          c.save();c.scale(side,1);
          path('M0 '+b+'l'+d+' '+(d*(.58+.34*r()))+' -10 -1 6 5 -12 -3 -5 3 L0 '+(b+12)+'Z',shade);
          c.restore();
        }
      }
      c.restore();
    }
    for(let i=0;i<18;i++) {
      const x=728+r()*244;pine(x,394-(x-728)*.22,(x-681)*(.33+.62*r()),i%3?ink:black);
    }
    for(let i=0;i<9;i++)pine(485+r()*95,471-r()*42,31+r()*65,i%2?black:ink);
    // Lantern house and the keeper's cottage.
    path('M534 413v-52l35-28 44 14 24 30v35z',light);
    path('M582 361h49v50h-49z',sand);
    path('M521 363l41-35 68 2 25 32-74 1-18-21-33 24z',rust);
    path('M528 362l35-27 21 26 67 2',ink,4);
    rect(548,382,14,31,black);rect(597,375,16,14,black);rect(599,377,12,10,gold);
    rect(595,315,9,17,black);rect(592,313,15,4,ink);
    // Alternating paint bands follow the taper of the tower.
    c.save();
    const shell='M613 393L633 164H692L711 393Q659 403 613 393Z';
    path(shell,light);c.clip(new Path2D(shell));
    for(const y of [206,302])path('M600 '+y+'q62 13 120 1v42q-51 12-120 0z',rust);
    path('M667 162L682 394h80V166Z','#182e4085');
    path('M682 161L700 396h25v-230z','#122e38aa');
    for(let j=0;j<46;j++) {
      const y=179+r()*212;
      c.globalAlpha=.39;
      line(677+r()*5,y,705,y-12,ink,1.2);
    }
    c.globalAlpha=1;c.restore();
    path(shell,ink,4.5);
    for(const y of [191,231,272,315]) {
      rect(647,y,11,21,black);rect(649,y+3,7,14,gold);
      line(644,y+20,661,y+20,ink,3.2);
    }
    path('M646 397v-28q10-22 23 0v29z',black);
    path('M639 174l-23-22v-7h94v8l-19 20z',ink);
    path('M629 156l15 15h28l-4-15z',blue);
    rect(635,100,56,43,gold);rect(647,104,32,37,light);
    for(const x of [635,647,678,690])rect(x,100,4,47,ink);
    rect(633,102,62,4,ink);rect(633,122,59,3,ink);
    path('M624 100q11-15 33-23l6-11 9 11q22 8 30 23z',rust);
    path('M667 75q9 7 12 25h23z',ink);
    line(662,70,662,48,black,4);blob(662,60,7,7,ink);
    line(623,102,702,102,ink,6);
    line(611,131,713,131,ink,3);
    for(let x=613;x<714;x+=12.5)line(x,131,x,148,ink,2.7);
    blob(662,119,8.5,8.5,light);
    c.globalAlpha=night?.39:.34;
    const beam=c.createLinearGradient(0,116,641,116);
    beam.addColorStop(0,'#fff4ce00');beam.addColorStop(1,light);
    path('M636 112L0 3v141l636-19Z',beam);
    path('M693 113L960 61v99l-267-35Z',light);c.globalAlpha=1;
    path('M500 432l54-18 45 3 54-17 97-10-29 11-54 6-37 19-49 5-35 20z',night?'#466164':'#bd824c');
    for(let i=0;i<60;i++){
      const x=r()*218+507,y=577-.26*x+r()*17;
      blob(x,y,1.1+r()*5,.77+r()*1.7,i%4===0?light:ink);
    }
    for(let i=0;i<29;i++){
      const x=710+r()*284;
      pine(x,525+r()*124,70+(x-700)*r(),i%3?black:ink);
    }
    path('M0 686v-90l62-16 64 27 67-16 95 27 207-72 124 7 180-53 165-47v235z',black);
    for(let i=0;i<138;i++){
      const x=r()*960,y=665-sin(x*.014)*11-r()*45-Math.max(0,(x-440)*.17);
      const k=5+37*r();
      c.globalAlpha=.26+r()*.54;
      path('M'+x+' '+y+'q-25 4-66 '+k+'l43 -10z',i%3?sea:blue);
    }
    c.globalAlpha=1;
    // A few seedheads cut through the dark foreground.
    for(const x0 of [0,25,119,140,176,219,845,908,942,958]) {
      const k=84+r()*149, dx=(r()-.45)*79;
      const x=x0+dx,y=691-k;
      const col=r()>.5?sand:blue;
      path('M'+x0+' 693q'+(dx*.48)+' -'+(k*.49)+' '+dx+' -'+k,col,2.7);
      for(let i=0;i<8;i++){
        const s=i%2===1?-1:1, px=x-dx*6.8*i/k;
        blob(px+5*s,y+i*6.8,2.7,11-i*.27,col,s*.69);
      }
    }
    // Random flecks in the ink, with a fixed seed for export consistency.
    for(let i=0;i<47810;i++){
      c.globalAlpha=r()*.188;
      rect(960*r(),686*r(),.5+r()*1.5,.3+r()*.92,i%2?light:ink);
    }
    c.restore();return im;
  }
  return {block};
})();
