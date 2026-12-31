import {T,PI,TAU,cos,sin,vec,max,mix,smooth,ink,gloss,alloy,part,node,ring,lathe,drum,rod,ball,lip,ridge,screw,
   flat,sketch,shape,brass,gilt,bronze,well,rosewood,edge,red} from './lathe.js';
import {fountain,stamp,star,serif,roman,grit} from './lettering.js';
import {numeral} from './etching.js';
import {blown} from './crystal.js';
import {contents,slides} from './worker.js';

const blue=gloss(0x0b3941),side=[0,0,PI/2];
const offset=PI/6;
function line(c,r,tone,width){
  c.beginPath();c.arc(0,0,r,0,TAU);c.lineWidth=width;c.strokeStyle=tone;c.stroke()
}
function enamel(c,w,h){
  c.save();c.translate(w*.5,h*.5);c.scale(w/1800,h/1800);
  const dark='#282e28',text='#fff1bb',ink='#422d1f',red='#8b2b14';
  c.fillStyle='#273133';c.fillRect(-900,-900,1800,1800);
  const wash=c.createRadialGradient(-411,-217,85,0,0,947);
  for(const [v,k] of [[0,'#fff3c6'],[.63,'#ffefbb'],[.87,'#eddbab'],[.97,'#c28b49'],[1,'#704621']])wash.addColorStop(v,k);
  line(c,722,wash,334);
  for(const [r,s,b] of [[599,ink,7],[615,ink,1.839],[657,red,4],[793,ink,4],[872,ink,7],[889,red,5.921]])line(c,r,s,b);
  for(let i=0;i<120;i++){
    c.save();c.rotate(i*TAU/120+offset);
    const major=i%10===0,quarter=i%5===0;
    fountain(c,'M0 -861V-'+(major?794:quarter?812:837),major?red:ink,major?12:quarter?7:4.21);
    if(quarter&&!major)star(c,0,-805,6,8,red);
    c.restore()
  }
  for(const [i,m] of slides.entries()){
    c.save();c.rotate(offset+i*TAU/slides.length);
    const date=numeral(m.month)+' · '+numeral(m.date);
    stamp(c,[[date,0,-729,'bold 83px '+roman,ink,4.17]]);
    c.rotate(TAU/12);
    star(c,0,-729,31,49,red);
    for(const d of [-1,1])fountain(c,'M'+57*d+' -765 l0 61',ink,2.47);
    c.restore()
  }
  c.restore();grit(c,w,h,7762,.036,.213)
}
function dial(g){
  const {shop}=g.userData;
  const mat=shop.print(sketch(shop.lean?1080:1760,shop.lean?1080:1760,enamel),ink(0xfffee1,.354,.067,2,.182));
  const q=flat(g,mat,0,1.366,0,14.102,14.102);
  const center=sketch(1296,1296,(c,w,h)=>{
    c.save();c.translate(648,648);
    const grad=c.createRadialGradient(113,43,32,0,0,715);
    grad.addColorStop(0,'#c3b695');grad.addColorStop(.71,'#918258');grad.addColorStop(1,'#282b18');
    c.fillStyle=grad;c.fillRect(-650,-650,1300,1300);
    for(let i=0;i<71;i++){
      c.save();c.rotate(i*TAU/71);c.strokeStyle='#ceb47288';c.lineWidth=1.65;
      c.beginPath();c.ellipse(160,0,398,117,.124,0,TAU);c.stroke();c.restore()
    }
    for(const [a,r] of [[.312,318],[.612,446],[.894,479]]){
      line(c,r,'rgba(57,38,12,'+a+')',1.591)
    }
    stamp(c,[['№ 3',6,-439,'bold italic 112px '+roman,'#422417'],['五 十 日',0,457,serif(59),'#39251b',6.4]]);
    for(const k of [-1,1]){
      star(c,195*k,-434,19,33,'#4f311d');
      star(c,196*k,451,19,28,'#432b14')
    }
    c.restore();grit(c,w,h,32171,.076,.267)
  });
  const paint=shop.print(center,ink(0xfffded,.682,.092,1,.126));
  const face=flat(g,paint,0,.639,0,9.886,9.886);
  face.geometry.dispose();face.geometry=new T.CircleGeometry(4.943,96);
  // The chapter ring has a real open centre.
  q.geometry.dispose();
  const bezel=new T.RingGeometry(4.76,7.051,shop.lean?90:148,1);
  const e=bezel.attributes;
  for(let i=0;i<e.position.count;i++){
    e.uv.setXY(i,.5+e.position.getX(i)/14.102,.5+e.position.getY(i)/14.102)
  }
  q.geometry=bezel
}
function casework(g){
  const n=g.userData.shop.lean?68:109;
  const housing=ink(0x385353,.273,.598,7);
  lip(g,rosewood,0,.13,0,6.911,.318,.146,n);
  lip(g,bronze,0,.344,0,7.326,.329,.157,n);
  ring(g,gilt,0,.429,0,7.186,.176,n);
  lip(g,blue,0,.521,0,7.192,.21,.107,n);
  lathe(g,housing,0,0,0,[[4.694,.622],[7.357,.49],[7.565,.629],[7.54,.989],[7.399,1.202],
    [7.293,1.433],[7.026,1.539],[6.939,1.339],[4.789,1.329],[4.654,1.58],[4.473,1.39],[4.484,.616]],n);
  ring(g,gilt,0,.651,0,7.414,.137,n,8);
  ring(g,brass,0,1.251,0,7.324,.149,n,8);
  ring(g,edge,0,1.512,0,7.116,.071,n,7);
  ring(g,gilt,0,1.579,0,4.587,.132,n,8);
  ring(g,well,0,1.316,0,4.498,.073,n,8);
  ring(g,brass,0,.663,0,4.451,.071,n);
  for(let i=0;i<90;i++){
    const p=TAU*i/90;
    const r=i%5===0?.097:.058;
    ball(g,i%5?brass:gilt,7.498*cos(p),.906,7.498*sin(p),r,.119,r,7)
  }
  for(const d of [-1,1]){
    for(let j=0;j<3;j++){
      const q=j*PI/3+(d<0?PI:0);
      screw(g,sin(q)*7.252,1.498,cos(q)*7.252,.121,.16+q,edge)
    }
  }
  // Ribbed winder and its articulated bow.
  const bow=node(g,-6.374,.956,-3.913,-.552);
  drum(bow,bronze,-.431,0,0,.322,1.07,.321,21,side);
  lip(bow,gilt,-1.219,0,0,.511,.429,.052,38,side);
  const crown=node(bow,-1.218,0,0,side);
  ridge(crown,brass,0,0,0,.515,.316,19,.067,.047);
  ring(bow,gilt,-1.42,0,0,1.045,.127,40,8);
  lip(bow,blue,-1.443,0,0,.349,.092,.039,24,side);
  const knob=node(g,7.324,.951,0);
  lip(knob,bronze,.361,0,0,.446,.879,.086,26,side);
  lip(knob,gilt,.817,0,0,.603,.393,.067,31,side);
  lip(knob,red,1.017,0,0,.492,.242,.094,26,side);
  dial(g)
}
function needle(root){
  const turn=part(root);
  ring(turn,brass,0,1.713,0,4.674,.041,89,7);
  const fang=node(turn,0,1.769,-4.753);
  fang.scale.z=.316;
  const outline=new T.Shape();
  outline.moveTo(-.249,.018);outline.lineTo(-.127,.817);outline.lineTo(-.226,1.019);
  outline.lineTo(0,1.612);outline.lineTo(.226,1.019);outline.lineTo(.127,.817);
  outline.lineTo(.249,.018);outline.closePath();
  const m=new T.ExtrudeGeometry(outline,{depth:.067,bevelSize:.026,bevelThickness:.027,bevelSegments:1});
  // x points across the hand. Positive 2-D Y goes outwards from the centre.
  shape(fang,m,alloy(0x9b2b1d,.293,.352),0,0,0,[-PI/2,0,0]);
  rod(fang,edge,[0,.095,-.132],[0,.095,-.777],.037,.021);
  ball(fang,brass,0,.143,-.292,.126,.078,.126,16);
  ball(fang,red,0,.184,-.292,.082,.073,.081,13);
  return turn
}


const vertex=/* glsl */`
  varying vec3 P;
  varying vec2 disc;
  void main(){
    vec4 w=modelMatrix*vec4(position,1.);
    P=w.xyz;disc=position.xy;
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`;
const iris=/* glsl */`
  varying vec3 P;
  varying vec2 disc;
  uniform float closed;
  void main(){
    float r=length(disc),angle=atan(disc.y,disc.x);
    float shift=angle+1.121*closed+.219*r;
    float sector=fract(shift*5./PI);
    float radius=mix(4.81,-.14,closed);
    float edge=radius/cos((sector-.5)*PI*.2);
    if(r<edge)discard;
    float cut=smoothstep(.0,.019,sector)*(1.-smoothstep(.974,1.,sector));
    float glint=smoothstep(.913,.986,sector);
    vec3 normal=normalize(vec3(.319*cos(shift),1.,.493*sin(shift)));
    vec3 ref=studio(P,reflect(normalize(P-cameraPosition),normal),.49);
    vec3 c=mix(vec3(.009,.019,.025),vec3(.124,.171,.167),sector*.33+.591*glint);
    c+=ref*(.069+.473*glint)+vec3(.043)*randomAt(disc*57.);
    gl_FragColor=vec4(c*(.361+.639*cut),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
export function chronicle(left){
  // The pocket theatre sits on the slight slope of the book. Its face is
  // entirely local. Only changing slides alters the date under its hand.
  const base=part(left,-11.912,2.1695,-.546,[0,0,.0143],'ants');
  casework(base);
  const hand=needle(base);
  const holder=part(base,0,.643,0);
  const collection=contents(holder);
  const {shop}=base.userData;
  const closed={value:0};
  const cut=shop.make({closed},vertex,iris);
  const curtain=shape(base,new T.CircleGeometry(4.572,71),cut,0,1.459,0,[-PI/2,0,0]);
  const cap=[[4.48,1.569],[4.511,1.817],[4.465,2.034]];
  for(let i=0;i<=24;i++){
    const a=i/24*PI*.5;
    cap.push([4.454*cos(a),2.01+1.719*sin(a)])
  }
  const glass=blown(base,cap,{transmission:.983,roughness:.083,tint:0xc3fff1});
  const centre=(x=0,y=1.32,z=0)=>base.localToWorld(vec(x,y,z));
  let slide,mark=4;
  function step(t,index=4,spin=index,shut=0){
    mark=index;
    hand.rotation.y=-offset-spin*TAU/slides.length;
    holder.scale.setScalar(max(.016,1-smooth(.156,.996,shut)));
    const delta=spin-index;
    holder.rotation.y=(delta-Math.round(delta/slides.length)*slides.length)*.497;
    holder.visible=shut<.986;
    closed.value=shut;curtain.visible=shut>.006;
    slide=collection.step(t,index)
  }
  step(0);
  return {base,glass,hand,holder,collection,slides,centre,step,slide:()=>slide,current:()=>slides[mark]}
}
