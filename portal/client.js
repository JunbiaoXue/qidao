// A small woodcut of the lighthouse, drawn locally. All observations use the same coastline.
(() => {
  'use strict';
  let instance = 0;
  function drawCoast(el, config) {
    const night = config.stage === 'night', dusk = config.stage === 'dusk', rain = !!config.rain;
    const p = 'qiCoast23-' + (++instance) + '-', url = name => 'url(#' + p + name + ')';
    const color = (day, evening, moon) => '#' + (night ? moon : dusk ? evening : day);
    let seed = 1573;
    const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
    const n = value => +value.toFixed(1);
    let art = '';
    const path = (d, fill, a = 1) => { art += `<path d="${d}" fill="${fill}" opacity="${a}"/>`; };
    const line = (d, ink, w, a = 1) => { art += `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${w}" opacity="${a}"/>`; };
    const circle = (x,y,r,fill,a=1) => { art += `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${a}"/>`; };
    const group = transform => { art += '<g transform="' + transform + '">'; };
    const end = () => { art += '</g>'; };
    const gradient = (name, stops, dir = 'x2="0" y2="1"', type = 'linearGradient') => {
      art += `<${type} id="${p + name}" ${dir}>`;
      for (const [offset, c, alpha = 1] of stops) {
        art += `<stop offset="${offset}" stop-color="${c}" stop-opacity="${alpha}"/>`;
      }
      art += '</' + type + '>';
    };
    const sky = color('205a6e','2a465f','071928'), air = color('6caaa8','a9787b','174259');
    const haze = color('ecdfb5','ffc386','578685'), light = color('fff4c4','ffdf96','f1f6db');
    const cloud = color('deeddb','ffba8a','68989c'), sun = color('fff7d4','ffefab','f5ffed');
    const far = color('7ea49a','b78078','38636b'), mid = color('508783','83626c','295260');
    const cape = color('2e676c','514f60','143442'), brine = color('509996','b68073','276068');
    const teal = color('145262','3b5662','0f3544'), deep = color('0a2b39','122e3c','071f2e');
    const foam = color('cce8d6','fac69a','93c6c1'), glint = color('fff2b1','ffcb79','c6efe1');
    const stone = color('60817b','866763','405e60'), slate = color('34545a','544956','243f4c');
    const dark = color('193b43','303443','102c38'), ink = color('0a252d','122532','061721');
    const rock = color('b6b08c','d88c63','71958c'), grass = color('c9b76c','f3ad57','86a698');
    const brush = color('7e985c','ad693e','3b6562'), pine = color('26554c','5e4c40','133b40');
    const leaf = color('587d52','916445','35625a'), red = color('b74e30','b54b2d','833f35');
    const wall = color('f6e7c3','ffcf8e','9fbec0'), shade = color('a1bdb2','cb9985','527783');
    const xSun = night ? 720 : dusk ? 684 : 690, ySun = night ? 63 : dusk ? 140 : 88;
    const flame = night || dusk || rain;
    art += `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 1160 318" preserveAspectRatio="none" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round"><defs>`;
    gradient('sky', [[0,sky],[.46,air],[.91,haze],[1,haze]]);
    gradient('sea', [[0,brine],[.36,teal],[1,deep]]);
    gradient('glow', [[0,light,.69],[.25,light,.34],[.63,light,.085],[1,light,0]], '', 'radialGradient');
    gradient('lamp', [[0,'#fff9b8',1],[.1,'#ffcd69',.86],[.38,'#ffc367',.24],[1,'#ffbe62',0]], '', 'radialGradient');
    gradient('beam', [[0,'#ffe1a3',0],[.72,'#ffe3a6',.22],[1,'#fff4c1',.75]], 'x2="1" y2="0"');
    gradient('cloud', [[0,cloud,.82],[.55,cloud,.52],[1,cloud,.06]]);
    gradient('wall', [[0,wall],[.32,wall],[.64,shade],[1,slate]], 'x2="1" y2=".06"');
    gradient('rain', [[0,'#0c2e40',.58],[.69,'#1c3c47',.18],[1,'#0e242f',.16]]);
    gradient('edge', [[0,'#0a181e'],[.26,'#0a181e',.87],[.48,'#0a181e',0]], 'x2="1" y2="0"');
    art += `<filter id="${p}grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".56" numOctaves="3" stitchTiles="stitch" seed="29"/><feColorMatrix type="saturate" values="0"/></filter></defs>`;
    path('M0 0H1160V190H0Z',url('sky'));
    circle(xSun,ySun,night?128:216,url('glow'),night?.55:.94);
    if (night) {
      for(let j=0;j<102;j++) {
        const x=n(386+rand()*778),y=n(4+rand()*130);
        if(Math.hypot(x-xSun,y-ySun)<28) continue;
        if(j%15) circle(x,y,n(.3+rand()*.8),sun,n(.26+rand()*.65));
        else path(`M${x} ${y}l.7 3 2.5 .5-2.5 .6-.7 3-.6-3-2.4-.6 2.4-.5Z`,sun,.83);
      }
    }
    seed = 921;
    const radius=night?21:29;
    circle(xSun,ySun,radius,sun,rain?.42:1);
    if(night) {
      path('M705 49q-12 16 5 26 11 8 26-1-12 18-30 6-14-13-1-31',foam,.45);
      for(const [x,y,r] of [[710,53,2],[732,65,3],[726,71,1.4],[717,75,2]]) circle(x,y,r,brine,.14);
    }
    // Stratified clouds with wind-torn, softly lit upper edges.
    const clouds = (x,y,s,w) => {
      group(`translate(${x} ${y}) scale(${s} ${w})`);
      path('M0 46Q25 40 43 40L35 39Q58 34 70 37Q82 29 96 28Q109 16 126 21Q135 13 148 15Q168 -2 183 5Q197 -2 213 11Q225 7 239 19Q257 19 267 26L332 32Q318 37 278 38Q252 42 237 42L250 45L129 50L73 49L96 46Z',url('cloud'),night?.42:.77);
      path('M36 39Q61 33 70 37Q85 29 97 28Q111 15 126 21Q135 13 148 15Q168 -2 183 5Q197 -2 213 11Q198 2 189 8Q169 5 160 17L140 20L130 25Q117 19 100 30L86 32L71 39Z',light,night?.2:.48);
      path('M45 52L155 47L124 52L151 52L120 54Z M159 44L186 39L181 43L228 41L198 46Z M10 57L52 54L34 58Z',cloud,.36);
      end();
    };
    clouds(802,12,1.52,1.61);
    clouds(440,30,.71,.64);
    clouds(576,81,.66,.54);
    clouds(930,72,1.21,.98);
    clouds(315,89,1.09,1.13);
    for(let j=0;j<27;j++) {
      const x=n(456+rand()*720),y=n(29+rand()*132),w=n(17+rand()*115);
      path(`M${x} ${y}l${w} -3-${n(w*.36)} 2Z`,cloud,n(rand()*.36+.05));
    }
    // Draw several ridges from fixed peaks. Roughness is independent of the weather.
    function ridge(peaks,fill,detail) {
      let d=peaks[0][0]===300 ? `M0 191V${peaks[0][1]}` : `M${peaks[0][0]} 191`, x=0, y=0;
      for (let j=1;j<peaks.length;j++) {
        const [u,v]=peaks[j-1],[a,b]=peaks[j];
        for(x=u;x<a;x+=3) {
          y=n(v+(x-u)*(b-v)/(a-u)+rand()*detail-detail/2);
          d+=`L${x} ${y}`;
        }
      }
      path(d+`L${x} 191Z`,fill);
    }
    ridge([[300,95],[418,125],[492,112],[535,132],[560,125],[623,157],[645,161],[670,185],
           [696,185],[742,158],[759,159],[813,137],[834,142],[860,119],[918,153],[979,157],[1105,115],[1131,120],[1164,93]],far,3);
    ridge([[300,124],[472,142],[505,137],[557,153],[576,149],[640,179],[668,185],
           [735,185],[782,164],[825,166],[883,140],[943,153],[987,178],[1067,153],[1104,148],[1164,124]],mid,3);
    ridge([[300,158],[386,146],[473,157],[514,151],[556,169],[588,169],[619,186]],cape,4.5);
    ridge([[981,189],[1074,171],[1103,159],[1132,161],[1165,139]],cape,5);
    path('M0 182L571 179L664 184H809L868 186L1160 180V188H0Z',haze,.6);
    // Little rock outcrops break the horizon.
    path('M692 187l11-4 11-1 6-4 6-1 5 3 7 1 6 3 18 3zM615 187l17-4 3-2 6 1 8 4zM771 187l12-6 7 1 6-5 12 1 16 10Z',cape);
    path('M0 186H1160V318H0Z',url('sea'));
    line('M511 186H871M1080 186H1160',foam,1,.52);
    // Tapered cuts, with increasing size and contrast towards the viewer.
    for (let band=0;band<5;band++) {
      let d='';
      for (let j=0;j<135;j++) {
        const f=rand(), x=n(368+rand()*805), y=n(187+131*f*f);
        const w=n((3+f*25)*(.2+rand()*2.3)), h=n(.25+(f*f*2+.12)*rand());
        d+=`M${x} ${y}l${n(w*.45)} -${h} ${n(w*.55)} ${n(h*.64)}-${n(w*.44)} ${h}Z`;
      }
      path(d,[deep,ink,foam,brine,foam][band],[.4,.36,.24,.33,.32][band]);
    }
    for(let j=0;j<3;j++) {
      let d='';
      for(let k=0;k<56;k++) {
        const y=n(Math.pow(rand(),1.7)*133+187), t=(y-187)/133;
        const x=n(xSun+(rand()-.5)*(65+t*170)*(rand()+.2)-6-t*7);
        const w=n(1+rand()*(19+23*t)), h=n(.5+rand()*(.5+t*2));
        d+=`M${x} ${y}l${w} -${h} -${n(w*.43)} ${n(h*1.25)}Z`;
      }
      path(d,glint,(rain?.32:1)*[.85,.5,.32][j]);
    }
    // One small sail for scale.
    group('translate(604 211)');
    path('M-15 -2L14 -3L9 1H-10Z',ink);
    line('M1 -28V-1',ink,.9);
    path('M0 -27L-2 -5L-13 -5Q-4 -18 0 -27',sun,.92);
    path('M3 -23L4 -6L13 -6Q6 -13 3 -23',dusk?glint:wall);
    path('M-22 2H13L-8 3L9 5H-7L-3 7L-13 6Z',foam,.65);
    end();
    // Seabirds bank at different distances, with one catching the light.
    for(const [x,y,k,r] of [[754,94,.65,12],[797,69,1.15,-11],[828,93,.46,-6],[761,59,.37,-12],[1039,71,.44,12]]) {
      group(`translate(${x} ${y}) rotate(${r}) scale(${k})`);
      path('M-16 -8Q-10 -11 -3 -6L1 -3Q10 -9 18 -4Q9 -6 2 1L-3 2L-1 0Q-8 -8 -16 -8Z',night?foam:dark);
      path('M-16 -8Q-8 -12 1 -3Q10 -9 18 -4Q10 -7 1 -1Q-9 -10 -16 -8Z',sun,.85);
      end();
    }
    // Island reflection and the white water where the swell meets the rocks.
    path('M793 225H1106L1080 245L1031 255L990 278L1036 280L952 286L972 293L878 290L835 278L873 272L783 264L808 256L750 248Z',ink,.56);
    let ripples='';
    for(let j=0;j<105;j++){
      const x=n(764+rand()*340), y=n(243+rand()*56), w=n(rand()*48+4);
      ripples+=`M${x} ${y}l${w} -1 -${n(w*.36)} 2Z`;
    }
    path(ripples,brine,.46);
    path('M673 243L786 229L897 233L1007 223L1132 239L1159 243L1107 242L1115 245L1076 247L1091 251L1010 256L1015 259L935 261L937 264L811 261L826 258L744 254L764 251L723 249L745 245Z',foam,.82);
    path('M728 241L774 226L783 215L805 209L829 194L865 186L883 174L904 176L922 168L941 173L960 183L1008 180L1036 199L1058 208L1080 222L1121 238L1070 246L963 251L895 257L808 250L772 246Z',dark);
    // Weathered sloping strata and inky cliff fissures.
    path('M756 236L781 217L812 210L823 203L868 198L882 185L913 181L957 185L981 197L943 204L930 214L911 217L905 235L885 244L858 240L804 248Z',slate);
    path('M749 237L783 216L775 230L823 206L813 218L850 200L869 202L862 212L844 217L836 230L812 244L827 225L786 240Z M843 235L870 209L881 206L891 191L916 185L906 197L884 214L871 233L868 225Z M897 232L914 206L933 199L917 211L917 225Z M938 234L950 216L967 211L954 219L963 222Z',stone);
    path('M772 227L796 211L808 211L786 220Z M825 217L863 195L875 195L852 206Z M883 204L895 187L920 184L901 193Z M902 214L929 197L914 210Z M959 220L971 209L979 211Z',rock);
    path('M780 240L805 227L797 240L846 220L831 240L856 237L849 246L878 238L891 228L889 243L896 236L909 239L918 224L935 211L945 212L927 241L960 227L954 238L981 230L978 214L994 208L1010 195L1045 216L1060 235L1088 237L1040 248L925 257L856 255L776 245Z',ink);
    path('M970 236L1000 225L1011 210L1027 218L1050 220L1064 237L1087 240L1039 242L1005 239Z',slate);
    path('M977 234L999 226L1012 211L1015 220L999 229L1041 224L1024 229L1014 235Z M834 251L851 241L865 241L853 244Z M877 251L902 241L914 242L899 246Z',stone);
    for(let j=0;j<45;j++){
      const x=n(810+rand()*209), y=n(214+rand()*32);
      line(`M${x} ${y}l${n(2+rand()*13)} -${n(1+rand()*7)}`,j%3?ink:rock,.74,.53);
    }
    path('M786 216L817 197L827 197L843 187L862 185L880 174L898 173L916 168L941 173L966 178L995 174L1021 185L1055 208L1038 204L1028 207L989 201L965 204L921 197L903 194L869 201L846 199L824 207Z',pine);
    path('M784 217L820 197L830 196L843 186L861 185L889 171L922 171L933 175L968 180L1003 176L1016 185L977 188L975 193L918 187L885 194L862 192L848 200L829 201L822 205Z',brush);
    path('M802 208L831 195L854 186L886 174L924 175L952 183L920 181L898 185L882 183L853 192L863 193L842 195Z',grass);
    path('M831 202Q860 198 870 190Q878 185 901 182L897 181Q879 182 864 190L841 198Z',wall,.85);
    // The lamp and the keeper's cottage.
    group('translate(902 0)');
    if (flame) path('M-4 70L-403 44V147L-4 78Z',url('beam'),night?.63:.42);
    path('M-14 92L-23 178Q-2 185 24 178L14 92Z',ink);
    path('M-13 92L-22 176Q-1 182 22 176L13 92Z',url('wall'));
    path('M-15 111Q0 115 15 111L17 134Q3 139 -17 134Z',red);
    path('M-15 111L-17 134L-9 135L-7 113Z',grass,.55);
    path('M-13 93L-14 102Q1 106 12 104L15 112L17 134L22 176L9 178L5 98Z',dark,.38);
    path('M-22 168Q-3 173 22 168V177Q1 183 -22 177Z',slate);
    path('M-6 179V163A5 5 0 0 1 4 163V179Z',ink);
    path('M-5 177V164Q-4 160 0 160V177Z',red);
    for(const [x,y] of [[-6,103],[2,120],[-8,144]]) {
      path(`M${x} ${y}h4v7h-4Z`,ink);
      if(flame) path(`M${x+.5} ${y+1}h2v4h-2Z`,'#ffc26e');
      line(`M${x-1} ${y+7}h6`,wall,1.2);
    }
    line('M-21 168H-14M-12 154L-8 155M-16 140L-11 141M-7 116H-1M6 150H15M-10 99H-5',slate,.79,.68);
    path('M-23 86H23L14 96Q1 99 -14 96Z',dark);
    path('M-23 87H-2L-9 94L-15 94Z',shade);
    path('M-12 85V64H12V85Z',ink);
    path('M-10 82V66H10V82Z',flame?'#ffca6c':shade);
    path('M-9 67H4L-8 79Z',sun,.82);
    path('M-15 64L-9 59Q-6 51 0 51Q8 52 10 59L15 64Z',dark);
    path('M-13 63L-7 58Q-6 53 0 52L-2 58L3 63Z',red);
    path('M-12 63L-8 59L-5 58L-8 63Z',grass);
    line('M0 53V40M-15 64H15M-22 86H22',ink,1.9);
    line('M-6 65V83M5 65V83M-10 73H10M-21 85V78H21V85M-16 78V85M16 78V85M-8 78V85M8 78V85M0 78V85',ink,1.06);
    line('M-22 86H2M-11 65H0M-19 78H-8',wall,1.1);
    circle(0,47,2,red);
    if(flame) { circle(-2,73,38,url('lamp')); circle(-2,73,3.5,'#fffada'); }
    end();
    group('translate(838 175)');
    path('M-5 16V0L6 -10L32 -8L39 0V14H17V18Z',shade);
    path('M-5 16V0L6 -10L17 0V18Z',wall);
    path('M21 -7V-17H26V-7Z',slate);
    path('M6 -12L32 -11L42 1L16 2Z',red);
    path('M-9 1L5 -13H9L20 2H16L6 -8L-5 2Z',dark);
    line('M-9 0L6 -13L32 -12M-6 17H13',rock,1.5);
    path('M4 16V6H10V16M22 5H26V10H22ZM32 5H36V10H32Z',ink);
    path('M23 6H25V9H23ZM33 6H35V9H33Z',flame?'#ffc868':wall);
    circle(6,0,1.8,dark);
    end();
    // Sculpted, wind-pruned maritime pines, with ragged groups of needles.
    function tree(x,y,s,lean) {
      group(`translate(${x} ${y}) scale(${s*lean} ${s})`);
      path('M-12 3Q-1 -3 -7 -17C-16 -37 -6 -37 -17 -49L-35 -66Q-22 -62 -15 -55Q-15 -64 -22 -74Q-10 -64 -8 -49C-3 -49 4 -60 12 -60Q0 -51 -6 -42C-4 -37 -9 -30 -5 -26Q7 -39 26 -41Q11 -36 -2 -19Q5 -9 4 -4L14 3L-2 1Z',ink);
      line('M-6 -1Q-2 -7 -9 -21T-12 -46L-22 -58M-4 -25L8 -34',stone,1.45,.84);
      line('M-9 -32Q-14 -46 -45 -43M-18 -54Q-23 -67 -55 -60M-2 -50Q13 -64 26 -65M-13 -60L-27 -76M-4 -18L-28 -27',ink,2.6);
      for (const [u,v,w,h] of [[7,-42,29,11],[-19,-29,17,7],[-45,-44,28,10],[-59,-59,28,10],[8,-63,25,12],[-30,-61,25,12],[-23,-76,39,14]]) {
        let d=`M${u-w} ${v}`,rim='';
        for(let k=0;k<=23;k++) {
          const dx=k/23,xx=n(u-w+2*w*dx),yy=n(v-(.16+rand()*.84)*h*(1-Math.pow(dx*2-1,2))*.8-3*dx+1.5*Math.sin(dx*15));
          d+=`L${xx} ${yy}`;
          if(k<15)rim+=`${k?'L':'M'}${xx} ${yy}`;
        }
        for(let k=16;k>=0;k--)d+=`L${n(u-w+2*w*k/16)} ${n(v+rand()*5)}`;
        path(d+'Z',ink);
        path(rim+`L${u-1} ${v-2}L${u-w+3} ${v+1}Z`,pine);
        line(rim,leaf,1.4,.9);
      }
      end();
    }
    tree(1053,205,.54,1);
    tree(1026,192,.81,1);
    tree(1002,185,1.04,.82);
    tree(959,190,.37,1);
    tree(819,203,.34,1);
    tree(1081,230,.3,1);
    for(let j=0;j<92;j++){
      const x=n(rand()*247+799), y=n(182+Math.abs(x-919)*.23+rand()*7);
      path(`M${x} ${y}l-4 -${n(rand()*4)} 3 1 1 -3 1 6Z`,[grass,leaf,ink,pine][j%4]);
    }
    // Rocks in the surf and large broken masses in the foreground.
    const boulder = (x,y,k) => {
      group(`translate(${x} ${y}) scale(${k})`);
      path('M-30 0L-17 -5L-11 -15L2 -19L13 -14L16 -10L23 -9L28 -2L11 1L7 4Z',ink);
      path('M-26 -1L-11 -15L2 -19L-2 -11L-12 -5L-9 -9Z M2 -11L8 -15L18 -8L11 -9L3 -6Z',slate);
      path('M-17 -8L-11 -15L1 -19L-2 -16L-9 -14Z',rock);
      path('M-43 1L-23 -1L-18 -3L-21 0L-4 2L-16 3L32 5L11 6L-31 4L-27 2Z',foam,.9);
      end();
    };
    for(const args of [[738,243,.59],[777,255,.77],[830,258,.51],[700,270,.53],[752,279,.96],[886,263,.4],[953,268,.79],[1020,260,.65],[1114,244,.86],[1149,251,.44],[585,310,1.6],[636,314,.83],[1062,287,1.4],[1114,310,2.8],[1023,314,1.3],[985,319,.57],[1172,308,3.5]]) boulder(...args);
    if(rain){
      path('M0 0H1160V318H0Z',url('rain'));
      let strokes='';
      for(let i=0;i<370;i++) strokes+=`M${n(382+rand()*810)} ${n(rand()*340-20)}l-${n(2+rand()*4)} ${n(6+rand()*10)}`;
      line(strokes,'#bdeae4',.74,.3);
    }
    if (!config.roam) path('M0 0H1160V318H0Z',url('edge'));
    art+=`<rect width="1160" height="318" filter="${url('grain')}" opacity=".105"/></svg>`;
    el.innerHTML = art;
  }

function paintShore(canvas,{stage:phase,rain,month}){
 const night=phase==='night',dusk=phase==='dusk';
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return;
 const dpr=Math.min(2,window.devicePixelRatio||1,4096/w,4096/h),W=1000,H=420;
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 ctx.scale(canvas.width/W,canvas.height/H);
 const aspect=Math.min(1,w*H/(h*W));
 let seed=1439;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const pick=list=>list[Math.floor(rnd()*list.length)];
 const grad=(y,y2,list)=>{const g=ctx.createLinearGradient(0,y,0,y2);list.forEach((c,i)=>g.addColorStop(i/(list.length-1),c));return g};
 const path=(d,c,stroke,l=1)=>{const p=new Path2D(d);if(c){ctx.fillStyle=c;ctx.fill(p)}if(stroke){ctx.lineWidth=l;ctx.strokeStyle=stroke;ctx.stroke(p)}};
 const oval=(x,y,rx,ry,c,a=0)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,a,0,6.2832);ctx.fill()};
 const season=seasonFor(month);
 // A tidal pool sheltered by three nested shelves of granite.
 const water=grad(150,420,['#548c8b','#267e7d','#1b7375','#154d5c']);
 path('M0 160 Q165 148 330 178T680 202Q881 197 1000 220V420H0Z',water);
 for(let i=0;i<850;i++){
  const x=rnd()*1000,y=215+rnd()*205;
  oval(x,y,1+13*rnd(),rnd()*.95,pick(['#b6e8ca4d','#e6ffd826','#00456038','#354e5a35']))
 }
 const shore='M-10 89 Q28 107 76 98 L128 115 154 130 205 135 231 158 307 163 343 152 375 164 436 163 490 171 543 181 582 177 602 184 625 187 681 200 713 225 742 231 776 251 791 263 775 273 730 279 757 287 750 303 774 311 790 329 759 351 695 367 669 379 575 373 522 381 479 374 426 384 399 404 348 411 342 430 H-10Z';
 path(shore,'#1d4f51','#b8e2d3a6',15);
 path(shore,'#385e5b','#ddbe89',7);
 path('M0 80 Q63 124 132 106L193 136 257 139 284 159 348 155Q396 130 432 149L506 165 553 166 622 182 682 199 730 233 771 259 728 264 677 250 642 260 684 271 710 284 705 293 751 307 723 337 600 353 521 364 467 354 412 365 324 399 290 428H0Z',grad(93,420,season.grass));
 path('M0 174Q116 127 229 186T474 193L550 181Q665 204 711 227L608 217 529 232 466 234Q334 207 214 235T0 216Z','#c2b85f62');
 const shorePath=new Path2D(shore);
 for(let i=0;i<1400;i++){
  const x=rnd()*703,y=150+rnd()*253;if(!ctx.isPointInPath(shorePath,x*canvas.width/W,y*canvas.height/H))continue;
  oval(x,y,1+6*rnd(),rnd()*2,pick(['#326a5166','#f8d47560','#689048a0','#143e3c30']))
 }
 // Pool and wetland reeds.
 const pond='M481 322 Q486 293 567 287 T670 278 Q710 290 686 305 T707 324 Q731 348 666 352 T559 360 Q519 341 483 343 Q460 339 481 322Z';
 path(pond,grad(285,362,['#194849','#296969','#6fada0']),'#dbc579',4);
 const poolPath=new Path2D(pond);
 for(let i=0;i<100;i++){
  const x=490+rnd()*218,y=290+rnd()*66;
  if(!ctx.isPointInPath(poolPath,x*canvas.width/W,y*canvas.height/H))continue;
  oval(x,y,3+7*rnd(),1,pick(['#a1e7d565','#182e452e','#bce7c392']))
 }
 const trail='M-20 364Q123 277 251 300C395 327 319 246 454 231S527 278 625 252Q661 245 680 224M342 276Q312 237 206 224T53 206';
 path(trail,null,'#7e784a85',12);path(trail,null,'#ecd499',7);path(trail,null,'#f4e1aa',2.5);
 function foliage(x,y,s,scheme){
  ctx.save();ctx.translate(x,y);ctx.scale(1/Math.sqrt(aspect),Math.sqrt(aspect));ctx.translate(-x,-y);
  const pal=season.trees[scheme];
  oval(x+s*.23,y+1,s*.81,s*.15,'#183e3d63',-.04);
  path('M'+(x-s*.075)+' '+y+'l'+s*.08+' -'+s+' .8 0 '+s*.08+' '+s+'Z','#483b30');
  for(let j=0;j<9;j++){
   const t=j/8,rx=x+Math.cos(3*j)*s*(1-t*.62)*.38,ry=y-s*(.39+.76*t);
   const rr=s*(.23+rnd()*.2);
   oval(rx,ry,rr,rr*.77,pal[0]);
   oval(rx-rr*.075,ry-rr*.12,rr*.94,rr*.67,pal[1]);
   oval(rx-rr*.18,ry-rr*.38,rr*.68,rr*.44,pal[2]);
   for(let k=0;k<6;k++)oval(rx+(rnd()-.55)*rr,ry-(.2+rnd()*.55)*rr,rr*rnd()*.39,rr*.12,pick([pal[2],pal[3]]),-.4);
  }
  ctx.restore();
 }
 for(let i=0;i<84;i++){const x=rnd()*588;foliage(x,114+x*.145+17*rnd(),11+rnd()*24,0)}
 for(let i=0;i<20;i++)foliage(20+rnd()*240,179+rnd()*33,16+rnd()*34,i%2?0:2);
 for(let j=0;j<14;j++)foliage(361+rnd()*211,178+rnd()*37,20+rnd()*19,j%3?2:1);
 foliage(154,219,76,1);foliage(97,231,58,1);foliage(214,203,40,1);
 for(let i=0;i<29;i++)foliage(rnd()*146,249+50*rnd(),12+rnd()*31,0);
 for(let i=0;i<30;i++)foliage(201+rnd()*159,381+rnd()*55,10+rnd()*36,i%4?0:2);
 for(let j=0;j<100;j++){
  const side=rnd()>.5,x=side?640+rnd()*58:477+rnd()*52,y=side?336+rnd()*21:307+rnd()*37;
  path('M'+x+' '+y+'l'+((rnd()-.5)*11)+' -'+(4+rnd()*14),null,pick(['#405c36','#c0b548','#d5b354','#a0b976']),1.9)
 }
 for(let j=0;j<65;j++){
  const x=rnd()*426,y=331+(rnd()-.6)*49;
  if(x>250&&x<382)continue;
  oval(x,y,2,1.8,pick(season.flower))
 }
 // Bright shoals and coral fans just under the clear shallows.
 for(let i=0;i<8;i++){
  const x=804+190*rnd(),y=281+151*rnd();oval(x,y,24+22*rnd(),10+13*rnd(),'#55c0a91f');
  for(let j=0;j<16;j++)oval(x+67*(rnd()-.5),y+30*(rnd()-.5),1+3*rnd(),1.5,pick(['#b8d58368','#77eecca1','#7ed7b969']))
 }
 for(let i=0;i<24;i++){
  const x=789+210*rnd(),y=272+113*rnd(),r=2+rnd()*4;
  ctx.save();ctx.translate(x,y);ctx.scale(1/Math.sqrt(aspect),Math.sqrt(aspect));ctx.translate(-x,-y);
  oval(x,y,r*1.5,r*.63,i%4?'#e3f3dba9':'#ffc65e',-.25);
  path('M'+(x+r)+' '+y+'l'+r+' -'+r+'v'+(r*1.6)+'Z','#e3f3dba9')
  ctx.restore();
 }
 for(let i=0;i<15;i++)foliage(rnd()*253,415+rnd()*26,28+52*rnd(),0);
 // Fine details stay off the paths and clear of the observation pins.
 seed=17915;
 for(let i=0;i<22;i++){
  const x=487+192*rnd(),y=344+7*Math.sin(x*.05)+rnd()*7;
  if(!ctx.isPointInPath(poolPath,x*canvas.width/W,y*canvas.height/H))continue;
  const radius=1.8+3*rnd();
  oval(x,y+1.2,radius+1,radius*.51,'#1b494985');
  oval(x,y,radius,radius*.51,season.trees[2][2],-.13);
  oval(x-1,y-.65,radius*.55,.54,season.trees[2][3]);
  if(month>=5&&month<=8&&i%4===1)oval(x,y-1.8,1.6,1.45,'#ffe9ce');
 }
 for(let i=0;i<44;i++){
  const x=71+168*rnd(),y=213+40*rnd()+8*Math.sin(x/21);
  oval(x,y,2.5*rnd()+.8,.86,pick(season.flower),rnd()-.6);
 }
 // Water breaking into small, detached lines of foam around the headland.
 for(const [x,y,tilt,r] of [[723,365,-.27,19],[695,377,-.27,15],[667,391,-.18,19],[615,387,.1,33],[546,391,-.07,26],[465,390,-.12,22],[787,344,-.55,12],[775,271,-.2,11]]){
  oval(x,y+2,r+4,2.4,'#174a5855',tilt);
  oval(x,y,r,1.45,'#dbf5e1a1',tilt);
  oval(x+6,y+4,r*.55,.76,'#d6f9eb82',tilt);
 }
 for(const [x,y,z] of [[753,366,1.4],[767,364,.65],[738,370,.52],[514,402,.97],[496,404,.69],[713,388,.53]]){
  oval(x+1,y+3,z*14,z*2.7,'#0a3e499f');
  oval(x,y+1,z*18,z*2.5,'#cdf6d590');
  ctx.save();ctx.translate(x,y);ctx.scale(z,z);
  path('M-12 1L-7 -4 -5 -8 2 -10 9 -5 13 1 3 4Z','#244951');
  path('M-12 1L-5 -8 2 -10 9 -5 0 -6 -3 -1Z','#64857e');
  path('M-6 -7L2 -10 6 -7 1 -8 -9 -3Z','#d5bf88');
  ctx.restore();
 }
 // Tint all painted surfaces, including the crown of every tree, leaving the sky clear.
 ctx.save();ctx.globalCompositeOperation='source-atop';
 if(night||dusk){
  ctx.fillStyle=night?'#0316319f':'#932f231f';ctx.fillRect(0,0,W,H)
 }
 if(rain){
  ctx.fillStyle='#102f4360';ctx.fillRect(0,0,W,H);
  let drops='';
  for(let i=0;i<390;i++){
   const x=Math.floor(1000*rnd()),y=Math.floor(110+310*rnd());
   drops+='M'+x+' '+y+'l-4 '+(5+Math.floor(8*rnd()));
  }
  path(drops,null,'#c3e4f839',.82);
  for(let i=0;i<60;i++){
   const x=444+556*rnd(),y=249+167*rnd();
   if(x<800&&!ctx.isPointInPath(poolPath,x*canvas.width/W,y*canvas.height/H))continue;
   ctx.beginPath();ctx.ellipse(x,y,2+rnd()*6,.8+rnd(),0,0,6.2832);
   ctx.strokeStyle='#cbeee756';ctx.lineWidth=.93;ctx.stroke();
  }
 }
 ctx.restore();
 if(night&&!rain){
  // Warm lights in the grass become sparser in the cooler months.
  const lights=month>=5&&month<=9?52:18;
  for(let i=0;i<lights;i++){const x=rnd()*694,y=216+rnd()*184;oval(x,y,5,4,'#ffeb7f27');oval(x,y,1.45,1.4,'#ffec8d')}
 }
}

// Keep the silhouette fixed through the seasons. Only the colours and ground cover change.
function seasonFor(month){
 if(month>=3&&month<=5)return {
  grass:['#306257','#72a065','#b3ba69','#69975b','#295951'],
  trees:[['#153f3d','#265946','#548552','#91a85a'],['#624340','#ad7150','#de9975','#ffd2b0'],['#395c36','#618c47','#9fbd59','#d2d979']],
  flower:['#ffd3a8','#fff2da','#f5bdad']
 };
 if(month>=6&&month<=8)return {
  grass:['#235847','#478859','#96a959','#578952','#275749'],
  trees:[['#123e3a','#1f5545','#45804e','#85a759'],['#384c2e','#627f38','#98a947','#d5c34c'],['#275733','#508039','#85a543','#baca59']],
  flower:['#ffe185','#f7f9dd','#bfda81']
 };
 if(month>=9&&month<=11)return {
  grass:['#325f51','#6f985b','#b6ab62','#648655','#295852'],
  trees:[['#183f3f','#265946','#58854a','#91a753'],['#593e32','#a74b2d','#d57331','#f5b644'],['#395c36','#638846','#92a64b','#c8c965']],
  flower:['#f6ce73','#fff7d9','#fff3b5']
 };
 return {
  grass:['#34574d','#7f9165','#b5a467','#788456','#385e55'],
  trees:[['#173d3d','#275344','#567650','#899c61'],['#543a32','#954630','#c66434','#eaab57'],['#455942','#718348','#a59e5b','#d4c47c']],
  flower:['#d1a560','#eedcaa','#bfc29f']
 };
}

// Only the two small water highlights move. Neither the SVG coast nor the canvas
// is painted on a timer. The rings and crests are also visible without animation.
function waterLights(layer,{stage,rain}){
 const tint=stage==='night'?'#abf1e3':stage==='dusk'?'#ffe3ab':'#ecffdd';
 const glint=document.createElement('div');
 glint.style.cssText='position:absolute;left:80%;top:77%;width:19%;height:21%;opacity:'+(stage==='night'?'.56':'.77');
 const trails=rain?
  '<ellipse cx="37" cy="24" rx="10" ry="2.7"/><ellipse cx="117" cy="41" rx="14" ry="3.2"/><ellipse cx="156" cy="10" rx="6" ry="1.6"/>':
  '<path d="M16 25l8 -1 10 1m-10 3h6m78 15 12 -1 12 1m-15 3h10m28 -35h10"/>';
 const wakes=rain?
  '<ellipse cx="74" cy="50" rx="9" ry="2.3"/><ellipse cx="145" cy="68" rx="11" ry="3.1"/>':
  '<path d="M46 56l9 -1 14 1m-15 3h8m81 6 12 -1 6 1m-9 2h4M78 20h7"/>';
 glint.innerHTML='<style>@media(prefers-reduced-motion:no-preference){'+
  '@keyframes qi23Foam{0%,100%{opacity:.24;transform:translateX(-3%)}50%{opacity:.87;transform:translateX(3%)}}'+
  '.qi23-foam{animation:qi23Foam 6.2s ease-in-out infinite}.qi23-foam+.qi23-foam{animation-duration:8s;animation-delay:-2.5s}}</style>'+
  [trails,wakes].map(d=>'<svg class="qi23-foam" style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 190 88" preserveAspectRatio="none" fill="none" stroke="'+tint+'" stroke-width="1.5" stroke-linecap="round">'+d+'</svg>').join('');
 layer.append(glint);
}

function frameArt(view){
 const {container,sky,canvas,config}=view;
 const width=container.clientWidth,height=container.clientHeight;
 if(!width||!height||view.root.parentNode!==container)return;
 const size=[width,height,window.devicePixelRatio].join('/');
 if(view.size===size)return;
 // Preserve the preview's mobile crop above the text and the 61% map skyline.
 const narrow=!config.roam&&width<=660,small=width<=440;
 const w=narrow?(small?595:660):width;
 const h=narrow?(small?160:185):config.roam?Math.round(height*.61):height;
 Object.assign(sky.style,{width:w+'px',height:h+'px',right:narrow?(small?'-27px':'-25px'):'0'});
 const ratio=w/h,vw=Math.min(1160,318*ratio),vh=vw/ratio;
 sky.firstElementChild.setAttribute('viewBox',[(1160-vw)*.78,(318-vh)*.46,vw,vh].join(' '));
 if(canvas)paintShore(canvas,config);
 view.size=size;
}

const scenes=new WeakMap();
window.qiScenery=function qiScenery(container,settings={}){
 const {stage,month}=settings;
 const config={
  stage:stage==='night'||stage==='dusk'?stage:'day',
  month:Number.isInteger(month)&&month>=1&&month<=12?month:new Date(Date.now()+8*3600e3).getUTCMonth()+1,
  rain:!!settings.rain,roam:!!settings.roam
 };
 const key=[config.stage,config.rain,config.roam,config.roam&&config.month].join('/');
 const old=scenes.get(container);
 if(old&&old.key===key&&old.root.parentNode===container){
  frameArt(old);return old.destroy;
 }
 if(old)old.destroy();
 const root=document.createElement('div'),sky=document.createElement('div');
 root.setAttribute('aria-hidden','true');
 root.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none;user-select:none';
 sky.style.cssText='position:absolute;top:0;overflow:hidden';
 drawCoast(sky,config);
 root.append(sky);
 const canvas=config.roam?document.createElement('canvas'):null;
 if(canvas){
  canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%';
  root.append(canvas);
  waterLights(root,config);
 }
 container.replaceChildren(root);
 const view={key,container,config,root,sky,canvas,size:''};
 const observer=window.ResizeObserver?new window.ResizeObserver(()=>frameArt(view)):null;
 view.destroy=()=>{
  if(scenes.get(container)!==view)return;
  observer?.disconnect();root.remove();scenes.delete(container);
 };
 scenes.set(container,view);
 observer?.observe(container);
 frameArt(view);
 return view.destroy;
};
})();

(()=>{
'use strict';
const $=id=>document.getElementById(id);
let signup=false;
function art(){
 let seed=610,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 let stars='',lines='';
 for(let i=0;i<110;i++)stars+='<circle cx="'+rand()*520+'" cy="'+rand()*221+'" r="'+(rand()*1.3+.28)+'" opacity="'+(rand()*.85+.1)+'"/>';
 for(let i=0;i<400;i++){
  let y=334+rand()*196,x=rand()*520;
  lines+='<path d="M'+x+' '+y+'h'+(4+rand()*42)+'" stroke="'+(Math.abs(x-332)<36+rand()*40?'#ffe4a1':'#a2e3e6')+'" opacity="'+(.03+rand()*.45)+'" stroke-width="'+(1+rand()*1.5)+'"/>'
 }
 $('stars').innerHTML=stars;$('ripples').innerHTML=lines;
}
async function post(action,input={}){
 const r=await fetch((action.startsWith('island/')?'/api/':'/auth/')+action,{method:'POST',headers:{'Content-Type':'application/json','X-Portal':'1'},body:JSON.stringify(input)});
 if(!r.ok)throw new Error(r.status===429?'请求较多，请稍后再试。':r.status===401?(signup?'用户名不可用或邀请码无效。':'用户名或密码不正确。'):'操作未完成，请检查输入或重新登录。');
 return r.json();
}
function mode(next){
 signup=next;
 $('heading').textContent=next?'创建账号':'欢迎回来';$('desc').textContent=next?'用户名使用 3–32 位小写字母、数字、下划线或短横线。':'登录后访问你的应用';
 $('mode').textContent=next?'已有账号，返回登录':'使用邀请码注册';
 $('extra').hidden=!next;$('code').required=next;$('pass').value='';$('pass').autocomplete=next?'new-password':'current-password';
 $('pass').placeholder=next?'设置密码':'输入密码';$('submit').textContent=next?'注册并登录':'登录';$('error').textContent='';
}
$('mode').onclick=()=>mode(!signup);
$('account').onsubmit=async e=>{
 e.preventDefault();$('submit').disabled=true;$('error').textContent='';
 try{
  const name=$('user').value.trim().toLowerCase(),pw=$('pass').value;
  if(!/^[a-z0-9_-]{3,32}$/.test(name))throw Error('请检查用户名格式。');
  await post(signup?'register':'login',{name,pw,code:$('code').value.trim().toLowerCase()});
  $('account').reset();location.replace('/');
 }catch(err){$('error').textContent=err.message}
 finally{$('submit').disabled=false}
};
$('logout').onclick=async()=>{try{await post('logout');location.replace('/')}catch{alert('退出未确认，请检查连接。')}};
$('invite').onclick=async()=>{
 $('invite').disabled=true;
 try{const {code}=await post('invite');$('ticket').value=code;$('copy').textContent='复制邀请码';$('panel').showModal()}
 catch(e){alert(e.message)}finally{$('invite').disabled=false}
};
$('close').onclick=()=>$('panel').close();
$('panel').onclose=()=>{$('ticket').value=''};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('ticket').value);$('copy').textContent='已复制'}catch{$('ticket').select();$('copy').textContent='请手动复制'}};
// Keep the audio context and the user's click in one document across app entry.
let entering=false;
async function enterOcean(e){
 if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(entering)return;
 entering=true;
 const link=e.currentTarget,url=link.href;
 link.setAttribute('aria-busy','true');
 const launch=link.querySelector('.launch');if(launch)launch.textContent='正在进入…';
 let context;
 try{
  const AudioEngine=window.AudioContext||window.webkitAudioContext;
  context=new AudioEngine();
  context.resume().catch(()=>{});
 }catch{}
 try{
  const res=await fetch(url,{signal:AbortSignal.timeout(10000)});
  if(res.redirected||!res.ok)throw Error();
  const page=new DOMParser().parseFromString(await res.text(),'text/html');
  if(!page.getElementById('map')||!page.getElementById('music'))throw Error();
  const sheet=document.createElement('link');
  sheet.href=url+'style.css';sheet.rel='stylesheet';sheet.media='not all';
  const ready=new Promise((resolve,reject)=>{sheet.onload=resolve;sheet.onerror=reject});
  document.head.append(sheet);
  await ready;
  stop();
  window.evoEntryAudio=context;
  history.pushState({ocean:true},'',url);
  window.addEventListener('popstate',()=>location.reload(),{once:true});
  document.querySelector('link[href="/portal.css"]')?.remove();
  sheet.media='all';
  document.title=page.title;
  document.body.replaceWith(document.adoptNode(page.body));
  window.scrollTo(0,0);
  const app=document.createElement('script');
  app.src=url+'app.js';
  app.onerror=()=>location.replace(url);
  document.head.append(app);
 }catch{
  context?.close().catch(()=>{});
  location.assign(url);
 }
}
const manager=$('manager');
let config=null,edits=[],saving=false,conflict=false,requestId=0;
function message(text,error=false){
 $('manageMessage').textContent=text;$('manageMessage').classList.toggle('invalid',error)
}
function values(list){
 return list.map(({id,name,hidden})=>({id,name:name.trim(),hidden}))
}
function validate(){
 const entries=$('manageList').querySelectorAll('.editName');
 const set=new Set();let error='';
 edits.forEach((a,i)=>{
  const n=a.name.trim(),key=n.toLowerCase().replace(/ +/g,' ');
  const valid=/^(?:\p{Script=Han}{1,8}|[A-Za-z0-9 ]{1,12})$/u.test(n);
  const repeated=set.has(key);
  if(!valid||repeated)error=error||(!valid?'名称请用 1–8 个汉字，或最多 12 位字母、数字和空格。':'应用名称不能重复。');
  set.add(key);entries[i]?.setAttribute('aria-invalid',String(!valid||repeated))
 });
 const hidden=edits.filter(a=>a.hidden).length;
 $('manageCounts').textContent=(edits.length-hidden)+' 个显示 · '+hidden+' 个隐藏';
 const dirty=config&&JSON.stringify(values(edits))!==JSON.stringify(values(config.apps));
 $('saveManage').disabled=!!error||!dirty||saving||conflict;
 if(!saving&&!conflict)message(error||(hidden===edits.length?'保存后首页将显示为空，随时可以恢复。':dirty?'尚未保存。取消会放弃这次修改。':'可直接改名，用箭头调整顺序。'),!!error)
}
const arrowPaths={up:'M5 12 12 5l7 7M12 5v14',down:'M5 12l7 7 7-7M12 19V5',link:'M7 17 17 7M7 7h10v10'};
const glyph=k=>'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+arrowPaths[k]+'"/></svg>';
function rebuild(focusId,act){
 const list=$('manageList'),scroll=list.scrollTop;
 list.replaceChildren();
 edits.forEach((a,i)=>{
  const row=make('div','settingRow');row.dataset.id=a.id;row.dataset.hidden=String(a.hidden);
  const img=make('img','');img.alt='';img.src='/apps/'+a.id+'/_thumb';
  const main=make('div','settingName');
  const input=make('input','editName');input.value=a.name;input.setAttribute('aria-label',a.label+'的应用名称');input.autocomplete='off';input.spellcheck=false;input.title='点击编辑名称';
  const sub=make('span','subName',a.label);main.append(input,sub);
  const actions=make('div','settingActions');
  const open=make('a','settingLink');open.href='/apps/'+a.id+'/';open.target='_blank';open.rel='noopener noreferrer';open.innerHTML='打开'+glyph('link');
  const controls=make('div','sorters'),up=make('button','move'),down=make('button','move'),toggle=make('button','switch');
  const desc=()=>{const s=a.name.trim()||a.label;for(const [b,l] of [[open,'打开'],[up,'上移'],[down,'下移'],[toggle,a.hidden?'显示':'隐藏']]){b.title=l+s;b.setAttribute('aria-label',l+s)}};
  input.oninput=()=>{a.name=input.value;desc();validate()};
  for(const [btn,key,offset] of [[up,'up',-1],[down,'down',1]]){
   btn.type='button';btn.dataset.act=key;btn.innerHTML=glyph(key);btn.disabled=i+offset<0||i+offset>=edits.length;
   btn.onclick=()=>{edits.splice(i,1);edits.splice(i+offset,0,a);rebuild(a.id,key)}
  }
  controls.append(up,down);
  const status=()=>{toggle.textContent=a.hidden?'已隐藏':'显示中';row.dataset.hidden=String(a.hidden);toggle.setAttribute('aria-checked',String(!a.hidden));desc()};
  toggle.type='button';toggle.dataset.act='visibility';toggle.setAttribute('role','switch');status();
  toggle.onclick=()=>{a.hidden=!a.hidden;status();validate()};
  actions.append(open,controls,toggle);row.append(img,main,actions);list.append(row);
 });
 validate();list.scrollTop=scroll;
 if(focusId){
  const moved=[...list.children].find(n=>n.dataset.id===focusId);
  const q=moved.querySelector('[data-act="'+act+'"]');
  (q.disabled?moved.querySelector('.move:enabled')||moved.querySelector('.editName'):q).focus({preventScroll:true});
  moved.scrollIntoView({block:'nearest'})
 }
}
async function loadManagement(){
 if(!isAdmin||saving)return;
 const t=++requestId;
 $('manageList').replaceChildren();$('manageCounts').textContent='';$('saveManage').disabled=true;$('retryManage').hidden=true;message('读取设置中…');
 config=null;edits=[];conflict=false;
 if(!manager.open)manager.showModal();
 try{
  const r=await fetch('/api/manage',{cache:'no-store',signal:AbortSignal.timeout(8500)});
  if(r.status===401){location.replace('/');return}
  if(!r.ok)throw Error('未能读取应用设置。');
  const data=await r.json();
  if(t!==requestId||!manager.open)return;
  config=data;edits=data.apps.map(a=>({...a}));rebuild();$('manageList').scrollTop=0;
 }catch(e){if(t===requestId){message('未能读取设置，请重新读取或关闭后重试。',true);$('retryManage').hidden=false}}
}
$('manage').onclick=loadManagement;$('retryManage').onclick=loadManagement;
$('cancelManage').onclick=()=>{if(!saving)manager.close()};
manager.oncancel=e=>{if(saving)e.preventDefault()};
manager.onclose=()=>{requestId++;config=null;edits=[];$('manageList').replaceChildren();refresh()};
$('manageForm').onsubmit=async e=>{
 e.preventDefault();if(saving||conflict||!config)return;
 validate();if($('saveManage').disabled)return;
 saving=true;$('saveManage').disabled=true;$('cancelManage').disabled=true;$('manageList').inert=true;message('正在保存…');
 try{
  const r=await fetch('/api/manage',{method:'POST',headers:{'Content-Type':'application/json','X-Portal':'1'},body:JSON.stringify({revision:config.revision,apps:values(edits)}),signal:AbortSignal.timeout(10000)});
  if(r.status===401){location.replace('/');return}
  if(r.status===409){conflict=true;$('retryManage').hidden=false;message('其他页面已更新设置。当前草稿仍在，重新读取会丢弃草稿。',true);return}
  if(!r.ok)throw Error('未能保存');
  message('更改已保存');location.reload()
 }catch{message('未能确认保存结果，请检查网络后重试。',true)}
 finally{saving=false;$('manageList').inert=false;$('cancelManage').disabled=false;if(!conflict)$('saveManage').disabled=false}
};
// The homepage, map and journal use one visibility-filtered island snapshot.
const make=(tag,cl='',text)=>{const el=document.createElement(tag);el.className=cl;if(text!=null)el.textContent=text;return el};
const zone='Asia/Shanghai',dateAt=(ms,options)=>new Intl.DateTimeFormat('zh-CN',{timeZone:zone,...options}).format(ms);
const hm=ms=>dateAt(ms,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const when=e=>e.app==='tree'&&e.sim?e.sim:e.at?dateAt(e.at,{month:'long',day:'numeric'})+' '+hm(e.at):e.sim||'模拟记录';
const dayAt=t=>dateAt(t,{year:'numeric',month:'numeric',day:'numeric'});
const count=n=>n.toLocaleString('zh-CN');
const icons={
 cloud:'M6 18a4.8 4.8 0 0 1 0-9.6A7 7 0 0 1 19 10a4 4 0 0 1 0 8H6Z',
 right:'M4 12h15m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
 more:'M9 5l7 7-7 7',arrow:'M5 19 19 5M6 5h13v13',
 book:'M5 4q5-2 7 1 3-3 8-1v15q-5-2-8 1-2-3-7-1V4m7 1v15',
 pin:'M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4Z',check:'M4 12l5 5L20 6',
 clock:'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',sun:'M12 7a5 5 0 1 0 .01 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1'
};
function icon(k,w=16){
 const svg=make('span','icon');
 svg.innerHTML='<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
 return svg.firstChild
}
function btn(text,fn,cls='ghost',k){
 const b=make('button','qi-act '+cls,text);
 if(k)b.prepend(icon(k));b.type='button';b.onclick=fn;return b
}
function route(text,href,cls='',k){
 const a=make('a',cls,text);a.href=href;if(k)a.prepend(icon(k));return a
}
const thumb=(app,cl='')=>{const i=make('img',cl);i.alt='';i.src='/apps/'+app+'/_thumb';return i};
const places={
 ants:['看蚁巢','黑园蚁',33,69],tree:['看乌桕','岸边的乌桕',16,35],tide:['看鱼群','珊瑚浅湾',86,61],
 ciliate:['看草履虫','双泉岩湾',59,72],flybrain:['看果蝇','果园里的果蝇',48,35],
 fungi:['看菌丝','朽木里的菌丝',30,51],firefly:['看萤火','芦苇湾的萤火虫',67,46],
 evo7:['看演化','平行世界',12,65],genesis:['看海洋','原初海洋',75,28]
};
let apps=[],names={},revision=-1,isAdmin=false,latest=null,loading=false,ended=false,timer,noticeTimer;
let prefs={mode:'letter',read:[],following:[],last:null,observed:{}},epoch=0,pending=0,spot='',started=false;
let leavePage=()=>{};
let records=[],readSet=new Set(),worlds=new Map(),nextStory=null;
const findStory=n=>records.find(e=>e.seq===n);
const same=(a,b)=>a.app===b.app&&a.target===b.target;
const followed=e=>prefs.following.some(f=>same(f,e));
const relevant=e=>prefs.following.some(f=>hasSubject(f,e));
const unread=e=>!readSet.has(e.seq);
const related=e=>records.filter(v=>hasSubject(e,v));
const mainSubject=app=>({app,target:'main'});
function headingFor(e){
 if(e.target.startsWith('fish:'))return +e.target.slice(5)<0?'外礁 '+(-e.target.slice(5)):'#'+e.target.slice(5).padStart(3,'0')
 if(e.target.startsWith('cell:'))return cellLabel(e.target)
 if(e.target.startsWith('branch:'))return '枝条 #'+e.target.slice(7)
 if(e.target.startsWith('nest:')){
  const fish=related(e).map(v=>v.species).find(Boolean);
  return (fish?fish+' · ':'')+'第 '+e.target.slice(5)+' 窝'
 }
 if(e.target.startsWith('ant:'))return e.target==='ant:1'?'蚁后 #1':'个体 #'+e.target.slice(4);
 return places[e.app]?.[1]||names[e.app]
}
const followText=e=>e.target.startsWith('fish:')?'关注这条鱼':e.target.startsWith('cell:')?'关注 '+e.target.at(-1)+' 支系':e.target.startsWith('branch:')?'关注这根枝条':e.target.startsWith('nest:')?'关注这一窝':e.target==='ant:1'?'关注蚁后':e.target.startsWith('ant:')?'关注这个个体':e.app==='tree'?'关注这棵树':e.app==='fungi'?'关注菌丝网络':e.app==='flybrain'?'关注这只果蝇':e.app==='ciliate'?'关注草履虫':'关注这里';
const hasMoment=e=>['ants','fungi'].includes(e.app)&&Number.isSafeInteger(e.hour)&&e.hour>=0;
function notice(s){
 clearTimeout(noticeTimer);$('notice').textContent=s;$('notice').hidden=false;
 noticeTimer=setTimeout(()=>$('notice').hidden=true,3400)
}
async function save(input){
 epoch++;pending++;
 try{
  const r=await fetch('/api/island/personal',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json','X-Portal':'1'},body:JSON.stringify(input),signal:AbortSignal.timeout(9000)});
  if(r.status===401)location.replace('/');
  if(!r.ok)throw Error();return true
 }catch{notice('未能同步到账号，请检查连接后重试。');return false}
 finally{pending--;epoch++;if(!latest&&!pending&&!ended)setTimeout(refresh,60)}
}
function appLink(entry,text,cls='qi-act ink',replay=false){
 const {app,target}=entry;
 const moment=replay&&hasMoment(entry);
 const params=new URLSearchParams();
 if(entry.entry||entry.plate)params.set('archive','1')
 if(entry.plate)params.set('day',new Date(entry.at+28800000).toISOString().slice(0,10))
 if(entry.entry)params.set('entry',entry.entry)
 if(target.startsWith('fish:'))params.set('fish',target.slice(5))
 if(target.startsWith('branch:'))params.set('branch',target.slice(7))
 if(target.startsWith('cell:')){params.set('archive','1');params.set('entry',target.split(':')[1]);params.set('side',target.at(-1))}
 if(moment)params.set('moment',entry.hour);
 if(target.startsWith('ant:'))params.set('ant',target.slice(4));
 if(target.startsWith('nest:'))params.set('nest',target.slice(5));
 const href='/apps/'+app+'/'+(params.size?'?'+params:'');
 const a=route(text,href,cls);
 function remember(e){
  if(e.defaultPrevented||e.button>1)return;
  const item={app,target};if(moment)item.seq=entry.seq;
  save({op:'resume',...item}).then(ok=>{if(ok&&!ended){prefs.last=item;renderResume()}});
 }
 a.addEventListener('click',remember);
 a.addEventListener('auxclick',e=>{if(e.button===1)remember(e)});
 if(app==='evo7')a.addEventListener('click',enterOcean);
 return a
}
function setApps(data){
 apps=data.apps.filter(a=>!a.hidden);revision=data.revision;
 names=Object.fromEntries(apps.map(a=>[a.id,a.name]));
 $('cards').style.setProperty('--number',Math.max(1,Math.min(5,apps.length)));
 $('cards').dataset.size=apps.length;
 $('total').textContent=apps.length+' 个';
 $('noApps').hidden=!!apps.length;
 $('noApps').textContent=isAdmin?'首页没有显示应用。打开「应用管理」即可恢复。':'首页暂时没有展示的应用。';
 $('cards').replaceChildren();$('points').replaceChildren();
 for(const {id,name,description} of apps){
  const [action,,x,y]=places[id]||['打开',name,50,50];
  const a=appLink(mainSubject(id),'','qi-entry');a.dataset.id=id;
  const photo=make('span','qi-image'),badge=make('i','','上次打开');badge.hidden=true;
  photo.append(thumb(id),badge);
  const meta=make('span','qi-meta'),jump=make('span','qi-open');
  jump.append(make('span','launch',action),icon('arrow'));
  meta.append(make('b','qi-name',name),make('span','qi-sum',description),jump);
  a.append(photo,meta);$('cards').append(a);
  const pin=make('button','qi-spot');
  pin.dataset.id=id;pin.type='button';pin.setAttribute('aria-label','查看'+name);pin.title=name;
  pin.style.setProperty('--x',x+'%');pin.style.setProperty('--y',y+'%');
  pin.append(thumb(id),make('span','',name));pin.onclick=()=>{spot=id;paintSpot()};
  $('points').append(pin)
 }
}
function weather(){
 const s=latest?.stamp||Date.now(),w=latest?.weather,hh=+hm(s).split(':')[0],rise=w?.rise,set=w?.set;
 const stage=rise&&set?(s<rise-18e5||s>set+18e5?'night':s<rise+36e5||s>set-48e5?'dusk':'day'):(hh<6||hh>=19?'night':hh<8||hh>=17?'dusk':'day');
 const roam=prefs.mode==='roam',box=roam?$('forecast'):$('weather');
 const day=dateAt(s,{month:'long',day:'numeric'});
 const place=w?[w.place.replace(/\s*·\s*/g,''),w.condition,w.temp+'°C'].join('　'):'上海　'+dateAt(s,{weekday:'long'});
 box.replaceChildren(icon(!w||/晴/.test(w.condition)?'sun':'cloud'),day+'　·　'+place);
 window.qiScenery($(roam?'panorama':'seascape'),{stage,month:new Date(s+28800000).getUTCMonth()+1,rain:!!w?.rain,roam})
}
function concise(id){
 const w=worlds.get(id);
 if(!w)return latest?'暂时未收到状态':'读取中…';
 if(w.running===null)return '暂时未连接';
 const s=w.summary.replace(/。$/,'');
 if(!w.running)return '已暂停 · '+w.clock;
 if(id==='tide'&&s.includes('，'))return s.split('，').at(-1);
 if(id==='ants'&&s.includes('。')){
  if(s.includes('正在泥土里开挖'))return '蚁后正挖掘第一间巢室';
  return s.split('。')[0]+(w.metrics[0]?' · '+w.metrics[0].label+' '+w.metrics[0].value:'')
 }
 if(id==='tree')return s.includes('一粒乌桕种子')?'一粒乌桕种子正在等春天':s.split(' · ')[0];
 if(id==='fungi')return s.split('。')[0];
 if(id==='firefly')return s.split(/[。，]/)[0]+(w.metrics?.length?' · 合拍度 '+w.metrics[0].value:'');
 if(id==='flybrain')return s.split('，').at(-1);
 return s
}
function delta(app){
 const prev=prefs.observed?.[app],now=latest?.cursors?.[app];
 if(!prev||!now||now.tick<prev.tick)return '';
 if(app==='firefly'&&now.night>prev.night)return '芦苇湾又过了 '+count(now.night-prev.night)+' 个模拟夏夜';
 if(app==='fungi'){
  if(now.log!==prev.log)return now.log>prev.log?'已开始观察第 '+count(now.log)+' 块朽木':'';
  const n=now.branches-prev.branches;
  return n>0?'上次打开后新增 '+count(n)+' 条分枝':''
 }
 const label={ants:['born','只工蚁羽化'],flybrain:['bites','次进食'],ciliate:['visits','次到访双泉'],tide:['hatched','尾幼鱼孵化'],evo7:['born','只新生生物'],genesis:['tick','步演化']}[app];
 if(!label)return '';
 const n=now[label[0]]-prev[label[0]];
 return n>0?'上次打开后新增 '+count(n)+' '+label[1]:''
}
function choose(list){
 // Recent events about a followed subject take priority. Use arrival time,
 // not an application's simulated date, when comparing different worlds.
 const pool=list.filter(unread),rows=pool.length?pool:list;
 if(!rows.length)return null;
 const fresh=rows.filter(e=>e.logged>=rows[0].logged-86400000);
 const rank=e=>(relevant(e)?10:0)+(/破卵|孵化|羽化|第一只|第一枚|第一朵|萌发|开花|发芽|结果|迁往外礁/.test(e.title)?4:['tree','ants','fungi'].includes(e.app)?2:0);
 return fresh.reduce((best,e)=>rank(e)>rank(best)?e:best,rows[0])
}
function storyLabel(e){
 if(e.nest)return '看这一窝';
 if(e.app==='ants')return '看蚁巢纪事';
 if(e.app==='tree')return '看生长记录';
 if(e.app==='fungi')return '看菌丝见闻';
 return '看这条见闻'
}
function letter(){
 const e=nextStory,box=$('highlights');
 const num=records.filter(unread).length;
 const others=num-(e&&unread(e)?1:0);
 const parts=[];
 const envelope=latest&&QiLetters.envelope(latest.stamp,latest.album||[]);
 if(envelope&&QiMail.welcome(latest.stamp)){
  $('greeting').textContent=envelope.title;
  $('blurb').textContent=envelope.detail;
  const first=route('拆开岛信','#letter/'+envelope.key,'qi-act ink');
  first.append(icon('right'));parts.push(first);
  const more=route(num?num+' 条未读见闻':'看见闻录',num?'#journal/new':'#journal','qi-act slim');
  more.append(icon('more',14));parts.push(more);
  box.replaceChildren(...parts);
  return;
 }
 if(!e){
  $('greeting').textContent=apps.length?'岛上见闻':'灯塔来信';
  $('blurb').textContent=!apps.length?'没有展示中的应用。':latest?'等待岛上的第一条见闻。':'正在读取岛上的记录…'
 }else{
  const hatch=e.title.match(/^(\d+) 尾(.+)破卵而出$/);
  const title=hatch&&e.nest===1?'第一窝'+hatch[2]+'孵化了':e.title;
  const parents=e.detail.match(/亲鱼 #[0-9]+ 和 #[0-9]+/);
  const note=hatch&&parents?parents[0]+' 迎来了 '+hatch[1]+' 尾幼鱼。':e.detail.split('。')[0];
  $('greeting').textContent=title;
  const tag=!num?'回顾　·　':relevant(e)?'关注中　·　':'';
  const label=e.app!=='tree'&&e.at&&dayAt(e.at)===dayAt(latest.stamp)?hm(e.at):when(e);
  $('blurb').replaceChildren(make('span','',tag+names[e.app]+'　·　'+label));
  if(note&&note.length<=40)$('blurb').append(make('span','',note));
  const read=route(storyLabel(e),'#story/'+e.seq,'qi-act ink');
  read.append(icon('right'));parts.push(read)
 }
 if(apps.length){
  const more=route(others>0?'另 '+others+' 条未读':'全部见闻',others>0?'#journal/others/'+e.seq:'#journal','qi-act slim');
  more.append(icon('more',14));parts.push(more)
 }
 if(latest?.album?.length){
  const page=route('读岛信','#letter','qi-act slim qd-open');
  page.prepend(QiFilm.glyph('mail',16));parts.push(page)
 }
 box.replaceChildren(...parts)
}
function paintSpot(){
 const current=names[spot]?spot:names[prefs.last?.app]?prefs.last.app:nextStory?.app||apps[0]?.id;
 for(const pin of $('points').children){
  pin.setAttribute('aria-pressed',String(pin.dataset.id===current));
  pin.classList.toggle('hasNew',records.some(e=>e.app===pin.dataset.id&&unread(e)))
 }
 const focus=$('selected');focus.hidden=!current;
 if(!current)return;
 const w=worlds.get(current),[action,subject]=places[current];
 const meta=make('div','focusBody'),actions=make('div','qi-actions');
 meta.append(make('strong','',names[current]+'　·　'+subject),make('p','',w?.summary||concise(current)));
 if(w)meta.append(make('small','lens',[w.clock,...w.metrics.map(m=>m.label+' '+m.value),delta(current)].filter(Boolean).join('　·　')));
 const e=choose(records.filter(v=>v.app===current));
 if(e)actions.append(route(storyLabel(e),'#story/'+e.seq,'qi-act ghost','book'));
 if(latest?.album?.some(w=>w.id===current))actions.append(route('看留影','#film/'+current,'qi-act ghost','clock'));
 const open=appLink(mainSubject(current),action);open.append(icon('right'));actions.append(open);
 focus.replaceChildren(thumb(current,'qi-photo'),meta,actions)
}
function renderResume(){
 const entry=prefs.last,area=$('resume');area.replaceChildren();
 for(const a of $('cards').children)a.querySelector('i').hidden=a.dataset.id!==entry?.app;
 if(!entry||!names[entry.app])return;
 const story=findStory(entry.seq);
 const a=appLink(story||entry,'接着看　'+names[entry.app]+' · '+headingFor(entry)+(story?.hour!=null?' · '+when(story):''),'qi-resume',!!story);
 a.prepend(icon('pin',14));a.append(icon('right',14));area.append(a)
}
function paintHome(){
 const roam=prefs.mode==='roam';
 for(const b of $('view').children)b.setAttribute('aria-pressed',String(b.dataset.view===prefs.mode));
 $('welcome').hidden=roam;$('coast').hidden=!roam;$('cards').hidden=roam;
 $('worldHeading').hidden=roam;$('total').hidden=roam;$('roamFeed').hidden=!roam;
 const num=records.filter(unread).length;
 $('roamFeed').replaceChildren(icon('book'),num?num+' 条未读见闻':'全部见闻',icon('more',14));
 $('roamFeed').href=num?'#journal/new':'#journal';
 if(roam)paintSpot();else letter();
 for(const a of $('cards').children){
  const id=a.dataset.id,w=worlds.get(id);
  a.querySelector('.qi-sum').textContent=concise(id);
  a.title=w?[w.summary,w.clock,...w.metrics.map(m=>m.label+' '+m.value),delta(id)].filter(Boolean).join(' · '):names[id]
 }
 renderResume();weather();
 if(latest)QiHome.paint({data:latest,apps,names,roam,route,notice})
}
function folButton(e){
 const b=btn('',async()=>{
  const on=!followed(e);
  b.disabled=true;
  const ok=await save({op:'follow',app:e.app,target:e.target,on});b.disabled=false;
  if(!ok)return;
  prefs.following=prefs.following.filter(f=>!same(f,e));
  if(on)prefs.following.unshift({app:e.app,target:e.target});
  notice(on?'已加入「我的关注」':'已取消关注');
  if(location.hash==='#following')render();else sync()
 },'ghost');
 function sync(){
  const active=followed(e);
  b.setAttribute('aria-pressed',String(active));
  b.replaceChildren(icon(active?'check':'pin'),active?'已关注':followText(e));
  b.title=active?'取消关注':followText(e)
 }
 sync();return b
}
function pageHead(title,subtitle,back='#',label='返回首页'){
 const h=make('div','qi-row qi-pagehead'),name=make('div');
 name.append(make('h1','',title));
 if(subtitle)name.append(make('small','',subtitle));
 h.append(name,route(label,back,'qi-act ghost','back'));
 $('shelf').append(h);return h
}
function feedRow(e){
 const a=route('','#story/'+e.seq,'qi-feedline');
 const text=make('span'),push=make('span','qi-push',unread(e)?'未读':'');
 text.append(make('small','',names[e.app]+'　·　'+when(e)+(e.nest?'　·　第 '+e.nest+' 窝':'')),make('b','',e.title));
 a.append(thumb(e.app),text,push,icon('more'));return a
}
function showList(list,items,limit=35){
 const box=make('div','qi-feed');list.append(box);
 function next(){
  const n=box.childElementCount;
  for(const e of items.slice(n,n+limit))box.append(feedRow(e));
  more.hidden=box.childElementCount>=items.length
 }
 const more=btn('更多见闻',()=>{const i=box.childElementCount;next();box.children[i]?.focus()},'ghost more');
 list.append(more);next()
}
function journal(mode,filter){
 const others=mode==='others',only=others||mode==='new';
 const id=!others&&Object.hasOwn(names,filter)?filter:'';
 const suffix=id?'/'+id:'';
 const matches=e=>(!id||e.app===id)&&(!others||e.seq!==Number(filter));
 const entries=records.filter(matches),n=entries.filter(unread).length;
 const shown=only?entries.filter(unread):entries;
 pageHead(others?'其他未读见闻':'见闻录','打开单条见闻才会标为已读。模拟时间按各应用的时钟显示。');
 const tabs=make('nav','filters');
 tabs.setAttribute('aria-label','按应用筛选');
 for(const a of [{id:'',name:'全部'},...apps]){
  const b=route(a.name,'#journal/'+(only?'new':'all')+(a.id?'/'+a.id:''),'filter');
  if(id===a.id&&!others)b.setAttribute('aria-current','page');
  tabs.append(b)
 }
 const switcher=route(only?'查看全部':'只看未读 · '+n,'#journal/'+(only?'all':'new')+suffix,'qi-act ghost');
 tabs.append(route('时光档案馆','#archive','qi-act slim','clock'),switcher);$('shelf').append(tabs);
 if(shown.length)showList($('shelf'),shown);
 else $('shelf').append(make('p','qi-empty',only?'这里的见闻都已读过。':'还没有见闻。'))
}
// App deep links, read-only records and private favourites all respect the catalog.
const desks={
 ants:['巢穴推演','改变巢外条件，看工蚁如何重新分工。','第一窝','巢穴考古','archive=rooms'],
 tree:['七日雨','让两粒种子收下同样多的雨，比较破土那天。','日影相册'],
 tide:['平行浅湾','改变海草、云量或残饵，观察三天里的水质与捕食。','跨窝族谱','水下留影','archive=photos'],
 ciliate:['猜下一步','读十二个方向的信号，猜草履虫会朝哪里游。','分裂谱系'],
 firefly:['两岸实验','从同一群萤火虫出发，改变雾的透光率，看两岸能不能一起亮。','夜观记录'],
 fungi:['雨水对照','在副本里下一场雨，看看菌丝的生长方向会不会改变。','生长纪事'],
 flybrain:['第七下','编排两段节奏，逐帧比较动作与神经活动。','行为回放']
}
function desksPage(){
 pageHead('自然实验室','在独立副本中改变条件。回到主世界，原来的生命仍按自己的时钟生长。')
 const box=make('div','dd-grid')
 for(const a of apps){
  const d=desks[a.id];if(!d)continue
  const item=make('article','dd-item')
  const top=make('div','dd-banner')
  top.append(thumb(a.id),make('h2','',a.name+'　/　'+d[0]))
  const actions=make('div','qi-actions')
  actions.append(route('进入实验','/apps/'+a.id+'/?lab=1','qi-act ink','arrow'),route(d[2],'/apps/'+a.id+'/?archive=1','qi-act ghost'))
  if(a.id==='ants')actions.append(route('气味地图','/apps/ants/?archive=scent','qi-act ghost'),route('分工','/apps/ants/?archive=jobs','qi-act ghost'))
  if(a.id==='tide')actions.append(route('蓝背金尾猎鱼','/apps/tide/?shoal=hunter','qi-act ghost'))
  if(d[3])actions.append(route(d[3],'/apps/'+a.id+'/?'+d[4],'qi-act ghost'))
  item.append(top,make('p','',d[1]),actions);box.append(item)
 }
 $('shelf').append(box)
 if(!box.childElementCount)box.append(make('p','qi-empty','当前没有展示中的实验。'))
}
const hasSubject=(f,e)=>same(f,e)||f.app===e.app&&(e.subjects||[]).includes(f.target)
const cellLabel=t=>'支系 '+t.slice(5,11).toUpperCase()+' · '+t.at(-1)
function direct(entry){
 const p=new URLSearchParams()
 if(entry.entry)p.set('entry',entry.entry)
 if(entry.entry||entry.plate)p.set('archive','1')
 if(entry.plate)p.set('day',new Date(entry.at+28800000).toISOString().slice(0,10))
 const [key,id,side]=entry.target.split(':')
 if(['ant','nest','branch','fish'].includes(key))p.set(key,id)
 if(key==='cell'){p.set('archive','1');p.set('entry',id);p.set('side',side)}
 if(hasMoment(entry))p.set('moment',entry.hour)
 return '/apps/'+entry.app+'/'+(p.size?'?'+p:'')
}
function starAction(e,rerender=false){
 const b=btn('',async()=>{
  b.disabled=true
  const on=!e.star
  const ok=await save({op:'star',seq:e.seq,on});b.disabled=false
  if(!ok)return
  e.star=on
  for(const item of records)if(item.seq===e.seq)item.star=on
  sync();notice(on?'已加入时光档案馆的收藏':'已取消收藏')
  if(rerender&&!on)render()
 })
 function sync(){
  b.setAttribute('aria-pressed',String(!!e.star))
  b.replaceChildren(icon(e.star?'check':'pin'),e.star?'已收藏':'收藏')
 }
 sync();return b
}
function relatedButtons(e,parent){
 if(e.twins){
  const row=make('div','qi-actions dd-kin')
  for(const side of ['A','B']){
   const f={app:e.app,target:'cell:'+e.entry+':'+side}
   row.append(folButton(f))
  }
  parent.append(row)
 }
 if(e.app==='tide'&&e.nest){
  const ids=(e.subjects||[]).filter(t=>/^fish:-?\d+$/.test(t))
  if(!ids.length)return
  const row=make('div','qi-actions dd-kin')
  for(const t of ids)row.append(appLink({app:'tide',target:t},'族谱 · '+headingFor({app:'tide',target:t}),'qi-act ghost'))
  parent.append(row)
 }
}
let deskQuery=''
function archivePage(mode,filter){
 const starred=mode==='stars',sel=Object.hasOwn(names,filter)?filter:''
 pageHead('时光档案馆','按收录时间翻阅岛上见闻。收藏只对你的账号可见。')
 const modeRoute=k=>'#archive/'+(k?'stars':'all')+(sel?'/'+sel:'')
 const tabs=make('nav','filters')
 for(const a of [{id:'',name:'全部'},...apps]){
  const b=route(a.name,'#archive/'+(starred?'stars':'all')+(a.id?'/'+a.id:''),'filter')
  if(a.id===sel)b.setAttribute('aria-current','page')
  tabs.append(b)
 }
 tabs.append(route(starred?'全部档案':'我的收藏',modeRoute(!starred),'qi-act ghost','pin'))
 const form=make('form','dd-form'),q=make('input'),submit=make('button','qi-act ink','查找')
 q.type='search';q.placeholder='搜索见闻标题或内容';q.setAttribute('aria-label','搜索档案');q.maxLength=60;q.value=deskQuery
 form.append(q,submit)
 const body=make('div','dd-list'),more=btn('再往前看',()=>load(false),'ghost more')
 $('shelf').append(tabs,form,body,more)
 const query=new URLSearchParams()
 let before=0,epoch=0
 async function load(reset){
  if(reset){before=0;body.replaceChildren()}
  const version=++epoch
  more.disabled=true;more.hidden=false;more.textContent='正在翻阅…'
  query.set('app',sel);query.set('q',deskQuery);query.set('star',starred?'1':'0')
  if(before)query.set('before',String(before));else query.delete('before')
  try{
   const res=await fetch('/api/island/archive?'+query)
   if(!res.ok)throw Error()
   const {items,more:next}=await res.json()
   if(!body.isConnected||version!==epoch)return
   for(const e of items){
    const item=make('article','dd-leaf'),text=make('div')
    text.append(make('small','',names[e.app]+'　·　'+dayAt(e.logged)+' 收录'+(e.sim?'　·　'+e.sim:e.at?'　·　'+when(e):'')),make('h2','',e.title),make('p','',e.detail))
    const buttons=make('div','qi-actions')
    buttons.append(route(e.entry?'重看实验':e.nest?'查看这窝鱼':hasMoment(e)?'回看此刻':'进入观察',direct(e),'qi-act slim','arrow'),starAction(e,starred))
    text.append(buttons);relatedButtons(e,text);item.append(thumb(e.app),text);body.append(item)
    before=e.seq
   }
   if(!body.childElementCount)body.append(make('p','qi-empty',deskQuery?'没找到相关见闻。':starred?'还没有收藏。点一条见闻旁的「收藏」即可留在这里。':'这里还没有收录的见闻。'))
   more.hidden=!next;more.textContent='再往前看'
  }catch{more.textContent='重新读取'}finally{if(version===epoch)more.disabled=false}
 }
 form.onsubmit=e=>{e.preventDefault();deskQuery=q.value.trim();load(true)}
 q.onsearch=()=>{if(!q.value&&deskQuery){deskQuery='';load(true)}}
 load(true)
}

function watching(){
 pageHead('我的关注','关注的对象有了新见闻，会优先出现在灯塔来信里。');
 const grid=make('div','watchGrid');$('shelf').append(grid);
 if(!prefs.following.length){
  const empty=make('div','qi-empty');
  empty.append(make('p','','在见闻中关注一只蚂蚁、一窝鱼，或一棵树。'),route('去看见闻','#journal','qi-act slim','book'));
  $('shelf').append(empty);return
 }
 for(const f of prefs.following){
  const w=worlds.get(f.app),rows=related(f),news=rows.filter(unread);
  const item=make('article','watchCard'),heading=make('div','watchTitle'),label=make('div');
  label.append(make('h2','',names[f.app]+' · '+headingFor(f)),make('small','lens',delta(f.app)||w?.clock||''));
  heading.append(thumb(f.app),label,folButton(f));item.append(heading);
  if(w)item.append(make('p','',f.target.startsWith('nest:')&&rows.length?'最近记录　'+rows[0].title+' · '+when(rows[0]):w.summary));
  const e=news[0]||rows[0],foot=make('div','qi-actions');
  if(e){
   const a=route('','#story/'+e.seq,'watchStory');a.append(make('small','',news.length?news.length+' 条未读':'最近见闻'),make('b','',e.title),icon('more'));item.append(a)
  }
  if(rows.length>1)foot.append(route('成长记录 · '+rows.length,'#trail/'+f.app+'/'+f.target,'qi-act ghost','book'));
  const open=appLink(f,f.target.startsWith('fish:')?'查看族谱':f.target.startsWith('branch:')?'看这根枝条':f.target.startsWith('cell:')?'打开支系':f.target.startsWith('nest:')?'看这一窝':f.target.startsWith('ant:')?'查看个体':places[f.app][0]);open.append(icon('arrow'));foot.append(open);item.append(foot);
  grid.append(item)
 }
}
function timeline(app,target){
 const f={app,target},list=related(f);
 if(!list.length){missing();return}
 pageHead(names[app]+' · '+headingFor(f),'共 '+list.length+' 条相关见闻');
 showList($('shelf'),list)
}
function missing(){
 pageHead('暂时无法查看','这条记录可能已归档，或所属应用已从首页隐藏。')
}
const marking=new Set();
function mark(e){
 if(!unread(e)||marking.has(e.seq))return;
 marking.add(e.seq);
 readSet.add(e.seq);updateBadge();
 save({op:'read',seq:e.seq}).then(ok=>{
  marking.delete(e.seq);
  if(ok)prefs.read=Array.from(readSet);
  else{readSet.delete(e.seq);render(false)}
 })
}
function detail(seq,activate){
 const e=findStory(Number(seq));
 if(!e){missing();return}
 const w=worlds.get(e.app),rows=related(e);
 const source=history.state?.from;
 const back=typeof source==='string'&&/^#(journal|following|trail)(\/|$)/.test(source)?source:'#';
 const label=back.startsWith('#journal')?'返回见闻录':back==='#following'?'返回关注':back.startsWith('#trail')?'返回成长记录':'返回首页';
 pageHead(names[e.app]+' · '+headingFor(e),'见闻录',back,label);
 const spread=make('article','qi-spread'),image=make('div','qi-plate'),notes=make('div','qi-notes');
 image.append(thumb(e.app),make('small','','应用封面'));
 const actions=make('div','qi-actions');
 if(hasMoment(e))actions.append(appLink(e,'回看此刻','qi-act ink',true));
 const open=appLink(e,e.entry?'重看实验':e.plate?'打开日影':e.nest?'打开家族相册':e.target.startsWith('ant:')?'看现在':places[e.app][0],actions.childElementCount?'qi-act ghost':'qi-act ink');
 open.append(icon('arrow'));actions.append(open,folButton(e),starAction(e));
 notes.append(make('small','',when(e)),make('h2','',e.title),make('p','',e.detail));
 if(w){
  const info=make('div','qi-evidence');
  info.append(make('b','','现在　'),document.createTextNode(w.summary));
  if(w.metrics.length)info.append(make('small','lens',w.metrics.map(m=>m.label+' '+m.value).join('　·　')));
  notes.append(info)
 }
 notes.append(actions);relatedButtons(e,notes);spread.append(image,notes);$('shelf').append(spread);
 const more=rows.filter(v=>v.seq!==e.seq);
 if(more.length){
  $('shelf').append(make('h2','trailTitle',headingFor(e)+'的其他见闻'));
  showList($('shelf'),more,6)
 }
 if(activate&&!document.hidden)mark(e)
}
function updateBadge(){
 const n=records.filter(unread).length;
 $('badge').hidden=!n;$('badge').textContent=n>99?'99+':n;
 $('book').setAttribute('aria-label','见闻录'+(n?'，'+n+' 条未读':''))
}
function render(activate=true){
 if(!started||ended)return;
 const [page,p1,p2]=location.hash.slice(1).split('/');
 const inBook=['story','journal','trail'].includes(page),inside=inBook||['following','archive','labs','film','letter'].includes(page);
 leavePage();leavePage=()=>{};
 nextStory=choose(records);updateBadge();
 for(const [a,current] of [[$('book'),inBook],[$('pins'),page==='following'],[$('films'),page==='film']]){if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 $('front').hidden=inside;$('shelf').hidden=!inside;
 for(const b of $('view').children)b.setAttribute('aria-pressed',String(!inside&&b.dataset.view===prefs.mode));
 $('shelf').replaceChildren();
 if(!inside){paintHome();return}
 if(!latest){pageHead('正在读取见闻…','');return}
 const album=latest.album||[];
 const context={album,stamp:latest.stamp,names,route,appLink,notice,records,apps};
 if(page==='film'){
  if(!album.length){
   pageHead('时光放映室','这里还没有留影。');
   return
  }
  const id=p1||album.find(w=>w.id===nextStory?.app)?.id||album[0].id;
  leavePage=QiFilm.render($('shelf'),context,id,p2);
 }
 if(page==='letter')leavePage=QiHome.open($('shelf'),context,p1);
 if(page==='archive')archivePage(p1,p2);
 if(page==='labs')desksPage();
 if(page==='following')watching();
 if(page==='journal')journal(p1,p2);
 if(page==='trail')timeline(p1,p2);
 if(page==='story')detail(p1,activate)
}
function visit(hash,from){
 const target=hash==='#'?'':hash;
 history.pushState({from},'',location.pathname+target);
 render();window.scrollTo(0,0);
 const h=document.querySelector('#shelf h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}
}
document.addEventListener('click',e=>{
 if(!started||ended||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const a=e.target.closest('a');if(!a)return;
 const href=a.getAttribute('href');if(!href?.startsWith('#')&&!a.matches('.word'))return;
 e.preventDefault();
 const from=location.hash,back=/^#(journal|trail|following)(\/|$)/.test(from)?from:(from.startsWith('#story/')?history.state?.from:'');
 visit(a.matches('.word')?'#':href,back||'#')
});
window.addEventListener('hashchange',()=>render());
const profile=$('profile');
document.addEventListener('click',e=>{if(!profile.contains(e.target)||e.target.closest('button'))profile.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&profile.open){profile.open=false;profile.querySelector('summary').focus()}});
for(const b of $('view').children)b.onclick=async()=>{
 const mode=b.dataset.view,changed=mode!==prefs.mode;
 prefs.mode=mode;
 if(location.hash)visit('#','#');else render();
 if(changed){
  for(const tab of $('view').children)tab.disabled=true;
  await save({op:'mode',mode});
  for(const tab of $('view').children)tab.disabled=false
 }
};
function paint(d){
 const changed=d.revision!==revision||apps.length!==d.apps.length||apps.some((a,i)=>a.id!==d.apps[i]?.id);
 const hold=latest&&!changed&&/^#(archive|film|letter)(\/|$)/.test(location.hash)&&!$('shelf').hidden;
 if(changed)setApps(d);
 $('films').hidden=!d.album?.length;
 $('maildoor').hidden=!d.album?.length;
 latest=d;records=d.feed;worlds=new Map(d.worlds.map(w=>[w.id,w]));
 prefs=d.personal;readSet=new Set(prefs.read);
 $('stamp').textContent=hm(d.stamp)+' 更新';$('errorFeed').hidden=true;
 const worldsOn=d.worlds.filter(w=>w.running).length,off=d.worlds.filter(w=>w.running===false).length,down=d.worlds.length-worldsOn-off;
 $('summary').textContent=worldsOn+' 个运行中'+(off?'　·　'+off+' 个暂停':'')+(down?'　·　'+down+' 个未连接':'');
 if(hold)updateBadge();else render()
}
async function refresh(){
 if(loading||ended||manager.open||document.hidden||pending)return;
 const initial=epoch;
 loading=true;$('refresh').disabled=true;
 try{
  const res=await fetch('/api/island',{cache:'no-store',signal:AbortSignal.timeout(9500)});
  if(ended)return;if(res.status===401){location.replace('/');return}
  if(!res.ok)throw Error();
  const d=await res.json();
  if(initial!==epoch)return;
  if(!ended&&!manager.open&&!document.hidden)paint(d)
 }catch(err){
  if(!ended){
   $('errorFeed').textContent=latest?'更新失败，已保留上一次状态。':'暂时读不到见闻，应用仍可打开。';
   $('errorFeed').hidden=false;
   if(!latest){
    $('blurb').textContent='还没收到岛上的消息，请稍后刷新。';
    if(!$('shelf').hidden){$('shelf').replaceChildren();pageHead('见闻暂时不可用','请返回首页后重试。')}
   }
  }
 }finally{loading=false;if(!ended)$('refresh').disabled=false;if(!latest&&initial!==epoch&&!pending&&!ended)setTimeout(refresh,60)}
}
function wake(){if(!document.hidden&&!ended)refresh()}
function stop(){ended=true;leavePage();clearInterval(timer);document.removeEventListener('visibilitychange',wake)}
async function main(){
 try{
  const r=await fetch('/api/me',{cache:'no-store'});
  if(r.status===401){art();$('gateway').hidden=false;$('loading').hidden=true;if(location.hash==='#register')mode(true);return}
  if(!r.ok)throw Error();
  const me=await r.json();isAdmin=me.admin;prefs.mode=me.mode||'letter';$('manage').hidden=!isAdmin;setApps(me);
  $('session').hidden=false;$('name').textContent=me.name;$('invite').hidden=!me.admin;
  $('view').hidden=false;$('home').hidden=false;$('loading').hidden=true;
  $('refresh').onclick=refresh;
  started=true;render();refresh();
  timer=setInterval(()=>{if(!location.hash)refresh()},60000);
  document.addEventListener('visibilitychange',wake);
 }catch{$('loading').textContent='暂时无法连接，请刷新重试。'}
}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
main();

})();
