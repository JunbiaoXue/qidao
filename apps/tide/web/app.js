(()=>{var gg=Object.defineProperty;var xg=(n,e,t)=>e in n?gg(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var mt=(n,e,t)=>xg(n,typeof e!="symbol"?e+"":e,t);var mf=0,tu=1,gf=2;var nu=1,xf=2,gi=3,Bi=0,pn=1,Et=2,Xi=0,zs=1,qs=2,iu=3,su=4,yf=5,ds=100,vf=101,_f=102,bf=103,Mf=104,Sf=200,wf=201,Tf=202,Ef=203,fc=204,pc=205,Af=206,Cf=207,Rf=208,If=209,Pf=210,Lf=211,Df=212,Uf=213,Nf=214,kc=0,Oc=1,Bc=2,Vs=3,zc=4,Vc=5,Hc=6,Gc=7,ru=0,Ff=1,kf=2,qi=0,Of=1,Bf=2,zf=3,Vf=4,Hf=5,Gf=6,Wf=7;var ou=300,Ys=301,Zs=302,Wc=303,Xc=304,ra=306,mc=1e3,us=1001,gc=1002,Sn=1003,Xf=1004;var oa=1005;var si=1006,qc=1007;var gs=1008;var xi=1009,au=1010,cu=1011,Hr=1012,Yc=1013,xs=1014,oi=1015,Gr=1016,Zc=1017,Jc=1018,Wr=1020,lu=35902,hu=35899,uu=1021,du=1022,Xn=1023,Dr=1026,Xr=1027,$c=1028,Kc=1029,fu=1030,jc=1031;var Qc=1033,aa=33776,ca=33777,la=33778,ha=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,cl=37809,ll=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,yl=37819,vl=37820,_l=37821,bl=36492,Ml=36494,Sl=36495,wl=36283,Tl=36284,El=36285,Al=36286;var No=2300,xc=2301,uc=2302,Xh=2400,qh=2401,Yh=2402;var qf=3200,Yf=3201;var Zf=0,Jf=1,Yi="",Pn="srgb",Hs="srgb-linear",Fo="linear",dt="srgb";var Bs=7680;var Zh=519,$f=512,Kf=513,jf=514,pu=515,Qf=516,ep=517,tp=518,np=519,Jh=35044,Js=35048;var mu="300 es",ii=2e3,ko=2001;var zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gd=1234567,Do=Math.PI/180,Ur=180/Math.PI;function qr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function gu(n,e){return(n%e+e)%e}function yg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function vg(n,e,t){return n!==e?(t-n)/(e-n):0}function Uo(n,e,t){return(1-t)*n+t*e}function _g(n,e,t,i){return Uo(n,e,1-Math.exp(-t*i))}function bg(n,e=1){return e-Math.abs(gu(n,e*2)-e)}function Mg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function wg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Tg(n,e){return n+Math.random()*(e-n)}function Eg(n){return n*(.5-Math.random())}function Ag(n){n!==void 0&&(Gd=n);let e=Gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cg(n){return n*Do}function Rg(n){return n*Ur}function Ig(n){return(n&n-1)===0&&n!==0}function Pg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Lg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),m=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*m,a*l);break;case"YXY":n.set(c*m,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xu={DEG2RAD:Do,RAD2DEG:Ur,generateUUID:qr,clamp:Ke,euclideanModulo:gu,mapLinear:yg,inverseLerp:vg,lerp:Uo,damp:_g,pingpong:bg,smoothstep:Mg,smootherstep:Sg,randInt:wg,randFloat:Tg,randFloatSpread:Eg,seededRandom:Ag,degToRad:Cg,radToDeg:Rg,isPowerOfTwo:Ig,ceilPowerOfTwo:Pg,floorPowerOfTwo:Lg,setQuaternionFromProperEuler:Dg,normalize:fn,denormalize:Pr},Je=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],m=r[o+1],x=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=x,e[t+3]=y;return}if(u!==y||c!==d||l!==m||h!==x){let f=1-a,p=c*d+l*m+h*x+u*y,w=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),S=Math.atan2(M,p*w);f=Math.sin(f*S)/M,a=Math.sin(a*S)/M}let g=a*w;if(c=c*f+d*g,l=l*f+m*g,h=h*f+x*g,u=u*f+y*g,f===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*m-l*d,e[t+1]=c*x+h*d+l*u-a*m,e[t+2]=l*x+h*m+a*d-c*u,e[t+3]=h*x-a*u-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u-d*m*x;break;case"YXZ":this._x=d*h*u+l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u+d*m*x;break;case"ZXY":this._x=d*h*u-l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u-d*m*x;break;case"ZYX":this._x=d*h*u-l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u+d*m*x;break;case"YZX":this._x=d*h*u+l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u-d*m*x;break;case"XZY":this._x=d*h*u-l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new X,Wd=new Vi,qe=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],m=i[5],x=i[8],y=s[0],f=s[3],p=s[6],w=s[1],v=s[4],g=s[7],M=s[2],S=s[5],E=s[8];return r[0]=o*y+a*w+c*M,r[3]=o*f+a*v+c*S,r[6]=o*p+a*g+c*E,r[1]=l*y+h*w+u*M,r[4]=l*f+h*v+u*S,r[7]=l*p+h*g+u*E,r[2]=d*y+m*w+x*M,r[5]=d*f+m*v+x*S,r[8]=d*p+m*g+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,m=l*r-o*c,x=t*u+i*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=u*y,e[1]=(s*l-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=m*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bh.makeScale(e,t)),this}rotate(e){return this.premultiply(bh.makeRotation(-e)),this}translate(e,t){return this.premultiply(bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bh=new qe;function yu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ip(){let n=Nr("canvas");return n.style.display="block",n}var Xd={};function Fr(n){n in Xd||(Xd[n]=!0,console.warn(n))}function sp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var qd=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ug(){let n={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hs]:{primaries:e,whitePoint:i,transfer:Fo,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var st=Ug();function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xr,yc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xr===void 0&&(xr=Nr("canvas")),xr.width=e.width,xr.height=e.height;let s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=xr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Oi(t[i]/255)*255):t[i]=Oi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ng=0,kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fg=0,Sh=new X,sn=class n extends zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=us,s=us,r=si,o=gs,a=Xn,c=xi,l=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=qr(),this.name="",this.source=new kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mc:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mc:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=ou;sn.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],x=c[9],y=c[2],f=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,g=(m+1)/2,M=(p+1)/2,S=(h+d)/4,E=(u+y)/4,C=(x+f)/4;return v>g&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=E/i):g>M?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=S/s,r=C/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=E/r,s=C/r),this.set(i,s,r,t),this}let w=Math.sqrt((f-x)*(f-x)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(f-x)/w,this.y=(u-y)/w,this.z=(d-h)/w,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new sn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new kr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends vc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oo=class extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _c=class extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),Ha.subVectors(this.max,Eo),yr.subVectors(e.a,Eo),vr.subVectors(e.b,Eo),_r.subVectors(e.c,Eo),ss.subVectors(vr,yr),rs.subVectors(_r,vr),Ns.subVectors(yr,_r);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ns.z,Ns.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ns.z,0,-Ns.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ns.y,Ns.x,0];return!wh(t,yr,vr,_r,Ha)||(t=[1,0,0,0,1,0,0,0,1],!wh(t,yr,vr,_r,Ha))?!1:(Ga.crossVectors(ss,rs),t=[Ga.x,Ga.y,Ga.z],wh(t,yr,vr,_r,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new X,new X,new X,new X,new X,new X,new X,new X],ei=new X,Va=new fi,yr=new X,vr=new X,_r=new X,ss=new X,rs=new X,Ns=new X,Eo=new X,Ha=new X,Ga=new X,Fs=new X;function wh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fs.fromArray(n,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),c=e.dot(Fs),l=t.dot(Fs),h=i.dot(Fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var kg=new fi,Ao=new X,Th=new X,ri=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):kg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Th)),this.expandByPoint(Ao.copy(e.center).sub(Th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ui=new X,Eh=new X,Wa=new X,os=new X,Ah=new X,Xa=new X,Ch=new X,Bo=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Eh.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),os.copy(this.origin).sub(Eh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),a=os.dot(this.direction),c=-os.dot(Wa),l=os.lengthSq(),h=Math.abs(1-o*o),u,d,m,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let y=1/h;u*=y,d*=y,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Eh).addScaledVector(Wa,d),m}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,s,r){Ah.subVectors(t,e),Xa.subVectors(i,e),Ch.crossVectors(Ah,Xa);let o=this.direction.dot(Ch),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,e);let c=a*this.direction.dot(Xa.crossVectors(os,Xa));if(c<0)return null;let l=a*this.direction.dot(Ah.cross(os));if(l<0||c+l>o)return null;let h=-a*os.dot(Ch);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,m,x,y,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,m,x,y,f)}set(e,t,i,s,r,o,a,c,l,h,u,d,m,x,y,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=m,p[7]=x,p[11]=y,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*u,x=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+x*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=x+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,m=c*u,x=l*h,y=l*u;t[0]=d+y*a,t[4]=x*a-m,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-x,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,m=c*u,x=l*h,y=l*u;t[0]=d-y*a,t[4]=-o*u,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,m=o*u,x=a*h,y=a*u;t[0]=c*h,t[4]=x*l-m,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=m*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,x=a*c,y=a*l;t[0]=c*h,t[4]=y-d*u,t[8]=x*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*u+x,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*c,m=o*l,x=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=o*h,t[9]=m*u-x,t[2]=x*u-m,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Og,e,Bg)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),as.crossVectors(i,Rn),as.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),as.crossVectors(i,Rn)),as.normalize(),qa.crossVectors(Rn,as),s[0]=as.x,s[4]=qa.x,s[8]=Rn.x,s[1]=as.y,s[5]=qa.y,s[9]=Rn.y,s[2]=as.z,s[6]=qa.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],m=i[13],x=i[2],y=i[6],f=i[10],p=i[14],w=i[3],v=i[7],g=i[11],M=i[15],S=s[0],E=s[4],C=s[8],b=s[12],_=s[1],A=s[5],U=s[9],D=s[13],O=s[2],F=s[6],N=s[10],L=s[14],k=s[3],V=s[7],Y=s[11],$=s[15];return r[0]=o*S+a*_+c*O+l*k,r[4]=o*E+a*A+c*F+l*V,r[8]=o*C+a*U+c*N+l*Y,r[12]=o*b+a*D+c*L+l*$,r[1]=h*S+u*_+d*O+m*k,r[5]=h*E+u*A+d*F+m*V,r[9]=h*C+u*U+d*N+m*Y,r[13]=h*b+u*D+d*L+m*$,r[2]=x*S+y*_+f*O+p*k,r[6]=x*E+y*A+f*F+p*V,r[10]=x*C+y*U+f*N+p*Y,r[14]=x*b+y*D+f*L+p*$,r[3]=w*S+v*_+g*O+M*k,r[7]=w*E+v*A+g*F+M*V,r[11]=w*C+v*U+g*N+M*Y,r[15]=w*b+v*D+g*L+M*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],m=e[14],x=e[3],y=e[7],f=e[11],p=e[15];return x*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*m-i*c*m)+y*(+t*c*m-t*l*d+r*o*d-s*o*m+s*l*h-r*c*h)+f*(+t*l*u-t*a*m-r*o*u+i*o*m+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],m=e[11],x=e[12],y=e[13],f=e[14],p=e[15],w=u*f*l-y*d*l+y*c*m-a*f*m-u*c*p+a*d*p,v=x*d*l-h*f*l-x*c*m+o*f*m+h*c*p-o*d*p,g=h*y*l-x*u*l+x*a*m-o*y*m-h*a*p+o*u*p,M=x*u*c-h*y*c-x*a*d+o*y*d+h*a*f-o*u*f,S=t*w+i*v+s*g+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=w*E,e[1]=(y*d*r-u*f*r-y*s*m+i*f*m+u*s*p-i*d*p)*E,e[2]=(a*f*r-y*c*r+y*s*l-i*f*l-a*s*p+i*c*p)*E,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*m-i*c*m)*E,e[4]=v*E,e[5]=(h*f*r-x*d*r+x*s*m-t*f*m-h*s*p+t*d*p)*E,e[6]=(x*c*r-o*f*r-x*s*l+t*f*l+o*s*p-t*c*p)*E,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*m+t*c*m)*E,e[8]=g*E,e[9]=(x*u*r-h*y*r-x*i*m+t*y*m+h*i*p-t*u*p)*E,e[10]=(o*y*r-x*a*r+x*i*l-t*y*l-o*i*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*m-t*a*m)*E,e[12]=M*E,e[13]=(h*y*s-x*u*s+x*i*d-t*y*d-h*i*f+t*u*f)*E,e[14]=(x*a*s-o*y*s-x*i*c+t*y*c+o*i*f-t*a*f)*E,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,m=r*h,x=r*u,y=o*h,f=o*u,p=a*u,w=c*l,v=c*h,g=c*u,M=i.x,S=i.y,E=i.z;return s[0]=(1-(y+p))*M,s[1]=(m+g)*M,s[2]=(x-v)*M,s[3]=0,s[4]=(m-g)*S,s[5]=(1-(d+p))*S,s[6]=(f+w)*S,s[7]=0,s[8]=(x+v)*E,s[9]=(f-w)*E,s[10]=(1-(d+y))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let l=1/r,h=1/o,u=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ii,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s),x,y;if(c)x=r/(o-r),y=o*r/(o-r);else if(a===ii)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ko)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ii,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),m=-(i+s)/(i-s),x,y;if(c)x=1/(o-r),y=o/(o-r);else if(a===ii)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===ko)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},br=new X,ti=new ht,Og=new X(0,0,0),Bg=new X(1,1,1),as=new X,qa=new X,Rn=new X,Zd=new ht,Jd=new Vi,pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zg=0,$d=new X,Mr=new Vi,Ni=new ht,Ya=new X,Co=new X,Vg=new X,Hg=new Vi,Kd=new X(1,0,0),jd=new X(0,1,0),Qd=new X(0,0,1),ef={type:"added"},Gg={type:"removed"},Sr={type:"childadded",child:null},Rh={type:"childremoved",child:null},Dn=class n extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new pi,i=new Vi,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new qe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(Qd,e)}translateOnAxis(e,t){return $d.copy(e).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(Qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ya.copy(e):Ya.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Co,Ya,this.up):Ni.lookAt(Ya,Co,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Ni),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,Vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Dn.DEFAULT_UP=new X(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new X,Fi=new X,Ih=new X,ki=new X,wr=new X,Tr=new X,tf=new X,Ph=new X,Lh=new X,Dh=new X,Uh=new ct,Nh=new ct,Fh=new ct,hs=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Fi.subVectors(i,t),Ih.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Fi),c=ni.dot(Ih),l=Fi.dot(Fi),h=Fi.dot(Ih),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-m-x,x,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Uh.setScalar(0),Nh.setScalar(0),Fh.setScalar(0),Uh.fromBufferAttribute(e,t),Nh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Uh,r.x),o.addScaledVector(Nh,r.y),o.addScaledVector(Fh,r.z),o}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Fi.subVectors(e,t),ni.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ni.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,i),Tr.subVectors(r,i),Ph.subVectors(e,i);let c=wr.dot(Ph),l=Tr.dot(Ph);if(c<=0&&l<=0)return t.copy(i);Lh.subVectors(e,s);let h=wr.dot(Lh),u=Tr.dot(Lh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(wr,o);Dh.subVectors(e,r);let m=wr.dot(Dh),x=Tr.dot(Dh);if(x>=0&&m<=x)return t.copy(r);let y=m*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(i).addScaledVector(Tr,a);let f=h*x-m*u;if(f<=0&&u-h>=0&&m-x>=0)return tf.subVectors(r,s),a=(u-h)/(u-h+(m-x)),t.copy(s).addScaledVector(tf,a);let p=1/(f+y+d);return o=y*p,a=d*p,t.copy(i).addScaledVector(wr,o).addScaledVector(Tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Za={h:0,s:0,l:0};function kh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=gu(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=kh(o,r,e+1/3),this.g=kh(o,r,e),this.b=kh(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Pn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let i=rp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return st.workingToColorSpace(nn.copy(this),e),Math.round(Ke(nn.r*255,0,255))*65536+Math.round(Ke(nn.g*255,0,255))*256+Math.round(Ke(nn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(nn.copy(this),t);let i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Pn){st.workingToColorSpace(nn.copy(this),e);let t=nn.r,i=nn.g,s=nn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Za);let i=Uo(cs.h,Za.h,t),s=Uo(cs.s,Za.s,t),r=Uo(cs.l,Za.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new tt;tt.NAMES=rp;var Wg=0,fs=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=zs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fc&&(i.blendSrc=this.blendSrc),this.blendDst!==pc&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gs=class extends fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new X,Ja=new Je,Xg=0,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jh,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Pr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jh&&(e.usage=this.usage),e}};var Vo=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ho=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},qg=0,Gn=new ht,Oh=new Dn,Er=new X,In=new fi,Ro=new fi,$t=new X,Ut=class n extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yu(e)?Ho:Vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,i){return Gn.makeTranslation(e,t,i),this.applyMatrix4(Gn),this}scale(e,t,i){return Gn.makeScale(e,t,i),this.applyMatrix4(Gn),this}lookAt(e){return Oh.lookAt(e),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(In.min,Ro.min),In.expandByPoint($t),$t.addVectors(In.max,Ro.max),In.expandByPoint($t)):(In.expandByPoint(Ro.min),In.expandByPoint(Ro.max))}In.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$t.fromBufferAttribute(a,l),c&&(Er.fromBufferAttribute(e,l),$t.add(Er)),s=Math.max(s,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new X,c[C]=new X;let l=new X,h=new X,u=new X,d=new Je,m=new Je,x=new Je,y=new X,f=new X;function p(C,b,_){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,b),x.fromBufferAttribute(r,_),h.sub(l),u.sub(l),m.sub(d),x.sub(d);let A=1/(m.x*x.y-x.x*m.y);isFinite(A)&&(y.copy(h).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(A),f.copy(u).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(A),a[C].add(y),a[b].add(y),a[_].add(y),c[C].add(f),c[b].add(f),c[_].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,b=w.length;C<b;++C){let _=w[C],A=_.start,U=_.count;for(let D=A,O=A+U;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new X,g=new X,M=new X,S=new X;function E(C){M.fromBufferAttribute(s,C),S.copy(M);let b=a[C];v.copy(b),v.sub(M.multiplyScalar(M.dot(b))).normalize(),g.crossVectors(S,b);let A=g.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,A)}for(let C=0,b=w.length;C<b;++C){let _=w[C],A=_.start,U=_.count;for(let D=A,O=A+U;D<O;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,h=new X,u=new X;if(e)for(let d=0,m=e.count;d<m;d+=3){let x=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,f),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),m=0,x=0;for(let y=0,f=c.length;y<f;y++){a.isInterleavedBufferAttribute?m=c[y]*a.data.stride+a.offset:m=c[y]*h;for(let p=0;p<h;p++)d[x++]=l[m++]}return new qt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nf=new ht,ks=new Bo,$a=new ri,sf=new X,Ka=new X,ja=new X,Qa=new X,Bh=new X,ec=new X,rf=new X,tc=new X,ut=class extends Dn{constructor(e=new Ut,t=new Gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ec.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Bh.fromBufferAttribute(u,e),o?ec.addScaledVector(Bh,h):ec.addScaledVector(Bh.sub(t),h))}t.add(ec)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!($a.containsPoint(ks.origin)===!1&&(ks.intersectSphere($a,sf)===null||ks.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(r).invert(),ks.copy(e.ray).applyMatrix4(nf),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let f=d[x],p=o[f.materialIndex],w=Math.max(f.start,m.start),v=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let g=w,M=v;g<M;g+=3){let S=a.getX(g),E=a.getX(g+1),C=a.getX(g+2);s=nc(this,p,e,i,l,h,u,S,E,C),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let f=x,p=y;f<p;f+=3){let w=a.getX(f),v=a.getX(f+1),g=a.getX(f+2);s=nc(this,o,e,i,l,h,u,w,v,g),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let f=d[x],p=o[f.materialIndex],w=Math.max(f.start,m.start),v=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let g=w,M=v;g<M;g+=3){let S=g,E=g+1,C=g+2;s=nc(this,p,e,i,l,h,u,S,E,C),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let f=x,p=y;f<p;f+=3){let w=f,v=f+1,g=f+2;s=nc(this,o,e,i,l,h,u,w,v,g),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Yg(n,e,t,i,s,r,o,a){let c;if(e.side===pn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Bi,a),c===null)return null;tc.copy(a),tc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(tc);return l<t.near||l>t.far?null:{distance:l,point:tc.clone(),object:n}}function nc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ka),n.getVertexPosition(c,ja),n.getVertexPosition(l,Qa);let h=Yg(n,e,t,i,Ka,ja,Qa,rf);if(h){let u=new X;hs.getBarycoord(rf,Ka,ja,Qa,u),s&&(h.uv=hs.getInterpolatedAttribute(s,a,c,l,u,new Je)),r&&(h.uv1=hs.getInterpolatedAttribute(r,a,c,l,u,new Je)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,c,l,u,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new X,materialIndex:0};hs.getNormal(Ka,ja,Qa,d.normal),h.face=d,h.barycoord=u}return h}var Or=class n extends Ut{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,m=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function x(y,f,p,w,v,g,M,S,E,C,b){let _=g/E,A=M/C,U=g/2,D=M/2,O=S/2,F=E+1,N=C+1,L=0,k=0,V=new X;for(let Y=0;Y<N;Y++){let $=Y*A-D;for(let ie=0;ie<F;ie++){let re=ie*_-U;V[y]=re*w,V[f]=$*v,V[p]=O,l.push(V.x,V.y,V.z),V[y]=0,V[f]=0,V[p]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(ie/E),u.push(1-Y/C),L+=1}}for(let Y=0;Y<C;Y++)for(let $=0;$<E;$++){let ie=d+$+F*Y,re=d+$+F*(Y+1),Te=d+($+1)+F*(Y+1),ge=d+($+1)+F*Y;c.push(ie,re,ge),c.push(re,Te,ge),k+=6}a.addGroup(m,k,b),m+=k,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function rn(n){let e={};for(let t=0;t<n.length;t++){let i=$s(n[t]);for(let s in i)e[s]=i[s]}return e}function Zg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var op={clone:$s,merge:rn},Jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends fs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Go=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new X,of=new Je,af=new Je,Mn=class extends Go{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,of,af),t.subVectors(af,of)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Do*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ar=-90,Cr=1,bc=class extends Dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Ar,Cr,e,t);s.layers=this.layers,this.add(s);let r=new Mn(Ar,Cr,e,t);r.layers=this.layers,this.add(r);let o=new Mn(Ar,Cr,e,t);o.layers=this.layers,this.add(o);let a=new Mn(Ar,Cr,e,t);a.layers=this.layers,this.add(a);let c=new Mn(Ar,Cr,e,t);c.layers=this.layers,this.add(c);let l=new Mn(Ar,Cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Wo=class extends sn{constructor(e=[],t=Ys,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mc=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Or(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Xi});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===gs&&(t.minFilter=si),new bc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ln=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,i),p=this._getHandJoint(l,y);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,x=.005;l.inputState.pinching&&d>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Hi=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Sc=class extends sn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Sn,h=Sn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class extends qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new ht,cf=new ht,ic=[],lf=new fi,jg=new ht,Io=new ut,Po=new ri,Gi=class extends ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),lf.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),Po.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(i),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),cf.multiplyMatrices(i,Rr),Io.matrixWorld=cf,Io.raycast(e,ic);for(let o=0,a=ic.length;o<a;o++){let c=ic[o];c.instanceId=r,c.object=this,t.push(c)}ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sc(new Float32Array(s*this.count),s,this.count,$c,oi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zh=new X,Qg=new X,ex=new qe,di=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=zh.subVectors(i,t).cross(Qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(zh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ex.getNormalMatrix(e),s=this.coplanarPoint(zh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new ri,tx=new Je(.5,.5),sc=new X,Xo=class{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,o=new di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],m=r[7],x=r[8],y=r[9],f=r[10],p=r[11],w=r[12],v=r[13],g=r[14],M=r[15];if(s[0].setComponents(l-o,m-h,p-x,M-w).normalize(),s[1].setComponents(l+o,m+h,p+x,M+w).normalize(),s[2].setComponents(l+a,m+u,p+y,M+v).normalize(),s[3].setComponents(l-a,m-u,p-y,M-v).normalize(),i)s[4].setComponents(c,d,f,g).normalize(),s[5].setComponents(l-c,m-d,p-f,M-g).normalize();else if(s[4].setComponents(l-c,m-d,p-f,M-g).normalize(),t===ii)s[5].setComponents(l+c,m+d,p+f,M+g).normalize();else if(t===ko)s[5].setComponents(c,d,f,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=tx.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(sc.x=s.normal.x>0?e.max.x:e.min.x,sc.y=s.normal.y>0?e.max.y:e.min.y,sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wc=class extends fs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hf=new ht,$h=new Bo,rc=new ri,oc=new X,Wi=class extends Dn{constructor(e=new Ut,t=new wc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;hf.copy(s).invert(),$h.copy(e.ray).applyMatrix4(hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=d,y=m;x<y;x++){let f=l.getX(x);oc.fromBufferAttribute(u,f),uf(oc,f,c,s,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,y=m;x<y;x++)oc.fromBufferAttribute(u,x),uf(oc,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uf(n,e,t,i,s,r,o){let a=$h.distanceSqToPoint(n);if(a<t){let c=new X;$h.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qo=class extends sn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yo=class extends sn{constructor(e,t,i=xs,s,r,o,a=Sn,c=Sn,l,h=Dr,u=1){if(h!==Dr&&h!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zo=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Jo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Je:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new X,s=[],r=[],o=[],a=new X,c=new ht;for(let m=0;m<=e;m++){let x=m/e;s[m]=this.getTangentAt(x,new X)}r[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ke(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Ke(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function _u(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ac=new X,Vh=new _u,Hh=new _u,Gh=new _u,$o=class extends Jo{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new X){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ac.subVectors(s[0],s[1]).add(s[0]),l=ac);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ac.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ac),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),m),y=Math.pow(u.distanceToSquared(d),m),f=Math.pow(d.distanceToSquared(h),m);y<1e-4&&(y=1),x<1e-4&&(x=y),f<1e-4&&(f=y),Vh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,y,f),Hh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,y,f),Gh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,y,f)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Hh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Gh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Vh.calc(c),Hh.calc(c),Gh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nx(n,e){let t=1-n;return t*t*e}function ix(n,e){return 2*(1-n)*n*e}function sx(n,e){return n*n*e}function Wh(n,e,t,i){return nx(n,e)+ix(n,t)+sx(n,i)}var Ko=class extends Jo{constructor(e=new X,t=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Wh(e,s.x,r.x,o.x),Wh(e,s.y,r.y,o.y),Wh(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};function rx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ap(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=hx(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let m=n[d],x=n[d+1];m<a&&(a=m),x<c&&(c=x),m>h&&(h=m),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return jo(r,o,t,a,c,l,0),o}function ap(n,e,t,i,s){let r;if(s===bx(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=df(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=df(o/i|0,n[o],n[o+1],r);return r&&zr(r,r.next)&&(ea(r),r=r.next),r}function Ws(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(zr(t,t.next)||Dt(t.prev,t,t.next)===0)){if(ea(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function jo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&mx(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?ax(n,i,s,r):ox(n)){e.push(c.i,n.i,l.i),ea(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=cx(Ws(n),e),jo(n,e,t,i,s,r,2)):o===2&&lx(n,e,t,i,s,r):jo(Ws(n),e,t,i,s,r,1);break}}}function ox(n){let e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),m=Math.max(a,c,l),x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=m&&Lo(s,a,r,c,o,l,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ax(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,m=Math.min(a,c,l),x=Math.min(h,u,d),y=Math.max(a,c,l),f=Math.max(h,u,d),p=Kh(m,x,e,t,i),w=Kh(y,f,e,t,i),v=n.prevZ,g=n.nextZ;for(;v&&v.z>=p&&g&&g.z<=w;){if(v.x>=m&&v.x<=y&&v.y>=x&&v.y<=f&&v!==s&&v!==o&&Lo(a,h,c,u,l,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0||(v=v.prevZ,g.x>=m&&g.x<=y&&g.y>=x&&g.y<=f&&g!==s&&g!==o&&Lo(a,h,c,u,l,d,g.x,g.y)&&Dt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;v&&v.z>=p;){if(v.x>=m&&v.x<=y&&v.y>=x&&v.y<=f&&v!==s&&v!==o&&Lo(a,h,c,u,l,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;g&&g.z<=w;){if(g.x>=m&&g.x<=y&&g.y>=x&&g.y<=f&&g!==s&&g!==o&&Lo(a,h,c,u,l,d,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function cx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!zr(i,s)&&lp(i,t,t.next,s)&&Qo(i,s)&&Qo(s,i)&&(e.push(i.i,t.i,s.i),ea(t),ea(t.next),t=n=s),t=t.next}while(t!==n);return Ws(t)}function lx(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yx(o,a)){let c=hp(o,a);o=Ws(o,o.next),c=Ws(c,c.next),jo(o,e,t,i,s,r,0),jo(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function hx(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=ap(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(xx(l))}s.sort(ux);for(let r=0;r<s.length;r++)t=dx(s[r],t);return t}function ux(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function dx(n,e){let t=fx(n,e);if(!t)return e;let i=hp(t,n);return Ws(i,i.next),Ws(t,t.next)}function fx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(zr(n,t))return t;do{if(zr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&cp(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Qo(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&px(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function px(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function mx(n,e,t,i){let s=n;do s.z===0&&(s.z=Kh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,gx(s)}function gx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Kh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function xx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function cp(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Lo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&cp(n,e,t,i,s,r,o,a)}function yx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!vx(n,e)&&(Qo(n,e)&&Qo(e,n)&&_x(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||zr(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function zr(n,e){return n.x===e.x&&n.y===e.y}function lp(n,e,t,i){let s=lc(Dt(n,e,t)),r=lc(Dt(n,e,i)),o=lc(Dt(t,i,n)),a=lc(Dt(t,i,e));return!!(s!==r&&o!==a||s===0&&cc(n,t,e)||r===0&&cc(n,i,e)||o===0&&cc(t,n,i)||a===0&&cc(t,e,i))}function cc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function lc(n){return n>0?1:n<0?-1:0}function vx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&lp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Qo(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function _x(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function hp(n,e){let t=jh(n.i,n.x,n.y),i=jh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function df(n,e,t,i){let s=jh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function jh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bx(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Qh=class{static triangulate(e,t,i=2){return rx(e,t,i)}},ta=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ff(e),pf(i,e);let o=e.length;t.forEach(ff);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,pf(i,t[c]);let a=Qh.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ff(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function pf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Un=class n extends Ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,m=[],x=[],y=[],f=[];for(let p=0;p<h;p++){let w=p*d-o;for(let v=0;v<l;v++){let g=v*u-r;x.push(g,-w,0),y.push(0,0,1),f.push(v/a),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){let v=w+l*p,g=w+l*(p+1),M=w+1+l*(p+1),S=w+1+l*p;m.push(v,g,S),m.push(g,M,S)}this.setIndex(m),this.setAttribute("position",new at(x,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Tc=class extends fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Mx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ac=class extends Xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=e,a=2*t-i;break;case Yh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case qh:o=e,c=2*i-t;break;case Yh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(i-t)/(s-t),y=x*x,f=y*x,p=-d*f+2*d*y-d*x,w=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*x+1,v=(-1-m)*f+(1.5+m)*y+.5*x,g=m*f-m*y;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+w*o[l+M]+v*o[c+M]+g*o[u+M];return r}},Cc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Rc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hc(t,this.TimeBufferType),this.values=hc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hc(e.times,Array),values:hc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case No:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case uc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Mx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,m=u+i;for(let x=0;x!==i;++x){let y=t[u+x];if(y!==t[d+x]||y!==t[m+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=xc;var ps=class extends Nn{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=No;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};Ic.prototype.ValueTypeName="color";var Pc=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};Pc.prototype.ValueTypeName="number";var Lc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Vi.slerpFlat(r,0,o,l-a,o,l,c);return r}},na=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Nn{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=No;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};Dc.prototype.ValueTypeName="vector";var dc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Uc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],x=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},up=new Uc,Vr=class{constructor(e){this.manager=e!==void 0?e:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=new WeakMap,Nc=class extends Vr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=dc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ir.get(o);u===void 0&&(u=[],Ir.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Nr("img");function c(){h(),t&&t(this);let u=Ir.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onLoad&&m.onLoad(this)}Ir.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),dc.remove(`image:${e}`);let d=Ir.get(this)||[];for(let m=0;m<d.length;m++){let x=d[m];x.onError&&x.onError(u)}Ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),dc.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ia=class extends Vr{constructor(e){super(e)}load(e,t,i,s){let r=new sn,o=new Nc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var mi=class extends Go{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var sa=class extends Ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fc=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bu="\\[\\]\\.:\\/",Sx=new RegExp("["+bu+"]","g"),Mu="[^"+bu+"]",wx="[^"+bu.replace("\\.","")+"]",Tx=/((?:WC+[\/:])*)/.source.replace("WC",Mu),Ex=/(WCOD+)?/.source.replace("WCOD",wx),Ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),Cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),Rx=new RegExp("^"+Tx+Ex+Ax+Cx+"$"),Ix=["material","materials","bones","map"],eu=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sx,"")}static parseTrackName(e){let t=Rx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ix.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=eu;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kM=new Float32Array(1);function Su(n,e,t,i){let s=Px(i);switch(t){case uu:return n*e;case $c:return n*e/s.components*s.byteLength;case Kc:return n*e/s.components*s.byteLength;case fu:return n*e*2/s.components*s.byteLength;case jc:return n*e*2/s.components*s.byteLength;case du:return n*e*3/s.components*s.byteLength;case Xn:return n*e*4/s.components*s.byteLength;case Qc:return n*e*4/s.components*s.byteLength;case aa:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case la:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(n,16)*Math.max(e,8)/4;case el:case nl:return Math.max(n,8)*Math.max(e,8)/2;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bl:case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case El:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Px(n){switch(n){case xi:case au:return{byteLength:1,components:1};case Hr:case cu:case Gr:return{byteLength:2,components:1};case Zc:case Jc:return{byteLength:2,components:4};case xs:case Yc:case oi:return{byteLength:4,components:1};case lu:case hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Np(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Dx(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<u.length;m++){let x=u[d],y=u[m];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,u[d]=y)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){let y=u[m];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,i1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,s1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,r1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h1="gl_FragColor = linearToOutputTexel( gl_FragColor );",u1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,p1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,x1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,M1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,E1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,A1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,L1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,D1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,N1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,G1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ny=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,my=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_y=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,by=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,My=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ey=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ay=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,zy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Hy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$y=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ky=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ev=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ov=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,uv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Ux,alphahash_pars_fragment:Nx,alphamap_fragment:Fx,alphamap_pars_fragment:kx,alphatest_fragment:Ox,alphatest_pars_fragment:Bx,aomap_fragment:zx,aomap_pars_fragment:Vx,batching_pars_vertex:Hx,batching_vertex:Gx,begin_vertex:Wx,beginnormal_vertex:Xx,bsdfs:qx,iridescence_fragment:Yx,bumpmap_pars_fragment:Zx,clipping_planes_fragment:Jx,clipping_planes_pars_fragment:$x,clipping_planes_pars_vertex:Kx,clipping_planes_vertex:jx,color_fragment:Qx,color_pars_fragment:e1,color_pars_vertex:t1,color_vertex:n1,common:i1,cube_uv_reflection_fragment:s1,defaultnormal_vertex:r1,displacementmap_pars_vertex:o1,displacementmap_vertex:a1,emissivemap_fragment:c1,emissivemap_pars_fragment:l1,colorspace_fragment:h1,colorspace_pars_fragment:u1,envmap_fragment:d1,envmap_common_pars_fragment:f1,envmap_pars_fragment:p1,envmap_pars_vertex:m1,envmap_physical_pars_fragment:E1,envmap_vertex:g1,fog_vertex:x1,fog_pars_vertex:y1,fog_fragment:v1,fog_pars_fragment:_1,gradientmap_pars_fragment:b1,lightmap_pars_fragment:M1,lights_lambert_fragment:S1,lights_lambert_pars_fragment:w1,lights_pars_begin:T1,lights_toon_fragment:A1,lights_toon_pars_fragment:C1,lights_phong_fragment:R1,lights_phong_pars_fragment:I1,lights_physical_fragment:P1,lights_physical_pars_fragment:L1,lights_fragment_begin:D1,lights_fragment_maps:U1,lights_fragment_end:N1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:k1,logdepthbuf_pars_vertex:O1,logdepthbuf_vertex:B1,map_fragment:z1,map_pars_fragment:V1,map_particle_fragment:H1,map_particle_pars_fragment:G1,metalnessmap_fragment:W1,metalnessmap_pars_fragment:X1,morphinstance_vertex:q1,morphcolor_vertex:Y1,morphnormal_vertex:Z1,morphtarget_pars_vertex:J1,morphtarget_vertex:$1,normal_fragment_begin:K1,normal_fragment_maps:j1,normal_pars_fragment:Q1,normal_pars_vertex:ey,normal_vertex:ty,normalmap_pars_fragment:ny,clearcoat_normal_fragment_begin:iy,clearcoat_normal_fragment_maps:sy,clearcoat_pars_fragment:ry,iridescence_pars_fragment:oy,opaque_fragment:ay,packing:cy,premultiplied_alpha_fragment:ly,project_vertex:hy,dithering_fragment:uy,dithering_pars_fragment:dy,roughnessmap_fragment:fy,roughnessmap_pars_fragment:py,shadowmap_pars_fragment:my,shadowmap_pars_vertex:gy,shadowmap_vertex:xy,shadowmask_pars_fragment:yy,skinbase_vertex:vy,skinning_pars_vertex:_y,skinning_vertex:by,skinnormal_vertex:My,specularmap_fragment:Sy,specularmap_pars_fragment:wy,tonemapping_fragment:Ty,tonemapping_pars_fragment:Ey,transmission_fragment:Ay,transmission_pars_fragment:Cy,uv_pars_fragment:Ry,uv_pars_vertex:Iy,uv_vertex:Py,worldpos_vertex:Ly,background_vert:Dy,background_frag:Uy,backgroundCube_vert:Ny,backgroundCube_frag:Fy,cube_vert:ky,cube_frag:Oy,depth_vert:By,depth_frag:zy,distanceRGBA_vert:Vy,distanceRGBA_frag:Hy,equirect_vert:Gy,equirect_frag:Wy,linedashed_vert:Xy,linedashed_frag:qy,meshbasic_vert:Yy,meshbasic_frag:Zy,meshlambert_vert:Jy,meshlambert_frag:$y,meshmatcap_vert:Ky,meshmatcap_frag:jy,meshnormal_vert:Qy,meshnormal_frag:ev,meshphong_vert:tv,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:ov,points_vert:av,points_frag:cv,shadow_vert:lv,shadow_frag:hv,sprite_vert:uv,sprite_frag:dv},_e={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},yi={basic:{uniforms:rn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:rn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:rn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:rn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:rn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:rn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:rn([_e.points,_e.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:rn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:rn([_e.common,_e.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:rn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:rn([_e.sprite,_e.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:rn([_e.common,_e.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:rn([_e.lights,_e.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};yi.physical={uniforms:rn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Cl={r:0,b:0,g:0},Ks=new pi,fv=new ht;function pv(n,e,t,i,s,r,o){let a=new tt(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function x(v){let g=v.isScene===!0?v.background:null;return g&&g.isTexture&&(g=(v.backgroundBlurriness>0?t:e).get(g)),g}function y(v){let g=!1,M=x(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),g=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(v,g){let M=x(g);M&&(M.isCubeTexture||M.mapping===ra)?(h===void 0&&(h=new ut(new Or(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:$s(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ks.copy(g.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(Ks)),h.material.toneMapped=st.getTransfer(M.colorSpace)!==dt,(u!==M||d!==M.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,m=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ut(new Un(2,2),new Qe({name:"BackgroundMaterial",uniforms:$s(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=st.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,g){v.getRGB(Cl,vu(n)),i.buffers.color.setClear(Cl.r,Cl.g,Cl.b,g,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,g=1){a.set(v),c=g,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:y,addToRenderList:f,dispose:w}}function mv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(_,A,U,D,O){let F=!1,N=u(D,U,A);r!==N&&(r=N,l(r.object)),F=m(_,D,U,O),F&&x(_,D,U,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,g(_,A,U,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,A,U){let D=U.wireframe===!0,O=i[_.id];O===void 0&&(O={},i[_.id]=O);let F=O[A.id];F===void 0&&(F={},O[A.id]=F);let N=F[D];return N===void 0&&(N=d(c()),F[D]=N),N}function d(_){let A=[],U=[],D=[];for(let O=0;O<t;O++)A[O]=0,U[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:U,attributeDivisors:D,object:_,attributes:{},index:null}}function m(_,A,U,D){let O=r.attributes,F=A.attributes,N=0,L=U.getAttributes();for(let k in L)if(L[k].location>=0){let Y=O[k],$=F[k];if($===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),Y===void 0||Y.attribute!==$||$&&Y.data!==$.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function x(_,A,U,D){let O={},F=A.attributes,N=0,L=U.getAttributes();for(let k in L)if(L[k].location>=0){let Y=F[k];Y===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(Y=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(Y=_.instanceColor));let $={};$.attribute=Y,Y&&Y.data&&($.data=Y.data),O[k]=$,N++}r.attributes=O,r.attributesNum=N,r.index=D}function y(){let _=r.newAttributes;for(let A=0,U=_.length;A<U;A++)_[A]=0}function f(_){p(_,0)}function p(_,A){let U=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;U[_]=1,D[_]===0&&(n.enableVertexAttribArray(_),D[_]=1),O[_]!==A&&(n.vertexAttribDivisor(_,A),O[_]=A)}function w(){let _=r.newAttributes,A=r.enabledAttributes;for(let U=0,D=A.length;U<D;U++)A[U]!==_[U]&&(n.disableVertexAttribArray(U),A[U]=0)}function v(_,A,U,D,O,F,N){N===!0?n.vertexAttribIPointer(_,A,U,O,F):n.vertexAttribPointer(_,A,U,D,O,F)}function g(_,A,U,D){y();let O=D.attributes,F=U.getAttributes(),N=A.defaultAttributeValues;for(let L in F){let k=F[L];if(k.location>=0){let V=O[L];if(V===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(V=_.instanceColor)),V!==void 0){let Y=V.normalized,$=V.itemSize,ie=e.get(V);if(ie===void 0)continue;let re=ie.buffer,Te=ie.type,ge=ie.bytesPerElement,z=Te===n.INT||Te===n.UNSIGNED_INT||V.gpuType===Yc;if(V.isInterleavedBufferAttribute){let q=V.data,te=q.stride,ye=V.offset;if(q.isInstancedInterleavedBuffer){for(let Z=0;Z<k.locationSize;Z++)p(k.location+Z,q.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Z=0;Z<k.locationSize;Z++)f(k.location+Z);n.bindBuffer(n.ARRAY_BUFFER,re);for(let Z=0;Z<k.locationSize;Z++)v(k.location+Z,$/k.locationSize,Te,Y,te*ge,(ye+$/k.locationSize*Z)*ge,z)}else{if(V.isInstancedBufferAttribute){for(let q=0;q<k.locationSize;q++)p(k.location+q,V.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let q=0;q<k.locationSize;q++)f(k.location+q);n.bindBuffer(n.ARRAY_BUFFER,re);for(let q=0;q<k.locationSize;q++)v(k.location+q,$/k.locationSize,Te,Y,$*ge,$/k.locationSize*q*ge,z)}}else if(N!==void 0){let Y=N[L];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(k.location,Y);break;case 3:n.vertexAttrib3fv(k.location,Y);break;case 4:n.vertexAttrib4fv(k.location,Y);break;default:n.vertexAttrib1fv(k.location,Y)}}}}w()}function M(){C();for(let _ in i){let A=i[_];for(let U in A){let D=A[U];for(let O in D)h(D[O].object),delete D[O];delete A[U]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let U in A){let D=A[U];for(let O in D)h(D[O].object),delete D[O];delete A[U]}delete i[_.id]}function E(_){for(let A in i){let U=i[A];if(U[_.id]===void 0)continue;let D=U[_.id];for(let O in D)h(D[O].object),delete D[O];delete U[_.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:f,disableUnusedAttributes:w}}function gv(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x];t.update(m,i,1)}function c(l,h,u,d){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let x=0;for(let y=0;y<u;y++)x+=h[y]*d[y];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function xv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Xn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==xi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==oi&&!C)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=x>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:g,vertexTextures:M,maxSamples:S}}function yv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new di,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let x=u.clippingPlanes,y=u.clipIntersection,f=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!f)r?h(null):l();else{let w=r?0:i,v=w*4,g=p.clippingState||null;c.value=g,g=h(x,d,v,m);for(let M=0;M!==v;++M)g[M]=t[M];p.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,m,x){let y=u!==null?u.length:0,f=null;if(y!==0){if(f=c.value,x!==!0||f===null){let p=m+y*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(f===null||f.length<p)&&(f=new Float32Array(p));for(let v=0,g=m;v!==y;++v,g+=4)o.copy(u[v]).applyMatrix4(w,a),o.normal.toArray(f,g),f[g+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}function vv(n){let e=new WeakMap;function t(o,a){return a===Wc?o.mapping=Ys:a===Xc&&(o.mapping=Zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wc||a===Xc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Mc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Zr=4,dp=[.125,.215,.35,.446,.526,.582],er=20,wu=new mi,fp=new tt,Tu=null,Eu=0,Au=0,Cu=!1,Qs=(1+Math.sqrt(5))/2,Yr=1/Qs,pp=[new X(-Qs,Yr,0),new X(Qs,Yr,0),new X(-Yr,0,Qs),new X(Yr,0,Qs),new X(0,Qs,-Yr),new X(0,Qs,Yr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],_v=new X,Pl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=_v}=r;Tu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tu,Eu,Au),this._renderer.xr.enabled=Cu,e.scissorTest=!1,Rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:Gr,format:Xn,colorSpace:Hs,depthBuffer:!1},s=mp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bv(r)),this._blurMaterial=Mv(r,e,t)}return s}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,wu)}_sceneToCubeUV(e,t,i,s,r){let c=new Mn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(fp),u.toneMapping=qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new Gs({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),f=new ut(new Or,y),p=!1,w=e.background;w?w.isColor&&(y.color.copy(w),e.background=null,p=!0):(y.color.copy(fp),p=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):g===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;Rl(s,g*M,v>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(f,c),u.render(e,c)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ys||e.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Rl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,wu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pp[(s-r-1)%pp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ut(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*er-1),y=r/x,f=isFinite(r)?1+Math.floor(h*y):er;f>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${er}`);let p=[],w=0;for(let E=0;E<er;++E){let C=E/y,b=Math.exp(-C*C/2);p.push(b),E===0?w+=b:E<f&&(w+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-i;let g=this._sizeLods[s],M=3*g*(s>v-Zr?s-v+Zr:0),S=4*(this._cubeSize-g);Rl(t,M,S,3*g,2*g),c.setRenderTarget(t),c.render(u,wu)}};function bv(n){let e=[],t=[],i=[],s=n,r=n-Zr+1+dp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Zr?c=dp[o-n+Zr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,x=6,y=3,f=2,p=1,w=new Float32Array(y*x*m),v=new Float32Array(f*x*m),g=new Float32Array(p*x*m);for(let S=0;S<m;S++){let E=S%3*2/3-1,C=S>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];w.set(b,y*x*S),v.set(d,f*x*S);let _=[S,S,S,S,S,S];g.set(_,p*x*S)}let M=new Ut;M.setAttribute("position",new qt(w,y)),M.setAttribute("uv",new qt(v,f)),M.setAttribute("faceIndex",new qt(g,p)),e.push(M),s>Zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function mp(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Mv(n,e,t){let i=new Float32Array(er),s=new X(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function gp(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function xp(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Ou(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Sv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wc||c===Xc,h=c===Ys||c===Zs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Pl(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Pl(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function wv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Tv(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function l(u){let d=[],m=u.index,x=u.attributes.position,y=0;if(m!==null){let w=m.array;y=m.version;for(let v=0,g=w.length;v<g;v+=3){let M=w[v+0],S=w[v+1],E=w[v+2];d.push(M,S,S,E,E,M)}}else if(x!==void 0){let w=x.array;y=x.version;for(let v=0,g=w.length/3-1;v<g;v+=3){let M=v+0,S=v+1,E=v+2;d.push(M,S,S,E,E,M)}}else return;let f=new(yu(d)?Ho:Vo)(d,1);f.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,f)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ev(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){n.drawElements(i,m,r,d*o),t.update(m,i,1)}function l(d,m,x){x!==0&&(n.drawElementsInstanced(i,m,r,d*o,x),t.update(m,i,x))}function h(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,x);let f=0;for(let p=0;p<x;p++)f+=m[p];t.update(f,i,1)}function u(d,m,x,y){if(x===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)l(d[p]/o,m[p],y[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,y,0,x);let p=0;for(let w=0;w<x;w++)p+=m[w]*y[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Av(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cv(n,e,t){let i=new WeakMap,s=new ct;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;m===!0&&(v=1),x===!0&&(v=2),y===!0&&(v=3);let g=a.attributes.position.count*v,M=1;g>e.maxTextureSize&&(M=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let S=new Float32Array(g*M*4*u),E=new Oo(S,g,M,u);E.type=oi,E.needsUpdate=!0;let C=v*4;for(let _=0;_<u;_++){let A=f[_],U=p[_],D=w[_],O=g*M*4*_;for(let F=0;F<A.count;F++){let N=F*C;m===!0&&(s.fromBufferAttribute(A,F),S[O+N+0]=s.x,S[O+N+1]=s.y,S[O+N+2]=s.z,S[O+N+3]=0),x===!0&&(s.fromBufferAttribute(U,F),S[O+N+4]=s.x,S[O+N+5]=s.y,S[O+N+6]=s.z,S[O+N+7]=0),y===!0&&(s.fromBufferAttribute(D,F),S[O+N+8]=s.x,S[O+N+9]=s.y,S[O+N+10]=s.z,S[O+N+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Je(g,M)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Rv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Fp=new sn,yp=new Yo(1,1),kp=new Oo,Op=new _c,Bp=new Wo,vp=[],_p=[],bp=new Float32Array(16),Mp=new Float32Array(9),Sp=new Float32Array(4);function $r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Dl(n,e){let t=_p[e];t===void 0&&(t=new Int32Array(e),_p[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function Uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Sp.set(i),n.uniformMatrix2fv(this.addr,!1,Sp),Zt(t,i)}}function Nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Mp.set(i),n.uniformMatrix3fv(this.addr,!1,Mp),Zt(t,i)}}function Fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;bp.set(i),n.uniformMatrix4fv(this.addr,!1,bp),Zt(t,i)}}function kv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function Vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yp.compareFunction=pu,r=yp):r=Fp,t.setTexture2D(e||r,s)}function qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Op,s)}function Yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Bp,s)}function Zv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kp,s)}function Jv(n){switch(n){case 5126:return Iv;case 35664:return Pv;case 35665:return Lv;case 35666:return Dv;case 35674:return Uv;case 35675:return Nv;case 35676:return Fv;case 5124:case 35670:return kv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return zv;case 5125:return Vv;case 36294:return Hv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}function $v(n,e){n.uniform1fv(this.addr,e)}function Kv(n,e){let t=$r(e,this.size,2);n.uniform2fv(this.addr,t)}function jv(n,e){let t=$r(e,this.size,3);n.uniform3fv(this.addr,t)}function Qv(n,e){let t=$r(e,this.size,4);n.uniform4fv(this.addr,t)}function e_(n,e){let t=$r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function t_(n,e){let t=$r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function n_(n,e){let t=$r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function i_(n,e){n.uniform1iv(this.addr,e)}function s_(n,e){n.uniform2iv(this.addr,e)}function r_(n,e){n.uniform3iv(this.addr,e)}function o_(n,e){n.uniform4iv(this.addr,e)}function a_(n,e){n.uniform1uiv(this.addr,e)}function c_(n,e){n.uniform2uiv(this.addr,e)}function l_(n,e){n.uniform3uiv(this.addr,e)}function h_(n,e){n.uniform4uiv(this.addr,e)}function u_(n,e,t){let i=this.cache,s=e.length,r=Dl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Fp,r[o])}function d_(n,e,t){let i=this.cache,s=e.length,r=Dl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Op,r[o])}function f_(n,e,t){let i=this.cache,s=e.length,r=Dl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Bp,r[o])}function p_(n,e,t){let i=this.cache,s=e.length,r=Dl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kp,r[o])}function m_(n){switch(n){case 5126:return $v;case 35664:return Kv;case 35665:return jv;case 35666:return Qv;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return c_;case 36295:return l_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}var Iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jv(t.type)}},Pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function wp(n,e){n.seq.push(e),n.map[e.id]=e}function g_(n,e,t){let i=n.name,s=i.length;for(Ru.lastIndex=0;;){let r=Ru.exec(i),o=Ru.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){wp(t,l===void 0?new Iu(a,n,e):new Pu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Lu(a),wp(t,u)),t=u}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);g_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Tp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var x_=37297,y_=0;function v_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ep=new qe;function __(n){st._getMatrix(Ep,st.workingColorSpace,n);let e=`mat3( ${Ep.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Fo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ap(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+v_(n.getShaderSource(e),a)}else return r}function b_(n,e){let t=__(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M_(n,e){let t;switch(e){case Of:t="Linear";break;case Bf:t="Reinhard";break;case zf:t="Cineon";break;case Vf:t="ACESFilmic";break;case Gf:t="AgX";break;case Wf:t="Neutral";break;case Hf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Il=new X;function S_(){st.getLuminanceCoefficients(Il);let n=Il.x.toFixed(4),e=Il.y.toFixed(4),t=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function T_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function E_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ua(n){return n!==""}function Cp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(n){return n.replace(A_,R_)}var C_=new Map;function R_(n,e){let t=Ze[e];if(t===void 0){let i=C_.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Du(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(n){return n.replace(I_,P_)}function P_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function L_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function D_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ys:case Zs:e="ENVMAP_TYPE_CUBE";break;case ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zs&&(e="ENVMAP_MODE_REFRACTION"),e}function N_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ru:e="ENVMAP_BLENDING_MULTIPLY";break;case Ff:e="ENVMAP_BLENDING_MIX";break;case kf:e="ENVMAP_BLENDING_ADD";break}return e}function F_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function k_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=L_(t),l=D_(t),h=U_(t),u=N_(t),d=F_(t),m=w_(t),x=T_(r),y=s.createProgram(),f,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ua).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ua).join(`
`),p.length>0&&(p+=`
`)):(f=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),p=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==qi?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,b_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),o=Du(o),o=Cp(o,t),o=Rp(o,t),a=Du(a),a=Cp(a,t),a=Rp(a,t),o=Ip(o),a=Ip(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=w+f+o,g=w+p+a,M=Tp(s,s.VERTEX_SHADER,v),S=Tp(s,s.FRAGMENT_SHADER,g);s.attachShader(y,M),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(A){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(y)||"",D=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(S)||"",F=U.trim(),N=D.trim(),L=O.trim(),k=!0,V=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,M,S);else{let Y=Ap(s,M,"vertex"),$=Ap(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+Y+`
`+$)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||L==="")&&(V=!1);V&&(A.diagnostics={runnable:k,programLog:F,vertexShader:{log:N,prefix:f},fragmentShader:{log:L,prefix:p}})}s.deleteShader(M),s.deleteShader(S),C=new Jr(s,y),b=E_(s,y)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,x_)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=S,this}var O_=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nu(e),t.set(e,i)),i}},Nu=class{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}};function B_(n,e,t,i,s,r,o){let a=new zo,c=new Uu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return l.add(b),b===0?"uv":`uv${b}`}function f(b,_,A,U,D){let O=U.fog,F=D.geometry,N=b.isMeshStandardMaterial?U.environment:null,L=(b.isMeshStandardMaterial?t:e).get(b.envMap||N),k=L&&L.mapping===ra?L.image.height:null,V=x[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=Y!==void 0?Y.length:0,ie=0;F.morphAttributes.position!==void 0&&(ie=1),F.morphAttributes.normal!==void 0&&(ie=2),F.morphAttributes.color!==void 0&&(ie=3);let re,Te,ge,z;if(V){let lt=yi[V];re=lt.vertexShader,Te=lt.fragmentShader}else re=b.vertexShader,Te=b.fragmentShader,c.update(b),ge=c.getVertexShaderID(b),z=c.getFragmentShaderID(b);let q=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),ye=D.isInstancedMesh===!0,Z=D.isBatchedMesh===!0,xe=!!b.map,ze=!!b.matcap,P=!!L,Le=!!b.aoMap,we=!!b.lightMap,me=!!b.bumpMap,ae=!!b.normalMap,We=!!b.displacementMap,j=!!b.emissiveMap,fe=!!b.metalnessMap,Fe=!!b.roughnessMap,De=b.anisotropy>0,I=b.clearcoat>0,T=b.dispersion>0,H=b.iridescence>0,ee=b.sheen>0,se=b.transmission>0,Q=De&&!!b.anisotropyMap,Ue=I&&!!b.clearcoatMap,de=I&&!!b.clearcoatNormalMap,Ce=I&&!!b.clearcoatRoughnessMap,Pe=H&&!!b.iridescenceMap,le=H&&!!b.iridescenceThicknessMap,ve=ee&&!!b.sheenColorMap,Oe=ee&&!!b.sheenRoughnessMap,Ne=!!b.specularMap,be=!!b.specularColorMap,Ye=!!b.specularIntensityMap,B=se&&!!b.transmissionMap,ue=se&&!!b.thicknessMap,pe=!!b.gradientMap,Ae=!!b.alphaMap,ce=b.alphaTest>0,ne=!!b.alphaHash,Ie=!!b.extensions,Xe=qi;b.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let _t={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:re,fragmentShader:Te,defines:b.defines,customVertexShaderID:ge,customFragmentShaderID:z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Z,batchingColor:Z&&D._colorsTexture!==null,instancing:ye,instancingColor:ye&&D.instanceColor!==null,instancingMorph:ye&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Hs,alphaToCoverage:!!b.alphaToCoverage,map:xe,matcap:ze,envMap:P,envMapMode:P&&L.mapping,envMapCubeUVHeight:k,aoMap:Le,lightMap:we,bumpMap:me,normalMap:ae,displacementMap:d&&We,emissiveMap:j,normalMapObjectSpace:ae&&b.normalMapType===Jf,normalMapTangentSpace:ae&&b.normalMapType===Zf,metalnessMap:fe,roughnessMap:Fe,anisotropy:De,anisotropyMap:Q,clearcoat:I,clearcoatMap:Ue,clearcoatNormalMap:de,clearcoatRoughnessMap:Ce,dispersion:T,iridescence:H,iridescenceMap:Pe,iridescenceThicknessMap:le,sheen:ee,sheenColorMap:ve,sheenRoughnessMap:Oe,specularMap:Ne,specularColorMap:be,specularIntensityMap:Ye,transmission:se,transmissionMap:B,thicknessMap:ue,gradientMap:pe,opaque:b.transparent===!1&&b.blending===zs&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ce,alphaHash:ne,combine:b.combine,mapUv:xe&&y(b.map.channel),aoMapUv:Le&&y(b.aoMap.channel),lightMapUv:we&&y(b.lightMap.channel),bumpMapUv:me&&y(b.bumpMap.channel),normalMapUv:ae&&y(b.normalMap.channel),displacementMapUv:We&&y(b.displacementMap.channel),emissiveMapUv:j&&y(b.emissiveMap.channel),metalnessMapUv:fe&&y(b.metalnessMap.channel),roughnessMapUv:Fe&&y(b.roughnessMap.channel),anisotropyMapUv:Q&&y(b.anisotropyMap.channel),clearcoatMapUv:Ue&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:de&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&y(b.sheenRoughnessMap.channel),specularMapUv:Ne&&y(b.specularMap.channel),specularColorMapUv:be&&y(b.specularColorMap.channel),specularIntensityMapUv:Ye&&y(b.specularIntensityMap.channel),transmissionMapUv:B&&y(b.transmissionMap.channel),thicknessMapUv:ue&&y(b.thicknessMap.channel),alphaMapUv:Ae&&y(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ae||De),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(xe||Ae),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ie,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:xe&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:j&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Et,flipSided:b.side===pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||Z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)_.push(A),_.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(w(_,b),v(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function w(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function v(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function g(b){let _=x[b.type],A;if(_){let U=yi[_];A=op.clone(U.uniforms)}else A=b.uniforms;return A}function M(b,_){let A;for(let U=0,D=h.length;U<D;U++){let O=h[U];if(O.cacheKey===_){A=O,++A.usedTimes;break}}return A===void 0&&(A=new k_(n,_,b,r),h.push(A)),A}function S(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function C(){c.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:g,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:C}}function z_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function V_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Lp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,m,x,y,f){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:x,renderOrder:u.renderOrder,z:y,group:f},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=y,p.group=f),e++,p}function a(u,d,m,x,y,f){let p=o(u,d,m,x,y,f);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(u,d,m,x,y,f){let p=o(u,d,m,x,y,f);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||V_),i.length>1&&i.sort(d||Lp),s.length>1&&s.sort(d||Lp)}function h(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function H_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Dp,n.set(i,[o])):s>=r.length?(o=new Dp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function G_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new tt};break;case"SpotLight":t={position:new X,direction:new X,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function W_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var X_=0;function q_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Y_(n){let e=new G_,t=W_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);let s=new X,r=new ht,o=new ht;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,x=0,y=0,f=0,p=0,w=0,v=0,g=0,M=0,S=0,E=0;l.sort(q_);for(let b=0,_=l.length;b<_;b++){let A=l[b],U=A.color,D=A.intensity,O=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=U.r*D,u+=U.g*D,d+=U.b*D;else if(A.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(A.sh.coefficients[N],D);E++}else if(A.isDirectionalLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let L=A.shadow,k=t.get(A);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,i.directionalShadow[m]=k,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=A.shadow.matrix,w++}i.directional[m]=N,m++}else if(A.isSpotLight){let N=e.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(U).multiplyScalar(D),N.distance=O,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,i.spot[y]=N;let L=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,L.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[y]=L.matrix,A.castShadow){let k=t.get(A);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,i.spotShadow[y]=k,i.spotShadowMap[y]=F,g++}y++}else if(A.isRectAreaLight){let N=e.get(A);N.color.copy(U).multiplyScalar(D),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),i.rectArea[f]=N,f++}else if(A.isPointLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let L=A.shadow,k=t.get(A);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,k.shadowCameraNear=L.camera.near,k.shadowCameraFar=L.camera.far,i.pointShadow[x]=k,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=A.shadow.matrix,v++}i.point[x]=N,x++}else if(A.isHemisphereLight){let N=e.get(A);N.skyColor.copy(A.color).multiplyScalar(D),N.groundColor.copy(A.groundColor).multiplyScalar(D),i.hemi[p]=N,p++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==m||C.pointLength!==x||C.spotLength!==y||C.rectAreaLength!==f||C.hemiLength!==p||C.numDirectionalShadows!==w||C.numPointShadows!==v||C.numSpotShadows!==g||C.numSpotMaps!==M||C.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=y,i.rectArea.length=f,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=g+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,C.directionalLength=m,C.pointLength=x,C.spotLength=y,C.rectAreaLength=f,C.hemiLength=p,C.numDirectionalShadows=w,C.numPointShadows=v,C.numSpotShadows=g,C.numSpotMaps=M,C.numLightProbes=E,i.version=X_++)}function c(l,h){let u=0,d=0,m=0,x=0,y=0,f=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let v=l[p];if(v.isDirectionalLight){let g=i.directional[u];g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(f),u++}else if(v.isSpotLight){let g=i.spot[m];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(f),m++}else if(v.isRectAreaLight){let g=i.rectArea[x];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),o.identity(),r.copy(v.matrixWorld),r.premultiply(f),o.extractRotation(r),g.halfWidth.set(v.width*.5,0,0),g.halfHeight.set(0,v.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),d++}else if(v.isHemisphereLight){let g=i.hemi[y];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(f),y++}}}return{setup:a,setupView:c,state:i}}function Up(n){let e=new Y_(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Z_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Up(n),e.set(s,[a])):r>=o.length?(a=new Up(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function K_(n,e,t){let i=new Xo,s=new Je,r=new Je,o=new ct,a=new Tc({depthPacking:Yf}),c=new Ec,l={},h=t.maxTextureSize,u={[Bi]:pn,[pn]:Bi,[Et]:Et},d=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:J_,fragmentShader:$_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new Ut;x.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ut(x,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nu;let p=this.type;this.render=function(S,E,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),_=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Xi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=p!==gi&&this.type===gi,O=p===gi&&this.type!==gi;for(let F=0,N=S.length;F<N;F++){let L=S[F],k=L.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let V=k.getFrameExtents();if(s.multiply(V),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,k.mapSize.y=r.y)),k.map===null||D===!0||O===!0){let $=this.type!==gi?{minFilter:Sn,magFilter:Sn}:{};k.map!==null&&k.map.dispose(),k.map=new Wn(s.x,s.y,$),k.map.texture.name=L.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let Y=k.getViewportCount();for(let $=0;$<Y;$++){let ie=k.getViewport($);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),U.viewport(o),k.updateMatrices(L,$),i=k.getFrustum(),g(E,C,k.camera,L,this.type)}k.isPointLightShadow!==!0&&this.type===gi&&w(k,C),k.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(b,_,A)};function w(S,E){let C=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Wn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,C,d,y,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,C,m,y,null)}function v(S,E,C,b){let _=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)_=A;else if(_=C.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=_.uuid,D=E.uuid,O=l[U];O===void 0&&(O={},l[U]=O);let F=O[D];F===void 0&&(F=_.clone(),O[D]=F,E.addEventListener("dispose",M)),_=F}if(_.visible=E.visible,_.wireframe=E.wireframe,b===gi?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let U=n.properties.get(_);U.light=C}return _}function g(S,E,C,b,_){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===gi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let D=e.update(S),O=S.material;if(Array.isArray(O)){let F=D.groups;for(let N=0,L=F.length;N<L;N++){let k=F[N],V=O[k.materialIndex];if(V&&V.visible){let Y=v(S,V,b,_);S.onBeforeShadow(n,S,E,C,D,Y,k),n.renderBufferDirect(C,null,D,Y,S,k),S.onAfterShadow(n,S,E,C,D,Y,k)}}}else if(O.visible){let F=v(S,O,b,_);S.onBeforeShadow(n,S,E,C,D,F,null),n.renderBufferDirect(C,null,D,F,S,null),S.onAfterShadow(n,S,E,C,D,F,null)}}let U=S.children;for(let D=0,O=U.length;D<O;D++)g(U[D],E,C,b,_)}function M(S){S.target.removeEventListener("dispose",M);for(let C in l){let b=l[C],_=S.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var j_={[kc]:Oc,[Bc]:Hc,[zc]:Gc,[Vs]:Vc,[Oc]:kc,[Hc]:Bc,[Gc]:zc,[Vc]:Vs};function Q_(n,e){function t(){let B=!1,ue=new ct,pe=null,Ae=new ct(0,0,0,0);return{setMask:function(ce){pe!==ce&&!B&&(n.colorMask(ce,ce,ce,ce),pe=ce)},setLocked:function(ce){B=ce},setClear:function(ce,ne,Ie,Xe,_t){_t===!0&&(ce*=Xe,ne*=Xe,Ie*=Xe),ue.set(ce,ne,Ie,Xe),Ae.equals(ue)===!1&&(n.clearColor(ce,ne,Ie,Xe),Ae.copy(ue))},reset:function(){B=!1,pe=null,Ae.set(-1,0,0,0)}}}function i(){let B=!1,ue=!1,pe=null,Ae=null,ce=null;return{setReversed:function(ne){if(ue!==ne){let Ie=e.get("EXT_clip_control");ne?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ue=ne;let Xe=ce;ce=null,this.setClear(Xe)}},getReversed:function(){return ue},setTest:function(ne){ne?q(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(ne){pe!==ne&&!B&&(n.depthMask(ne),pe=ne)},setFunc:function(ne){if(ue&&(ne=j_[ne]),Ae!==ne){switch(ne){case kc:n.depthFunc(n.NEVER);break;case Oc:n.depthFunc(n.ALWAYS);break;case Bc:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case zc:n.depthFunc(n.EQUAL);break;case Vc:n.depthFunc(n.GEQUAL);break;case Hc:n.depthFunc(n.GREATER);break;case Gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=ne}},setLocked:function(ne){B=ne},setClear:function(ne){ce!==ne&&(ue&&(ne=1-ne),n.clearDepth(ne),ce=ne)},reset:function(){B=!1,pe=null,Ae=null,ce=null,ue=!1}}}function s(){let B=!1,ue=null,pe=null,Ae=null,ce=null,ne=null,Ie=null,Xe=null,_t=null;return{setTest:function(lt){B||(lt?q(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(lt){ue!==lt&&!B&&(n.stencilMask(lt),ue=lt)},setFunc:function(lt,Li,ui){(pe!==lt||Ae!==Li||ce!==ui)&&(n.stencilFunc(lt,Li,ui),pe=lt,Ae=Li,ce=ui)},setOp:function(lt,Li,ui){(ne!==lt||Ie!==Li||Xe!==ui)&&(n.stencilOp(lt,Li,ui),ne=lt,Ie=Li,Xe=ui)},setLocked:function(lt){B=lt},setClear:function(lt){_t!==lt&&(n.clearStencil(lt),_t=lt)},reset:function(){B=!1,ue=null,pe=null,Ae=null,ce=null,ne=null,Ie=null,Xe=null,_t=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,m=[],x=null,y=!1,f=null,p=null,w=null,v=null,g=null,M=null,S=null,E=new tt(0,0,0),C=0,b=!1,_=null,A=null,U=null,D=null,O=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,L=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=L>=1):k.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=L>=2);let V=null,Y={},$=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),re=new ct().fromArray($),Te=new ct().fromArray(ie);function ge(B,ue,pe,Ae){let ce=new Uint8Array(4),ne=n.createTexture();n.bindTexture(B,ne),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<pe;Ie++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(ue+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ne}let z={};z[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(Vs),me(!1),ae(tu),q(n.CULL_FACE),Le(Xi);function q(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function te(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function ye(B,ue){return u[B]!==ue?(n.bindFramebuffer(B,ue),u[B]=ue,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ue),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Z(B,ue){let pe=m,Ae=!1;if(B){pe=d.get(ue),pe===void 0&&(pe=[],d.set(ue,pe));let ce=B.textures;if(pe.length!==ce.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Ie=ce.length;ne<Ie;ne++)pe[ne]=n.COLOR_ATTACHMENT0+ne;pe.length=ce.length,Ae=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(pe)}function xe(B){return x!==B?(n.useProgram(B),x=B,!0):!1}let ze={[ds]:n.FUNC_ADD,[vf]:n.FUNC_SUBTRACT,[_f]:n.FUNC_REVERSE_SUBTRACT};ze[bf]=n.MIN,ze[Mf]=n.MAX;let P={[Sf]:n.ZERO,[wf]:n.ONE,[Tf]:n.SRC_COLOR,[fc]:n.SRC_ALPHA,[Pf]:n.SRC_ALPHA_SATURATE,[Rf]:n.DST_COLOR,[Af]:n.DST_ALPHA,[Ef]:n.ONE_MINUS_SRC_COLOR,[pc]:n.ONE_MINUS_SRC_ALPHA,[If]:n.ONE_MINUS_DST_COLOR,[Cf]:n.ONE_MINUS_DST_ALPHA,[Lf]:n.CONSTANT_COLOR,[Df]:n.ONE_MINUS_CONSTANT_COLOR,[Uf]:n.CONSTANT_ALPHA,[Nf]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(B,ue,pe,Ae,ce,ne,Ie,Xe,_t,lt){if(B===Xi){y===!0&&(te(n.BLEND),y=!1);return}if(y===!1&&(q(n.BLEND),y=!0),B!==yf){if(B!==f||lt!==b){if((p!==ds||g!==ds)&&(n.blendEquation(n.FUNC_ADD),p=ds,g=ds),lt)switch(B){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qs:n.blendFunc(n.ONE,n.ONE);break;case iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,v=null,M=null,S=null,E.set(0,0,0),C=0,f=B,b=lt}return}ce=ce||ue,ne=ne||pe,Ie=Ie||Ae,(ue!==p||ce!==g)&&(n.blendEquationSeparate(ze[ue],ze[ce]),p=ue,g=ce),(pe!==w||Ae!==v||ne!==M||Ie!==S)&&(n.blendFuncSeparate(P[pe],P[Ae],P[ne],P[Ie]),w=pe,v=Ae,M=ne,S=Ie),(Xe.equals(E)===!1||_t!==C)&&(n.blendColor(Xe.r,Xe.g,Xe.b,_t),E.copy(Xe),C=_t),f=B,b=!1}function we(B,ue){B.side===Et?te(n.CULL_FACE):q(n.CULL_FACE);let pe=B.side===pn;ue&&(pe=!pe),me(pe),B.blending===zs&&B.transparent===!1?Le(Xi):Le(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ae=B.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),j(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(B){_!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),_=B)}function ae(B){B!==mf?(q(n.CULL_FACE),B!==A&&(B===tu?n.cullFace(n.BACK):B===gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),A=B}function We(B){B!==U&&(N&&n.lineWidth(B),U=B)}function j(B,ue,pe){B?(q(n.POLYGON_OFFSET_FILL),(D!==ue||O!==pe)&&(n.polygonOffset(ue,pe),D=ue,O=pe)):te(n.POLYGON_OFFSET_FILL)}function fe(B){B?q(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function Fe(B){B===void 0&&(B=n.TEXTURE0+F-1),V!==B&&(n.activeTexture(B),V=B)}function De(B,ue,pe){pe===void 0&&(V===null?pe=n.TEXTURE0+F-1:pe=V);let Ae=Y[pe];Ae===void 0&&(Ae={type:void 0,texture:void 0},Y[pe]=Ae),(Ae.type!==B||Ae.texture!==ue)&&(V!==pe&&(n.activeTexture(pe),V=pe),n.bindTexture(B,ue||z[B]),Ae.type=B,Ae.texture=ue)}function I(){let B=Y[V];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ve(B){re.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),re.copy(B))}function Oe(B){Te.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Te.copy(B))}function Ne(B,ue){let pe=l.get(ue);pe===void 0&&(pe=new WeakMap,l.set(ue,pe));let Ae=pe.get(B);Ae===void 0&&(Ae=n.getUniformBlockIndex(ue,B.name),pe.set(B,Ae))}function be(B,ue){let Ae=l.get(ue).get(B);c.get(ue)!==Ae&&(n.uniformBlockBinding(ue,Ae,B.__bindingPointIndex),c.set(ue,Ae))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},V=null,Y={},u={},d=new WeakMap,m=[],x=null,y=!1,f=null,p=null,w=null,v=null,g=null,M=null,S=null,E=new tt(0,0,0),C=0,b=!1,_=null,A=null,U=null,D=null,O=null,re.set(0,0,n.canvas.width,n.canvas.height),Te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:te,bindFramebuffer:ye,drawBuffers:Z,useProgram:xe,setBlending:Le,setMaterial:we,setFlipSided:me,setCullFace:ae,setLineWidth:We,setPolygonOffset:j,setScissorTest:fe,activeTexture:Fe,bindTexture:De,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:Pe,texImage3D:le,updateUBOMapping:Ne,uniformBlockBinding:be,texStorage2D:de,texStorage3D:Ce,texSubImage2D:ee,texSubImage3D:se,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ue,scissor:ve,viewport:Oe,reset:Ye}}function eb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return m?new OffscreenCanvas(I,T):Nr("canvas")}function y(I,T,H){let ee=1,se=De(I);if((se.width>H||se.height>H)&&(ee=H/Math.max(se.width,se.height)),ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(ee*se.width),Ue=Math.floor(ee*se.height);u===void 0&&(u=x(Q,Ue));let de=T?x(Q,Ue):u;return de.width=Q,de.height=Ue,de.getContext("2d").drawImage(I,0,0,Q,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+Ue+")."),de}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function f(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,T,H,ee,se=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=T;if(T===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),T===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),T===n.RGBA){let Ue=se?Fo:st.getTransfer(ee);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=Ue===dt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(I,T){let H;return I?T===null||T===xs||T===Wr?H=n.DEPTH24_STENCIL8:T===oi?H=n.DEPTH32F_STENCIL8:T===Hr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===xs||T===Wr?H=n.DEPTH_COMPONENT24:T===oi?H=n.DEPTH_COMPONENT32F:T===Hr&&(H=n.DEPTH_COMPONENT16),H}function M(I,T){return f(I)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==si?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function S(I){let T=I.target;T.removeEventListener("dispose",S),C(T),T.isVideoTexture&&h.delete(T)}function E(I){let T=I.target;T.removeEventListener("dispose",E),_(T)}function C(I){let T=i.get(I);if(T.__webglInit===void 0)return;let H=I.source,ee=d.get(H);if(ee){let se=ee[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&b(I),Object.keys(ee).length===0&&d.delete(H)}i.remove(I)}function b(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let H=I.source,ee=d.get(H);delete ee[T.__cacheKey],o.memory.textures--}function _(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let se=0;se<T.__webglFramebuffer[ee].length;se++)n.deleteFramebuffer(T.__webglFramebuffer[ee][se]);else n.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)n.deleteFramebuffer(T.__webglFramebuffer[ee]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=I.textures;for(let ee=0,se=H.length;ee<se;ee++){let Q=i.get(H[ee]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(H[ee])}i.remove(I)}let A=0;function U(){A=0}function D(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function O(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function F(I,T){let H=i.get(I);if(I.isVideoTexture&&fe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(H,I,T);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function N(I,T){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){z(H,I,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function L(I,T){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){z(H,I,T);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function k(I,T){let H=i.get(I);if(I.version>0&&H.__version!==I.version){q(H,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let V={[mc]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},Y={[Sn]:n.NEAREST,[Xf]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[qc]:n.LINEAR_MIPMAP_NEAREST,[gs]:n.LINEAR_MIPMAP_LINEAR},$={[$f]:n.NEVER,[np]:n.ALWAYS,[Kf]:n.LESS,[pu]:n.LEQUAL,[jf]:n.EQUAL,[tp]:n.GEQUAL,[Qf]:n.GREATER,[ep]:n.NOTEQUAL};function ie(I,T){if(T.type===oi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===si||T.magFilter===qc||T.magFilter===oa||T.magFilter===gs||T.minFilter===si||T.minFilter===qc||T.minFilter===oa||T.minFilter===gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,V[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,V[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,V[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Y[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Y[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==oa&&T.minFilter!==gs||T.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function re(I,T){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",S));let ee=T.source,se=d.get(ee);se===void 0&&(se={},d.set(ee,se));let Q=O(T);if(Q!==I.__cacheKey){se[Q]===void 0&&(se[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),se[Q].usedTimes++;let Ue=se[I.__cacheKey];Ue!==void 0&&(se[I.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(T)),I.__cacheKey=Q,I.__webglTexture=se[Q].texture}return H}function Te(I,T,H){return Math.floor(Math.floor(I/H)/T)}function ge(I,T,H,ee){let Q=I.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,ee,T.data);else{Q.sort((le,ve)=>le.start-ve.start);let Ue=0;for(let le=1;le<Q.length;le++){let ve=Q[Ue],Oe=Q[le],Ne=ve.start+ve.count,be=Te(Oe.start,T.width,4),Ye=Te(ve.start,T.width,4);Oe.start<=Ne+1&&be===Ye&&Te(Oe.start+Oe.count-1,T.width,4)===be?ve.count=Math.max(ve.count,Oe.start+Oe.count-ve.start):(++Ue,Q[Ue]=Oe)}Q.length=Ue+1;let de=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let le=0,ve=Q.length;le<ve;le++){let Oe=Q[le],Ne=Math.floor(Oe.start/4),be=Math.ceil(Oe.count/4),Ye=Ne%T.width,B=Math.floor(Ne/T.width),ue=be,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,Ye,B,ue,pe,H,ee,T.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,de),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function z(I,T,H){let ee=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=n.TEXTURE_3D);let se=re(I,T),Q=T.source;t.bindTexture(ee,I.__webglTexture,n.TEXTURE0+H);let Ue=i.get(Q);if(Q.version!==Ue.__version||se===!0){t.activeTexture(n.TEXTURE0+H);let de=st.getPrimaries(st.workingColorSpace),Ce=T.colorSpace===Yi?null:st.getPrimaries(T.colorSpace),Pe=T.colorSpace===Yi||de===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let le=y(T.image,!1,s.maxTextureSize);le=Fe(T,le);let ve=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),Ne=v(T.internalFormat,ve,Oe,T.colorSpace,T.isVideoTexture);ie(ee,T);let be,Ye=T.mipmaps,B=T.isVideoTexture!==!0,ue=Ue.__version===void 0||se===!0,pe=Q.dataReady,Ae=M(T,le);if(T.isDepthTexture)Ne=g(T.format===Xr,T.type),ue&&(B?t.texStorage2D(n.TEXTURE_2D,1,Ne,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Ne,le.width,le.height,0,ve,Oe,null));else if(T.isDataTexture)if(Ye.length>0){B&&ue&&t.texStorage2D(n.TEXTURE_2D,Ae,Ne,Ye[0].width,Ye[0].height);for(let ce=0,ne=Ye.length;ce<ne;ce++)be=Ye[ce],B?pe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,be.width,be.height,ve,Oe,be.data):t.texImage2D(n.TEXTURE_2D,ce,Ne,be.width,be.height,0,ve,Oe,be.data);T.generateMipmaps=!1}else B?(ue&&t.texStorage2D(n.TEXTURE_2D,Ae,Ne,le.width,le.height),pe&&ge(T,le,ve,Oe)):t.texImage2D(n.TEXTURE_2D,0,Ne,le.width,le.height,0,ve,Oe,le.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ne,Ye[0].width,Ye[0].height,le.depth);for(let ce=0,ne=Ye.length;ce<ne;ce++)if(be=Ye[ce],T.format!==Xn)if(ve!==null)if(B){if(pe)if(T.layerUpdates.size>0){let Ie=Su(be.width,be.height,T.format,T.type);for(let Xe of T.layerUpdates){let _t=be.data.subarray(Xe*Ie/be.data.BYTES_PER_ELEMENT,(Xe+1)*Ie/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Xe,be.width,be.height,1,ve,_t)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,be.width,be.height,le.depth,ve,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Ne,be.width,be.height,le.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,be.width,be.height,le.depth,ve,Oe,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Ne,be.width,be.height,le.depth,0,ve,Oe,be.data)}else{B&&ue&&t.texStorage2D(n.TEXTURE_2D,Ae,Ne,Ye[0].width,Ye[0].height);for(let ce=0,ne=Ye.length;ce<ne;ce++)be=Ye[ce],T.format!==Xn?ve!==null?B?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,be.width,be.height,ve,be.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Ne,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?pe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,be.width,be.height,ve,Oe,be.data):t.texImage2D(n.TEXTURE_2D,ce,Ne,be.width,be.height,0,ve,Oe,be.data)}else if(T.isDataArrayTexture)if(B){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ne,le.width,le.height,le.depth),pe)if(T.layerUpdates.size>0){let ce=Su(le.width,le.height,T.format,T.type);for(let ne of T.layerUpdates){let Ie=le.data.subarray(ne*ce/le.data.BYTES_PER_ELEMENT,(ne+1)*ce/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,le.width,le.height,1,ve,Oe,Ie)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ve,Oe,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,le.width,le.height,le.depth,0,ve,Oe,le.data);else if(T.isData3DTexture)B?(ue&&t.texStorage3D(n.TEXTURE_3D,Ae,Ne,le.width,le.height,le.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ve,Oe,le.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,le.width,le.height,le.depth,0,ve,Oe,le.data);else if(T.isFramebufferTexture){if(ue)if(B)t.texStorage2D(n.TEXTURE_2D,Ae,Ne,le.width,le.height);else{let ce=le.width,ne=le.height;for(let Ie=0;Ie<Ae;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Ne,ce,ne,0,ve,Oe,null),ce>>=1,ne>>=1}}else if(Ye.length>0){if(B&&ue){let ce=De(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Ne,ce.width,ce.height)}for(let ce=0,ne=Ye.length;ce<ne;ce++)be=Ye[ce],B?pe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ve,Oe,be):t.texImage2D(n.TEXTURE_2D,ce,Ne,ve,Oe,be);T.generateMipmaps=!1}else if(B){if(ue){let ce=De(le);t.texStorage2D(n.TEXTURE_2D,Ae,Ne,ce.width,ce.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Oe,le)}else t.texImage2D(n.TEXTURE_2D,0,Ne,ve,Oe,le);f(T)&&p(ee),Ue.__version=Q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function q(I,T,H){if(T.image.length!==6)return;let ee=re(I,T),se=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let Q=i.get(se);if(se.version!==Q.__version||ee===!0){t.activeTexture(n.TEXTURE0+H);let Ue=st.getPrimaries(st.workingColorSpace),de=T.colorSpace===Yi?null:st.getPrimaries(T.colorSpace),Ce=T.colorSpace===Yi||Ue===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,le=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!Pe&&!le?ve[ne]=y(T.image[ne],!0,s.maxCubemapSize):ve[ne]=le?T.image[ne].image:T.image[ne],ve[ne]=Fe(T,ve[ne]);let Oe=ve[0],Ne=r.convert(T.format,T.colorSpace),be=r.convert(T.type),Ye=v(T.internalFormat,Ne,be,T.colorSpace),B=T.isVideoTexture!==!0,ue=Q.__version===void 0||ee===!0,pe=se.dataReady,Ae=M(T,Oe);ie(n.TEXTURE_CUBE_MAP,T);let ce;if(Pe){B&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ye,Oe.width,Oe.height);for(let ne=0;ne<6;ne++){ce=ve[ne].mipmaps;for(let Ie=0;Ie<ce.length;Ie++){let Xe=ce[Ie];T.format!==Xn?Ne!==null?B?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,0,0,Xe.width,Xe.height,Ne,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,Ye,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,0,0,Xe.width,Xe.height,Ne,be,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,Ye,Xe.width,Xe.height,0,Ne,be,Xe.data)}}}else{if(ce=T.mipmaps,B&&ue){ce.length>0&&Ae++;let ne=De(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ye,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(le){B?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,Ne,be,ve[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ye,ve[ne].width,ve[ne].height,0,Ne,be,ve[ne].data);for(let Ie=0;Ie<ce.length;Ie++){let _t=ce[Ie].image[ne].image;B?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,0,0,_t.width,_t.height,Ne,be,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,Ye,_t.width,_t.height,0,Ne,be,_t.data)}}else{B?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ne,be,ve[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ye,Ne,be,ve[ne]);for(let Ie=0;Ie<ce.length;Ie++){let Xe=ce[Ie];B?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,0,0,Ne,be,Xe.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,Ye,Ne,be,Xe.image[ne])}}}f(T)&&p(n.TEXTURE_CUBE_MAP),Q.__version=se.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function te(I,T,H,ee,se,Q){let Ue=r.convert(H.format,H.colorSpace),de=r.convert(H.type),Ce=v(H.internalFormat,Ue,de,H.colorSpace),Pe=i.get(T),le=i.get(H);if(le.__renderTarget=T,!Pe.__hasExternalTextures){let ve=Math.max(1,T.width>>Q),Oe=Math.max(1,T.height>>Q);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,Q,Ce,ve,Oe,T.depth,0,Ue,de,null):t.texImage2D(se,Q,Ce,ve,Oe,0,Ue,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),j(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,se,le.__webglTexture,0,We(T)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,se,le.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(I,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let ee=T.depthTexture,se=ee&&ee.isDepthTexture?ee.type:null,Q=g(T.stencilBuffer,se),Ue=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=We(T);j(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,Q,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,I)}else{let ee=T.textures;for(let se=0;se<ee.length;se++){let Q=ee[se],Ue=r.convert(Q.format,Q.colorSpace),de=r.convert(Q.type),Ce=v(Q.internalFormat,Ue,de,Q.colorSpace),Pe=We(T);H&&j(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ce,T.width,T.height):j(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ce,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(T.depthTexture);ee.__renderTarget=T,(!ee.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);let se=ee.__webglTexture,Q=We(T);if(T.depthTexture.format===Dr)j(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(T.depthTexture.format===Xr)j(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function xe(I){let T=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ee=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",se)};ee.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=ee}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let ee=I.texture.mipmaps;ee&&ee.length>0?Z(T.__webglFramebuffer[0],I):Z(T.__webglFramebuffer,I)}else if(H){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=n.createRenderbuffer(),ye(T.__webglDepthbuffer[ee],I,!1);else{let se=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Q)}}else{let ee=I.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ye(T.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(I,T,H){let ee=i.get(I);T!==void 0&&te(ee.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&xe(I)}function P(I){let T=I.texture,H=i.get(I),ee=i.get(T);I.addEventListener("dispose",E);let se=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Ue=se.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=T.version,o.memory.textures++),Q){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)H.__webglFramebuffer[de][Ce]=n.createFramebuffer()}else H.__webglFramebuffer[de]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)H.__webglFramebuffer[de]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let de=0,Ce=se.length;de<Ce;de++){let Pe=i.get(se[de]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&j(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let de=0;de<se.length;de++){let Ce=se[de];H.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[de]);let Pe=r.convert(Ce.format,Ce.colorSpace),le=r.convert(Ce.type),ve=v(Ce.internalFormat,Pe,le,Ce.colorSpace,I.isXRRenderTarget===!0),Oe=We(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ve,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,H.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),ie(n.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)te(H.__webglFramebuffer[de][Ce],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ce);else te(H.__webglFramebuffer[de],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);f(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let de=0,Ce=se.length;de<Ce;de++){let Pe=se[de],le=i.get(Pe),ve=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ve=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,le.__webglTexture),ie(ve,Pe),te(H.__webglFramebuffer,I,Pe,n.COLOR_ATTACHMENT0+de,ve,0),f(Pe)&&p(ve)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),ie(de,T),T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)te(H.__webglFramebuffer[Ce],I,T,n.COLOR_ATTACHMENT0,de,Ce);else te(H.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,de,0);f(T)&&p(de),t.unbindTexture()}I.depthBuffer&&xe(I)}function Le(I){let T=I.textures;for(let H=0,ee=T.length;H<ee;H++){let se=T[H];if(f(se)){let Q=w(I),Ue=i.get(se).__webglTexture;t.bindTexture(Q,Ue),p(Q),t.unbindTexture()}}}let we=[],me=[];function ae(I){if(I.samples>0){if(j(I)===!1){let T=I.textures,H=I.width,ee=I.height,se=n.COLOR_BUFFER_BIT,Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(I),de=T.length>1;if(de)for(let Pe=0;Pe<T.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Ce=I.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);let le=i.get(T[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,H,ee,0,0,H,ee,se,n.NEAREST),c===!0&&(we.length=0,me.length=0,we.push(n.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(we.push(Q),me.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,me)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Pe=0;Pe<T.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);let le=i.get(T[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function We(I){return Math.min(s.maxSamples,I.samples)}function j(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Fe(I,T){let H=I.colorSpace,ee=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Hs&&H!==Yi&&(st.getTransfer(H)===dt?(ee!==Xn||se!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function De(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=L,this.setTextureCube=k,this.rebindTextures=ze,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=j}function tb(n,e){function t(i,s=Yi){let r,o=st.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===Zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return n.BYTE;if(i===cu)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===Yc)return n.INT;if(i===xs)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Gr)return n.HALF_FLOAT;if(i===uu)return n.ALPHA;if(i===du)return n.RGB;if(i===Xn)return n.RGBA;if(i===Dr)return n.DEPTH_COMPONENT;if(i===Xr)return n.DEPTH_STENCIL;if(i===$c)return n.RED;if(i===Kc)return n.RED_INTEGER;if(i===fu)return n.RG;if(i===jc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===aa||i===ca||i===la||i===ha)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===tl||i===nl||i===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sl||i===rl)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===al||i===cl||i===ll||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===yl||i===vl||i===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===al)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ll)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ul)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Ml||i===Sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Tl||i===El||i===Al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ib=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qe({vertexShader:nb,fragmentShader:ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ku=class extends zi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,x=null,y=typeof XRWebGLBinding<"u",f=new Fu,p={},w=t.getContextAttributes(),v=null,g=null,M=[],S=[],E=new Je,C=null,b=new Mn;b.viewport=new ct;let _=new Mn;_.viewport=new ct;let A=[b,_],U=new Fc,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let q=M[z];return q===void 0&&(q=new Br,M[z]=q),q.getTargetRaySpace()},this.getControllerGrip=function(z){let q=M[z];return q===void 0&&(q=new Br,M[z]=q),q.getGripSpace()},this.getHand=function(z){let q=M[z];return q===void 0&&(q=new Br,M[z]=q),q.getHandSpace()};function F(z){let q=S.indexOf(z.inputSource);if(q===-1)return;let te=M[q];te!==void 0&&(te.update(z.inputSource,z.frame,l||o),te.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",L);for(let z=0;z<M.length;z++){let q=S[z];q!==null&&(S[z]=null,M[z].disconnect(q))}D=null,O=null,f.reset();for(let z in p)delete p[z];e.setRenderTarget(v),m=null,d=null,u=null,s=null,g=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",L),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ye=null,Z=null;w.depth&&(Z=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=w.stencil?Xr:Dr,ye=w.stencil?Wr:xs);let xe={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new Wn(d.textureWidth,d.textureHeight,{format:Xn,type:xi,depthTexture:new Yo(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),g=new Wn(m.framebufferWidth,m.framebufferHeight,{format:Xn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function L(z){for(let q=0;q<z.removed.length;q++){let te=z.removed[q],ye=S.indexOf(te);ye>=0&&(S[ye]=null,M[ye].disconnect(te))}for(let q=0;q<z.added.length;q++){let te=z.added[q],ye=S.indexOf(te);if(ye===-1){for(let xe=0;xe<M.length;xe++)if(xe>=S.length){S.push(te),ye=xe;break}else if(S[xe]===null){S[xe]=te,ye=xe;break}if(ye===-1)break}let Z=M[ye];Z&&Z.connect(te)}}let k=new X,V=new X;function Y(z,q,te){k.setFromMatrixPosition(q.matrixWorld),V.setFromMatrixPosition(te.matrixWorld);let ye=k.distanceTo(V),Z=q.projectionMatrix.elements,xe=te.projectionMatrix.elements,ze=Z[14]/(Z[10]-1),P=Z[14]/(Z[10]+1),Le=(Z[9]+1)/Z[5],we=(Z[9]-1)/Z[5],me=(Z[8]-1)/Z[0],ae=(xe[8]+1)/xe[0],We=ze*me,j=ze*ae,fe=ye/(-me+ae),Fe=fe*-me;if(q.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Fe),z.translateZ(fe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Z[10]===-1)z.projectionMatrix.copy(q.projectionMatrix),z.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let De=ze+fe,I=P+fe,T=We-Fe,H=j+(ye-Fe),ee=Le*P/I*De,se=we*P/I*De;z.projectionMatrix.makePerspective(T,H,ee,se,De,I),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function $(z,q){q===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(q.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let q=z.near,te=z.far;f.texture!==null&&(f.depthNear>0&&(q=f.depthNear),f.depthFar>0&&(te=f.depthFar)),U.near=_.near=b.near=q,U.far=_.far=b.far=te,(D!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,O=U.far),U.layers.mask=z.layers.mask|6,b.layers.mask=U.layers.mask&3,_.layers.mask=U.layers.mask&5;let ye=z.parent,Z=U.cameras;$(U,ye);for(let xe=0;xe<Z.length;xe++)$(Z[xe],ye);Z.length===2?Y(U,b,_):U.projectionMatrix.copy(b.projectionMatrix),ie(z,U,ye)};function ie(z,q,te){te===null?z.matrix.copy(q.matrixWorld):(z.matrix.copy(te.matrixWorld),z.matrix.invert(),z.matrix.multiply(q.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(q.projectionMatrix),z.projectionMatrixInverse.copy(q.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ur*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(z){return p[z]};let re=null;function Te(z,q){if(h=q.getViewerPose(l||o),x=q,h!==null){let te=h.views;m!==null&&(e.setRenderTargetFramebuffer(g,m.framebuffer),e.setRenderTarget(g));let ye=!1;te.length!==U.cameras.length&&(U.cameras.length=0,ye=!0);for(let P=0;P<te.length;P++){let Le=te[P],we=null;if(m!==null)we=m.getViewport(Le);else{let ae=u.getViewSubImage(d,Le);we=ae.viewport,P===0&&(e.setRenderTargetTextures(g,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(g))}let me=A[P];me===void 0&&(me=new Mn,me.layers.enable(P),me.viewport=new ct,A[P]=me),me.matrix.fromArray(Le.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Le.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(we.x,we.y,we.width,we.height),P===0&&(U.matrix.copy(me.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ye===!0&&U.cameras.push(me)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let P=u.getDepthInformation(te[0]);P&&P.isValid&&P.texture&&f.init(P,s.renderState)}if(Z&&Z.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<te.length;P++){let Le=te[P].camera;if(Le){let we=p[Le];we||(we=new Zo,p[Le]=we);let me=u.getCameraImage(Le);we.sourceTexture=me}}}}for(let te=0;te<M.length;te++){let ye=S[te],Z=M[te];ye!==null&&Z!==void 0&&Z.update(ye,q,l||o)}re&&re(z,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),x=null}let ge=new Np;ge.setAnimationLoop(Te),this.setAnimationLoop=function(z){re=z},this.dispose=function(){}}},js=new pi,sb=new ht;function rb(n,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,vu(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,w,v,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),u(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,g)):p.isMeshMatcapMaterial?(r(f,p),x(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),y(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?c(f,p,w,v):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===pn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===pn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let w=e.get(p),v=w.envMap,g=w.envMapRotation;v&&(f.envMap.value=v,js.copy(g),js.x*=-1,js.y*=-1,js.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),f.envMapRotation.value.setFromMatrix4(sb.makeRotationFromEuler(js)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,w,v){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*w,f.scale.value=v*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,w){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,p){p.matcap&&(f.matcap.value=p.matcap)}function y(f,p){let w=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ob(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,v){let g=v.program;i.uniformBlockBinding(w,g)}function l(w,v){let g=s[w.id];g===void 0&&(x(w),g=h(w),s[w.id]=g,w.addEventListener("dispose",f));let M=v.program;i.updateUBOMapping(w,M);let S=e.render.frame;r[w.id]!==S&&(d(w),r[w.id]=S)}function h(w){let v=u();w.__bindingPointIndex=v;let g=n.createBuffer(),M=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,g),g}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let v=s[w.id],g=w.uniforms,M=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,E=g.length;S<E;S++){let C=Array.isArray(g[S])?g[S]:[g[S]];for(let b=0,_=C.length;b<_;b++){let A=C[b];if(m(A,S,b,M)===!0){let U=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],O=0;for(let F=0;F<D.length;F++){let N=D[F],L=y(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,U+O,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,O),O+=L.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,v,g,M){let S=w.value,E=v+"_"+g;if(M[E]===void 0)return typeof S=="number"||typeof S=="boolean"?M[E]=S:M[E]=S.clone(),!0;{let C=M[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return M[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function x(w){let v=w.uniforms,g=0,M=16;for(let E=0,C=v.length;E<C;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let _=0,A=b.length;_<A;_++){let U=b[_],D=Array.isArray(U.value)?U.value:[U.value];for(let O=0,F=D.length;O<F;O++){let N=D[O],L=y(N),k=g%M,V=k%L.boundary,Y=k+V;g+=V,Y!==0&&M-Y<L.storage&&(g+=M-Y),U.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=g,g+=L.storage}}}let S=g%M;return S>0&&(g+=M-S),w.__size=g,w.__cache={},this}function y(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function f(w){let v=w.target;v.removeEventListener("dispose",f);let g=o.indexOf(v.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ll=class{constructor(e={}){let{canvas:t=ip(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=new Uint32Array(4),y=new Int32Array(4),f=null,p=null,w=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,M=!1;this._outputColorSpace=Pn;let S=0,E=0,C=null,b=-1,_=null,A=new ct,U=new ct,D=null,O=new tt(0),F=0,N=t.width,L=t.height,k=1,V=null,Y=null,$=new ct(0,0,N,L),ie=new ct(0,0,N,L),re=!1,Te=new Xo,ge=!1,z=!1,q=new ht,te=new X,ye=new ct,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function ze(){return C===null?k:1}let P=i;function Le(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ce,!1),P===null){let G="webgl2";if(P=Le(G,R),P===null)throw Le(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let we,me,ae,We,j,fe,Fe,De,I,T,H,ee,se,Q,Ue,de,Ce,Pe,le,ve,Oe,Ne,be,Ye;function B(){we=new wv(P),we.init(),Ne=new tb(P,we),me=new xv(P,we,e,Ne),ae=new Q_(P,we),me.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),We=new Av(P),j=new z_,fe=new eb(P,we,ae,j,me,Ne,We),Fe=new vv(g),De=new Sv(g),I=new Dx(P),be=new mv(P,I),T=new Tv(P,I,We,be),H=new Rv(P,T,I,We),le=new Cv(P,me,fe),de=new yv(j),ee=new B_(g,Fe,De,we,me,be,de),se=new rb(g,j),Q=new H_,Ue=new Z_(we),Pe=new pv(g,Fe,De,ae,H,m,c),Ce=new K_(g,H,me),Ye=new ob(P,We,me,ae),ve=new gv(P,we,We),Oe=new Ev(P,we,We),We.programs=ee.programs,g.capabilities=me,g.extensions=we,g.properties=j,g.renderLists=Q,g.shadowMap=Ce,g.state=ae,g.info=We}B();let ue=new ku(g,P);this.xr=ue,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=we.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=we.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(N,L,!1))},this.getSize=function(R){return R.set(N,L)},this.setSize=function(R,G,J=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,L=G,t.width=Math.floor(R*k),t.height=Math.floor(G*k),J===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(N*k,L*k).floor()},this.setDrawingBufferSize=function(R,G,J){N=R,L=G,k=J,t.width=Math.floor(R*J),t.height=Math.floor(G*J),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy($)},this.setViewport=function(R,G,J,K){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,G,J,K),ae.viewport(A.copy($).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,G,J,K){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,G,J,K),ae.scissor(U.copy(ie).multiplyScalar(k).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){ae.setScissorTest(re=R)},this.setOpaqueSort=function(R){V=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,J=!0){let K=0;if(R){let W=!1;if(C!==null){let he=C.texture.format;W=he===Qc||he===jc||he===Kc}if(W){let he=C.texture.type,Me=he===xi||he===xs||he===Hr||he===Wr||he===Zc||he===Jc,Re=Pe.getClearColor(),Ee=Pe.getClearAlpha(),Ve=Re.r,He=Re.g,ke=Re.b;Me?(x[0]=Ve,x[1]=He,x[2]=ke,x[3]=Ee,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=Ve,y[1]=He,y[2]=ke,y[3]=Ee,P.clearBufferiv(P.COLOR,0,y))}else K|=P.COLOR_BUFFER_BIT}G&&(K|=P.DEPTH_BUFFER_BIT),J&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Pe.dispose(),Q.dispose(),Ue.dispose(),j.dispose(),Fe.dispose(),De.dispose(),H.dispose(),be.dispose(),Ye.dispose(),ee.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ui),ue.removeEventListener("sessionend",kd),Ds.stop()};function pe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=We.autoReset,G=Ce.enabled,J=Ce.autoUpdate,K=Ce.needsUpdate,W=Ce.type;B(),We.autoReset=R,Ce.enabled=G,Ce.autoUpdate=J,Ce.needsUpdate=K,Ce.type=W}function ce(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ne(R){let G=R.target;G.removeEventListener("dispose",ne),Ie(G)}function Ie(R){Xe(R),j.remove(R)}function Xe(R){let G=j.get(R).programs;G!==void 0&&(G.forEach(function(J){ee.releaseProgram(J)}),R.isShaderMaterial&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,J,K,W,he){G===null&&(G=Z);let Me=W.isMesh&&W.matrixWorld.determinant()<0,Re=hg(R,G,J,K,W);ae.setMaterial(K,Me);let Ee=J.index,Ve=1;if(K.wireframe===!0){if(Ee=T.getWireframeAttribute(J),Ee===void 0)return;Ve=2}let He=J.drawRange,ke=J.attributes.position,je=He.start*Ve,pt=(He.start+He.count)*Ve;he!==null&&(je=Math.max(je,he.start*Ve),pt=Math.min(pt,(he.start+he.count)*Ve)),Ee!==null?(je=Math.max(je,0),pt=Math.min(pt,Ee.count)):ke!=null&&(je=Math.max(je,0),pt=Math.min(pt,ke.count));let Ft=pt-je;if(Ft<0||Ft===1/0)return;be.setup(W,K,Re,J,Ee);let wt,xt=ve;if(Ee!==null&&(wt=I.get(Ee),xt=Oe,xt.setIndex(wt)),W.isMesh)K.wireframe===!0?(ae.setLineWidth(K.wireframeLinewidth*ze()),xt.setMode(P.LINES)):xt.setMode(P.TRIANGLES);else if(W.isLine){let Be=K.linewidth;Be===void 0&&(Be=1),ae.setLineWidth(Be*ze()),W.isLineSegments?xt.setMode(P.LINES):W.isLineLoop?xt.setMode(P.LINE_LOOP):xt.setMode(P.LINE_STRIP)}else W.isPoints?xt.setMode(P.POINTS):W.isSprite&&xt.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Be=W._multiDrawStarts,Pt=W._multiDrawCounts,ot=W._multiDrawCount,An=Ee?I.get(Ee).bytesPerElement:1,gr=j.get(K).currentProgram.getUniforms();for(let Cn=0;Cn<ot;Cn++)gr.setValue(P,"_gl_DrawID",Cn),xt.render(Be[Cn]/An,Pt[Cn])}else if(W.isInstancedMesh)xt.renderInstances(je,Ft,W.count);else if(J.isInstancedBufferGeometry){let Be=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pt=Math.min(J.instanceCount,Be);xt.renderInstances(je,Ft,Pt)}else xt.render(je,Ft)};function _t(R,G,J){R.transparent===!0&&R.side===Et&&R.forceSinglePass===!1?(R.side=pn,R.needsUpdate=!0,za(R,G,J),R.side=Bi,R.needsUpdate=!0,za(R,G,J),R.side=Et):za(R,G,J)}this.compile=function(R,G,J=null){J===null&&(J=R),p=Ue.get(J),p.init(G),v.push(p),J.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==J&&R.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let K=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let he=W.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){let Re=he[Me];_t(Re,J,W),K.add(Re)}else _t(he,J,W),K.add(he)}),p=v.pop(),K},this.compileAsync=function(R,G,J=null){let K=this.compile(R,G,J);return new Promise(W=>{function he(){if(K.forEach(function(Me){j.get(Me).currentProgram.isReady()&&K.delete(Me)}),K.size===0){W(R);return}setTimeout(he,10)}we.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let lt=null;function Li(R){lt&&lt(R)}function ui(){Ds.stop()}function kd(){Ds.start()}let Ds=new Np;Ds.setAnimationLoop(Li),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(R){lt=R,ue.setAnimationLoop(R),R===null?Ds.stop():Ds.start()},ue.addEventListener("sessionstart",ui),ue.addEventListener("sessionend",kd),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(G),G=ue.getCamera()),R.isScene===!0&&R.onBeforeRender(g,R,G,C),p=Ue.get(R,v.length),p.init(G),v.push(p),q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Te.setFromProjectionMatrix(q,ii,G.reversedDepth),z=this.localClippingEnabled,ge=de.init(this.clippingPlanes,z),f=Q.get(R,w.length),f.init(),w.push(f),ue.enabled===!0&&ue.isPresenting===!0){let he=g.xr.getDepthSensingMesh();he!==null&&yh(he,G,-1/0,g.sortObjects)}yh(R,G,0,g.sortObjects),f.finish(),g.sortObjects===!0&&f.sort(V,Y),xe=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,xe&&Pe.addToRenderList(f,R),this.info.render.frame++,ge===!0&&de.beginShadows();let J=p.state.shadowsArray;Ce.render(J,R,G),ge===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=f.opaque,W=f.transmissive;if(p.setupLights(),G.isArrayCamera){let he=G.cameras;if(W.length>0)for(let Me=0,Re=he.length;Me<Re;Me++){let Ee=he[Me];Bd(K,W,R,Ee)}xe&&Pe.render(R);for(let Me=0,Re=he.length;Me<Re;Me++){let Ee=he[Me];Od(f,R,Ee,Ee.viewport)}}else W.length>0&&Bd(K,W,R,G),xe&&Pe.render(R),Od(f,R,G);C!==null&&E===0&&(fe.updateMultisampleRenderTarget(C),fe.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(g,R,G),be.resetDefaultState(),b=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],ge===!0&&de.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?f=w[w.length-1]:f=null};function yh(R,G,J,K){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Te.intersectsSprite(R)){K&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(q);let Me=H.update(R),Re=R.material;Re.visible&&f.push(R,Me,Re,J,ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Te.intersectsObject(R))){let Me=H.update(R),Re=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ye.copy(Me.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(q)),Array.isArray(Re)){let Ee=Me.groups;for(let Ve=0,He=Ee.length;Ve<He;Ve++){let ke=Ee[Ve],je=Re[ke.materialIndex];je&&je.visible&&f.push(R,Me,je,J,ye.z,ke)}}else Re.visible&&f.push(R,Me,Re,J,ye.z,null)}}let he=R.children;for(let Me=0,Re=he.length;Me<Re;Me++)yh(he[Me],G,J,K)}function Od(R,G,J,K){let W=R.opaque,he=R.transmissive,Me=R.transparent;p.setupLightsView(J),ge===!0&&de.setGlobalState(g.clippingPlanes,J),K&&ae.viewport(A.copy(K)),W.length>0&&Ba(W,G,J),he.length>0&&Ba(he,G,J),Me.length>0&&Ba(Me,G,J),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Bd(R,G,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Wn(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?Gr:xi,minFilter:gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let he=p.state.transmissionRenderTarget[K.id],Me=K.viewport||A;he.setSize(Me.z*g.transmissionResolutionScale,Me.w*g.transmissionResolutionScale);let Re=g.getRenderTarget(),Ee=g.getActiveCubeFace(),Ve=g.getActiveMipmapLevel();g.setRenderTarget(he),g.getClearColor(O),F=g.getClearAlpha(),F<1&&g.setClearColor(16777215,.5),g.clear(),xe&&Pe.render(J);let He=g.toneMapping;g.toneMapping=qi;let ke=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),ge===!0&&de.setGlobalState(g.clippingPlanes,K),Ba(R,J,K),fe.updateMultisampleRenderTarget(he),fe.updateRenderTargetMipmap(he),we.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let pt=0,Ft=G.length;pt<Ft;pt++){let wt=G[pt],xt=wt.object,Be=wt.geometry,Pt=wt.material,ot=wt.group;if(Pt.side===Et&&xt.layers.test(K.layers)){let An=Pt.side;Pt.side=pn,Pt.needsUpdate=!0,zd(xt,J,K,Be,Pt,ot),Pt.side=An,Pt.needsUpdate=!0,je=!0}}je===!0&&(fe.updateMultisampleRenderTarget(he),fe.updateRenderTargetMipmap(he))}g.setRenderTarget(Re,Ee,Ve),g.setClearColor(O,F),ke!==void 0&&(K.viewport=ke),g.toneMapping=He}function Ba(R,G,J){let K=G.isScene===!0?G.overrideMaterial:null;for(let W=0,he=R.length;W<he;W++){let Me=R[W],Re=Me.object,Ee=Me.geometry,Ve=Me.group,He=Me.material;He.allowOverride===!0&&K!==null&&(He=K),Re.layers.test(J.layers)&&zd(Re,G,J,Ee,He,Ve)}}function zd(R,G,J,K,W,he){R.onBeforeRender(g,G,J,K,W,he),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(g,G,J,K,R,he),W.transparent===!0&&W.side===Et&&W.forceSinglePass===!1?(W.side=pn,W.needsUpdate=!0,g.renderBufferDirect(J,G,K,W,R,he),W.side=Bi,W.needsUpdate=!0,g.renderBufferDirect(J,G,K,W,R,he),W.side=Et):g.renderBufferDirect(J,G,K,W,R,he),R.onAfterRender(g,G,J,K,W,he)}function za(R,G,J){G.isScene!==!0&&(G=Z);let K=j.get(R),W=p.state.lights,he=p.state.shadowsArray,Me=W.state.version,Re=ee.getParameters(R,W.state,he,G,J),Ee=ee.getProgramCacheKey(Re),Ve=K.programs;K.environment=R.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(R.isMeshStandardMaterial?De:Fe).get(R.envMap||K.environment),K.envMapRotation=K.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener("dispose",ne),Ve=new Map,K.programs=Ve);let He=Ve.get(Ee);if(He!==void 0){if(K.currentProgram===He&&K.lightsStateVersion===Me)return Hd(R,Re),He}else Re.uniforms=ee.getUniforms(R),R.onBeforeCompile(Re,g),He=ee.acquireProgram(Re,Ee),Ve.set(Ee,He),K.uniforms=Re.uniforms;let ke=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ke.clippingPlanes=de.uniform),Hd(R,Re),K.needsLights=dg(R),K.lightsStateVersion=Me,K.needsLights&&(ke.ambientLightColor.value=W.state.ambient,ke.lightProbe.value=W.state.probe,ke.directionalLights.value=W.state.directional,ke.directionalLightShadows.value=W.state.directionalShadow,ke.spotLights.value=W.state.spot,ke.spotLightShadows.value=W.state.spotShadow,ke.rectAreaLights.value=W.state.rectArea,ke.ltc_1.value=W.state.rectAreaLTC1,ke.ltc_2.value=W.state.rectAreaLTC2,ke.pointLights.value=W.state.point,ke.pointLightShadows.value=W.state.pointShadow,ke.hemisphereLights.value=W.state.hemi,ke.directionalShadowMap.value=W.state.directionalShadowMap,ke.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ke.spotShadowMap.value=W.state.spotShadowMap,ke.spotLightMatrix.value=W.state.spotLightMatrix,ke.spotLightMap.value=W.state.spotLightMap,ke.pointShadowMap.value=W.state.pointShadowMap,ke.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=He,K.uniformsList=null,He}function Vd(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Jr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Hd(R,G){let J=j.get(R);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function hg(R,G,J,K,W){G.isScene!==!0&&(G=Z),fe.resetTextureUnits();let he=G.fog,Me=K.isMeshStandardMaterial?G.environment:null,Re=C===null?g.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Hs,Ee=(K.isMeshStandardMaterial?De:Fe).get(K.envMap||Me),Ve=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,He=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ke=!!J.morphAttributes.position,je=!!J.morphAttributes.normal,pt=!!J.morphAttributes.color,Ft=qi;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ft=g.toneMapping);let wt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,xt=wt!==void 0?wt.length:0,Be=j.get(K),Pt=p.state.lights;if(ge===!0&&(z===!0||R!==_)){let dn=R===_&&K.id===b;de.setState(K,R,dn)}let ot=!1;K.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Pt.state.version||Be.outputColorSpace!==Re||W.isBatchedMesh&&Be.batching===!1||!W.isBatchedMesh&&Be.batching===!0||W.isBatchedMesh&&Be.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Be.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Be.instancing===!1||!W.isInstancedMesh&&Be.instancing===!0||W.isSkinnedMesh&&Be.skinning===!1||!W.isSkinnedMesh&&Be.skinning===!0||W.isInstancedMesh&&Be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Be.instancingMorph===!1&&W.morphTexture!==null||Be.envMap!==Ee||K.fog===!0&&Be.fog!==he||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==de.numPlanes||Be.numIntersection!==de.numIntersection)||Be.vertexAlphas!==Ve||Be.vertexTangents!==He||Be.morphTargets!==ke||Be.morphNormals!==je||Be.morphColors!==pt||Be.toneMapping!==Ft||Be.morphTargetsCount!==xt)&&(ot=!0):(ot=!0,Be.__version=K.version);let An=Be.currentProgram;ot===!0&&(An=za(K,G,W));let gr=!1,Cn=!1,To=!1,Lt=An.getUniforms(),Vn=Be.uniforms;if(ae.useProgram(An.program)&&(gr=!0,Cn=!0,To=!0),K.id!==b&&(b=K.id,Cn=!0),gr||_!==R){ae.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(P,"projectionMatrix",R.projectionMatrix),Lt.setValue(P,"viewMatrix",R.matrixWorldInverse);let bn=Lt.map.cameraPosition;bn!==void 0&&bn.setValue(P,te.setFromMatrixPosition(R.matrixWorld)),me.logarithmicDepthBuffer&&Lt.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Lt.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,Cn=!0,To=!0)}if(W.isSkinnedMesh){Lt.setOptional(P,W,"bindMatrix"),Lt.setOptional(P,W,"bindMatrixInverse");let dn=W.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Lt.setValue(P,"boneTexture",dn.boneTexture,fe))}W.isBatchedMesh&&(Lt.setOptional(P,W,"batchingTexture"),Lt.setValue(P,"batchingTexture",W._matricesTexture,fe),Lt.setOptional(P,W,"batchingIdTexture"),Lt.setValue(P,"batchingIdTexture",W._indirectTexture,fe),Lt.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&Lt.setValue(P,"batchingColorTexture",W._colorsTexture,fe));let Hn=J.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&le.update(W,J,An),(Cn||Be.receiveShadow!==W.receiveShadow)&&(Be.receiveShadow=W.receiveShadow,Lt.setValue(P,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Vn.envMap.value=Ee,Vn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(Vn.envMapIntensity.value=G.environmentIntensity),Cn&&(Lt.setValue(P,"toneMappingExposure",g.toneMappingExposure),Be.needsLights&&ug(Vn,To),he&&K.fog===!0&&se.refreshFogUniforms(Vn,he),se.refreshMaterialUniforms(Vn,K,k,L,p.state.transmissionRenderTarget[R.id]),Jr.upload(P,Vd(Be),Vn,fe)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Jr.upload(P,Vd(Be),Vn,fe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Lt.setValue(P,"center",W.center),Lt.setValue(P,"modelViewMatrix",W.modelViewMatrix),Lt.setValue(P,"normalMatrix",W.normalMatrix),Lt.setValue(P,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let dn=K.uniformsGroups;for(let bn=0,vh=dn.length;bn<vh;bn++){let Us=dn[bn];Ye.update(Us,An),Ye.bind(Us,An)}}return An}function ug(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function dg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,G,J){let K=j.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),j.get(R.texture).__webglTexture=G,j.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let J=j.get(R);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};let fg=P.createFramebuffer();this.setRenderTarget=function(R,G=0,J=0){C=R,S=G,E=J;let K=!0,W=null,he=!1,Me=!1;if(R){let Ee=j.get(R);if(Ee.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(P.FRAMEBUFFER,null),K=!1;else if(Ee.__webglFramebuffer===void 0)fe.setupRenderTarget(R);else if(Ee.__hasExternalTextures)fe.rebindTextures(R,j.get(R.texture).__webglTexture,j.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ke=R.depthTexture;if(Ee.__boundDepthTexture!==ke){if(ke!==null&&j.has(ke)&&(R.width!==ke.image.width||R.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(R)}}let Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Me=!0);let He=j.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[G])?W=He[G][J]:W=He[G],he=!0):R.samples>0&&fe.useMultisampledRTT(R)===!1?W=j.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?W=He[J]:W=He,A.copy(R.viewport),U.copy(R.scissor),D=R.scissorTest}else A.copy($).multiplyScalar(k).floor(),U.copy(ie).multiplyScalar(k).floor(),D=re;if(J!==0&&(W=fg),ae.bindFramebuffer(P.FRAMEBUFFER,W)&&K&&ae.drawBuffers(R,W),ae.viewport(A),ae.scissor(U),ae.setScissorTest(D),he){let Ee=j.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,J)}else if(Me){let Ee=G;for(let Ve=0;Ve<R.textures.length;Ve++){let He=j.get(R.textures[Ve]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ve,He.__webglTexture,J,Ee)}}else if(R!==null&&J!==0){let Ee=j.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ee.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(R,G,J,K,W,he,Me,Re=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=j.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee){ae.bindFramebuffer(P.FRAMEBUFFER,Ee);try{let Ve=R.textures[Re],He=Ve.format,ke=Ve.type;if(!me.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-K&&J>=0&&J<=R.height-W&&(R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Re),P.readPixels(G,J,K,W,Ne.convert(He),Ne.convert(ke),he))}finally{let Ve=C!==null?j.get(C).__webglFramebuffer:null;ae.bindFramebuffer(P.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(R,G,J,K,W,he,Me,Re=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=j.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee)if(G>=0&&G<=R.width-K&&J>=0&&J<=R.height-W){ae.bindFramebuffer(P.FRAMEBUFFER,Ee);let Ve=R.textures[Re],He=Ve.format,ke=Ve.type;if(!me.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,je),P.bufferData(P.PIXEL_PACK_BUFFER,he.byteLength,P.STREAM_READ),R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Re),P.readPixels(G,J,K,W,Ne.convert(He),Ne.convert(ke),0);let pt=C!==null?j.get(C).__webglFramebuffer:null;ae.bindFramebuffer(P.FRAMEBUFFER,pt);let Ft=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await sp(P,Ft,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,je),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,he),P.deleteBuffer(je),P.deleteSync(Ft),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,J=0){let K=Math.pow(2,-J),W=Math.floor(R.image.width*K),he=Math.floor(R.image.height*K),Me=G!==null?G.x:0,Re=G!==null?G.y:0;fe.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,J,0,0,Me,Re,W,he),ae.unbindTexture()};let pg=P.createFramebuffer(),mg=P.createFramebuffer();this.copyTextureToTexture=function(R,G,J=null,K=null,W=0,he=null){he===null&&(W!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=W,W=0):he=0);let Me,Re,Ee,Ve,He,ke,je,pt,Ft,wt=R.isCompressedTexture?R.mipmaps[he]:R.image;if(J!==null)Me=J.max.x-J.min.x,Re=J.max.y-J.min.y,Ee=J.isBox3?J.max.z-J.min.z:1,Ve=J.min.x,He=J.min.y,ke=J.isBox3?J.min.z:0;else{let Hn=Math.pow(2,-W);Me=Math.floor(wt.width*Hn),Re=Math.floor(wt.height*Hn),R.isDataArrayTexture?Ee=wt.depth:R.isData3DTexture?Ee=Math.floor(wt.depth*Hn):Ee=1,Ve=0,He=0,ke=0}K!==null?(je=K.x,pt=K.y,Ft=K.z):(je=0,pt=0,Ft=0);let xt=Ne.convert(G.format),Be=Ne.convert(G.type),Pt;G.isData3DTexture?(fe.setTexture3D(G,0),Pt=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(fe.setTexture2DArray(G,0),Pt=P.TEXTURE_2D_ARRAY):(fe.setTexture2D(G,0),Pt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let ot=P.getParameter(P.UNPACK_ROW_LENGTH),An=P.getParameter(P.UNPACK_IMAGE_HEIGHT),gr=P.getParameter(P.UNPACK_SKIP_PIXELS),Cn=P.getParameter(P.UNPACK_SKIP_ROWS),To=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,wt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,wt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ve),P.pixelStorei(P.UNPACK_SKIP_ROWS,He),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ke);let Lt=R.isDataArrayTexture||R.isData3DTexture,Vn=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let Hn=j.get(R),dn=j.get(G),bn=j.get(Hn.__renderTarget),vh=j.get(dn.__renderTarget);ae.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,vh.__webglFramebuffer);for(let Us=0;Us<Ee;Us++)Lt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,j.get(R).__webglTexture,W,ke+Us),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,j.get(G).__webglTexture,he,Ft+Us)),P.blitFramebuffer(Ve,He,Me,Re,je,pt,Me,Re,P.DEPTH_BUFFER_BIT,P.NEAREST);ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||j.has(R)){let Hn=j.get(R),dn=j.get(G);ae.bindFramebuffer(P.READ_FRAMEBUFFER,pg),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,mg);for(let bn=0;bn<Ee;bn++)Lt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Hn.__webglTexture,W,ke+bn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Hn.__webglTexture,W),Vn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dn.__webglTexture,he,Ft+bn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dn.__webglTexture,he),W!==0?P.blitFramebuffer(Ve,He,Me,Re,je,pt,Me,Re,P.COLOR_BUFFER_BIT,P.NEAREST):Vn?P.copyTexSubImage3D(Pt,he,je,pt,Ft+bn,Ve,He,Me,Re):P.copyTexSubImage2D(Pt,he,je,pt,Ve,He,Me,Re);ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Vn?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Pt,he,je,pt,Ft,Me,Re,Ee,xt,Be,wt.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(Pt,he,je,pt,Ft,Me,Re,Ee,xt,wt.data):P.texSubImage3D(Pt,he,je,pt,Ft,Me,Re,Ee,xt,Be,wt):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,he,je,pt,Me,Re,xt,Be,wt.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,he,je,pt,wt.width,wt.height,xt,wt.data):P.texSubImage2D(P.TEXTURE_2D,he,je,pt,Me,Re,xt,Be,wt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ot),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,An),P.pixelStorei(P.UNPACK_SKIP_PIXELS,gr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Cn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,To),he===0&&G.generateMipmaps&&P.generateMipmap(Pt),ae.unbindTexture()},this.initRenderTarget=function(R){j.get(R).__webglFramebuffer===void 0&&fe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?fe.setTextureCube(R,0):R.isData3DTexture?fe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?fe.setTexture2DArray(R,0):fe.setTexture2D(R,0),ae.unbindTexture()},this.resetState=function(){S=0,E=0,C=null,ae.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var{PI:ys,cos:zp,sin:Kr,sqrt:ab,abs:Ul,max:Nl,min:zu}=Math,Gp=n=>zu(1,Nl(0,n)),cb=[.012,.018,.025,.031,.037,.042,.048,.054,.062,.077,.092,.096,.086,.058,.028,.006],lb=[.006,.011,.014,.017,.02,.023,.027,.031,.037,.045,.054,.063,.06,.036,.019,.004];function Vp(n,e){let t=Gp(e)*(n.length-1),i=zu(Math.floor(t),n.length-2),s=t-i;return n[i]+s*(n[i+1]-n[i])}function Bu(n){return{height:Vp(cb,n),width:Vp(lb,n),mid:.007*Kr(n*ys)+.004*n}}function Hp(n,e){let{height:t,width:i,mid:s}=Bu((n+.31)/.81);return i*ab(Nl(0,1-((e-s)/t)**2))}function hb(n,e,t,i){let s=i<0?-1:1;switch(n){case 0:{let{height:r,width:o,mid:a}=Bu(e);return[e*.81-.31,a+r*Kr(2*ys*t),o*zp(2*ys*t)]}case 1:{let r=(t-.5)*2;return[-.271-e*(.221-.069*Ul(r)**3.2),r*(.011+.071*e)+.006*e,.004*Kr(e*ys)*zp(t*ys)]}case 2:case 3:{let r=.004+e*(n===2?.707:.548),{height:o,mid:a}=Bu(r),c=(.034+.035*(1-e))*Kr(ys*(.29+.71*e))**.62;return[-.31+.81*r-t*.125*(1-e)**2,a+(n===2?1:-1)*(.93*o+t*c*(n===2?1:.74)),.004*Kr(ys*(t+e))]}case 4:return[.234-.113*e-.022*t,-.019+(t-.5)*(.018+.054*e)-e*.028,s*(.057+.016*t+.014*e)];case 5:return[.117-.065*e-.029*t*(1-e),-.051-.031*e-.013*t,s*.016];case 6:return[.344+.052*e,.029+.052*t,s*(Hp(.344,.029)-.003)];default:{let r=.501-.079*e,o=.006+(t-.5)*.0035-.0039*Kr(ys*e);return[r,o,s*(Hp(r,o)+.0014)]}}}function Wp(n){let e=n.attributes.position,t=n.attributes.aux,i=new Float32Array(e.count*3),s=1,r=-1;for(let a=0;a<e.count;a++)t.getX(a)===6&&(s=zu(s,Ul(e.getZ(a))),r=Nl(r,Ul(e.getZ(a))));for(let a=0;a<e.count;a++){let c=t.getX(a),l=e.getZ(a),h=c===8?[e.getX(a),e.getY(a),l]:hb(c,t.getY(a),t.getZ(a),l);c===6&&(h[2]+=(l<0?-1:1)*.035*((Ul(l)-s)/Nl(1e-4,r-s)*2-1)),i.set(h,a*3)}let o=new Ut;o.setAttribute("position",new qt(i,3)),o.setIndex(n.index),o.computeVertexNormals(),n.setAttribute("spawn",o.attributes.position),n.setAttribute("spawnNormal",o.attributes.normal)}var vs=(n,e)=>n&&n.grown>n.born?Gp((e-n.born)/(n.grown-n.born)):1;function Fl(n){return n<.19?"\u8179\u4FA7\u8FD8\u6709\u4E00\u5C0F\u56E2\u7425\u73C0\u8272\u7684\u5375\u9EC4\u3002":n<.43?"\u900F\u8FC7\u8EAB\u4F53\uFF0C\u8FD8\u80FD\u770B\u5230\u4E00\u8282\u4E00\u8282\u7684\u808C\u8089\u3002":n<.77?"\u5934\u90E8\u5F00\u59CB\u7740\u8272\uFF0C\u82B1\u7EB9\u6B63\u5411\u5C3E\u90E8\u5C55\u5F00\u3002":n<1?"\u5C3E\u67C4\u53D8\u5F97\u7ED3\u5B9E\uFF0C\u9CCD\u6761\u548C\u82B1\u7EB9\u6E10\u6E10\u6E05\u6670\u3002":"\u4F53\u4FA7\u5DF2\u7ECF\u663E\u51FA\u4ECE\u4EB2\u9C7C\u7EE7\u627F\u7684\u82B1\u7EB9\u3002"}var Xp=`
 attribute vec3 spawn,spawnNormal;
 uniform float fingerling,hatch;
 varying vec3 larva;
 varying float larval,seeds;
`,qp=`
 larval=1.-smoothstep(.046,.982,fingerling);
 seeds=1.-smoothstep(.028,.234,fingerling);
 larva=spawn;
 p=mix(p,spawn,larval);
 baseNormal=mix(baseNormal,spawnNormal,larval);
 if(aux.x==8.){
  vec3 centre=vec3(.115,-.051,0.);
  p=centre+(spawn-centre)*sqrt(seeds);
  p.y+=.018*(1.-seeds);
 }
`,Yp=`
 uniform float fingerling,hatch;
 varying vec3 larva;
 varying float larval,seeds;
 float cell(float d,float w,float softness){
  return 1.-smoothstep(w,w+softness,abs(d));
 }
`,Zp=`
 if(part==8){
  if(seeds<.006)discard;
  // Grainy, warm yolk. A low off-axis highlight follows the camera.
  vec2 grit=larva.xy+vec2(sin(62.*larva.y+37.*larva.z),cos(69.*larva.x-59.*larva.z))*.011;
  float grain=sin(219.*grit.x+cos(66.*grit.y))*cos(194.*grit.y+sin(142.*grit.x));
  float dots=pow(abs(grain),6.);
  float rim=1.-max(.0,n.z);
  c=mix(vec3(.761,.318,.064),vec3(1.,.906,.42),.47+.43*n.y);
  c+=vec3(.30,.19,.06)*dots+.14*rim;
  c+=vec3(.82,.92,.96)*pow(max(0.,dot(n,normalize(vec3(-.32,.37,.88)))),23.);
  alpha=(.74+.16*rim)*smoothstep(0.,.20,seeds);
 }else if(part<6&&fingerling<.999){
  float stain=smoothstep(.176,.91,fingerling-.24*(.14-larva.x));
  float hide=1.-stain;
  float shine=pow(max(.0,dot(n,normalize(vec3(-.22,.51,.83)))),10.);
  float edge=pow(max(0.,1.-n.z),2.);
  vec3 pearl=mix(vec3(.397,.751,.825),vec3(.863,.986,.975),.56+.43*n.y);
  vec3 c0=pearl+.11*shine;
  if(part==0){
   float X=larva.x,Y=larva.y;
   float spine=Y-.0035-.006*cos(5.32*(X-.1));
   float back=1.-smoothstep(.153,.266,X);
   float clear=1.-smoothstep(.004,.024,pixel);
   float soft=.002+.17*pixel;
   // Alternating myotomes bend around the notochord. Dark flecks sit
   // along its upper edge and over the transparent gut.
   float tile=(X+.55*abs(spine)+.011*sin(11.*X))*45.;
   float muscles=(.5+.5*cos(6.283185*tile));
   float line=cell(spine,.0024,soft);
   float flecks=cell(fract((X+.014)*30.)-.5,.061,.15)*cell(spine-.007-.002*cos(X*79.),.001,soft);
   float spots=cell(fract(14.3*X)-.5,.024,.076)*cell(Y+.021+.036*X,.0014,soft);
   float gut=cell(length((larva.xy-vec2(.077,-.024))*vec2(.27,1.)),.014,.011);
   vec3 trunk=mix(vec3(.318,.605,.691),vec3(.995,.827,.465),gut*.75);
   trunk=mix(trunk,pearl,.29+.34*muscles*clear+.19*edge);
   trunk+=vec3(.42,.51,.46)*line+vec3(.26,.28,.31)*shine;
   trunk=mix(trunk,vec3(.051,.104,.169),max(flecks,spots)*.87*clear);
   // Iridescence over the developing gill arch and the upper skull.
   float cc=X-.241+.024*cos(24.*Y);
   vec3 face=mix(pearl,vec3(.985,.579,.283),.49+.23*sin(14.*Y)+.12*look.x);
   face+=vec3(.53,.43,.23)*shine+.14*edge;
   face=mix(face,vec3(.26,.37,.45),.56*cell(cc,.001,soft));
   face+=.24*cell(cc+.006,.0014,soft);
   vec3 skin=mix(face,trunk,back);
   float pigment=smoothstep(.036,.072,Y)*cell(fract((X+.03)*26.)-.5,.107,.21);
   skin=mix(skin,jet,.65*clear*pigment);
   c0=skin*(.88+.17*n.y)+vec3(.22,.27,.26)*edge;
   float veil=.44+.31*edge+.15*shine+.23*gut+.32*line+.24*flecks+.17*spots+.27*(1.-back);
   alpha=mix(alpha,min(1.,veil),hide);
  }else{
   float rays=.5+.5*cos(ribPhase);
   c0=pearl*(.78+.14*rays)+.19*shine;
   alpha=mix(alpha,.078+.122*rays*(1.-ribBlur)+.145*smoothstep(.81,1.,tip)+.073*(1.-tip),hide);
  }
  c=mix(c,c0,hide);
 }
 if(part==6)c=mix(c,c*vec3(.872,.992,1.)+.064,larval);
 alpha*=hatch;
`;var{sin:an,cos:tr,sqrt:ub,pow:_s,PI:mn,abs:Jp,max:da,min:Kp}=Math,jr=mn*2,Nt=[["\u954A\u53E3\u9C7C","Chelmon rostratus","\u94DC\u8272\u7AD6\u5E26\u7A7F\u8FC7\u773C\u775B\uFF0C\u80CC\u9CCD\u4E0A\u8FD8\u85CF\u7740\u4E00\u679A\u5047\u773C\u3002"],["\u84DD\u5012\u540A","Paracanthurus hepatus","\u7559\u610F\u94B4\u84DD\u8272\u7684\u8EAB\u4F53\u3001\u8C03\u8272\u677F\u5F62\u7684\u9ED1\u7EB9\u548C\u660E\u9EC4\u7684\u5C3E\u9CCD\u3002"],["\u773C\u6591\u53CC\u952F\u9C7C","Amphiprion ocellaris","\u4E09\u9053\u767D\u5E26\u914D\u4E0A\u9ED1\u8FB9\u5706\u9CCD\uFF0C\u5E38\u5728\u7901\u533A\u9644\u8FD1\u5C0F\u5E45\u6298\u8FD4\u3002"],["\u89D2\u9570\u9C7C","Zanclus cornutus","\u957F\u957F\u7684\u767D\u8272\u80CC\u9CCD\u50CF\u4E00\u6761\u4E1D\u5E26\uFF0C\u8F6C\u8EAB\u65F6\u4F1A\u987A\u52BF\u5F2F\u66F2\u3002"],["\u9EC4\u9AD8\u9CCD\u523A\u5C3E\u9C7C","Zebrasoma flavescens","\u901A\u4F53\u67E0\u6AAC\u9EC4\uFF0C\u5C3E\u67C4\u4E24\u4FA7\u5404\u6709\u4E00\u679A\u767D\u8272\u5C0F\u68D8\u3002"],["\u4E1D\u5C3E\u62DF\u82B1\u9BA8","Pseudanthias squamipinnis","\u6A59\u7EA2\u8272\u7FA4\u4F53\u5728\u7901\u77F3\u4E0A\u65B9\u5DE1\u6E38\uFF0C\u5C3E\u9CCD\u4E24\u7AEF\u7EC6\u957F\u3002"],["\u9752\u7EFF\u5149\u9CC3\u9C7C","Chromis viridis","\u5C0F\u7FA4\u7A7F\u8FC7\u5149\u675F\u65F6\uFF0C\u9CDE\u7247\u4F1A\u6CDB\u51FA\u94F6\u7EFF\u548C\u6DE1\u84DD\u8272\u3002"],["\u9EC4\u80CC\u6885\u9CB7","Caesio xanthonota","\u80CC\u4E0A\u7684\u9EC4\u8272\u4E00\u76F4\u5EF6\u4F38\u5230\u53C9\u5F62\u5C3E\u9CCD\uFF0C\u5E38\u5728\u5F00\u9614\u6C34\u57DF\u7ED3\u7FA4\u3002"],["\u6D77\u6708\u6C34\u6BCD","Aurelia sp.","\u534A\u900F\u660E\u7684\u4F1E\u4F53\u4E00\u5F20\u4E00\u5408\uFF0C\u4F1E\u4E0B\u6709\u56DB\u679A\u82B1\u74E3\u72B6\u7ED3\u6784\u3002"]],Gu=[.244,.197,.178,.272,.25,.134,.153,.094],jp=[.078,.081,.092,.069,.067,.065,.061,.051],db=[[.268,.062,.033],[.285,.064,.036],[.307,.044,.042],[.247,.074,.034],[.25,.073,.036],[.302,.029,.035],[.316,.029,.038],[.324,.02,.031]],fb=[[.995,.706,.305],[.24,.679,.985],[1,.58,.169],[1,.848,.375],[1,.938,.431],[1,.692,.356],[.573,.976,.906],[.458,.828,.958]].map(n=>new X().fromArray(n)),pb=[[.12,.28,.62,.83,.94,1,.98,.85,.64,.29,.105,.042],[.17,.32,.56,.78,.92,1,.99,.93,.78,.54,.27,.061],[.21,.3,.51,.73,.89,.98,1,.95,.81,.62,.34,.092],[.11,.31,.57,.79,.93,1,.98,.9,.65,.35,.117,.058],[.12,.29,.6,.83,.97,1,.98,.86,.68,.35,.15,.055],[.21,.31,.45,.64,.82,.945,1,.976,.856,.64,.34,.049],[.15,.31,.53,.7,.87,.98,1,.95,.83,.63,.35,.083],[.18,.27,.47,.66,.81,.95,1,.99,.88,.66,.34,.055]],Qp=[-.06,-.028,-.012,-.079,-.055,.011,.012,.006];function $p(n,e){let t=Math.min(.999999,Math.max(0,e))*(n.length-1),i=Math.floor(t),s=t-i,r=n[da(0,i-1)],o=n[i],a=n[i+1],c=n[Kp(i+2,n.length-1)];return o+.5*s*(a-r+s*(2*r-5*o+4*a-c+s*(3*(o-a)+c-r)))}function Vu(n,e){let t=Gu[n]*$p(pb[n],e),i=Qp[n]*_s(da(0,(e-.58)/.42),2.8)+.006*an(mn*e),s=jp[n]*$p([.114,.21,.49,.77,.92,.99,1,.97,.84,.61,.255,.054],e);return[t,i,s]}var Fn=class{constructor(){mt(this,"pos",[]);mt(this,"aux",[]);mt(this,"ix",[]);mt(this,"joins",[])}grid(e,t,i,s,r=!1){let o=this.pos.length/3,a=(c,l)=>{let h=this.pos;Math.abs(h[3*c]-h[3*l])+Math.abs(h[3*c+1]-h[3*l+1])+Math.abs(h[3*c+2]-h[3*l+2])<1e-5&&this.joins.push([c,l])};for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let h=c/e,u=l/t,d=s(h,u);this.pos.push(d[0],d[1],d[2]),this.aux.push(i,d[3]??h,d[4]??u);let m=o+c*(t+1)+l;if(l===t&&a(m,m-t),c===e&&a(m,o+l),c&&l){let x=o+c*(t+1)+l,y=x-t-2,f=x-1,p=x,w=y+1;this.ix.push(...r?[y,p,f,y,w,p]:[y,f,p,y,p,w])}}}finish(){let e=new Ut;e.setAttribute("position",new at(this.pos,3)),e.setAttribute("aux",new at(this.aux,3)),e.setIndex(this.ix),e.computeVertexNormals();let t=e.getAttribute("normal");for(let[i,s]of this.joins){let r=t.getX(i)+t.getX(s),o=t.getY(i)+t.getY(s),a=t.getZ(i)+t.getZ(s),c=Math.hypot(r,o,a);c>.001&&(t.setXYZ(i,r/c,o/c,a/c),t.setXYZ(s,r/c,o/c,a/c))}return e}};function Hu(n,e=!1,t=!1){let i=new Fn,s=n<5,r=e?s?12:8:s?20:11,o=Gu[n],a=jp[n],c=n===0||n===3||n===4;i.grid(e?s?19:12:s?29:16,r,0,(f,p)=>{let w=-.31+.81*f,[v,g,M]=Vu(n,f);return[w,g+v*an(p*jr),M*tr(p*jr)]});let l=[.105,.122,.101,.135,.128,.142,.132,.107],h=[.017,.088,-.044,.079,.027,.12,.094,.083];i.grid(e?4:6,e?s?12:8:s?17:10,1,(f,p)=>{let w=p*2-1,v=Jp(w),g=-.51+h[n]*(1-v*v)+.017*_s(v,10);return n===2&&(g=-.512+.071*_s(v,2.65)),n===5&&(g-=.053*_s(v,6)),[-.257*(1-f)+f*g,w*(.024*(1-f)+l[n]*f)*(1-.11*_s(f,7)),.01*an(f*mn)*tr(p*mn)]});for(let f of[1,-1]){let w=f===1?.84:.68,v=f===1&&n===3;i.grid(e&&!v?s?16:10:s?25:12,e&&!v?3:5,f===1?2:3,(g,M)=>{let S=.075+g*(w-.075),[E,C]=Vu(n,S),b=-.31+.81*S,_=(f>0?[.11,.071,.063,.107,.125,.052,.029,.026]:[.099,.052,.047,.086,.121,.035,.023,.023])[n],A=_s(an(mn*_s(g,.65)),.73),U=(1-g)**2;n===2&&f>0&&(A*=1-.38*Math.exp(-((g-.48)**2)/.004));let D=f===1?.0055*(.5+.5*tr(g*mn*30))*M**3:0,O=C+f*(E*.87+M*(_*A+E*.14+D)),F=b-M*(.09*U+.04*A);if(n===3&&f>0){let N=_s(da(0,1-Jp(g-.612)/.2),3.2);F-=M*.53*N,O+=M*.215*N+M*N*(1-N)*.15+.09*N*an(mn*M)}return[F,O,.007*an(M*mn+g*mn)]})}let[u,d,m]=db[n],x=(f,p)=>{let[w,v,g]=Vu(n,(f+.31)/.81);return g*ub(da(0,1-((p-v)/w)**2))};for(let f of[-1,1]){let p=x(u,d);i.grid(e?4:s?8:5,e?s?10:8:s?14:8,6,(w,v)=>{let g=an(w*mn),M=tr(v*jr)*g,S=an(v*jr)*g;return[u+m*M,d+m*S,f*(p-.002+m*.67*tr(mn*w)),M,S]},f<0),i.grid(8,1,7,(w,v)=>{let g=.502-w*(c?.072:.09),M=Qp[n]+(v-.5)*.005-.007*an(w*mn)+w*.009;return[g,M,f*(x(g,M)+.002)]}),i.grid(e?4:s?9:5,e?5:8,4,(w,v)=>{let g=.171-(.046*(1-w)+.208*w)*(1-.23*(2*v-1)**2)-.033*v,M=-o*.05+(v-.5)*(.034+w*o*.49)-w*o*.34;return[g,M,f*(a*(.966+.39*w)+.025*an(mn*w)+.016*v)]},f<0),i.grid(e?3:6,e?2:3,5,(w,v)=>[.139-w*(n===3?.253:.156)-v*.054*(1-w),-o*(.79+.51*w+.15*v)+w*.014,f*(.023+.029*w)],f<0)}t&&i.grid(11,18,8,(f,p)=>{let w=an(mn*f);return[.115+.126*tr(mn*f),-.051+.061*w*an(jr*p),.055*w*tr(jr*p)]});let y=i.finish();return t&&Wp(y),y.boundingSphere=new ri(new X,.92),y}var mb=`
 attribute vec3 aux;
 uniform vec4 look;
 uniform float phase, power, bend, clockT, gulp, youth, morphSeed, breath;
 varying vec3 A,P,N,S;
 #ifdef FRY
 ${Xp}
 #endif
 void main(){
   vec3 p=position; P=p; A=aux;
   vec3 baseNormal=normal;
   if(aux.x==6.)p.xy+=aux.yz*(.0069*youth);
   // Keep the feeding point and the whole head fixed to the pose.
   p.yz*=1.-.074*youth*(1.-smoothstep(-.24,.16,p.x));
   #ifdef FRY
   ${qp}
   #endif
   // The torso changes depth and height, tapering to the unchanged head.
   // The posed jaw remains on the same trajectory as the server's contact.
   float buildMask=look.z*(1.-smoothstep(.07,.237,position.x));
   vec2 profile=vec2(1.)+buildMask*vec2(.31,.235);
   p.yz*=profile;
   float d=max(0.0,.32-p.x);
   float travel=5.55+.56*morphSeed+.46*youth;
   float phi=phase-d*travel;
   // A turn curves the spine into the bend. Rotate its cross sections
   // on the local tangent, shortening the centreline as the tail sweeps.
   float wave=power*sin(phi)+.285*bend;
   #ifdef FRY
    wave+=.091*larval*sin(phase-7.6*d);
   #endif
   float slope=2.*d*wave-travel*power*d*d*cos(phi);
   float norm=inversesqrt(1.+slope*slope);
   float sweep=travel*d*power;
   p.x+=d*d*d*(.63*wave*wave+.055*sweep*sweep)+p.z*slope*norm;
   p.z=p.z*norm+d*d*wave;
   vec3 n=vec3(baseNormal.x,baseNormal.yz/profile);
   n.xz=vec2(n.x+slope*n.z,n.z-slope*n.x)*norm;
   if(aux.x==0.||aux.x==7.){
    if(aux.x==0.){
     p.z*=1.+.105*breath*(1.-smoothstep(.01,.073,abs(position.x-.162)));
     float lip=smoothstep(.36,.5,p.x);
     p.y-=gulp*lip*.012;p.x+=gulp*lip*.014;
    }else p.y+=(.0028*breath-.012*gulp)*(1.-aux.y);
   }else if(aux.x==4.){
    // Sculling: the leading edge catches water first, the thin trailing
    // membrane folds back later. The inside blade flares to steer.
    float side=sign(position.z),span=aux.y;
    float hinge=clockT*3.62+phase*.41+3.1*morphSeed+aux.z*.76-span*(.78+.58*span);
    float brake=side*bend;
    float stroke=sin(hinge),catchWater=cos(hinge);
    float fan=span*(.039+.033*catchWater)*(.99+.39*brake);
    p.z+=side*fan;
    p.y+=span*(.043*stroke+.013*span*brake+.011*catchWater*(aux.z-.5));
    p.x+=fan*(.44+.18*stroke)+.015*span*span*brake;
    n.x+=side*fan*2.7*n.z;
   }else if(aux.x==1.){
    // The lobes splay on the power stroke, then trail from base to tip.
    float tip=aux.y*aux.y,r=2.*aux.z-1.;
    float flex=phi-aux.y*(.53+.57*r*r);
    float recoil=sin(flex)-sin(phi);
    p.z+=tip*(.061*recoil+.011*r*cos(flex)+.021*bend);
    p.y*=1.+tip*(.066*cos(flex)-.034*abs(bend));
    n.x+=n.z*tip*.27*recoil;
   }else if(aux.x==2.||aux.x==3.){
    float flutter=sin(phase*.68+6.*p.x-.81*aux.z);
    p.z+=aux.z*aux.z*(.022*flutter+.019*bend);
    if(p.y>.34)p.z+=(p.y-.34)*.62*sin(clockT*2.7+7.*p.x);
   }else if(aux.x==5.)p.z+=.018*aux.y*aux.y*sin(phase-.89*aux.y);
   N=normalize(normalMatrix*n);
   S=(modelMatrix*vec4(p,1.)).xyz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,gb=`
 varying vec3 A,P,N,S;
 uniform float clockT, morphSeed, fog, h, daylight, youth, marking, breath;
 uniform vec3 youngTint;
 uniform vec4 look;
 uniform float patina;
 uniform vec2 gaze;
 uniform int kind;
 #ifdef FRY
 ${Yp}
 #endif
 float stripe(float x,float a,float w){return 1.-smoothstep(w-.005,w+.005,abs(x-a));}
 float mark(float v,float edge){return smoothstep(edge-.006,edge+.006,v);}
 float disk(vec2 p,float rad){return 1.-smoothstep(rad-.003,rad+.003,length(p));}
 vec3 jet=vec3(.035,.048,.088),milk=vec3(1.,.99,.92),sun=vec3(1.,.82,.046);
 void main(){
   int k=kind; float x=P.x,y=P.y/h,u=A.y,v=A.z; int part=int(A.x+.5);
   vec3 n=normalize(N);if(n.z<0.)n=-n;
   vec3 col=milk;float alpha=1.; bool body=part==0;
   float trait=marking-.5;
   float pigmentLoad=look.y;
   // Keep the white lateral bands, false eyes, and contrasting fin edges.
   // Stripe width and scale spacing can vary independently of stripe shape.
   float pixel=fwidth(P.x)+fwidth(P.y);
   // Filter fin rays by their projected spacing, including edge-on turns.
   // Evaluate derivatives before diverging into the body and fin branches.
   bool fan=part==1||part==4||part==5;
   float tip=fan?u:v;
   float ribPhase=(fan?v:u)*(part==1?63.:fan?42.:118.)+tip*2.7;
   float ribBlur=smoothstep(1.28,3.36,fwidth(ribPhase));
   float rim=smoothstep(.935,.995,v);
   if(k==0){
    col=mix(vec3(.94,.977,.947),vec3(.99,.71,.13),smoothstep(.64,1.29,y)*.53);
    float ax=x-y*(.036+.033*trait)-.028*y*y;
    float z=min(min(abs(ax-.275)-.031,abs(ax-.095)-.052),min(abs(ax+.108)-.063,abs(x+.274)-.018))-.009*trait-.035*pigmentLoad;
    col=mix(col,vec3(.40,.176,.066),1.-smoothstep(.001,.010,z));
    col=mix(col,vec3(1.,.61,.073),1.-smoothstep(-.013,.0002,z));
    if(part==1)col=mix(vec3(.998,.89,.43),milk,u*.9);
    if(part==2||part==3)col=mix(col,sun,.37);
    vec2 dotpos=P.xy-vec2(-.143+.018*trait,.196);col=mix(col,milk,disk(dotpos,.052+.009*trait));col=mix(col,jet,disk(dotpos,.042+.009*trait));
   }else if(k==1){
    col=mix(vec3(.086,.20,.89),vec3(.01,.74,1.),clamp(.25-.46*y,0.,1.));
    float line=.27+(.39+.08*trait)*cos(5.*(x-.07-.024*trait));
    float b=mark(y,line-.75+1.47*x-.23*pigmentLoad)*(1.-mark(y,line+.22+.115*pigmentLoad))*(1.-mark(x,.28));
    b=max(b,(1.-mark(x,.01))*(1.-mark(y,.29+2.6*x))*mark(y,-.15+1.1*x));
    float oval=length((P.xy-vec2(.055+.027*trait,.046))*vec2(4.92,15.88+1.38*trait));
    col=mix(col,vec3(.029,.034,.125),b*(1.-(1.-mark(oval,.84-.26*pigmentLoad))*mark(x,-.12)));
    if(part==1||x<-.28)col=mix(sun,jet,smoothstep(.28,.42,abs(v-.5))*float(part==1));
    if(part==2||part==3)col=mix(vec3(.025,.047,.153),vec3(.043,.48,1.),rim);
   }else if(k==2){
    col=mix(vec3(1.,.285,.031),vec3(1.,.69,.067),clamp(-y*.41+.28,0.,1.));
    float ax=x+(.052+.028*trait)*y*y;
    float d=min(abs(ax-.211)-.043,min(abs(x+.045+.019*trait+(.038+.025*trait)*cos(y*3.22))-.05,abs(x+.261)-.025));
    d+=.005*youth-.009*trait-.035*pigmentLoad;
    col=mix(col,jet,1.-smoothstep(.004,.017,d));
    col=mix(col,milk,1.-smoothstep(-.007,.004,d));
    if(part==1||part==2||part==3||part==4||part==5){
     float z=part==1||part==4?u:v;
     col=mix(vec3(1.,.394,.027),jet,smoothstep(.65,.78,z));
     col=mix(col,milk,smoothstep(.925,1.,z));
    }
   }else if(k==3){
    float ax=x+(.033+.036*trait)*y-.06*y*y;
    col=mix(milk,vec3(1.,.775,.045),mark(-ax,.018));
    col=mix(col,jet,max(stripe(ax,.161,.108-.011*trait+.046*pigmentLoad),stripe(x-.029*y,-.204,.066+.014*trait+.037*pigmentLoad)));
    if(y>1.03)col=mix(col,milk,smoothstep(1.03,1.27,y));
    if(part==1)col=mix(jet,milk,smoothstep(.855,.99,u));
    float snout=mark(x,.341-.026*y)*(1.-mark(y,.086-1.89*(x-.346)));
    col=mix(col,mix(vec3(1.,.62,.025),jet,mark(x,.444-.036*y)),snout);
    if(part==5)col=jet;
   }else if(k==4){
    col=mix(vec3(1.,.64,.012),vec3(1.,.96,.08),smoothstep(-.98,.75,y));
    col=mix(col,vec3(1.,.983,.75),(.39+.18*trait)*stripe(y+.107*trait*x,-.056,.04+.042*pigmentLoad));
    col=mix(col,milk,disk(vec2(P.x+.207,P.y*4.),.033+.019*pigmentLoad));
    if(part==1)col=sun;
   }else if(k==5){
    col=mix(vec3(1.,.23,.27),vec3(1.,.674,.06),morphSeed);
    col=mix(col,vec3(1.,.835,.45),(1.-smoothstep(-1.1,.1,y))*.63);
    col=mix(col,vec3(.94,.19,.58),stripe(y,.24+(x-.29)*(2.59+.68*trait),.079+.021*trait+.081*pigmentLoad)*mark(x,.09));
    if(part==1||part==2)col=mix(vec3(1.,.185,.32),sun,morphSeed*.74);
   }else if(k==6){
    col=mix(vec3(.41,.81,1.),vec3(.025,.82,.66),.5+.45*y);
    col=mix(col,vec3(.77,1.,.78),.45*morphSeed+.24*cos((5.+3.7*pigmentLoad)*y+.78*trait));
    if(part>0)col=mix(col,vec3(.32,.63,.83),.32);
   }else{
    col=mix(vec3(.905,1.,.985),vec3(.13,.525,.85),smoothstep(-.88,.83,y));
    col=mix(col,vec3(1.,.818,.17),mark(y,.39+.094*trait-.84*x-.26*pigmentLoad));
    if(part==1)col=vec3(1.,.864,.315);
   }
   if(youth>.001&&part<6){
    float pigment=max(col.r,max(col.g,col.b))-min(col.r,min(col.g,col.b));
    vec3 tint=((k==1||k==7)&&col.r>.9)?sun:youngTint;
    col=mix(col,tint,youth*pigment*.61);
    col=mix(col,vec3(.819,.941,1.),youth*(body?.068:.15));
   }
   if(part<6){
    // Warm or cool the chromatic areas without dyeing milk-white stripes
    // or the eye masks. Blue fish shift from turquoise to deep periwinkle.
    float vivid=max(col.r,max(col.g,col.b))-min(col.r,min(col.g,col.b));
    vec3 warm=vec3(.10,-.37,-.085),cool=vec3(-.055,.21,.315);
    if(k==1||k==6||k==7){
     if(col.b>col.r){
      warm=vec3(.59,-.24,.084);cool=vec3(-.12,.47,-.095);
     }
    }else if(k==4)cool=vec3(-.23,.08,.27);
    col+=vivid*(max(0.,look.x)*warm+max(0.,-look.x)*cool);
    if(look.w>.5){
     // Mother-of-pearl is strongest near the shoulder and turns rose at
     // glancing angles. Centre and edges still retain species markings.
     float nacre=clamp(.39+(.34*n.y-.28*n.x)+.26*abs(y),0.,1.);
     vec3 opal=mix(vec3(.45,.96,.99),vec3(1.,.70,.91),nacre);
     float dark=smoothstep(.19,.58,max(col.r,max(col.g,col.b)));
     col=mix(col,opal,.74*dark*(body?.98:.81));
     col+=dark*vec3(.145,.109,.065)*(1.-smoothstep(.08,.58,abs(y-.19+.43*x)));
    }
   }
   if(body){
    // The broad sheen follows the curved flank and rolls past the
    // lateral line as the fish banks through the overhead light.
    float flash=1.-smoothstep(.035,.62,abs(n.x+.19-.52*x-.12*y));
    flash*=1.-smoothstep(.09,.72,abs(n.y-.23));
    vec3 pearl=mix(vec3(.22,.67,.96),vec3(.93,1.,.74),smoothstep(-.08,.64,n.y));
    col+=pearl*flash*(k==6?.16:.078);
    float detail=1.-smoothstep(.009,.023,pixel);
    if(x>.12&&x<.31){
     float cheek=x-.218+.009*breath+.066*cos(y*2.76);
     float band=.006+.31*pixel;
     float edge=(1.-smoothstep(.27,.72,abs(y)))*(.007/band);
     col*=1.-.30*edge*(1.-smoothstep(0.,band,abs(cheek)));
     col+=vec3(.16,.181,.184)*edge*(1.-smoothstep(0.,band,abs(cheek+.012)));
    }
    if(detail>.0){
     // Overlapping rows follow the lateral line. Shade their recessed
     // lips and roll the fine reflection across the exposed arcs.
     vec2 scales=vec2((x+.019*y*y)*27.,(P.y+.30*x*x)*(k<5?37.:43.))*(1.+.44*pigmentLoad);
     scales.x+=mod(floor(scales.y),2.)*.5;
     vec2 tile=fract(scales)-.5;
     float arc=tile.x-.91*tile.y*tile.y;
     float shadow=1.-smoothstep(.035,.16,abs(arc+.31));
     float sheen=1.-smoothstep(.02,.15,abs(arc+.153+.088*n.x));
     float strength=detail*(1.-.48*youth)*(1.-smoothstep(.04,.234,x))*(1.-smoothstep(.65,1.02,abs(y)));
     strength*=1.-smoothstep(.28,.5,abs(tile.y));
     col+=strength*(sheen*(.10+.23*flash)*pearl-.122*shadow*col);
    }
   }
   if(part>=1&&part<=5){
    float t=tip;
    if(part==4&&k!=2)col=mix(col,k==1?sun:vec3(.985,.801,.353),.4);
    float rib=.3125;
    if(ribBlur<1.){
     float ray=.5+.5*cos(ribPhase);
     rib=mix(ray*ray*ray,.3125,ribBlur);
    }
    float lip=smoothstep(.84,1.,t);
    col=col*(.864+.254*rib)+.04*t+lip*vec3(.073,.135,.134);
    if(part==4)alpha=.46+.34*rib+.14*(1.-t);
    else alpha=clamp((k>=5?.52:.69)+.23*rib+.19*(1.-t)-.12*lip,.25,1.);
    if(k==2&&part!=4)alpha=max(alpha,.86);
    if(k==3&&part==2)alpha=.97;
    alpha*=1.-youth*(.15+.31*smoothstep(.04,.91,t))*(1.-.39*rib);
    col+=vec3(.066,.114,.135)*lip*(1.-abs(n.z));
    col+=look.w*lip*vec3(.26,.19,.07);
    n=normalize(vec3(.04,.15*sign(y),.96)+n*.29);
   }
   float light=.70+.37*max(0.,dot(n,normalize(vec3(-.32,.78,.55))))+.083*clamp(y,-1.,1.);
   vec3 c=col*light;
   c=mix(c,c*vec3(.58,.91,1.)+vec3(.026,.095,.137),.32*(1.-smoothstep(-.98,-.17,y)));
   if(body){
    c+=vec3(.26,.33,.4)*pow(max(0.,dot(n,normalize(vec3(-.21,.63,.85)))),28.);
    c+=vec3(.077,.16,.21)*pow(1.-abs(n.z),2.);
   }
   float d=sin(.042*S.x+.053*S.y+clockT*1.48)+sin(.08*S.x-.025*S.y-clockT*.85)+.56*sin(.017*S.x+.094*S.y-clockT*1.37);
   c+=vec3(1.,1.,.81)*(.025+.16*pow(1.-min(1.,abs(d*.8)),5.))*smoothstep(-.46,.96,y);
   if(part==6){
    vec2 eye=A.yz;
    vec2 pupil=eye-gaze;
    float r=length(eye),p=length(pupil);
    vec3 iris=mix(vec3(.989,.602,.19),vec3(.805,.92,.717),.44+.31*sin(morphSeed*9.+trait));
    c=mix(vec3(.009,.019,.042),iris,smoothstep(.485,.58,p-.038*youth));
    c=mix(c,jet,smoothstep(.75,.932,r));
    c+=vec3(.12,.24,.31)*smoothstep(.01,.54,v)*(1.-smoothstep(.63,.96,r));
    c+=vec3(.99)*(1.-smoothstep(.096,.216,length(eye-vec2(.246,.28)-.26*gaze)));
    c+=vec3(.43,.59,.69)*(1.-smoothstep(.025,.10,length(eye+vec2(.241,.187))));
    c+=vec3(.103,.184,.211)*smoothstep(.84,.998,dot(n,vec3(-.247,.382,.89)));
   }
   if(part==7)c=jet;
   if(part<6)c=mix(c,vec3(dot(c,vec3(.27,.57,.16))),.21*patina)*(1.-.069*patina);
   #ifdef FRY
   ${Zp}
   #endif
   c=mix(c,vec3(.029,.50,.695)+vec3(0.,.09,0.)*(S.y/900.),fog);
   gl_FragColor=vec4(c*vec3(daylight,daylight*.8+.2,daylight*.44+.56),alpha);
 }`,em=1;function tm(n){Number.isFinite(n)&&n>0&&(em=n)}var xb=[],yb=[],vb=[];function fa(n,e,t){let i=n?.obj?.material?.uniforms;if(!i?.look||!e)return;let s=e.genes;s?i.look.value.set(s.hue-.5,s.density-.5,s.build-.5,Number(s.rare)):i.look.value.set(0,0,0,0),e.marking!=null&&(i.marking.value=e.marking,i.morphSeed.value=e.marking);let{elder:r,end:o}=e;i.patina.value=t!=null&&r!=null&&o!=null&&o>r?da(0,Kp(1,(t-r)/(o-r))):0}function Qr(n,e,t){let i=n.growing?vb[n.k]??=Hu(n.k,!1,!0):xb[n.k]??=Hu(n.k),s=n.L>1&&!n.growing?yb[n.k]??=Hu(n.k,!0):i,r={gaze:{value:new Je},gulp:{value:0},phase:{value:0},power:{value:.18},bend:{value:0},clockT:e,daylight:t,kind:{value:n.k},morphSeed:{value:n.seed},fog:{value:0},h:{value:Gu[n.k]},look:{value:new ct(0,0,0,0)},patina:{value:0},breath:{value:0},youth:{value:0},marking:{value:n.seed},youngTint:{value:fb[n.k]}};n.growing&&Object.assign(r,{fingerling:{value:0},hatch:{value:1}});let o=new Qe({defines:n.growing?{FRY:1}:{},vertexShader:mb,fragmentShader:gb,uniforms:r,side:Et,transparent:!0,depthWrite:!0});o.forceSinglePass=!0;let a=new ut(i,o);fa({obj:a},n);let c=-1;return{obj:a,pose(l,h,u,d,m,x,y,f){let p=e.value-c,w=n.growing||c<0||p<0||p>.5?1:1-Math.exp(-p*13.5),v=Math.tanh(y*.58),g=.095+Math.min(.17,f/n.L*.22);w===1?(r.bend.value=v,r.power.value=g):(r.bend.value+=w*(v-r.bend.value),r.power.value+=w*(g-r.power.value)),c=e.value,a.position.set(l,900-h,u),a.rotation.set(-.217*r.bend.value,-d,-m,"YZX"),a.scale.setScalar(n.L*(1+u*85e-5));let M=a.scale.x*em;M<102?a.geometry=s:M>126&&(a.geometry=i);let S=e.value+r.morphSeed.value*47;r.gaze.value.set(.057+.095*Math.tanh(3*an(S*.96)+an(S*2.41))+.039*v,.084*an(S*1.52)-.072*m-.036*r.gulp.value),r.phase.value=x,r.breath.value=an(e.value*3.34+x*.34+r.morphSeed.value*5),r.fog.value=Math.min(.81,Math.max(.015,(118-u)*.00194)),a.renderOrder=600+Math.round(u)}}}var nm=["hue","density","build","bold","curiosity","activity","aggression"],_b=n=>Math.max(0,Math.min(1,n));function bb(n){let e=(Math.imul(n,2654435761)^1919247718)>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function im(n,e,t){let i=bb(n),s={};for(let r of nm){let o=.18+.64*i(),a=o*e[r]+(1-o)*t[r],c=(i()+i()-1)*(i()<.075?.32:.105);s[r]=_b(a+c)}return s.rare=i()<[.0125,.27,.61][Number(e.rare)+Number(t.rare)],s}function eo(n){return n?[n.rare?"\u73CD\u73E0\u5F02\u8272":n.hue<.36?"\u51B7\u8272\u8C03":n.hue>.64?"\u6696\u8272\u8C03":"\u81EA\u7136\u8272",n.density<.36?"\u758F\u7EB9":n.density>.64?"\u5BC6\u7EB9":"\u4E2D\u7EB9",n.build<.36?"\u4FEE\u957F":n.build>.64?"\u5706\u6DA6":"\u5300\u79F0"].join(" \xB7 "):""}function pa(n,e,t){if(!n||!e||!t)return"";let i=[];n.rare&&i.push(e.rare||t.rare?"\u4E0E\u4EB2\u9C7C\u540C\u4E3A\u73CD\u73E0\u5F02\u8272":"\u51FA\u73B0\u53CC\u4EB2\u672A\u663E\u73B0\u7684\u73CD\u73E0\u5F02\u8272");let s=["\u4F53\u8272","\u82B1\u7EB9","\u4F53\u578B","\u80C6\u91CF","\u597D\u5947\u5FC3","\u6D3B\u8DC3\u5EA6","\u9886\u5730\u6027"],r=nm.map((o,a)=>{let c=Math.abs(n[o]-e[o]),l=Math.abs(n[o]-t[o]),h=n[o]>Math.max(e[o],t[o])+.085||n[o]<Math.min(e[o],t[o])-.085;return{score:h?1+Math.min(c,l):Math.abs(c-l),text:s[a]+(h?"\u8D85\u51FA\u53CC\u4EB2\u8303\u56F4":c<l?"\u66F4\u50CF\u6BCD\u9C7C":"\u66F4\u50CF\u7236\u9C7C")}});for(let{score:o,text:a}of r.sort((c,l)=>l.score-c.score)){if(i.length>=2||o<.055)break;i.push(a)}return i.join("\uFF0C")||"\u5404\u9879\u7279\u5F81\u63A5\u8FD1\u53CC\u4EB2"}var Kt=n=>Math.min(1,Math.max(0,n)),Zi=(n,e,t,i)=>n+(e-n)*-Math.expm1(-t*i),Mb={forage:.59,hunters:.4,recyclers:.42,refuge:.35,hunt:0,recycle:0,production:0,competition:0,balance:.88};var cT=Object.keys(Mb),Sb=12e3;var wb=["algae","phyto","zoo","prey","waste"],Tb={algae:46e-5,phyto:36e-5,zoo:36e-5,prey:49e-5,waste:.0011};function Wu(){return{algae:0,phyto:0,zoo:0,prey:0,waste:0}}function sm(n,e,t){let i=Wu(),s=0,r=0;for(let o of wb){let a=n[o],c=e[o]*Tb[o];if(!c)continue;let l=c/t/(a+.045),h=a/(a+(o==="waste"?.032:.139)),u=l/(2.6+l),d=Math.min(a/c,h*(1-.31*u));n[o]=Math.max(0,a-d*c),i[o]=d,s+=c*u,r+=c}return n.web.competition=Zi(n.web.competition,r?s/r:0,32,t),i}function rm(n,e,t){let i=n.web,s=n.habitat,r=1-s.flow,o=Kt(.4*n.quality+.6*n.oxygen);i.refuge=Kt(.44*s.grass+.36*s.coral+.12*s.film+.08*r);let a=e*(.84+.36*s.flow+.82*Math.max(0,.77-n.quality)),c=n.waste*-Math.expm1(-(1.13+n.oxygen*(1.48+4.25*i.recyclers))*t);n.waste-=Math.min(n.waste,c+n.waste*a*t*.77);let l=Math.min(.14*(1-i.recyclers),.113*c),h=.14*i.recyclers*(.32+.46*(1-o))*t;i.recyclers=Kt(i.recyclers+(l-h)/.14),i.recyclers=Zi(i.recyclers,.32,.26*a,t),i.recycle=Kt(c/(t*.56)),n.nutrients=Kt(n.nutrients+.72*c+.55*h);let u=n.light*n.nutrients/(.18+n.nutrients)*t,d=4.6*u*n.algae*(1-n.algae),m=9.3*u*n.phyto*(1-n.phyto),x=Math.min(1,n.nutrients/Math.max(1e-20,d+m)),y=d*x,f=m*x;n.nutrients=Kt(n.nutrients-y-f),i.production=Kt((y+f)/(t*1.62));let p=Math.min(n.phyto,.94*n.zoo*n.phyto*t),w=Math.min(n.zoo,.31*n.prey*n.zoo*t),v=Math.min(n.waste,.48*n.prey*n.waste*t),g=(.16*n.algae+.22*n.phyto+.16*n.zoo+.093*n.prey)*t;n.algae=Kt(n.algae+y-.16*n.algae*t),n.phyto=Kt(n.phyto+f-.22*n.phyto*t-p),n.zoo=Kt(n.zoo+.61*p-.16*n.zoo*t-w),n.prey=Kt(n.prey+.6*w+.56*v-.093*n.prey*t),n.waste=Kt(n.waste-v+.53*g+.19*(p+w+v)+.28*h),n.algae=Zi(n.algae,.55,.32*a,t),n.phyto=Zi(n.phyto,.53,.66*a,t),n.zoo=Zi(n.zoo,.57,.85*a,t),n.prey=Zi(n.prey,.54,.38*a,t),n.nutrients=Zi(n.nutrients,.44,1.04*a,t)}function om(n,e,t,i){let s=n.web,r=Kt(.42*n.quality+.58*n.oxygen),o=(.33+.67*Math.sqrt(n.light))*(1-.72*s.refuge)*(.48+.52*r),a=Math.min(s.forage,.88*o*s.hunters*s.forage*e),c=a/e;s.hunt=Kt(c/.18);let l=a*Sb,h=s.pending+l,u=Math.floor(h);s.pending=h-u,u&&(s.captures+=u,s.lastCatch=n.lastUpdate+t*(1-s.pending/l));let d=.59*i*(1-s.forage)*r,m=.49*(.62*a)*(1-s.hunters)*r,x=.62*s.forage*(.057+.16*(1-r))*e,y=.35*s.hunters*(.096+.18*(1-r))*e;s.forage=Kt(s.forage-a+(d-x)/.62),s.hunters=Kt(s.hunters+(m-y)/.35);let f=.15+.46*n.habitat.flow;s.forage=Zi(s.forage,.62+.14*s.refuge,f,e),s.hunters=Zi(s.hunters,.35,.58*f,e),n.waste=Kt(n.waste+.25*(i-d+.62*a-m)+.51*(x+y))}function am(n){let e=n.web,t=Math.min(1,e.forage/.36,e.hunters/.25,e.recyclers/.21,n.zoo/.25,n.prey/.27,n.phyto/.3,n.algae/.35);e.balance=Kt(.4*n.quality+.27*n.oxygen+.21*t+.12*(1-e.competition))}var bs=n=>Math.min(1,Math.max(0,n));function cm(n){let e=bs(n);return e*e*(3-2*e)}var lm=n=>Math.floor((n+28800)/86400)*86400-28800;function Jt(n){return new Date((n+28800)*1e3).toISOString().slice(11,16)}function Eb(n){let e=lm(n),t=new Date((e+28800)*1e3).getUTCFullYear(),i=Date.UTC(t,0,1)/1e3,s=Math.PI/180,r=2*Math.PI*(e+28800-i)/(Date.UTC(t+1,0,1)/1e3-i),{sin:o,cos:a,tan:c,acos:l}=Math,h=229.18*(75e-6+.001868*a(r)-.032077*o(r)-.014615*a(2*r)-.040849*o(2*r)),u=.006918-.399912*a(r)+.070257*o(r)-.006758*a(2*r)+907e-6*o(2*r)-.002697*a(3*r)+.00148*o(3*r),d=l(a(90.833*s)/(a(31.221*s)*a(u))-c(31.221*s)*c(u))/s*240,m=e+28800+(720-4*121.545-h)*60;return{date:e,rise:Math.round(m-d),set:Math.round(m+d)}}function Ab(n){return n===0?"\u6674":n===1?"\u5C11\u4E91":n===2?"\u591A\u4E91":n===3?"\u9634":n===45||n===48?"\u96FE":n>=95?"\u96F7\u96E8":n===85||n===86?"\u9635\u96EA":n>=80&&n<=82?"\u9635\u96E8":n>=71&&n<=77?"\u96EA":[56,57,66,67].includes(n)?"\u51BB\u96E8":n>=51&&n<=55?"\u6BDB\u6BDB\u96E8":n===61||n===63||n===65?n===61?"\u5C0F\u96E8":n===63?"\u4E2D\u96E8":"\u5927\u96E8":"\u5929\u6C14\u53D8\u5316\u4E2D"}function to(n,e,t=!1){let i=e?.days.find(A=>A.date===lm(n)),{rise:s,set:r}=i||Eb(n),o=n<(s+r)/2,a=(o?n-s:r-n)/60,c=1-cm((a+38)/48),l=cm((a+5)/70),h=(1-c)*(1-l),d=[(1-c)*l,o?0:h,c,o?h:0],m=bs(Math.sin(Math.PI*bs((n-s)/(r-s)))),x=bs((n-s)/(r-s)),y=e?n-e.weather.observed:1/0,f=e&&y>=-300&&y<=7200?e.weather:null,p=f?t||y>2100||n-e.fetched>1500?"cached":"fresh":"offline",w=f?.code??-1,v=w>=71&&w<=77||w===85||w===86,g=w>=51&&w<=67||w>=80&&w<=82||w>=95,M=f?bs(Math.sqrt(f.rain/1.65)+(g?.19:v?.1:0)):0,S=f?bs(f.cloud/100):0,E=f?bs(f.wind/12):0,C=w===45||w===48?1:v?.47:0,b=f?Ab(w):null,_=c>.56?"\u591C\u95F4":h>.32?o?"\u6668\u66E6":"\u66AE\u8272":"\u767D\u5929";return{now:n,location:"\u4E0A\u6D77 \xB7 \u6D66\u4E1C",zone:"Asia/Shanghai",rise:s,set:r,estimated:!i,mix:d,stage:_,height:m,x,status:p,weather:f?{...f,name:b}:null,cloud:S,wind:E,rain:M,fog:C,rest:bs(c+.27*h+.11*S+.065*M)}}var Xu=n=>Math.max(0,Math.min(1,n));function hm(n,e,t){let i=n.habitat,s=n.lastUpdate+t*.5,r=(h,u,d)=>h+(Xu(u)-h)*-Math.expm1(-t/(86400*d)),o=.43+.24*Math.sin(s*2*Math.PI/44714);i.flow=r(i.flow,o+.32*Xu(e),.004);let a=Xu(1.25*Math.min(n.quality,n.oxygen+.12)-.24),c=n.nutrients/(.12+n.nutrients),l=Math.sqrt(n.light);i.plankton=r(i.plankton,.54*n.phyto+.36*n.zoo+.16*i.flow,.11),i.film=r(i.film,n.algae*(.27+.6*l+.33*c)+n.waste*.32-i.flow*.11,.74),i.grass=r(i.grass,a*(.26+c*(.26+1.52*l)),1.65),i.coral=r(i.coral,a*(.39+.44*l+.34*i.plankton+.14*i.flow-.31*Math.max(0,i.film-.57)),3.8)}var Cb=[["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,1],["\u6742\u98DF","\u85FB\u7C7B\u3001\u6D6E\u6E38\u52A8\u7269","algae","zoo",.7,1],["\u6742\u98DF","\u6D6E\u6E38\u52A8\u7269\u3001\u85FB\u7C7B","zoo","algae",.72,1.08],["\u6742\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u85FB\u7C7B","prey","algae",.61,.98],["\u8349\u98DF","\u7901\u9762\u85FB\u7C7B","algae","algae",1,1.04],["\u8089\u98DF","\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.12],["\u6742\u98DF","\u6D6E\u6E38\u52A8\u7269\u3001\u6D6E\u6E38\u690D\u7269","zoo","phyto",.8,1.13],["\u8089\u98DF","\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.12],["\u6EE4\u98DF","\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,.68],["\u8349\u98DF","\u6D77\u85FB\u4E0E\u6D77\u8349","algae","algae",1,.72],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,.87],["\u8089\u98DF","\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.18],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,.89,!0],["\u6742\u98DF","\u5C0F\u578B\u5E95\u6816\u52A8\u7269\u3001\u788E\u5C51","prey","waste",.67,.92],["\u8150\u98DF","\u6709\u673A\u788E\u5C51\u3001\u85FB\u7C7B","waste","algae",.76,.83,!0],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u788E\u5C51","prey","waste",.85,.57,!0],["\u6DF7\u5408\u8425\u517B","\u5171\u751F\u85FB\u4F9B\u80FD\u3001\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,.48],["\u6444\u98DF","\u6D6E\u6E38\u690D\u7269\u3001\u6D6E\u6E38\u52A8\u7269","phyto","zoo",.85,.46,!0]],{max:kn,min:ma,abs:yT,exp:Rb,sin:um,PI:dm}=Math,bt=n=>ma(1,kn(0,n)),pm=n=>Number.isFinite(n)&&n>=0;var Ib=n=>Number.isSafeInteger(n)&&n>=0;function Pb(n){let e=bt(n.height??1-(n.rest??0)),t=(n.mix?.[0]??e)+.23*((n.mix?.[1]??0)+(n.mix?.[3]??0));return bt((.72*e+.28*t)*(1-.39*bt(n.cloud??0)-.14*bt(n.rain??0)-.09*bt(n.fog??0)))}function mm(n){n.quality=bt(1-.65*n.waste-.44*kn(0,n.nutrients-.53)-.12*kn(0,n.phyto-.78)-.78*kn(0,.81-n.oxygen)),am(n)}var fm=n=>.063+.022*(1-n.activity);function gm(n,e){if(!Ib(e))throw Error("invalid pellet count");let t=n.eco;t.uneaten+=e,t.waste=bt(t.waste+e*.0052),mm(t)}function no(n,e,t,i){return n+(e-n)*(1-Rb(-t*i))}function Lb(n){return bt(kn((.79-n.quality)/.32,(.71-n.oxygen)/.19,(n.waste-.28)/.49))}function xm(n,e,t){let i=n.eco,s=t/86400,r=i.lastUpdate+t*.5,o=i.light=Pb(e),a=bt(e.mix?.[2]??e.rest??1-o),c=.84+.16*um(r*2*dm/44714);rm(i,c,s);let l=Wu(),h=0,u=0,d=0;for(let M of n.life?.young??[])r<M.born||r>=M.depart||(d+=.14+.86*bt((r-M.born)/(M.mature-M.born)));u+=d,l.zoo=s*d*10.5,l.phyto=s*d*3.5;let m=i.web.forage*(.48+.52*Math.sqrt(o))*s;l.zoo+=m*420,l.phyto+=m*310;let x=[];for(let M of n.animals){let S=i.fish[M.id],[,,E,C,b,_,A]=Cb[M.k],U=A?a:1-a,D=(.52+.48*U)*(.76+.48*S.activity),O=_*(.49+.55*D);u+=D,S.ageDays+=s;let F=M.k===16?.78*o:0;S.hunger=bt(S.hunger+kn(0,O-F)*s);let N=um(r%3600*2*dm/3600+M.seed*42+M.id*.94),L=bt((S.hunger-.265+.025*S.curiosity)*4.6),k=bt((N+.22)*1.52+.55*L),V=bt(.135+.76*k+.35*kn(0,S.hunger-.56)),Y=bt((S.hunger-.6)/.22),$=.34+.66*kn(U,.78*Y),ie=s*_*3.65*L*V*$/fm(S),re=ie*b,Te=ie-re;l[E]+=re,l[C]+=Te,x.push({p:S,a:E,b:C,first:re,second:Te,motion:D,foraging:L>.23&&V>.58&&(U>.4||S.hunger>.63)})}let y=sm(i,l,s),f=d*s*(y.zoo*10.5+y.phyto*3.5);i.waste=bt(i.waste+f*14e-5),om(i,s,t,m*(y.zoo*420+y.phyto*310)*36e-5);for(let{p:M,a:S,b:E,first:C,second:b,foraging:_,motion:A}of x){let U=y[S]*C+y[E]*b,D=U*fm(M);M.hunger=bt(M.hunger-D),M.foraging=U>0&&_,h+=U,M.natural+=U;let O=ma(i.oxygen+.08,i.quality+.11,1),F=bt((M.hunger-.48)*1.88),N=bt(1.02-.128*A-.51*F-.54*(1-O));M.energy=bt(no(M.energy,N,5.8,s)+.32*D);let L=.65*F+.51*kn(0,.64-M.energy)+.76*kn(0,.83-i.quality)+.56*kn(0,.73-i.oxygen);M.health=bt(no(M.health,bt(.987-L),L>.2?1.48:.87,s));let k=.86+.26*bt(.622+.93*(.384-M.hunger)-.73*(1-M.health));M.mass=kn(.86,ma(1.12,no(M.mass,k,.39,s)))}i.natural+=h,i.waste=bt(i.waste+h*14e-5);let p=Lb(i);p>0&&(i.waste*=Math.exp(-3.5*p*s),i.nutrients=no(i.nutrients,.4,1.9*p,s),i.oxygen=no(i.oxygen,.91,14*p,s));let w=.846+.03*(e.wind??0)+.021*c,v=.032*o*i.habitat.grass-.014*i.web.recycle-.008*(i.web.forage+i.web.hunters),g=w+v+.143*o*(i.algae+i.phyto)-.41*i.waste-.042*(1-o)*(i.algae+i.phyto)-.021*u/48;i.oxygen=bt(no(i.oxygen,bt(g),10.4,s)),mm(i),hm(i,e.wind??0,t),i.day+=s,i.lastUpdate+=t}function qu(n,e,t=15){if(!pm(t))throw Error("invalid ecology duration");if(t>86400)return Db(n,n.eco.lastUpdate+t);for(let i=t;i>0;i-=300)xm(n,e,ma(i,300))}function Db(n,e,t){let i=n.eco;if(!pm(e)||e>253402300799)throw Error("invalid ecology clock");if(e<=i.lastUpdate)return;let s=kn(0,e-i.lastUpdate-30*86400);if(s){i.day+=s/86400,i.lastUpdate+=s;for(let r of n.animals)i.fish[r.id].ageDays+=s/86400;t?.(i.lastUpdate)}for(;e-i.lastUpdate>1e-6;){let r=ma(300,e-i.lastUpdate);xm(n,to(i.lastUpdate+r/2,null),r),t?.()}i.lastUpdate=e}function ym(n,e){let t=()=>{let{eco:c,animals:l}=structuredClone(n);return{version:5,tick:0,animals:l,eco:c,life:{young:c.life.young}}},i=t(),s=t(),r=[];e==="grass"&&(s.eco.habitat.grass*=.4);let o=c=>[c.quality,c.oxygen,c.waste,c.phyto,c.web.refuge,c.web.forage,c.web.captures-a],a=i.eco.web.captures;for(let c=0;c<=864&&(c%36===0&&r.push({t:c/12,a:o(i.eco),b:o(s.eco)}),c!==864);c++){let l=to(i.eco.lastUpdate+150,null);e==="waste"&&c%288===0&&gm(s,24),qu(i,l,300),qu(s,e==="cloud"?{...l,cloud:1}:l,300)}return r}var kl=n=>document.getElementById(n),vm=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0"),Yu=n=>new Date((n+28800)*1e3).toISOString().slice(0,16).replace("T"," "),Ol=n=>(n*100).toFixed(1)+"%",ga=n=>"fish:"+n;function et(n,e="",t=""){let i=document.createElement(n);return i.className=t,i.textContent=e,i}function io(n,e,t=""){let i=et("button",n,t);return i.onclick=e,i}function Ms(...n){let e=et("div","","brRow");return e.append(...n),e}function _m(n,e,t,i){let s=document.createElement("select");s.setAttribute("aria-label",i);for(let[r,o]of n)s.add(new Option(o,String(r)));return s.value=String(e),s.onchange=()=>t(s.value),s}function bm({water:n,animals:e,portrait:t,go:i,showNest:s,wake:r,notify:o}){let a=kl("soundings"),c=kl("brBody"),l=0,h=new Set,u=()=>{a.close(),r()};kl("brExit").onclick=u,a.onclose=()=>{l++,r()},a.onclick=S=>{S.target===a&&u()};function d(S){return l++,kl("brTitle").textContent=S,c.replaceChildren(),c.scrollTop=0,a.open||a.showModal(),l}async function m(S,E){let C=d("\u8DE8\u7A9D\u65CF\u8C31");c.append(et("p","\u6B63\u5728\u7FFB\u5F00\u5BB6\u65CF\u8BB0\u5F55\u2026"));let b=async N=>{let L=await fetch(N,{cache:"no-store"});if(!L.ok)throw Error();return L.json()},_,A;try{[_,A]=await Promise.all([b("./lineage"),location.pathname.startsWith("/apps/")?b("/api/island").catch(()=>null):null])}catch{C===l&&c.replaceChildren(et("p","\u672A\u8BFB\u5230\u65CF\u8C31\uFF0C\u539F\u6709\u76F8\u518C\u4ECD\u53EF\u4F7F\u7528\u3002"),io("\u91CD\u65B0\u8BFB\u53D6",()=>m(S,E)));return}if(C!==l)return;let U=new Map(_.members.map(N=>[N.uid,N])),D=N=>[N.name||(N.k===2?"\u5C0F\u4E11\u9C7C":Nt[N.k][0]),vm(N.uid)].join(" "),O=_.members.sort((N,L)=>L.nest-N.nest||N.uid-L.uid);h=new Set(A?.personal.following.filter(N=>N.app==="tide").map(N=>N.target)||[]);let F=N=>{let L=U.get(N);if(!L){c.replaceChildren(et("p","\u6CA1\u6709\u627E\u5230\u8FD9\u6761\u9C7C\u7684\u8BB0\u5F55\u3002"),io("\u67E5\u770B\u6700\u8FD1\u4E00\u7A9D",()=>m()));return}c.replaceChildren(),c.append(_m(O.map(Z=>[Z.uid,D(Z)+" \xB7 "+Z.stage]),N,Z=>F(+Z),"\u9009\u62E9\u9C7C\u7684\u7EC8\u8EAB\u7F16\u53F7"));let k=O.filter(Z=>Z.nest&&Z.nest===L.nest&&Z.uid!==N),V=O.filter(Z=>Z.parents.includes(N)),Y=L.parents.map(Z=>U.get(Z)).filter(Boolean);function $(Z,xe,ze=!1){let P=ze?et("div","","brFish focal"):io("",()=>F(Z.uid),"brFish"),Le=new Image;return Le.alt="",Le.src=t(Z),P.append(Le,et("small",xe+" \xB7 "+Z.sex),et("b",D(Z)),et("small","\u7B2C "+Z.generation+" \u4EE3 \xB7 "+Z.stage)),P}Y.length&&c.append(Ms(...Y.map(Z=>$(Z,Z.sex==="\u96CC"?"\u6BCD\u9C7C":"\u7236\u9C7C"))),et("div","","twig"));let ie=$(L,L.nest?"\u7B2C "+L.nest+" \u7A9D":"\u5BB6\u65CF\u8D77\u70B9",!0);c.append(Ms(ie,...k.map(Z=>$(Z,"\u540C\u7A9D"))));let re=io("",async()=>{let Z=!h.has(ga(N));re.disabled=!0;try{if(!(await fetch("/api/island/personal",{method:"POST",headers:{"Content-Type":"application/json","X-Portal":"1"},body:JSON.stringify({op:"follow",app:"tide",target:ga(N),on:Z})})).ok)throw Error();Z?h.add(ga(N)):h.delete(ga(N))}catch{re.textContent="\u540C\u6B65\u5931\u8D25\uFF0C\u91CD\u8BD5";return}finally{re.disabled=!1}Te()},"brHot");function Te(){let Z=h.has(ga(N));re.textContent=Z?"\u5DF2\u5173\u6CE8 \xB7 \u53D6\u6D88":"\u5173\u6CE8 "+vm(N),re.setAttribute("aria-pressed",String(Z))}Te();let ge=Ms();A?.personal&&ge.append(re);let z=n().life;if((Object.keys(z.fish).find(Z=>z.fish[Z].uid===N)||z.young.some(Z=>Z.id===N))&&ge.append(io("\u5728\u6D45\u6E7E\u8DDF\u968F",()=>{u(),i(N)})),L.nest&&[...z.young,...z.archive].some(Z=>Z.nest===L.nest)&&ge.append(io("\u770B\u8FD9\u4E00\u7A9D",()=>{u(),s(L.nest)})),c.append(ge),V.length){c.append(et("h3","\u4E0B\u4E00\u4EE3 \xB7 "+V.length+" \u5C3E"));for(let Z of new Set(V.map(xe=>xe.nest)))c.append(Ms(...V.filter(xe=>xe.nest===Z).map(xe=>$(xe,"\u7B2C "+xe.nest+" \u7A9D"))))}let te=L.genes;if(te){c.append(et("h3","\u82B1\u7EB9\u4E0E\u6027\u683C"),et("p",eo(te)));for(let[Z,xe]of[["bold","\u5927\u80C6"],["curiosity","\u597D\u5947"],["activity","\u6D3B\u8DC3"],["aggression","\u597D\u6597"]]){let ze=et("span","","brScale"),P=et("i");P.style.width=Ol(te[Z]),ze.append(P);for(let Le of Y)if(Le.genes){let we=et("b");we.style.left=Ol(Le.genes[Z]),we.style.background=Le.sex==="\u96CC"?"#ffbe89":"#bcdbff",ze.append(we)}c.append(Ms(et("small",xe),ze,et("small",Math.round(te[Z]*100)+" / 100")))}Y.length===2&&c.append(et("p","\u6A59\u70B9\u4E3A\u6BCD\u9C7C\uFF0C\u84DD\u70B9\u4E3A\u7236\u9C7C\u3002"+pa(te,Y[0].genes,Y[1].genes)))}c.append(et("h3","\u751F\u5E73\u8BB0\u5F55"));let ye=_.history.filter(Z=>Z.uid===N);for(let Z of ye)c.append(Ms(et("small",Yu(Z.at)),et("b",(Z.nest?"\u7B2C "+Z.nest+" \u7A9D \xB7 ":"")+Z.action)));ye.length||c.append(et("p","\u5C1A\u65E0\u7E41\u80B2\u6216\u8FC1\u5F99\u8BB0\u5F55\u3002")),c.scrollTop=0};F(S??(E?O.find(N=>N.nest===E)?.uid||0:O[0]?.uid))}function x(){d("\u5E73\u884C\u6D45\u6E7E");let S=structuredClone({eco:n(),animals:e()}),E="grass",C=24,b,_=et("section"),A=document.createElement("input"),U=F=>{E=F,b=ym(S,E),O()},D=_m([["grass","\u6D77\u8349\u4E30\u5EA6\u964D\u4F4E\u516D\u6210"],["waste","\u6BCF\u5929\u591A\u51FA 24 \u7C92\u6B8B\u9975"],["cloud","\u8FDE\u7EED\u4E09\u5929\u9634\u4E91\u8986\u76D6"]],E,U,"\u6539\u53D8\u5B9E\u9A8C\u7EC4\u6761\u4EF6");A.type="range",A.min="0",A.max="24",A.value="24",A.setAttribute("aria-label","\u6BCF\u6B65\u4E09\u5C0F\u65F6"),A.oninput=()=>{C=+A.value,O()},c.append(et("p",Yu(S.eco.lastUpdate)+" \xB7 \u4ECE\u5F53\u524D\u6C34\u4F53\u590D\u5236\u4E24\u4EFD\uFF0C\u6309\u76F8\u540C\u7684\u592A\u9633\u9AD8\u5EA6\u63A8\u6F14\u4E09\u5929\u3002\u53EA\u6539\u53D8\u53F3\u7EC4\u7684\u4E00\u4E2A\u6761\u4EF6\u3002"),D,A,_,et("p","\u91C7\u7528\u6D45\u6E7E\u751F\u6001\u6A21\u578B\uFF0C\u56FA\u5B9A\u8D77\u59CB\u9C7C\u7FA4\u4E0E\u80B2\u5E7C\u540D\u5355\uFF0C\u4E0D\u5199\u56DE\u539F\u7F38\u3002\u6355\u98DF\u5C3E\u6570\u7531\u6A21\u578B\u4E2D\u7684\u751F\u7269\u91CF\u6298\u7B97\u3002"));function O(){let{a:F,b:N,t:L}=b[C];_.replaceChildren(Ms(et("b",L+" \u5C0F\u65F6"),et("small","\u5BF9\u7167\u7EC4"),et("small","\u5B9E\u9A8C\u7EC4"))),["\u6C34\u8D28","\u6EB6\u6C27","\u5E9F\u7269","\u6D6E\u6E38\u690D\u7269","\u8349\u7901\u5E87\u62A4","\u9975\u9C7C\u4E30\u5EA6","\u65B0\u589E\u6355\u98DF"].forEach((k,V)=>{let Y=re=>V===6?re+" \u5C3E":Ol(re),$=Ms(et("span",k),et("span",Y(F[V])),et("span",Y(N[V]))),ie=Math.max(1,F[V],N[V]);for(let re=1;re<=2;re++)$.children[re].style.setProperty("--len",Ol((re===1?F[V]:N[V])/ie));_.append($)})}U(E)}let y=0,f=!1,p="",w=()=>{try{return JSON.parse(localStorage.getItem("reef-notes-24")||"[]")}catch{return[]}};function v(S){Date.now()-y>18e3&&!f&&(p=S)}function g(S){if(!p||f||a.open)return;let E=p;p="",f=!0,y=Date.now();try{let C=document.createElement("canvas"),b=Math.min(1,800/Math.max(S.width,S.height));C.width=S.width*b,C.height=S.height*b,C.getContext("2d").drawImage(S,0,0,C.width,C.height);let _=C.toDataURL("image/jpeg",.79),A=[{title:E,at:y/1e3,data:_},...w()].slice(0,10);for(;A.length;)try{localStorage.setItem("reef-notes-24",JSON.stringify(A));break}catch{A.pop()}}catch{}finally{f=!1}}function M(){d("\u6C34\u4E0B\u7559\u5F71");let S=w();c.append(et("p","\u89C2\u8D4F\u65F6\u81EA\u52A8\u8BB0\u5F55\u7ED3\u5BF9\u3001\u5B75\u5316\u3001\u62A4\u5375\u548C\u8FFD\u9010\u53D1\u751F\u65F6\u7684\u955C\u5934\u3002\u672C\u673A\u6700\u591A\u4FDD\u7559\u6700\u8FD1 10 \u5F20\uFF0C\u70B9\u7167\u7247\u53EF\u4FDD\u5B58\u3002")),S.length||c.append(et("p","\u8FD8\u6CA1\u6709\u81EA\u52A8\u7559\u5F71\u3002\u4E5F\u53EF\u4EE5\u7528\u6D45\u6E7E\u53F3\u4E0A\u89D2\u7684\u76F8\u673A\u624B\u52A8\u62CD\u7167\u3002"));for(let E of S){if(!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(E.data))continue;let C=document.createElement("a"),b=new Image;b.src=E.data,b.alt=E.title,C.href=E.data,C.download="\u6D45\u6E7E-"+Math.floor(E.at)+".jpg",C.append(b,et("small",Yu(E.at)+" \xB7 "+E.title)),c.append(C)}}return{family:m,compare:x,request:v,capture:g,gallery:M}}var IT=Number.isSafeInteger;var Mm=n=>Math.max(n.mother.generation,n.father.generation)+1;var Ub=3600,ir=24*Ub;var Sm=[[473,663,54,8,25,12],[1142,649,42,9,28,14],[320,590,36,7,20,9],[1003,704,60,8,26,13],[1240,590,48,9,27,12],[550,690,30,6,18,8],[437,639,45,6,16,8],[1083,680,33,7,19,10]];var Zu=n=>{let e=1e4*Math.sin(n*7.81+1.3);return e-Math.floor(e)};function Nb(n,e,t,i){let s=t+Sm[n][4]*ir+Math.round((i-.5)*ir);return{sex:e,born:t,mature:s,elder:t+Math.round((216+138*i)*ir),marking:i}}function Fb(n,e){return{mother:e.kin?.mother.marking??n.fish[e.mother].marking,father:e.kin?.father.marking??n.fish[e.father].marking,variation:e.variation}}function kb(n,e){let{mother:t,father:i,variation:s}=Fb(n,e);return .4*(t+i)+.2*s}function wm(n,e){let{k:t,x:i,y:s,mother:r,father:o,paired:a,laid:c,hatch:l,count:h}=e,u=[];for(let d=0;d<e.count;d++){let m=1e3+(e.id-1)*2+d,x=Zu(m),y=structuredClone(e.kin),f=Mm(y),p=kb(n,{mother:r,father:o,variation:x,kin:y}),w=Nb(t,Zu(m+19)<.5?"\u96CC":"\u96C4",l,p),v=l+Sm[t][3]*ir+Math.round((p-.5)*ir),g=w.mature+ir+Math.round(Zu(m+31)*ir),M=im(m,y.mother.genes,y.father.genes);u.push({id:m,kin:y,genes:M,generation:f,nest:e.id,k:t,x:i,y:s,mother:r,father:o,...w,grown:v,depart:g,variation:x,paired:a,laid:c,count:h})}return u}var GT=Number.isSafeInteger;function xa(n){let e=[...n.young,...n.archive||[]].sort((i,s)=>i.id-s.id);return[...new Set([...n.nests.map(i=>i.id),...e.map(i=>i.nest)])].sort((i,s)=>s-i).map(i=>{let s=n.nests.find(a=>a.id===i),r=e.filter(a=>a.nest===i),o=s||r[0];return{id:i,nest:s,kids:r,mother:o.mother,father:o.father,k:o.k}})}function Ju(n,e){let t=xa(n).find(h=>h.id===e);if(!t)return null;let{nest:i,kids:s}=t,r=s[0];if(i?i.laid>n.now:!r?.laid||r.count!==s.length)return null;let o=i?{...i}:{id:e,k:r.k,x:r.x,y:r.y,mother:r.mother,father:r.father,laid:r.laid,paired:r.paired,hatch:r.born,count:s.length},a=i?wm(n,i):s.map(h=>({...h})),c=i?o.hatch+12:Math.min(n.now,...a.map(h=>h.depart)),l=c-o.hatch>120?31:10+Math.min(12,c-o.hatch);return{nest:o,young:a,preview:!!i,until:c,length:l}}var Tm=n=>Math.min(1,Math.max(0,n));function Em(n,e){let{laid:t,hatch:i}=n.nest,s=Math.min(n.length,Math.max(0,e)),r=s<8?t+(i-t-2)*s/8:s<=22?i+(s-10):i+12+(n.until-i-12)*Tm((s-22)/9),o=Tm((r-t)/(i-t)),a=s<8?o<.4?"\u5375\u9EC4\u521D\u73B0":o<.8?"\u80DA\u80CE\u663E\u5F62":"\u5373\u5C06\u7834\u58F3":s<10?"\u5373\u5C06\u7834\u58F3":s<14?"\u7834\u58F3\u800C\u51FA":s<=22?"\u521D\u6B21\u6E38\u52A8":r>=n.young[0].mature?"\u957F\u6210\u6210\u9C7C":r>=n.young[0].grown?"\u5E7C\u9C7C\u6210\u957F":"\u4ED4\u9C7C\u6210\u957F";return{at:r,phase:a,progress:o,elapsed:s}}var{sin:Ht,cos:ya,sqrt:Ob,abs:Bb,max:Ku,min:Am,PI:At}=Math,so=[.021,.027,.04,.059,.08,.098,.112,.119,.117,.102,.084,.061,.039,.021,.006];function ju(n){let e=Am(.999999,Ku(0,n))*(so.length-1),t=Math.floor(e),i=e-t,[s,r,o,a]=[so[Ku(0,t-1)],so[t],so[t+1],so[Am(so.length-1,t+2)]],c=r+.5*i*(o-s+i*(2*s-5*r+4*o-a+i*(3*(r-o)+a-s)));return{h:c,w:c*(.432+.227*n),c:.013*Ht(At*n)+.005*n*n}}var $u=(n,e)=>{let{h:t,c:i,w:s}=ju((n+.318)/.818);return s*Ob(Ku(0,1-((e-i)/t)**2))};function zb(){let n=new Fn;n.grid(29,16,0,(e,t)=>{let{c:i,h:s,w:r}=ju(e),o=t*2*At;return[-.318+e*.818,i+Ht(o)*s,ya(o)*r]}),n.grid(7,22,1,(e,t)=>{let i=t*2-1,s=Bb(i),r=.084+.122*s**1.35-.019*s**12;return[-.297-e*r-.011*Ht(At*e),.021*i*(1-e)+e*i*(.154+.007*i)+.009*Ht(At*e)*i,.006*i*Ht(At*e)]});for(let[e,t,i,s]of[[.45,.726,.082,2],[.066,.468,.056,3],[.076,.437,.046,4]]){let r=s===4?-1:1;n.grid(15,5,s,(o,a)=>{let c=e+o*(t-e),{h:l,c:h}=ju(c),u=Ht(At*o)**.61*(.5+.78*o**3+.12*ya(2*At*o)),d=a*(.026+.065*(1-o)+.025*Ht(At*o));return[-.318+.818*c-d,h+r*(l*(.88+.135*a)+i*u*a+.0018*a*ya(At*o*18)),.004*Ht(At*a+At*o)]})}for(let e of[-1,1]){n.grid(10,8,5,(r,o)=>{let a=.197-.205*r-.021*o-.024*Ht(At*r),c=-.007+(.024+.045*Ht(At*r))*(o-.5)*(1-r**3)-.019*r-.02*Ht(r*At);return[a,c,e*(.069+.019*r+.025*Ht(At*r))]},e<0),n.grid(5,4,6,(r,o)=>[.133-r*.116-o*(1-r)*.05,-.089-r*.048-.011*Ht(At*r)*(1-o),e*(.012+.027*r)],e<0);let t=.352,i=.033,s=.0325;n.grid(8,16,7,(r,o)=>{let a=ya(o*2*At)*Ht(r*At),c=Ht(o*2*At)*Ht(r*At);return[t+a*s,i+c*s,e*($u(t,i)-.002+.022*ya(At*r)),a,c]},e<0),n.grid(10,2,8,(r,o)=>{let a=.501-.094*r,c=.003+.003*r-.007*Ht(At*r)+(.003+.004*Ht(At*r))*(o-.5);return[a,c,e*(.0015+$u(a,c))]},e<0),n.grid(10,5,9,(r,o)=>{let a=.246-.026*Ht(r*At)+o*.052,c=.07-r*.14;return[a,c,e*($u(a,c)+(.006-.005*o)*Ht(At*r))]},e<0)}return n.finish()}var Vb=`
 attribute vec3 aux;
 attribute vec4 pose,swim;
 uniform float gape;
 varying vec3 a,n,p,world;
 varying float gold,clock,effort;
 void main(){
  p=position; a=aux;
  gold=swim.z;
  float yaw=swim.x,beat=swim.y,tilt=pose.w;
  clock=beat;effort=swim.w;
  float H=.72+.28*gold;
  vec3 v=position,nn=normal;
  v.y*=H;nn.y/=H;
  if(a.x==7.){
   v.xy+=a.yz*vec2(.006*(1.-gold),.010*(1.-gold));
  }
  if(a.x==5.){
   float swing=.55*beat+2.1*gold-.77*a.y-.51*a.z;
   v.z+=sign(v.z)*a.y*(.046+.039*cos(swing));
   v.y+=.032*a.y*sin(swing);
   v.x+=a.y*.029*cos(swing);
  }
  if(a.x==9.||a.x==8.)v.z+=.0036*(1.-a.z)*sign(v.z)*sin(beat*.5);
  // The two lips pivot in opposite directions around the mouth corner.
  // The mouth strip becomes an open wedge only during contact.
  float strike=gold*gape;
  float jaws=smoothstep(.405,.499,v.x);
  if(a.x==8.){
   v.y+=(.043*(a.z-.5)-.006)*strike*jaws-.002*(1.-a.y)*sin(.5*beat);
   v.z+=.0035*sign(v.z)*strike*jaws;
   v.x+=.005*jaws*strike;
  }else if(a.x==0.){
   v.y+=jaws*strike*(-.029+.047*smoothstep(-.006,.015,v.y));
  }
  if(a.x>1.5&&a.x<4.5)v.z+=.013*a.z*sin(beat*.84+v.x*7.);
  float d=max(.0,.31-v.x);
  float wave=beat-6.5*d,amp=.103+.08*(1.-gold)+.141*effort;
  float side=amp*sin(wave),slope=d*(2.*side-6.5*amp*d*cos(wave));
  float norm=inversesqrt(1.+slope*slope);
  v.x+=d*d*d*(.70*side*side+2.3*d*d*amp*amp)+v.z*slope*norm;
  v.z=v.z*norm+side*d*d;
  nn.xz=vec2(nn.x+slope*nn.z,nn.z-slope*nn.x)*norm;
  if(a.x==1.){
   float flex=a.y*(.5+.8*pow(abs(2.*a.z-1.),2.));
   v.z+=.047*a.y*a.y*(sin(wave-flex)-sin(wave));
   v.y*=1.+.064*a.y*cos(wave-flex);
  }
  float bank=.086*sin(beat*.46)+.26*sin(yaw);
  mat2 b=mat2(cos(bank),sin(bank),-sin(bank),cos(bank));
  mat2 turn=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
  mat2 up=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
  v.yz=b*v.yz;nn.yz=b*nn.yz;
  v.xy=up*v.xy;nn.xy=up*nn.xy;
  v.xz=turn*v.xz;nn.xz=turn*nn.xz;
  n=normalize(normalMatrix*nn);
  float depth=mix(47.+mod(float(gl_InstanceID)*11.,47.),96.,gold);
  world=vec3(pose.x,900.-pose.y,depth)+v*abs(pose.z)*2.;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
 }`,Hb=`
 varying vec3 a,n,p,world;
 varying float gold,clock,effort;
 uniform float light,time;
 float line(float d,float r,float aa){
  return 1.-smoothstep(max(0.,r-aa),r+aa,abs(d));
 }
 void main(){
  vec3 N=normalize(n);
  if(N.z<0.)N=-N;
  int part=int(a.x+.5);
  float x=p.x,y=p.y;
  float px=clamp(fwidth(x)+fwidth(y),.0004,.12);
  float detail=1.-smoothstep(.009,.035,px);
  float dist=abs(y),u=a.y,v=a.z;
  bool fan=part==1||part==5||part==6;
  float rays=(fan?v:u)*(part==1?106.:fan?45.:58.)+3.*(fan?u:v);
  float ribs=mix(.5+.5*cos(rays),.5,smoothstep(1.23,3.31,fwidth(rays)));
  vec3 ink=vec3(.019,.060,.115),amber=vec3(1.,.697,.111),silver=vec3(.846,.959,.983);
  float alpha=1.;
  float flare=pow(max(0.,dot(N,normalize(vec3(-.28,.47,.87)))),19.);
  float flash=pow(max(0.,dot(N,normalize(vec3(.22,.014,.96)))),9.);
  vec3 c;
  if(part==0||part==9){
   // A narrow line of gold follows the shoulder and descends at the tail.
   float lateral=y-.021+.101*(x-.121)*(x-.121);
   vec3 back=mix(vec3(.013,.395,.54),vec3(.015,.156,.326),gold);
   vec3 iridescence=mix(vec3(.016,.597,.81),vec3(.13,.884,.845),.55-.45*cos(9.*x+N.x*5.+.18*clock));
   float gloss=pow(.5+.5*sin(13.*x+N.x*3.4+clock*.2),5.);
   c=mix(vec3(.66,.776,.852),silver,smoothstep(-.092,-.032,y));
   c=mix(c,iridescence,smoothstep(-.048,.016,lateral)*(.66+.25*gloss));
   c=mix(c,back,smoothstep(-.002,.042,lateral));
   float flank=line(lateral,.012+.004*gold,.003+px*.38);
   c=mix(c,mix(silver,mix(vec3(.986,.736,.164),vec3(1.,.986,.674),gloss),gold),flank*(1.-smoothstep(.237,.347,x)));
   c+=vec3(.47,.73,.72)*line(lateral-.017,.0025,px*.24)*detail;
   float marks=cos(77.*(x+.039*cos(25.*y)));
   c+=vec3(.132,.43,.48)*smoothstep(.65,1.,marks)*detail*smoothstep(.019,.074,lateral)*.77*(1.-smoothstep(.115,.24,x));
   // Scalloped rows, a dark lip, and a second line of tiny moving glints.
   vec2 cells=vec2((x+.77*y*y)*39.,(lateral-.107*x*x)*57.);
   cells.x+=.5*mod(floor(cells.y),2.);
   vec2 scale=fract(cells)-.5;
   float arc=scale.x-.91*scale.y*scale.y;
   float weight=detail*(1.-smoothstep(.18,.235,x))*(1.-smoothstep(.28,.50,abs(scale.y)));
   c*=1.-.203*weight*line(arc+.30,.06,.095);
   c+=vec3(.70,.93,1.)*(.083+.22*flash+.21*gloss)*weight*line(arc+.115,.071,.133);
   if(x>.19){
    float cheek=x-.244+.026*cos(22.*y);
    c+=vec3(.67,.91,1.)*line(cheek-.008,.003,.003+px*.31)*.28;
    c=mix(c,ink,line(cheek,.003,.003+px*.39)*.67*(1.-smoothstep(.041,.075,abs(y))));
    c*=1.-.52*line(length(p.xy-vec2(.417,.032)),.004,.002+px*.6);
    c+=vec3(.21,.29,.29)*line(length((p.xy-vec2(.311,-.026))*vec2(.67,1.)),.025,.034)*flash;
   }
   c*=.71+.29*N.z+.14*N.y;
   c+=vec3(.92,.98,1.)*(.32*flare+.067*flash+.15*pow(1.-N.z,2.));
  }else if(part<=6){
   float tip=fan?u:v;
   float fade=tip*tip;
   vec3 blue=vec3(.074,.56,.66);
   float hot=part==1?.99:part==5?.46:part==2?.057:.23;
   c=mix(blue,amber,hot*(.19+.81*gold));
   if(part==1){
    float edge=smoothstep(.77,.98,abs(2.*v-1.));
    c=mix(c,vec3(1.,.46,.03),.66*edge);
    c+=vec3(.66,.51,.24)*smoothstep(.92,1.,abs(2.*v-1.));
    c=mix(c,vec3(1.,.87,.41),smoothstep(.64,.99,u)*.41);
   }else if(part==2||part==3)c=mix(c,ink,.39+.21*v);
   else c=mix(c,silver,.36*u);
   c=(.82+.28*ribs)*c+vec3(.19,.215,.17)*smoothstep(.88,1.,tip);
   alpha=part==1?.88+.1*ribs-.096*fade:.67+.21*ribs-.37*fade;
   if(part==5)alpha*=.72;
  }else if(part==7){
   vec2 q=a.yz;
   vec2 eye=q-vec2(.092+.061*sin(.21*clock),.053*cos(.19*clock));
   float r=length(q),aa=min(.2,px*8.);
   c=mix(ink,mix(amber,silver,.33+.21*q.y),smoothstep(.48-aa,.61+aa,length(eye)));
   c=mix(c,ink,smoothstep(.78-aa,.955+aa,r));
   c+=vec3(.12,.25,.32)*smoothstep(.17,.54,v);
   c+=vec3(1.)*line(length(eye-vec2(.20,.26)),.145,.056+aa);
   c+=vec3(.44,.66,.62)*line(length(eye+vec2(.267,.235)),.064,.036+aa);
  }else{
   vec3 lip=mix(vec3(.36,.69,.73),silver,smoothstep(.81,1.,v));
   c=mix(ink,vec3(.15,.109,.117),.63*(1.-u));
   c=mix(c,lip,smoothstep(.29,.46,abs(v-.47))*.79);
   c+=vec3(.12,.21,.21)*smoothstep(.89,1.,u);
  }
  if(part<7||part==9){
   float caustic=sin(.056*world.x+.036*world.y+time*1.31)+sin(.078*world.x-.086*world.y-time*.95);
   c+=vec3(.9,1.,.85)*.12*pow(max(.0,1.-abs(caustic)),4.)*smoothstep(-.03,.11,y);
  }
  vec3 night=vec3(.23+.77*light,.39+.61*light,.68+.32*light);
  c=mix(c,vec3(.059,.545,.733),.032+.095*(1.-gold));
  gl_FragColor=vec4(c*night,alpha);
 }`;function Bl(n,e){let t=zb(),i=new sa;for(let[c,l]of Object.entries(t.attributes))i.setAttribute(c,l);i.setIndex(t.index);let s=new wn(new Float32Array(e*4),4),r=new wn(new Float32Array(e*4),4);i.setAttribute("pose",s.setUsage(Js)),i.setAttribute("swim",r.setUsage(Js));let o={light:n,time:{value:0},gape:{value:0}},a=new ut(i,new Qe({uniforms:o,vertexShader:Vb,fragmentShader:Hb,transparent:!0,depthWrite:!0,side:Et}));return a.material.forceSinglePass=!0,a.frustumCulled=!1,a.renderOrder=4,i.instanceCount=0,{school:a,mesh:i,coords:s,swim:r,uniforms:o}}function Gb(n,e){let t=e.web;return!!n&&t.since===n.since&&t.captures>n.captures&&t.lastCatch<=e.lastUpdate&&e.lastUpdate-t.lastCatch<=20}var{min:Rm,max:Hl,sin:Ct,cos:cn,PI:Ji,atan2:Wb,hypot:Cm,tanh:zl}=Math,ed=n=>Rm(1,Hl(0,n)),Gt=n=>{let e=ed(n);return e*e*(3-2*e)},vi=(n,e,t)=>n+(e-n)*t,Vl=(n,e,t,i,s)=>{let r=ed(s);return vi(n,e,Gt(r))+r*(r-1)*((r-1)*t+r*i)},Qu=n=>275*Ct(.064*n+1.4),_i=2.48;function td(n,e,t,i,s,r,o){let a=Rm(16,Math.round((6+i*10)*[.46,.76,1][r])),c=n*.091,l=808+159*Ct(c)+56*cn(.204*n),h=295+44*cn(.176*n)+17*Ct(.47*n),u=14.47*cn(c)-11.42*Ct(.204*n),d=-7.74*Ct(.176*n)+7.99*cn(.47*n),m=1-Gt((e-4.9)/4.1),x=Gt(e/.78)*m,y=0,f=0,p=0;for(let Y=0;Y<a;Y++){let $=Y*2.39996,ie=Math.sqrt(Y),re=ie*29*Ct($+.24*Ct(n+$))+9*Ct(n*.84+$),Te=ie*12*cn($+.16*Ct(.79*n+$))+6*cn(.93*n+$),ge=e-1.71-.0043*(t*re+68)-.09*Ct($),z=Gt((ge+.07)/.78),q=z*(1-Gt((ge-.73)/3.6)),te=n-e+2,Z=ie*12*cn($+.16*Ct(.79*te+$))+6*cn(.93*te+$)>0?1:-1,xe=33+21*cn($)+ie*6,ze=Gt((ge+.19)/.95)*(1-Gt((ge-1.08)/3.84)),P=re+ze*t*(39+xe*.76),Le=Te+q*(Te*.55+Z*xe)+Z*8.4*Ct(z*Ji),we=11+2.7*Ct($),me=Math.acos(zl((u+2.1*cn(n+$))/6.2)),ae=-.24*zl(d*.11)+.14*Ct(n*.93+$);if(Y===0){if(P=vi(-57,-t*(62-5*Gt((e-2.19)/.37)),x),Le=8+2.9*Ct(n*.87)*(1-x),we*=1-Gt((e-_i+.036)/.116)+Gt((e-8)/3),we<=.45)continue;me=vi(me,t<0?Ji:0,x),ae=vi(ae,.065*Ct(n*2.2),x)}else{me=vi(me,(t<0?Ji-.12:.12)+.08*cn($),q);let j=Gt((ge+.17)/.33)*(1-Gt((ge-.42)/.38));ae=vi(ae,-Z*(.69+.28*Ct($))*(1-Gt((ge-.3)/.34)),j),ae+=.15*Ct($+2*n)*q}let We=n*(8.65+Ct($))+$+2*Ji*(z+Gt((ge-.12)/1.43));o(Y,l+P,h+Le,we,ae,me,We,q),y+=P,f+=Le,p++}let w=36+7*s,v=117+28*Ct(.32*n),g=Qu(n),M=-(60+.95*w),S=e/_i,E=(e-_i)/2.42,C=t*Qu(n-e),b=117+28*Ct(.32*(n-e)),_=e<=_i,A=_?Vl(C,M,23,318,S):Vl(M,152,310,68,E),U=_?Vl(b,18,-11,-82,S):Vl(18,91,-80,71,E),D=l+vi(g,t*A,x),O=h+vi(v,U,x),F=Math.acos(zl((u+17.6*cn(.064*n+1.4))/7.5)),N=vi(F,t<0?Ji-.064:.064,x),L=vi(-.23*zl((d+8.96*cn(.32*n))*.09),.31+.166*Ct(Ji*ed(S))-.833*Gt(E*1.57),x),k=Gt((e-.65)/1.67)*(1-Gt((e-2.99)/1.75)),V=n*4.96+.67*Ct(n*1.7)+6*Ji*Gt((e-.48)/4.23);return o(-1,D,O,w,L,N,V,k),{x:l+y/Hl(1,p),y:h+f/Hl(1,p)}}function Gl(n,e){let{school:t,mesh:i,coords:s,swim:r,uniforms:o}=Bl(e,17);n.add(t);let a=null,c=-1e5,l=1,h={x:800,y:300},u=0,d=0,m=0;function x(M,S,E=!1){M?.web&&(!E&&Gb(a,M)&&(c=S/15,l=Qu(c)>0?-1:1),a=M.web,E&&(c=-1e5,u=a.forage,d=a.hunters))}let y=(M,S,E,C,b,_,A,U)=>{s.setXYZW(m,S,E,C,b),r.setXYZW(m++,_,A%(2e3*Ji),M===-1?1:0,U)};function f(M,S,E,C){m=0,h=td(M,S,E,u,d,C,y),o.time.value=M%(200*Ji),o.gape.value=Gt((S-_i+.26)/.23)*(1-Gt((S-_i-.017)/.115)),i.instanceCount=m,s.needsUpdate=r.needsUpdate=!0}function p(M,S,E){if(!a)return;let C=M/15,b=1-Math.exp(-E*.72);u+=b*(a.forage-u),d+=b*(a.hunters-d),f(C,C-c,l,S)}function w(M){if(m)return M==="hunter"?{x:s.getX(m-1),y:s.getY(m-1)}:h}function v(M,S,E){let C=null,b=1;for(let _=m-1;_>=0;_--){let A=M-s.getX(_),U=S-s.getY(_),D=s.getZ(_),O=s.getW(_),F=cn(O)*cn(r.getX(_)),N=Ct(O),L=Wb(N,F),k=cn(L),V=Ct(L),Y=Hl(.24,Cm(F,N))*D,$=Cm((A*k-U*V)/(Y+E*.55),(A*V+U*k)/(.3*D+E));$<b&&(b=$,C={kind:_===m-1?"hunter":"school",score:$})}return C}function g(){n.remove(t),i.dispose(),t.material.dispose()}return{sync:x,move:p,pose:f,focus:w,hit:v,dispose:g,get x(){return h.x}}}var{min:oo,max:ao,hypot:Xb}=Math,nd=21,Pm=55.31,Lm=1,va=n=>{let e=oo(1,ao(0,n));return e*e*(3-2*e)},ro=(n,e,t)=>n+(e-n)*t;function qb(n){let e=oo(nd,ao(0,n)),t=e>=5.6&&e<14.4,i=e<5.6?e*.375-.3:e<14.4?_i+(e-12.4)*.1:2.68+(e-14.4)*.375,s=i<.46?"\u5C3E\u968F\u9C7C\u7FA4":i<1.8?"\u4ECE\u4E0B\u65B9\u63A5\u8FD1":i<2.18?"\u60CA\u52A8\u5916\u7F18":i<_i?"\u9C7C\u7FA4\u5206\u6D41":i<2.79?"\u4E00\u77AC\u4EA4\u4F1A":i<3.81?"\u730E\u9C7C\u8F6C\u5411":"\u91CD\u65B0\u805A\u7FA4";return{time:i,slow:t,phase:s}}function Yb(n){let e=[],t=[],i=[],o=Array.from({length:17},()=>[]);for(let u=0;u<=450;u++){let d=-1.3+u*.015;td(Pm+d,d,Lm,n.forage,n.hunters,2,(m,x,y)=>{o[m+1].push([x,900-y,d])})}o.forEach((u,d)=>{let m=d===0?.76:d===1?.53:.39,x=d===0?1:d===1?.5:0;for(let y=0;y<u.length;y++){let[f,p,w]=u[y],v=u[ao(0,y-1)],g=u[oo(u.length-1,y+1)],M=g[0]-v[0],S=g[1]-v[1],E=m/ao(.001,Xb(M,S)),C=e.length/3;e.push(f+S*E,p-M*E,40,f-S*E,p+M*E,40),t.push(w,x,-1,w,x,1),y&&i.push(C-2,C-1,C,C,C-1,C+1)}});let a=new Ut;a.setAttribute("position",new at(e,3)),a.setAttribute("trace",new at(t,3)),a.setIndex(i);let c={value:0},l=new Qe({transparent:!0,side:Et,depthWrite:!1,uniforms:{cursor:c},vertexShader:`
  attribute vec3 trace;
  varying vec3 trail;
  void main(){trail=trace;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
  varying vec3 trail;uniform float cursor;
  void main(){
   float age=cursor-trail.x;
   if(age<.0||age>1.41)discard;
   vec3 signal=trail.y>.8?vec3(1.,.789,.19):trail.y>.25?vec3(1.):vec3(.34,.98,.966);
   float alpha=(1.-smoothstep(.04,1.4,age))*(1.-smoothstep(.56,1.,abs(trail.z)));
   alpha*=.63+.37*max(0.,cos(48.*trail.x));
   gl_FragColor=vec4(signal,alpha);
  }
  `});l.forceSinglePass=!0;let h=new ut(a,l);return h.renderOrder=3,h.visible=!1,{mesh:h,cursor:c,dispose(){l.dispose(),a.dispose()}}}function Dm(n,e,t){let i={...t},s=Gl(n,e),r=Yb(i);s.sync({web:i},0,!0),n.add(r.mesh);let o=!1,a=!1;return{toggleAngle(){return o=!o,o},toggleTrail(){return a=!a,r.mesh.visible=a,a},dispose(){s.dispose(),n.remove(r.mesh),r.dispose()},frame(c,l,h,u){let{time:d,slow:m,phase:x}=qb(c);s.pose(Pm+d,d,Lm,2),r.cursor.value=d;let y=s.focus("hunter"),f=s.focus("school"),p=va((c-1.13)/3.2),w=va((c-13.6)/5.1),v=y.x+23,g=y.y-6,M=o?1:w,S=ro(161,295,p)-127*va((c-4.25)/6.12),E=ro(83,159,p)-65*va((c-4.25)/6.12),C=ro(S,411+Math.abs(y.x-f.x),M),b=ro(E,239+Math.abs(y.y-f.y),M),_=oo(.75,ao(.36,1-237/h)),A=ao(1,oo(12,l/(C*u),h*_/(b*u))),U=p*(1-va((c-4.6)/6.45)),D=ro(v+40*U,Im(y.x,f.x),M),O=ro(g-14*U,Im(y.y,f.y),M)+oo(36,h*.051)/(u*A),F=m?"1/10\xD7 \u6162\u955C":"3/8\xD7 \u6162\u955C",N=d<1.81?"\u7559\u610F\u84DD\u80CC\u4E0A\u95EA\u8FC7\u7684\u94F6\u5149\u548C\u9010\u6E10\u52A0\u5FEB\u7684\u6446\u5C3E\u3002":d<_i?"\u9760\u8FD1\u730E\u9C7C\u7684\u51E0\u5C3E\u5148\u8F6C\u8EAB\uFF0C\u60CA\u52A8\u4E86\u66F4\u8FDC\u7684\u9C7C\u3002":d<2.84?"\u53EA\u6709\u6389\u961F\u7684\u90A3\u4E00\u5C3E\uFF0C\u7559\u5728\u730E\u9C7C\u6B63\u524D\u65B9\u3002":"\u770B\u4E24\u80A1\u94F6\u9CDE\u7ED5\u8FC7\u730E\u9C7C\uFF0C\u5728\u5B83\u8EAB\u540E\u91CD\u65B0\u5408\u62E2\u3002";return{x:D,y:O,z:A,phase:x,caption:F,note:a?"\u91D1\u8272\u662F\u730E\u9C7C\uFF0C\u767D\u8272\u662F\u843D\u5355\u7684\u5C0F\u9C7C\uFF0C\u9752\u8272\u662F\u9C7C\u7FA4\u3002":N}}}}var Im=(n,e)=>.41*n+.59*e;var{PI:Zb,sin:ai,cos:bi,abs:Um,max:QT,min:Nm,sqrt:Jb}=Math,co=Zb*2;function $b(n,e=9){let t=742372,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),s=v=>v[Math.floor(i()*v.length)],r=v=>{n.fillStyle=v,n.fill()},o=(v,g)=>{n.strokeStyle=v,n.lineWidth=g,n.stroke()},a=(v,g,M,S,E,C=0)=>{n.beginPath(),n.ellipse(v,g,M,S,C,0,co),r(E)},c=(v,g)=>(g.forEach((M,S)=>v.addColorStop(S/(g.length-1),M)),v),l=(v,g,M)=>c(n.createLinearGradient(0,v,0,g),M),h=(v,g,M,S,E="#001420c4")=>{n.save(),n.translate(v,g),n.scale(M,S),a(0,0,1,1,c(n.createRadialGradient(0,0,0,0,0,1),[E,"#01102000"])),n.restore()},u=(v,g,M,S,E,C,b,_)=>{n.beginPath(),n.moveTo(v,g),n.bezierCurveTo(M,S,E,C,b,_)};n.save(),n.scale(e,e),n.translate(70,46),n.lineJoin="round",n.lineCap="round";function d(v,g,M,S,E=!1){n.save(),n.translate(v,g),n.scale(M,M),n.rotate(S);function C(b,_,A){n.save(),n.rotate(_);let U=.083+.023*b*A,D=(.5-i())*b*.31;u(0,0,.05,-b*.44,D*.6,-b*.58,D,-b),o(E?"#743d53":"#194e57",U),o(E?"#f0927d":"#68bea7",U*.49),n.translate(D,-b),A?(C(b*(.59+.39*i()),.17+.56*i(),A-1),C(b*(.56+.38*i()),-.61+.42*i(),A-1),i()<.32&&C(b*.72,.13*i(),A-1)):(a(0,0,.31,.48,E?"#f7a078":"#70d6c4"),a(-.1,-.18,.16,.18,"#ffeab1c4")),n.restore()}C(8.3,0,4),n.restore()}function m(v,g,M,S,E,C){n.save(),n.translate(v,g),n.rotate(E);let b=(i()-.5)*5;u(0,0,b-S,-.5*M,-S-b,-.73*M,b,-M),n.bezierCurveTo(S-b,-M+.7,S+b,-M*.48,0,0),r(l(-M,0,C?["#57a792","#24655d","#062e3e"]:["#caaa69","#3e9475","#083846"])),u(0,0,b,-.44*M,-b,-M*.75,b,-M),o("#fff6ae55",.155),n.restore()}for(let[v,g,M,S]of[[-44,35,1.2,-.29],[40,26,1.4,.34],[36,15,1,.16],[-29,10,.92,-.33]])for(let E=0;E<10;E++)m(v+(i()-.5)*10,g+5*i(),M*(9+22*i()),1+2*i(),S+i()-.5,i()<.7);d(-35,12,1.56,-.26,!0),d(36,17,1.63,.4),d(27,10,1.27,-.1,!0),d(-32,21,1.08,.34);function x(v,g,M,S,E,C=!1){n.save(),n.translate(v,g),n.rotate(E);let b=co*i(),_=D=>.13*ai(D*9+b)+.076*ai(28*D+b*1.7)+.07*bi(D*53+b)+.054*ai(D*102+b*3),A=(D,O=1)=>{n.beginPath();for(let F=-110;F<=110;F++){let N=F/110,L=N*M*(.955+.031*bi(N*18)+.012*ai(N*163)),k=U(N)*O+D*(1+.088*bi(13*N+D*.04)+.05*bi(23*N+b))+.19*_(2.8*N);F===-110?n.moveTo(L,k):n.lineTo(L,k)}n.lineTo(.85*M,S),n.lineTo(-.79*M,S),n.closePath()},U=D=>4.1*_(D)+Nm(1,S/27)*13*Um(D)**4.4;A(0),r(l(-1,S,C?["#487883","#23465b","#152b47","#0a233e"]:["#e0c695","#aa8076","#365266","#0e3246","#0f354c"])),n.clip();for(let D=12;D>0;D--)A(1.11*D+(i()-.5)),r(s(["#0e345e29","#08304042","#63415c24","#bddfc615"]));for(let D=0;D<26;D++){let O=M*(i()*2-1),F=2+i()*S*.55;u(O,F,O+2,F+4,O-11+i()*10,F+7,O-3+i()*5,F+19),o("#10283c23",.35+1.4*i())}for(let D=0;D<M*14;D++){let O=2*i()-1,F=.07+1.01*i()**2,N=O*M,L=U(O)+i()**1.8*Nm(30,S);a(N-.02,L+.13,F,F*(.26+.64*i()),s(["#391f3c38","#1120314a","#f0be9e33","#88b39f38"])),i()<.56&&a(N-.12,L-F*.33,F*.56,.04+F*.14,"#e9f3ce30")}n.restore()}x(-4,41,48,70,.06,!0),x(-33,14,24,85,-.29,!0),x(35,19,24,89,.28,!0),x(-29,11,20,58,-.21),x(25,7,22,59,.11),x(-1,5.35,26,64,.061),x(17,26,22,57,-.16,!0),x(-28,22,22,49,.31,!0);let y=["#783d61","#a34e68","#b56479","#d2747b","#ed9e88","#f8c69e"];function f(v,g,M,S,E=0){n.save(),n.translate(v,g),n.scale(M,S);let C=E?["#10515a","#2b756c","#3a8774","#62ab89","#a7d2a0","#e1e3a5"]:y,b=co*i();for(let _=0;_<6;_++){let A=1-.126*_;n.beginPath();for(let U=0;U<82;U++){let D=co*U/81,O=A*(1+.141*ai(5*D+b)+.097*bi(D*16+b)+.052*ai(32*D+b)+i()*.061),F=bi(D)*O,N=ai(D)*O;U?n.lineTo(F,N):n.moveTo(F,N)}n.closePath(),r(C[_%2===0?_/2:_<4?4:3]),n.translate(-.025,-.076)}for(let _=0;_<27;_++){let A=co*i(),U=.86*Jb(i());a(bi(A)*U,ai(A)*U,.015+.019*i(),.034,"#fffacc62")}n.restore()}for(let[v,g,M,S,E]of[[-24,12,7,3,0],[-18,11,6,2.3,0],[-21,15,8,3,0],[23,15,9,3.6,1],[28,12,6,2.5,1],[29,16,6,2,1],[2,17,4,1.8,0],[5,17,3.4,1.5,0],[-1,20,5,2.6,0],[-30,31,8,5,1],[21,30,9,4.6,0]])f(v,g,M,S,E);for(let v=0;v<493;v++){let g=(i()*2-1)*20.1,M=5.64+.07*g+.0094*g*g+i()**1.36*4.7,S=.028+i()**2*.49;a(g,M+.129,S*1.09,S*.72,"#38263a57"),a(g,M,S,S*.6,s(["#7d6358","#baa182","#987578","#f0cca1","#e3b27e","#dac9ae","#8d9177"]),i()-.5),S>.21&&a(g-.08,M-.12,.5*S,.063,"#fffbd1ba")}h(-6.4,5.9,9.1,1.62),h(6.8,6.99,9.1,1.42);for(let v=0;v<32;v++){let g=(i()-.5)*38,M=7.6+i()*6,S=.041+.048*i();a(g,M,S,S*.72,"#fff4c6ae")}function p(v,g,M,S,E){n.save(),n.translate(v,g),n.rotate(S),n.scale(M,M),h(.4,1,3.6,1.2),u(-1.07,.32,-.62,-1.71,-1.38,-2.71,-.79,-4.99),n.lineTo(.83,-4.99),n.quadraticCurveTo(.42,-3.58,1.19,.18),r(c(n.createLinearGradient(-1,0,1,0),["#774853","#eeaf78","#e8d3ae","#654353"]));for(let b=0;b<9;b++){let _=-.5*b-.67;u(-.84,_-.08,-.44,_+.24,.17,_+.26,.86,_-.09),o("#62363b96",.12)}a(0,-4.91,1.09,.36,"#f2d99a"),a(0,-4.98,.83,.23,"#481e2a"),n.translate(0,-5.1);let C=E?"#a9efcc":"#ffbc80";for(let b=-16;b<=16;b++){let _=b/16*1.39;n.save(),n.rotate(_);let A=3.78+1.02*i()+bi(_)*1.08;u(0,0,.56,-.27*A,.27,-.77*A,.65,-A),o(E?"#28554e":"#8e4248",.25),o(C,.116);for(let U=0;U<11;U++){let D=(U+.72)/12,O=.65*D+.17*ai(D*5.4);n.beginPath(),n.moveTo(O-.168,-A*D-.18),n.lineTo(O,-A*D),n.lineTo(O+.2,-A*D-.17),o(U%3===0?"#fff1b992":C,.1)}a(.65,-A,.122,.205,"#ffefb6"),n.restore()}n.restore()}function w(v,g,M,S){n.save(),n.translate(v,g),n.rotate(S),n.scale(M,M),h(0,1,3.1,2.2),u(-1.67,-1,-2.08,-3,-1.36,-4.1,-1.64,-7.1),n.lineTo(1.64,-7.1),n.bezierCurveTo(1.76,-5.6,2.04,-1.81,1.9,-1.23),n.bezierCurveTo(1.51,.19,-.8,.54,-1.67,-1),r(c(n.createLinearGradient(-1.87,0,1.87,.12),["#23545e","#93c4b2","#427d79","#205560","#092943"]));for(let C=0;C<83;C++){let b=-1.39+3*i(),_=-6.56+5.63*i(),A=.033+.137*i()**2;a(b,_+A*.34,A,A*.74,"#caf7c077"),a(b,_,A,A*.9,"#0d3e4d87")}n.translate(0,-7.22),n.rotate((i()-.5)*.38);let E=c(n.createLinearGradient(-1.51,-.5,1.63,.5),["#b5dfc7","#d6dfae","#91bbab","#357675"]);a(0,0,1.67,.7,E),a(0,-.04,1.37,.503,l(-.54,.42,["#397970","#0b3845","#052337"])),a(0,.07,1.01,.31,"#07253792");for(let C=0;C<18;C++){let b=co*i();a(1.52*bi(b),.61*ai(b),.027+.038*i(),.073,s(["#173c46ac","#ffefcab3","#1d6a625e"]))}n.restore()}for(let v of[-1,1]){for(let g=0;g<9;g++){let M=i()*16;w(v*(28+M),15+g*.7,.94+i()**1.2*1.86,(.87*i()-.24)*v)}for(let g=0;g<(v<0?4:3);g++)w(v*(14.8+g*1.8),13.8+i()*2,.35+i()*.77,(i()*.63-.19)*v)}p(21.3,8.5,.91,.31,!1),p(-21.67,10,.73,-.2,!0),p(-13.16,12.61,.56,-.33,!1),p(8.1,18.97,.69,.58,!0),p(12.8,20,.41,.4,!1);for(let v=0;v<73;v++){let g=(v%2?1:-1)*(22+28*i());m(g,32+37*i(),9+14*i(),1.21+2*i(),.87*i()-.44,i()<.72)}for(let v=0;v<23;v++)w(-18+i()*36,41+v,1.14+i()*1.45,(i()-.5)*1.32);for(let[v,g,M]of[[-13,19,1.21],[16,22,.71],[-9,13,.57],[26,26,1.19]]){n.save(),n.translate(v,g),n.scale(M,M),h(.3,.66,3,2.05),n.beginPath(),n.moveTo(-.3,.1);for(let S=0;S<142;S++){let E=S*.129,C=1.71*Math.exp(-E*.137);n.lineTo(C*bi(E),C*ai(E)*.823)}o("#512948",.72),o("#d4a281",.43),o("#f5dfb7",.23),n.restore()}for(let v=0;v<2340;v++){let g=(i()-.5)*95,M=9+26*i()+Um(g)*.31,S=.017+.13*i()**2;a(g,M,S,.9*S,i()<.54?"#fff8e249":"#0a26355b")}n.restore()}var Wl;function Fm(){if(!Wl&&typeof document<"u"){let n=document.createElement("canvas"),e=9;n.width=140*e,n.height=148*e,$b(n.getContext("2d"),e),Wl=new qo(n),Wl.anisotropy=2}return Wl??null}var km=`
 varying vec2 st;
 varying vec4 egg;
 uniform float t,sun;
 uniform sampler2D shelf;
 float hash(vec2 p){
  vec3 k=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
  k+=dot(k,k.yzx+19.19);
  return fract((k.x+k.y)*k.z);
 }
 float disk(vec2 p,float r,float aa){return 1.-smoothstep(r-aa,r+aa,length(p));}
 float band(float d,float r,float aa){return 1.-smoothstep(r,r+aa,abs(d));}
 float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
 }
 float cellYolk(vec2 v,float seed,float aa){
  vec2 tile=v*6.1;
  vec2 k=floor(tile)+seed;
  vec2 local=fract(tile)-.5-.51*(vec2(hash(k),hash(k+37.41))-.5);
  float d=length(local);
  float h=hash(k+42.3);
  return band(d-.124*h-.035,.014,.048+aa)+.6*disk(local+.086,.045,.043+aa);
 }
 float ripple(vec2 v,float s){
  return pow(max(0.,1.-abs(sin(.21*v.x+.069*v.y+s)+.78*sin(.34*v.y-.18*v.x-.74*s)+.49*sin(.23*v.y+.1*v.x+s*.88))),5.);
 }
 void main(){
  if(egg.z>.5){
   float h=st.y*.5+.5;
   float D=(1.-h)*egg.y;
   float sy=D<76.?D:76.+72.*(D-76.)/max(1.,egg.y-76.);
   float sx=st.x*70.;
   float sway=sin(.62*t+.164*sx+egg.x)+.42*cos(1.35*t-.087*sx);
   float weight=(1.-smoothstep(26.,60.,sy))*smoothstep(13.,37.,abs(sx));
   sx+=weight*1.21*sway;
   sy+=weight*.76*cos(.83*t+.21*sx);
   vec2 q=vec2(.5+sx*(.5/70.),1.-sy/148.);
   vec4 tex=texture2D(shelf,q);
   if(tex.a<.015)discard;
   vec2 rock=vec2(sx,sy);
   vec3 stone=tex.rgb*(.74+.26*smoothstep(6.,45.,sy));
   float caustic=.12*ripple(rock,t+egg.x)+.063*ripple(rock*2.,.73*t-egg.x);
   stone*=.952+.106*noise(.61*rock)+.062*(hash(floor(rock*9.))-.5);
   float depth=1.-smoothstep(49.,109.,sy);
   stone+=vec3(.74,.93,.93)*caustic*depth;
   stone=mix(vec3(.031,.213,.312),stone,.51+.44*depth);
   if(egg.z>1.5)stone=stone.gbr*vec3(.87,.99,.78)+.048;
   float edge=smoothstep(.012,.17,h)*smoothstep(0.,.064,q.x)*smoothstep(0.,.064,1.-q.x);
   gl_FragColor=vec4(stone*vec3(.18+.82*sun,.36+.64*sun,.61+.39*sun),tex.a*edge*egg.w);
   return;
  }
  float f=egg.y,age=egg.w;
  float side=egg.z<.125?-1.:1.;
  float open=smoothstep(.044,1.24,age);
  float tear=smoothstep(.068,.394,age);
  float rise=smoothstep(.19,3.6,age);
  float phase=egg.x;
  float pulse=sin(t*6.5+phase*3.07);
  float move=sin(phase+2.36*t)+.41*sin(phase*4.33+5.3*t);
  vec2 uv=st*2.;
  float aa=clamp(.57*fwidth(uv.x)+.18*fwidth(uv.y),.0052,.14);
  uv.y-=.82*rise;
  float seam=.071*sin(6.*uv.y+phase)+.048*cos(11.6*uv.y);
  seam+=side*.63*uv.y*(1.-open);
  float gap=open*(.31+.14*uv.y)+.32*rise+.27*tear*smoothstep(-.19,.82,uv.y);
  float face=sign(uv.x-seam);
  uv.x-=face*gap;
  uv.x+=.035*move*(1.-open)*smoothstep(.64,1.,f)*uv.y;
  uv.x*=1.+.119*uv.y+.075*uv.y*uv.y;
  float r=length(uv);
  if(r>1.+aa)discard;
  float opacity=1.-smoothstep(1.-aa,1.+aa,r);
  float bevel=face*(uv.x-seam);
  opacity*=mix(1.,smoothstep(-aa,aa,bevel),smoothstep(0.,.24,age));
  float rim=smoothstep(.79,.992,r);
  float z=sqrt(max(0.,1.-r*r));
  vec3 normal=normalize(vec3(uv,z));
  vec3 gold=vec3(.98,.60,.175),cream=vec3(1.,.951,.736);
  vec3 glass=vec3(.72,.867,.906),ice=vec3(.44,.84,.956);
  float late=smoothstep(.031,.87,f);
  float shellLight=.76+.18*normal.y+.093*normal.z;
  vec3 c=mix(vec3(.95,.528,.176),vec3(.31,.61,.677),late)*shellLight;
  c+=vec3(.077,.162,.123)*noise(uv*4.+phase);
  vec2 p=uv-vec2(.024*sin(t*1.15+phase),.013*move);
  p.x=side*p.x+.038*p.y*sin(phase+.6*t);
  p.y+=.016*sin(phase*3.74);
  float stretch=smoothstep(-.55,.02,age);
  float visible=1.-smoothstep(-.031,.082,age);
  float detail=1.-smoothstep(.022,.117,aa);
  vec2 yolkPoint=p+vec2(-.066,.151+.055*f);
  vec2 v=yolkPoint*vec2(1.,1.13)/(.712-.302*late-.189*stretch);
  float R=length(v);
  float ly=sqrt(max(0.,1.-R*R));
  float yolk=1.-smoothstep(.946-aa,1.018+aa,R);
  float grain=noise(v*23.+phase)+.51*noise(v*45.+phase);
  float globules=cellYolk(v,phase,aa);
  vec3 nutrients=mix(vec3(.704,.242,.053),vec3(1.,.819,.38),.47+.35*v.y+.16*ly);
  nutrients+=detail*(vec3(.125,.081,.033)*(grain-.53)+vec3(.156,.157,.103)*globules);
  nutrients+=vec3(.19,.22,.16)*band(R-.922,.014,.047+aa);
  nutrients+=vec3(.31,.25,.16)*disk((v+vec2(.21,-.57))*vec2(.8,1.4),.132,.091+aa);
  c=mix(c,nutrients,yolk*visible);
  // The tapering tail bends on the far side of the embryo. Its
  // myotomes follow the curve instead of drifting in screen space.
  vec2 q=(p+vec2(.004,.061))*vec2(.89,1.03);
  float theta=atan(q.y,q.x);
  if(theta<.51)theta+=6.283185;
  float tail=smoothstep(3.31,5.96,theta);
  float point=.545+.017*sin(3.*theta+phase)+tail*(.049*move+.053*sin(theta*4.+2.1*t));
  float across=length(q)-point;
  float end=4.01+1.95*late+.16*move+.084*cos(4.61*phase);
  float inArc=smoothstep(.82,1.16,theta)*(1.-smoothstep(end-.17,end,theta));
  float u=clamp((theta-1.14)/(end-1.14),0.,1.);
  float thick=(.201-.181*u+.029*sin(u*3.14159))*(1.-.29*stretch);
  float muscle=band(across,thick*.87,aa+.038)*inArc;
  float column=band(across-.021,.011,.016+aa)*inArc;
  float banding=.5+.5*cos(31.78*theta+4.29*abs(across)*8.);
  float speckles=band(fract(7.28*theta)-.5,.062,.11)*band(across-.071,.007,.022+aa);
  float developed=smoothstep(.083,.66,f)*visible;
  vec3 body=mix(vec3(.88,.52,.19),vec3(.612,.813,.827),late*.87);
  body*=.871+.131*detail*banding+.188*max(0.,1.-abs(across)*8.);
  body+=vec3(.176,.197,.16)*column;
  body=mix(body,vec3(.094,.205,.261),.68*detail*speckles);
  c=mix(c,body,muscle*developed);
  c+=ice*.17*developed*band(across-thick,.01,.02+aa)*inArc;
  vec2 skull=p-vec2(.258+.055*stretch,.364-.021*stretch);
  float cranium=disk((skull+vec2(.064,.021))*vec2(.87,1.06),.347-.157*stretch,.031+aa);
  vec3 head=mix(vec3(.976,.695,.32),vec3(.798,.891,.833),late);
  head*=.873+.196*skull.y+.14*noise(6.*p+phase);
  c=mix(c,head,developed*cranium);
  float gill=band(length((skull+vec2(.026,.008))*vec2(.79,1.))-.244,.004,.018+aa);
  c=mix(c,vec3(.391,.436,.377),developed*gill*smoothstep(.11,.27,-skull.x));
  float heart=disk((p-vec2(-.041,.126))*vec2(.81,1.41),.051+.008*pulse,aa+.016);
  c=mix(c,vec3(.902,.31,.184),heart*developed*.79);
  vec2 eye=(skull-vec2(.021,.025))*vec2(.94,1.16)*(1.+.92*stretch);
  float iris=length(eye);
  float pigment=smoothstep(.25,.826,f)*(1.-smoothstep(-.029,.041,age));
  float striae=.5+.5*cos(32.*atan(eye.y,eye.x));
  vec3 pupil=mix(vec3(.015,.048,.082),vec3(.079,.167,.24),(1.-smoothstep(-.09,.12,eye.y))*.61);
  vec3 halo=mix(gold,ice,.47+.32*sin(phase)+.51*eye.y);
  halo+=vec3(.28,.21,.19)*striae*detail;
  c=mix(c,vec3(.078,.125,.161),pigment*disk(eye,.226,aa));
  c=mix(c,halo,pigment*disk(eye,.198,aa));
  c=mix(c,pupil,pigment*disk(eye-vec2(.013+.011*move,.005),.152,aa));
  c+=pigment*(.91*disk(eye-vec2(-.048,.078),.038,aa+.006)+.53*disk(eye-vec2(.033,.095),.015,aa+.003));
  c+=pigment*vec3(.111,.261,.38)*disk((eye+vec2(.019,.094))*vec2(.54,1.74),.037,aa+.041);
  float bubbles=cellYolk(uv*1.81,phase*9.4,aa);
  c+=.17*detail*bubbles*max(.0,r-.31);
  c=mix(c,vec3(.51,.83,.909),smoothstep(.10,.94,age));
  c=mix(c,mix(cream,ice,.36+.34*normal.y),.81*rim);
  c+=.27*glass*band(r-.914,.004,aa+.022);
  c+=.33*ice*band(bevel,.005,.016+aa)*open;
  float roll=.04*sin(.77*t+phase);
  vec3 high=normalize(vec3(-.41+roll,.65,.70));
  float arc=pow(max(0.,dot(normal,high)),8.);
  float glint=pow(max(0.,dot(normal,high)),69.);
  c+=glass*(.21*arc+.38*glint);
  c+=cream*.34*band(r-.816,.016,aa+.032)*arc;
  c+=vec3(.87,.94,.96)*disk((uv-vec2(-.391+roll,.61))*vec2(.74,1.56),.071,aa+.017);
  c+=vec3(.67,.84,.91)*disk(uv-vec2(-.587+roll,.414),.048,aa+.009);
  c+=vec3(.54,.84,.72)*disk(uv-vec2(.48,-.678),.028,aa+.016);
  float content=max(yolk,max(cranium,muscle)*developed)*visible;
  float alpha=.45+.23*(1.-late)+.27*rim+.41*content+.24*arc;
  alpha*=1.-smoothstep(.94,3.84,age);
  gl_FragColor=vec4(c*vec3(.39+.61*sun,.57+.43*sun,.72+.28*sun),opacity*min(1.,alpha));
 }
`;var{sin:jt,cos:Om,hypot:Xl,atan2:Bm,min:_a,max:qn}=Math,ba=n=>qn(0,_a(1,n)),Ss=n=>{let e=ba(n);return e*e*(3-2*e)},Sa=(n,e)=>{let t=ba((e-n.born)/(n.grown-n.born)),i=ba((e-n.grown)/(n.mature-n.grown));return .23+.31*t+.46*i},wa=(n,e)=>e>=n.elder?"\u8001\u5E74":e>=n.mature?"\u6210\u5E74":e>=n.grown?"\u5E7C\u9C7C":"\u4ED4\u9C7C",sd=(n,e)=>(n-(e-1)*.5)*13.4,zm=n=>-4+2*n,Ma=1.18;function id(n,e,t,i,s,r,o,a){let c=o?1:-1,l=t*(.265+.043*jt(r))+r,h=l*3.31+r,u=l+.134*jt(h)+.045*jt(2*h),d=45+118*s,m=14+35*s,x=d*jt(u)+8.2*jt(l*1.84+r),y=-35-51*s+m*Om(.73*l+r)+8*jt(u*1.52),f=270+(.44*d+6)*Om(u)+10*jt(r);if(i>=11)return n.set(e.x+x,e.y+y,f);let p=qn(0,i),w=Ss(p/1.04),v=Ss((p-.79)/2.3),g=Ss((p-2)/9),M=sd(o,a)+c*(6*w+16*v+2.4*p+.87*jt(2.4*p)),S=zm(o)-12*w-14*v-2.3*p+2.2*jt(p),E=322+6*v-4*p;return n.set(e.x+M+(x-M)*g,e.y+S+(y-S)*g,E+(f-E)*g)}var lo=new X,ho=new X,uo=new X;function Kb(n,e,t,i,s=i.now,r=s-e.born,o=e.count||1){let a=e.id*2.399963%(Math.PI*2),c=Sa(e,s),l=e.id%2,h=r-Ma*l;id(lo,e,t,h,c,a,l,o),id(uo,e,t+.075,h+.075,c,a,l,o),id(ho,e,t-.075,h-.075,c,a,l,o);let u=uo.x-ho.x,d=uo.y-ho.y,m=uo.z-ho.z,x=Bm(m,u),f=-.785+(.785+Bm(d,Xl(u,m)+.92))*Ss(h/.414),p=Xl(u,d,m)/.15,w=vs(e,s),v=1-w,g=t*(6.95+jt(a))+a+.92*jt(t*(.265+.043*jt(a))*3.31+4*a)+3.2*Ss(h/1.14)+v*(1.3*jt(4.52*t+a)+.41*jt(8.6*t+a)),M=(m*(uo.x+ho.x-2*lo.x)-u*(uo.z+ho.z-2*lo.z))/(.14+u*u+m*m)*33;n.pose(qn(36,_a(1564,lo.x)),qn(78,_a(735,lo.y)),lo.z,x,f,g%(Math.PI*200),M,p);let S=n.obj.scale.x*c,E=_a(11.45,S);n.obj.scale.setScalar(E+(S-E)*Ss(h/1.24));let C=n.obj.material.uniforms;C.fingerling&&(C.fingerling.value=w,h<4&&(n.obj.renderOrder=1002+l),C.hatch.value=Ss((h+.015)/.107),C.power.value+=v*(.058+.035*jt(t*4.52+a))),C.youth&&(C.youth.value=1-ba((c-.23)/.77)),C.marking&&(C.marking.value=e.marking)}function ql(n,e,t){let i=new Un(1,1),s=32,r=new wn(new Float32Array(s*4),4);i.setAttribute("clutch",r);let o=new Gi(i,new Qe({transparent:!0,depthWrite:!1,uniforms:{t:e,sun:t,shelf:{value:Fm()}},vertexShader:`
   attribute vec4 clutch;
   varying vec2 st; varying vec4 egg;
   void main(){st=uv*2.-1.;egg=clutch;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
  `,fragmentShader:km}),s);o.frustumCulled=!1,o.visible=!1,o.renderOrder=994,n.add(o);let a=new Map,c=new ht,l=new X,h=null,u=[],d=[],m=1,x=!1,y=!1;function f(E,C){let b=h;h=E,u=[...h.young].sort((_,A)=>A.born-_.born||_.id-A.id),d=h.nests.map(_=>({..._}));for(let[_,A]of a)u.some(U=>U.id===_)||(n.remove(A.obj),A.obj.material.dispose(),a.delete(_));for(let _ of u){if(!a.has(_.id)){let D=C.find(L=>L.id===_.mother),O=C.find(L=>L.id===_.father),F=(D.L+O.L)/2,N=Qr({k:_.k,L:F,seed:_.marking,genes:_.genes,growing:!0},e,t);N.obj.visible=!1,a.set(_.id,N),n.add(N.obj)}let A=a.get(_.id);fa(A,_,h.now);let U=b?.nests.some(D=>D.id===_.nest)&&h.now-_.born<18;(h.now-_.born>=18||A.start>e.value)&&(A.start=void 0),(U||A.start==null&&h.now-_.born<14)&&(A.start=e.value-(U?0:qn(0,h.now-_.born))),A.count=_.count||u.filter(D=>D.nest===_.nest).length,d.some(D=>D.id===_.nest)||d.push({..._,id:_.nest,laid:_.laid??_.born,hatch:_.born,count:A.count})}w()}function p(E,C){if(C!=null)return C-E.hatch;let b=a.get(1e3+2*(E.id-1))?.start;return b!=null?qn(0,e.value-b):h.now-E.hatch}function w(E){let C=0;x=!1;for(let b of d){let _=p(b,E);if(E==null&&_>=14)continue;x||=_>=0;let A=[1,4,5,7].includes(b.k),U=A?10:0,D=qn(119,(b.k===2?681:760)-b.y)+46;if(c.makeScale(140,D,1).setPosition(b.x,900-b.y+46-U-D*.5,158),o.setMatrixAt(C,c),r.setXYZW(C++,b.id,D,A?2:1,E==null?1-Ss((_-7)/7):1),(E??h.now)<b.laid)continue;let O=_>=0?1:ba(((E??h.now)-b.laid)/(b.hatch-b.laid));for(let F=0;F<b.count;F++){let N=_-Ma*F;if(N>=3.8)continue;let L=12.7+.58*jt(F+b.id);c.makeRotationZ(-sd(F,b.count)*.021+.086*jt(F*7.3+b.id)),c.scale(l.set(L*2,L*2.78,1)),c.setPosition(b.x+sd(F,b.count),900-b.y-zm(F),317+F),o.setMatrixAt(C,c),r.setXYZW(C++,b.id+F,O,.25*F,qn(-1,N))}}o.count=C,o.visible=C>0,C&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}function v(E,C,b){if(!h)return;(b!=null||x||y)&&w(b),y=b!=null;let _=[2,6,12][m],A=C?.type==="young"?u.find(O=>O.id===C.id):null,U=A&&u.find(O=>O.nest===A.nest&&O.id===(A.id%2?A.id-1:A.id+1)),D=_-+!!A-+!!U;u.forEach(O=>{let F=a.get(O.id),N=b!=null?b-O.born:F.start!=null?qn(0,e.value-F.start):h.now-O.born,L=O===A||O===U,k=L||D>0;!L&&k&&D--,F.obj.visible=N>=Ma*(O.id%2)&&k,(F.obj.visible||C?.type==="young"&&C.id===O.id)&&Kb(F,O,E/15,h,b??h.now,N,F.count)})}function g(E){if(!(!E||!h))if(E.type==="young"){let C=a.get(E.id)?.obj;if(C)return{x:C.position.x,y:900-C.position.y,length:C.scale.x,visible:C.visible}}else return h.nests.find(C=>C.id===E.id)}function M(E,C,b){if(h){for(let _ of u){let A=a.get(_.id).obj;if(A.visible&&Xl((E-A.position.x)/qn(b,.43*A.scale.x),(C+A.position.y-900)/qn(b,.22*A.scale.x))<1)return{type:"young",id:_.id}}for(let _ of h.nests)if(h.now>=_.laid&&Xl(E-_.x,C-_.y+4)<qn(17,b))return{type:"nest",id:_.id}}}function S(){for(let E of a.values())n.remove(E.obj),E.obj.material.dispose();a.clear(),n.remove(o),o.dispose(),i.dispose(),o.material.dispose(),h=null,u=[],d=[]}return{update:f,position:g,hit:M,animate:v,dispose:S,setLevel(E){m=E},get count(){return _a([2,6,12][m],u.length)}}}var Rt=n=>document.getElementById(n),Yl=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)},Vm=n=>String(Math.floor(n)).padStart(2,"0"),sr=(n,e)=>{Rt(n).textContent!==e&&(Rt(n).textContent=e)};function Hm(n,e,t,i){let s=Rt("cinema"),r=Rt("seek"),o=new Ln,a={value:0},c=Rt("play"),l=0,h,u=null,d=!1,m=0,x=!1,y=!1,f=0,p=b=>{d=b,c.setAttribute("aria-label",d?"\u6682\u505C":m>=f?"\u91CD\u65B0\u64AD\u653E":"\u64AD\u653E"),Rt("playIcon").setAttribute("d",d?"M8 5v14m8-14v14":"M7 4l12 8-12 8Z")};function w(){m>=f&&(m=0),p(!d)}c.onclick=w,Rt("photo").appendChild(Rt("snapshot").firstElementChild.cloneNode(!0)),Rt("photo").onclick=i,Rt("exitFilm").onclick=()=>t(!0),Rt("backLive").onclick=()=>t(!1);let v=!1;r.onpointerdown=b=>{v=!0,x=d,p(!1),r.setPointerCapture(b.pointerId)},r.oninput=()=>{m=Number(r.value),p(!1)},r.onpointerup=()=>{m=Number(r.value),v=!1,x&&m<f&&p(!0),x=!1},r.onpointercancel=()=>{v=x=!1},r.onlostpointercapture=()=>{v=x=!1};function g(b){m=0,v=x=!1,f=b,s.hidden=!1,document.body.classList.add("watching"),r.max=String(b),r.value="0",r.style.setProperty("--progress","0%"),Rt("chaseTools").hidden=!y;let _=Rt("fryTools");if(l=0,_.hidden=y,_.replaceChildren(),!y){let A=[0,...h.young.map(U=>U.id)];for(let U of A){let D=document.createElement("button");D.textContent=U?"#"+U:"\u540C\u7A9D",D.setAttribute("aria-pressed",String(U===0)),D.onclick=()=>{l=U,Array.from(_.children).forEach(O=>O.setAttribute("aria-pressed",String(O===D)))},_.append(D)}}p(!0),c.focus({preventScroll:!0})}Rt("showWide").onclick=()=>{y&&Rt("showWide").setAttribute("aria-pressed",String(u.toggleAngle()))},Rt("showTrails").onclick=()=>{y&&Rt("showTrails").setAttribute("aria-pressed",String(u.toggleTrail()))};function M(b){y=!0,u=Dm(o,e,b),n.add(o),Rt("filmTitle").textContent="\u94F6\u9CDE\u6C34\u9053 \xB7 \u4E00\u5C3E\u4E4B\u8DDD",Rt("filmType").textContent="\u8FFD\u9010\u6162\u955C\u3000/\u3000\u6A21\u62DF\u753B\u9762",Rt("showWide").setAttribute("aria-pressed","false"),Rt("showTrails").setAttribute("aria-pressed","false"),g(nd)}function S(b,_){h=b,y=!1;let A=b.nest;u=ql(o,a,e),u.update({nests:[A],young:b.young,now:A.laid},_),n.add(o),Rt("filmTitle").textContent=(A.k===2?"\u5C0F\u4E11\u9C7C":Nt[A.k][0])+" \xB7 \u7B2C "+A.id+" \u7A9D",Rt("filmType").textContent=b.preview?"\u5B75\u5316\u9884\u6F14\u3000/\u3000\u6A21\u62DF\u753B\u9762":"\u6210\u957F\u56DE\u770B\u3000/\u3000\u6839\u636E\u8BB0\u5F55\u91CD\u73B0",Rt("filmHint").textContent=b.preview?"\u4EC5\u5728\u5F53\u524D\u9875\u9762\u9884\u6F14\uFF0C\u9C7C\u7F38\u6309\u4E0A\u6D77\u65F6\u95F4\u8FD0\u884C":"\u91CD\u73B0\u751F\u957F\u8FC7\u7A0B\uFF0C\u9C7C\u7F38\u7EE7\u7EED\u8FD0\u884C",g(b.length)}function E(){u&&(u.dispose(),n.remove(o),u=null,y=!1,s.hidden=!0,document.body.classList.remove("watching"))}function C(b,_,A,U){if(d&&(m=Math.min(m+b,f)),d&&m>=f&&p(!1),sr("filmLength",Vm(m)+" / "+Vm(f)+"s"),!v&&Math.abs(Number(r.value)-m)>=.004&&(r.value=String(m)),r.style.setProperty("--progress",(m/f*100).toFixed(2)+"%"),a.value=m,y){let ae=u.frame(m,_,A,U);return sr("filmPhase",ae.phase),sr("filmDate",ae.caption),sr("filmHint",ae.note),ae}let{at:D,phase:O,progress:F}=Em(h,m),N=h.nest,L=new Date((D+28800)*1e3).toISOString().slice(5,10).replace("-","/"),k=D<N.hatch?m<8?"\u5B75\u5316 "+Math.floor(F*100)+"%":"\u7834\u58F3\u524D "+Math.ceil(N.hatch-D)+" \u79D2":D-N.hatch<60?"\u51FA\u751F "+Math.floor(D-N.hatch)+" \u79D2":D-N.hatch<3600?"\u51FA\u751F "+Math.floor((D-N.hatch)/60)+" \u5206\u949F":D-N.hatch<86400?"\u51FA\u751F "+Math.floor((D-N.hatch)/3600)+" \u5C0F\u65F6":"\u51FA\u751F "+Math.floor((D-N.hatch)/86400)+" \u5929";sr("filmDate",L+" "+Jt(D)+" \xB7 "+k),sr("filmPhase",O),u.animate(m*15,null,D);let V=h.young.filter(ae=>l===0||ae.id===l),Y=N.count,$=1/0,ie=-1/0,re=1/0,Te=-1/0,ge=0,z=Yl((m-9.56)/2.11);for(let ae of V){let We=ae.id%2,j=u.position({type:"young",id:ae.id}),fe=N.x+(We-(Y-1)*.5)*13.4,Fe=N.y-4+2*We,De=j?.visible?Yl((D-N.hatch-Ma*We+.019)/.66):0,I=De?fe+(j.x-fe)*De:fe,T=De?Fe+(j.y-Fe)*De:Fe,H=De?18+(j.length-18)*De:18;$=Math.min($,I-.55*H),ie=Math.max(ie,I+.55*H),re=Math.min(re,T-.53*H),Te=Math.max(Te,T+.53*H),ge=Math.max(ge,H)}let q=l>0,te=ie-$,ye=Te-re,Z=Math.max(q?43:73,te+(q?.61:.79)*ge)+16*(1-Yl(m/7)),xe=Math.max(q?29:37,ye+ge*(q?.19:.27))+(q?6:11)*(1-Yl(m/7)),ze=Math.max(.41,Math.min(.71,1-232/A)),P=Math.max(1,Math.min(24,_/(U*Z),A*ze/(U*xe))),Le=(re+Te)*.5+Math.min(39,A*(_<=450?.011:.047))/(P*U),we=vs(V[0],D),me=m<8?"\u968F\u5B75\u5316\u8FDB\u5EA6\u91CD\u73B0\uFF0C\u7559\u610F\u819C\u5185\u9010\u6E10\u53D8\u6DF1\u7684\u773C\u70B9\u3002":m<10?"\u5375\u819C\u8F7B\u8F7B\u9707\u52A8\uFF0C\u5377\u7740\u7684\u5C3E\u7AEF\u5F00\u59CB\u677E\u5F00\u3002":m<14&&Y>1?"\u4E24\u5C3E\u9519\u5F00\u7EA6\u4E00\u79D2\u7834\u819C\u3002\u8BD5\u7740\u5355\u72EC\u8DDF\u4E00\u5C3E\u3002":Fl(we);return sr("filmHint",me),{x:($+ie)*.5,y:Le+1.4*(1-z),z:P}}return{get active(){return!!u},get chasing(){return y},open:S,openChase:M,end:E,draw:C,toggle:w,get filename(){return y?"\u4E00\u5C3E\u4E4B\u8DDD-"+m.toFixed(1)+"s":(h.preview?"\u5B75\u5316\u9884\u6F14":"\u6210\u957F\u56DE\u770B")+"-\u7B2C"+h.nest.id+"\u7A9D-"+m.toFixed(1)+"s"}}}function Gm(n){let e=new Map,t=240,i=132,s=new Uint8Array(t*i*4),r=new Hi,o=new mi(-.64,.64,.352,-.352,.1,2500);o.position.z=1500;let a=document.createElement("canvas");a.width=t,a.height=i;let c=a.getContext("2d"),l=c.createImageData(t,i);return(h,u,d=!1,m=h.genes,x)=>{let y=d&&x!=null&&h.grown>h.born&&h.mature>h.grown,f=y?vs(h,x):1,p=y?Math.min(1,Math.max(0,(1-Sa(h,x))/.77)):d?.74:0,w=f<1,v=[h.k,h.uid??h.id,u,Math.round(400*p),Math.round(400*f),m?.hue,m?.density,m?.build,m?.rare].join("/");if(e.has(v))return e.get(v);let g=new Wn(t,i,{samples:2}),M=Qr({k:h.k,L:1,seed:u,marking:u,genes:m,growing:w},{value:1.1},{value:1}),S=n.getRenderTarget(),E=n.getClearColor(new tt),C=n.getClearAlpha();try{M.pose(0,900,127,0,0,.32,0,.23),M.obj.material.uniforms.youth.value=p,w&&(M.obj.material.uniforms.fingerling.value=f),M.obj.position.y=h.k===3?-.08:0,M.obj.scale.setScalar((h.k===3?.88:1.04)/(1+.18*Math.max(0,(m?.build??.5)-.5))),r.add(M.obj),n.setRenderTarget(g),n.setClearColor(0,0),n.render(r,o),n.readRenderTargetPixels(g,0,0,t,i,s);for(let _=0;_<i;_++)l.data.set(s.subarray(4*t*_,4*t*(_+1)),(i-1-_)*t*4);c.putImageData(l,0,0);let b=a.toDataURL();return e.size>=64&&e.delete(e.keys().next().value),e.set(v,b),b}finally{r.remove(M.obj),M.obj.material.dispose(),n.setRenderTarget(S),n.setClearColor(E,C),g.dispose()}}}var{sin:Mt,cos:kt,abs:rd,sqrt:od,pow:v3,PI:Mi}=Math,Qt=Mi*2,Wm=[["\u7EFF\u6D77\u9F9F","Chelonia mydas","\u524D\u80A2\u5212\u8FC7\u4E00\u9053\u5F27\u7EBF\uFF0C\u63A5\u7740\u6ED1\u7FD4\u4E00\u6BB5\u3002\u7B49\u4E00\u7B49\uFF0C\u80FD\u770B\u89C1\u5B83\u5411\u6C34\u9762\u6362\u6C14\u3002"],["\u84DD\u70B9\u9CD0","Taeniura lymma","\u770B\u80F8\u9CCD\u8FB9\u7F18\u8D77\u4F0F\u7684\u6CE2\u7EB9\uFF0C\u4E00\u8DEF\u4F20\u5230\u8EAB\u540E\u7EC6\u957F\u7684\u5C3E\u5DF4\u3002"],["\u6D77\u9A6C","Hippocampus sp.","\u559C\u6B22\u5F85\u5728\u53F3\u4FA7\u7901\u4E1B\u3002\u5C0F\u5C0F\u7684\u80CC\u9CCD\u5FEB\u901F\u6247\u52A8\uFF0C\u5377\u5C3E\u8F7B\u8F7B\u7ED5\u4F4F\u679D\u68A2\u3002"],["\u7901\u7AE0\u9C7C","Octopus sp.","\u4ECE\u53F3\u4FA7\u7901\u6D1E\u91CC\u63A2\u51FA\u8155\u8DB3\uFF0C\u6E38\u5230\u4EAE\u5904\u65F6\uFF0C\u76AE\u80A4\u9010\u6E10\u8F6C\u6210\u73CA\u745A\u7EA2\u3002"],["\u6E05\u6D01\u867E","Lysmata amboinensis","\u767D\u8272\u89E6\u987B\u5728\u6C34\u6D41\u4E2D\u6446\u52A8\uFF0C\u5076\u5C14\u8DC3\u51FA\u5DE6\u8FB9\u7684\u73CA\u745A\u4E1B\u3002"],["\u5BC4\u5C45\u87F9","Paguroidea","\u5728\u6C99\u5730\u4E0A\u6765\u56DE\u8D70\u52A8\uFF0C\u5230\u4E24\u7AEF\u65F6\u4F1A\u505C\u4E0B\u811A\u6B65\u6362\u4E00\u53EA\u58F3\u3002"],["\u6D77\u661F","Asteroidea","\u6CBF\u6C99\u5E95\u7F13\u6162\u79FB\u52A8\uFF0C\u4E94\u6761\u8155\u4E0A\u5E03\u6EE1\u7EC6\u5C0F\u7684\u6D45\u8272\u9897\u7C92\u3002"],["\u5976\u5634\u6D77\u8475","Entacmaea quadricolor","\u89E6\u624B\u672B\u7AEF\u50CF\u4E00\u9897\u9897\u5C0F\u6C34\u73E0\u3002\u5C0F\u4E11\u9C7C\u4F1A\u94BB\u8FDB\u89E6\u624B\u4E4B\u95F4\uFF0C\u53C8\u5F88\u5FEB\u6E38\u51FA\u53BB\u3002"],["\u591C\u5149\u866B","Noctiluca scintillans","\u767D\u5929\u53EA\u6709\u70B9\u70B9\u5FAE\u5149\u3002\u591C\u91CC\u8F7B\u6572\u6C34\u9762\uFF0C\u9644\u8FD1\u4F1A\u6CDB\u8D77\u84DD\u8272\u8367\u5149\u3002"]],ad=new Map;function jb(n){let e=new Fn,t=[],i=X,s=16772027,r=16757575,o=463657,a=15087398,c=16383999,l=9017681;function h(y,f,p,w,v){e.grid(p,w,y,v);for(let g=0;g<(p+1)*(w+1);g++)t.push((f>>16)/255,(f>>8&255)/255,(f&255)/255)}function u(y,f,p,w,v,g,M=g,S=g,E=10,C=7){h(y,f,C,E,(b,_)=>[p+g*Mt(Mi*b)*kt(Qt*_),w+M*kt(Mi*b),v+S*Mt(Mi*b)*Mt(Qt*_)])}function d(y,f,p,w,v,g=10,M=6,S=1){let E=new $o(p.map(_=>new i(..._))),C=[],b=new i(0,0,1);for(let _=0;_<=g;_++){let A=_/g,U=E.getTangent(A);rd(U.dot(b))>.995&&(b=new i(0,1,0));let D=new i().crossVectors(U,b).normalize();b=new i().crossVectors(D,U).normalize(),C.push([E.getPoint(A),b,D])}h(y,f,g,M,(_,A)=>{let[U,D,O]=C[Math.round(_*g)],F=typeof w=="function"?w(_):w*(1-_)+v*_;return U.clone().addScaledVector(D,kt(Qt*A)*F).addScaledVector(O,Mt(Qt*A)*F*S).toArray()})}function m(y,f,p,w,v){u(2,r,y,f,p,w,w,w*.64),u(2,o,y+w*.06,f,p+v*.28*w,.83*w,.83*w,.59*w),u(2,c,y+w*.26,f+w*.31,p+v*.82*w,.19*w,.19*w,.13*w,6,4)}if(n===9){u(3,s,-.059,-.046,0,.329,.09,.242,28,11),h(1,9658679,28,12,(y,f)=>{let p=Mt(f*1.64)*(1+.018*kt(y*Qt*13)*f**4);return[-.061+.356*p*kt(Qt*y),-.032+.216*kt(f*1.64),.272*p*Mt(Qt*y)*(1+.16*kt(Qt*y))]}),d(3,l,[[.19,0,0],[.296,.005,0],[.389,.041,0]],.086,.064,8,12),u(3,11383905,.423,.055,0,.114,.091,.09,17,12),u(0,s,.455,.018,0,.081,.043,.077,13,7),d(3,l,[[-.32,-.051,0],[-.483,-.088,0]],.038,.003,4);for(let y of[-1,1]){m(.461,.077,y*.078,.023,y),d(0,4796443,[[.538,.037,0],[.519,.031,y*.052],[.484,.025,y*.071],[.455,.035,y*.078]],.0036,.0012,8,4),u(0,o,.523,.085,y*.029,.006);for(let f of[!0,!1])h(f?4:5,11906400,15,8,(p,w)=>{let v=(f?.096:.079)*(.51+.66*Mt(Mi*p))*(1-.96*p**3);return[(f?.202:-.247)-(f?.238:.216)*p**1.75+v*kt(Qt*w),-.042-.089*p+.028*Mt(Mi*p)+v*.32*Mt(Qt*w),y*((f?.148:.123)+p*(f?.372:.167))]})}}else if(n===10){h(1,3763853,38,26,(y,f)=>{let p=2*y-1,w=rd(p),v=1-w**1.34;return[-.076*w+.339*v*kt(f*Qt),.009*w+(.009+.064*v*v)*Mt(f*Qt),p*.585]}),d(6,3633297,[[-.23,0,0],[-.46,.014,0],[-.769,-.047,-.06],[-.99,.02,.02]],.031,.003,23,8);for(let y of[-1,1])u(0,3633297,.194,.066,.084*y,.053,.038,.045),m(.209,.081,.108*y,.023,y)}else if(n===11){d(1,16292382,[[.024,.328,0],[-.102,.273,0],[-.109,.163,0],[-.006,.014,0],[.017,-.144,0],[-.077,-.264,0],[-.215,-.365,0],[-.18,-.467,0],[-.084,-.455,0],[-.079,-.396,0],[-.127,-.391,0],[-.131,-.421,0]],f=>.062*(1-f)+.067*Math.exp(-((f-.33)**2)*64)+.009,0,60,10),u(1,16758841,.027,.312,0,.123,.11,.093,16,10),d(1,r,[[.082,.322,0],[.173,.274,0],[.278,.247,0]],f=>.069-.056*f+.028*f**7,0,12,9);for(let f=-2;f<=2;f++)d(0,r,[[-.016,.38,0],[-.041+.039*f,.492-.022*rd(f),0]],.036,.005,4);for(let f=0;f<9;f++)d(0,s,[[-.124+.01*f,.24-.045*f,0],[-.201+.012*f,.272-.045*f,0]],.022,.003,4);h(7,16764502,10,3,(f,p)=>[-.12-.113*p*od(Mt(Mi*f)),.183-.195*f+.044*p,0]);for(let f of[-1,1])m(.073,.336,f*.076,.036,f);d(14,6070900,[[-.116,-.73,.193],[-.12,-.56,.091],[-.128,-.425,.018],[-.21,-.287,-.06]],.033,.008,9,6),d(14,9289828,[[-.135,-.43,.064],[-.056,-.351,.04],[-.02,-.336,.012]],.019,.002,7,6)}else if(n===12){u(1,15231046,-.016,.138,-.018,.194,.239,.174,19,13),u(1,15231046,0,.017,0,.169,.128,.154,16,11);for(let f=0;f<8;f++){let p=Qt*f/8+.29,w=kt(p),v=Mt(p),g=.49+.075*kt(f*3);d(8,15231046,[[.068*w,.012,.07*v],[.16*w,-.1,.135*v],[g*.59*w+.052*v,-.2,.268*v],[g*.86*w,-.18-.052*kt(3*f),.375*v],[g*w-.072*v,-.12-.116*Mt(f),.43*v],[g*.89*w-.082*v,-.086-.116*Mt(f),.469*v]],M=>.076*(1-M)**1.29+.003,0,23,8)}for(let f of[-1,1])u(1,15231046,.118*f,.089,.118,.078,.094,.065),u(2,16760406,.132*f,.092,.168,.046,.049,.027),u(2,o,.132*f,.096,.188,.038,.014,.011),u(2,c,.132*f-.015,.107,.196,.007)}else if(n===13||n===14){let y=n===13;if(y){d(1,a,[[-.426,-.105,0],[-.295,.049,0],[-.107,.099,0],[.142,.061,0],[.338,.089,0]],f=>.01+.093*Mt(Mi*f)**.7,0,22,10);for(let f=-1;f<2;f++)u(0,a,-.459,-.128,f*.065,.116,.031,.085)}else{u(9,16760698,-.099,.063,0,.322,.301,.275,18,14);for(let f of[-1,1]){let p=Array.from({length:28},(w,v)=>{let g=.012+.0085*v;return[-.126+g*kt(v*.454),.099+g*Mt(v*.454),f*(.276-.0033*v)]});d(9,16765841,p,.018,.064,38,7)}u(0,15421738,.142,-.069,0,.17,.113,.135)}for(let f of[-1,1]){let p=y?.226:.215,w=y?.123:.111;d(0,a,[[.166,-.029,.069*f],[p,w,.092*f]],.027,.017,6),m(p,w,.092*f,y?.035:.044,f);for(let v=0;v<4;v++){let g=.153-v*.086;d(10,y?s:a,[[g,.034,.06*f],[g+.04,-.065,.14*f],[g+.086,-.026,.185*f],[g+.072-.04*v,-.243,.269*f]],y?.016:.033,.006,9,5)}for(let v=0;v<2;v++)d(11,y?c:r,[[p,.052,.07*f],[p+.15,.174-v*.093,f*.12],[p+(y?.63:.27),(.373-.36*v)*(y?1:.5),f*.287],[p+(y?.89:.314),.057-.2*v,.33*f]],y?.009:.008,.002,13,4);if(!y){d(10,a,[[.158,-.035,.085*f],[.24,-.164,.171*f],[.35,-.084,.198*f]],.04,.058),u(0,16074017,.347,-.064,.198*f,.102,.076,.061);for(let v of[-1,1])d(0,16741440,[[.404,-.063+v*.032,.198*f],[.502,-.053+v*.036,.206*f]],.042,.003,5)}}}else if(n===15){for(let y=0;y<5;y++){let f=y*Qt/5+.1;h(1,16537128,12,9,(p,w)=>{let v=.049+.457*p,g=.119*(1-p**.67)+.011;return[v*kt(f)+g*kt(Qt*w)*Mt(f),v*Mt(f)-g*kt(Qt*w)*kt(f),g*.86*Mt(Qt*w)+.038*Mt(Mi*p)]})}u(1,16738088,0,0,0,.136,.136,.119)}else if(n===16){u(0,13986907,0,-.106,0,.346,.129,.192,17,8);for(let y=0;y<42;y++){let f=y*2.399963,p=.419*od(y/42),w=p*kt(f),v=p*Mt(f)*.79,g=.155+.098*kt(y*31.1)-p*.154+.113*(v<0?1:0);d(12,16749443,[[w*.6,-.16,v*.49],[w*.79,-.058,v*.94],[w+.022*Mt(y),g*.68,v],[w,g,v]],M=>.017+.014*Mt(Mi*M)+.015*Math.exp(-((M-.887)**2)*176)-.016*M**14,0,10,5)}}else for(let y=0;y<42;y++){let f=.45*od(y/42),p=y*2.4;u(13,6422527,f*kt(p),f*.68*Mt(p),.13*Mt(13*p),.009+.008*(.5+.5*Mt(y*18)),void 0,void 0,6,4)}let x=e.finish();return x.setAttribute("pigment",new at(t,3)),x}var Qb=`
attribute vec3 pigment,aux;uniform float shell;
uniform float beat,t,bank,buried;
uniform int kind;
varying vec3 C,P,N,A;
void main(){
 vec3 p=position;P=p;C=pigment;A=aux;vec3 normalLocal=normal;
 float u=aux.y;int m=int(aux.x+.5);
 if(kind==9&&p.x>.259&&m!=4&&m!=5){
  // Let the neck lead the stroke. The eyes and beak share one transform.
  float lift=smoothstep(.259,.33,p.x);
  p.y+=lift*.009*sin(t*1.26);
  p.z+=lift*.018*cos(t*.8);
 }
 if(m==4||m==5){
  float f=beat-1.1*u+(m==5?1.9:0.);
  float r=(m==4?.33:.105)*u;
  p.y+=r*sin(f)*.81;p.x+=r*.255*cos(f);p.z-=sign(p.z)*r*.29*sin(f)*sin(f);
 }else if(kind==10){
   float b=abs(p.z)*1.7;
  p.y+=b*b*(.225-.184*buried)*sin(beat-4.*b+3.7*p.x);
  if(m==6){p.z+=.095*u*u*cos(beat-4.*u);p.y+=.046*u*sin(t+7.*u);}
  if(m==1){
   // Give the membrane the same travelling undulation as its outline.
   float bproj=min(.995,b);
   float slope=(.225-.184*buried)*1.7*sign(position.z)*bproj*(2.*sin(beat-4.*bproj+3.7*p.x)-4.*bproj*cos(beat-4.*bproj+3.7*p.x));
   normalLocal.z-=normalLocal.y*slope;
  }
 }else if(m==7)p.z+=aux.z*.065*cos(beat);
 else if(m==8){
  p.y+=.062*u*sin(beat+position.x*13.+u*4.);
  p.x+=.052*u*cos(1.4*t+8.*p.z+u*5.);
  p.z+=.061*u*sin(beat+u*6.);
 }else if(m==9){
  p.x-=.34*abs(bank);p.y-=.067*abs(bank);p.y+=.049*shell*(p.y+.05);
 }else if(m==10){
  p.x+=.049*u*cos(beat+12.*p.x);
  p.y+=.043*u*max(0.,sin(beat+11.*p.x));
 }else if(m==11)p.y+=.081*u*u*sin(2.6*t+5.*p.z+4.*u);
 else if(m==12){p.x+=u*(.07*sin(t*1.5+p.z*4.+u*1.8)+.028*cos(beat+12.*p.x+3.*u));p.y+=.026*u*sin(beat+p.x*5.);}
 else if(m==13){p.y+=.078*sin(beat+17.*p.z);p.x+=.052*cos(beat+8.*p.y);}
 else if(kind==12)p.y*=1.+.043*cos(beat);
 N=normalMatrix*normalLocal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,eM=`
varying vec3 C,P,N,A;
uniform float beat,t,bank,daylight,seed,glow,shell,buried,ink;
uniform int kind;
float dots(vec2 a,float r){
 a.x+=.5*mod(floor(a.y),2.);
 float d=length(fract(a)-.5);
 return 1.-smoothstep(r-.06,r+.06,d);
}
float scute(vec2 p){
 vec2 s=vec2(1.,1.732);
 vec2 a=mod(p,s)-.5*s,b=mod(p-.5*s,s)-.5*s;
 vec2 d=abs(dot(a,a)<dot(b,b)?a:b);
 return max(dot(d,vec2(.5,.866)),d.x)*2.;
}
void main(){
 int m=int(A.x+.5);
 vec3 n=normalize(N);if(n.z<0.)n=-n;
 vec3 c=C;
 float u=A.y,v=A.z;
 vec2 q=vec2(P.x+.41*P.z,P.y+.28*P.z);
 float w=sin(q.x*49.+cos(q.y*38.))*sin(q.y*51.+3.*q.x);
 if(kind==9&&m!=2){
  if(m==1){
   float r=scute(P.xz*vec2(7.5,8.5)+vec2(.08,.867)+.09*sin(24.*P.zx));
   c=mix(vec3(.128,.241,.147),vec3(.786,.533,.216),r*.77+.085*w+.13*cos(27.*r));
   c=mix(c,vec3(.09,.145,.09),smoothstep(.862,.937,r));
   c+=vec3(.36,.297,.15)*smoothstep(.956,.994,r);
   c=mix(c,vec3(.95,.80,.49),smoothstep(.855,.994,v)*(.74+.23*cos(u*144.)));
  }else if(m==3||m==4||m==5){
   float r=scute((m==3?q:P.xz)*28.+.13*sin(94.*q));
   c=mix(vec3(.26,.33,.155),vec3(.94,.84,.526),.12+.74*smoothstep(.66,.99,r)+.08*w);
   if(m==3)c=mix(c,vec3(.96,.861,.595),1.-smoothstep(-.009,.021,P.y));
  }
 }else if(kind==10&&m==1){
  float b=abs(P.z)*1.7;
  c=mix(vec3(.12,.24,.39),vec3(.409,.656,.705),b+.125*w);
  float a=dots(P.xz*10.+.12*sin(P.zx*38.),.164);
  c=mix(c,vec3(.136,.39,.501),dots(P.xz*10.+.12*sin(P.zx*38.),.208));
  c=mix(c,vec3(.26,.946,1.),a);
  c=mix(c,vec3(.83,.945,.981),1.-smoothstep(-.021,.008,P.y));
 }else if(kind==11&&m==1){
  c*=.9+.1*cos((P.y+.022*sin(P.x*33.))*118.);
  c+=vec3(.25,.28,.255)*dots(q*26.,.17);
 }else if(kind==12&&m!=2){
  float emergence=smoothstep(.04,.91,bank);
  c=mix(vec3(.29,.227,.307),vec3(.973,.393,.191),.08+.86*emergence+.093*w);
  c+=vec3(.263,.207,.154)*dots(22.*q+.139*sin(q.yx*44.),.18);
  if(m==8)c=mix(c,vec3(.997,.761,.584),dots(vec2(u*11.,v*6.),.37)*smoothstep(.32,.93,v));
 }else if(kind==13&&m==1){
  if(P.y>.06&&abs(P.z)<.038)c=vec3(1.);
  else c*=.84+.16*cos(P.x*81.);
 }else if(kind==14&&m==9){
  c=mix(c,vec3(.87,.41,.19),.39+.34*cos(55.*P.x+6.*sin(P.y*16.)));
  c=mix(c,vec3(.697,.572,.93),(.63+.19*w)*shell);
 }else if(kind==15){
  c+=vec3(.21,.41,.267)*dots(q*27.,.24);
  c+=vec3(.2,.15,.1)*smoothstep(.01,.11,P.z);
 }else if(kind==16&&m==12){
  c=mix(vec3(.52,.127,.208),C,u);
  if(seed>.45)c=mix(vec3(.05,.312,.318),vec3(.35,.92,.71),u);
  c=mix(c,vec3(1.,.886,.628),smoothstep(.75,.94,u));
 }else if(kind==17){
  gl_FragColor=vec4(mix(vec3(.439,.787,.826),C,glow),.36+.56*glow);return;
 }
 if(kind==10&&m!=2&&buried>.001){
  // Sand catches progressively on the leading edge, then dulls the back.
  float sediment=sin(q.x*197.+q.y*257.)*sin(q.y*307.-q.x*241.);
  vec3 sand=mix(vec3(.621,.594,.462),vec3(.921,.84,.661),.5+.5*sediment);
  float coating=buried*(.46+.24*smoothstep(.09,.53,abs(P.z))+.092*w);
  c=mix(c,sand,coating);
 }
 if(kind==12&&m!=2){
  float veil=smoothstep(.025,.99,ink);
  c=mix(c,vec3(.16,.113,.192)+vec3(.056,.032,.041)*w,veil*.82);
 }
 if(kind==16&&m==12){
  float biolume=smoothstep(.55,.95,u)*glow;
  c+=mix(vec3(.21,.098,.31),vec3(.115,.346,.25),smoothstep(.35,.55,seed))*biolume;
 }
 float diffuse=max(0.,dot(n,normalize(vec3(-.4,.81,.62))));
 float spec=pow(max(0.,dot(n,normalize(vec3(-.23,.55,.87)))),19.);
 float rim=pow(1.-min(1.,n.z),3.);
 if(m!=2)c=c*(.673+.42*diffuse)+.222*spec+rim*vec3(.067,.14,.153);
 c+=max(0.,n.y)*.088*pow(1.-min(1.,abs(sin(21.*q.x+t)+sin(29.*q.y-.7*t))),4.);
 c*=vec3(daylight,daylight*.8+.2,daylight*.48+.52);
 gl_FragColor=vec4(c,1.);
}`;function Xm(n,e,t,i){let s=n.k;ad.has(s)||ad.set(s,jb(s));let r={buried:{value:0},ink:{value:0},shell:{value:0},beat:{value:0},t:e,kind:{value:s},bank:{value:0},daylight:t,seed:{value:n.seed},glow:i},o=new Qe({vertexShader:Qb,fragmentShader:eM,uniforms:r,side:Et,transparent:s===17,depthWrite:s!==17});o.forceSinglePass=!0;let a=new ut(ad.get(s),o);return{obj:a,pose(c,l,h,u,d,m,x,y){a.position.set(c,900-l,h),a.rotation.set(s<11?x*kt(u):s===15?-1.06:s===16?.24:0,-u,-d,"YZX"),a.scale.setScalar(n.L*(1+h*55e-5)),r.beat.value=m,r.bank.value=x,s===14&&(r.shell.value=xu.smoothstep(-kt(u),-.43,.43)),a.renderOrder=600+Math.round(h)}}}var{sin:qm,cos:Ym,max:Zm,min:Zl,hypot:b3}=Math,Jl=18,Jm=[18,29,48],tM=[1,3,5,14,16,17,37,53];function $l(n,e,t){return t===2||t===1&&e<29||t===0&&(n.k<=7?tM.includes(n.id):[93,96,97,98,99,100,101,102,104,106].includes(n.id))}function $m(n,e,t){let i=Zm(0,(t-n.start)/15),s=e*2.39996+n.serial*1.07,r=Math.sqrt(e+.9)*(4.4+Zl(i,5)*2.1),o=Zl(1567,Zm(33,n.x+Ym(s)*r+qm(i*.66+e)*Zl(17,i))),a=Zl(743,n.y-14+i*(6.3+e%5*.57))+qm(s)*r*.64;return{x:o,y:a,z:96+38*Ym(s*3.1)}}function Km(n,e,t){let i=new Ut,s=500,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new qt(r,3).setUsage(Js),c=new qt(o,3).setUsage(Js);i.setAttribute("position",a),i.setAttribute("stylePt",c);let l=new Qe({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{px:t},vertexShader:`
 attribute vec3 stylePt;
 uniform float px;
 varying vec2 v;
 void main(){
  v=stylePt.yz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  gl_PointSize=max(2.,stylePt.x*px);
 }`,fragmentShader:`
 varying vec2 v;
 void main(){
  vec2 d=gl_PointCoord*2.-1.;
  float r=length(d);
  if(r>1.)discard;
  if(v.x<.5)gl_FragColor=vec4(vec3(.27,.92,1.)+max(0.,.57-r),v.y*(.4*pow(1.-r,2.)+.66*(1.-smoothstep(.03,.21,r))));
  else if(v.x<1.5)gl_FragColor=vec4(mix(vec3(1.,.914,.537),vec3(.83,.38,.102),smoothstep(-.43,.84,d.y)),v.y*(1.-smoothstep(.67,1.,r)));
  else gl_FragColor=vec4(vec3(.71,.95,1.),v.y*(1.-smoothstep(.005,.062,abs(r-.91))));
 }`}),h=new Wi(i,l);return h.frustumCulled=!1,h.renderOrder=2100,n.add(h),(u,d,m,x,y)=>{let f=0,p=(v,g,M,S,E)=>{f>=s||(a.setXYZ(f,v,900-g,366),c.setXYZ(f++,M,S,E))},w=u/15;for(let v of d){let g=Math.max(0,(u-v.start)/15);if(!(u>=v.expires)){if(v.type==="feed")for(let M=0;M<Jl;M++){let S=v.bites.find(b=>b.i===M);if(S&&u>=S.at)continue;let{x:E,y:C}=$m(v,M,u);p(E,C,5+M%4,1,Math.min(1,(v.expires-u)/18))}else if(g<1.6)for(let M=0;M<3;M++){let S=(g-.185*M)/1.13;S>=0&&S<1&&p(v.x,v.y,16+168*S,2,.65*(1-S))}if(v.type==="tap"&&g<3.36)for(let M=0;M<(y?28:63);M++){let S=M*2.39996,E=(1-Math.exp(-g*2.9))*(37+89*(M%13)/13);p(v.x+E*Math.cos(S),v.y+E*Math.sin(S)-g*9,12+18*(M%7)/7,0,(.35+e.value)*Math.max(0,1-g*.3))}}}e.value>.01&&m.forEach(({obj:v},g)=>{if(!v.visible)return;let M=x[g].k;if(M===17)for(let S=0;S<(y?29:70);S++){let E=S*2.4+w*.03,C=12+Math.sqrt(S)*11;p(v.position.x+C*Math.cos(E)+12*Math.sin(w+S),900-v.position.y+.58*C*Math.sin(E),10+S%23,0,e.value*(.56+.42*Math.sin(w*1.74+S)))}else if((M<5||M===9||M===10)&&(!y||M>4))for(let S=0;S<8;S++){let E=(w*.56+S*.125)%1,C=v.scale.x*(.34+.6*E);p(v.position.x-C*Math.cos(v.rotation.y),900-v.position.y+Math.sin(S*2.4+w)*E*26,9+S%7,0,e.value*.68*(1-E))}}),i.setDrawRange(0,f),h.visible=f>0,f&&(c.needsUpdate=!0,a.needsUpdate=!0)}}function jm(n,e,t){let s=new Un(1,1),r=new wn(new Float32Array(52),1);s.setAttribute("strength",r);let o=new Gi(s,new Qe({transparent:!0,depthWrite:!1,uniforms:{daylight:t},vertexShader:`attribute float strength;varying vec2 v;varying float alpha;
 void main(){v=uv;alpha=strength;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;varying float alpha;uniform float daylight;
 void main(){vec2 d=2.*v-1.;float k=max(0.,1.-dot(d,d));gl_FragColor=vec4(.003,.048,.09,alpha*k*k*daylight);}`}),52);o.frustumCulled=!1,o.renderOrder=-50,n.add(o);let a=new ht;return(c,l,h)=>{let u=0;c.forEach(({obj:d},m)=>{let x=l[m].k;if(!d.visible||x===8||x===11||x===13||x===17||u>=52)return;let{x:y,y:f,z:p}=d.position,w=d.scale.x;if(x>=12)a.makeScale(w*1.44,w*(x===15?.69:.44),1).setPosition(y,f-w*(x===15?.063:.212),-578),r.setX(u,.58);else{if(h===0&&x<9||h===1&&x>=5&&x<8)return;let v=Math.min(207,Math.max(39,114-.33*p)),g=Math.max(0,f-v),M=Math.min(1,g/600),S=y+(y-527)*22e-5*g;if(S<400||S>1260||g>692)return;let E=Math.max(0,Math.min(1,(S-400)/200,(1260-S)/200)),C=w*(1.44+.93*M);a.makeScale(C*(.55+.45*Math.abs(Math.cos(d.rotation.y))),w*((x===10?.76:.31)+.43*M),1),a.setPosition(S,Math.min(v,f-w*.14),-579),r.setX(u,E*(.29-.225*M))}o.setMatrixAt(u++,a)}),o.count=u,o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0}}var Si=null;function Qm(n){try{Si??=new AudioContext,Si.state==="suspended"&&Si.resume().catch(()=>{});let e=Si.createBufferSource(),t=Si.sampleRate,i=Si.createBuffer(1,Math.ceil(t*.32),t),s=i.getChannelData(0),r=1+Math.random()*.036-.018,o=0;for(let a=0;a<s.length;a++){let c=a/t,l=c*6.2831853*r,h=Math.random()*2-1,u=.29*Math.sin(l*932)*Math.exp(-26*c)+.104*Math.sin(l*1666)*Math.exp(-36*c)+.045*Math.sin(l*2827)*Math.exp(-59*c),d=.183*Math.sin(l*294)*Math.exp(-45*c)+.177*Math.sin(l*513)*Math.exp(-25*c);s[a]=(u+d+.124*(h-o)*Math.exp(-325*c))*Math.min(1,c*2900),o=h}if(e.buffer=i,Si.createStereoPanner){let a=Si.createStereoPanner();a.pan.value=Math.max(-.67,Math.min(.67,n)),e.connect(a),a.connect(Si.destination)}else e.connect(Si.destination);return e.start(),!0}catch{return!1}}function e0(n){let e=h=>document.getElementById(h),t=e("linkStats"),i=e("settings"),s=(h,u)=>{let d=e("link"+h);d.textContent!==u&&(d.textContent=u)},r=0,o=null,a=h=>Math.round(h)+" \u6BEB\u79D2";async function c(){let h=new AbortController;o=h;let u=performance.now(),d=setTimeout(()=>h.abort(),3e3);r=u+5e3;try{let m=await fetch("./ping?at="+Math.floor(u),{cache:"no-store",signal:h.signal});o===h&&s("Rtt",m.status===204?a(performance.now()-u):"\u65E0\u6CD5\u6D4B\u91CF")}catch{o===h&&s("Rtt","\u672A\u54CD\u5E94")}finally{clearTimeout(d),o===h&&(o=null)}}function l(){let h=!i.hidden&&!document.hidden;if((!h||!t.open)&&(o&&(o.abort(),o=null),r=0,!h))return;let u=n(),d=performance.now(),m=u.lastArrival<0?0:d-u.lastArrival;s("Brief",u.lastArrival<0?"\u8FDE\u63A5\u4E2D":m>700?"\u7B49\u5F85\u6570\u636E":u.predicted?"\u9884\u6D4B\u6E38\u52A8":u.delay>185?"\u7F13\u51B2\u8C03\u8282\u4E2D":"\u5B9E\u65F6\u64AD\u653E"),t.open&&(s("Buffer",a(u.delay)),s("Max",a(Math.max(u.longestGap,m))),s("Gaps",u.gaps+" \u6B21"),s("Coast",u.predictions+" \u6B21"),s("Stops",u.freezes+" \u6B21"),s("Draw",u.slowFrames+" \u6B21"),!o&&d>=r&&c())}t.addEventListener("toggle",l),document.addEventListener("visibilitychange",l),new MutationObserver(l).observe(i,{attributes:!0,attributeFilter:["hidden"]}),setInterval(l,1e3)}var nM=[20,30,45,60],ld=[20,60,60],hd=(n,e)=>nM.includes(e)?e:ld[n];function i0(n,e,t){let i=1e3/t;return n<e-1?0:(n-e>=i?n:e)+i}var cd=2*Math.PI,Kl=(n,e)=>e+cd*Math.round((n-e)/cd),rr=(n,e,t)=>Math.max(e,Math.min(n,t)),t0=(n,e)=>n*e<=0?0:2*n*e/(n+e),Ta=152,iM=460,n0=340,sM=240,rM=[22,60,-409],oM=[1578,850,360],fo=class{constructor(e=1e3/15){mt(this,"frames",[]);mt(this,"step");mt(this,"delay",Ta);mt(this,"target",Ta);mt(this,"lastArrival",-1);mt(this,"holdUntil",0);mt(this,"lastDraw",-1);mt(this,"predicted",!1);mt(this,"predictions",0);mt(this,"longestGap",0);mt(this,"gaps",0);mt(this,"freezes",0);mt(this,"slowFrames",0);mt(this,"frozenSince",-1);mt(this,"frozen",!1);mt(this,"lateTicks",0);mt(this,"cursor",-1/0);mt(this,"correcting",-1/0);mt(this,"extrapolatedFrom",-1);mt(this,"output",new Float64Array(0));mt(this,"velocity",new Float64Array(0));mt(this,"error",new Float64Array(0));this.step=e}widen(e,t){e<Ta-22||(this.target=Math.max(this.target,Math.min(iM,e+23)),this.holdUntil=t+6e3)}push(e,t){let i=this.frames,s=i.at(-1),r=t;if(s){let o=e[0]-s.packet[0];if(o<=0||e.length!==s.packet.length)return;let a=t-this.lastArrival;this.longestGap=Math.max(a,this.longestGap),a>150&&this.gaps++,this.widen(a,t);let c=s.at+this.step*o;if(Math.abs(c-t)>1150||o>10)i.length=0;else{let l=t-c;this.lateTicks=l>55&&a>this.step*.55?this.lateTicks+1:0,this.lateTicks>=3&&this.widen(l+this.step,t);let h=l>55?this.lateTicks>=3?this.step*.05:0:1;r=c+rr(l*.035,-this.step*.033,h);for(let u=1;u<e.length;u+=8){e[u+3]=Kl(s.packet[u+3],e[u+3]);let d=Kl(s.packet[u+5],e[u+5]);e[u+5]=o>1&&d<s.packet[u+5]-.2?d+cd:d}}}i.length||(this.lastDraw=-1,this.delay=this.target=Ta,this.predicted=!1,this.cursor=-1/0,this.lateTicks=0,this.frozenSince=-1,this.frozen=!1,this.correcting=-1/0,this.output=new Float64Array(e.length),this.velocity=new Float64Array(e.length),this.error=new Float64Array(e.length)),this.lastArrival=t,i.push({at:r,packet:e}),i.length>24&&i.shift()}read(e,t=60){let i=this.frames,s=i.at(-1),r=this.lastDraw<0?0:Math.max(0,e-this.lastDraw);r>Math.max(50,1800/t)&&this.slowFrames++,this.lastDraw=e;let o=e-this.lastArrival;this.widen(o,e),e>this.holdUntil&&(this.target=Math.max(Ta,this.target-r*.012)),this.delay+=rr(this.target-this.delay,-r*.03,r*.11);let a=this.cursor===-1/0?1/0:this.cursor+r*1.08,c=this.cursor=Math.min(e-this.delay,s.at+n0,a);for(;i.length>3&&c>=i[2].at;)i.shift();let l=i.length>=3&&c>=i[1].at?1:0,h=i[l],u=i[l+1]??h,d=Math.max(1,u.at-h.at),m=h.packet,x=u.packet,y=i[l-1],f=i[l+2],p=Math.max(0,c-u.at),w=h!==u&&p>0,v=rr((c-h.at)/d,0,1),g=v*(1-v)*(1-v),M=v*v*(v-1),S=y?d/(h.at-y.at):0,E=f?d/(f.at-u.at):0,C=this.output;w&&!this.predicted&&this.predictions++;let b=this.predicted&&(!w||this.extrapolatedFrom!==x[0]);this.extrapolatedFrom=x[0],b&&(this.correcting=e),this.predicted=w;let _=rr((e-this.correcting)/sM,0,1),A=1-_*_*(3-2*_),U=p/d,D=U*(1-.21*p/n0),O=C[0];C[0]=Math.max(O,m[0]+(x[0]-m[0])*(v+U)),r&&C[0]===O&&e-this.frames[0].at>this.delay?(this.frozenSince<0&&(this.frozenSince=e-r),!this.frozen&&e-this.frozenSince>=100&&(this.freezes++,this.frozen=!0)):(this.frozenSince=-1,this.frozen=!1);for(let F=1;F<m.length;F++){let N=x[F]-m[F],L=(F-1)%8,k=m[F]+v*N;if(w)if(L<3){let Y=L===0?65:L===1?48:40;k+=rr(N*D,-Y,Y)}else if(L===3||L===4){let Y=L===3?.6:.2;k+=rr(N*D,-Y,Y)}else L===5&&(k+=N*D);else if(N&&v>0&&v<1){let Y=y?t0((m[F]-y.packet[F])*S,N):N,$=f?t0((f.packet[F]-x[F])*E,N):N;k+=(Y-N)*g+($-N)*M}if(b){let Y=C[F]+this.velocity[F]*Math.min(r,35);this.error[F]=(L===3||L===5?Kl(k,Y):Y)-k}A&&(k+=this.error[F]*A),L===7&&A&&(k=Math.max(0,k)),(w||A)&&L<3&&(k=rr(k,Math.min(m[F],x[F],rM[L]),Math.max(m[F],x[F],oM[L])));let V=k-C[F];this.velocity[F]=r>0?((L===3||L===5)&&Math.abs(V)>Math.PI?Kl(C[F],k)-C[F]:V)/r:0,C[F]=k}return C}};var $e=n=>document.getElementById(n),ws=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0"),fd=86400,ud=(n,e)=>e-n.born<fd?Math.floor((e-n.born)/3600)+" \u5C0F\u65F6":Math.floor((e-n.born)/fd)+" \u5929";function Ti(n,e=!1){let t=new Date((n+28800)*1e3).toISOString();return e?t.slice(0,10):t.slice(5,10).replace("-","/")+" "+Jt(n)}var s0=(n,e,t)=>Math.max(0,Math.min(100,Math.floor((t-n)*100/(e-n)))),or=n=>n===2?"\u5C0F\u4E11\u9C7C":Nt[n][0];function gt(n,e){let t=$e(n);t.textContent!==e&&(t.textContent=e)}function Se(n,e="",t=""){let i=document.createElement(n);return t&&(i.className=t),i.textContent=e,i}function wi(n,e){$e(n).hidden=!e,gt(n,e)}function aM(n){let e=Se("div","","incubation"),t=Se("i");return t.style.width=n+"%",e.append(t),e}function dd(n,e){let t=e>=n.laid,i=t?s0(n.laid,n.hatch,e):s0(n.paired,n.laid,e),s=t?n.hatch:n.laid,r=t?"\u5B75\u5316":"\u4EA7\u5375",o=s-e,a=o<3600?"\u7EA6 "+Math.max(1,Math.ceil(o/60))+" \u5206\u949F\u540E"+r:"\u9884\u8BA1 "+Ti(s)+" "+r;return{laid:t,percent:i,eta:a,status:t?"\u5B75\u5316\u4E2D":"\u7ED3\u4F34\u6C42\u5076"}}function r0(n,e,t,i,s){let r,o,a=0,c=!1,l=0,h="",u="water",d="";try{d=localStorage.getItem("tide-last-family-event")||""}catch{}let m=$e("nick"),x=$e("renameForm"),y=$e("submitName"),f=(L,k)=>(k?k+" ":"")+ws(L),p=L=>f(r.life.fish[L]?.uid??L,r.names[L]),w=(L,k)=>{let V=L.kin?.[k],Y=L[k];return!V||r.life.fish[Y]?.uid===V.uid?p(Y):f(V.uid,r.life.succession.log.find($=>$.uid===V.uid)?.name||V.name)},v=L=>"\u6BCD "+w(L,"mother")+"  \xB7  \u7236 "+w(L,"father");function g(L){let k=typeof L=="boolean"?L?"life":"water":L;u=k;for(let V of["water","garden","life","family"])$e(V+"Body").hidden=V!==k,$e(V+"Tab").setAttribute("aria-pressed",String(V===k));$e("ecoBody").scrollTop=0,_()}$e("waterTab").onclick=()=>g(!1),$e("gardenTab").onclick=()=>g("garden"),$e("lifeTab").onclick=()=>g(!0),$e("familyTab").onclick=()=>g("family");function M(L){l=L,g("family")}function S(L,k){let V=Se("button",k?"\u5B75\u5316\u9884\u6F14":"\u6210\u957F\u56DE\u770B","filmBtn");return V.onclick=()=>{let Y=Ju(r.life,L);Y?t(Y):e("\u8FD9\u7A9D\u7684\u8BB0\u5F55\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9")},V}function E(){let L=r.life,k=xa(L),V=$e("portrait"),Y=$e("clutches"),$=k.find(j=>j.id===l)||k[0];l=$?.id||0;let ie=JSON.stringify([l,Math.floor(L.now/3600),L.serial,L.hatched,L.departed,L.succession.deaths,L.events.at(-1),r.names]);if(ie===h)return;if(h=ie,V.replaceChildren(),Y.replaceChildren(),gt("albumCount",k.length+" \u7A9D \xB7 "+L.departed+" \u5C3E\u8FC1\u51FA"),!$){V.append(Se("p","\u7B2C\u4E00\u5BF9\u4EB2\u9C7C\u7ED3\u4F34\u540E\uFF0C\u8FD9\u91CC\u4F1A\u8BB0\u4E0B\u5B83\u4EEC\u7684\u6545\u4E8B\u3002","empty"));return}if(k.length>1){let j=Se("select");j.setAttribute("aria-label","\u9009\u62E9\u5BB6\u65CF");for(let fe of k){let Fe=Se("option","\u7B2C "+fe.id+" \u7A9D \xB7 "+or(fe.k)+"\u3000"+(fe.nest?dd(fe.nest,L.now).status:fe.kids.some(De=>L.now<De.depart)?"\u5728\u7F38":"\u5DF2\u8FC1\u51FA"));Fe.value=String(fe.id),Fe.selected=fe.id===l,j.add(Fe)}j.onchange=()=>M(+j.value),Y.append(j)}let{id:re,k:Te,mother:ge,father:z,kids:q,nest:te}=$,ye=Se("div","","albumHead");ye.append(Se("b",or(Te)+" \xB7 \u7B2C "+re+" \u7A9D"),Se("small",Nt[Te][1])),V.append(ye);function Z(j,fe,Fe,De,I){let T=Se(De?"button":"div","","profile"),H=Se("img");return H.alt="",H.src=i(j,I?.marking??L.fish[j.id]?.marking??j.marking,!!j.born,I?.genes??j.genes,L.now),T.append(H,Se("strong",fe),Se("small",Fe)),De&&(T.onclick=De),T}let xe=Se("div","","relatives pair");for(let j of[ge,z]){let fe=j===ge?"mother":"father",Fe=te||q[0],De=Fe.kin?.[fe]||L.fish[j],I=L.fish[j].uid===De.uid,T=(j===ge?"\u6BCD":"\u7236")+" \xB7 \u7B2C "+De.generation+" \u4EE3";xe.append(Z({k:Te,id:De.uid},w(Fe,fe),T+(I?" \xB7 \u8DDF\u968F \u203A":" \xB7 \u7559\u5F71"),I?()=>s(j):null,De))}let ze=Se("div","","relatives offspring");if(V.append(xe,Se("div","","branch"),ze),te){let j=L.now>=te.laid,fe=Se("button","","unborn");if(j)for(let Fe=0;Fe<te.count;Fe++)fe.append(Se("i"));fe.append(Se("span",j?te.count+" \u679A\u5375 \xB7 \u770B\u5DE2\u4F4D \u203A":"\u7ED3\u4F34\u6C42\u5076 \xB7 \u770B\u5DE2\u4F4D \u203A")),fe.onclick=()=>n({type:"nest",id:re}),ze.append(fe)}else for(let j of q){let fe=L.now>=j.depart,Fe=Object.keys(L.fish).find(T=>L.fish[T].uid===j.id),De=Fe?"\u5DF2\u56DE\u6E38 \xB7 \u8DDF\u968F \u203A":fe?j.returned?"\u56DE\u6E38\u7559\u5F71":"\u5DF2\u8FC1\u51FA":wa(j,L.now)+" \xB7 \u8DDF\u968F \u203A",I=Fe?()=>s(+Fe):fe?null:()=>n({type:"young",id:j.id});ze.append(Z(j,Fe?p(+Fe):fe?f(j.id,j.name):p(j.id),"\u7B2C "+j.generation+" \u4EE3 \xB7 "+De,I))}let P=te||q[0],Le=te?te.hatch:q[0].born,we=Se("div","","milestones"),me=(j,fe)=>{if(!fe)return;let Fe=Se("div","","");Fe.append(Se("small",j),Se("time",(fe>L.now?"\u9884\u8BA1 ":"")+Ti(fe))),we.append(Fe)};me("\u7ED3\u4F34",P.paired),me("\u4EA7\u5375",P.laid),(!te||L.now>=te.laid)&&me("\u5B75\u5316",Le);for(let j of q)me(ws(j.id)+" \u6210\u5E74",j.mature),me(ws(j.id)+" \u8FC1\u51FA",j.depart),me(ws(j.id)+" \u56DE\u6E38",j.returned);V.append(we);let ae=Ju(L,re);ae&&V.append(S(re,!!te));let We=te?ae?.young:q;if(We?.length&&P.kin){let j=Se("details","","inheritance");j.append(Se("summary",te?"\u5B50\u4EE3\u7279\u5F81\u9884\u89C8":"\u5B50\u4EE3\u7684\u9057\u4F20\u7279\u5F81"));let{mother:fe,father:Fe}=P.kin;for(let De of We){let I=Se("div","","traitBio"),T=Se("img");T.alt="",T.src=i(De,De.marking,!1,De.genes);let H=Se("div");H.append(Se("strong",ws(De.id)+" \xB7 \u7B2C "+De.generation+" \u4EE3 \xB7 \u6210\u5E74\u793A\u610F"),Se("small",eo(De.genes))),I.append(T,H),j.append(I,Se("p",pa(De.genes,fe.genes,Fe.genes),"traitSummary"));let ee=Se("div","","traitChart"),se=Se("div","","traitLegend");se.append(Se("span","\u6BCD\u9C7C"),Se("span","\u7236\u9C7C"),Se("span","\u5B50\u4EE3")),j.append(se);for(let[Q,Ue]of[["hue","\u51B7\u6696"],["density","\u7EB9\u5BC6"],["build","\u4F53\u5BBD"],["bold","\u80C6\u91CF"],["curiosity","\u597D\u5947"],["activity","\u6D3B\u8DC3"],["aggression","\u9886\u5730\u6027"]]){let de=Se("div");de.append(Se("small",Ue));let Ce=Se("span");for(let[Pe,le]of[["\u6BCD\u9C7C",fe.genes],["\u7236\u9C7C",Fe.genes],["\u5B50\u4EE3",De.genes]]){let ve=Se("i"),Oe=Math.round(100*le[Q]);ve.title=Pe+" "+Oe,ve.style.left=Oe+"%",Ce.append(ve)}de.append(Ce,Se("b",String(Math.round(De.genes[Q]*100)))),ee.append(de)}j.append(ee)}j.append(Se("p","\u5404\u9879\u6309 0 \u5230 100 \u663E\u793A\uFF0C\u8D8A\u9760\u53F3\u8272\u8C03\u8D8A\u6696\u3001\u82B1\u7EB9\u8D8A\u5BC6\u3001\u4F53\u578B\u8D8A\u5706\u6DA6\u6216\u76F8\u5E94\u6027\u683C\u8D8A\u660E\u663E\u3002"+(te?"\u9884\u89C8\u4F7F\u7528\u8FD9\u7A9D\u9C7C\u7684\u9884\u5B9A\u7279\u5F81\uFF0C\u4E0D\u63D0\u524D\u5B75\u5316\u3002":""),"albumNote")),V.append(j)}q.length&&V.append(Se("p","\u5B50\u4EE3\u753B\u50CF\u968F\u5E74\u9F84\u53D8\u5316\u3002\u70B9\u5F00\u9057\u4F20\u7279\u5F81\uFF0C\u53EF\u770B\u6210\u5E74\u540E\u7684\u82B1\u7EB9\u793A\u610F\uFF0C\u548C\u53CC\u4EB2\u5BF9\u7167\u3002","albumNote"))}function C(){let{now:L,fish:k,succession:V}=r.life,Y=Object.values(k),$=Y.filter(re=>re.elder<=L).length;gt("generation","\u7B2C "+Math.max(...Y.map(re=>re.generation))+" \u4EE3"),gt("ageStats",Y.length+" \u5C3E\u5E38\u9A7B\u9C7C \xB7 "+$+" \u5C3E\u8001\u5E74\u9C7C"),gt("reefStats",V.outer.length+" \u5C3E\u5728\u5916\u7901 \xB7 "+V.returns+" \u5C3E\u56DE\u6E38 \xB7 "+V.immigrants+" \u5C3E\u8FC1\u5165"),gt("turnovers",V.deaths?"\u4E16\u4EE3\u66F4\u66FF \xB7 "+V.deaths+" \u6B21":"\u56DE\u6E38\u4E0E\u66F4\u66FF");let ie=$e("successionLog");ie.replaceChildren(),V.log.length||ie.append(Se("p","\u5E38\u9A7B\u9C7C\u81EA\u7136\u7EC8\u8001\u540E\uFF0C\u6D45\u6E7E\u4F1A\u4F18\u5148\u8FCE\u56DE\u540C\u79CD\u7684\u6210\u5E74\u5B50\u4EE3\u3002\u62A4\u5375\u7684\u4EB2\u9C7C\u4F1A\u7B49\u5230\u8FD9\u4E00\u7A9D\u5B75\u5316\u3002","albumNote"));for(let re of[...V.log].reverse()){let Te=Se("div","","replacement"),ge=f(re.uid,re.name),z=f(re.successor,re.successorName);Te.append(Se("small",Ti(re.at,!0)+" \xB7 "+or(re.k)),Se("span",ge+" \u81EA\u7136\u7EC8\u8001\uFF0C\u4EAB\u5E74 "+Math.floor((re.at-re.born)/fd)+" \u5929"));let q=k[re.slot].uid===re.successor,te=Se(q?"button":"span","\u7B2C "+re.nextGeneration+" \u4EE3 \xB7 "+z+" "+re.origin+(q?"\u3000\u8DDF\u968F \u203A":""));q&&(te.onclick=()=>s(re.slot)),Te.append(te),ie.append(Te)}}function b(){let L=r?.life?.events?.at(-1),k=$e("lifeTab").querySelector("i"),V=r?.life?.succession?.log.at(-1),Y=V&&(!L||V.at>L.at)?"succession-"+V.uid:L?[L.at,L.nest,L.type,L.child].join("-"):"";if((u==="life"||u==="family")&&!$e("ecoPanel").hidden&&Y!==d){d=Y;try{localStorage.setItem("tide-last-family-event",Y)}catch{}}k.hidden=!(Y&&Y!==d),$e("habitat").classList.toggle("news",!k.hidden)}function _(){if(!r||(b(),$e("ecoPanel").hidden))return;if(u==="family"){C(),E();return}if($e("lifeBody").hidden)return;let{now:L,nests:k,young:V,events:Y,hatched:$,departed:ie}=r.life;gt("nurseryCount",k.length+" \u7A9D \xB7 "+V.length+" \u5C3E\u5728\u7F38"),gt("historyCount","\u7D2F\u8BA1\u5B75\u5316 "+$+" \u5C3E \xB7 \u8FC1\u51FA "+ie+" \u5C3E");let re=$e("nests"),Te=$e("children"),ge=$e("lifeEvents");k.length?re.replaceChildren(...k.map(z=>{let{laid:q,percent:te,eta:ye,status:Z}=dd(z,L),xe=Se("button","","nest"),ze=Se("div","","nestTitle"),P=Se("span",Z);ze.append(Se("b",or(z.k)+" \xB7 \u7B2C "+z.id+" \u7A9D"),P);let Le=Se("div","","nestFoot");Le.append(Se("small",ye),Se("span","\u770B\u5DE2\u4F4D \u203A")),xe.append(ze,Se("small",v(z)+(q?"  \xB7  "+z.count+" \u679A\u5375":"")),aM(te),Le),xe.onclick=()=>n({type:"nest",id:z.id});let we=Se("section","","nestBlock"),me=Se("div","","nestActions"),ae=Se("button","\u67E5\u770B\u5BB6\u8C31");return ae.onclick=()=>M(z.id),me.append(ae),q&&me.append(S(z.id,!0)),we.append(xe,me),we})):re.replaceChildren(Se("p","\u76EE\u524D\u6CA1\u6709\u65B0\u7A9D\u3002\u914D\u5BF9\u4F1A\u5728\u6668\u95F4\u548C\u508D\u665A\u8FDB\u884C\uFF0C\u826F\u597D\u7684\u6C34\u8D28\u548C\u5145\u8DB3\u7684\u98DF\u7269\u6709\u5229\u4E8E\u7E41\u80B2\u3002","empty")),$e("youngHead").hidden=!V.length,Te.replaceChildren(...[...V].reverse().map(z=>{let q=Se("button","","fry");q.append(Se("span",r.names[z.id]||or(z.k)+" "+ws(z.id)),Se("small",wa(z,L)+" \xB7 "+ud(z,L)+" \u203A")),q.onclick=()=>n({type:"young",id:z.id});let te=Se("div","","kidRow"),ye=Se("button","\u5BB6\u8C31");return ye.onclick=()=>M(z.nest),te.append(q,ye),te})),ge.replaceChildren(...[...Y].reverse().map(z=>{let q=Se("li"),te=z.child&&r.life.archive?.find(xe=>xe.id===z.child)?.name,ye=z.child?te?te+" "+ws(z.child):p(z.child):"\u7B2C "+z.nest+" \u7A9D",Z=z.type==="\u5B75\u5316"?" "+z.count+" \u5C3E":z.type==="\u4EA7\u5375"?" "+z.count+" \u679A":"";return q.append(Se("time",Ti(z.at)),Se("span",or(z.k)+" \xB7 "+ye+" "+z.type+Z)),q}))}function A(L){a=L,$e("rename").hidden=!c||!L,gt("rename",r.names[L]?"\u6539\u540D":"\u53D6\u540D")}function U(L,k){gt("name",r.names[k]||Nt[L][0]),gt("latin",r.names[k]?Nt[L][0]:Nt[L][1]),gt("desc",Nt[L][2]),A(k)}function D(L,k){if(!r||!L)return;let{now:V,fish:Y,nests:$}=r.life,ie=Y[L.id];U(L.k,L.id),$e("vitals").hidden=!1,$e("familyBack").hidden=!0;let re=ie&&$.find(z=>z.mother===L.id||z.father===L.id);wi("lifeLine",ie?ie.sex+" \xB7 "+ie.origin+" \xB7 "+wa(ie,V)+" \xB7 \u6A21\u62DF\u5E74\u9F84 "+ud(ie,V)+" \xB7 \u751F\u4E8E "+Ti(ie.born,!0)+(re?" \xB7 \u7B2C "+re.id+" \u7A9D"+(V<re.laid?"\u6C42\u5076\u4E2D":"\u62A4\u5375\u4E2D"):""):""),wi("traitsLine",eo(ie?.genes));let Te=!!ie&&Number.isFinite(k?.trust);if($e("socialBar").hidden=!Te,Te){gt("rapport","\u719F\u6089\u5EA6 "+Math.round(k.trust*100)+"%"+(k.home?" \xB7 "+k.home:""));let z=$e("bestFriend"),q=k.friend;z.hidden=!q,q&&(gt("bestFriend","\u540C\u4F34 "+p(q)+" \u203A"),z.onclick=()=>s(q));let te=[q?"\u4E0E "+p(q)+" \u7684\u4EB2\u5BC6\u5EA6 "+Math.round(100*k.bond)+"%":"",k.rival?"\u6700\u8FD1\u4E0E "+p(k.rival)+" \u4E89\u8FC7\u9886\u5730":""];wi("socialLine",te.filter(Boolean).join("\u3002")||"\u5403\u4E0B\u9C7C\u98DF\u3001\u56DE\u5E94\u62DB\u624B\u540E\u9760\u8FD1\uFF0C\u90FD\u80FD\u589E\u52A0\u5BF9\u6295\u5582\u8005\u7684\u719F\u6089\u5EA6\u3002")}else wi("socialLine","");let ge=[];if(k?.foodMemory>.07){let z=k.foodX<565?"\u5DE6\u4FA7":k.foodX>1035?"\u53F3\u4FA7":"\u4E2D\u90E8",q=k.foodY<290?"\u4E0A\u5C42":k.foodY>590?"\u4E0B\u5C42":"\u4E2D\u5C42";ge.push("\u8BB0\u5F97"+z+q+"\u7684\u6295\u5582\u70B9")}k?.fearMemory>.09&&ge.push("\u4ECD\u5728\u907F\u5F00\u53D7\u60CA\u533A\u57DF"),wi("memoryLine",ge.join("\uFF0C"))}function O(){if(!o||!r)return;let{now:L,nests:k,young:V}=r.life,Y=o.type==="nest"?k.find(ie=>ie.id===o.id):null,$=o.type==="young"?V.find(ie=>ie.id===o.id):null;if(!(!Y&&!$))if($e("socialBar").hidden=$e("socialLine").hidden=!0,wi("traitsLine",$?.genes?eo($.genes)+"\u3002"+pa($.genes,$.kin?.mother?.genes,$.kin?.father?.genes):""),$e("vitals").hidden=!0,$e("next").hidden=!0,$e("familyBack").hidden=!1,Y){let{laid:ie,status:re,percent:Te,eta:ge}=dd(Y,L);A(0),gt("name",or(Y.k)),gt("latin","\u7B2C "+Y.id+" \u7A9D"),gt("mood",re+" "+(Te||"\u4E0D\u8DB3 1")+"%"),gt("bioLine",ge),gt("which","\u89C2\u5BDF\u5DE2\u4F4D"),wi("lifeLine",v(Y)),wi("memoryLine",ie?"\u5DF2\u4EA7 "+Y.count+" \u679A\u5375 \xB7 "+Ti(Y.laid):"\u914D\u5BF9\u4E8E "+Ti(Y.paired)),gt("desc",ie?"\u4EB2\u9C7C\u4F1A\u8F6E\u6D41\u9760\u8FD1\u5DE2\u4F4D\uFF0C\u5375\u5185\u7684\u80DA\u80CE\u9010\u6E10\u663E\u5F62\u3002":"\u7559\u610F\u4EB2\u9C7C\u76F8\u5411\u6E38\u52A8\u7684\u5F27\u7EBF\u3002\u4FDD\u6301\u6C34\u8D28\u7A33\u5B9A\uFF0C\u7B49\u5F85\u5B83\u4EEC\u4EA7\u5375\u3002"),gt("personality",""),gt("mealLog","")}else U($.k,$.id),gt("mood",wa($,L)+" \xB7 "+$.sex),gt("bioLine","\u7B2C "+$.nest+" \u7A9D \xB7 \u51FA\u751F "+ud($,L)+" \xB7 \u4F53\u957F "+Math.round(100*Sa($,L))+"%"),gt("which",ws($.id)),wi("lifeLine",v($)),wi("memoryLine","\u5B75\u5316\u4E8E "+Ti($.born,!0)+" "+Jt($.born)),gt("desc",Fl(vs($,L))),gt("personality","\u4F53\u957F\u4EE5\u53CC\u4EB2\u5E73\u5747\u4F53\u957F\u4E3A\u57FA\u51C6\u3002"),gt("mealLog",L<$.mature?"\u9884\u8BA1 "+Ti($.mature,!0)+" \u6027\u6210\u719F":"\u9884\u8BA1 "+Ti($.depart,!0)+" \u8FC1\u5F80\u5916\u7901")}function F(){x.hidden=!0,o=null,a=0,$e("vitals").hidden=!1,$e("familyBack").hidden=!0}let N=0;return $e("rename").onclick=()=>{N=r.life.fish[a]?.uid??a,x.hidden=!1,m.value=r.names[a]||"",m.focus(),m.select()},$e("cancelName").onclick=()=>{x.hidden=!0},x.onsubmit=async L=>{L.preventDefault();let k=a,V=m.value.trim();if(!(!c||!k||y.disabled)){if(!/^[\p{L}\p{N}\p{M} ·_-]*$/u.test(V)||[...V].length>12){e("\u540D\u5B57\u9650 12 \u4E2A\u5B57\uFF0C\u53EF\u7528\u4E2D\u82F1\u6587\u3001\u6570\u5B57\u3001\u7A7A\u683C\u548C\u95F4\u9694\u53F7");return}y.disabled=!0;try{let Y=await fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"name",id:k,name:V,uid:N})});if(!Y.ok){e(Y.status===409?"\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9":Y.status===429?"\u64CD\u4F5C\u592A\u5FEB\uFF0C\u8BF7\u7A0D\u7B49\u4E00\u4E0B":"\u540D\u5B57\u6CA1\u6709\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u540D\u5B57");return}a===k&&(x.hidden=!0),e(V?"\u5DF2\u4FDD\u5B58\u540D\u5B57":"\u5DF2\u6062\u590D\u7269\u79CD\u540D")}catch{e("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u540D\u5B57\u6CA1\u6709\u4FDD\u5B58")}finally{y.disabled=!1}}},{paint:_,tab:g,adult:D,end:F,openAlbum:M,update(L,k){!x.hidden&&N!==(L.life.fish[a]?.uid??a)&&(x.hidden=!0,e("\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\uFF0C\u5DF2\u53D6\u6D88\u6539\u540D")),r=L,c=k,_(),O()},observe(L){F(),o=L,O(),$e("bioDetails").open=!0}}}var Tn=n=>document.getElementById(n),ar=n=>Math.round(n*100)+"%",cM=n=>Number(n.toFixed(1)).toLocaleString("zh-CN"),lM=["","quality","oxygen","waste","algae"],hM=["","\u6C34\u8D28\u6307\u6570","\u6EB6\u6C27\u6307\u6570","\u5E9F\u7269\u8D1F\u8377","\u9644\u7740\u85FB\u7C7B"],uM=[["phyto","\u6D6E\u6E38\u690D\u7269","#75e1c6"],["zoo","\u6D6E\u6E38\u52A8\u7269","#b7ddfc"],["prey","\u5C0F\u578B\u730E\u7269","#f7c68e"],["nutrients","\u8425\u517B\u76D0","#afa7f8"]],dM=[["hunger","\u9971\u8179","#f4cf95"],["energy","\u4F53\u529B","#77ddff"],["health","\u5065\u5EB7","#84eac8"]],o0=n=>{let e=Math.floor(n*1440);return e<60?e+" \u5206\u949F":e<1440?Math.floor(e/60)+" \u5C0F\u65F6 "+e%60+" \u5206\u949F":Math.floor(e/1440)+" \u5929 "+Math.floor(e/60)%24+" \u5C0F\u65F6"};function Ea(n,e){let t=e.map(([i,s,r])=>{let o=document.createElement("div"),a=document.createElement("span"),c=document.createElement("b"),l=document.createElement("i"),h=document.createElement("u");return o.className="measure",o.style.setProperty("--paint",r),a.append(document.createTextNode(s),c),l.append(h),o.append(a,l),Tn(n).append(o),u=>{let d=i==="hunger"?1-u[i]:u[i];h.style.width=c.textContent=ar(d)}});return i=>t.forEach(s=>s(i))}function St(n,e){let t=Tn(n);t.textContent!==String(e)&&(t.textContent=String(e))}function fM(n){return[[n.bold,"\u5927\u80C6","\u8C28\u614E"],[n.curiosity,"\u597D\u5947","\u5B89\u9759"],[n.activity,"\u6D3B\u6CFC","\u6C89\u7A33"],[n.aggression,"\u597D\u6597","\u6E29\u548C"]].sort((t,i)=>Math.abs(i[0]-.5)-Math.abs(t[0]-.5)).slice(0,2).map(([t,i,s])=>t>.5?i:s).join("\u3001")}function a0(n,e,t){let i=Ea("foodFlux",[["forage","\u9975\u9C7C\u7FA4","#80f5ec"],["hunters","\u730E\u9C7C\u7FA4","#f8cb8c"],["recyclers","\u5206\u89E3\u8005","#ace0b0"],["competition","\u7ADE\u4E89\u5F3A\u5EA6","#e5a1bc"]]),s=Ea("energyFlux",[["refuge","\u8349\u7901\u5E87\u62A4","#83e7d4"],["hunt","\u6355\u98DF\u5F3A\u5EA6","#facb8d"],["production","\u5149\u5408\u5F3A\u5EA6","#c8ef9c"],["recycle","\u5206\u89E3\u5F3A\u5EA6","#bad2eb"]]),r=Ea("gardenMeters",[["coral","\u73CA\u745A\u751F\u957F","#ffa59b"],["grass","\u6D77\u8349\u4E30\u5EA6","#80eac3"],["film","\u7901\u9762\u85FB\u819C","#d5e598"],["plankton","\u6D6E\u6E38\u751F\u7269","#8be2ff"]]),o=Ea("foodWeb",uM),a=Ea("vitals",dM),c=[],l={},h,u=-1,d=1,m=0,x=g=>l[g]?.mode||"\u89C2\u5BDF\u4E2D",y=Array.from({length:3},()=>{let g=document.createElement("button"),M=document.createElement("span"),S=document.createElement("small"),E=document.createElement("i");return E.textContent="\u203A",g.append(M,S,E),Tn("highlights").appendChild(g),g.onclick=()=>n(Number(g.dataset.index)),{b:g,name:M,tag:S}});function f(g=!1){if(!h||Tn("ecoPanel").hidden)return;let M=performance.now();if(g||M-m>7500){m=M;let S=new Set,E=c.map((b,_)=>{let A=x(b.id),U=/喷墨|扬沙|更换贝壳|追食|啄食|回应招手|结伴并游|好奇靠近|巡守领地|追逐同伴|潜入沙地|拂沙起游|换壳|清洁|换气|追赶|驱赶|进食|潜沙|求偶|躲避|逃|抢食|争/.test(A)?4:/啃|采|埋|回巢|护|觅|共生|摆动|休息|捕|探索/.test(A)?2:0;return{i:_,f:b,score:U+Math.sin(b.id*4.941+Math.floor(M/7500))*.42}}).filter(({i:b})=>e(b)).sort((b,_)=>_.score-b.score),C=0;for(let{i:b,f:_}of E){if(S.has(_.k))continue;S.add(_.k);let{name:A,b:U}=y[C++];if(U.dataset.index=String(b),A.textContent=h.names?.[_.id]||Nt[_.k][0],C===y.length)break}}for(let{b:S,tag:E}of y){let C=c[Number(S.dataset.index)];S.hidden=!C,C&&E.textContent!==x(C.id)&&(E.textContent=x(C.id))}}function p(){let g=c[u],M=h?.fish[g?.id];if(!M||u<0)return;let S=c.find((_,A)=>_.id===l[g.id]?.target&&e(A));t.adult(g,l[g.id]),St("mood",x(g.id)),a(M);let E=h.life.fish[g.id],C=E?.uid??g.id,b=C<0?"\u5916\u7901 "+-C:"\u4E2A\u4F53 "+String(C).padStart(3,"0");St("bioLine",b+(E?" \xB7 \u7B2C "+E.generation+" \u4EE3":"")+" \xB7 "+M.kind+" \xB7 "+fM(M)),St("personality","\u5165\u7F38\u7EA6 "+o0(M.ageDays)+"\uFF0C\u4E3B\u8981\u98DF\u7269\u4E3A"+M.diet+"\u3002"+(S?"\u6B63\u5728\u4E0E"+Nt[S.k][0]+"\u4E92\u52A8\u3002":"")),St("mealLog","\u4EBA\u5DE5\u9975\u6599 "+(M.fed-(E?.fedBase||0))+" \u7C92 \xB7 \u81EA\u7136\u6444\u98DF\u7EA6\u5408 "+cM(Math.max(0,M.natural-(E?.naturalBase||0)))+" \u7C92 \xB7 \u4F53\u51B5 "+ar(M.mass))}function w(){if(!h||Tn("ecoPanel").hidden)return;let g=lM[d],M=h[g];St("statName",hM[d]),St("statVal",ar(M));let S=["",M>.77?"\u6E05\u6F88":M>.55?"\u8F7B\u5FAE\u6D51\u6D4A":"\u51CF\u5C11\u6295\u5582",M>.68?"\u6C27\u6C14\u5145\u8DB3":M>.46?"\u6EB6\u6C27\u4E00\u822C":"\u6EB6\u6C27\u504F\u4F4E",M<.25?"\u8D1F\u8377\u8F83\u4F4E":M<.57?"\u5206\u89E3\u4E2D":"\u8D1F\u8377\u504F\u9AD8",M>.7?"\u751F\u957F\u65FA\u76DB":M>.24?"\u53EF\u4F9B\u5543\u98DF":"\u85FB\u91CF\u504F\u5C11"];St("statText",S[d]);let C=(h.history?.filter(D=>D[0]>=h.lastUpdate-86400&&D[0]<h.lastUpdate)??[]).map(D=>[D[0],D[d]]);C.push([h.lastUpdate,M]);let b=h.lastUpdate-C[0][0],_=b>=900;Tn("noTrend").hidden=_,St("timeStart",_?Jt(C[0][0]):"\u5F00\u59CB\u8BB0\u5F55"),St("timeEnd",Jt(h.lastUpdate));let A=D=>52-44*D;Tn("latest").setAttribute("cx","296"),Tn("latest").setAttribute("cy",String(A(M)));let U=_?C.map(([D,O],F)=>{let N=4+292*(D-C[0][0])/b;return(!F||D-C[F-1][0]>1850?"M":"L")+N.toFixed(1)+" "+A(O).toFixed(2)}).join(" "):"";Tn("curve").setAttribute("d",U),Tn("area").setAttribute("d",_&&U.lastIndexOf("M")===0?U+" L296 58 L4 58 Z":""),document.querySelectorAll("[data-stat]").forEach(D=>D.setAttribute("aria-pressed",String(Number(D.dataset.stat)===d)))}function v(){if(!h||Tn("ecoPanel").hidden)return;St("ecoTime","\u6D66\u4E1C \xB7 "+Jt(h.lastUpdate)+" \u66F4\u65B0"),St("ecoDay","\u7B2C "+(Math.floor(h.day)+1)+" \u5929");let g=h.system;if(g){let _=h.web,A=g.regulation>.01?"\u6362\u6C34\u589E\u6C27\u4E2D":_.balance<.78?"\u9010\u6B65\u6062\u590D":"\u6C34\u4F53\u7A33\u5B9A";St("equilibrium",ar(_.balance)),St("healthTitle",A),St("serverPulse",g.health==="error"?"\u4E3B\u5B58\u6863\u5199\u5165\u5931\u8D25":g.health==="archive"?"\u8F6E\u6362\u5907\u4EFD\u672A\u5B8C\u6210":(g.recovered?"\u4ECE\u5907\u4EFD\u6062\u590D \xB7 ":"")+Jt(g.lastSave/1e3)+" \u5DF2\u4FDD\u5B58"),St("serverMeta","\u5DF2\u8FD0\u884C "+o0(g.age/86400)+" \xB7 \u5185\u5B58 "+g.MB+" MB \xB7 "+g.snapshots+" \u4EFD\u5907\u4EFD"),St("reefStatus",g.regulation>.01?"\u81EA\u52A8\u6362\u6C34\u4E0E\u589E\u6C27\u5F3A\u5EA6 "+ar(g.regulation)+"\u3002\u6B8B\u9975\u51CF\u5C11\u3001\u6EB6\u6C27\u6062\u590D\u540E\u4F1A\u9010\u6E10\u51CF\u5F31\u3002":"\u6D77\u6C34\u81EA\u7136\u4EA4\u6362\u3002\u5E9F\u7269\u8FC7\u591A\u6216\u7F3A\u6C27\u65F6\uFF0C\u6D45\u6E7E\u4F1A\u589E\u52A0\u6362\u6C34\u548C\u589E\u6C27\uFF0C\u5FC5\u8981\u65F6\u6682\u505C\u6295\u5582\u3002")}let M=h.web;M&&(i(M),s(M),St("balanceText","\u5E73\u8861\u6307\u6570 "+ar(M.balance)),St("catchName","\u6355\u98DF "+M.captures.toLocaleString("zh-CN")+" \u5C3E"+(M.lastCatch?" \xB7 \u6700\u8FD1 "+Jt(M.lastCatch):"")),St("webHint",M.competition>.38?"\u540C\u4E00\u98DF\u7269\u6709\u591A\u4E2A\u53D6\u98DF\u8005\uFF0C\u6BCF\u6761\u9C7C\u5206\u5230\u7684\u98DF\u7269\u4F1A\u51CF\u5C11\u3002":M.recycle>.57?"\u5206\u89E3\u8005\u6B63\u5728\u6D88\u8017\u788E\u5C51\uFF0C\u91CA\u653E\u8425\u517B\u76D0\u3002":h.light<.12?"\u5929\u8272\u6E10\u6697\uFF0C\u730E\u9C7C\u4E0D\u5BB9\u6613\u770B\u6E05\u5C0F\u9C7C\uFF0C\u6355\u98DF\u7684\u673A\u4F1A\u4E5F\u968F\u4E4B\u51CF\u5C11\u3002":"\u5149\u7EBF\u8D8A\u4EAE\uFF0C\u730E\u9C7C\u8D8A\u5BB9\u6613\u53D1\u73B0\u5C0F\u9C7C\u3002\u8302\u5BC6\u7684\u6D77\u8349\u548C\u73CA\u745A\u4E3A\u5C0F\u9C7C\u63D0\u4F9B\u63A9\u62A4\u3002"));let S=h.habitat;S&&(r(S),St("flowLabel",(S.flow<.35?"\u5FAE\u6D41":S.flow<.61?"\u7F13\u6D41":"\u6D8C\u6D41")+" \xB7 "+ar(S.flow)),St("gardenClock",Jt(h.lastUpdate)+" \u66F4\u65B0"),St("gardenText",(h.light>.21?"\u9633\u5149\u900F\u8FC7\u6C34\u9762\uFF0C\u6D77\u8349\u968F\u6C34\u6D41\u6447\u6446\u3002":"\u5929\u8272\u6E10\u6697\uFF0C\u7559\u610F\u6C34\u91CC\u4E00\u95EA\u4E00\u95EA\u7684\u84DD\u8272\u5FAE\u5149\u3002")+"\u73CA\u745A\u548C\u6D77\u8349\u6309\u771F\u5B9E\u65F6\u95F4\u7F13\u6162\u751F\u957F\u3002\u8FD9\u91CC\u663E\u793A\u7684\u662F\u7F38\u5185\u6A21\u62DF\u6307\u6570\u3002")),o(h),w();let E=c.filter((_,A)=>_.k<8&&e(A)),C=E.filter(_=>h.fish[_.id].hunger<=.055).length;St("fullFish",C+"/"+E.length),St("totalEaten",h.consumed),St("totalWaste",h.uneaten);let b=h.waste>.42||h.quality<.63||h.oxygen<.52?"\u5EFA\u8BAE\u5148\u6682\u505C\u6295\u5582\u3002\u6B8B\u9975\u5206\u89E3\u4F1A\u6D88\u8017\u6C27\u6C14\uFF0C\u91CA\u653E\u7684\u517B\u5206\u53EF\u4F9B\u85FB\u7C7B\u751F\u957F\u3002":E.length&&C===E.length?"\u5F53\u524D\u753B\u9762\u91CC\u7684\u9C7C\u5DF2\u5403\u9971\u3002\u7B49\u5B83\u4EEC\u518D\u6B21\u89C5\u98DF\u65F6\u518D\u6295\u5582\u5427\u3002":E.length&&C>=E.length*.6?"\u591A\u6570\u9C7C\u5DF2\u5403\u9971\uFF0C\u53EF\u4EE5\u5148\u505C\u4E00\u505C\u3002\u5403\u5269\u7684\u9975\u7C92\u4F1A\u589E\u52A0\u6C34\u4E2D\u5E9F\u7269\u3002":h.light>.26?"\u9633\u5149\u6B63\u8BA9\u85FB\u7C7B\u751F\u957F\u3002\u5C0F\u9C7C\u4F1A\u5543\u98DF\u85FB\u7C7B\u6216\u6355\u6349\u6D6E\u6E38\u52A8\u7269\uFF0C\u6B8B\u9975\u4E5F\u4F1A\u9010\u6E10\u5206\u89E3\u3002":"\u5149\u7EBF\u53D8\u5F31\uFF0C\u85FB\u7C7B\u4EA7\u6C27\u653E\u7F13\u3002\u9C7C\u7FA4\u4F1A\u8F6E\u6D41\u4F11\u606F\uFF0C\u591C\u5149\u866B\u9010\u6E10\u4EAE\u8D77\u3002";St("tip",b),f()}for(let g of document.querySelectorAll("[data-stat]"))g.onclick=()=>{d=Number(g.dataset.stat),w()};return{open(g){Tn("ecoPanel").hidden=!g,Tn("habitat").setAttribute("aria-expanded",String(g)),document.body.classList.toggle("observing",g),g&&(v(),f(!0),t.paint())},initial(g,M,S){c=g,h=M,l=S||{},v(),f(!0),p()},readings(g){h=g,v(),p()},movement(g){Object.assign(l,g),f(),u>=0&&g[c[u]?.id]&&p()},selected(g){g!==u&&(Tn("bioDetails").open=!1),u=g,p()},get states(){return l},get water(){return h}}}function c0(n,e,t){let i=new Un(1,1),s=95,r=new wn(new Float32Array(s*3),3);i.setAttribute("styleS",r);let o=new Gi(i,new Qe({transparent:!0,depthWrite:!1,uniforms:{sun:t,t:e},vertexShader:`
   varying vec2 coord;attribute vec3 styleS;varying vec3 config;
   void main(){
    coord=uv*2.-1.;config=styleS;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec2 coord;varying vec3 config;uniform float sun,t;
   void main(){
    float d=dot(coord,coord);
    if(d>1.)discard;
    float haze=1.-d;
    vec3 tint;
    if(config.x<.5){
     float swirl=sin(5.*coord.y+config.z+1.4*t+cos(4.*coord.x+t*.6));
     tint=mix(vec3(.019,.067,.13),vec3(.09,.153,.244),.36+.27*swirl);
     haze*=haze*(.81+.19*swirl);
    }else if(config.x<1.5){
     tint=vec3(.953,.827,.605);
     haze*=haze;
    }else{
     tint=vec3(.854,.747,.559);
     haze*=.91+.09*cos(coord.x*12.+config.z);
    }
    gl_FragColor=vec4(tint*sun,haze*config.y);
   }`}),s);o.frustumCulled=!1,o.renderOrder=1110,o.visible=!1,n.add(o);let a=new ht,{cos:c,sin:l}=Math,h=0,u=0,d=0;return(m,x,y,f,p,w)=>{let v=0,g=(S,E,C,b,_,A,U,D)=>{U<.004||v>=s||(a.makeScale(b,_,1).setPosition(S,E,C),o.setMatrixAt(v,a),r.setXYZ(v++,A,U,D))},M=m/15;x.forEach(({obj:S},E)=>{let{k:C,id:b}=y[E];if(!S.visible||!(C===10||C===12))return;let _=f[b];if(!_)return;let A=S.position,U=S.scale.x,D=1-Math.exp(-w*5.8);if(C===12){if(h+=(_.ink-h)*D,S.material.uniforms.ink&&(S.material.uniforms.ink.value=h),h>.01)for(let O=0;O<(p===0?4:9);O++){let F=O/9,N=O*2.4+M*.26,L=U*(.52+.62*F+.23*h);g(A.x-U*(.22+F*.45)+c(N)*U*.25,A.y+(.02+F*.31)*U+.09*U*l(N),A.z+U*.19,L,L*.9,0,h*(.56-.26*F),N)}}else{if(d+=(_.sand-d)*D,u+=(_.buried-u)*D,S.material.uniforms.buried&&(S.material.uniforms.buried.value=u),u>.01)for(let O=0;O<5;O++){let F=O/4;g(A.x+U*(F-.5)*.56,A.y-U*(.067+.016*c(17*F)),A.z+U*.45,U*.67,U*.34,2,u*.72,O)}if(d>.01){let O=[14,36,67][p];for(let F=0;F<O;F++){let N=(F*.618+M*(.46+.03*(F%7)))%1,L=F%4===0?U*(.17+.27*N):1+F%3;g(A.x+l(27*F)*U*(.38+.46*N),A.y+U*(-.094+.24*N+.08*l(F)),A.z+52,L,L*.75,1,d*l(N*Math.PI)*(F%4===0?.23:.73),N)}}}}),o.visible=v>0,o.count=v,v&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}}var nt=n=>document.getElementById(n),pM=[691200,1179648,2073600],mM=["\u6674\u663C","\u843D\u65E5","\u6708\u591C","\u6668\u66E6"],u0="tide-012-";function Da(n,e){try{return Number(localStorage.getItem(u0+n)??e)}catch{return e}}function Aa(n,e){try{localStorage.setItem(u0+n,String(e))}catch{}}var l0;function zt(n="",e=2400){clearTimeout(l0),nt("notice").textContent=n,nt("notice").hidden=!n,e&&(l0=setTimeout(()=>{nt("notice").hidden=!0},e))}var Ql={value:new ct(1,0,0,0)},th={value:0},yd={value:0},gn=Da("pudong",-1),ln=Da("quality",1),cr=!1,Ca;[0,1,2].includes(ln)||(ln=1);[-1,0,1,2,3].includes(gn)||(gn=-1);var xd=ld.map((n,e)=>hd(e,Da("fps-"+e,n))),po=Da("knock",1)!==0,hr=()=>ln,d0=()=>po,mo=Da("adaptive",1)!==0,$i=0,jl=0,Ra=0,Ia=0,Pa=0,go=()=>Math.max(0,ln-($i>0?1:0)),vd=()=>[1,.85,.72][$i];function La(){$i=jl=Ra=Ia=Pa=0,nt("perf").textContent="\u6B63\u5728\u6D4B\u91CF\u5E27\u7387\u2026"}function f0(n){if(!Ra)return Ra=n,!1;jl++;let e=n-Ra;if(e<4e3)return!1;let t=jl*1e3/e;if(Ra=n,jl=0,!mo)return nt("perf").textContent="\u5F53\u524D "+Math.round(t)+" \u5E27/\u79D2",!1;Ia=t<lr()*.92?Ia+1:0,Pa=t>lr()*.97?Pa+1:0;let i=$i;return(Ia>=2||t<lr()*.79)&&$i<2&&$i++,Pa>=12&&$i>0&&$i--,nt("perf").textContent="\u5F53\u524D "+Math.round(t)+" \u5E27/\u79D2 \xB7 \u5206\u8FA8\u7387 "+Math.round(vd()*100)+"%",i===$i?!1:(Ia=Pa=0,!0)}var eh={value:new ct},_d={value:new Je(.5,1)},lr=()=>xd[ln],p0=()=>pM[ln],nh=()=>ln===0;function Ki(n=!1){nt("settings").hidden=!n,nt("tune").setAttribute("aria-expanded",String(n))}async function ih(n){if(!n){Ca?.pause();return}if(cr){Ca??=new Audio("lagoon.mp3"),Ca.loop=!0,Ca.volume=.42;try{await Ca.play()}catch{!document.hidden&&cr&&(cr=!1,nt("sound").setAttribute("aria-checked","false"),zt("\u58F0\u97F3\u672A\u80FD\u64AD\u653E\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F"))}}}function m0(n,e,t){function i(){nt("auto").setAttribute("aria-pressed",String(gn===-1)),document.querySelectorAll("[data-sky]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.sky===gn))),document.querySelectorAll("[data-quality]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.quality===ln))),document.querySelectorAll("[data-fps]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.fps===lr()))),nt("budget").textContent=Jm[ln]+" \u5E38\u4F4F \xB7 \u6700\u591A "+[2,6,12][ln]+" \u5C3E\u5B50\u4EE3"}function s(r){gn=r,Aa("pudong",r),i(),y0(),e()}nt("auto").onclick=()=>s(-1);for(let r of document.querySelectorAll("[data-sky]"))r.onclick=()=>s(+r.dataset.sky);for(let r of document.querySelectorAll("[data-quality]"))r.onclick=()=>{ln=+r.dataset.quality,La(),Aa("quality",ln),i(),n(),e()};for(let r of document.querySelectorAll("[data-fps]"))r.onclick=()=>{xd[ln]=hd(ln,Number(r.dataset.fps)),Aa("fps-"+ln,xd[ln]),La(),i(),n(!1),e()};nt("adaptive").setAttribute("aria-checked",String(mo)),nt("adaptive").onclick=()=>{mo=!mo,Aa("adaptive",Number(mo)),nt("adaptive").setAttribute("aria-checked",String(mo)),La(),n(!1),e()},nt("knock").setAttribute("aria-checked",String(po)),nt("knock").onclick=()=>{po=!po,Aa("knock",Number(po)),nt("knock").setAttribute("aria-checked",String(po)),e()},nt("sound").onclick=()=>{cr=!cr,nt("sound").setAttribute("aria-checked",String(cr)),ih(cr),e()},nt("tune").onclick=()=>{t(),Ki(nt("settings").hidden),e()},i()}var pd=new ct,md=new ct,gd=new Je,h0=!1,sh=to(Date.now()/1e3,null),g0=performance.now();function x0(n){n&&(sh=n,g0=performance.now(),y0())}function y0(){let{location:n,rise:e,set:t,weather:i,status:s,stage:r,estimated:o}=sh,a=s==="cached",c=gn<0?i?(a?"\u7F13\u5B58 \xB7 ":"")+i.name+" "+Math.round(i.temp)+"\xB0":r:mM[gn];nt("dayName").textContent=c,nt("skyIcon").setAttribute("href",gn<0&&i&&i.code>=51?"#rainIcon":gn===2||gn===-1&&r==="\u591C\u95F4"?"#moonIcon":gn<0&&i&&i.cloud>=35?"#cloudIcon":"#sunIcon"),nt("city").textContent=n,nt("wx").textContent=i?i.name+"  "+i.temp.toFixed(1)+" \xB0C":"\u5929\u6C14\u6682\u4E0D\u53EF\u7528",nt("meteo").textContent=i?"\u4E91\u91CF "+Math.round(i.cloud)+"%  \xB7  \u98CE\u901F "+i.wind.toFixed(1)+" m/s  \xB7  "+Jt(i.observed)+(a?" \u7F13\u5B58":" \u6570\u636E"):"\u7EE7\u7EED\u6309\u4E0A\u6D77\u65F6\u95F4\u5207\u6362\u5149\u5F71",nt("dawn").textContent=(o?"\u7EA6 ":"")+Jt(e),nt("dusk").textContent=(o?"\u7EA6 ":"")+Jt(t),nt("auto").textContent=gn<0?"\u540C\u6B65\u6D66\u4E1C \xB7 "+r:"\u6062\u590D\u6D66\u4E1C\u5B9E\u666F",nt("wxPanel").classList.toggle("manual",gn>=0),v0()}function v0(){let n=Jt(sh.now+(performance.now()-g0)*.001);nt("localTime").textContent!==n&&(nt("localTime").textContent=n)}function _0(n,e,t){nt("settings").hidden||v0();let{mix:i,cloud:s,rain:r,wind:o,fog:a,x:c,height:l}=sh;gn<0?(pd.fromArray(i),md.set(s,r,o,a),gd.set(c,l)):(pd.set(0,0,0,0).setComponent(gn,1),md.set(0,0,0,0),gd.set(.5,1));let h=h0?1-Math.exp(-n*1.65):1;Ql.value.lerp(pd,h),eh.value.lerp(md,h),_d.value.lerp(gd,h),h0=!0;let u=eh.value,{y:d,z:m,w:x}=Ql.value;th.value=m,e.value=1-.082*d-.328*m-.031*x-(.073*u.x+.039*u.y+.03*u.w)*(1-.55*m),yd.value=Math.max(0,Math.log2(t)*.82)}var{sin:xn,cos:Yn,pow:X3,sqrt:q3,PI:M0}=Math,rh=M0*2;function gM(){let n=new Fn;n.grid(36,14,0,(e,t)=>{let i=e*rh,s=t*1.7,r=.45*xn(s)*(1+.019*Yn(16*i)*t*t);return[r*Yn(i),.33*Yn(s)+.022*xn(16*i)*t**5,r*xn(i)]});for(let e=0;e<4;e++){let t=e*M0*.5+.26;n.grid(17,4,1,(i,s)=>{let r=i*rh,o=.118+(.095+.021*Yn(rh*s))*xn(r),a=o*Yn(t)+.076*Yn(r)*xn(t),c=o*xn(t)-.076*Yn(r)*Yn(t);return[a,.179+.036*Yn(r)+s*.02,c]}),n.grid(24,4,2,(i,s)=>{let r=.048+.14*i+.027*xn(i*13+e);return[Yn(t)*r+(s-.5)*(.145-.079*i)*xn(i*14+t),.085-i*(.75+.23*Yn(t*3))+.061*xn(s*9+i*18)*i,r*xn(t)+.029*xn(i*23+s*8)]})}for(let e=0;e<19;e++){let t=e*rh/19,i=.41+.012*xn(e*4.2);n.grid(14,1,3,(s,r)=>[i*Yn(t)*(1-.48*s)+(.5-r)*(.012-.009*s),-.026-s*(.42+.79*(.5+.5*xn(e*7.45))),i*xn(t)*(1-.48*s),s,t])}return n.finish()}var xM=`
attribute vec3 aux;
varying vec3 A,N;
uniform float beat,t;
void main(){
 A=aux;vec3 p=position;
 float j=max(0.,-p.y);
 float s=sin(beat-1.2*position.y);
 p.xz*=.92+.122*s;
 p.y*=1.-s*.113;
 p.y+=.045*s;
 if(aux.x>1.5){
 p.x+=j*(.098*sin(2.4*t-6.*j+position.z*5.)+.127*sin(t+j)+.06*sin(t*2.+aux.z));
 p.z+=j*.055*cos(t*1.8+position.x*6.-j*6.);
 }
 N=normalize(normalMatrix*normal);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,yM=`
varying vec3 A,N;
uniform float daylight,beat;
void main(){
 float a=A.y,b=A.z;
 vec3 col=vec3(.84,.81,1.);float alpha=.34;
 if(A.x<.5){
 float edge=max(0.,1.-abs(normalize(N).z));
 float rim=edge*edge;
 float noct=smoothstep(.14,.298,1.-daylight);
 float crown=pow(.5+.5*cos(25.13274*a+.3*sin(beat)),6.)*pow(max(0.,sin(3.14159*b)),2.);
 float halo=smoothstep(.68,1.,b)*(.6+.4*sin(beat-5.*b));
 float veins=pow(.5+.5*cos(100.53*a+sin(3.14159*b)*1.3),24.);
 alpha=.126+.62*rim+.122*veins+.186*pow(b,12.);
 col=mix(vec3(.94,.59,.94),vec3(.73,.98,1.),rim+.52*(1.-b));
 col+=.17*veins+.061*crown;
 col+=vec3(.061,.259,.208)*noct*(.58+halo);
 alpha+=.056*crown+.16*noct*halo;
 }else if(A.x<1.5){alpha=.28;col=vec3(1.,.60,.885);}
 else if(A.x<2.5){alpha=(.44-.23*a)*(.72+.28*cos(a*25.+b*5.));}
 else{alpha=.55-.4*a;col=vec3(.72,.93,.999);}
 gl_FragColor=vec4(col+vec3(.03,.59,.81)*(1.-daylight),alpha*(1.+(1.-daylight)*1.2));
}`,b0;function S0(n,e,t){b0??=gM();let i={t:e,beat:{value:0},daylight:t},s=new Qe({vertexShader:xM,fragmentShader:yM,uniforms:i,side:Et,transparent:!0,depthWrite:!1});s.forceSinglePass=!0;let r=new ut(b0,s);return r.scale.setScalar(n.L),{obj:r,pose(o,a,c,l,h,u){i.beat.value=u,r.rotation.set(.18*xn(e.value*.4+n.seed),n.seed+.124*e.value,l+.08),r.position.set(o,900-a,c),r.renderOrder=600+Math.round(c)}}}var{PI:oh,sin:Ei,cos:Ts,min:bd,max:w0,sqrt:vM,abs:Md}=Math,T0=2*oh,yn=X,ah=`
uniform vec4 habitat;
uniform vec2 tide;
float current(vec3 p,float seconds){
 float phase=p.x*.005-p.z*.0047+p.y*.002;
 return (.55+.87*tide.x)*(sin(phase+seconds*.76)+.34*sin(phase*1.7+seconds*1.29));
}`,E0=`
uniform float t;
uniform vec4 conditions;
attribute vec4 bud;
`+ah+`
float maturity(){return smoothstep(bud.w,bud.w+.31,habitat.x);}
vec3 drift(vec3 p,vec3 root,float growth){
 p=mix(bud.xyz,p,growth);
 p.xy=root.xy+(p.xy-root.xy)*(.78+.45*habitat.x);
 float amp=1.+conditions.z*.44+conditions.y*.16;
 float height=p.y-root.y;
 float sway=current(p,t-.18*height*.01);
 p.x+=height*sway*amp*root.z;
 p.z+=height*.041*amp*sin(p.x*.0035+t*.57+height*.008);
 p.y-=height*.009*amp*sway*sway;
 return p;
}`,_M=`
attribute vec3 aux,pigment,root;
varying vec3 P,N,C,A;
`+E0+`
void main(){
 vec3 p=drift(position,root,maturity());
 P=p;N=normal;C=pigment;A=aux;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,bM=`
varying vec3 P,N,C,A;
uniform float t,daylight;
uniform sampler2D reef;
uniform vec4 skyMix;
void main(){
 vec3 n=normalize(N);
 if(n.z<0.)n=-n;
 // The collar at the base is irregular limestone covered in coralline algae.
 if(A.x<0.){
  vec3 cell=P*.37;
  float pits=sin(cell.x+cos(cell.y*3.))*cos(cell.y*1.8+sin(cell.z));
  float pores=sin(P.x*3.1+P.z)*cos(P.y*3.17);
  float l=.62+.34*max(0.,dot(n,vec3(-.36,.81,.46)))+.11*pits+.08*pores;
  vec3 rock=mix(C,vec3(.56,.32,.39),.48*smoothstep(.12,.8,pits+pores*.31));
  // Fade the edge into the actual ledge, with no extra draw calls.
  vec3 under=texture2D(reef,P.xy/vec2(1600.5,900.5)).rgb;
  float mask=smoothstep(.16,.79,A.y+.09*pits)*smoothstep(.04,.52,abs(n.z));
  vec3 stone=mix(under,mix(rock*l,under,.31),mask);
  gl_FragColor=vec4(stone*vec3(daylight,.13+.87*daylight,.38+.62*daylight),1.);
  return;
 }
 float facing=max(0.,dot(n,vec3(-.39,.795,.466)));
 float glint=pow(max(0.,dot(n,vec3(-.181,.481,.858))),9.);
 float tip=smoothstep(.62,1.,A.y);
 float grain=.5+.5*sin(P.x*2.21+P.y)*cos(P.y*1.77+P.z*.5);
 float rising=sin(P.y*.084+P.x*.027+t*.87);
 vec3 col=C*(.61+.37*facing+.08*grain+.068*rising)+vec3(.19,.18,.135)*glint;
 float bloom=smoothstep(.04,.83,A.y)*smoothstep(.45,.93,grain);
 col+=vec3(.26,.135,.097)*bloom;
 float feather=A.x;
 float silk=pow(1.-abs(n.z),3.)*smoothstep(.24,.91,A.y);
 float ribs=.5+.5*cos(A.z*37.699+1.7*A.y);
 col+=tip*mix(vec3(.142,.123,.082),vec3(.062,.183,.166),feather);
 col+=vec3(.19,.15,.104)*(silk+.37*tip*ribs);
 col*=vec3(daylight,daylight*.9+.1,daylight*.67+.33);
 vec3 noct=mix(vec3(.94,.225,.354),vec3(.061,.958,.781),feather);
 float pulse=.81+.19*sin(t*1.06-P.y*.041+P.x*.022);
 col=mix(col,col*vec3(.43,.65,.91)+(.039+tip*(.53+.16*ribs)+.14*silk)*noct*pulse,skyMix.z);
 gl_FragColor=vec4(col,1.);
}`,MM=`
attribute vec3 root;
attribute vec2 tint;
uniform float px;
uniform vec4 skyMix;
varying vec3 C;
varying float alpha;
`+E0+`
void main(){
 float growth=maturity();
 vec3 p=drift(position,root,growth);
 float h=skyMix.z;
 float pulse=.81+.19*sin(t*1.06-p.y*.041+p.x*.022);
 alpha=(.48+.42*pulse)*h*growth;
 C=mix(vec3(.985,.28,.49),vec3(.084,.919,1.),tint.x);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p+vec3(0.,0.,1.),1.);
 gl_PointSize=max(1.,min(64.,px*tint.y*(.68+.32*pulse)*growth));
}`,SM=`
varying vec3 C;
varying float alpha;
void main(){
 vec2 d=gl_PointCoord*2.-1.;
 float r=dot(d,d);
 if(r>1.)discard;
 float falloff=max(0.,1.-r);
 gl_FragColor=vec4(C,alpha*(.31*falloff*falloff*falloff+.29*(1.-smoothstep(0.,.026,r))));
}`;function A0(n,e,t,i,s,r,o,a,c){let l=new Fn,h=[],u=[],d=[],m=[],x=[],y=[],f=[],p=[],w=[],v=31523;function g(){return v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296}function M(V){return new yn((V>>16)/255,(V>>8&255)/255,(V&255)/255)}function S(V,Y,$,ie,re,Te,ge,z,q,te,ye=!1,Z=-1){let xe=new Ko(Y,$,ie),ze=M(ge[0]),P=M(ge[1]),Le=ge[2],we=.87+.23*g(),me=new yn(0,0,1),ae=[];for(let We=0;We<=z;We++){let j=We/z,fe=xe.getPoint(j),Fe=xe.getTangent(j);Md(me.dot(Fe))>.978&&(me=new yn(1,0,0));let De=new yn().crossVectors(Fe,me).normalize();me=new yn().crossVectors(De,Fe).normalize();let I=bd(1,Md(fe.y-V.y)*V.x),T=ye?re*(.76+.38*Ei(j*oh)+.24*Ei(oh*j*2.3))*(1-.956*j**13):re+(Te-re)*j,H=ze.clone().lerp(P,bd(.999,.065+.9*I+.14*j)).multiplyScalar(we);ae.push({p:fe,side:De,front:me,size:T,tone:H,h:I})}return l.grid(z,q,Le,(We,j)=>{let{p:fe,side:Fe,front:De,size:I,tone:T,h:H}=ae[Math.round(We*z)],ee=j*T0,se=fe.clone().addScaledVector(Fe,I*Ts(ee)).addScaledVector(De,I*Ei(ee));return h.push(T.x,T.y,T.z),u.push(te.x,V.y,V.z),y.push(Y.x,Y.y,Y.z,Z),[se.x,se.y,se.z,ye?We:Te<1?w0(H*.77,We):H*.77,j]}),(ye||Te<1.12&&g()<.43)&&(d.push(ie.x,ie.y,ie.z),m.push(Le,(ye?26:14)*(.75+g()*.5)),x.push(te.x,V.y,V.z),f.push(Y.x,Y.y,Y.z,Z)),xe}function E(V,Y,$){let{x:ie,y:re,z:Te}=V;l.grid(4,9,-1,(ge,z)=>{let q=T0*z,te=(ge-.5)*oh,ye=1+.18*Ts(3*q+ie)+.11*Ei(5*q+re+ge*3),Z=Ts(te)*ye,xe=ie+Y*Z*Ts(q),ze=re+$*(Ei(te)-.22+.17*Z*Ts(q*4+ie)),P=.29+.17*Ei(q*3+ie)+ge*.43;return h.push(.11+.25*P,.14+.16*P,.225+.15*P),u.push(ie,re,.002),y.push(ie,re,Te,-1),[xe,ze,Te+Y*.71*Z*Ei(q),ge,z]})}function C(V,Y,$,ie,re,Te,ge){let z=new yn(1/ie,900-Y,.089),q=new yn(V,z.y,$);function te(Z,xe,ze,P,Le,we){let me=(g()-.5)*.39,ae=Z.clone().add(new yn(Ei(xe)*ze,Ts(xe)*ze,(g()-.45)*ze*.43)),We=Z.clone().lerp(ae,.54).add(new yn(Ts(xe)*me*ze,-Ei(xe)*me*ze,(g()-.5)*.17*ze)),j=Le===0,fe=j?.86*(Md(ae.x*.077+ae.y*.119)%1)**2-.18:-1,Fe=S(z,Z,We,ae,P,j?.63:P*.72,Te,Le>=2?4:3,Le>1?5:4,q,!1,fe);if(j)return;let De=we*(.36+g()*.42);te(ae,xe*.58+.21*re+(g()-.52)*.44,ze*(.68+.14*g()),P*.729,Le-1,-we),te(Fe.getPoint(.5+.24*g()),w0(-1.41,bd(1.41,xe*.78+De)),ze*(.65+.24*g()),P*.67,Le-1,we)}E(q,.145*ie,.075*ie);let ye=q.clone().add(new yn(ie*.115*re,.137*ie,3));S(z,q,q.clone().lerp(ye,.56),ye,ie*.061,ie*.029,Te,3,6,q);for(let Z=-1;Z<=1;Z++)te(ye,re+.76*Z,ie*(Z===0?.315:.286),ie*.024,ge,Z<0?-1:1)}function b(V,Y,$,ie,re,Te,ge){let z=new yn(1/re,900-Y,.11),q=new yn(V,z.y,$);E(q,ie*.88,ie*.32);for(let te=0;te<Te;te++){let ye=te*2.39996,Z=vM((te+.33)/Te),xe=Ts(ye)*ie*Z,ze=Ei(ye)*ie*Z*.53,P=new yn(V+.62*xe,z.y-1-.15*ze,$+ze),Le=re*(1.15-.51*Z)*(.84+g()*.27),we=new yn(V+xe+Le*(.25-g()*.39),P.y+Le,P.z+ze*.59),me=P.clone().lerp(we,.49).add(new yn(Le*(.38-g()*.66),0,Le*.083));S(z,P,me,we,Le*(.071+.064*g()),0,ge,te<8?6:7,6,q,!0,Z>.81?(Z-.82)*4-.17:-1)}}let _=[8858957,16755841,.04],A=[5580644,16427479,.24],U=[739666,6605997,.97],D=[8208697,16757858,.125];C(1464,595,74,143,-.38,_,3),b(411,715,236,29,57,10,A),b(1458,770,298,37,64,12,U),b(78,793,264,46,83,10,_),p.push(l.ix.length),w.push(d.length/3),C(137,539,93,101,.44,D,3),b(572,772,152,25,46,10,U),b(1247,746,256,25,42,9,_),b(1561,626,212,31,55,10,A),p.push(l.ix.length),w.push(d.length/3),C(38,694,247,112,.59,A,3),b(236,833,314,38,58,14,U),b(1344,836,320,32,60,13,A),b(1545,790,308,37,83,12,_),p.push(l.ix.length),w.push(d.length/3);let O=l.finish();O.setAttribute("pigment",new at(h,3)),O.setAttribute("root",new at(u,3)),O.setAttribute("bud",new at(y,4));let F={t:e,daylight:t,skyMix:i,conditions:s,px:r,habitat:o,tide:a,reef:{value:c}},N=new ut(O,new Qe({uniforms:F,vertexShader:_M,fragmentShader:bM,side:Et}));N.renderOrder=3,n.add(N);let L=new Ut;L.setAttribute("position",new at(d,3)),L.setAttribute("root",new at(x,3)),L.setAttribute("tint",new at(m,2)),L.setAttribute("bud",new at(f,4));let k=new Wi(L,new Qe({uniforms:F,vertexShader:MM,fragmentShader:SM,transparent:!0,depthWrite:!1,blending:qs}));return k.renderOrder=1150,n.add(k),(V,Y)=>{O.setDrawRange(0,p[V]),k.visible=Y>.003,L.setDrawRange(0,w[V])}}var vo={value:1},Na={value:new X(1,.4,.5)},R0=Na.value.clone(),Ed={value:0},C0={value:0},wd={value:1},xo=new ct(.35,.35,.18,.45),Ua={value:xo.clone()},I0=xo.clone(),yo={value:new Je(.5,0)},P0=.5,L0={value:new Je(0,.22)},D0=!1,U0=wd,Td=n=>{};function N0(n){vo.value=n===0?0:n===2?2:1,Td(vo.value)}function F0(n){D0=[95,96,99].includes(n?.weather?.code)}function Ad(n){if(!n)return;let e=(i,s)=>Number.isFinite(i)?Math.max(0,Math.min(1,i)):s;R0.set(e(n.quality,1),e(n.phyto,.4),e(n.algae,.5));let t=n.habitat;I0.set(e(t?.coral,xo.x),e(t?.grass,xo.y),e(t?.film,xo.z),e(t?.plankton,xo.w)),P0=e(t?.flow,.5)}var Sd=410228;function On(){return Sd=Math.imul(Sd,1664525)+1013904223>>>0,Sd/4294967296}var wM=`
varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,TM=`
uniform sampler2D image;uniform vec4 skyMix,conditions;uniform vec2 sunArc;uniform float focus;
uniform float t,daylight,quality,flash;
uniform vec3 cellDensity;
uniform vec4 habitat;
varying vec2 st;
float waves(vec2 p,float s){
 vec2 q=vec2(p.x+.27*sin(p.y*2.1+s),p.y+.29*cos(p.x*1.6-s*.57));
 return abs(sin(q.x*2.1+s*.36)+sin(q.y*1.51+s*.57)+.77*sin(q.x*1.12+q.y*1.24-s*.34));
}
void main(){
 vec2 uv=st; float x=st.x,y=1.-st.y;
 float cover=conditions.x, rain=conditions.y, wind=conditions.z,mist=conditions.w;
 float dim=clamp(cover*.72+rain*.29+mist*.24,0.,1.);
 float surface=1.-smoothstep(.03,.14,y);
 float ripple=surface*(1.+wind*1.7+rain*.9);
 if(surface>.001){
 uv.x+=.0036*ripple*(sin(t*1.53+st.y*145.)+.44*sin(t*2.3+st.x*52.+203.*st.y));
 uv.y+=.0021*ripple*cos(st.x*77.+t*1.49+79.*st.y);
 }
 // Bias mip selection when close to a subject. A wide view stays crisp.
 float blur=focus*(1.48+.57*(1.-smoothstep(.31,.92,y)));
 vec3 c=texture2D(image,uv,blur).rgb;
 // Encrusting algae follow the ridges in the original rock texture. Anchor
 // the mottling in reef coordinates, avoiding the open channel and pale sand.
 if(y>.54&&(x<.247||x>.717)&&habitat.z>.001){
  float coast=x<.5?1.-smoothstep(.12,.247,x):smoothstep(.717,.87,x);
  float bank=smoothstep(.54,.62,y)*coast;
  if(x>.5)bank*=smoothstep(.85-.16*coast,.91-.18*coast,y);
  float rock=smoothstep(.058,.28,c.r)*(1.-smoothstep(.58,.82,c.g));
  vec2 q=vec2(x*83.,y*71.);
  float colonies=.43+.19*sin(q.x+1.7*cos(q.y))+.13*cos(q.x*1.66+q.y*.86);
  if(quality>.5)colonies+=.073*sin(4.2*q.x+2.8*q.y)*cos(5.23*q.y);
  float coverage=colonies+.33*(c.g-c.r)+.53*habitat.z;
  float film=bank*rock*smoothstep(.0,.12,habitat.z)*smoothstep(.63,.86,coverage);
  vec3 moss=c*vec3(.63,1.09,.68)+vec3(.045,.135,.042)*smoothstep(.59,.94,coverage);
  c=mix(c,moss,film*(.58+.28*habitat.z));
 }
 if(rain>.01&&surface>.01){
  vec2 p=vec2(uv.x*45.,uv.y*121.);
  vec2 cell=floor(p);
  float h=fract(sin(dot(cell,vec2(21.63,4.707)))*925.125);
  float life=fract(t*(1.25+h*.75)+h*47.);
  float r=length(fract(p)-.5+.116*vec2(2.*h-1.,cos(h*42.)));
  float impact=(1.-smoothstep(.012,.071,abs(r-life*.427)))*(1.-life);
  c+=vec3(.48,.85,1.)*rain*surface*impact*.46;
 }
 if(surface>.001){
 float sky=1.-smoothstep(.018,.103,y);
 vec2 q=vec2(x*64.,y*404.);
 float silver=pow(1.-min(1.,waves(q*.68,t*1.29)),5.);
 float high=smoothstep(.47,.97,c.r+.09);
 c+=sky*(.16*silver+.21*high*sin(t*1.66+x*74.+cos(y*227.-t)))*vec3(.8,.94,1.);
 }
 float l=(x-.323-(.22+.37*(sunArc.x-.5))*y)/(.55+y);
 float beam=.48+.25*sin(77.*l+.75*t+1.3*sin(l*27.+t*.45))+.19*sin(147.*l-.49*t)+.08*sin(233.*l+.65*t);
 float fan=exp(-l*l*8.7-2.56*y);
 float shaft=(beam*beam)*fan*(1.-.9*dim)*(.6+.4*sunArc.y);
 float penumbra=.5+.5*sin(12.4*l-.24*t+sin(t*.178+l*9.));
 shaft*=.79+.39*penumbra;
 if(quality>1.5){
  float whisper=sin(352.*l+.44*t+3.3*penumbra);
  shaft*=1.+.21*whisper;
 }
 c+=vec3(.98,.97,.75)*shaft*.31;
 c+=vec3(.55,.90,1.)*fan*(.039*sin(t*.24)+.021*(penumbra-.5));
 float zone=smoothstep(.53,.91,y)*smoothstep(.09,.56,c.r);
 if(quality>.5){
  float shelf=(1.-smoothstep(.18,.32,min(x,1.-x)))*smoothstep(.34,.75,y);
  zone=max(zone,shelf*.46*smoothstep(.23,.74,c.g));
 }
 if(zone>.001){
 vec2 p=vec2(x*20.,(y-.51)*39./(.27+y));
 float z1=waves(p,t*.85),z2=1.;
 if(quality>.5)z2=waves(p+vec2(1.6,.92),-t*.73);
 float caustic=pow(1.-min(1.,z1),6.)+.44*pow(1.-min(1.,z2),5.);
 // Concentrate light where two ripples meet, and soften the far reef
 // together with its projected patterns when the lens moves closer.
 float strength=zone*(1.-.83*dim)*(.174+.048*penumbra)/(1.+.38*focus);
 c+=strength*vec3(1.,.96,.69)*(caustic*(.89+.22*caustic)-.17);
 }
 float vign=clamp(1.-.28*pow(length((st-.5)*1.45),2.8),.68,1.);
 c*=vign;
 float sun=(fan*(.65+.36*beam)+.29*surface)*(1.-.57*dim);
 vec3 overcast=c*vec3(.69,.87,.95)+vec3(.023,.055,.075);
 overcast=mix(overcast,vec3(.09,.32,.49),.14+.09*rain);
 c=mix(c,overcast,dim);
 c=mix(c,vec3(.31,.61,.68),mist*.19);
 c+=vec3(.055,.022,.006)*(1.-sunArc.y)*skyMix.x*fan;
 // Scattering remains subtle in a healthy tank, with a gently greener
 // cast as phytoplankton accumulates and reduced contrast in turbid water.
 float haze=1.-cellDensity.x;
 float tint=smoothstep(.29,.91,cellDensity.y)*.10+.032*cellDensity.z;
 c=mix(c,c*vec3(.7,1.08,.6)+vec3(.044,.054,.011),tint);
 c=mix(c,vec3(.135,.39,.406)+vec3(.035,.062,.059)*fan,haze*(.28+.23*(1.-y)));
 // Uniform branches keep the full-screen shader on the active sky palette.
 vec3 result=c*skyMix.x;
 if(skyMix.y>.0001){
  vec3 dusk=c*vec3(1.03,.656,.642)+vec3(.61,.117,.048)*sun+.22*vec3(c.b,.22*c.g,.32*c.b);
  result+=dusk*skyMix.y;
 }
 if(skyMix.w>.0001){
  vec3 dawn=c*vec3(1.03,.872,.967)+vec3(.33,.119,.195)*sun+vec3(.082,.007,.018)*c.b;
  result+=dawn*skyMix.w;
 }
 if(skyMix.z>.001){
  vec3 moon=vec3(.011,.017,.064)+c*vec3(.189,.27,.48)+vec3(.04,.31,.54)*sun*(.3+.68*c.g);
  moon+=vec3(.029,.171,.18)*smoothstep(.66,.997,c.g)*smoothstep(.52,.9,y);
  float moonGlow=fan*(.68-.52*dim)*(.5+.5*beam);
  moon+=vec3(.055,.153,.205)*moonGlow;
  moon+=vec3(.022,.043,.113)*zone*(1.-dim*.68)*penumbra;
  result+=moon*skyMix.z;
 }
 if(flash>.001){
  vec2 d=vec2(x-.755,y+.006)*vec2(5.9,3.85);
  result+=vec3(.102,.166,.24)*flash*exp(-dot(d,d));
 }
 gl_FragColor=vec4(result,1.);
}`;function EM(){let n=[],e=[];function t(r,o){let a=n.length/3,c=o.map(([l,h])=>new Je(l,900-h));for(let l of c)n.push(l.x,l.y,r);for(let l of ta.triangulateShape(c,[]))e.push(...l.map(h=>h+a))}t(239,[[1117,786],[1148,771],[1154,760],[1170,756],[1172,747],[1188,744],[1200,730],[1218,725],[1220,710],[1241,702],[1261,688],[1297,684],[1326,763],[1326,859],[1226,859],[1213,821],[1173,810],[1144,810],[1144,800],[1116,795]]),t(72,[[0,519],[32,515],[68,512],[113,511],[116,490],[136,480],[174,481],[197,492],[239,490],[264,495],[294,489],[319,495],[348,509],[371,513],[401,525],[362,536],[317,555],[303,565],[334,569],[290,584],[244,590],[251,605],[300,617],[330,633],[313,671],[191,696],[0,696]]),t(168,[[0,655],[45,683],[112,707],[146,724],[163,754],[194,772],[223,798],[245,826],[267,858],[313,891],[316,900],[0,900]]),t(126,[[1220,786],[1264,754],[1284,748],[1324,747],[1344,733],[1368,718],[1438,715],[1393,690],[1481,678],[1530,648],[1581,641],[1600,629],[1600,900],[1250,900]]),t(51,[[1600,0],[1379,0],[1364,16],[1329,23],[1321,65],[1298,79],[1316,106],[1308,131],[1338,164],[1368,158],[1398,139],[1446,164],[1477,217],[1523,239],[1537,243],[1555,317],[1544,344],[1565,378],[1550,402],[1558,459],[1600,483]]);let i=new Ut;i.setAttribute("position",new at(n,3)),i.setIndex(e);let s=new ut(i,new Gs({colorWrite:!1,side:Et,depthWrite:!0}));return s.renderOrder=-990,s}async function k0(n,e,t,i,s,r,o){let a=await new ia().loadAsync("reef.png");a.anisotropy=2;let c={image:{value:a},skyMix:i,focus:s,conditions:r,sunArc:o,t:e,daylight:t,quality:vo,cellDensity:Na,flash:C0,habitat:Ua},l=new ut(new Un(1600.5,900.5),new Qe({vertexShader:wM,fragmentShader:TM,uniforms:c,depthWrite:!1}));l.position.set(800,450,-810),l.renderOrder=-1e3,n.add(l,EM());let h=A0(n,e,t,i,r,wd,Ua,yo,a),u=0,d=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;l.onBeforeRender=()=>{let m=e.value,x=Math.min(.25,Math.max(.001,m-u));u=m;let y=1-Math.exp(-x*.54);Na.value.lerp(R0,y),Ua.value.lerp(I0,y),yo.value.set(yo.value.x+(P0-yo.value.x)*y,i.value.z),wd.value=U0.value,L0.value.set(s.value,.22+.37*(o.value.x-.5)),Ed.value=r.value.z*.74+r.value.y*.26;let f=(m+39)%67;C0.value=!d&&D0&&vo.value>0&&f<2?Math.sin(f*Math.PI*.5)**3*r.value.y:0,h(vo.value,i.value.z)}}function O0(n,e,t,i){U0=i;let s=new Ut,r=[],o=[];for(let l=0;l<780;l++){let h=l%10===9,u=Math.floor(l/10)%5;r.push(h?[98,366,1173,1417,1504][u]+48*On():1600*On(),900*On(),h&&u===0?272+On()*154:-440+On()*830),o.push(On(),On(),h?1:l%13===0?2:0)}s.setAttribute("position",new at(r,3)),s.setAttribute("attr",new at(o,3));let a=new Qe({transparent:!0,depthWrite:!1,blending:qs,uniforms:{t:e,daylight:t,px:i,cellDensity:Na,swell:Ed,optics:L0,habitat:Ua,tide:yo},vertexShader:`
 ${ah}
 attribute vec3 attr;
 varying float brightness,bubble,soft,flatten,lit;
 uniform float t,px,swell;
 uniform vec2 optics;
 uniform vec3 cellDensity;
 void main(){
  vec3 p=position;
  float a=attr.x,b=attr.y; bubble=attr.z;
  float phase=a*37.+p.y;
  // Gently defocus very near and distant particles. The same point batch
  // covers suspended dust, physically larger bubbles and their soft glints.
  float depth=smoothstep(94.,412.,abs(p.z-73.));
  soft=depth*(.16+.84*smoothstep(0.,1.68,optics.x));
  flatten=1.;
  if(bubble>.5&&bubble<1.5){
    float size=a*a*a;
    p.y=mod(p.y+t*(24.+17.*b+18.*size),813.)+48.;
    float flutter=sin((2.06+.93*b)*t+phase);
    p.x+=(13.+swell*11.)*sin(.46*t+phase)+(2.3+2.9*size)*flutter;
    p.x+=.043*(p.y-189.)*sin(.19*t+position.x*.009)+.015*p.y*current(p,t);
    flatten=1.+size*(.097+.055*flutter);
    gl_PointSize=max(2.,px*(2.6+9.8*size)*(.92+.18*p.y/900.+.21*soft));
    brightness=.5*smoothstep(62.,206.,p.y)*(1.-smoothstep(766.,851.,p.y));
  }else{
    p.y=mod(p.y+t*(1.4+b*5.),940.)-20.+7.*sin(.49*t+phase);
    p.x=mod(p.x+t*(1.3+a*4.),1700.)-50.+9.*sin(.23*t+phase);
    float drift=current(p,t);
    p.x+=5.4*drift;
    p.x+=swell*13.*cos(.49*t+p.y*.0031);
    if(bubble>1.5){
     // A subset of the same points swim in small spirals. Their glow
     // intensifies along the moving front of a wave, then slowly subsides.
     float spin=t*(.59+.61*a)+phase;
     p.xy+=vec2(7.*cos(spin),4.*sin(spin));
     flatten=1.12+.24*sin(spin);
     float pulse=smoothstep(.02,1.32,drift+.24*sin(spin));
     float activeCells=1.-smoothstep(habitat.w-.08,habitat.w+.14,b);
     gl_PointSize=clamp(px*(6.+5.*a+5.*tide.y*pulse)*(1.+.7*soft),2.,43.);
     brightness=activeCells*(.24+.21*a+tide.y*(.23+.49*pulse));
    }else{
     gl_PointSize=max(1.,px*(.66+pow(a,6.)*3.6)*(1.+.77*soft));
     float density=.42+.2*habitat.w+.45*cellDensity.y+.24*(1.-cellDensity.x);
     brightness=(.1+.22*a)*(.67+.33*cos(phase+t*(.6+a)))*(1.-smoothstep(density-.14,density+.12,b));
    }
  }
  float depthY=1.-p.y/900.;
  float ray=(p.x/1600.-.323-optics.y*depthY)/(.55+depthY);
  lit=(1.-smoothstep(.045,.36,abs(ray)))*(.53+.47*sin(77.*ray+.75*t));
  brightness*=(.92+.49*lit)*(1.-.63*soft);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,fragmentShader:`
 uniform float daylight;
 uniform vec2 tide;
 varying float brightness,bubble,soft,flatten,lit;
 void main(){
 vec2 p=gl_PointCoord*2.-1.;p.y*=flatten;
 float rr=dot(p,p);if(rr>1.)discard;
 float a=(1.-rr)*(1.-rr);
 vec3 tint=mix(vec3(.80,.951,1.),vec3(1.,.995,.822),lit);
 if(bubble>1.5){
  float nucleus=1.-smoothstep(.002,.104+.13*soft,rr);
  float ring=1.-smoothstep(.002,.12,abs(rr-.2));
  tint=mix(vec3(.83,1.,.72),vec3(.09,.97,.9),tide.y)+vec3(.6,.23,.33)*nucleus;
  a=.72*nucleus+.18*ring+a*(.08+.22*tide.y);
 }else if(bubble>.5){
  float rim=smoothstep(.41-.38*soft,.78,rr)*(1.-smoothstep(.81,1.,rr));
  vec2 lens=(p+vec2(.34,.495))*vec2(.92,1.31);
  float glint=1.-smoothstep(.002,.115+.29*soft,dot(lens,lens));
  float arc=smoothstep(.24,.77,p.y)*(1.-smoothstep(.47,.81,rr));
  float fresnel=rim*(.44+.18*abs(p.y));
  a=mix(fresnel+1.61*glint+.59*arc,.67*(1.-smoothstep(.13,.98,rr)),soft);
  tint+=vec3(.123,.064,.01)*glint;
 }
 gl_FragColor=vec4(tint*(bubble>1.5?1.:daylight),a*brightness);
 }`}),c=new Wi(s,a);return c.frustumCulled=!1,c.renderOrder=1200,n.add(c),c}function B0(n,e,t){let i=new Fn,s=[],r=[],o=[],a=[[46,-10,31,192,95],[143,-7,16,80,58],[460,-12,23,84,80],[1274,-13,22,126,67],[1520,0,31,201,136],[1596,70,8,145,27],[973,-13,13,56,72]];for(let[h,u]of[[0,.55],[.55,.82],[.82,1]]){for(let[d,m,x,y,f]of a)for(let p=Math.floor(h*x);p<Math.floor(u*x);p++){let w=2*On()-1,v=d+w*f*.68,g=(.32+On()*.78)*y,M=(On()-.5)*g*.93,S=(.021+On()*.055)*g,E=On()*20,C=370+On()*32,b=Math.abs(w)**2*1.21-.58+.07*Math.sin(E);i.grid(10,3,E,(_,A)=>{let U=S*(.12+Math.pow(Math.sin(Math.PI*(.07+.925*_)),.56))*(1-.76*_**9);return r.push(g,Math.sin(E)*.38,M/g),o.push(v,m,b),[v+_*M+_*g*.125*Math.sin(E+_*3.75)+(A-.5)*U*(.73+.31*Math.cos(E+_*6)),m+g*_,C+Math.sin(A*Math.PI)*U*.23+_*8]})}s.push(i.ix.length)}let c=i.finish();c.setAttribute("stem",new at(r,3)),c.setAttribute("runner",new at(o,3));let l=new ut(c,new Qe({side:Et,uniforms:{t:e,daylight:t,swell:Ed,cellDensity:Na,habitat:Ua,tide:yo},vertexShader:`
 ${ah}
 attribute vec3 aux,stem,runner;varying vec4 A;uniform float t,swell;
 void main(){
 vec3 p=position;
 float u=aux.y;
 float shoot=smoothstep(runner.z,runner.z+.3,habitat.y);
 float size=shoot*(.75+.37*habitat.y);
 p.xy=runner.xy+(p.xy-runner.xy)*size;
 float flow=current(p,t+stem.y-.005*stem.x*u);
 float twist=sin(1.29*t+aux.x-2.13*u);
 float bend=(.092+.042*swell)*(flow+.34*twist);
 float stretch=u*u*stem.x*size;
 p.x+=stretch*bend;
 p.y-=stretch*(stem.z*bend+.67*bend*bend);
 p.z+=stretch*(.037*twist+.021*(aux.z-.5)*flow);
 A=vec4(aux,.09*flow+.073*twist);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec4 A;uniform float daylight;uniform vec3 cellDensity;uniform vec2 tide;
 void main(){
 float v=A.z,u=A.y;
 float edge=pow(abs(2.*v-1.),6.);
 float l=.52+.19*sin(A.x+3.7*u)+.08*cos(v*11.)+.17*sin(v*3.14)+.1*edge+A.w*(v-.5);
 vec3 c=mix(vec3(.012,.068,.142),vec3(.056,.49,.41),u*l);
 c+=vec3(.28,.35,.113)*pow(u,3.5)*l*l;
 c+=vec3(.066,.119,.084)*u*(1.-smoothstep(.012,.072,abs(v-.5)));
 c+=vec3(.16,.286,.143)*smoothstep(.72,1.,u)*max(0.,A.w+.064);
 float sheen=smoothstep(.34,.97,u)*(.76+A.w);
 c+=vec3(.122,.21,.104)*edge*sheen;
 vec3 glow=vec3(.014,.136,.129)*tide.y*sheen*(.54+edge);
 gl_FragColor=vec4(c*daylight*(.86+.24*cellDensity.z)+glow,1.);
 }`}));Td=h=>l.geometry.setDrawRange(0,s[h]),Td(vo.value),l.renderOrder=1,n.add(l)}var oe=n=>document.getElementById(n),_n=document.body,en=oe("view"),un=(n,e,t)=>Math.min(Math.max(n,e),t),Pi,As,es,Ri={value:0},En={value:1},dh={value:1},yt=0,vt=0,Pd=1,rt=1,It=1,$n=800,Kn=450,Ot=1,jn=800,Qn=450,hn=-1,ft=[],it=[],ns=new fo,is=!1,vn,hh,z0;Nt.push(...Wm);var ch=0,Zn=0,ts=[],Ps="",Qi=!1,ji=0,Fa=0,fh=0,J0,$0,K0,j0,Cs=!1,pr,zn=!1,li,Jn=null,Nd,Bt,Q0=0,Mo=new Ln,Rs=new Ln,ka=new Ln,ci=-1;function eg(n){let e=it.findIndex(t=>t.id===n);e<0||(Xt(!1),ft[e].obj.visible||(ci=e,Ls()),Oa(e))}function AM(n){fr=0,Q0=n.nest.id,Xt(!1),Ii(!1),Rs.visible=ka.visible=Mo.visible=!1,Bt.open(n,it)}var tg="hunter";function ng(){!Ge.water?.web||Bt.active||(fr=0,tg=zn||"hunter",Xt(!1),Ii(!1),Rs.visible=ka.visible=Mo.visible=!1,Bt.openChase(Ge.water.web))}function ig(n){let e=Bt.chasing;Bt.end(),Rs.visible=ka.visible=Mo.visible=!0,Xt(),n&&e?mr(tg):n&&(Ge.open(!0),hi.openAlbum(Q0)),Wt()}var lh=!1;function sg(){if(!Pi||!is||lh)return;let n=Bt.active?Bt.filename:"\u73CA\u745A\u6D45\u6E7E";lh=!0,requestAnimationFrame(()=>{try{Pi.render(As,es),en.toBlob(e=>{if(lh=!1,!e){zt("\u7167\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");return}let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="\u6F6E\u6C50-"+n+"-"+new Date(Date.now()+288e5).toISOString().slice(0,19).replace(/[T:]/g,"-")+".png",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4),zt("\u7167\u7247\u5DF2\u751F\u6210 \xB7 "+en.width+" \xD7 "+en.height)},"image/png")}catch{lh=!1,zt("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u8FD9\u5F20\u7167\u7247")}})}var hi=r0(mh,zt,AM,(n,e,t,i,s)=>Nd(n,e,t,i,s),eg),Ge=a0(n=>{Ge.open(!1),Oa(n)},n=>ft[n]?.obj.visible,hi),V0=!1,Ld="",Dd=null,fr=0,Bn=bm({water:()=>Ge.water,animals:()=>it,wake:Wt,notify:zt,portrait:n=>Nd(Ge.water?.life.young.find(e=>e.id===n.uid)??n,n.marking,["\u4ED4\u9C7C","\u5E7C\u9C7C"].includes(n.stage),n.genes,Ge.water?.life.now),go(n){let e=Ge.water.life,t=Object.keys(e.fish).find(i=>e.fish[i].uid===n);t?eg(+t):e.young.some(i=>i.id===n)?mh({type:"young",id:n}):zt("\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\u6D45\u6E7E\uFF0C\u53EF\u5728\u65CF\u8C31\u67E5\u770B")},showNest:n=>{Xt(!1),Ge.open(!0),hi.openAlbum(n)}});function ph(n=null){Dd=n,oe("lineButton").hidden=n===null}function rg(){let n=Ge.water?.web;if(!n||!zn)return;let e=zn==="hunter",t=zn+":"+Ge.water.lastUpdate;if(t===Ld)return;Ld=t;let i=a=>Math.round(a*100)+"%";oe("name").textContent=e?"\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C":"\u94F6\u9CDE\u5C0F\u9C7C\u7FA4",oe("latin").textContent="\u7901\u95F4\u98DF\u7269\u7F51",oe("mood").textContent=e?"\u6355\u98DF\u8005":"\u9975\u9C7C",oe("which").textContent="\u8DDF\u968F\u79CD\u7FA4",oe("switchShoal").textContent=e?"\u770B\u94F6\u9CDE\u9C7C\u7FA4":"\u770B\u730E\u9C7C";let s=document.createElement("strong");s.textContent=e?"\u730E\u9C7C\u4E30\u5EA6 "+i(n.hunters)+"\u3000\u6355\u98DF\u5F3A\u5EA6 "+i(n.hunt):"\u9975\u9C7C\u4E30\u5EA6 "+i(n.forage)+"\u3000\u8349\u7901\u5E87\u62A4 "+i(n.refuge);let r=e?"\u5B83\u6CBF\u9C7C\u7FA4\u8FB9\u7F18\u8FFD\u9010\u6389\u961F\u7684\u94F6\u9CDE\u5C0F\u9C7C\u3002\u5E38\u9A7B\u9C7C\u3001\u5E7C\u9C7C\u548C\u9C7C\u5375\u90FD\u4E0D\u5728\u5B83\u7684\u98DF\u8C31\u91CC\u3002":"\u5B83\u4EEC\u4EE5\u6D6E\u6E38\u751F\u7269\u4E3A\u98DF\uFF0C\u501F\u6D77\u8349\u548C\u73CA\u745A\u8EB2\u907F\u730E\u9C7C\u3002\u753B\u9762\u4E2D\u7684\u9C7C\u6570\u4F1A\u968F\u753B\u8D28\u8C03\u6574\u3002",o=document.createElement("small");o.textContent="\u6A21\u62DF\u79CD\u7FA4\uFF0C\u65E0\u4E2A\u4F53\u7F16\u53F7"+(n.lastCatch?" \xB7 \u6700\u8FD1\u6355\u98DF "+Jt(n.lastCatch):""),oe("shoalInfo").replaceChildren(s,r,document.createElement("br"),o)}function mr(n){Xt(!1),Ii(!1),zn=n,Ld="",_n.classList.add("tracking"),oe("card").classList.remove("lifted"),oe("card").classList.add("shoalCard"),oe("card").hidden=!1,rg(),Ot=n==="hunter"?yt<vt?2.74:3.94:yt<vt?1.42:2.93,Wt()}function CM(){if(V0)return;V0=!0;let n=new URLSearchParams(location.search),e=s=>n.getAll(s).length===1?n.get(s):"",t=e("nest"),i=e("fish");if(e("shoal")==="chase")ng();else if(e("shoal")==="hunter"||e("shoal")==="school")mr(e("shoal"));else if(e("lab")==="1")Bn.compare();else if(e("archive")==="photos")Bn.gallery();else if(i&&/^-?[1-9][0-9]{0,12}$/.test(i))Bn.family(+i);else if(e("archive")==="1")Bn.family();else if(t&&/^[1-9][0-9]{0,14}$/.test(t)){let s=Ge.water.life,r=+t;if(xa(s).some(o=>o.id===r))Ge.open(!0),hi.openAlbum(r);else{let o=[...s.events].reverse().findIndex(c=>c.nest===r);if(o<0){Bn.family(void 0,r);return}Ge.open(!0),hi.tab(!0);let a=oe("lifeEvents").children[o];a&&(a.style.outline="2px solid #8feade",a.scrollIntoView({block:"center"}))}}}function og(n,e,t){Xt(!1),jn=n,Qn=e,Ot=t,xh()}oe("coralView").onclick=()=>og(1414,529,yt<vt?2.05:2.85);oe("grassView").onclick=()=>og(121,771,yt<vt?2.16:2.8);oe("watchChase").onclick=ng;oe("huntView").onclick=()=>mr("school");oe("seeHunter").onclick=()=>mr("hunter");oe("switchShoal").onclick=()=>mr(zn==="hunter"?"school":"hunter");oe("openPedigree").onclick=()=>Bn.family();oe("openPhotos").onclick=Bn.gallery;oe("testWater").onclick=()=>{Ge.water&&Bn.compare()};oe("lineButton").onclick=()=>{Dd!==null&&Bn.family(Dd)};function mh(n){Xt(!1),Ii(!1),_n.classList.add("tracking"),Jn=n,hi.observe(n),ph(n.type==="young"?n.id:null),oe("card").hidden=!1,Ot=n.type==="young"?un(yt/(rt*154),3.2,6.4):un(yt/(rt*209),1.73,5.8),Wt()}function RM(){if(!Jn)return;let n=li.position(Jn);if(!n){let e=Ge.water?.life?.young?.find(i=>i.nest===Jn.id);if(Jn.type==="nest"&&e){mh({type:"young",id:e.id}),zt("\u9C7C\u5375\u5DF2\u5B75\u5316\uFF0C\u6B63\u5728\u8DDF\u968F\u65B0\u751F\u4ED4\u9C7C");return}let t=Jn.type==="nest"?"\u6C42\u5076\u7ED3\u675F\uFF0C\u4EB2\u9C7C\u6682\u7F13\u7E41\u6B96":"\u8FD9\u6761\u9C7C\u5DF2\u8FC1\u5F80\u5916\u7901";Xt(),zt(t);return}jn=n.x,Qn=n.y+Math.min(vt*.19,oe("card").offsetHeight*.58)/(Ot*rt),oe("card").classList.remove("lifted")}function H0(n){if(hn>=0&&Ge.water){let e=it[hn]?.id;Ge.water.life.fish[e]?.uid!==n.life.fish[e]?.uid&&(Xt(),zt("\u6D45\u6E7E\u8FCE\u6765\u65B0\u4E00\u4EE3\uFF0C\u53EF\u5728\u5BB6\u65CF\u76F8\u518C\u67E5\u770B"))}li.update(n.life,it),hi.update(n,Cs);for(let e=0;e<it.length;e++){let t=it[e],i=n.life.fish[t.id];i&&(t.genes=i.genes,fa(ft[e],i,n.life.now))}}function G0(n){x0(n),F0(n)}var ag=n=>n.k>=9?Xm(n,Ri,En,th):n.k===8?S0(n,Ri,En):Qr(n,Ri,En);function Ls(){let n=0,e=ci>=0&&!$l(it[ci],ci,hr())?it.findIndex((t,i)=>t.k===it[ci].k&&$l(t,i,hr())):-1;ft.forEach((t,i)=>{t.obj.visible=i!==e&&(i===ci||$l(it[i],i,hr())),t.obj.visible&&n++}),li.setLevel(hr()),oe("count").textContent="18 \u7C7B \xB7 "+n+" \u4E2A"+(li.count?" + "+li.count+" \u5C3E\u5B50\u4EE3":""),hn>=0&&(oe("next").hidden=nh()||it.filter((t,i)=>t.k===it[hn].k&&ft[i].obj.visible).length<2),N0(go()),J0.geometry.setDrawRange(0,[300,540,780][go()])}function wo(){Ps="",zt(),_n.classList.remove("aiming");for(let n of["feed","tap","wave"])oe(n).setAttribute("aria-pressed","false")}function gh(){Qi=!1,oe("tour").setAttribute("aria-pressed","false"),oe("tourCaption").hidden=!0,Ci=-1}function Cd(n){let e=Ps===n;Ge.open(!1),Ki(),gh(),wo(),!(e||!Cs)&&(Ps=n,oe(n).setAttribute("aria-pressed","true"),_n.classList.add("aiming"),zt(n==="wave"?"\u70B9\u4E00\u4E0B\u9C7C\u7FA4\u9644\u8FD1\uFF0C\u5411\u5B83\u4EEC\u62DB\u624B":n==="tap"?"\u70B9\u4E00\u4E0B\u6C34\u9762\uFF0C\u8F7B\u6572\u7F38\u58C1":"\u70B9\u4E00\u4E0B\u6C34\u9762\uFF0C\u6492\u4E0B\u9C7C\u98DF",0),Wt())}async function IM(n){let e=Ps,t=un($n+(n.clientX-yt/2)/(rt*It),0,1600),i=un(Kn+(n.clientY-vt/2)/(rt*It),0,900);wo(),e==="tap"&&d0()&&!Qm(n.clientX/yt*2-1)&&zt("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u6572\u51FB\u58F0");try{let s=await fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:e,x:t,y:i,tier:hr()})});if(s.status===429)zt("\u7A0D\u7B49\u7247\u523B\uFF0C\u8BA9\u9C7C\u7FA4\u7F13\u4E00\u7F13");else if(s.status===409&&e==="feed")zt("\u6D45\u6E7E\u6B63\u5728\u6362\u6C34\u589E\u6C27\uFF0C\u6C34\u8D28\u6062\u590D\u540E\u518D\u6295\u5582");else if(!s.ok)zt("\u4E92\u52A8\u672A\u751F\u6548\uFF0C\u8BF7\u68C0\u67E5\u6816\u5C9B\u767B\u5F55\u72B6\u6001");else if(e==="wave"){let{count:r}=await s.json();zt(r?r+" \u6761\u9C7C\u6CE8\u610F\u5230\u4E86\u4F60":"\u9644\u8FD1\u6CA1\u6709\u9C7C\u56DE\u5E94\uFF0C\u8BD5\u8BD5\u9760\u8FD1\u6E38\u52A8\u7684\u9C7C\u7FA4")}}catch{zt("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u4E92\u52A8\u672A\u9001\u8FBE")}}var W0=["nest",9,"silver",1,"fan",8,"pearl",10,"grass",3,11,0,12,6,4,14,2,16,7],Ci=-1,Fd=0,ur=!0;try{ur=localStorage.getItem("tide-subtitles")!=="0"}catch{}function X0(n){let e=Ge.water?.life,t=(r,o)=>ft[o]?.obj.visible,i=n==="pearl"?it.findIndex((r,o)=>t(r,o)&&e?.fish[r.id]?.genes?.rare):-1;if(i>=0)return i;let s=[];for(let r=0;r<it.length;r++)t(it[r],r)&&it[r].k===n&&s.push(r);return s[Fd%s.length]??-1}function PM(n){if(!Qi||!ft.length)return;ji+=n,ji>22&&(ji=0,Fa=(Fa+1)%W0.length,Ci=-1,Fa||Fd++);let e=W0[Fa],t=Ge.water?.life,i=t?.nests.find(x=>x.laid<=t.now),s=t?.young[0],r=un(Math.min(ji/6,(22-ji)/5),0,1),o=r*r*(3-2*r),a=800,c=450,l=1.35,h="",u="";if(e==="nest"&&(i||s)){let x=i||s;a=x.x,c=x.y-(i?10:55),l=yt<vt?1.9:3.05,h=i?"\u5B88\u5728\u5375\u65C1":"\u65B0\u751F\u7684\u6D45\u6E7E",u=i?"\u7B2C "+x.id+" \u7A9D \xB7 "+x.count+" \u679A"+Nt[x.k][0]+"\u5375":"\u7B2C "+x.nest+" \u7A9D \xB7 "+Nt[x.k][0]+"\u5E7C\u9C7C"}else if(e==="silver")a=pr.x,c=330,l=yt<vt?1.28:2.12,h="\u94F6\u9CDE\u6C34\u9053",u="\u7559\u610F\u9C7C\u7FA4\u8FB9\u7F18\u7684\u8FFD\u9010";else if(e==="fan"||e==="grass"){let x=e==="fan";a=x?1414:128,c=x?529:772,l=yt<vt?1.77:2.36,a+=Math.sin(ji*.16)*26,h=x?"\u6D77\u6247\u7901":"\u6D77\u8349\u6E7E",u=x?"\u679D\u68A2\u968F\u6D77\u6D41\u8212\u5C55":"\u6C14\u6CE1\u6B63\u4ECE\u6D77\u8349\u95F4\u5347\u8D77"}else{(Ci<0||!ft[Ci]?.obj.visible)&&(Ci=X0(e==="nest"?2:e),Ci<0&&(Ci=X0(6)));let x=ft[Ci],y=it[Ci];if(!x||!y)return;let f=t?.fish[y.id],p=x.obj;a=p.position.x,c=900-p.position.y,l=un(Math.min(yt*.37,vt*.34)/(rt*y.L),1.15,2.6),h=Ge.water.names?.[y.id]||Nt[y.k][0],u=(f?.genes?.rare?"\u73CD\u73E0\u5F02\u8272 \xB7 ":f?"\u7B2C "+f.generation+" \u4EE3 \xB7 ":"")+Nt[y.k][1]}jn=a,Qn=c,Ot=1+(l-1)*o;let d=oe("tourCaption"),m=ur&&ji>4&&ji<12;d.hidden===m&&(d.hidden=!m),m&&oe("tourTitle").textContent!==h&&(oe("tourTitle").textContent=h),m&&oe("tourDesc").textContent!==u&&(oe("tourDesc").textContent=u)}function Is(n=""){oe("warning").textContent=n,oe("warning").hidden=!n}function Wt(){_n.classList.remove("quiet"),clearTimeout(z0),z0=setTimeout(()=>{oe("catalog").hidden&&oe("settings").hidden&&oe("ecoPanel").hidden&&!Ps&&_n.classList.add("quiet")},4500)}function So(){yt=innerWidth,vt=innerHeight,Pd=Math.min(window.devicePixelRatio||1,Math.sqrt(p0()/(yt*vt)),2)*vd(),Pi.setDrawingBufferSize(yt,vt,Pd),rt=Math.max(yt/1600,vt/900)}function LM(){let n=yt/(2*It*rt),e=vt/(2*It*rt);$n=un($n,n,1600-n),Kn=un(Kn,e,900-e),es.left=$n-n,es.right=$n+n,es.top=900-Kn+e,es.bottom=900-Kn-e,es.updateProjectionMatrix(),dh.value=It*rt*Pd,tm(dh.value)}function xh(){let n=yt/(2*Ot*rt),e=vt/(2*Ot*rt);jn=un(jn,n,1600-n),Qn=un(Qn,e,900-e)}function _o(n,e=yt/2,t=vt/2){gh(),Ki();let i=un(n,1,Jn?8:4.5);hn===-1&&(jn+=(e-yt/2)*(1/Ot-1/i)/rt,Qn+=(t-vt/2)*(1/Ot-1/i)/rt),Ot=i,xh(),Wt()}function Rd(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):_n.requestFullscreen?_n.requestFullscreen().catch(()=>Is("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")):_n.webkitRequestFullscreen?_n.webkitRequestFullscreen():(Is("\u8BF7\u7528\u6D4F\u89C8\u5668\u7684\u5168\u5C4F\u6A21\u5F0F\u89C2\u770B"),setTimeout(()=>Is(),3200))}function Ii(n){Ge.open(!1),Ki(),wo(),n&&!oe("list").childElementCount&&DM(),oe("catalog").hidden=!n,_n.classList.toggle("browsing",n),Wt()}function Xt(n=!0){ci>=0&&(ci=-1,Ls()),zn=!1,Jn=null,oe("card").classList.remove("shoalCard"),ph(),hi.end(),Ge.open(!1),Ge.selected(-1),gh(),Ki(),wo(),hn=-1,_n.classList.remove("tracking"),oe("card").hidden=!0,n&&(Ot=1,jn=800,Qn=450),Wt()}function Oa(n){if(n<0||!ft[n])return;ci>=0&&n!==ci&&(ci=-1,Ls()),zn=!1,Jn=null,oe("card").classList.remove("shoalCard"),ph(),hi.end(),gh(),Ii(!1),hn=n,_n.classList.add("tracking");let e=it[n],t=e.k,i=Nt[t];oe("name").textContent=i[0],oe("latin").textContent=i[1],oe("desc").textContent=i[2];let s=it.filter((r,o)=>r.k===t&&ft[o].obj.visible);oe("next").hidden=nh()||s.length===1,oe("which").textContent=oe("next").hidden?"\u8DDF\u968F\u4E2D":"\u8DDF\u968F\u4E2D  \xB7  "+(s.indexOf(e)+1)+" / "+s.length,Ge.selected(n),ph(Ge.water?.life.fish[e.id]?.uid??null),oe("card").hidden=!1,Ot=un(Math.min(yt*.35,vt*.32)/(rt*e.L),1.58,4.35),Wt()}function DM(){Pi.setDrawingBufferSize(192,132,1),Pi.setClearColor(0,0);for(let i=0;i<Nt.length;i++){let s=new Hi,r=new mi(-.68,.68,.47,-.47,.1,4400);r.position.set(0,0,1900);let a=ag({k:i,L:1,seed:.55});a.pose(0,900,122,0,0,.09,i===10?.65:i===9?.45:i===12?.89:0,.23),a.obj.position.set(i===13?-.14:i===10?.18:0,i===8?.17:i===3?-.09:0,0),a.obj.scale.setScalar({8:.64,3:.94,9:1.03,10:.87,11:.86,13:.81,15:.9}[i]||1.07),s.add(a.obj),Pi.render(s,r);let c=new Image;c.alt="",c.src=en.toDataURL("image/png");let l=document.createElement("button");l.append(c,document.createTextNode(Nt[i][0])),oe("list").appendChild(l),l.onclick=()=>{let h=1/0,u=-1;it.forEach((d,m)=>{if(d.k!==i||!ft[m].obj.visible)return;let x=ft[m].obj.position,y=Math.abs(x.x-800)+Math.abs(x.y-450)*.65-x.z*.2;y<h&&(h=y,u=m)}),Oa(u)},a.obj.material.dispose()}let n=new Hi,e=new mi(-56,56,38.5,-38.5,.1,4e3);e.position.z=1500;let t=Bl({value:1},4);n.add(t.school);for(let[i,s]of[["hunter","\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C"],["school","\u94F6\u9CDE\u5C0F\u9C7C\u7FA4"]]){let r=document.createElement("button"),o=document.createElement("small");r.className="podLink",o.textContent="\u98DF\u7269\u7F51 \xB7 \u8DDF\u968F\u79CD\u7FA4 \u203A";let a=i==="hunter",c=new Image,l=a?[[0,0,47,.05]]:[[9,24,18,.05],[-27,5,17,-.12],[16,-5,22,.12],[-15,-24,15,.08]];t.mesh.instanceCount=l.length,l.forEach(([h,u,d,m],x)=>{t.coords.setXYZW(x,h,900-u,d,m),t.swim.setXYZW(x,.09,x*2.18,a?1:0,.14)}),t.coords.needsUpdate=t.swim.needsUpdate=!0,Pi.render(n,e),c.alt="",c.src=en.toDataURL("image/png"),r.append(c,s,o),r.onclick=()=>mr(i),oe("list").append(r)}t.school.material.dispose(),t.mesh.dispose(),So()}function cg(){if(document.hidden)return;let n=new EventSource("./live");vn=n,n.addEventListener("lagoon",e=>{if(n!==vn)return;let t=JSON.parse(e.data);ns=new fo(t.dt*1e3),it=t.fish,Ci=-1,ch=t.tickBase||0,G0(t.sky),ts=t.events,Cs=t.canTouch,oe("feed").hidden=oe("tap").hidden=oe("wave").hidden=!Cs,oe("hoverOption").hidden=!Cs||!matchMedia("(any-hover: hover)").matches,!Cs&&Ps&&wo();for(let i of ft)Mo.remove(i.obj),i.obj.material.dispose();ft=it.map(i=>{let s=ag(i);return Mo.add(s.obj),s}),H0(t.eco),oe("foodLeft").hidden=!0,Ls(),Ge.initial(it,t.eco,t.behavior),Ad(t.eco),pr.sync(t.eco,Zn,!0)}),n.addEventListener("sky",e=>{n===vn&&G0(JSON.parse(e.data))}),n.addEventListener("ecology",e=>{if(n!==vn)return;let t=JSON.parse(e.data),i=li.count;if(!Bt.active&&Ge.water){let s=t.life.events.at(-1);s&&s.at>Ge.water.life.now?Bn.request("\u7B2C "+s.nest+" \u7A9D \xB7 "+s.type+"\u65F6\u7684\u6D45\u6E7E"):t.web.captures>Ge.water.web.captures&&(fr=performance.now()+1850)}H0(t),Ge.readings(t),Ad(t),pr.sync(t,Zn),li.count!==i&&Ls()}),n.addEventListener("names",e=>{if(n!==vn||!Ge.water)return;let t={...Ge.water,names:JSON.parse(e.data)};hi.update(t,Cs),Ge.readings(t)}),n.addEventListener("behavior",e=>{n===vn&&Ge.movement(JSON.parse(e.data))}),n.addEventListener("bites",e=>{if(n===vn)for(let{serial:t,bite:i}of JSON.parse(e.data)){let s=ts.find(r=>r.serial===t);s&&!s.bites.some(r=>r.i===i.i)&&s.bites.push(i)}}),n.addEventListener("wave",e=>{if(n!==vn||Bt.active||document.hidden)return;dr=JSON.parse(e.data),dr.until=performance.now()+1750;let t=oe("greeting");t.hidden=!1;for(let i of t.getAnimations({subtree:!0}))i.currentTime=0}),n.addEventListener("action",e=>{if(n!==vn)return;let t=JSON.parse(e.data);t.type==="feed"&&t.ids.length===0&&zt("\u9644\u8FD1\u7684\u9C7C\u5DF2\u5403\u9971\uFF0C\u6B8B\u9975\u4F1A\u8FDB\u5165\u5206\u89E3\u5FAA\u73AF"),ts=ts.filter(i=>i.expires>t.start&&(t.type==="feed"||i.type!=="tap")).concat(t)}),n.onmessage=e=>{if(n!==vn)return;let t=atob(e.data),i=new Uint8Array(t.length);for(let r=0;r<i.length;r++)i[r]=t.charCodeAt(r);let s=Array.from(new Float32Array(i.buffer));ns.frames.length&&s[0]+ch<ns.frames.at(-1).packet[0]-4194304&&(ch+=8388608),s[0]+=ch,s.length===1+ft.length*8&&(is||(is=!0,Is(),clearTimeout(hh),_n.classList.add("ready"),Wt(),CM()),ns.push(s,performance.now()))},n.onerror=async()=>{if(!(n!==vn||document.hidden)){is=!1,Is("\u6B63\u5728\u91CD\u8FDE\u6816\u5C9B\u2026");try{let e=await fetch("./health",{cache:"no-store"});if(e.status===401||e.status===403){n.close(),location.replace("/");return}}catch{}n.readyState===2&&setTimeout(()=>{vn===n&&cg()},2400)}}}var uh=0,Id=0,bo=0,Ud=0,dr=null;function lg(n){if(document.hidden){bo=0;return}bo=requestAnimationFrame(lg);let e=i0(n,fh,lr());if(!e)return;fh=e,is&&f0(n)&&(So(),Ls());let t=uh?un((n-uh)/1e3,0,.1):0;if(uh=n,Ri.value=(n-Ud)*.001,ns.frames.length){let r=ns.read(n,lr());if(Zn=r[0],ts.length){ts=ts.filter(c=>c.expires>Zn);let o=0;for(let c of ts)if(c.type==="feed"){let l=0;for(let h of c.bites||[])if(Zn>=h.at&&l++,Zn>=h.at&&Zn-h.at<5){let u=ft[it.findIndex(d=>d.id===h.by)];u&&(u.lastBite=h.at)}o+=Jl-l}let a=oe("foodLeft");a.hidden=!o,o&&a.textContent!==String(o)&&(a.textContent=String(o))}for(let o=0;o<ft.length;o++){if(!ft[o].obj.visible)continue;if(ft[o].lastBite){let c=ft[o],l=un((Zn-c.lastBite)/5,0,1);c.obj.material.uniforms.gulp.value=Math.sin(l*Math.PI),l===1&&(c.lastBite=0)}let a=o*8+1;ft[o].pose(r[a],r[a+1],r[a+2],r[a+3]%(2*Math.PI),r[a+4],r[a+5]%(200*Math.PI),r[a+6],r[a+7])}li.animate(Zn,Jn)}if(Bt.active){let r=Bt.draw(t,yt,vt,rt);jn=r.x,Qn=r.y,Ot=r.z}else{if(pr.move(Zn,go(),t),zn){let r=pr.focus(zn);r&&(jn=r.x,Qn=r.y+Math.min(vt*.22,oe("card").offsetHeight*.6)/(Ot*rt)),rg()}RM(),PM(t)}if(hn!==-1&&ft[hn]){let r=ft[hn].obj;jn=r.position.x;let o=oe("card"),a=900-r.position.y>(o.classList.contains("lifted")?637:687);o.classList.toggle("lifted",a);let c=Math.min(o.offsetHeight*.58,vt*.21)/(Ot*rt);Qn=900-r.position.y+(a?-c:c)}xh();let i=1-Math.exp(-t*(Bt.active?8:Qi?.89:hn===-1?6:3.7));It+=(Ot-It)*i,$n+=(jn-$n)*i,Kn+=(Qn-Kn)*i;let s=Math.round(It*10)/10+"\xD7";if(oe("home").textContent!==s&&(oe("home").textContent=s),LM(),dr){let r=oe("greeting");n>=dr.until||Bt.active?(dr=null,r.hidden=!0):r.style.transform="translate("+(yt*.5+(dr.x-$n)*rt*It)+"px,"+(vt*.5+(dr.y-Kn)*rt*It)+"px)"}if(ns.frames.length&&(_0(t,En,It),Bt.active?En.value=Math.max(.88,En.value):($0(Zn,ts,ft,it,nh()),K0(ft,it,go()),j0(Zn,ft,it,Ge.states,go(),t))),Pi.render(As,es),!Bt.active&&is){if(fr&&n>fr&&(fr=0,Bn.request("\u94F6\u9CDE\u6C34\u9053 \xB7 \u6355\u98DF\u65F6\u7684\u6D45\u6E7E")),!fr&&n>q0){q0=n+12e4;let o=Object.values(Ge.states).find(a=>/护卵|求偶|结伴并游/.test(a.mode));o&&Bn.request(o.mode+"\u65F6\u7684\u6D45\u6E7E")}Bn.capture(en)}}var q0=9e3,Ai=new Map,Es=0;function Y0(){let[n,e]=Array.from(Ai.values());return Math.hypot(n.x-e.x,n.y-e.y)}function Z0(n){return pr.hit($n+(n.clientX-yt/2)/(rt*It),Kn+(n.clientY-vt/2)/(rt*It),(n.pointerType==="touch"?18:11)/(rt*It))}function UM(){e0(()=>ns),m0((o=!0)=>{o&&Xt(),fh=0,So(),Ls(),Ki(!0)},Wt,()=>{Ge.open(!1),wo()}),oe("habitat").onclick=()=>{let o=oe("ecoPanel").hidden;Xt(!1),Ii(!1),Ge.open(o),Wt()},oe("familyBack").onclick=()=>{Xt(),Ge.open(!0),hi.tab(!0),Wt()},oe("closeEco").onclick=()=>{Ge.open(!1),Wt()},oe("bioDetails").ontoggle=()=>{Wt()},oe("wave").onclick=()=>Cd("wave"),oe("feed").onclick=()=>Cd("feed"),oe("tap").onclick=()=>Cd("tap");let n=oe("titles");n.setAttribute("aria-checked",String(ur)),n.onclick=()=>{ur=!ur,n.setAttribute("aria-checked",String(ur));try{localStorage.setItem("tide-subtitles",ur?"1":"0")}catch{}},oe("tour").onclick=()=>{let o=!Qi;Xt(),Qi=o,ji=0,Fa=0,Fd=0,oe("tour").setAttribute("aria-pressed",String(Qi)),Qi&&zt("\u81EA\u52A8\u5DE1\u6E38\u4E2D \xB7 \u8F7B\u89E6\u753B\u9762\u5373\u53EF\u505C\u6B62")},oe("album").onclick=()=>{Xt(!1),Ii(!0)},oe("dismiss").onclick=()=>Ii(!1),oe("screen").onclick=Rd,oe("snapshot").onclick=sg,oe("out").onclick=()=>_o(Ot/1.4),oe("in").onclick=()=>_o(Ot*1.4),oe("home").onclick=()=>Xt(),oe("next").onclick=()=>{for(let o=1;o<=it.length;o++){let a=(o+hn)%it.length;if(ft[a].obj.visible&&it[a].k===it[hn].k){Oa(a);return}}},oe("stop").onclick=()=>Xt(),addEventListener("resize",So),addEventListener("keydown",o=>{if(!oe("soundings").open){if(o.target===oe("nick")){o.key==="Escape"&&(oe("renameForm").hidden=!0);return}if(Bt.active){o.key==="Escape"&&ig(!0),o.key===" "&&!(o.target instanceof HTMLButtonElement)&&(o.preventDefault(),Bt.toggle()),o.key.toLowerCase()==="f"&&Rd();return}Wt(),o.key==="Escape"&&(oe("ecoPanel").hidden?oe("catalog").hidden?oe("settings").hidden?Xt():Ki():Ii(!1):Ge.open(!1)),o.key.toLowerCase()==="f"&&Rd(),(o.key==="+"||o.key==="=")&&_o(Ot*1.35),o.key==="-"&&_o(Ot/1.35)}});let e=!1,t,i=-1/0;try{e=localStorage.getItem("tide-curiosity")==="1"}catch{}let s=oe("curious");s.setAttribute("aria-checked",String(e)),s.onclick=()=>{e=!e,s.setAttribute("aria-checked",String(e));try{localStorage.setItem("tide-curiosity",e?"1":"0")}catch{}};let r=()=>e&&Cs&&is&&!document.hidden&&!Qi&&!Ps&&!Bt.active&&hn<0&&!Jn&&!zn&&!Ai.size&&oe("catalog").hidden&&oe("ecoPanel").hidden&&oe("settings").hidden;en.addEventListener("pointermove",o=>{if(clearTimeout(t),o.pointerType!=="mouse"||o.buttons||!r()||performance.now()-i<12e3)return;let{clientX:a,clientY:c}=o;t=setTimeout(()=>{if(!r()||document.elementFromPoint(a,c)!==en)return;let l=un($n+(a-yt/2)/(rt*It),0,1600),h=un(Kn+(c-vt/2)/(rt*It),0,900);i=performance.now(),fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"hover",tier:hr(),x:l,y:h})}).catch(()=>{})},1400)});for(let o of["pointerleave","pointerdown","wheel"])en.addEventListener(o,()=>clearTimeout(t));en.addEventListener("wheel",o=>{o.preventDefault(),!Bt.active&&_o(Ot*Math.exp(-.0019*o.deltaY),o.clientX,o.clientY)},{passive:!1}),en.addEventListener("pointerdown",o=>{if(!Bt.active){if(oe("ecoPanel").hidden||(Ge.open(!1),Wt()),!oe("settings").hidden){Ki(),Wt(),Es=25;return}if(Qi){Xt(),Es=25;return}en.setPointerCapture(o.pointerId),Ai.set(o.pointerId,{x:o.clientX,y:o.clientY,pod:Z0(o)}),Es=0,Ai.size===2&&(Id=Y0(),Es=20),Wt()}}),addEventListener("pointermove",o=>{Wt();let a=Ai.get(o.pointerId);if(!a)return;let c=o.clientX-a.x,l=o.clientY-a.y;if(a.x=o.clientX,a.y=o.clientY,Es+=Math.hypot(c,l),Ai.size===2){let h=Y0();_o(Ot*h/Math.max(1,Id)),Id=h,Es=30}else Es>4&&hn===-1&&!zn&&(jn-=c/(rt*It),Qn-=l/(rt*It),xh())}),en.addEventListener("pointercancel",o=>Ai.delete(o.pointerId)),en.addEventListener("pointerup",o=>{let a=Ai.get(o.pointerId);if(Ai.delete(o.pointerId),!a||Bt.active||Ai.size||Es>6)return;if(!oe("catalog").hidden){Ii(!1);return}if(Ps){IM(o);return}if(!li)return;let c=li.hit($n+(o.clientX-yt/2)/(rt*It),Kn+(o.clientY-vt/2)/(rt*It),15/(rt*It));if(c){mh(c);return}let l=1,h=-1;ft.forEach(({obj:d},m)=>{if(!d.visible)return;let x=(d.position.x-$n)*rt*It+yt/2,y=(900-Kn-d.position.y)*rt*It+vt/2,f=d.scale.x*rt*It,p=Math.hypot((x-o.clientX)/Math.max(17,f*.51),(y-o.clientY)/Math.max(16,f*(it[m].k===8?.69:it[m].k===11?.54:.3)));p<l&&(h=m,l=p)});let u=a.pod||Z0(o);u&&u.score<l?mr(u.kind):h>=0?Oa(h):(hn>=0||Jn||zn)&&Xt()}),en.addEventListener("webglcontextlost",o=>{o.preventDefault(),Is("\u753B\u9762\u6062\u590D\u4E2D\u2026")}),en.addEventListener("webglcontextrestored",()=>location.reload())}async function NM(){Pi=new Ll({canvas:en,alpha:!0,antialias:!0,powerPreference:"low-power"}),As=new Hi,es=new mi(0,1600,900,0,.1,4e3),es.position.z=1500;let n=k0(As,Ri,En,Ql,yd,eh,_d);So(),B0(As,Ri,En),J0=O0(As,Ri,En,dh),As.add(Rs,Mo,ka),pr=Gl(Rs,En),Nd=Gm(Pi),Bt=Hm(As,En,ig,sg),$0=Km(Rs,th,dh),K0=jm(Rs,Ri,En),j0=c0(Rs,Ri,En),li=ql(ka,Ri,En),UM(),await n;function e(){vn?.close(),vn=null,is=!1,ns=new fo,cancelAnimationFrame(bo),bo=0,ih(!1),clearTimeout(hh)}function t(){document.hidden||(vn||cg(),bo||(performance.now()-Ud>72e5&&(Ud=performance.now()),La(),So(),Ls(),uh=fh=0,bo=requestAnimationFrame(lg)),ih(!0),clearTimeout(hh),hh=setTimeout(()=>{is||Is("\u6B63\u5728\u8FDE\u63A5\u5C0F\u4E3B\u673A\u2026")},6100))}document.addEventListener("visibilitychange",()=>document.hidden?e():t()),addEventListener("pagehide",e),addEventListener("pageshow",i=>{i.persisted&&t()}),t()}NM().catch(n=>{console.error(n),_n.classList.add("ready"),Is("\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u6216\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
