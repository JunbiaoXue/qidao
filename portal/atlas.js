/* 沿岸漫游 · Seven habitats on the same plate. Static marks are inked once at
 * device resolution. The second, transparent surface carries only the moving
 * water, wildlife and lights, and sleeps when the map is off screen. */
globalThis.QiAtlas=(()=>{
  'use strict';
  const W=1480,H=630;
  const {PI,cos,sin,pow,abs,min,max,sqrt,round,floor,hypot}=Math;
  const TAU=2*PI;
  const random=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
  function colors(g,stops){
    stops.forEach((color,i)=>Array.isArray(color)?g.addColorStop(...color):g.addColorStop(i/(stops.length-1),color));
    return g;
  }
  function pen(c){
    const ink=(d,col,width=0)=>{
      if(!col)return;
      const p=typeof d==='string'?new Path2D(d):d;
      if(width){c.lineWidth=width;c.strokeStyle=col;c.stroke(p)}
      else {c.fillStyle=col;c.fill(p)}
    };
    const oval=(x,y,rx,ry,col,a=0)=>{
      c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fill();
    };
    const dot=(x,y,r,col)=>oval(x,y,r,r,col);
    const flare=(x,y,r,tone,alpha=1)=>{
      const o=c.globalAlpha;c.globalAlpha=o*alpha;
      c.fillStyle=colors(c.createRadialGradient(x,y,0,x,y,r),[tone+'a2',[.22,tone+'46'],[.64,tone+'11'],tone+'00']);
      c.fillRect(x-r,y-r,2*r,2*r);c.globalAlpha=o;
    };
    const line=(x,y,X,Y,col,w)=>{
      c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke();
    };
    const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
    return {ink,oval,dot,flare,line,rect};
  }
  function fit(canvas,w,h,limit){
    const factor=min(limit,3660/w,2400/h);
    canvas.width=round(w*factor);canvas.height=round(h*factor);
    const c=canvas.getContext('2d'),ratio=min(1,max(.29,w/h*H/W));
    c.scale(canvas.width/W,canvas.height/H);c.lineCap=c.lineJoin='round';
    // Round stones, fruit and trunks retain their shape on a portrait screen.
    // Terrain follows the positions of the accessible map controls exactly.
    const place=(x,y,k,f,tilt=0)=>{
      c.save();c.translate(x,y);c.scale(k/pow(ratio,.56),k*pow(ratio,.44));
      if(tilt)c.rotate(tilt);
      f();c.restore();
    };
    return {c,ratio,place,...pen(c)};
  }
  function paint(canvas,config,w=canvas.clientWidth,h=canvas.clientHeight,dpr=globalThis.devicePixelRatio||1) {
    if(!w||!h)return;
    const {stage,rain,month}=config,night=stage==='night',dusk=stage==='dusk';
    const {c,place,ratio,ink,oval,dot,flare,line,rect}=fit(canvas,w,h,min(2.35,max(1.55,dpr)));
    let rnd=random(9315);
    const pick=a=>a[floor(rnd()*a.length)];
    const tint=(a,b,d)=>night?d:dusk?b:a;
    const grade=(a,b,...stops)=>colors(c.createLinearGradient(...a,...b),stops);
    const grad=(y,z,...stops)=>grade([0,y],[0,z],...stops);
    const ring=(x,y,rx,ry,color,l=1)=>{
      c.strokeStyle=color;c.lineWidth=l;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke();
    };
    const clip=(d,fn)=>{
      c.save();c.clip(new Path2D(d));fn();c.restore();
    };
    function cut(x,y,r,s,n,color,j=.22){
      c.beginPath();
      for(let i=0;i<n;i++){
        const a=i*TAU/n,k=1-j*.5+j*rnd();
        c.lineTo(x+r*k*cos(a),y+s*k*sin(a));
      }
      c.closePath();c.fillStyle=color;c.fill();
    }
    const winter=month<3||month>11,autumn=month>=9&&month<=11,spring=month>=3&&month<=5;
    const pine=['#102e32','#114443','#1b5c50','#478761','#84ac70'];
    const pineGold=['#273f36','#385937','#617f42','#99a557','#c9c56f'];
    const fruit=['#213d35','#325c38','#528139','#8ea549','#c5c66a'];
    const oak=autumn||winter?['#6a2a21','#953321','#ca5127','#eb792c','#ffbf50']:
       spring?['#385131','#597639','#93a93f','#c9c85a','#ffe580']:['#17483b','#23603e','#4d923a','#89b64b','#d1d96d'];
    const turf=winter?['#324a3d','#79783d','#bd974b','#d4b060','#627242']:
      autumn?['#24443a','#708046','#c49b41','#dbb75e','#587046']:
      spring?['#266153','#73a852','#b5c753','#c9d67c','#619353']:['#115049','#3d854d','#75ad55','#a0c45a','#428250'];
    const foam=tint('#e1fff4','#ffefc1','#8ecbce'),deep=tint('#0f5164','#264f61','#081c30');
    const stone=tint('#193f46','#323f49','#0c2534');
    const sand=tint('#ecd08e','#ffca80','#6c8b89'),gold=tint('#fff7b3','#ffcb76','#80dddd');
    const flowers=spring?['#fda5a5','#ffe5e0','#fff3c4']:autumn?['#ff9534','#ffd470','#f79448']:['#ffcc5e','#fff2b9','#fffef4'];
    // Surf, the deeper channel and broken reefs.
    const water=grad(293,630,tint('#37788000','#885d5b00','#0a263500'),
      [.24,tint('#418e91','#827475','#214452')],[.47,tint('#1e8b90','#356d79','#13394e')],
      [.74,tint('#12757e','#195567','#0a2f44')],deep);
    rect(0,293,W,337,water);
    const sun=tint('#ffe598','#f8a451','#92e0db');
    for(let i=0;i<1200;i++){
      const y=323+rnd()*307,x=770+rnd()*740,k=(y-300)/330;
      oval(x,y,1+(11+k*16)*rnd(),.2+.96*rnd(),pick([foam+'48',foam+'26',deep+'55','#eff7f41f']),.04*sin(x*.04));
    }
    for(let i=0;i<140;i++){
      const y=320+rnd()*280,x=(night?945:880)+(rnd()-.5)*(86+(y-300)*.99);
      oval(x,y,1+15*rnd(),rnd()+.3,sun+'6c');
    }
    const pool='M780 477Q845 466 868 477C906 487 937 465 972 479L989 495 1047 513 1063 541 1032 550 977 552 924 567 872 556Q855 551 824 557L795 559 759 552 713 556 694 548 720 536 714 526 754 515 745 502Z';
    function coral(x,y,s,col){
      place(x,y,s,()=>{
        const arm=(x,y,t,d,n)=>{
          const X=x+sin(t)*d,Y=y-cos(t)*d;
          line(x,y,X,Y,col,.54+n*.61);
          if(n>0){
            arm(X,Y,t*.68+.22+rnd()*.51,d*(.48+.37*rnd()),n-1);
            arm(X,Y,t*.68-.23-rnd()*.36,d*(.53+.27*rnd()),n-1);
          }else dot(X,Y,1.55,'#ffc99592');
        };
        for(let i=-2;i<3;i++)arm(0,0,i*.68,rnd()*7+5,3);
      });
    }
    for(const [u,v,sz] of [[1446,504,1.3],[1325,555,1.9],[1437,612,1.9],[1196,528,1],[1344,445,.7],[1105,578,.86]]){
      oval(u,v,74*sz,29*sz,'#25b69c20',-.17);
      for(let i=0;i<70;i++){
        const k=sz*(.12+rnd()),x=u+sz*(rnd()-.5)*114,y=v+sz*(rnd()-.5)*31-(x-u)*.14;
        cut(x,y,8*k+1,5*k+1,8,pick(['#4ce3ba44','#b2d77f5c','#77bac36b','#1b37566c','#63b7b98f','#73d4ad4a']));
      }
      if(sz>1.2)coral(u+6,v+3,sz*.48,night?'#507579ba':'#ff7755ad');
    }
    // Two different shelves enclose the freshwater spring and the reed backwater.
    const coast='M-80 298L250 260 530 260 750 284 840 281 947 287 1020 318 1054 335 1107 350 1129 365 1114 379 1062 377 1010 366 956 364 913 376 952 395 1018 391 1066 399 1103 386 1149 412 1135 435 1122 441 1140 462 1180 477 1195 502 1168 514 1143 520 1130 544 1078 555 1044 582 1001 581 968 603 918 598 894 611 810 602 748 606 725 620 653 618 591 657H-80Z';
    const grass='M-80 242Q104 212 224 237Q307 233 365 234T501 256Q648 217 735 248T856 278Q948 247 1013 305L1045 328 1104 357 1098 367 1008 352 968 350 914 358 883 369 891 386 945 402 996 397 1040 402 1092 395 1135 419 1109 429 1051 416 1004 440 1087 447 1139 479 1154 495 1119 511 1121 531 1066 543 1014 561 995 572 938 585 868 572 804 588 742 586 711 606 640 593 530 650H-80Z';
    clip('M800 630V360L940 372 998 354 1055 328 1480 300V650Z',()=>{
      ink(coast,'#a6ebda35',28);ink(coast,foam+'5b',16);ink(coast,foam+'8c',8);
    });
    ink(coast,grad(300,600,'#cfb775',sand,'#bb935d'));
    ink(coast,stone,3.3);
    ink('M641 615L729 588 818 583 852 564 949 578 1104 540 1181 485 1196 501 1168 514 1140 517 1127 541 1075 554 1043 572 1000 574 974 591 921 586 852 578 818 593 754 598 718 611 676 606Z',stone);
    ink('M738 588L797 576 849 564 791 588 757 594ZM1144 480L1180 488 1194 500 1173 494 1134 510 1160 485Z','#dfb36a');
    ink(grass,grad(190,643,turf[0],turf[1],turf[3],turf[2],turf[4],turf[0]));
    clip(grass,()=>{
      ink('M-16 324Q242 270 403 328T761 286Q880 246 1006 295L974 238 0 101Z','#143d4267');
      ink('M-40 391Q217 350 360 423T650 409Q843 337 925 354L1031 319 1080 379 857 456 719 453 526 496 260 462 0 494Z','#f6d87949');
      ink('M-40 524Q196 437 330 481T721 571Q765 580 837 563L811 660H-33Z','#173e3a54');
      ink('M663 476Q852 420 988 446L1222 420 1179 539 1091 500 998 515Q742 476 663 476Z','#264d4659');
      for(let i=0;i<3300;i++){
        const x=rnd()*1195,y=209+rnd()*423;
        const shade=sin(x*.021+y*.012)+.42*cos(x*.047-y*.074)+.23*sin(.19*x+y*.15);
        oval(x,y,.7+pow(rnd(),3)*14,.4+rnd()*1.36,shade>0?pick(['#f6d46c57','#fff2aa5b','#dab45855']):pick(['#193e4350','#4770416c','#123f3942']),rnd()*.22-.17);
      }
    });

    // A shaded footpath with individual sleepers at its two crossings.
    const road='M-50 560Q47 508 136 510C242 509 206 440 283 440C401 440 348 493 491 472S643 359 704 372Q781 394 838 362L891 329Q939 316 988 346';
    const turn='M204 489C254 449 234 433 227 402S202 374 238 345 M334 447Q478 471 516 387Q542 322 604 329Q640 331 693 371 M588 427C627 448 666 450 709 483Q748 506 777 502 M212 390Q259 431 349 391L366 388';
    for(const [p,scale] of [[road,1],[turn,.64]]){
      ink(p,'#222f3465',18*scale);ink(p,'#a27349',15*scale);ink(p,'#e3b76d',13.5*scale);ink(p,'#f9d797',8*scale);
      c.setLineDash([2,7,1,8,4,9]);ink(p,'#86544067',1.35*scale);c.setLineDash([]);
    }
    function rock(x,y,k,wet=true){
      if(wet){
        oval(x,y+2,32*k,3*k,deep+'aa');
        oval(x,y,27*k,2.4*k,foam+'af');
      }
      place(x,y,k,()=>{
        ink('M-21 1L-14 -7 -8 -14 2 -15 12 -11 19 -1 14 2 -9 3Z',stone);
        ink('M-21 1L-14 -7 -8 -14 1 -11 -6 -6 -9 -1Z','#597978');
        ink('M-14 -7L-8 -14 2 -15 10 -12 -3 -11Z','#abc19d');
        ink('M4 -11L10 -11 16 -5 11 -5 8 -7Z','#3f5857');
        ink('M-9 -14L1 -16 10 -12 -2 -13 -12 -10Z',sand);
        if(wet)ink('M-24 1L-12 0 3 2 20 0 11 2 26 3 0 4 -8 2Z',foam+'99');
      });
    }
    for(const a of [[875,609,.73],[960,612,1.36],[1009,585,1],[1097,573,1.39],[1116,568,.8],[1162,516,.57],[1208,493,.71],[1145,446,.9],[1242,478,.82],[1248,486,.66],[1192,526,.39],[1014,604,.47],[1139,389,.43],[1387,390,.93],[1412,391,.46]]){
      rock(...a);
    }
    // The marsh sits behind a bend in the footpath, facing the tidal strait.
    ink('M1132 377Q1059 345 987 347L935 349 908 358 862 366 847 379 866 394 901 396 928 411 1005 418 1058 408 1080 412 1114 400 1089 389 1098 377Z',
       grad(352,415,deep,'#387980','#83ac86','#385765'));
    ink('M1094 378Q1019 358 992 355T933 359L913 366 879 368 864 380 882 388 937 398 950 404 1006 407 1093 392 1140 416 1132 380Z',
      grade([886,390],[1102,374],'#245761','#60958e','#42888c',tint('#39878d','#727477','#344957')));
    ink('M1101 378L1112 371 1122 377 1137 382 1122 385 1093 381Z',stone);
    rock(1114,380,.47);rock(1123,383,.35);
    ink('M904 363L936 355 976 352 1033 360 1072 371 1084 376 1031 364 974 356 945 358Z','#ffe29a91');
    for(let i=0;i<145;i++){
      const x=875+rnd()*225,y=385+(rnd()-.5)*34;
      oval(x,y,.75+11*rnd(),.24+.86*rnd(),pick([gold+'8f','#f5f5c354','#112e5383','#6aa4a893']));
    }
    ink(pool,grad(470,560,'#173735','#12464b','#297479','#54988e','#77bf9d'));
    ink(pool,'#2f4e3c',7);ink(pool,'#f5d694',2.8);
    clip(pool,()=>{
      oval(902,490,151,22,'#0b304572');
      for(let i=0;i<267;i++){
        const x=701+rnd()*365,y=466+rnd()*108;
        oval(x,y,1+13*rnd(),.3+rnd(),pick(['#cff8d887','#cefdf431','#0c43597c','#479c9666']));
      }
      for(const [x,y] of [[785,521],[940,528]]){
        for(let i=1;i<=4;i++)ring(x,y,9*i,i*2.7,'#c3f9ea9c',i===1?1.82:.84);
        dot(x,y-2,3,'#caf5dc');dot(x-3,y-7,1,'#d2fff6');
      }
    });
    for(const a of [[729,554,.61],[757,560,.43],[829,568,.56],[843,570,.4],[1003,550,.45],[1021,552,.74],[967,479,.76],[948,478,.88],[911,480,.47],[758,493,.57],[739,503,.34],[695,553,.53],[686,550,.35]])rock(...a,false);
    function reeds(x,y,k,amount=14){
      place(x,y,k,()=>{
        for(let i=0;i<amount;i++){
          const u=(rnd()-.5)*23,v=u*(.35+rnd())+(rnd()-.5)*15,h=5+rnd()*24;
          const b=-h*.62;
          c.beginPath();c.moveTo(u-1.1,0);c.quadraticCurveTo(u,b,v,-h);c.quadraticCurveTo(u+2,b,u+.74,0);
          c.fillStyle=pick(['#28443e','#3d753f','#798b3f','#bec35e','#e1ae56']);c.fill();
          if(i%4===2){
            line(u,0,(u+v)/2,-h-6,'#5a5635',.92);
            oval((u+v)/2,-h-7,1.55,4.3,'#894a2b',.3*(v-u)/17);
          }
        }
      });
    }
    function lily(x,y,k,flower=false) {
      oval(x+1,y+2,k*1.22,.66*k,'#0e393a77');
      oval(x,y,k,.53*k,'#417b49',-.12);oval(x-1,y-.91,k*.79,.39*k,'#8cba5d',-.14);
      oval(x-2,y-1.8,k*.48,.46,'#ebdc7c');
      if(flower){
        oval(x+1,y-3,2,4,'#ffcebd',.59);oval(x-2,y-3,2,4,'#fb928d',-.72);
        oval(x,y-4,1.84,4,'#fff4d7',-.22);dot(x,y-3,1,'#ffab4e');
      }
    }
    for(let i=0;i<35;i++){
      const x=756+rnd()*255,y=544+sin(x*.05)*4+10*rnd();
      lily(x,y,2+rnd()*5.4,month>=4&&month<=9&&i%5===1);
    }
    for(let i=0;i<17;i++)lily(918+rnd()*110,388+15*rnd(),1.4+rnd()*4,i%11===1);
    function hedge(x,y,k,p=pine){
      oval(x,y+2,k*32,4*k,'#0c313660');
      place(x,y,k,()=>{
        for(let i=0;i<6;i++){
          const u=i*8-20,r=6+rnd()*9,v=-.5*r;
          cut(u,v,r,r,13,p[1]);cut(u-1,v-3,r*.83,r*.81,12,p[2]);cut(u-3,v-r*.8,r*.63,r*.3,8,p[3]);
        }
      });
    }
    function fir(x,y,k,p=pine,details=false){
      oval(x-4*k,y+1,19*k,3.8*k,'#0a353654',-.14);
      place(x,y,k,()=>{
        ink('M-2 0L-1 -36 1 -39 2 0Z','#382f25');
        const n=5+floor(3*rnd()),h=58+15*rnd(),skew=4*(rnd()-.4);
        for(let i=0;i<n;i++){
          const t=i/n,u=skew*t,v=-7-(h-26)*t,r=14*(1-t*.75)+5*rnd();
          const Y=v-r*1.1-12;
          c.fillStyle=p[i>n-4?1:0];
          c.beginPath();c.moveTo(u,Y);
          for(let j=-6;j<=6;j++){
            const z=j/6;
            c.lineTo(u+z*r*(.82+rnd()*.38),v-3*rnd()+cos(z*PI)*r*.17);
          }
          c.closePath();c.fill();
          c.fillStyle=p[i>n-3?3:2];
          c.beginPath();c.moveTo(u,Y);
          c.lineTo(u-r*.94,v-4);c.lineTo(u-r*.48,v-7);
          c.lineTo(u-r*.56,v-3);c.lineTo(u+1,v-10);
          c.lineTo(u+r*.57,v-6);c.closePath();c.fill();
          if(details){
            for(let j=0;j<4;j++){
              const X=u+(rnd()-.75)*r,B=v-5-rnd()*5;
              line(X-1,B,X+3,B-4,p[3+floor(2*rnd())],1);
            }
          }
        }
      });
    }
    // Low forest silhouettes soften one by one towards the far headland.
    rnd=random(27074);
    for(let row=0;row<3;row++){
      const p=[['#2f5b56','#366a58','#588758','#749352','#adbf6f'],
        ['#184640','#19574d','#377455','#71a158','#acc172'],pine][row];
      const end=1002-row*36;
      for(let x=-10;x<end;x+=7+rnd()*7){
        const y=194+x*.112+14*sin(x*.014)+10*cos(.027*x)+23*row;
        fir(x,y,.14+rnd()*.39,p);
      }
      if(row===0)rect(0,148,1030,182,grad(148,330,'#c5e2bf00','#dfd59522','#fff5cf00'));
    }
    for(let i=0;i<54;i++){
      const x=rnd()*775;
      fir(x,230+x*.114+31*rnd(),.32+rnd()*.75,i%6?pine:pineGold);
    }
    // Coarse foliage is built on top of forked limbs. The fruit trees use a
    // lower scaffold, so the orchard stays distinct from the old tallow tree.
    function crown(x,y,s,p,texture,fruiting=false) {
      const height=.78*s;
      cut(x,y,s,height,20,p[0],.35);
      cut(x-1,y-3,s*.98,height*.96,18,p[1],.4);
      for(let i=0;i<13;i++){
        const a=i*2.399,r=s*sqrt(i/13);
        const u=x+cos(a)*r,v=y-3+sin(a)*r*.75,d=s*(.3+rnd()*.38);
        const j=v<y+.34*s?1:0;
        cut(u,v,d,d*.72,11,p[j],.48);
        cut(u-d*.13,v-d*.28,d*.89,d*.67,12,p[j+1],.54);
        cut(u-d*.28,v-d*.55,d*.72,d*.38,10,p[j+2],.44);
        if(texture)for(let j=0;j<11;j++){
          const h=rnd()*TAU,rr=d*rnd(),X=u+rr*cos(h)-.1*d,Y=v+rr*.59*sin(h)-d*.4;
          const s=(1+rnd()*3)*min(d/17,1);
          const k=Y<v-.5*d?rnd()>.54?4:3:rnd()>.5?2:1;
          oval(X,Y,2.47*s,s,p[k],rnd()*2.45-1.5);
        }
      }
      if(fruiting)for(let i=0;i<6;i++){
        const a=rnd()*TAU,r=s*sqrt(rnd()),u=x+r*cos(a),v=y+sin(a)*r*.66;
        dot(u+.91,v+1.2,3.6,'#5b341e');dot(u,v,3.44,'#db441a');dot(u-1.12,v-1.3,1.76,'#ff9450');
        dot(u-1.5,v-1.91,.71,'#fffba7');
      }
    }
    function orchard(x,y,k) {
      oval(x-11*k,y+3,51*k,9*k,'#10383060',-.18);
      place(x,y,k,()=>{
        ink('M-11 1Q-1 -4 -4 -21L-24 -42 -4 -30 -2 -59 0 -63 4 -33 21 -48 23 -45 5 -23 4 -7 13 1Z','#382c25');
        ink('M-5 0L-1 -13 -1 -31 1 -28 2 -14 1 -4 6 1Z','#aa6333');
        for(const a of [[-18,-47,15],[18,-45,16],[-2,-62,19],[-4,-39,16]])crown(...a,fruit,false,true);
      });
    }
    function oldTree(x,y,k){
      oval(x-36,y+12,154,20,'#293b3273',-.15);
      oval(x-75,y+13,114,9,'#142f3255',-.14);
      place(x,y,k,()=>{
        for(let n=0;n<4;n++)crown(-80+n*47,-125-34*sin(n*1.2),31,oak,true);
        const trunk='M-42 5Q-19 -1 -16 -18Q-10 -48 -22 -68L-53 -87 -76 -124 -60 -113 -48 -99 -28 -94 -42 -136 -33 -155 -33 -131 -14 -101 -8 -118 -13 -140 1 -165 -1 -129 5 -106 28 -132 34 -159 39 -148 34 -125 17 -90 11 -68 36 -80 66 -111 66 -126 75 -119 68 -99 89 -105 102 -125 94 -101 58 -85 42 -68 16 -57 4 -37 10 -11 39 2 21 5 6 1 13 8 -10 8 -15 4Z';
        ink(trunk,'#392620');
        ink('M-33 4L-13 -12 -9 -41 -13 -64 -26 -75 -7 -68 -3 -51 0 -69 -7 -94 -5 -113 0 -98 2 -81 18 -110 11 -89 8 -67 23 -72 6 -56 1 -38 4 -15 2 1 -5 -8 -6 -24 -10 -4Z','#8c5436');
        ink('M-22 0L-10 -10 -7 -33 -5 -16 -6 -9 -15 1ZM-18 -69L-47 -89 -61 -112 -44 -95ZM3 -29L5 -45 12 -57 22 -62 8 -45Z','#dda864');
        for(const [u,v,r] of [[-85,-125,29],[75,-142,32],[30,-168,31],[-31,-163,42],[-72,-159,24],[3,-182,29],[88,-119,21],[-60,-112,25],[41,-129,33],[-17,-126,29],[-90,-100,18]])crown(u,v,r,oak,true);
        ink('M-53 -85L-86 -99 -92 -113 -85 -106 -79 -102 -59 -99 -73 -98ZM57 -88L72 -111 83 -115 73 -106 65 -91ZM1 -101L-12 -130 -29 -143 -8 -134 -1 -120 9 -138Z','#49291d');
        if(winter||autumn){
          for(let i=0;i<120;i++){
            const x=(rnd()-.5)*225,y=rnd()*54-32;
            oval(x,y,3+rnd()*3,.85+rnd(),pick(oak.slice(1)),rnd()*1.05-.5);
          }
          for(let i=0;i<29;i++)oval(-113+229*rnd(),-12-rnd()*103,1.74+rnd()*3.05,1.38,pick(oak.slice(1)),rnd()*PI);
        }
      });
    }
    function home(x,y,k){
      place(x,y,k,()=>{
        oval(0,0,62,9,'#152e3677',-.08);
        ink('M-39 0V-37L-20 -62 34 -56 42 -29V0Z','#533628');
        ink('M-39 -1V-37L-19 -57 3 -31V1Z','#edd799');
        ink('M3 -3V-32L42 -28V0Z','#af6a3d');
        ink('M-24 -2V-24H-13V-2M-35 -17V-30H-28V-17M11 -24H21V-13H11M28 -24H37V-13H28Z','#29322b');
        ink('M-41 -38L-18 -66 30 -59 51 -29 3 -29 -18 -57 -44 -28 -49 -29Z','#583431');
        ink('M-17 -63L32 -60 51 -32 6 -34Z','#bc4026');
        ink('M-14 -63L31 -61 33 -56 -7 -58 11 -36 5 -34Z','#ed7744');
        ink('M-45 -34L-19 -68 31 -62 -16 -63Z','#fdd588');
        ink('M-21 -39H-16V-32H-21ZM-39 -4H3V0H-39Z','#7b4a31');
        ink('M19 -55V-74H25V-54Z',stone);
        ink('M18 -74H26V-70H18Z','#d6bf82');
        line(1,-30,0,1,'#4a2723',2.5);
        for(let i=0;i<4;i++)line(6+7*i,-57,22+7*i,-35,'#792121',.94);
      });
    }
    for(let i=0;i<17;i++)hedge(345+20*i,309+sin(i*.58)*12+rnd()*16,.75,i%3?pine:pineGold);
    for(let i=0;i<9;i++)fir(771+17*i,322+8*rnd(),.5+.37*rnd());
    home(823,343,.8);
    for(let i=0;i<7;i++)fir(983+17*i,331+3.38*i+rnd()*8,.42+.2*rnd(),pine,true);
    for(let i=0;i<9;i++)orchard(540+47*(i%5)+(i>4?14:0),310+(i>4?32:0)+8*sin(i),.72+.22*rnd());
    for(let i=0;i<12;i++){
      const x=582+rnd()*169,y=335+rnd()*22;
      oval(x,y+2,4,1.1,'#5334286a');dot(x,y,2.24,'#db5525');dot(x-1,y-1,.93,'#ffb364');
    }
    for(let i=0;i<18;i++)fir(rnd()*133,304+79*rnd(),.52+rnd()*1.04,i%3?pine:pineGold,true);
    for(let i=0;i<14;i++){
      const x=rnd()*170+277;
      fir(x,296+42*rnd(),.62+rnd()*.51,i%3?pine:pineGold,true);
    }
    oldTree(209,351,ratio<.75?.85:.94);
    rnd=random(6790);
    function mushroom(x,y,s,p){
      place(x,y,s,()=>{
        ink('M-2 3C-4 -1 2 -8 -1 -16L2 -17Q1 -6 5 3Z','#f5cc93');
        ink('M-2 1L1 -10 3 1Z','#fff2cb');
        ink('M-11 -13Q-7 -31 3 -25Q12 -21 12 -15Q0 -11 -11 -13Z','#411f21');
        ink('M-11 -14Q-6 -28 2 -25Q8 -23 12 -16Z',p);
        ink('M-8 -16Q-4 -23 1 -24Q-5 -18 -3 -17Z','#ffc783');
        oval(0,-14,10,2.6,'#f6d6aa',-.09);oval(2,-14.7,8.8,1.5,'#d3804b',-.07);
        dot(-1,-22,1.3,'#fff1bf');dot(-4,-18,1.14,'#ffefb4');dot(4,-21,.9,'#ffcc9b');
      },(rnd()-.5)*.38);
    }
    function log(x,y,k){
      oval(x,y+13,99*k,15*k,'#132e308e',-.1);
      place(x,y,k,()=>{
        ink('M-68 3L-63 -16 -27 -18 -40 -36 -32 -37 -13 -21 12 -24 20 -35 29 -38 23 -21 56 -25 70 -20 69 3 24 6 -56 20Z','#482a24');
        ink('M-68 3L-61 -16 28 -24 63 -24 57 -9 -55 12Z','#855137');
        ink('M-63 -15L-40 -18 -41 -23 -35 -24 -29 -19 53 -25 58 -22 -10 -11 -30 -13Z','#e2aa5d');
        for(let i=0;i<22;i++){
          const x=rnd()*94-49,y=-x*.11+rnd()*22-13;
          line(x,y,x+6+rnd()*15,y-2,pick(['#6d341c','#422822','#c07842']),1.1+rnd());
        }
        oval(65,-11,11,16,'#391e15',-.08);oval(65,-11,8.7,14.6,'#ecb879');oval(66,-11,6.3,11.6,'#b56a31');
        ring(66,-11,4.3,8,'#ffd58a',1);ring(66,-11,2,4,'#7c4125',1);
        for(let i=0;i<29;i++){
          const x=rnd()*100-53;
          cut(x,-x*.11-17,2+rnd()*8,5,9,pick(pineGold.slice(1,4)));
        }
      });
      for(const [u,v,s] of [[-48,-8,1.1],[-24,-16,1.48],[2,-14,.86],[18,-15,.7],[56,11,.87],[77,10,.63],[-68,22,.56],[-55,20,.83]]){
        mushroom(x+u*k,y+v*k,s*k,u>0?'#ba5b2e':'#d24b22');
      }
    }
    const blade=(x,y,k,p=turf)=>{
      for(let i=0;i<7;i++){
        const u=(i-3)*1.36*k;
        const d=3*k+rnd()*9*k;
        c.beginPath();c.moveTo(x+u*.3,y);c.lineTo(x+u*1.3,y-d);
        c.lineTo(x+u*.3+1.83*k,y);c.fillStyle=pick(p);c.fill();
      }
    };
    for(let i=0;i<92;i++){
      const x=rnd()*424,y=403+50*sin(x*.016)+rnd()*42;
      if(x>158)continue;
      blade(x,y,.52+rnd()*.8,pine);
    }
    for(let i=0;i<120;i++){
      const x=abs(cos(i))*332+300,y=341+29*abs(sin(i))+rnd()*65;
      if(x<343||x>492&&x<538)continue;
      blade(x,y,.4+rnd()*.56);
    }
    for(let i=0;i<12;i++)hedge(213+21*i,365+17*sin(.9*i),.6+rnd()*.5,i%2?pine:pineGold);
    log(430,397,ratio<.7?.78:1);
    for(let i=0;i<14;i++)fir(10*i-14,383+68*sin(i*.38)+10*rnd(),.77+rnd()*.92,i%4?pine:pineGold,true);
    function pier(x,y,k){
      place(x,y,k,()=>{
        ink('M-34 -8L38 -5 48 3 16 8 -25 5Z','#0d303e82');
        ink('M-33 -8L-22 1 49 3 48 0Z','#51362a');
        for(let j=0;j<12;j++){
          const u=-34+j*6,v=-15+j*.37;
          ink('M'+u+' '+v+'l6 .5 8 12h-5.7Z',j%2?'#d59b58':'#ae693c');
          line(u,v,u+6.5,v+11,'#f1be78',1.1);
        }
        for(const [u,v] of [[-28,-1],[1,1],[46,4],[35,-8]]){
          line(u,v,u,v-14,'#442e22',3.6);
          line(u-.68,v-3,u-.68,v-12,'#bb7540',1.2);
          dot(u,v-15,1.76,'#f9cc84');
        }
      });
    }
    pier(888,382,.94);
    for(const [x,y,k] of [[873,365,.7],[941,356,.68],[1008,356,.54],[1045,369,.89],[881,390,.55],[916,414,.9],[994,410,.82],[1054,402,.93],[1091,401,.98],[968,401,.6],[1038,409,.5],[961,412,.5],[1029,412,.86],[1054,536,1.23],[980,565,.89],[753,557,.87],[727,550,1.21],[734,513,.88],[864,470,.48]])reeds(x,y,k);
    // A small open clinker dinghy with a pair of oars.
    function skiff(x,y,k){
      place(x,y,k,()=>{
        oval(1,2,31,4,'#0c354675');
        ink('M-26 -4Q-2 -13 26 -5Q6 3 -26 -4',sand);
        ink('M-23 -4Q-2 -11 22 -5Q3 .2 -23 -4','#5f2b17');
        ink('M-27 -4Q0 2 27 -6L20 0Q7 7 -15 3Z','#a8491d');
        ink('M-26 -4Q0 1 27 -6','#fce191',2.2);
        line(0,-7,-13,6,'#e0a456',1.9);line(-10,4,-16,8,sand,2.5);
      },-.06);
    }
    skiff(947,382,.58);
    // The observation nest is just off the path. The animated workers
    // carry flecks of straw along two separate trails to its mouth.
    function anthill(x,y,k){
      oval(x-11,y+4,66*k,12*k,'#332f2596',-.09);
      place(x,y,k,()=>{
        ink('M-62 1Q-43 -7 -39 -18L-17 -32 -6 -30 2 -33 18 -29 24 -27Q36 -10 57 1L42 4 8 11 -21 10Z',grade([-39,-30],[14,15],'#f0ca79','#b26c37','#5c3224'));
        ink('M-62 1L-50 -4 -36 -19 -16 -31 -11 -28 1 -30 -8 -24 -33 -17 -38 -9 -54 2Z','#e4ab56');
        for(let i=0;i<162;i++){
          const a=rnd()*TAU,k2=sqrt(rnd()),u=k2*cos(a)*58,v=(sin(a)*9+34)*k2-28;
          oval(u,v,.5+2.35*rnd(),.3+rnd(),pick(['#ffdd87aa','#cd7a3d','#6b3629','#3a2722a8']),rnd()-.5);
        }
        oval(3,-26,13,5,'#edad5b');oval(4,-25,10,4.3,'#2b1c1a');
        for(let i=0;i<12;i++)line(-40+rnd()*61,2,1+rnd()*38,5,'#78321e26',2);
      });
    }
    for(let i=0;i<189;i++){
      const x=324+rnd()*368,y=531+rnd()*91;
      if(y<554&&x>425&&x<613)continue;
      blade(x,y,.29+rnd()*.76);
      if(i%4===0)dot(x,y-8,1.5+rnd(),pick(flowers));
    }
    anthill(503,542,1);
    for(let i=0;i<19;i++){
      const x=666+19*i;
      if(x<803||x>922)blade(x,566+12*cos(x*.019),.67+rnd()*.78);
    }
    // Wildflowers, a fence and elderberry thickets frame the nearer slope.
    function fence(x,y,count,dx,dy) {
      for(let i=0;i<count;i++){
        const X=x+i*dx,Y=y+dy*i+sin(i)*4;
        if(i<count-1){
          const y2=y+dy*(i+1)+sin(i+1)*4;
          for(const v of [-12,-4]){
            line(X,Y+v,X+dx,y2+v,'#5b3a25',4);
            line(X,Y+v-1,X+dx,y2+v-1,'#ecc07a',1.6);
          }
        }
        const end=X+2.5*sin(i*32);
        line(X,Y+1,end,Y-15,'#533220',4.7);
        line(X-1,Y-1,end-1,Y-15,'#bd8550',2);
        line(end-1,Y-16,end+2,Y-16,'#f8d18c',2);
      }
    }
    fence(71,542,7,29,-5);fence(607,363,6,24,.8);
    for(let i=0;i<55;i++){
      const x=rnd()*352,y=546+rnd()*83;
      hedge(x,y,.55+.85*rnd(),i%2?pine:pineGold);
    }
    for(let i=0;i<20;i++)fir(i*18-18,612+sin(i)*18+24*rnd(),.84+rnd()*1.7,i%5?pine:pineGold,true);
    for(let i=0;i<340;i++){
      const x=258+rnd()*351,y=583+40*rnd()+(x-397)*.24;
      blade(x,y,.6+rnd()*1.57,i%4?pine:pineGold);
      if(i%7===1){
        const v=y-13-21*rnd();
        line(x,y,x-6,v,'#769041',1.7);dot(x-6,v,4,pick(flowers));dot(x-7,v,1.64,'#e69824');
      }
    }
    // A single transparent wash ties the seven points to the light in the sky.
    c.save();c.globalCompositeOperation='source-atop';
    if(night){
      rect(0,0,W,H,grad(150,670,'#03162bc9','#082739b9','#0e3343a5','#021124c7'));
      flare(975,332,340,'#2f8983',.35);
      flare(213,341,240,'#ffd397',.2);
      flare(1301,520,214,'#139eae',.24);
    }else if(dusk){
      rect(0,0,W,H,grad(144,641,'#7d385c52','#a32c072d','#b55e1529','#25142985'));
      flare(780,301,436,'#ffc35b',.41);
    }else{
      rect(0,0,W,H,grad(120,642,'#cddc9d3c','#ffcf8111','#28515908','#0b344346'));
      flare(795,250,500,'#ffde6e',.2);
    }
    if(rain)rect(0,0,W,H,'#15354857');
    // Fine grain is a small repeated tile. There is no image-sized readback.
    const tile=typeof OffscreenCanvas==='function'?new OffscreenCanvas(144,144):document.createElement('canvas');
    tile.width=tile.height=144;
    const tp=tile.getContext('2d'),dust=tp.createImageData(144,144);
    for(let i=0;i<dust.data.length;i+=4){
      const x=rnd()>.47?1:0;
      dust.data[i]=x?255:5;dust.data[i+1]=x?240:35;dust.data[i+2]=x?193:41;dust.data[i+3]=9*rnd()+2;
    }
    tp.putImageData(dust,0,0);
    c.save();c.resetTransform();rect(0,0,canvas.width,canvas.height,c.createPattern(tile,'repeat'));c.restore();c.restore();
    if(night||dusk||rain){
      for(const x of [-31,16,32]){
        place(823,343,.8,()=>{
          rect(x-3,-23,6,8,'#ffd579');flare(x,-19,18,'#ffb532',.93);
        });
      }
      for(const [x,y] of [[881,372],[926,376],[794,368],[726,383],[596,413],[270,431],[111,495]]){
        oval(x,y+14,11,2.43,'#ffce6854');line(x,y,x,y+13,'#48352b',2);
        flare(x,y,18,'#ffb62c');dot(x,y,2.8,'#ffda74');dot(x-.4,y-.72,1.6,'#fff6c3');
      }
    }
  }
  function breeze(surface,state,t,events=[]) {
    const {c,place,ink,oval,line,dot,flare,ratio}=surface;
    const night=state.stage==='night',dusk=state.stage==='dusk',rain=state.rain;
    const rnd=random(1734643);
    c.clearRect(0,0,W,H);
    const color=night?'#b3f6e6':dusk?'#fff0c6':'#f5fff1';
    function wake(x,y,k,p){
      c.lineWidth=1.63-p*.75;
      c.strokeStyle=color;c.globalAlpha=.88*(1-p);
      c.beginPath();c.ellipse(x,y,.2+k*p,.23+k*p*.26,0,0,TAU);c.stroke();c.globalAlpha=1;
    }
    for(let i=0;i<6;i++){
      const p=(i*.333+t*.38)%1;
      wake(i<3?785:940,i<3?521:528,38,p);
    }
    const touches=events.filter(e=>e.kind==='water'&&e.t<=t&&e.t+5>t);
    for(const e of touches){
      const d=(t-e.t)*.48;
      for(let i=0;i<3;i++){
        const p=d-i*.16;
        if(p>0&&p<1)wake(e.x,e.y,72*e.k,p);
      }
    }
    for(let i=0;i<47;i++){
      const x=1202+rnd()*282,y=375+rnd()*251;
      const p=sin(i+t*(1.2+rnd()))*.5+.5;
      oval(x+9*p,y,2+12*p,.82,color+'aa',.05);
      if(i%7===0){
        c.globalAlpha=p;
        oval(x+5,y,8*p,.7,color);oval(x+5,y,1,4*p,color);
        c.globalAlpha=1;
      }
    }
    // Loose shoals turn together. A ripple on the sea draws them for a moment.
    const splash=touches.findLast(e=>e.x>1176);
    const interest=splash?sin(PI*(t-splash.t)/5):0;
    for(let i=0;i<22;i++){
      const band=i%2,scale=(band?.54:.92)*(.6+rnd()*.69),dx=(rnd()-.5)*156,dy=(rnd()-.5)*89;
      const a=.46*t+band*PI+i*.035+.2*sin(t*.96);
      const u=1349+dx+cos(a)*74,v=507+dy+(band?-44:10)+31*sin(a);
      const x=u+interest*(splash?.x-u+dx*.42||0),y=v+interest*(splash?.y-v+dy*.42||0);
      const dir=-sin(a),sz=scale*(.48+.52*abs(dir));
      place(x,y,sz,()=>{
        if(dir<0)c.scale(-1,1);
        const beat=1.3*sin(i*15+t*6);
        oval(0,4,11,3,'#122e4252');
        const fill=i%4?color+'ca':night?'#ffe196e3':'#ffbf52';
        ink('M-7 0L-14 '+(-5+beat)+' Q-12 '+beat+' -14 '+(5+beat)+'Z',fill);
        oval(-1,0,9,3.6,fill);oval(2,-1.2,4.8,.66,'#fffce5da');dot(4,0,.85,night?'#30626e':'#1a4d57');
      },cos(a)*.31);
    }
    // Small day moths, and a quiet passage of seeds in the winter wind.
    if(!rain&& !night){
      for(let i=0;i<9;i++){
        const x=(i%2?654:378)+82*sin(t*.72+i)+36*cos(t*.83-i);
        const y=(i%2?313:414)+34*cos(t*1.7+.3*i)+17*sin(.41*t+i*6.3);
        place(x,y,.8,()=>{
          const beat=.7+1.81*abs(sin(t*8+i));
          oval(-2,-1.7,beat,4.6,'#fff9ca',-.64);oval(2,-1.7,beat,4.6,'#ffdd6c',.64);
          oval(0,1,.77,3.4,'#854c24');
        },.9*sin(t+i));
      }
    }
    if(state.month>8||state.month<3)for(let i=0;i<10;i++){
      const p=(t*(.055+rnd()*.052)+rnd())%1;
      const x=143+rnd()*135+55*p+16*sin(12*p+i),y=213+151*p+27*sin(1.1*i);
      c.globalAlpha=.3+.68*sin(p*PI);
      place(x,y,.65,()=>oval(0,0,7.6,.54+2.95*abs(cos(t*3+i)),i%3?'#ef9433':'#f3cc72'),sin(t*3.85+i));
      c.globalAlpha=1;
    }
    for(const e of events)if(e.kind==='tree'&&t-e.t<6&&t>=e.t){
      for(let i=0;i<19;i++){
        const p=(t-e.t)/6*(.7+.49*rnd());
        if(p>1)continue;
        const x=112+177*rnd()+124*p+18*sin(PI*4*p+i*29);
        const y=196+68*rnd()+146*p;
        c.globalAlpha=min(1,4*p,4*(1-p));
        place(x,y,.93,()=>oval(0,0,7.6,1+2.8*abs(cos(t*3+i)),i%3?'#ffad32':'#d94523'),sin(t*3.85+i));
        c.globalAlpha=1;
      }
    }
    // The trail at the entrance is gated by the latest actual forager count.
    const ants=min(28,2*(state.foragers||0));
    for(let i=0;i<ants;i++){
      const direction=i%2===0?1:-1;
      const p=(i*.31+t*.065*direction+12)%1;
      const x=506+128*p,y=516+26*sin(p*PI)+11*p+(i%2?2:-2);
      const angle=Math.atan2(26*PI*cos(p*PI)+11,128);
      place(x,y,.8,()=>{
        oval(-3,0,2.9,1.63,'#301e17');dot(0,0,1.3,'#301e17');dot(3,0,1.76,'#301e17');
        if(direction<0)oval(5,-1,4.1,1.6,'#fff1ad',-.65);
      },direction>0?angle:angle+PI);
    }
    const bright=events.findLast(e=>e.kind==='marsh'&&t-e.t<7&&t>=e.t);
    const wing=.55+.45*sin(1.7*t);
    const lights=bright?39:night?31:dusk?21:9;
    for(let i=0;i<lights;i++){
      const x=896+rnd()*176+10*sin(t*.82+i),y=331+rnd()*84+7*sin(t+i*71);
      const flash=bright?sin((t-bright.t)*4-x*.012):sin(t*(1.9+rnd()*.3)+i*.48)+wing*.36;
      const strength=max(0,min(1,(flash+.32)/1.1));
      if(strength>.055){
        c.globalAlpha=strength*(night||bright?1:dusk?.81:.47);
        flare(x,y,14,'#edff54');dot(x,y,1.9,'#ffff93');
        oval(x,396+abs(y-372)*.45,1.62,4.61,'#f8ffabc1');c.globalAlpha=1;
      }
    }
    if(!rain&&night){
      // A drifting group comes from the footbridge when the lighthouse is touched.
      const e=events.findLast(q=>q.kind==='beacon'&&t-q.t<17&&t>=q.t);
      if(e)for(let i=0;i<11;i++){
        const f=(t-e.t-i*.41)/12;
        if(f<0||f>1)continue;
        const x=880+(i%4)*57+sin(7*f+i*.4)*20+f*170,y=349-339*f+45*sin(f*4+i);
        c.globalAlpha=min(1,f*9,6-6*f);
        place(x,y,.7+.5*(1-f),()=>{
          flare(0,0,31,'#ffc236');ink('M-6 -6Q0 -10 6 -6L5 6Q0 10 -5 6Z','#f77b36');
          oval(0,2,4,5,'#ffd772');dot(0,4,2.9,'#fff5bc');
        },.13*sin(i+t));c.globalAlpha=1;
      }
    }
    if(rain){
      c.beginPath();c.strokeStyle='#ccf2ff4b';c.lineWidth=1.05;
      for(let i=0;i<285;i++){
        const x=(rnd()*W+W-t*106%W)%W,y=(rnd()*H+t*(252+173*rnd()))%H;
        c.moveTo(x,y);c.lineTo(x-3.5,y+13);
      }
      c.stroke();
      for(let i=0;i<25;i++)wake(1192+rnd()*281,380+rnd()*250,11,(t*1.53+.14*i)%1);
    }
  }

  function motion(canvas,config) {
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let surface,id,timer,alive=true,seen=false,events=[],elapsed=2.4,last;
    function cancel(){
      clearTimeout(timer);cancelAnimationFrame(id);last=null;
    }
    function tick(now){
      if(!alive||!seen||document.hidden||!surface)return;
      if(last)elapsed+=min(.18,(now-last)/1000);
      last=now;
      events=events.filter(e=>e.t+18>elapsed);
      breeze(surface,config,elapsed,events);
      if(!reduced.matches)timer=setTimeout(()=>{id=requestAnimationFrame(tick)},44);
    }
    function refresh(){
      cancel();
      if(surface&&alive){
        if(reduced.matches)breeze(surface,config,2.4,[]);
        else if(seen&&!document.hidden)id=requestAnimationFrame(tick);
      }
    }
    function resize(w,h) {
      surface=fit(canvas,w,h,min(1.6,devicePixelRatio||1));
      refresh();
    }
    function touch(x,y,kind){
      if(reduced.matches)return;
      events=[...events.slice(-3),{x:x*W,y:y*H,k:x>.76?1:.55,t:elapsed,kind}];
      refresh();
    }
    const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(([entry])=>{
      seen=entry.isIntersecting;refresh();
    }):null;
    if(observer)observer.observe(canvas);else seen=true;
    document.addEventListener('visibilitychange',refresh);
    reduced.addEventListener('change',refresh);
    return {resize,touch,close(){
      alive=false;observer?.disconnect();cancel();
      reduced.removeEventListener('change',refresh);
      document.removeEventListener('visibilitychange',refresh);
    },time(){return elapsed}};
  }
  function draw(canvas,settings,w,h,dpr,t,dest) {
    breeze(fit(canvas,w,h,dpr),settings,t);
    if(dest)dest.getContext('2d').drawImage(canvas,0,0,dest.width,dest.height);
  }
  return {paint,motion,draw};
})();
