/* Three coasts across the water. They wrap around the viewer, with one
 * western pass kept low enough for the last stripe of sun. */
import * as T from 'three';
import {Batch,dice,TAU,sin,cos,abs,smooth,stain,lerp} from './stone.js';
import {common} from './light.js';

function line(i,n){
  const rng=dice(9286+44*i);
  const values=new Float32Array(n);
  for(let k=0;k<8;k++){
    const total=8<<k,field=Array.from({length:total},rng);
    for(let j=0;j<n;j++){
      const p=j/n*total,f=Math.floor(p),a=p-f,mix=lerp(field[f],field[(f+1)%total],a);
      values[j]+=(mix-.5)*Math.pow(.613,k);
    }
  }
  return values;
}
export function mountains(uniforms,lean){
  const m=new Batch(),n=lean?768:1280;
  for(let i=0;i<3;i++){
    const ridge=line(i+41,n);
    const points=[];
    const rng=dice(6993+i*178);
    for(let j=0;j<n;j++){
      const a=(j/n-.5)*TAU,x=sin(a),z=-cos(a);
      const q=420-i*117;
      const distance=q*(.924+.071*cos(7*a+i)+.013*sin(17*a-i));
      const pass=smooth(.024,.311,abs(2*sin((a+.62+i*.053)/2)));
      const ht=.039+.046*pass+.05*sin(a*4+i)+.036*sin(a*13.26-i*2.08)+ridge[j]*.113;
      const rough=.013*rng();
      const high=q*(.014-.023*i+(.05+.064*i)*pass+(Math.max(.012,ht)+rough)*(.12+.88*pass))*(1-i*.147)*.574;
      const p=[x*distance,high,z*distance];
      points.push([p,[x*(distance-20),.44*high,z*(distance-20)],
        [x*(distance-31+rng()*13),-5,z*(distance-31+rng()*13)]])
    }
    for(let j=0;j<n;j++){
      const [a,b,c]=points[j],[d,e,f]=points[(j+1)%n];
      const tint=[255*i*.5,231+17*rng(),185+56*rng()];
      m.quad(a,d,e,b,tint);m.quad(b,e,f,c,[tint[0],tint[1],141]);
    }
  }
  const material=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
    vertexShader:/* glsl */ `
      attribute vec3 pigment;
      varying vec3 vP,K;
      void main(){
        vP=position;K=pigment;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }
`,
    fragmentShader:common+/* glsl */ `
      varying vec3 vP,K;
      void main(){
        vec3 ray=normalize(vP-cameraPosition);
        float dusk=sat((.42-uheight)*3.9)*(1.-unight);
        float g=pow(sat(dot(usource,ray)),11.);
        float band=K.x;
        float h=sat(vP.y/39.);
        vec3 fog=air(ray);
        vec3 blue=mix(vec3(.19,.346,.416),vec3(.276,.209,.319),dusk);
        blue=mix(blue,vec3(.034,.111,.168),unight);
        vec3 shadow=blue*(.69+.144*K.y+.139*K.z);
        float low=exp(-.145*max(vP.y,0.));
        float mistiness=.548-.32*band+.143*h+.158*low+.147*g+.286*urain;
        vec3 m=mix(shadow,fog,sat(mistiness));
        m+=vec3(.074,.021,.013)*g*dusk;
        if(vP.y<0.)discard;
        gl_FragColor=vec4(grain(m+lantern(ray,length(vP-cameraPosition))),1.);
      }
`});
  return new T.Mesh(m.bake(T),material);
}
