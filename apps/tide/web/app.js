(()=>{var hg=Object.defineProperty;var ug=(n,e,t)=>e in n?hg(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var pt=(n,e,t)=>ug(n,typeof e!="symbol"?e+"":e,t);var Cd=0,Mh=1,Rd=2;var Sh=1,Id=2,li=3,Ai=0,sn=1,It=2,Di=0,Es=1,Ls=2,wh=3,Th=4,Pd=5,ts=100,Ld=101,Dd=102,Ud=103,Nd=104,Fd=200,Od=201,kd=202,Bd=203,za=204,Va=205,zd=206,Vd=207,Hd=208,Gd=209,Wd=210,Xd=211,qd=212,Yd=213,Zd=214,hc=0,uc=1,dc=2,As=3,fc=4,pc=5,mc=6,gc=7,Eh=0,Jd=1,$d=2,Ui=0,Kd=1,jd=2,Qd=3,ef=4,tf=5,nf=6,sf=7;var Ah=300,Ds=301,Us=302,xc=303,yc=304,No=306,Ha=1e3,es=1001,Ga=1002,fn=1003,rf=1004;var Fo=1005;var Kn=1006,vc=1007;var os=1008;var hi=1009,Ch=1010,Rh=1011,wr=1012,_c=1013,as=1014,Qn=1015,Tr=1016,bc=1017,Mc=1018,Er=1020,Ih=35902,Ph=35899,Lh=1021,Dh=1022,kn=1023,mr=1026,Ar=1027,Sc=1028,wc=1029,Uh=1030,Tc=1031;var Ec=1033,Oo=33776,ko=33777,Bo=33778,zo=33779,Ac=35840,Cc=35841,Rc=35842,Ic=35843,Pc=36196,Lc=37492,Dc=37496,Uc=37808,Nc=37809,Fc=37810,Oc=37811,kc=37812,Bc=37813,zc=37814,Vc=37815,Hc=37816,Gc=37817,Wc=37818,Xc=37819,qc=37820,Yc=37821,Zc=36492,Jc=36494,$c=36495,Kc=36283,jc=36284,Qc=36285,el=36286;var uo=2300,Wa=2301,ka=2302,dh=2400,fh=2401,ph=2402;var of=3200,af=3201;var cf=0,lf=1,Ni="",Sn="srgb",Cs="srgb-linear",fo="linear",ut="srgb";var Ts=7680;var mh=519,hf=512,uf=513,df=514,Nh=515,ff=516,pf=517,mf=518,gf=519,gh=35044,Cr=35048;var Fh="300 es",$n=2e3,po=2001;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=1234567,lo=Math.PI/180,gr=180/Math.PI;function Rr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Oh(n,e){return(n%e+e)%e}function dg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function fg(n,e,t){return n!==e?(t-n)/(e-n):0}function ho(n,e,t){return(1-t)*n+t*e}function pg(n,e,t,i){return ho(n,e,1-Math.exp(-t*i))}function mg(n,e=1){return e-Math.abs(Oh(n,e*2)-e)}function gg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function xg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function vg(n,e){return n+Math.random()*(e-n)}function _g(n){return n*(.5-Math.random())}function bg(n){n!==void 0&&(id=n);let e=id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mg(n){return n*lo}function Sg(n){return n*gr}function wg(n){return(n&n-1)===0&&n!==0}function Tg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Eg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ag(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),m=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*m,a*l);break;case"YXY":n.set(c*m,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kh={DEG2RAD:lo,RAD2DEG:gr,generateUUID:Rr,clamp:$e,euclideanModulo:Oh,mapLinear:dg,inverseLerp:fg,lerp:ho,damp:pg,pingpong:mg,smoothstep:gg,smootherstep:xg,randInt:yg,randFloat:vg,randFloatSpread:_g,seededRandom:bg,degToRad:Mg,radToDeg:Sg,isPowerOfTwo:wg,ceilPowerOfTwo:Tg,floorPowerOfTwo:Eg,setQuaternionFromProperEuler:Ag,normalize:tn,denormalize:fr},Ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],m=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==d||l!==m||h!==x){let p=1-a,f=c*d+l*m+h*x+u*g,S=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let w=Math.sqrt(v),T=Math.atan2(w,f*S);p=Math.sin(p*T)/w,a=Math.sin(a*T)/w}let y=a*S;if(c=c*p+d*y,l=l*p+m*y,h=h*p+x*y,u=u*p+g*y,p===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*m-l*d,e[t+1]=c*x+h*d+l*u-a*m,e[t+2]=l*x+h*m+a*d-c*u,e[t+3]=h*x-a*u-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u-d*m*x;break;case"YXZ":this._x=d*h*u+l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u+d*m*x;break;case"ZXY":this._x=d*h*u-l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u-d*m*x;break;case"ZYX":this._x=d*h*u-l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u+d*m*x;break;case"YZX":this._x=d*h*u+l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u-d*m*x;break;case"XZY":this._x=d*h*u-l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vl.copy(this).projectOnVector(e),this.sub(Vl)}reflect(e){return this.sub(Vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new G,sd=new Ri,We=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],m=i[5],x=i[8],g=s[0],p=s[3],f=s[6],S=s[1],v=s[4],y=s[7],w=s[2],T=s[5],E=s[8];return r[0]=o*g+a*S+c*w,r[3]=o*p+a*v+c*T,r[6]=o*f+a*y+c*E,r[1]=l*g+h*S+u*w,r[4]=l*p+h*v+u*T,r[7]=l*f+h*y+u*E,r[2]=d*g+m*S+x*w,r[5]=d*p+m*v+x*T,r[8]=d*f+m*y+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,m=l*r-o*c,x=t*u+i*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*l-h*i)*g,e[2]=(a*i-s*o)*g,e[3]=d*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=m*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hl.makeScale(e,t)),this}rotate(e){return this.premultiply(Hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new We;function Bh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xf(){let n=xr("canvas");return n.style.display="block",n}var rd={};function yr(n){n in rd||(rd[n]=!0,console.warn(n))}function yf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var od=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let n={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cs]:{primaries:e,whitePoint:i,transfer:fo,toXYZ:od,fromXYZ:ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:od,fromXYZ:ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var it=Cg();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qs,Xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qs===void 0&&(Qs=xr("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rg=0,vr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gl(s[o].image)):r.push(Gl(s[o]))}else r=Gl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ig=0,Wl=new G,nn=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=es,s=es,r=Kn,o=os,a=kn,c=hi,l=n.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Rr(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ha:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ha:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Ah;nn.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],x=c[9],g=c[2],p=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(m+1)/2,w=(f+1)/2,T=(h+d)/4,E=(u+g)/4,R=(x+p)/4;return v>y&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=E/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=E/r,s=R/r),this.set(i,s,r,t),this}let S=Math.sqrt((p-x)*(p-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-x)/S,this.y=(u-g)/S,this.z=(d-h)/S,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new nn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends qa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},mo=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),ma.subVectors(this.max,no),er.subVectors(e.a,no),tr.subVectors(e.b,no),nr.subVectors(e.c,no),Yi.subVectors(tr,er),Zi.subVectors(nr,tr),bs.subVectors(er,nr);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-bs.z,bs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,bs.z,0,-bs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-bs.y,bs.x,0];return!Xl(t,er,tr,nr,ma)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,er,tr,nr,ma))?!1:(ga.crossVectors(Yi,Zi),t=[ga.x,ga.y,ga.z],Xl(t,er,tr,nr,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new G,new G,new G,new G,new G,new G,new G,new G],Yn=new G,pa=new ai,er=new G,tr=new G,nr=new G,Yi=new G,Zi=new G,bs=new G,no=new G,ma=new G,ga=new G,Ms=new G;function Xl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ms.fromArray(n,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=e.dot(Ms),l=t.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Pg=new ai,io=new G,ql=new G,jn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(io,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ql)),this.expandByPoint(io.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mi=new G,Yl=new G,xa=new G,Ji=new G,Zl=new G,ya=new G,Jl=new G,go=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yl.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Yl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=Ji.dot(this.direction),c=-Ji.dot(xa),l=Ji.lengthSq(),h=Math.abs(1-o*o),u,d,m,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yl).addScaledVector(xa,d),m}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,r){Zl.subVectors(t,e),ya.subVectors(i,e),Jl.crossVectors(Zl,ya);let o=this.direction.dot(Jl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let c=a*this.direction.dot(ya.crossVectors(Ji,ya));if(c<0)return null;let l=a*this.direction.dot(Zl.cross(Ji));if(l<0||c+l>o)return null;let h=-a*Ji.dot(Jl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,m,x,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,m,x,g,p)}set(e,t,i,s,r,o,a,c,l,h,u,d,m,x,g,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=x,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),o=1/ir.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+x*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=x+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,m=c*u,x=l*h,g=l*u;t[0]=d+g*a,t[4]=x*a-m,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-x,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,m=c*u,x=l*h,g=l*u;t[0]=d-g*a,t[4]=-o*u,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,m=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=x*l-m,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=m*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=g-d*u,t[8]=x*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*c,m=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=o*h,t[9]=m*u-x,t[2]=x*u-m,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lg,e,Dg)}lookAt(e,t,i){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),$i.crossVectors(i,bn),$i.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),$i.crossVectors(i,bn)),$i.normalize(),va.crossVectors(bn,$i),s[0]=$i.x,s[4]=va.x,s[8]=bn.x,s[1]=$i.y,s[5]=va.y,s[9]=bn.y,s[2]=$i.z,s[6]=va.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],m=i[13],x=i[2],g=i[6],p=i[10],f=i[14],S=i[3],v=i[7],y=i[11],w=i[15],T=s[0],E=s[4],R=s[8],b=s[12],_=s[1],C=s[5],D=s[9],F=s[13],z=s[2],N=s[6],O=s[10],L=s[14],U=s[3],W=s[7],Y=s[11],te=s[15];return r[0]=o*T+a*_+c*z+l*U,r[4]=o*E+a*C+c*N+l*W,r[8]=o*R+a*D+c*O+l*Y,r[12]=o*b+a*F+c*L+l*te,r[1]=h*T+u*_+d*z+m*U,r[5]=h*E+u*C+d*N+m*W,r[9]=h*R+u*D+d*O+m*Y,r[13]=h*b+u*F+d*L+m*te,r[2]=x*T+g*_+p*z+f*U,r[6]=x*E+g*C+p*N+f*W,r[10]=x*R+g*D+p*O+f*Y,r[14]=x*b+g*F+p*L+f*te,r[3]=S*T+v*_+y*z+w*U,r[7]=S*E+v*C+y*N+w*W,r[11]=S*R+v*D+y*O+w*Y,r[15]=S*b+v*F+y*L+w*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],m=e[14],x=e[3],g=e[7],p=e[11],f=e[15];return x*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*m-i*c*m)+g*(+t*c*m-t*l*d+r*o*d-s*o*m+s*l*h-r*c*h)+p*(+t*l*u-t*a*m-r*o*u+i*o*m+r*a*h-i*l*h)+f*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],m=e[11],x=e[12],g=e[13],p=e[14],f=e[15],S=u*p*l-g*d*l+g*c*m-a*p*m-u*c*f+a*d*f,v=x*d*l-h*p*l-x*c*m+o*p*m+h*c*f-o*d*f,y=h*g*l-x*u*l+x*a*m-o*g*m-h*a*f+o*u*f,w=x*u*c-h*g*c-x*a*d+o*g*d+h*a*p-o*u*p,T=t*S+i*v+s*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=S*E,e[1]=(g*d*r-u*p*r-g*s*m+i*p*m+u*s*f-i*d*f)*E,e[2]=(a*p*r-g*c*r+g*s*l-i*p*l-a*s*f+i*c*f)*E,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*m-i*c*m)*E,e[4]=v*E,e[5]=(h*p*r-x*d*r+x*s*m-t*p*m-h*s*f+t*d*f)*E,e[6]=(x*c*r-o*p*r-x*s*l+t*p*l+o*s*f-t*c*f)*E,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*m+t*c*m)*E,e[8]=y*E,e[9]=(x*u*r-h*g*r-x*i*m+t*g*m+h*i*f-t*u*f)*E,e[10]=(o*g*r-x*a*r+x*i*l-t*g*l-o*i*f+t*a*f)*E,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*m-t*a*m)*E,e[12]=w*E,e[13]=(h*g*s-x*u*s+x*i*d-t*g*d-h*i*p+t*u*p)*E,e[14]=(x*a*s-o*g*s-x*i*c+t*g*c+o*i*p-t*a*p)*E,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,m=r*h,x=r*u,g=o*h,p=o*u,f=a*u,S=c*l,v=c*h,y=c*u,w=i.x,T=i.y,E=i.z;return s[0]=(1-(g+f))*w,s[1]=(m+y)*w,s[2]=(x-v)*w,s[3]=0,s[4]=(m-y)*T,s[5]=(1-(d+f))*T,s[6]=(p+S)*T,s[7]=0,s[8]=(x+v)*E,s[9]=(p-S)*E,s[10]=(1-(d+g))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),a=ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zn.copy(this);let l=1/r,h=1/o,u=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=$n,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===$n)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===po)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=$n,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),m=-(i+s)/(i-s),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===$n)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===po)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ir=new G,Zn=new ht,Lg=new G(0,0,0),Dg=new G(1,1,1),$i=new G,va=new G,bn=new G,cd=new ht,ld=new Ri,ci=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ug=0,hd=new G,sr=new Ri,Si=new ht,_a=new G,so=new G,Ng=new G,Fg=new Ri,ud=new G(1,0,0),dd=new G(0,1,0),fd=new G(0,0,1),pd={type:"added"},Og={type:"removed"},rr={type:"childadded",child:null},$l={type:"childremoved",child:null},Tn=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new ci,i=new Ri,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new We}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(dd,e)}rotateZ(e){return this.rotateOnAxis(fd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(dd,e)}translateZ(e){return this.translateOnAxis(fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_a.copy(e):_a.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(so,_a,this.up):Si.lookAt(_a,so,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Si),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),rr.child=e,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Og),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Tn.DEFAULT_UP=new G(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new G,wi=new G,Kl=new G,Ti=new G,or=new G,ar=new G,md=new G,jl=new G,Ql=new G,eh=new G,th=new ct,nh=new ct,ih=new ct,Qi=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Jn.subVectors(s,t),wi.subVectors(i,t),Kl.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(wi),c=Jn.dot(Kl),l=wi.dot(wi),h=wi.dot(Kl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-m-x,x,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(e,t,i,s){return Jn.subVectors(i,t),wi.subVectors(e,t),Jn.cross(wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Jn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,i),ar.subVectors(r,i),jl.subVectors(e,i);let c=or.dot(jl),l=ar.dot(jl);if(c<=0&&l<=0)return t.copy(i);Ql.subVectors(e,s);let h=or.dot(Ql),u=ar.dot(Ql);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(or,o);eh.subVectors(e,r);let m=or.dot(eh),x=ar.dot(eh);if(x>=0&&m<=x)return t.copy(r);let g=m*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(i).addScaledVector(ar,a);let p=h*x-m*u;if(p<=0&&u-h>=0&&m-x>=0)return md.subVectors(r,s),a=(u-h)/(u-h+(m-x)),t.copy(s).addScaledVector(md,a);let f=1/(p+g+d);return o=g*f,a=d*f,t.copy(i).addScaledVector(or,o).addScaledVector(ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ba={h:0,s:0,l:0};function sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Oh(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=sh(o,r,e+1/3),this.g=sh(o,r,e),this.b=sh(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let i=vf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return it.workingToColorSpace(Jt.copy(this),e),Math.round($e(Jt.r*255,0,255))*65536+Math.round($e(Jt.g*255,0,255))*256+Math.round($e(Jt.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Jt.copy(this),t);let i=Jt.r,s=Jt.g,r=Jt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Sn){it.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,s=Jt.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(ba);let i=ho(Ki.h,ba.h,t),s=ho(Ki.s,ba.s,t),r=ho(Ki.l,ba.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new tt;tt.NAMES=vf;var kg=0,ns=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Es,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Va,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==Ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==za&&(i.blendSrc=this.blendSrc),this.blendDst!==Va&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rs=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new G,Ma=new Ze,Bg=0,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gh,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fr(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fr(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fr(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gh&&(e.usage=this.usage),e}};var yo=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vo=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},zg=0,Fn=new ht,rh=new Tn,cr=new G,Mn=new ai,ro=new ai,Wt=new G,kt=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bh(e)?vo:yo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(Mn.min,ro.min),Mn.expandByPoint(Wt),Wt.addVectors(Mn.max,ro.max),Mn.expandByPoint(Wt)):(Mn.expandByPoint(ro.min),Mn.expandByPoint(ro.max))}Mn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wt.fromBufferAttribute(a,l),c&&(cr.fromBufferAttribute(e,l),Wt.add(cr)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new G,c[R]=new G;let l=new G,h=new G,u=new G,d=new Ze,m=new Ze,x=new Ze,g=new G,p=new G;function f(R,b,_){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,b),x.fromBufferAttribute(r,_),h.sub(l),u.sub(l),m.sub(d),x.sub(d);let C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(C),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(C),a[R].add(g),a[b].add(g),a[_].add(g),c[R].add(p),c[b].add(p),c[_].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,b=S.length;R<b;++R){let _=S[R],C=_.start,D=_.count;for(let F=C,z=C+D;F<z;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new G,y=new G,w=new G,T=new G;function E(R){w.fromBufferAttribute(s,R),T.copy(w);let b=a[R];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(T,b);let C=y.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,b=S.length;R<b;++R){let _=S[R],C=_.start,D=_.count;for(let F=C,z=C+D;F<z;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(e)for(let d=0,m=e.count;d<m;d+=3){let x=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),m=0,x=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?m=c[g]*a.data.stride+a.offset:m=c[g]*h;for(let f=0;f<h;f++)d[x++]=l[m++]}return new qt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gd=new ht,Ss=new go,Sa=new jn,xd=new G,wa=new G,Ta=new G,Ea=new G,oh=new G,Aa=new G,yd=new G,Ca=new G,mt=class extends Tn{constructor(e=new kt,t=new Rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(oh.fromBufferAttribute(u,e),o?Aa.addScaledVector(oh,h):Aa.addScaledVector(oh.sub(t),h))}t.add(Aa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(Sa.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Sa,xd)===null||Ss.origin.distanceToSquared(xd)>(e.far-e.near)**2))&&(gd.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(gd),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let p=d[x],f=o[p.materialIndex],S=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=S,w=v;y<w;y+=3){let T=a.getX(y),E=a.getX(y+1),R=a.getX(y+2);s=Ra(this,f,e,i,l,h,u,T,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let p=x,f=g;p<f;p+=3){let S=a.getX(p),v=a.getX(p+1),y=a.getX(p+2);s=Ra(this,o,e,i,l,h,u,S,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let p=d[x],f=o[p.materialIndex],S=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=S,w=v;y<w;y+=3){let T=y,E=y+1,R=y+2;s=Ra(this,f,e,i,l,h,u,T,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let p=x,f=g;p<f;p+=3){let S=p,v=p+1,y=p+2;s=Ra(this,o,e,i,l,h,u,S,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Vg(n,e,t,i,s,r,o,a){let c;if(e.side===sn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ai,a),c===null)return null;Ca.copy(a),Ca.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ca);return l<t.near||l>t.far?null:{distance:l,point:Ca.clone(),object:n}}function Ra(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,wa),n.getVertexPosition(c,Ta),n.getVertexPosition(l,Ea);let h=Vg(n,e,t,i,wa,Ta,Ea,yd);if(h){let u=new G;Qi.getBarycoord(yd,wa,Ta,Ea,u),s&&(h.uv=Qi.getInterpolatedAttribute(s,a,c,l,u,new Ze)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,a,c,l,u,new Ze)),o&&(h.normal=Qi.getInterpolatedAttribute(o,a,c,l,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new G,materialIndex:0};Qi.getNormal(wa,Ta,Ea,d.normal),h.face=d,h.barycoord=u}return h}var _r=class n extends kt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,m=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function x(g,p,f,S,v,y,w,T,E,R,b){let _=y/E,C=w/R,D=y/2,F=w/2,z=T/2,N=E+1,O=R+1,L=0,U=0,W=new G;for(let Y=0;Y<O;Y++){let te=Y*C-F;for(let se=0;se<N;se++){let oe=se*_-D;W[g]=oe*S,W[p]=te*v,W[f]=z,l.push(W.x,W.y,W.z),W[g]=0,W[p]=0,W[f]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(se/E),u.push(1-Y/R),L+=1}}for(let Y=0;Y<R;Y++)for(let te=0;te<E;te++){let se=d+te+N*Y,oe=d+te+N*(Y+1),Re=d+(te+1)+N*(Y+1),we=d+(te+1)+N*Y;c.push(se,oe,we),c.push(oe,Re,we),U+=6}a.addGroup(m,U,b),m+=U,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function $t(n){let e={};for(let t=0;t<n.length;t++){let i=Ns(n[t]);for(let s in i)e[s]=i[s]}return e}function Hg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var _f={clone:Ns,merge:$t},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,st=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=Hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},_o=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new G,vd=new Ze,_d=new Ze,dn=class extends _o{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,vd,_d),t.subVectors(_d,vd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lr=-90,hr=1,Za=class extends Tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(lr,hr,e,t);s.layers=this.layers,this.add(s);let r=new dn(lr,hr,e,t);r.layers=this.layers,this.add(r);let o=new dn(lr,hr,e,t);o.layers=this.layers,this.add(o);let a=new dn(lr,hr,e,t);a.layers=this.layers,this.add(a);let c=new dn(lr,hr,e,t);c.layers=this.layers,this.add(c);let l=new dn(lr,hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},bo=class extends nn{constructor(e=[],t=Ds,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ja=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _r(5,5,5),r=new st({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Di});r.uniforms.tEquirect.value=t;let o=new mt(s,r),a=t.minFilter;return t.minFilter===os&&(t.minFilter=Kn),new Za(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},wn=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),f=this._getHandJoint(l,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,x=.005;l.inputState.pinching&&d>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var is=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $a=class extends nn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=fn,h=fn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class extends qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new ht,bd=new ht,Ia=[],Md=new ai,qg=new ht,oo=new mt,ao=new jn,Ii=class extends mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),Md.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Md)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),ao.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(i),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),bd.multiplyMatrices(i,ur),oo.matrixWorld=bd,oo.raycast(e,Ia);for(let o=0,a=Ia.length;o<a;o++){let c=Ia[o];c.instanceId=r,c.object=this,t.push(c)}Ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $a(new Float32Array(s*this.count),s,this.count,Sc,Qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ah=new G,Yg=new G,Zg=new We,oi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ah.subVectors(i,t).cross(Yg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ah),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zg.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new jn,Jg=new Ze(.5,.5),Pa=new G,Mo=class{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],m=r[7],x=r[8],g=r[9],p=r[10],f=r[11],S=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,m-h,f-x,w-S).normalize(),s[1].setComponents(l+o,m+h,f+x,w+S).normalize(),s[2].setComponents(l+a,m+u,f+g,w+v).normalize(),s[3].setComponents(l-a,m-u,f-g,w-v).normalize(),i)s[4].setComponents(c,d,p,y).normalize(),s[5].setComponents(l-c,m-d,f-p,w-y).normalize();else if(s[4].setComponents(l-c,m-d,f-p,w-y).normalize(),t===$n)s[5].setComponents(l+c,m+d,f+p,w+y).normalize();else if(t===po)s[5].setComponents(c,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=Jg.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Pa.x=s.normal.x>0?e.max.x:e.min.x,Pa.y=s.normal.y>0?e.max.y:e.min.y,Pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ka=class extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sd=new ht,xh=new go,La=new jn,Da=new G,Pi=class extends Tn{constructor(e=new kt,t=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;Sd.copy(s).invert(),xh.copy(e.ray).applyMatrix4(Sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=d,g=m;x<g;x++){let p=l.getX(x);Da.fromBufferAttribute(u,p),wd(Da,p,c,s,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m;x<g;x++)Da.fromBufferAttribute(u,x),wd(Da,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wd(n,e,t,i,s,r,o){let a=xh.distanceSqToPoint(n);if(a<t){let c=new G;xh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var So=class extends nn{constructor(e,t,i=as,s,r,o,a=fn,c=fn,l,h=mr,u=1){if(h!==mr&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wo=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var To=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ze:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new G,s=[],r=[],o=[],a=new G,c=new ht;for(let m=0;m<=e;m++){let x=m/e;s[m]=this.getTangentAt(x,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos($e(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos($e(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Vh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ua=new G,ch=new Vh,lh=new Vh,hh=new Vh,Eo=class extends To{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new G){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ua.subVectors(s[0],s[1]).add(s[0]),l=Ua);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ua.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ua),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);g<1e-4&&(g=1),x<1e-4&&(x=g),p<1e-4&&(p=g),ch.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,p),lh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,p),hh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,p)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),lh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),hh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(ch.calc(c),lh.calc(c),hh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $g(n,e){let t=1-n;return t*t*e}function Kg(n,e){return 2*(1-n)*n*e}function jg(n,e){return n*n*e}function uh(n,e,t,i){return $g(n,e)+Kg(n,t)+jg(n,i)}var Ao=class extends To{constructor(e=new G,t=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new G){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(uh(e,s.x,r.x,o.x),uh(e,s.y,r.y,o.y),uh(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};function Qg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=bf(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=s0(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let m=n[d],x=n[d+1];m<a&&(a=m),x<c&&(c=x),m>h&&(h=m),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Co(r,o,t,a,c,l,0),o}function bf(n,e,t,i,s){let r;if(s===m0(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Td(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Td(o/i|0,n[o],n[o+1],r);return r&&Mr(r,r.next)&&(Io(r),r=r.next),r}function Is(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Mr(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Io(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Co(n,e,t,i,s,r,o){if(!n)return;!o&&r&&l0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?t0(n,i,s,r):e0(n)){e.push(c.i,n.i,l.i),Io(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=n0(Is(n),e),Co(n,e,t,i,s,r,2)):o===2&&i0(n,e,t,i,s,r):Co(Is(n),e,t,i,s,r,1);break}}}function e0(n){let e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),m=Math.max(a,c,l),x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=m&&co(s,a,r,c,o,l,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function t0(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Rt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,m=Math.min(a,c,l),x=Math.min(h,u,d),g=Math.max(a,c,l),p=Math.max(h,u,d),f=yh(m,x,e,t,i),S=yh(g,p,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=f&&y&&y.z<=S;){if(v.x>=m&&v.x<=g&&v.y>=x&&v.y<=p&&v!==s&&v!==o&&co(a,h,c,u,l,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=m&&y.x<=g&&y.y>=x&&y.y<=p&&y!==s&&y!==o&&co(a,h,c,u,l,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=f;){if(v.x>=m&&v.x<=g&&v.y>=x&&v.y<=p&&v!==s&&v!==o&&co(a,h,c,u,l,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=S;){if(y.x>=m&&y.x<=g&&y.y>=x&&y.y<=p&&y!==s&&y!==o&&co(a,h,c,u,l,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function n0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Mr(i,s)&&Sf(i,t,t.next,s)&&Ro(i,s)&&Ro(s,i)&&(e.push(i.i,t.i,s.i),Io(t),Io(t.next),t=n=s),t=t.next}while(t!==n);return Is(t)}function i0(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&d0(o,a)){let c=wf(o,a);o=Is(o,o.next),c=Is(c,c.next),Co(o,e,t,i,s,r,0),Co(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function s0(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=bf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(u0(l))}s.sort(r0);for(let r=0;r<s.length;r++)t=o0(s[r],t);return t}function r0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function o0(n,e){let t=a0(n,e);if(!t)return e;let i=wf(t,n);return Is(i,i.next),Is(t,t.next)}function a0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Mr(n,t))return t;do{if(Mr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Mf(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Ro(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&c0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function c0(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function l0(n,e,t,i){let s=n;do s.z===0&&(s.z=yh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,h0(s)}function h0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function yh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function u0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Mf(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function co(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Mf(n,e,t,i,s,r,o,a)}function d0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!f0(n,e)&&(Ro(n,e)&&Ro(e,n)&&p0(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||Mr(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Mr(n,e){return n.x===e.x&&n.y===e.y}function Sf(n,e,t,i){let s=Fa(Rt(n,e,t)),r=Fa(Rt(n,e,i)),o=Fa(Rt(t,i,n)),a=Fa(Rt(t,i,e));return!!(s!==r&&o!==a||s===0&&Na(n,t,e)||r===0&&Na(n,i,e)||o===0&&Na(t,n,i)||a===0&&Na(t,e,i))}function Na(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Fa(n){return n>0?1:n<0?-1:0}function f0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Sf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ro(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function p0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function wf(n,e){let t=vh(n.i,n.x,n.y),i=vh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Td(n,e,t,i){let s=vh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m0(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var _h=class{static triangulate(e,t,i=2){return Qg(e,t,i)}},Po=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ed(e),Ad(i,e);let o=e.length;t.forEach(Ed);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ad(i,t[c]);let a=_h.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ed(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ad(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var An=class n extends kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,m=[],x=[],g=[],p=[];for(let f=0;f<h;f++){let S=f*d-o;for(let v=0;v<l;v++){let y=v*u-r;x.push(y,-S,0),g.push(0,0,1),p.push(v/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<a;S++){let v=S+l*f,y=S+l*(f+1),w=S+1+l*(f+1),T=S+1+l*f;m.push(v,y,T),m.push(y,w,T)}this.setIndex(m),this.setAttribute("position",new at(x,3)),this.setAttribute("normal",new at(g,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ja=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function g0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends Ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fh:r=e,a=2*t-i;break;case ph:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fh:o=e,c=2*i-t;break;case ph:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(i-t)/(s-t),g=x*x,p=g*x,f=-d*p+2*d*g-d*x,S=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-m)*p+(1.5+m)*g+.5*x,y=m*p-m*g;for(let w=0;w!==a;++w)r[w]=f*o[h+w]+S*o[l+w]+v*o[c+w]+y*o[u+w];return r}},tc=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},nc=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oa(t,this.TimeBufferType),this.values=Oa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Oa(e.times,Array),values:Oa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&g0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ka,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,m=u+i;for(let x=0;x!==i;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[m+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Wa;var ss=class extends Cn{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=uo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};ic.prototype.ValueTypeName="color";var sc=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="number";var rc=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ri.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lo=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Cn{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=uo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};oc.prototype.ValueTypeName="vector";var Ba={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ac=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],x=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Tf=new ac,Sr=class{constructor(e){this.manager=e!==void 0?e:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=new WeakMap,cc=class extends Sr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ba.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=dr.get(o);u===void 0&&(u=[],dr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=xr("img");function c(){h(),t&&t(this);let u=dr.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onLoad&&m.onLoad(this)}dr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Ba.remove(`image:${e}`);let d=dr.get(this)||[];for(let m=0;m<d.length;m++){let x=d[m];x.onError&&x.onError(u)}dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ba.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Do=class extends Sr{constructor(e){super(e)}load(e,t,i,s){let r=new nn,o=new cc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Li=class extends _o{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Uo=class extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var lc=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Hh="\\[\\]\\.:\\/",x0=new RegExp("["+Hh+"]","g"),Gh="[^"+Hh+"]",y0="[^"+Hh.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",Gh),_0=/(WCOD+)?/.source.replace("WCOD",y0),b0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),M0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),S0=new RegExp("^"+v0+_0+b0+M0+"$"),w0=["material","materials","bones","map"],bh=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(e){let t=S0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);w0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=bh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pb=new Float32Array(1);function Wh(n,e,t,i){let s=T0(i);switch(t){case Lh:return n*e;case Sc:return n*e/s.components*s.byteLength;case wc:return n*e/s.components*s.byteLength;case Uh:return n*e*2/s.components*s.byteLength;case Tc:return n*e*2/s.components*s.byteLength;case Dh:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case Ec:return n*e*4/s.components*s.byteLength;case Oo:case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Ic:return Math.max(n,16)*Math.max(e,8)/4;case Ac:case Rc:return Math.max(n,8)*Math.max(e,8)/2;case Pc:case Lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zc:case Jc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kc:case jc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qc:case el:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T0(n){switch(n){case hi:case Ch:return{byteLength:1,components:1};case wr:case Rh:case Tr:return{byteLength:2,components:1};case bc:case Mc:return{byteLength:2,components:4};case as:case _c:case Qn:return{byteLength:4,components:1};case Ih:case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Jf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function A0(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<u.length;m++){let x=u[d],g=u[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){let g=u[m];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F0=`#ifdef USE_BATCHING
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
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,H0=`#ifdef USE_BUMPMAP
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,K0=`#define PI 3.141592653589793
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
} // validated`,j0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mx=`#ifdef USE_GRADIENTMAP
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
}`,gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vx=`uniform bool receiveShadow;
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
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ex=`struct PhysicalMaterial {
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
}`,Ax=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ox=`#if defined( USE_POINTS_UV )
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
#endif`,kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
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
#endif`,Wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$x=`#ifdef USE_NORMALMAP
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
#endif`,Kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dy=`float getShadowMask() {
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
}`,fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gy=`#ifdef USE_SKINNING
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
#endif`,xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_y=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,by=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,Ny=`#define DISTANCE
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
}`,Fy=`#define DISTANCE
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ky=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`uniform float scale;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Gy=`#define LAMBERT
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
}`,Wy=`#define LAMBERT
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
}`,Xy=`#define MATCAP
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
}`,qy=`#define MATCAP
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
}`,Yy=`#define NORMAL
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
}`,Zy=`#define NORMAL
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
}`,Jy=`#define PHONG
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
}`,$y=`#define PHONG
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
}`,Ky=`#define STANDARD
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
}`,jy=`#define STANDARD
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
}`,Qy=`#define TOON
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
}`,ev=`#define TOON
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
}`,tv=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 color;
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
}`,rv=`uniform float rotation;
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
}`,ov=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:C0,alphahash_pars_fragment:R0,alphamap_fragment:I0,alphamap_pars_fragment:P0,alphatest_fragment:L0,alphatest_pars_fragment:D0,aomap_fragment:U0,aomap_pars_fragment:N0,batching_pars_vertex:F0,batching_vertex:O0,begin_vertex:k0,beginnormal_vertex:B0,bsdfs:z0,iridescence_fragment:V0,bumpmap_pars_fragment:H0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:q0,color_fragment:Y0,color_pars_fragment:Z0,color_pars_vertex:J0,color_vertex:$0,common:K0,cube_uv_reflection_fragment:j0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:ex,displacementmap_vertex:tx,emissivemap_fragment:nx,emissivemap_pars_fragment:ix,colorspace_fragment:sx,colorspace_pars_fragment:rx,envmap_fragment:ox,envmap_common_pars_fragment:ax,envmap_pars_fragment:cx,envmap_pars_vertex:lx,envmap_physical_pars_fragment:_x,envmap_vertex:hx,fog_vertex:ux,fog_pars_vertex:dx,fog_fragment:fx,fog_pars_fragment:px,gradientmap_pars_fragment:mx,lightmap_pars_fragment:gx,lights_lambert_fragment:xx,lights_lambert_pars_fragment:yx,lights_pars_begin:vx,lights_toon_fragment:bx,lights_toon_pars_fragment:Mx,lights_phong_fragment:Sx,lights_phong_pars_fragment:wx,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ex,lights_fragment_begin:Ax,lights_fragment_maps:Cx,lights_fragment_end:Rx,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Lx,logdepthbuf_vertex:Dx,map_fragment:Ux,map_pars_fragment:Nx,map_particle_fragment:Fx,map_particle_pars_fragment:Ox,metalnessmap_fragment:kx,metalnessmap_pars_fragment:Bx,morphinstance_vertex:zx,morphcolor_vertex:Vx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Wx,normal_fragment_begin:Xx,normal_fragment_maps:qx,normal_pars_fragment:Yx,normal_pars_vertex:Zx,normal_vertex:Jx,normalmap_pars_fragment:$x,clearcoat_normal_fragment_begin:Kx,clearcoat_normal_fragment_maps:jx,clearcoat_pars_fragment:Qx,iridescence_pars_fragment:ey,opaque_fragment:ty,packing:ny,premultiplied_alpha_fragment:iy,project_vertex:sy,dithering_fragment:ry,dithering_pars_fragment:oy,roughnessmap_fragment:ay,roughnessmap_pars_fragment:cy,shadowmap_pars_fragment:ly,shadowmap_pars_vertex:hy,shadowmap_vertex:uy,shadowmask_pars_fragment:dy,skinbase_vertex:fy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:gy,specularmap_fragment:xy,specularmap_pars_fragment:yy,tonemapping_fragment:vy,tonemapping_pars_fragment:_y,transmission_fragment:by,transmission_pars_fragment:My,uv_pars_fragment:Sy,uv_pars_vertex:wy,uv_vertex:Ty,worldpos_vertex:Ey,background_vert:Ay,background_frag:Cy,backgroundCube_vert:Ry,backgroundCube_frag:Iy,cube_vert:Py,cube_frag:Ly,depth_vert:Dy,depth_frag:Uy,distanceRGBA_vert:Ny,distanceRGBA_frag:Fy,equirect_vert:Oy,equirect_frag:ky,linedashed_vert:By,linedashed_frag:zy,meshbasic_vert:Vy,meshbasic_frag:Hy,meshlambert_vert:Gy,meshlambert_frag:Wy,meshmatcap_vert:Xy,meshmatcap_frag:qy,meshnormal_vert:Yy,meshnormal_frag:Zy,meshphong_vert:Jy,meshphong_frag:$y,meshphysical_vert:Ky,meshphysical_frag:jy,meshtoon_vert:Qy,meshtoon_frag:ev,points_vert:tv,points_frag:nv,shadow_vert:iv,shadow_frag:sv,sprite_vert:rv,sprite_frag:ov},me={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ui={basic:{uniforms:$t([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:$t([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new tt(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:$t([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:$t([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:$t([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new tt(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:$t([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:$t([me.points,me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:$t([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:$t([me.common,me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:$t([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:$t([me.sprite,me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:$t([me.common,me.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:$t([me.lights,me.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};ui.physical={uniforms:$t([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var tl={r:0,b:0,g:0},Fs=new ci,av=new ht;function cv(n,e,t,i,s,r,o){let a=new tt(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function x(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function g(v){let y=!1,w=x(v);w===null?f(a,c):w&&w.isColor&&(f(w,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,y){let w=x(y);w&&(w.isCubeTexture||w.mapping===No)?(h===void 0&&(h=new mt(new _r(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:Ns(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fs.copy(y.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(Fs)),h.material.toneMapped=it.getTransfer(w.colorSpace)!==ut,(u!==w||d!==w.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,m=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new mt(new An(2,2),new st({name:"BackgroundMaterial",uniforms:Ns(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=it.getTransfer(w.colorSpace)!==ut,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,y){v.getRGB(tl,zh(n)),i.buffers.color.setClear(tl.r,tl.g,tl.b,y,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:g,addToRenderList:p,dispose:S}}function lv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(_,C,D,F,z){let N=!1,O=u(F,D,C);r!==O&&(r=O,l(r.object)),N=m(_,F,D,z),N&&x(_,F,D,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(_,C,D,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,C,D){let F=D.wireframe===!0,z=i[_.id];z===void 0&&(z={},i[_.id]=z);let N=z[C.id];N===void 0&&(N={},z[C.id]=N);let O=N[F];return O===void 0&&(O=d(c()),N[F]=O),O}function d(_){let C=[],D=[],F=[];for(let z=0;z<t;z++)C[z]=0,D[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:F,object:_,attributes:{},index:null}}function m(_,C,D,F){let z=r.attributes,N=C.attributes,O=0,L=D.getAttributes();for(let U in L)if(L[U].location>=0){let Y=z[U],te=N[U];if(te===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(te=_.instanceColor)),Y===void 0||Y.attribute!==te||te&&Y.data!==te.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function x(_,C,D,F){let z={},N=C.attributes,O=0,L=D.getAttributes();for(let U in L)if(L[U].location>=0){let Y=N[U];Y===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(Y=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(Y=_.instanceColor));let te={};te.attribute=Y,Y&&Y.data&&(te.data=Y.data),z[U]=te,O++}r.attributes=z,r.attributesNum=O,r.index=F}function g(){let _=r.newAttributes;for(let C=0,D=_.length;C<D;C++)_[C]=0}function p(_){f(_,0)}function f(_,C){let D=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;D[_]=1,F[_]===0&&(n.enableVertexAttribArray(_),F[_]=1),z[_]!==C&&(n.vertexAttribDivisor(_,C),z[_]=C)}function S(){let _=r.newAttributes,C=r.enabledAttributes;for(let D=0,F=C.length;D<F;D++)C[D]!==_[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function v(_,C,D,F,z,N,O){O===!0?n.vertexAttribIPointer(_,C,D,z,N):n.vertexAttribPointer(_,C,D,F,z,N)}function y(_,C,D,F){g();let z=F.attributes,N=D.getAttributes(),O=C.defaultAttributeValues;for(let L in N){let U=N[L];if(U.location>=0){let W=z[L];if(W===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),W!==void 0){let Y=W.normalized,te=W.itemSize,se=e.get(W);if(se===void 0)continue;let oe=se.buffer,Re=se.type,we=se.bytesPerElement,B=Re===n.INT||Re===n.UNSIGNED_INT||W.gpuType===_c;if(W.isInterleavedBufferAttribute){let q=W.data,ee=q.stride,ge=W.offset;if(q.isInstancedInterleavedBuffer){for(let J=0;J<U.locationSize;J++)f(U.location+J,q.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let J=0;J<U.locationSize;J++)p(U.location+J);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let J=0;J<U.locationSize;J++)v(U.location+J,te/U.locationSize,Re,Y,ee*we,(ge+te/U.locationSize*J)*we,B)}else{if(W.isInstancedBufferAttribute){for(let q=0;q<U.locationSize;q++)f(U.location+q,W.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let q=0;q<U.locationSize;q++)p(U.location+q);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let q=0;q<U.locationSize;q++)v(U.location+q,te/U.locationSize,Re,Y,te*we,te/U.locationSize*q*we,B)}}else if(O!==void 0){let Y=O[L];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(U.location,Y);break;case 3:n.vertexAttrib3fv(U.location,Y);break;case 4:n.vertexAttrib4fv(U.location,Y);break;default:n.vertexAttrib1fv(U.location,Y)}}}}S()}function w(){R();for(let _ in i){let C=i[_];for(let D in C){let F=C[D];for(let z in F)h(F[z].object),delete F[z];delete C[D]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;let C=i[_.id];for(let D in C){let F=C[D];for(let z in F)h(F[z].object),delete F[z];delete C[D]}delete i[_.id]}function E(_){for(let C in i){let D=i[C];if(D[_.id]===void 0)continue;let F=D[_.id];for(let z in F)h(F[z].object),delete F[z];delete D[_.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:p,disableUnusedAttributes:S}}function hv(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x];t.update(m,i,1)}function c(l,h,u,d){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function uv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==kn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==hi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Qn&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function dv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new oi,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let x=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let S=r?0:i,v=S*4,y=f.clippingState||null;c.value=y,y=h(x,d,v,m);for(let w=0;w!==v;++w)y[w]=t[w];f.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,m,x){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,x!==!0||p===null){let f=m+g*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let v=0,y=m;v!==g;++v,y+=4)o.copy(u[v]).applyMatrix4(S,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function fv(n){let e=new WeakMap;function t(o,a){return a===xc?o.mapping=Ds:a===yc&&(o.mapping=Us),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===xc||a===yc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ja(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Pr=4,Ef=[.125,.215,.35,.446,.526,.582],Bs=20,Xh=new Li,Af=new tt,qh=null,Yh=0,Zh=0,Jh=!1,ks=(1+Math.sqrt(5))/2,Ir=1/ks,Cf=[new G(-ks,Ir,0),new G(ks,Ir,0),new G(-Ir,0,ks),new G(Ir,0,ks),new G(0,ks,-Ir),new G(0,ks,Ir),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],pv=new G,sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=pv}=r;qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Zh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qh,Yh,Zh),this._renderer.xr.enabled=Jh,e.scissorTest=!1,nl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Zh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Tr,format:kn,colorSpace:Cs,depthBuffer:!1},s=Rf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mv(r)),this._blurMaterial=gv(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Xh)}_sceneToCubeUV(e,t,i,s,r){let c=new dn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(Af),u.toneMapping=Ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Rs({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),p=new mt(new _r,g),f=!1,S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,f=!0):(g.color.copy(Af),f=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;nl(s,y*w,v>2?w:0,w,w),u.setRenderTarget(s),f&&u.render(p,c),u.render(e,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ds||e.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;nl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Xh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cf[(s-r-1)%Cf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new mt(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Bs-1),g=r/x,p=isFinite(r)?1+Math.floor(h*g):Bs;p>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Bs}`);let f=[],S=0;for(let E=0;E<Bs;++E){let R=E/g,b=Math.exp(-R*R/2);f.push(b),E===0?S+=b:E<p&&(S+=2*b)}for(let E=0;E<f.length;E++)f[E]=f[E]/S;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-i;let y=this._sizeLods[s],w=3*y*(s>v-Pr?s-v+Pr:0),T=4*(this._cubeSize-y);nl(t,w,T,3*y,2*y),c.setRenderTarget(t),c.render(u,Xh)}};function mv(n){let e=[],t=[],i=[],s=n,r=n-Pr+1+Ef.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Pr?c=Ef[o-n+Pr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,x=6,g=3,p=2,f=1,S=new Float32Array(g*x*m),v=new Float32Array(p*x*m),y=new Float32Array(f*x*m);for(let T=0;T<m;T++){let E=T%3*2/3-1,R=T>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];S.set(b,g*x*T),v.set(d,p*x*T);let _=[T,T,T,T,T,T];y.set(_,f*x*T)}let w=new kt;w.setAttribute("position",new qt(S,g)),w.setAttribute("uv",new qt(v,p)),w.setAttribute("faceIndex",new qt(y,f)),e.push(w),s>Pr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Rf(n,e,t){let i=new On(n,e,t);return i.texture.mapping=No,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function gv(n,e,t){let i=new Float32Array(Bs),s=new G(0,1,0);return new st({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function If(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Pf(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function ru(){return`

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
	`}function xv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===xc||c===yc,h=c===Ds||c===Us;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new sl(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new sl(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function yv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&yr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vv(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function l(u){let d=[],m=u.index,x=u.attributes.position,g=0;if(m!==null){let S=m.array;g=m.version;for(let v=0,y=S.length;v<y;v+=3){let w=S[v+0],T=S[v+1],E=S[v+2];d.push(w,T,T,E,E,w)}}else if(x!==void 0){let S=x.array;g=x.version;for(let v=0,y=S.length/3-1;v<y;v+=3){let w=v+0,T=v+1,E=v+2;d.push(w,T,T,E,E,w)}}else return;let p=new(Bh(d)?vo:yo)(d,1);p.version=g;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function _v(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){n.drawElements(i,m,r,d*o),t.update(m,i,1)}function l(d,m,x){x!==0&&(n.drawElementsInstanced(i,m,r,d*o,x),t.update(m,i,x))}function h(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,x);let p=0;for(let f=0;f<x;f++)p+=m[f];t.update(p,i,1)}function u(d,m,x,g){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)l(d[f]/o,m[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,g,0,x);let f=0;for(let S=0;S<x;S++)f+=m[S]*g[S];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Mv(n,e,t){let i=new WeakMap,s=new ct;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*w*4*u),E=new mo(T,y,w,u);E.type=Qn,E.needsUpdate=!0;let R=v*4;for(let _=0;_<u;_++){let C=p[_],D=f[_],F=S[_],z=y*w*4*_;for(let N=0;N<C.count;N++){let O=N*R;m===!0&&(s.fromBufferAttribute(C,N),T[z+O+0]=s.x,T[z+O+1]=s.y,T[z+O+2]=s.z,T[z+O+3]=0),x===!0&&(s.fromBufferAttribute(D,N),T[z+O+4]=s.x,T[z+O+5]=s.y,T[z+O+6]=s.z,T[z+O+7]=0),g===!0&&(s.fromBufferAttribute(F,N),T[z+O+8]=s.x,T[z+O+9]=s.y,T[z+O+10]=s.z,T[z+O+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Ze(y,w)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];let x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Sv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var $f=new nn,Lf=new So(1,1),Kf=new mo,jf=new Ya,Qf=new bo,Df=[],Uf=[],Nf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function Dr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ol(n,e){let t=Uf[e];t===void 0&&(t=new Int32Array(e),Uf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function wv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function Cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;Of.set(i),n.uniformMatrix2fv(this.addr,!1,Of),zt(t,i)}}function Rv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;Ff.set(i),n.uniformMatrix3fv(this.addr,!1,Ff),zt(t,i)}}function Iv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;Nf.set(i),n.uniformMatrix4fv(this.addr,!1,Nf),zt(t,i)}}function Pv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function Nv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function Bv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Lf.compareFunction=Nh,r=Lf):r=$f,t.setTexture2D(e||r,s)}function zv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||jf,s)}function Vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Qf,s)}function Hv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Kf,s)}function Gv(n){switch(n){case 5126:return wv;case 35664:return Tv;case 35665:return Ev;case 35666:return Av;case 35674:return Cv;case 35675:return Rv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Uv;case 5125:return Nv;case 36294:return Fv;case 36295:return Ov;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Wv(n,e){n.uniform1fv(this.addr,e)}function Xv(n,e){let t=Dr(e,this.size,2);n.uniform2fv(this.addr,t)}function qv(n,e){let t=Dr(e,this.size,3);n.uniform3fv(this.addr,t)}function Yv(n,e){let t=Dr(e,this.size,4);n.uniform4fv(this.addr,t)}function Zv(n,e){let t=Dr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jv(n,e){let t=Dr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $v(n,e){let t=Dr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Kv(n,e){n.uniform1iv(this.addr,e)}function jv(n,e){n.uniform2iv(this.addr,e)}function Qv(n,e){n.uniform3iv(this.addr,e)}function e_(n,e){n.uniform4iv(this.addr,e)}function t_(n,e){n.uniform1uiv(this.addr,e)}function n_(n,e){n.uniform2uiv(this.addr,e)}function i_(n,e){n.uniform3uiv(this.addr,e)}function s_(n,e){n.uniform4uiv(this.addr,e)}function r_(n,e,t){let i=this.cache,s=e.length,r=ol(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||$f,r[o])}function o_(n,e,t){let i=this.cache,s=e.length,r=ol(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||jf,r[o])}function a_(n,e,t){let i=this.cache,s=e.length,r=ol(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Qf,r[o])}function c_(n,e,t){let i=this.cache,s=e.length,r=ol(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Kf,r[o])}function l_(n){switch(n){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return Zv;case 35675:return Jv;case 35676:return $v;case 5124:case 35670:return Kv;case 35667:case 35671:return jv;case 35668:case 35672:return Qv;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return c_}}var Kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gv(t.type)}},jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l_(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},$h=/(\w+)(\])?(\[|\.)?/g;function kf(n,e){n.seq.push(e),n.map[e.id]=e}function h_(n,e,t){let i=n.name,s=i.length;for($h.lastIndex=0;;){let r=$h.exec(i),o=$h.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kf(t,l===void 0?new Kh(a,n,e):new jh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Qh(a),kf(t,u)),t=u}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);h_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Bf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var u_=37297,d_=0;function f_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var zf=new We;function p_(n){it._getMatrix(zf,it.workingColorSpace,n);let e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case fo:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+f_(n.getShaderSource(e),a)}else return r}function m_(n,e){let t=p_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function g_(n,e){let t;switch(e){case Kd:t="Linear";break;case jd:t="Reinhard";break;case Qd:t="Cineon";break;case ef:t="ACESFilmic";break;case nf:t="AgX";break;case sf:t="Neutral";break;case tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new G;function x_(){it.getLuminanceCoefficients(il);let n=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function v_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function __(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Vo(n){return n!==""}function Hf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(n){return n.replace(b_,S_)}var M_=new Map;function S_(n,e){let t=qe[e];if(t===void 0){let i=M_.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return eu(t)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(n){return n.replace(w_,T_)}function T_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function E_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Id?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function A_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(e="ENVMAP_MODE_REFRACTION"),e}function R_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eh:e="ENVMAP_BLENDING_MULTIPLY";break;case Jd:e="ENVMAP_BLENDING_MIX";break;case $d:e="ENVMAP_BLENDING_ADD";break}return e}function I_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function P_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=E_(t),l=A_(t),h=C_(t),u=R_(t),d=I_(t),m=y_(t),x=v_(r),g=s.createProgram(),p,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Vo).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Vo).join(`
`),f.length>0&&(f+=`
`)):(p=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),f=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?qe.tonemapping_pars_fragment:"",t.toneMapping!==Ui?g_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,m_("linearToOutputTexel",t.outputColorSpace),x_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),o=eu(o),o=Hf(o,t),o=Gf(o,t),a=eu(a),a=Hf(a,t),a=Gf(a,t),o=Wf(o),a=Wf(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=S+p+o,y=S+f+a,w=Bf(s,s.VERTEX_SHADER,v),T=Bf(s,s.FRAGMENT_SHADER,y);s.attachShader(g,w),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(T)||"",N=D.trim(),O=F.trim(),L=z.trim(),U=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,T);else{let Y=Vf(s,w,"vertex"),te=Vf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+Y+`
`+te)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||L==="")&&(W=!1);W&&(C.diagnostics={runnable:U,programLog:N,vertexShader:{log:O,prefix:p},fragmentShader:{log:L,prefix:f}})}s.deleteShader(w),s.deleteShader(T),R=new Lr(s,g),b=__(s,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(g,u_)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var L_=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new nu(e),t.set(e,i)),i}},nu=class{constructor(e){this.id=L_++,this.code=e,this.usedTimes=0}};function D_(n,e,t,i,s,r,o){let a=new xo,c=new tu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,_,C,D,F){let z=D.fog,N=F.geometry,O=b.isMeshStandardMaterial?D.environment:null,L=(b.isMeshStandardMaterial?t:e).get(b.envMap||O),U=L&&L.mapping===No?L.image.height:null,W=x[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let Y=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,te=Y!==void 0?Y.length:0,se=0;N.morphAttributes.position!==void 0&&(se=1),N.morphAttributes.normal!==void 0&&(se=2),N.morphAttributes.color!==void 0&&(se=3);let oe,Re,we,B;if(W){let lt=ui[W];oe=lt.vertexShader,Re=lt.fragmentShader}else oe=b.vertexShader,Re=b.fragmentShader,c.update(b),we=c.getVertexShaderID(b),B=c.getFragmentShaderID(b);let q=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),ge=F.isInstancedMesh===!0,J=F.isBatchedMesh===!0,ye=!!b.map,ze=!!b.matcap,P=!!L,Ue=!!b.aoMap,Ee=!!b.lightMap,be=!!b.bumpMap,xe=!!b.normalMap,Ke=!!b.displacementMap,j=!!b.emissiveMap,fe=!!b.metalnessMap,Be=!!b.roughnessMap,Fe=b.anisotropy>0,I=b.clearcoat>0,M=b.dispersion>0,X=b.iridescence>0,Q=b.sheen>0,ie=b.transmission>0,K=Fe&&!!b.anisotropyMap,Le=I&&!!b.clearcoatMap,ue=I&&!!b.clearcoatNormalMap,Ae=I&&!!b.clearcoatRoughnessMap,Pe=X&&!!b.iridescenceMap,ce=X&&!!b.iridescenceThicknessMap,pe=Q&&!!b.sheenColorMap,Oe=Q&&!!b.sheenRoughnessMap,De=!!b.specularMap,ve=!!b.specularColorMap,Xe=!!b.specularIntensityMap,k=ie&&!!b.transmissionMap,he=ie&&!!b.thicknessMap,de=!!b.gradientMap,Te=!!b.alphaMap,ae=b.alphaTest>0,ne=!!b.alphaHash,Ie=!!b.extensions,Ge=Ui;b.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let vt={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:oe,fragmentShader:Re,defines:b.defines,customVertexShaderID:we,customFragmentShaderID:B,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:J,batchingColor:J&&F._colorsTexture!==null,instancing:ge,instancingColor:ge&&F.instanceColor!==null,instancingMorph:ge&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Cs,alphaToCoverage:!!b.alphaToCoverage,map:ye,matcap:ze,envMap:P,envMapMode:P&&L.mapping,envMapCubeUVHeight:U,aoMap:Ue,lightMap:Ee,bumpMap:be,normalMap:xe,displacementMap:d&&Ke,emissiveMap:j,normalMapObjectSpace:xe&&b.normalMapType===lf,normalMapTangentSpace:xe&&b.normalMapType===cf,metalnessMap:fe,roughnessMap:Be,anisotropy:Fe,anisotropyMap:K,clearcoat:I,clearcoatMap:Le,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ae,dispersion:M,iridescence:X,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:Q,sheenColorMap:pe,sheenRoughnessMap:Oe,specularMap:De,specularColorMap:ve,specularIntensityMap:Xe,transmission:ie,transmissionMap:k,thicknessMap:he,gradientMap:de,opaque:b.transparent===!1&&b.blending===Es&&b.alphaToCoverage===!1,alphaMap:Te,alphaTest:ae,alphaHash:ne,combine:b.combine,mapUv:ye&&g(b.map.channel),aoMapUv:Ue&&g(b.aoMap.channel),lightMapUv:Ee&&g(b.lightMap.channel),bumpMapUv:be&&g(b.bumpMap.channel),normalMapUv:xe&&g(b.normalMap.channel),displacementMapUv:Ke&&g(b.displacementMap.channel),emissiveMapUv:j&&g(b.emissiveMap.channel),metalnessMapUv:fe&&g(b.metalnessMap.channel),roughnessMapUv:Be&&g(b.roughnessMap.channel),anisotropyMapUv:K&&g(b.anisotropyMap.channel),clearcoatMapUv:Le&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(b.sheenRoughnessMap.channel),specularMapUv:De&&g(b.specularMap.channel),specularColorMapUv:ve&&g(b.specularColorMap.channel),specularIntensityMapUv:Xe&&g(b.specularIntensityMap.channel),transmissionMapUv:k&&g(b.transmissionMap.channel),thicknessMapUv:he&&g(b.thicknessMap.channel),alphaMapUv:Te&&g(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xe||Fe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(ye||Te),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:F.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:se,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:ye&&b.map.isVideoTexture===!0&&it.getTransfer(b.map.colorSpace)===ut,decodeVideoTextureEmissive:j&&b.emissiveMap.isVideoTexture===!0&&it.getTransfer(b.emissiveMap.colorSpace)===ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===It,flipSided:b.side===sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function f(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)_.push(C),_.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(S(_,b),v(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function S(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function v(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=x[b.type],C;if(_){let D=ui[_];C=_f.clone(D.uniforms)}else C=b.uniforms;return C}function w(b,_){let C;for(let D=0,F=h.length;D<F;D++){let z=h[D];if(z.cacheKey===_){C=z,++C.usedTimes;break}}return C===void 0&&(C=new P_(n,_,b,r),h.push(C)),C}function T(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:R}}function U_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function N_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,m,x,g,p){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=p),e++,f}function a(u,d,m,x,g,p){let f=o(u,d,m,x,g,p);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):t.push(f)}function c(u,d,m,x,g,p){let f=o(u,d,m,x,g,p);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||N_),i.length>1&&i.sort(d||qf),s.length>1&&s.sort(d||qf)}function h(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function F_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Yf,n.set(i,[o])):s>=r.length?(o=new Yf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function O_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new tt};break;case"SpotLight":t={position:new G,direction:new G,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function k_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var B_=0;function z_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function V_(n){let e=new O_,t=k_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let s=new G,r=new ht,o=new ht;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,x=0,g=0,p=0,f=0,S=0,v=0,y=0,w=0,T=0,E=0;l.sort(z_);for(let b=0,_=l.length;b<_;b++){let C=l[b],D=C.color,F=C.intensity,z=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*F,u+=D.g*F,d+=D.b*F;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],F);E++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let L=C.shadow,U=t.get(C);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.directionalShadow[m]=U,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=C.shadow.matrix,S++}i.directional[m]=O,m++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(D).multiplyScalar(F),O.distance=z,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[g]=O;let L=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,L.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[g]=L.matrix,C.castShadow){let U=t.get(C);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.spotShadow[g]=U,i.spotShadowMap[g]=N,y++}g++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(D).multiplyScalar(F),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=O,p++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let L=C.shadow,U=t.get(C);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,i.pointShadow[x]=U,i.pointShadowMap[x]=N,i.pointShadowMatrix[x]=C.shadow.matrix,v++}i.point[x]=O,x++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(F),O.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[f]=O,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==m||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==f||R.numDirectionalShadows!==S||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,R.directionalLength=m,R.pointLength=x,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=f,R.numDirectionalShadows=S,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=E,i.version=B_++)}function c(l,h){let u=0,d=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let v=l[f];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(v.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function Zf(n){let e=new V_(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function H_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zf(n),e.set(s,[a])):r>=o.length?(a=new Zf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`;function X_(n,e,t){let i=new Mo,s=new Ze,r=new Ze,o=new ct,a=new ja({depthPacking:af}),c=new Qa,l={},h=t.maxTextureSize,u={[Ai]:sn,[sn]:Ai,[It]:It},d=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:G_,fragmentShader:W_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new kt;x.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new mt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let f=this.type;this.render=function(T,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let b=n.getRenderTarget(),_=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Di),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=f!==li&&this.type===li,z=f===li&&this.type!==li;for(let N=0,O=T.length;N<O;N++){let L=T[N],U=L.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let W=U.getFrameExtents();if(s.multiply(W),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,U.mapSize.y=r.y)),U.map===null||F===!0||z===!0){let te=this.type!==li?{minFilter:fn,magFilter:fn}:{};U.map!==null&&U.map.dispose(),U.map=new On(s.x,s.y,te),U.map.texture.name=L.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let Y=U.getViewportCount();for(let te=0;te<Y;te++){let se=U.getViewport(te);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),D.viewport(o),U.updateMatrices(L,te),i=U.getFrustum(),y(E,R,U.camera,L,this.type)}U.isPointLightShadow!==!0&&this.type===li&&S(U,R),U.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(b,_,C)};function S(T,E){let R=e.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new On(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,R,d,g,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,R,m,g,null)}function v(T,E,R,b){let _=null,C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)_=C;else if(_=R.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=_.uuid,F=E.uuid,z=l[D];z===void 0&&(z={},l[D]=z);let N=z[F];N===void 0&&(N=_.clone(),z[F]=N,E.addEventListener("dispose",w)),_=N}if(_.visible=E.visible,_.wireframe=E.wireframe,b===li?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=n.properties.get(_);D.light=R}return _}function y(T,E,R,b,_){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===li)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let F=e.update(T),z=T.material;if(Array.isArray(z)){let N=F.groups;for(let O=0,L=N.length;O<L;O++){let U=N[O],W=z[U.materialIndex];if(W&&W.visible){let Y=v(T,W,b,_);T.onBeforeShadow(n,T,E,R,F,Y,U),n.renderBufferDirect(R,null,F,Y,T,U),T.onAfterShadow(n,T,E,R,F,Y,U)}}}else if(z.visible){let N=v(T,z,b,_);T.onBeforeShadow(n,T,E,R,F,N,null),n.renderBufferDirect(R,null,F,N,T,null),T.onAfterShadow(n,T,E,R,F,N,null)}}let D=T.children;for(let F=0,z=D.length;F<z;F++)y(D[F],E,R,b,_)}function w(T){T.target.removeEventListener("dispose",w);for(let R in l){let b=l[R],_=T.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var q_={[hc]:uc,[dc]:mc,[fc]:gc,[As]:pc,[uc]:hc,[mc]:dc,[gc]:fc,[pc]:As};function Y_(n,e){function t(){let k=!1,he=new ct,de=null,Te=new ct(0,0,0,0);return{setMask:function(ae){de!==ae&&!k&&(n.colorMask(ae,ae,ae,ae),de=ae)},setLocked:function(ae){k=ae},setClear:function(ae,ne,Ie,Ge,vt){vt===!0&&(ae*=Ge,ne*=Ge,Ie*=Ge),he.set(ae,ne,Ie,Ge),Te.equals(he)===!1&&(n.clearColor(ae,ne,Ie,Ge),Te.copy(he))},reset:function(){k=!1,de=null,Te.set(-1,0,0,0)}}}function i(){let k=!1,he=!1,de=null,Te=null,ae=null;return{setReversed:function(ne){if(he!==ne){let Ie=e.get("EXT_clip_control");ne?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),he=ne;let Ge=ae;ae=null,this.setClear(Ge)}},getReversed:function(){return he},setTest:function(ne){ne?q(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(ne){de!==ne&&!k&&(n.depthMask(ne),de=ne)},setFunc:function(ne){if(he&&(ne=q_[ne]),Te!==ne){switch(ne){case hc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case As:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=ne}},setLocked:function(ne){k=ne},setClear:function(ne){ae!==ne&&(he&&(ne=1-ne),n.clearDepth(ne),ae=ne)},reset:function(){k=!1,de=null,Te=null,ae=null,he=!1}}}function s(){let k=!1,he=null,de=null,Te=null,ae=null,ne=null,Ie=null,Ge=null,vt=null;return{setTest:function(lt){k||(lt?q(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(lt){he!==lt&&!k&&(n.stencilMask(lt),he=lt)},setFunc:function(lt,_i,ri){(de!==lt||Te!==_i||ae!==ri)&&(n.stencilFunc(lt,_i,ri),de=lt,Te=_i,ae=ri)},setOp:function(lt,_i,ri){(ne!==lt||Ie!==_i||Ge!==ri)&&(n.stencilOp(lt,_i,ri),ne=lt,Ie=_i,Ge=ri)},setLocked:function(lt){k=lt},setClear:function(lt){vt!==lt&&(n.clearStencil(lt),vt=lt)},reset:function(){k=!1,he=null,de=null,Te=null,ae=null,ne=null,Ie=null,Ge=null,vt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,m=[],x=null,g=!1,p=null,f=null,S=null,v=null,y=null,w=null,T=null,E=new tt(0,0,0),R=0,b=!1,_=null,C=null,D=null,F=null,z=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,L=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=L>=1):U.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=L>=2);let W=null,Y={},te=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),oe=new ct().fromArray(te),Re=new ct().fromArray(se);function we(k,he,de,Te){let ae=new Uint8Array(4),ne=n.createTexture();n.bindTexture(k,ne),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<de;Ie++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(he+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ne}let B={};B[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(As),be(!1),xe(Mh),q(n.CULL_FACE),Ue(Di);function q(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function ee(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ge(k,he){return u[k]!==he?(n.bindFramebuffer(k,he),u[k]=he,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function J(k,he){let de=m,Te=!1;if(k){de=d.get(he),de===void 0&&(de=[],d.set(he,de));let ae=k.textures;if(de.length!==ae.length||de[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Ie=ae.length;ne<Ie;ne++)de[ne]=n.COLOR_ATTACHMENT0+ne;de.length=ae.length,Te=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Te=!0);Te&&n.drawBuffers(de)}function ye(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let ze={[ts]:n.FUNC_ADD,[Ld]:n.FUNC_SUBTRACT,[Dd]:n.FUNC_REVERSE_SUBTRACT};ze[Ud]=n.MIN,ze[Nd]=n.MAX;let P={[Fd]:n.ZERO,[Od]:n.ONE,[kd]:n.SRC_COLOR,[za]:n.SRC_ALPHA,[Wd]:n.SRC_ALPHA_SATURATE,[Hd]:n.DST_COLOR,[zd]:n.DST_ALPHA,[Bd]:n.ONE_MINUS_SRC_COLOR,[Va]:n.ONE_MINUS_SRC_ALPHA,[Gd]:n.ONE_MINUS_DST_COLOR,[Vd]:n.ONE_MINUS_DST_ALPHA,[Xd]:n.CONSTANT_COLOR,[qd]:n.ONE_MINUS_CONSTANT_COLOR,[Yd]:n.CONSTANT_ALPHA,[Zd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ue(k,he,de,Te,ae,ne,Ie,Ge,vt,lt){if(k===Di){g===!0&&(ee(n.BLEND),g=!1);return}if(g===!1&&(q(n.BLEND),g=!0),k!==Pd){if(k!==p||lt!==b){if((f!==ts||y!==ts)&&(n.blendEquation(n.FUNC_ADD),f=ts,y=ts),lt)switch(k){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,v=null,w=null,T=null,E.set(0,0,0),R=0,p=k,b=lt}return}ae=ae||he,ne=ne||de,Ie=Ie||Te,(he!==f||ae!==y)&&(n.blendEquationSeparate(ze[he],ze[ae]),f=he,y=ae),(de!==S||Te!==v||ne!==w||Ie!==T)&&(n.blendFuncSeparate(P[de],P[Te],P[ne],P[Ie]),S=de,v=Te,w=ne,T=Ie),(Ge.equals(E)===!1||vt!==R)&&(n.blendColor(Ge.r,Ge.g,Ge.b,vt),E.copy(Ge),R=vt),p=k,b=!1}function Ee(k,he){k.side===It?ee(n.CULL_FACE):q(n.CULL_FACE);let de=k.side===sn;he&&(de=!de),be(de),k.blending===Es&&k.transparent===!1?Ue(Di):Ue(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Te=k.stencilWrite;a.setTest(Te),Te&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),j(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(k){_!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),_=k)}function xe(k){k!==Cd?(q(n.CULL_FACE),k!==C&&(k===Mh?n.cullFace(n.BACK):k===Rd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),C=k}function Ke(k){k!==D&&(O&&n.lineWidth(k),D=k)}function j(k,he,de){k?(q(n.POLYGON_OFFSET_FILL),(F!==he||z!==de)&&(n.polygonOffset(he,de),F=he,z=de)):ee(n.POLYGON_OFFSET_FILL)}function fe(k){k?q(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function Be(k){k===void 0&&(k=n.TEXTURE0+N-1),W!==k&&(n.activeTexture(k),W=k)}function Fe(k,he,de){de===void 0&&(W===null?de=n.TEXTURE0+N-1:de=W);let Te=Y[de];Te===void 0&&(Te={type:void 0,texture:void 0},Y[de]=Te),(Te.type!==k||Te.texture!==he)&&(W!==de&&(n.activeTexture(de),W=de),n.bindTexture(k,he||B[k]),Te.type=k,Te.texture=he)}function I(){let k=Y[W];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(k){oe.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),oe.copy(k))}function Oe(k){Re.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Re.copy(k))}function De(k,he){let de=l.get(he);de===void 0&&(de=new WeakMap,l.set(he,de));let Te=de.get(k);Te===void 0&&(Te=n.getUniformBlockIndex(he,k.name),de.set(k,Te))}function ve(k,he){let Te=l.get(he).get(k);c.get(he)!==Te&&(n.uniformBlockBinding(he,Te,k.__bindingPointIndex),c.set(he,Te))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},W=null,Y={},u={},d=new WeakMap,m=[],x=null,g=!1,p=null,f=null,S=null,v=null,y=null,w=null,T=null,E=new tt(0,0,0),R=0,b=!1,_=null,C=null,D=null,F=null,z=null,oe.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ee,bindFramebuffer:ge,drawBuffers:J,useProgram:ye,setBlending:Ue,setMaterial:Ee,setFlipSided:be,setCullFace:xe,setLineWidth:Ke,setPolygonOffset:j,setScissorTest:fe,activeTexture:Be,bindTexture:Fe,unbindTexture:I,compressedTexImage2D:M,compressedTexImage3D:X,texImage2D:Pe,texImage3D:ce,updateUBOMapping:De,uniformBlockBinding:ve,texStorage2D:ue,texStorage3D:Ae,texSubImage2D:Q,texSubImage3D:ie,compressedTexSubImage2D:K,compressedTexSubImage3D:Le,scissor:pe,viewport:Oe,reset:Xe}}function Z_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,M){return m?new OffscreenCanvas(I,M):xr("canvas")}function g(I,M,X){let Q=1,ie=Fe(I);if((ie.width>X||ie.height>X)&&(Q=X/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(Q*ie.width),Le=Math.floor(Q*ie.height);u===void 0&&(u=x(K,Le));let ue=M?x(K,Le):u;return ue.width=K,ue.height=Le,ue.getContext("2d").drawImage(I,0,0,K,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Le+")."),ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function p(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,M,X,Q,ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=M;if(M===n.RED&&(X===n.FLOAT&&(K=n.R32F),X===n.HALF_FLOAT&&(K=n.R16F),X===n.UNSIGNED_BYTE&&(K=n.R8)),M===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.R8UI),X===n.UNSIGNED_SHORT&&(K=n.R16UI),X===n.UNSIGNED_INT&&(K=n.R32UI),X===n.BYTE&&(K=n.R8I),X===n.SHORT&&(K=n.R16I),X===n.INT&&(K=n.R32I)),M===n.RG&&(X===n.FLOAT&&(K=n.RG32F),X===n.HALF_FLOAT&&(K=n.RG16F),X===n.UNSIGNED_BYTE&&(K=n.RG8)),M===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RG8UI),X===n.UNSIGNED_SHORT&&(K=n.RG16UI),X===n.UNSIGNED_INT&&(K=n.RG32UI),X===n.BYTE&&(K=n.RG8I),X===n.SHORT&&(K=n.RG16I),X===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGB8UI),X===n.UNSIGNED_SHORT&&(K=n.RGB16UI),X===n.UNSIGNED_INT&&(K=n.RGB32UI),X===n.BYTE&&(K=n.RGB8I),X===n.SHORT&&(K=n.RGB16I),X===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),X===n.UNSIGNED_INT&&(K=n.RGBA32UI),X===n.BYTE&&(K=n.RGBA8I),X===n.SHORT&&(K=n.RGBA16I),X===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let Le=ie?fo:it.getTransfer(Q);X===n.FLOAT&&(K=n.RGBA32F),X===n.HALF_FLOAT&&(K=n.RGBA16F),X===n.UNSIGNED_BYTE&&(K=Le===ut?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(I,M){let X;return I?M===null||M===as||M===Er?X=n.DEPTH24_STENCIL8:M===Qn?X=n.DEPTH32F_STENCIL8:M===wr&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===as||M===Er?X=n.DEPTH_COMPONENT24:M===Qn?X=n.DEPTH_COMPONENT32F:M===wr&&(X=n.DEPTH_COMPONENT16),X}function w(I,M){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==fn&&I.minFilter!==Kn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function T(I){let M=I.target;M.removeEventListener("dispose",T),R(M),M.isVideoTexture&&h.delete(M)}function E(I){let M=I.target;M.removeEventListener("dispose",E),_(M)}function R(I){let M=i.get(I);if(M.__webglInit===void 0)return;let X=I.source,Q=d.get(X);if(Q){let ie=Q[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&b(I),Object.keys(Q).length===0&&d.delete(X)}i.remove(I)}function b(I){let M=i.get(I);n.deleteTexture(M.__webglTexture);let X=I.source,Q=d.get(X);delete Q[M.__cacheKey],o.memory.textures--}function _(I){let M=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ie=0;ie<M.__webglFramebuffer[Q].length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[Q][ie]);else n.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let X=I.textures;for(let Q=0,ie=X.length;Q<ie;Q++){let K=i.get(X[Q]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(X[Q])}i.remove(I)}let C=0;function D(){C=0}function F(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function z(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function N(I,M){let X=i.get(I);if(I.isVideoTexture&&fe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(X,I,M);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+M)}function O(I,M){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){B(X,I,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+M)}function L(I,M){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){B(X,I,M);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+M)}function U(I,M){let X=i.get(I);if(I.version>0&&X.__version!==I.version){q(X,I,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+M)}let W={[Ha]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[Ga]:n.MIRRORED_REPEAT},Y={[fn]:n.NEAREST,[rf]:n.NEAREST_MIPMAP_NEAREST,[Fo]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[vc]:n.LINEAR_MIPMAP_NEAREST,[os]:n.LINEAR_MIPMAP_LINEAR},te={[hf]:n.NEVER,[gf]:n.ALWAYS,[uf]:n.LESS,[Nh]:n.LEQUAL,[df]:n.EQUAL,[mf]:n.GEQUAL,[ff]:n.GREATER,[pf]:n.NOTEQUAL};function se(I,M){if(M.type===Qn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Kn||M.magFilter===vc||M.magFilter===Fo||M.magFilter===os||M.minFilter===Kn||M.minFilter===vc||M.minFilter===Fo||M.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,W[M.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,W[M.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,W[M.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Y[M.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Y[M.minFilter]),M.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===fn||M.minFilter!==Fo&&M.minFilter!==os||M.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function oe(I,M){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",T));let Q=M.source,ie=d.get(Q);ie===void 0&&(ie={},d.set(Q,ie));let K=z(M);if(K!==I.__cacheKey){ie[K]===void 0&&(ie[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ie[K].usedTimes++;let Le=ie[I.__cacheKey];Le!==void 0&&(ie[I.__cacheKey].usedTimes--,Le.usedTimes===0&&b(M)),I.__cacheKey=K,I.__webglTexture=ie[K].texture}return X}function Re(I,M,X){return Math.floor(Math.floor(I/X)/M)}function we(I,M,X,Q){let K=I.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,X,Q,M.data);else{K.sort((ce,pe)=>ce.start-pe.start);let Le=0;for(let ce=1;ce<K.length;ce++){let pe=K[Le],Oe=K[ce],De=pe.start+pe.count,ve=Re(Oe.start,M.width,4),Xe=Re(pe.start,M.width,4);Oe.start<=De+1&&ve===Xe&&Re(Oe.start+Oe.count-1,M.width,4)===ve?pe.count=Math.max(pe.count,Oe.start+Oe.count-pe.start):(++Le,K[Le]=Oe)}K.length=Le+1;let ue=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ce=0,pe=K.length;ce<pe;ce++){let Oe=K[ce],De=Math.floor(Oe.start/4),ve=Math.ceil(Oe.count/4),Xe=De%M.width,k=Math.floor(De/M.width),he=ve,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,Xe,k,he,de,X,Q,M.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function B(I,M,X){let Q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=n.TEXTURE_3D);let ie=oe(I,M),K=M.source;t.bindTexture(Q,I.__webglTexture,n.TEXTURE0+X);let Le=i.get(K);if(K.version!==Le.__version||ie===!0){t.activeTexture(n.TEXTURE0+X);let ue=it.getPrimaries(it.workingColorSpace),Ae=M.colorSpace===Ni?null:it.getPrimaries(M.colorSpace),Pe=M.colorSpace===Ni||ue===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=g(M.image,!1,s.maxTextureSize);ce=Be(M,ce);let pe=r.convert(M.format,M.colorSpace),Oe=r.convert(M.type),De=v(M.internalFormat,pe,Oe,M.colorSpace,M.isVideoTexture);se(Q,M);let ve,Xe=M.mipmaps,k=M.isVideoTexture!==!0,he=Le.__version===void 0||ie===!0,de=K.dataReady,Te=w(M,ce);if(M.isDepthTexture)De=y(M.format===Ar,M.type),he&&(k?t.texStorage2D(n.TEXTURE_2D,1,De,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,De,ce.width,ce.height,0,pe,Oe,null));else if(M.isDataTexture)if(Xe.length>0){k&&he&&t.texStorage2D(n.TEXTURE_2D,Te,De,Xe[0].width,Xe[0].height);for(let ae=0,ne=Xe.length;ae<ne;ae++)ve=Xe[ae],k?de&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ve.width,ve.height,pe,Oe,ve.data):t.texImage2D(n.TEXTURE_2D,ae,De,ve.width,ve.height,0,pe,Oe,ve.data);M.generateMipmaps=!1}else k?(he&&t.texStorage2D(n.TEXTURE_2D,Te,De,ce.width,ce.height),de&&we(M,ce,pe,Oe)):t.texImage2D(n.TEXTURE_2D,0,De,ce.width,ce.height,0,pe,Oe,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){k&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,De,Xe[0].width,Xe[0].height,ce.depth);for(let ae=0,ne=Xe.length;ae<ne;ae++)if(ve=Xe[ae],M.format!==kn)if(pe!==null)if(k){if(de)if(M.layerUpdates.size>0){let Ie=Wh(ve.width,ve.height,M.format,M.type);for(let Ge of M.layerUpdates){let vt=ve.data.subarray(Ge*Ie/ve.data.BYTES_PER_ELEMENT,(Ge+1)*Ie/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Ge,ve.width,ve.height,1,pe,vt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ve.width,ve.height,ce.depth,pe,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,De,ve.width,ve.height,ce.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ve.width,ve.height,ce.depth,pe,Oe,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,De,ve.width,ve.height,ce.depth,0,pe,Oe,ve.data)}else{k&&he&&t.texStorage2D(n.TEXTURE_2D,Te,De,Xe[0].width,Xe[0].height);for(let ae=0,ne=Xe.length;ae<ne;ae++)ve=Xe[ae],M.format!==kn?pe!==null?k?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,ve.width,ve.height,pe,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,De,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?de&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ve.width,ve.height,pe,Oe,ve.data):t.texImage2D(n.TEXTURE_2D,ae,De,ve.width,ve.height,0,pe,Oe,ve.data)}else if(M.isDataArrayTexture)if(k){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,De,ce.width,ce.height,ce.depth),de)if(M.layerUpdates.size>0){let ae=Wh(ce.width,ce.height,M.format,M.type);for(let ne of M.layerUpdates){let Ie=ce.data.subarray(ne*ae/ce.data.BYTES_PER_ELEMENT,(ne+1)*ae/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ce.width,ce.height,1,pe,Oe,Ie)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,pe,Oe,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ce.width,ce.height,ce.depth,0,pe,Oe,ce.data);else if(M.isData3DTexture)k?(he&&t.texStorage3D(n.TEXTURE_3D,Te,De,ce.width,ce.height,ce.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,pe,Oe,ce.data)):t.texImage3D(n.TEXTURE_3D,0,De,ce.width,ce.height,ce.depth,0,pe,Oe,ce.data);else if(M.isFramebufferTexture){if(he)if(k)t.texStorage2D(n.TEXTURE_2D,Te,De,ce.width,ce.height);else{let ae=ce.width,ne=ce.height;for(let Ie=0;Ie<Te;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,De,ae,ne,0,pe,Oe,null),ae>>=1,ne>>=1}}else if(Xe.length>0){if(k&&he){let ae=Fe(Xe[0]);t.texStorage2D(n.TEXTURE_2D,Te,De,ae.width,ae.height)}for(let ae=0,ne=Xe.length;ae<ne;ae++)ve=Xe[ae],k?de&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,pe,Oe,ve):t.texImage2D(n.TEXTURE_2D,ae,De,pe,Oe,ve);M.generateMipmaps=!1}else if(k){if(he){let ae=Fe(ce);t.texStorage2D(n.TEXTURE_2D,Te,De,ae.width,ae.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Oe,ce)}else t.texImage2D(n.TEXTURE_2D,0,De,pe,Oe,ce);p(M)&&f(Q),Le.__version=K.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function q(I,M,X){if(M.image.length!==6)return;let Q=oe(I,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+X);let K=i.get(ie);if(ie.version!==K.__version||Q===!0){t.activeTexture(n.TEXTURE0+X);let Le=it.getPrimaries(it.workingColorSpace),ue=M.colorSpace===Ni?null:it.getPrimaries(M.colorSpace),Ae=M.colorSpace===Ni||Le===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Pe=M.isCompressedTexture||M.image[0].isCompressedTexture,ce=M.image[0]&&M.image[0].isDataTexture,pe=[];for(let ne=0;ne<6;ne++)!Pe&&!ce?pe[ne]=g(M.image[ne],!0,s.maxCubemapSize):pe[ne]=ce?M.image[ne].image:M.image[ne],pe[ne]=Be(M,pe[ne]);let Oe=pe[0],De=r.convert(M.format,M.colorSpace),ve=r.convert(M.type),Xe=v(M.internalFormat,De,ve,M.colorSpace),k=M.isVideoTexture!==!0,he=K.__version===void 0||Q===!0,de=ie.dataReady,Te=w(M,Oe);se(n.TEXTURE_CUBE_MAP,M);let ae;if(Pe){k&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Xe,Oe.width,Oe.height);for(let ne=0;ne<6;ne++){ae=pe[ne].mipmaps;for(let Ie=0;Ie<ae.length;Ie++){let Ge=ae[Ie];M.format!==kn?De!==null?k?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,0,0,Ge.width,Ge.height,De,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,Xe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,0,0,Ge.width,Ge.height,De,ve,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,Xe,Ge.width,Ge.height,0,De,ve,Ge.data)}}}else{if(ae=M.mipmaps,k&&he){ae.length>0&&Te++;let ne=Fe(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Xe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ce){k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,pe[ne].width,pe[ne].height,De,ve,pe[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Xe,pe[ne].width,pe[ne].height,0,De,ve,pe[ne].data);for(let Ie=0;Ie<ae.length;Ie++){let vt=ae[Ie].image[ne].image;k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,0,0,vt.width,vt.height,De,ve,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,Xe,vt.width,vt.height,0,De,ve,vt.data)}}else{k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,De,ve,pe[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Xe,De,ve,pe[ne]);for(let Ie=0;Ie<ae.length;Ie++){let Ge=ae[Ie];k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,0,0,De,ve,Ge.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,Xe,De,ve,Ge.image[ne])}}}p(M)&&f(n.TEXTURE_CUBE_MAP),K.__version=ie.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ee(I,M,X,Q,ie,K){let Le=r.convert(X.format,X.colorSpace),ue=r.convert(X.type),Ae=v(X.internalFormat,Le,ue,X.colorSpace),Pe=i.get(M),ce=i.get(X);if(ce.__renderTarget=M,!Pe.__hasExternalTextures){let pe=Math.max(1,M.width>>K),Oe=Math.max(1,M.height>>K);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,Ae,pe,Oe,M.depth,0,Le,ue,null):t.texImage2D(ie,K,Ae,pe,Oe,0,Le,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),j(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ie,ce.__webglTexture,0,Ke(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ie,ce.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(I,M,X){if(n.bindRenderbuffer(n.RENDERBUFFER,I),M.depthBuffer){let Q=M.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,K=y(M.stencilBuffer,ie),Le=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Ke(M);j(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,K,M.width,M.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,K,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,K,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,I)}else{let Q=M.textures;for(let ie=0;ie<Q.length;ie++){let K=Q[ie],Le=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),Ae=v(K.internalFormat,Le,ue,K.colorSpace),Pe=Ke(M);X&&j(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ae,M.width,M.height):j(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ae,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(I,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),N(M.depthTexture,0);let ie=Q.__webglTexture,K=Ke(M);if(M.depthTexture.format===mr)j(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(M.depthTexture.format===Ar)j(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function ye(I){let M=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=Q}if(I.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Q=I.texture.mipmaps;Q&&Q.length>0?J(M.__webglFramebuffer[0],I):J(M.__webglFramebuffer,I)}else if(X){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=n.createRenderbuffer(),ge(M.__webglDepthbuffer[Q],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}else{let Q=I.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ge(M.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(I,M,X){let Q=i.get(I);M!==void 0&&ee(Q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ye(I)}function P(I){let M=I.texture,X=i.get(I),Q=i.get(M);I.addEventListener("dispose",E);let ie=I.textures,K=I.isWebGLCubeRenderTarget===!0,Le=ie.length>1;if(Le||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=M.version,o.memory.textures++),K){X.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[ue]=[];for(let Ae=0;Ae<M.mipmaps.length;Ae++)X.__webglFramebuffer[ue][Ae]=n.createFramebuffer()}else X.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)X.__webglFramebuffer[ue]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Le)for(let ue=0,Ae=ie.length;ue<Ae;ue++){let Pe=i.get(ie[ue]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&j(I)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ue=0;ue<ie.length;ue++){let Ae=ie[ue];X.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ue]);let Pe=r.convert(Ae.format,Ae.colorSpace),ce=r.convert(Ae.type),pe=v(Ae.internalFormat,Pe,ce,Ae.colorSpace,I.isXRRenderTarget===!0),Oe=Ke(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,pe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,X.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),se(n.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)ee(X.__webglFramebuffer[ue][Ae],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae);else ee(X.__webglFramebuffer[ue],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ue=0,Ae=ie.length;ue<Ae;ue++){let Pe=ie[ue],ce=i.get(Pe),pe=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,ce.__webglTexture),se(pe,Pe),ee(X.__webglFramebuffer,I,Pe,n.COLOR_ATTACHMENT0+ue,pe,0),p(Pe)&&f(pe)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Q.__webglTexture),se(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)ee(X.__webglFramebuffer[Ae],I,M,n.COLOR_ATTACHMENT0,ue,Ae);else ee(X.__webglFramebuffer,I,M,n.COLOR_ATTACHMENT0,ue,0);p(M)&&f(ue),t.unbindTexture()}I.depthBuffer&&ye(I)}function Ue(I){let M=I.textures;for(let X=0,Q=M.length;X<Q;X++){let ie=M[X];if(p(ie)){let K=S(I),Le=i.get(ie).__webglTexture;t.bindTexture(K,Le),f(K),t.unbindTexture()}}}let Ee=[],be=[];function xe(I){if(I.samples>0){if(j(I)===!1){let M=I.textures,X=I.width,Q=I.height,ie=n.COLOR_BUFFER_BIT,K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(I),ue=M.length>1;if(ue)for(let Pe=0;Pe<M.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ae=I.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Pe=0;Pe<M.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let ce=i.get(M[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,X,Q,0,0,X,Q,ie,n.NEAREST),c===!0&&(Ee.length=0,be.length=0,Ee.push(n.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ee.push(K),be.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Pe=0;Pe<M.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let ce=i.get(M[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let M=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ke(I){return Math.min(s.maxSamples,I.samples)}function j(I){let M=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function fe(I){let M=o.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function Be(I,M){let X=I.colorSpace,Q=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Cs&&X!==Ni&&(it.getTransfer(X)===ut?(Q!==kn||ie!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function Fe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=L,this.setTextureCube=U,this.rebindTextures=ze,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=j}function J_(n,e){function t(i,s=Ni){let r,o=it.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return n.BYTE;if(i===Rh)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===_c)return n.INT;if(i===as)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===Tr)return n.HALF_FLOAT;if(i===Lh)return n.ALPHA;if(i===Dh)return n.RGB;if(i===kn)return n.RGBA;if(i===mr)return n.DEPTH_COMPONENT;if(i===Ar)return n.DEPTH_STENCIL;if(i===Sc)return n.RED;if(i===wc)return n.RED_INTEGER;if(i===Uh)return n.RG;if(i===Tc)return n.RG_INTEGER;if(i===Ec)return n.RGBA_INTEGER;if(i===Oo||i===ko||i===Bo||i===zo)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ac||i===Cc||i===Rc||i===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Lc||i===Dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pc||i===Lc)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Uc||i===Nc||i===Fc||i===Oc||i===kc||i===Bc||i===zc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===Jc||i===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zc)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kc||i===jc||i===Qc||i===el)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new st({vertexShader:$_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends Ci{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,x=null,g=typeof XRWebGLBinding<"u",p=new iu,f={},S=t.getContextAttributes(),v=null,y=null,w=[],T=[],E=new Ze,R=null,b=new dn;b.viewport=new ct;let _=new dn;_.viewport=new ct;let C=[b,_],D=new lc,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=w[B];return q===void 0&&(q=new br,w[B]=q),q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=w[B];return q===void 0&&(q=new br,w[B]=q),q.getGripSpace()},this.getHand=function(B){let q=w[B];return q===void 0&&(q=new br,w[B]=q),q.getHandSpace()};function N(B){let q=T.indexOf(B.inputSource);if(q===-1)return;let ee=w[q];ee!==void 0&&(ee.update(B.inputSource,B.frame,l||o),ee.dispatchEvent({type:B.type,data:B.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",L);for(let B=0;B<w.length;B++){let q=T[B];q!==null&&(T[B]=null,w[B].disconnect(q))}F=null,z=null,p.reset();for(let B in f)delete f[B];e.setRenderTarget(v),m=null,d=null,u=null,s=null,y=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",L),S.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ge=null,J=null;S.depth&&(J=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=S.stencil?Ar:mr,ge=S.stencil?Er:as);let ye={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new On(d.textureWidth,d.textureHeight,{format:kn,type:hi,depthTexture:new So(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new On(m.framebufferWidth,m.framebufferHeight,{format:kn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function L(B){for(let q=0;q<B.removed.length;q++){let ee=B.removed[q],ge=T.indexOf(ee);ge>=0&&(T[ge]=null,w[ge].disconnect(ee))}for(let q=0;q<B.added.length;q++){let ee=B.added[q],ge=T.indexOf(ee);if(ge===-1){for(let ye=0;ye<w.length;ye++)if(ye>=T.length){T.push(ee),ge=ye;break}else if(T[ye]===null){T[ye]=ee,ge=ye;break}if(ge===-1)break}let J=w[ge];J&&J.connect(ee)}}let U=new G,W=new G;function Y(B,q,ee){U.setFromMatrixPosition(q.matrixWorld),W.setFromMatrixPosition(ee.matrixWorld);let ge=U.distanceTo(W),J=q.projectionMatrix.elements,ye=ee.projectionMatrix.elements,ze=J[14]/(J[10]-1),P=J[14]/(J[10]+1),Ue=(J[9]+1)/J[5],Ee=(J[9]-1)/J[5],be=(J[8]-1)/J[0],xe=(ye[8]+1)/ye[0],Ke=ze*be,j=ze*xe,fe=ge/(-be+xe),Be=fe*-be;if(q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Be),B.translateZ(fe),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),J[10]===-1)B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Fe=ze+fe,I=P+fe,M=Ke-Be,X=j+(ge-Be),Q=Ue*P/I*Fe,ie=Ee*P/I*Fe;B.projectionMatrix.makePerspective(M,X,Q,ie,Fe,I),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function te(B,q){q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let q=B.near,ee=B.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(ee=p.depthFar)),D.near=_.near=b.near=q,D.far=_.far=b.far=ee,(F!==D.near||z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,z=D.far),D.layers.mask=B.layers.mask|6,b.layers.mask=D.layers.mask&3,_.layers.mask=D.layers.mask&5;let ge=B.parent,J=D.cameras;te(D,ge);for(let ye=0;ye<J.length;ye++)te(J[ye],ge);J.length===2?Y(D,b,_):D.projectionMatrix.copy(b.projectionMatrix),se(B,D,ge)};function se(B,q,ee){ee===null?B.matrix.copy(q.matrixWorld):(B.matrix.copy(ee.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=gr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(B){return f[B]};let oe=null;function Re(B,q){if(h=q.getViewerPose(l||o),x=q,h!==null){let ee=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let ge=!1;ee.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let P=0;P<ee.length;P++){let Ue=ee[P],Ee=null;if(m!==null)Ee=m.getViewport(Ue);else{let xe=u.getViewSubImage(d,Ue);Ee=xe.viewport,P===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let be=C[P];be===void 0&&(be=new dn,be.layers.enable(P),be.viewport=new ct,C[P]=be),be.matrix.fromArray(Ue.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ue.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),P===0&&(D.matrix.copy(be.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(be)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let P=u.getDepthInformation(ee[0]);P&&P.isValid&&P.texture&&p.init(P,s.renderState)}if(J&&J.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<ee.length;P++){let Ue=ee[P].camera;if(Ue){let Ee=f[Ue];Ee||(Ee=new wo,f[Ue]=Ee);let be=u.getCameraImage(Ue);Ee.sourceTexture=be}}}}for(let ee=0;ee<w.length;ee++){let ge=T[ee],J=w[ee];ge!==null&&J!==void 0&&J.update(ge,q,l||o)}oe&&oe(B,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),x=null}let we=new Jf;we.setAnimationLoop(Re),this.setAnimationLoop=function(B){oe=B},this.dispose=function(){}}},Os=new ci,j_=new ht;function Q_(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,zh(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,v,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,y)):f.isMeshMatcapMaterial?(r(p,f),x(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),g(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,S,v):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===sn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===sn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let S=e.get(f),v=S.envMap,y=S.envMapRotation;v&&(p.envMap.value=v,Os.copy(y),Os.x*=-1,Os.y*=-1,Os.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),p.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(Os)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,S,v){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=v*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,S){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let S=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e1(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,v){let y=v.program;i.uniformBlockBinding(S,y)}function l(S,v){let y=s[S.id];y===void 0&&(x(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",p));let w=v.program;i.updateUBOMapping(S,w);let T=e.render.frame;r[S.id]!==T&&(d(S),r[S.id]=T)}function h(S){let v=u();S.__bindingPointIndex=v;let y=n.createBuffer(),w=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let v=s[S.id],y=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,E=y.length;T<E;T++){let R=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,_=R.length;b<_;b++){let C=R[b];if(m(C,T,b,w)===!0){let D=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],z=0;for(let N=0;N<F.length;N++){let O=F[N],L=g(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,D+z,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,z),z+=L.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,v,y,w){let T=S.value,E=v+"_"+y;if(w[E]===void 0)return typeof T=="number"||typeof T=="boolean"?w[E]=T:w[E]=T.clone(),!0;{let R=w[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function x(S){let v=S.uniforms,y=0,w=16;for(let E=0,R=v.length;E<R;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let _=0,C=b.length;_<C;_++){let D=b[_],F=Array.isArray(D.value)?D.value:[D.value];for(let z=0,N=F.length;z<N;z++){let O=F[z],L=g(O),U=y%w,W=U%L.boundary,Y=U+W;y+=W,Y!==0&&w-Y<L.storage&&(y+=w-Y),D.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=L.storage}}}let T=y%w;return T>0&&(y+=w-T),S.__size=y,S.__cache={},this}function g(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function p(S){let v=S.target;v.removeEventListener("dispose",p);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var rl=class{constructor(e={}){let{canvas:t=xf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=new Uint32Array(4),g=new Int32Array(4),p=null,f=null,S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Sn;let T=0,E=0,R=null,b=-1,_=null,C=new ct,D=new ct,F=null,z=new tt(0),N=0,O=t.width,L=t.height,U=1,W=null,Y=null,te=new ct(0,0,O,L),se=new ct(0,0,O,L),oe=!1,Re=new Mo,we=!1,B=!1,q=new ht,ee=new G,ge=new ct,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function ze(){return R===null?U:1}let P=i;function Ue(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ae,!1),P===null){let V="webgl2";if(P=Ue(V,A),P===null)throw Ue(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ee,be,xe,Ke,j,fe,Be,Fe,I,M,X,Q,ie,K,Le,ue,Ae,Pe,ce,pe,Oe,De,ve,Xe;function k(){Ee=new yv(P),Ee.init(),De=new J_(P,Ee),be=new uv(P,Ee,e,De),xe=new Y_(P,Ee),be.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),Ke=new bv(P),j=new U_,fe=new Z_(P,Ee,xe,j,be,De,Ke),Be=new fv(y),Fe=new xv(y),I=new A0(P),ve=new lv(P,I),M=new vv(P,I,Ke,ve),X=new Sv(P,M,I,Ke),ce=new Mv(P,be,fe),ue=new dv(j),Q=new D_(y,Be,Fe,Ee,be,ve,ue),ie=new Q_(y,j),K=new F_,Le=new H_(Ee),Pe=new cv(y,Be,Fe,xe,X,m,c),Ae=new X_(y,X,be),Xe=new e1(P,Ke,be,xe),pe=new hv(P,Ee,Ke),Oe=new _v(P,Ee,Ke),Ke.programs=Q.programs,y.capabilities=be,y.extensions=Ee,y.properties=j,y.renderLists=K,y.shadowMap=Ae,y.state=xe,y.info=Ke}k();let he=new su(y,P);this.xr=he,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=Ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(A){A!==void 0&&(U=A,this.setSize(O,L,!1))},this.getSize=function(A){return A.set(O,L)},this.setSize=function(A,V,Z=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,L=V,t.width=Math.floor(A*U),t.height=Math.floor(V*U),Z===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(O*U,L*U).floor()},this.setDrawingBufferSize=function(A,V,Z){O=A,L=V,U=Z,t.width=Math.floor(A*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(te)},this.setViewport=function(A,V,Z,$){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,V,Z,$),xe.viewport(C.copy(te).multiplyScalar(U).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,V,Z,$){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,V,Z,$),xe.scissor(D.copy(se).multiplyScalar(U).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(A){xe.setScissorTest(oe=A)},this.setOpaqueSort=function(A){W=A},this.setTransparentSort=function(A){Y=A},this.getClearColor=function(A){return A.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,Z=!0){let $=0;if(A){let H=!1;if(R!==null){let le=R.texture.format;H=le===Ec||le===Tc||le===wc}if(H){let le=R.texture.type,_e=le===hi||le===as||le===wr||le===Er||le===bc||le===Mc,Ce=Pe.getClearColor(),Se=Pe.getClearAlpha(),Ve=Ce.r,He=Ce.g,Ne=Ce.b;_e?(x[0]=Ve,x[1]=He,x[2]=Ne,x[3]=Se,P.clearBufferuiv(P.COLOR,0,x)):(g[0]=Ve,g[1]=He,g[2]=Ne,g[3]=Se,P.clearBufferiv(P.COLOR,0,g))}else $|=P.COLOR_BUFFER_BIT}V&&($|=P.DEPTH_BUFFER_BIT),Z&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Pe.dispose(),K.dispose(),Le.dispose(),j.dispose(),Be.dispose(),Fe.dispose(),X.dispose(),ve.dispose(),Xe.dispose(),Q.dispose(),he.dispose(),he.removeEventListener("sessionstart",ri),he.removeEventListener("sessionend",Ku),vs.stop()};function de(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=Ke.autoReset,V=Ae.enabled,Z=Ae.autoUpdate,$=Ae.needsUpdate,H=Ae.type;k(),Ke.autoReset=A,Ae.enabled=V,Ae.autoUpdate=Z,Ae.needsUpdate=$,Ae.type=H}function ae(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ne(A){let V=A.target;V.removeEventListener("dispose",ne),Ie(V)}function Ie(A){Ge(A),j.remove(A)}function Ge(A){let V=j.get(A).programs;V!==void 0&&(V.forEach(function(Z){Q.releaseProgram(Z)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,Z,$,H,le){V===null&&(V=J);let _e=H.isMesh&&H.matrixWorld.determinant()<0,Ce=sg(A,V,Z,$,H);xe.setMaterial($,_e);let Se=Z.index,Ve=1;if($.wireframe===!0){if(Se=M.getWireframeAttribute(Z),Se===void 0)return;Ve=2}let He=Z.drawRange,Ne=Z.attributes.position,je=He.start*Ve,ft=(He.start+He.count)*Ve;le!==null&&(je=Math.max(je,le.start*Ve),ft=Math.min(ft,(le.start+le.count)*Ve)),Se!==null?(je=Math.max(je,0),ft=Math.min(ft,Se.count)):Ne!=null&&(je=Math.max(je,0),ft=Math.min(ft,Ne.count));let Lt=ft-je;if(Lt<0||Lt===1/0)return;ve.setup(H,$,Ce,Z,Se);let wt,xt=pe;if(Se!==null&&(wt=I.get(Se),xt=Oe,xt.setIndex(wt)),H.isMesh)$.wireframe===!0?(xe.setLineWidth($.wireframeLinewidth*ze()),xt.setMode(P.LINES)):xt.setMode(P.TRIANGLES);else if(H.isLine){let ke=$.linewidth;ke===void 0&&(ke=1),xe.setLineWidth(ke*ze()),H.isLineSegments?xt.setMode(P.LINES):H.isLineLoop?xt.setMode(P.LINE_LOOP):xt.setMode(P.LINE_STRIP)}else H.isPoints?xt.setMode(P.POINTS):H.isSprite&&xt.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))xt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ke=H._multiDrawStarts,At=H._multiDrawCounts,rt=H._multiDrawCount,vn=Se?I.get(Se).bytesPerElement:1,js=j.get($).currentProgram.getUniforms();for(let _n=0;_n<rt;_n++)js.setValue(P,"_gl_DrawID",_n),xt.render(ke[_n]/vn,At[_n])}else if(H.isInstancedMesh)xt.renderInstances(je,Lt,H.count);else if(Z.isInstancedBufferGeometry){let ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,At=Math.min(Z.instanceCount,ke);xt.renderInstances(je,Lt,At)}else xt.render(je,Lt)};function vt(A,V,Z){A.transparent===!0&&A.side===It&&A.forceSinglePass===!1?(A.side=sn,A.needsUpdate=!0,fa(A,V,Z),A.side=Ai,A.needsUpdate=!0,fa(A,V,Z),A.side=It):fa(A,V,Z)}this.compile=function(A,V,Z=null){Z===null&&(Z=A),f=Le.get(Z),f.init(V),v.push(f),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),A!==Z&&A.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();let $=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let le=H.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){let Ce=le[_e];vt(Ce,Z,H),$.add(Ce)}else vt(le,Z,H),$.add(le)}),f=v.pop(),$},this.compileAsync=function(A,V,Z=null){let $=this.compile(A,V,Z);return new Promise(H=>{function le(){if($.forEach(function(_e){j.get(_e).currentProgram.isReady()&&$.delete(_e)}),$.size===0){H(A);return}setTimeout(le,10)}Ee.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let lt=null;function _i(A){lt&&lt(A)}function ri(){vs.stop()}function Ku(){vs.start()}let vs=new Jf;vs.setAnimationLoop(_i),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(A){lt=A,he.setAnimationLoop(A),A===null?vs.stop():vs.start()},he.addEventListener("sessionstart",ri),he.addEventListener("sessionend",Ku),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(V),V=he.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,V,R),f=Le.get(A,v.length),f.init(V),v.push(f),q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Re.setFromProjectionMatrix(q,$n,V.reversedDepth),B=this.localClippingEnabled,we=ue.init(this.clippingPlanes,B),p=K.get(A,S.length),p.init(),S.push(p),he.enabled===!0&&he.isPresenting===!0){let le=y.xr.getDepthSensingMesh();le!==null&&Bl(le,V,-1/0,y.sortObjects)}Bl(A,V,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(W,Y),ye=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ye&&Pe.addToRenderList(p,A),this.info.render.frame++,we===!0&&ue.beginShadows();let Z=f.state.shadowsArray;Ae.render(Z,A,V),we===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,H=p.transmissive;if(f.setupLights(),V.isArrayCamera){let le=V.cameras;if(H.length>0)for(let _e=0,Ce=le.length;_e<Ce;_e++){let Se=le[_e];Qu($,H,A,Se)}ye&&Pe.render(A);for(let _e=0,Ce=le.length;_e<Ce;_e++){let Se=le[_e];ju(p,A,Se,Se.viewport)}}else H.length>0&&Qu($,H,A,V),ye&&Pe.render(A),ju(p,A,V);R!==null&&E===0&&(fe.updateMultisampleRenderTarget(R),fe.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(y,A,V),ve.resetDefaultState(),b=-1,_=null,v.pop(),v.length>0?(f=v[v.length-1],we===!0&&ue.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function Bl(A,V,Z,$){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Re.intersectsSprite(A)){$&&ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(q);let _e=X.update(A),Ce=A.material;Ce.visible&&p.push(A,_e,Ce,Z,ge.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Re.intersectsObject(A))){let _e=X.update(A),Ce=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ge.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ge.copy(_e.boundingSphere.center)),ge.applyMatrix4(A.matrixWorld).applyMatrix4(q)),Array.isArray(Ce)){let Se=_e.groups;for(let Ve=0,He=Se.length;Ve<He;Ve++){let Ne=Se[Ve],je=Ce[Ne.materialIndex];je&&je.visible&&p.push(A,_e,je,Z,ge.z,Ne)}}else Ce.visible&&p.push(A,_e,Ce,Z,ge.z,null)}}let le=A.children;for(let _e=0,Ce=le.length;_e<Ce;_e++)Bl(le[_e],V,Z,$)}function ju(A,V,Z,$){let H=A.opaque,le=A.transmissive,_e=A.transparent;f.setupLightsView(Z),we===!0&&ue.setGlobalState(y.clippingPlanes,Z),$&&xe.viewport(C.copy($)),H.length>0&&da(H,V,Z),le.length>0&&da(le,V,Z),_e.length>0&&da(_e,V,Z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Qu(A,V,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new On(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Tr:hi,minFilter:os,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let le=f.state.transmissionRenderTarget[$.id],_e=$.viewport||C;le.setSize(_e.z*y.transmissionResolutionScale,_e.w*y.transmissionResolutionScale);let Ce=y.getRenderTarget(),Se=y.getActiveCubeFace(),Ve=y.getActiveMipmapLevel();y.setRenderTarget(le),y.getClearColor(z),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),ye&&Pe.render(Z);let He=y.toneMapping;y.toneMapping=Ui;let Ne=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),we===!0&&ue.setGlobalState(y.clippingPlanes,$),da(A,Z,$),fe.updateMultisampleRenderTarget(le),fe.updateRenderTargetMipmap(le),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ft=0,Lt=V.length;ft<Lt;ft++){let wt=V[ft],xt=wt.object,ke=wt.geometry,At=wt.material,rt=wt.group;if(At.side===It&&xt.layers.test($.layers)){let vn=At.side;At.side=sn,At.needsUpdate=!0,ed(xt,Z,$,ke,At,rt),At.side=vn,At.needsUpdate=!0,je=!0}}je===!0&&(fe.updateMultisampleRenderTarget(le),fe.updateRenderTargetMipmap(le))}y.setRenderTarget(Ce,Se,Ve),y.setClearColor(z,N),Ne!==void 0&&($.viewport=Ne),y.toneMapping=He}function da(A,V,Z){let $=V.isScene===!0?V.overrideMaterial:null;for(let H=0,le=A.length;H<le;H++){let _e=A[H],Ce=_e.object,Se=_e.geometry,Ve=_e.group,He=_e.material;He.allowOverride===!0&&$!==null&&(He=$),Ce.layers.test(Z.layers)&&ed(Ce,V,Z,Se,He,Ve)}}function ed(A,V,Z,$,H,le){A.onBeforeRender(y,V,Z,$,H,le),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(y,V,Z,$,A,le),H.transparent===!0&&H.side===It&&H.forceSinglePass===!1?(H.side=sn,H.needsUpdate=!0,y.renderBufferDirect(Z,V,$,H,A,le),H.side=Ai,H.needsUpdate=!0,y.renderBufferDirect(Z,V,$,H,A,le),H.side=It):y.renderBufferDirect(Z,V,$,H,A,le),A.onAfterRender(y,V,Z,$,H,le)}function fa(A,V,Z){V.isScene!==!0&&(V=J);let $=j.get(A),H=f.state.lights,le=f.state.shadowsArray,_e=H.state.version,Ce=Q.getParameters(A,H.state,le,V,Z),Se=Q.getProgramCacheKey(Ce),Ve=$.programs;$.environment=A.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(A.isMeshStandardMaterial?Fe:Be).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",ne),Ve=new Map,$.programs=Ve);let He=Ve.get(Se);if(He!==void 0){if($.currentProgram===He&&$.lightsStateVersion===_e)return nd(A,Ce),He}else Ce.uniforms=Q.getUniforms(A),A.onBeforeCompile(Ce,y),He=Q.acquireProgram(Ce,Se),Ve.set(Se,He),$.uniforms=Ce.uniforms;let Ne=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=ue.uniform),nd(A,Ce),$.needsLights=og(A),$.lightsStateVersion=_e,$.needsLights&&(Ne.ambientLightColor.value=H.state.ambient,Ne.lightProbe.value=H.state.probe,Ne.directionalLights.value=H.state.directional,Ne.directionalLightShadows.value=H.state.directionalShadow,Ne.spotLights.value=H.state.spot,Ne.spotLightShadows.value=H.state.spotShadow,Ne.rectAreaLights.value=H.state.rectArea,Ne.ltc_1.value=H.state.rectAreaLTC1,Ne.ltc_2.value=H.state.rectAreaLTC2,Ne.pointLights.value=H.state.point,Ne.pointLightShadows.value=H.state.pointShadow,Ne.hemisphereLights.value=H.state.hemi,Ne.directionalShadowMap.value=H.state.directionalShadowMap,Ne.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ne.spotShadowMap.value=H.state.spotShadowMap,Ne.spotLightMatrix.value=H.state.spotLightMatrix,Ne.spotLightMap.value=H.state.spotLightMap,Ne.pointShadowMap.value=H.state.pointShadowMap,Ne.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=He,$.uniformsList=null,He}function td(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Lr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function nd(A,V){let Z=j.get(A);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function sg(A,V,Z,$,H){V.isScene!==!0&&(V=J),fe.resetTextureUnits();let le=V.fog,_e=$.isMeshStandardMaterial?V.environment:null,Ce=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Cs,Se=($.isMeshStandardMaterial?Fe:Be).get($.envMap||_e),Ve=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,He=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!Z.morphAttributes.position,je=!!Z.morphAttributes.normal,ft=!!Z.morphAttributes.color,Lt=Ui;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Lt=y.toneMapping);let wt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=wt!==void 0?wt.length:0,ke=j.get($),At=f.state.lights;if(we===!0&&(B===!0||A!==_)){let en=A===_&&$.id===b;ue.setState($,A,en)}let rt=!1;$.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==At.state.version||ke.outputColorSpace!==Ce||H.isBatchedMesh&&ke.batching===!1||!H.isBatchedMesh&&ke.batching===!0||H.isBatchedMesh&&ke.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ke.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ke.instancing===!1||!H.isInstancedMesh&&ke.instancing===!0||H.isSkinnedMesh&&ke.skinning===!1||!H.isSkinnedMesh&&ke.skinning===!0||H.isInstancedMesh&&ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ke.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ke.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ke.instancingMorph===!1&&H.morphTexture!==null||ke.envMap!==Se||$.fog===!0&&ke.fog!==le||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ue.numPlanes||ke.numIntersection!==ue.numIntersection)||ke.vertexAlphas!==Ve||ke.vertexTangents!==He||ke.morphTargets!==Ne||ke.morphNormals!==je||ke.morphColors!==ft||ke.toneMapping!==Lt||ke.morphTargetsCount!==xt)&&(rt=!0):(rt=!0,ke.__version=$.version);let vn=ke.currentProgram;rt===!0&&(vn=fa($,V,H));let js=!1,_n=!1,to=!1,Ct=vn.getUniforms(),Un=ke.uniforms;if(xe.useProgram(vn.program)&&(js=!0,_n=!0,to=!0),$.id!==b&&(b=$.id,_n=!0),js||_!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ct.setValue(P,"projectionMatrix",A.projectionMatrix),Ct.setValue(P,"viewMatrix",A.matrixWorldInverse);let un=Ct.map.cameraPosition;un!==void 0&&un.setValue(P,ee.setFromMatrixPosition(A.matrixWorld)),be.logarithmicDepthBuffer&&Ct.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ct.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,_n=!0,to=!0)}if(H.isSkinnedMesh){Ct.setOptional(P,H,"bindMatrix"),Ct.setOptional(P,H,"bindMatrixInverse");let en=H.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ct.setValue(P,"boneTexture",en.boneTexture,fe))}H.isBatchedMesh&&(Ct.setOptional(P,H,"batchingTexture"),Ct.setValue(P,"batchingTexture",H._matricesTexture,fe),Ct.setOptional(P,H,"batchingIdTexture"),Ct.setValue(P,"batchingIdTexture",H._indirectTexture,fe),Ct.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&Ct.setValue(P,"batchingColorTexture",H._colorsTexture,fe));let Nn=Z.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ce.update(H,Z,vn),(_n||ke.receiveShadow!==H.receiveShadow)&&(ke.receiveShadow=H.receiveShadow,Ct.setValue(P,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Un.envMap.value=Se,Un.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(Un.envMapIntensity.value=V.environmentIntensity),_n&&(Ct.setValue(P,"toneMappingExposure",y.toneMappingExposure),ke.needsLights&&rg(Un,to),le&&$.fog===!0&&ie.refreshFogUniforms(Un,le),ie.refreshMaterialUniforms(Un,$,U,L,f.state.transmissionRenderTarget[A.id]),Lr.upload(P,td(ke),Un,fe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Lr.upload(P,td(ke),Un,fe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ct.setValue(P,"center",H.center),Ct.setValue(P,"modelViewMatrix",H.modelViewMatrix),Ct.setValue(P,"normalMatrix",H.normalMatrix),Ct.setValue(P,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let en=$.uniformsGroups;for(let un=0,zl=en.length;un<zl;un++){let _s=en[un];Xe.update(_s,vn),Xe.bind(_s,vn)}}return vn}function rg(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function og(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,V,Z){let $=j.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),j.get(A.texture).__webglTexture=V,j.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let Z=j.get(A);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let ag=P.createFramebuffer();this.setRenderTarget=function(A,V=0,Z=0){R=A,T=V,E=Z;let $=!0,H=null,le=!1,_e=!1;if(A){let Se=j.get(A);if(Se.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(Se.__webglFramebuffer===void 0)fe.setupRenderTarget(A);else if(Se.__hasExternalTextures)fe.rebindTextures(A,j.get(A.texture).__webglTexture,j.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ne=A.depthTexture;if(Se.__boundDepthTexture!==Ne){if(Ne!==null&&j.has(Ne)&&(A.width!==Ne.image.width||A.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(A)}}let Ve=A.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(_e=!0);let He=j.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[V])?H=He[V][Z]:H=He[V],le=!0):A.samples>0&&fe.useMultisampledRTT(A)===!1?H=j.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[Z]:H=He,C.copy(A.viewport),D.copy(A.scissor),F=A.scissorTest}else C.copy(te).multiplyScalar(U).floor(),D.copy(se).multiplyScalar(U).floor(),F=oe;if(Z!==0&&(H=ag),xe.bindFramebuffer(P.FRAMEBUFFER,H)&&$&&xe.drawBuffers(A,H),xe.viewport(C),xe.scissor(D),xe.setScissorTest(F),le){let Se=j.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,Se.__webglTexture,Z)}else if(_e){let Se=V;for(let Ve=0;Ve<A.textures.length;Ve++){let He=j.get(A.textures[Ve]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ve,He.__webglTexture,Z,Se)}}else if(A!==null&&Z!==0){let Se=j.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(A,V,Z,$,H,le,_e,Ce=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=j.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se){xe.bindFramebuffer(P.FRAMEBUFFER,Se);try{let Ve=A.textures[Ce],He=Ve.format,Ne=Ve.type;if(!be.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-$&&Z>=0&&Z<=A.height-H&&(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ce),P.readPixels(V,Z,$,H,De.convert(He),De.convert(Ne),le))}finally{let Ve=R!==null?j.get(R).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,V,Z,$,H,le,_e,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=j.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se)if(V>=0&&V<=A.width-$&&Z>=0&&Z<=A.height-H){xe.bindFramebuffer(P.FRAMEBUFFER,Se);let Ve=A.textures[Ce],He=Ve.format,Ne=Ve.type;if(!be.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,je),P.bufferData(P.PIXEL_PACK_BUFFER,le.byteLength,P.STREAM_READ),A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ce),P.readPixels(V,Z,$,H,De.convert(He),De.convert(Ne),0);let ft=R!==null?j.get(R).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,ft);let Lt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await yf(P,Lt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,je),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,le),P.deleteBuffer(je),P.deleteSync(Lt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,Z=0){let $=Math.pow(2,-Z),H=Math.floor(A.image.width*$),le=Math.floor(A.image.height*$),_e=V!==null?V.x:0,Ce=V!==null?V.y:0;fe.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,_e,Ce,H,le),xe.unbindTexture()};let cg=P.createFramebuffer(),lg=P.createFramebuffer();this.copyTextureToTexture=function(A,V,Z=null,$=null,H=0,le=null){le===null&&(H!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=H,H=0):le=0);let _e,Ce,Se,Ve,He,Ne,je,ft,Lt,wt=A.isCompressedTexture?A.mipmaps[le]:A.image;if(Z!==null)_e=Z.max.x-Z.min.x,Ce=Z.max.y-Z.min.y,Se=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,He=Z.min.y,Ne=Z.isBox3?Z.min.z:0;else{let Nn=Math.pow(2,-H);_e=Math.floor(wt.width*Nn),Ce=Math.floor(wt.height*Nn),A.isDataArrayTexture?Se=wt.depth:A.isData3DTexture?Se=Math.floor(wt.depth*Nn):Se=1,Ve=0,He=0,Ne=0}$!==null?(je=$.x,ft=$.y,Lt=$.z):(je=0,ft=0,Lt=0);let xt=De.convert(V.format),ke=De.convert(V.type),At;V.isData3DTexture?(fe.setTexture3D(V,0),At=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(fe.setTexture2DArray(V,0),At=P.TEXTURE_2D_ARRAY):(fe.setTexture2D(V,0),At=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let rt=P.getParameter(P.UNPACK_ROW_LENGTH),vn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),js=P.getParameter(P.UNPACK_SKIP_PIXELS),_n=P.getParameter(P.UNPACK_SKIP_ROWS),to=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,wt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,wt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ve),P.pixelStorei(P.UNPACK_SKIP_ROWS,He),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ne);let Ct=A.isDataArrayTexture||A.isData3DTexture,Un=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Nn=j.get(A),en=j.get(V),un=j.get(Nn.__renderTarget),zl=j.get(en.__renderTarget);xe.bindFramebuffer(P.READ_FRAMEBUFFER,un.__webglFramebuffer),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,zl.__webglFramebuffer);for(let _s=0;_s<Se;_s++)Ct&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,j.get(A).__webglTexture,H,Ne+_s),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,j.get(V).__webglTexture,le,Lt+_s)),P.blitFramebuffer(Ve,He,_e,Ce,je,ft,_e,Ce,P.DEPTH_BUFFER_BIT,P.NEAREST);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||j.has(A)){let Nn=j.get(A),en=j.get(V);xe.bindFramebuffer(P.READ_FRAMEBUFFER,cg),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,lg);for(let un=0;un<Se;un++)Ct?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nn.__webglTexture,H,Ne+un):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Nn.__webglTexture,H),Un?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,en.__webglTexture,le,Lt+un):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,en.__webglTexture,le),H!==0?P.blitFramebuffer(Ve,He,_e,Ce,je,ft,_e,Ce,P.COLOR_BUFFER_BIT,P.NEAREST):Un?P.copyTexSubImage3D(At,le,je,ft,Lt+un,Ve,He,_e,Ce):P.copyTexSubImage2D(At,le,je,ft,Ve,He,_e,Ce);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Un?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(At,le,je,ft,Lt,_e,Ce,Se,xt,ke,wt.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(At,le,je,ft,Lt,_e,Ce,Se,xt,wt.data):P.texSubImage3D(At,le,je,ft,Lt,_e,Ce,Se,xt,ke,wt):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,le,je,ft,_e,Ce,xt,ke,wt.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,le,je,ft,wt.width,wt.height,xt,wt.data):P.texSubImage2D(P.TEXTURE_2D,le,je,ft,_e,Ce,xt,ke,wt);P.pixelStorei(P.UNPACK_ROW_LENGTH,rt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,js),P.pixelStorei(P.UNPACK_SKIP_ROWS,_n),P.pixelStorei(P.UNPACK_SKIP_IMAGES,to),le===0&&V.generateMipmaps&&P.generateMipmap(At),xe.unbindTexture()},this.initRenderTarget=function(A){j.get(A).__webglFramebuffer===void 0&&fe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?fe.setTextureCube(A,0):A.isData3DTexture?fe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?fe.setTexture2DArray(A,0):fe.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,xe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var{sin:pn,cos:Ho,sqrt:t1,pow:cs,PI:In,abs:ep,max:Go,min:ip}=Math,al=In*2,Pt=[["\u954A\u53E3\u9C7C","Chelmon rostratus","\u94DC\u8272\u7AD6\u5E26\u7A7F\u8FC7\u773C\u775B\uFF0C\u80CC\u9CCD\u4E0A\u8FD8\u85CF\u7740\u4E00\u679A\u5047\u773C\u3002"],["\u84DD\u5012\u540A","Paracanthurus hepatus","\u7559\u610F\u94B4\u84DD\u8272\u7684\u8EAB\u4F53\u3001\u8C03\u8272\u677F\u5F62\u7684\u9ED1\u7EB9\u548C\u660E\u9EC4\u7684\u5C3E\u9CCD\u3002"],["\u773C\u6591\u53CC\u952F\u9C7C","Amphiprion ocellaris","\u4E09\u9053\u767D\u5E26\u914D\u4E0A\u9ED1\u8FB9\u5706\u9CCD\uFF0C\u5E38\u5728\u7901\u533A\u9644\u8FD1\u5C0F\u5E45\u6298\u8FD4\u3002"],["\u89D2\u9570\u9C7C","Zanclus cornutus","\u957F\u957F\u7684\u767D\u8272\u80CC\u9CCD\u50CF\u4E00\u6761\u4E1D\u5E26\uFF0C\u8F6C\u8EAB\u65F6\u4F1A\u987A\u52BF\u5F2F\u66F2\u3002"],["\u9EC4\u9AD8\u9CCD\u523A\u5C3E\u9C7C","Zebrasoma flavescens","\u901A\u4F53\u67E0\u6AAC\u9EC4\uFF0C\u5C3E\u67C4\u4E24\u4FA7\u5404\u6709\u4E00\u679A\u767D\u8272\u5C0F\u68D8\u3002"],["\u4E1D\u5C3E\u62DF\u82B1\u9BA8","Pseudanthias squamipinnis","\u6A59\u7EA2\u8272\u7FA4\u4F53\u5728\u7901\u77F3\u4E0A\u65B9\u5DE1\u6E38\uFF0C\u5C3E\u9CCD\u4E24\u7AEF\u7EC6\u957F\u3002"],["\u9752\u7EFF\u5149\u9CC3\u9C7C","Chromis viridis","\u5C0F\u7FA4\u7A7F\u8FC7\u5149\u675F\u65F6\uFF0C\u9CDE\u7247\u4F1A\u6CDB\u51FA\u94F6\u7EFF\u548C\u6DE1\u84DD\u8272\u3002"],["\u9EC4\u80CC\u6885\u9CB7","Caesio xanthonota","\u80CC\u4E0A\u7684\u9EC4\u8272\u4E00\u76F4\u5EF6\u4F38\u5230\u53C9\u5F62\u5C3E\u9CCD\uFF0C\u5E38\u5728\u5F00\u9614\u6C34\u57DF\u7ED3\u7FA4\u3002"],["\u6D77\u6708\u6C34\u6BCD","Aurelia sp.","\u534A\u900F\u660E\u7684\u4F1E\u4F53\u4E00\u5F20\u4E00\u5408\uFF0C\u4F1E\u4E0B\u6709\u56DB\u679A\u82B1\u74E3\u72B6\u7ED3\u6784\u3002"]],au=[.244,.197,.178,.272,.25,.134,.153,.094],sp=[.078,.081,.092,.069,.067,.065,.061,.051],n1=[[.268,.062,.033],[.285,.064,.036],[.307,.044,.042],[.247,.074,.034],[.25,.073,.036],[.302,.029,.035],[.316,.029,.038],[.324,.02,.031]],i1=[[.995,.706,.305],[.24,.679,.985],[1,.58,.169],[1,.848,.375],[1,.938,.431],[1,.692,.356],[.573,.976,.906],[.458,.828,.958]].map(n=>new G().fromArray(n)),s1=[[.12,.28,.62,.83,.94,1,.98,.85,.64,.29,.105,.042],[.17,.32,.56,.78,.92,1,.99,.93,.78,.54,.27,.061],[.21,.3,.51,.73,.89,.98,1,.95,.81,.62,.34,.092],[.11,.31,.57,.79,.93,1,.98,.9,.65,.35,.117,.058],[.12,.29,.6,.83,.97,1,.98,.86,.68,.35,.15,.055],[.21,.31,.45,.64,.82,.945,1,.976,.856,.64,.34,.049],[.15,.31,.53,.7,.87,.98,1,.95,.83,.63,.35,.083],[.18,.27,.47,.66,.81,.95,1,.99,.88,.66,.34,.055]],rp=[-.06,-.028,-.012,-.079,-.055,.011,.012,.006];function tp(n,e){let t=Math.min(.999999,Math.max(0,e))*(n.length-1),i=Math.floor(t),s=t-i,r=n[Go(0,i-1)],o=n[i],a=n[i+1],c=n[ip(i+2,n.length-1)];return o+.5*s*(a-r+s*(2*r-5*o+4*a-c+s*(3*(o-a)+c-r)))}function ou(n,e){let t=au[n]*tp(s1[n],e),i=rp[n]*cs(Go(0,(e-.58)/.42),2.8)+.006*pn(In*e),s=sp[n]*tp([.114,.21,.49,.77,.92,.99,1,.97,.84,.61,.255,.054],e);return[t,i,s]}var ei=class{constructor(){pt(this,"pos",[]);pt(this,"aux",[]);pt(this,"ix",[]);pt(this,"joins",[])}grid(e,t,i,s,r=!1){let o=this.pos.length/3,a=(c,l)=>{let h=this.pos;Math.abs(h[3*c]-h[3*l])+Math.abs(h[3*c+1]-h[3*l+1])+Math.abs(h[3*c+2]-h[3*l+2])<1e-5&&this.joins.push([c,l])};for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let h=c/e,u=l/t,d=s(h,u);this.pos.push(d[0],d[1],d[2]),this.aux.push(i,d[3]??h,d[4]??u);let m=o+c*(t+1)+l;if(l===t&&a(m,m-t),c===e&&a(m,o+l),c&&l){let x=o+c*(t+1)+l,g=x-t-2,p=x-1,f=x,S=g+1;this.ix.push(...r?[g,f,p,g,S,f]:[g,p,f,g,f,S])}}}finish(){let e=new kt;e.setAttribute("position",new at(this.pos,3)),e.setAttribute("aux",new at(this.aux,3)),e.setIndex(this.ix),e.computeVertexNormals();let t=e.getAttribute("normal");for(let[i,s]of this.joins){let r=t.getX(i)+t.getX(s),o=t.getY(i)+t.getY(s),a=t.getZ(i)+t.getZ(s),c=Math.hypot(r,o,a);c>.001&&(t.setXYZ(i,r/c,o/c,a/c),t.setXYZ(s,r/c,o/c,a/c))}return e}};function np(n,e=!1){let t=new ei,i=n<5,s=e?i?12:8:i?20:11,r=au[n],o=sp[n],a=n===0||n===3||n===4;t.grid(e?i?19:12:i?29:16,s,0,(g,p)=>{let f=-.31+.81*g,[S,v,y]=ou(n,g);return[f,v+S*pn(p*al),y*Ho(p*al)]});let c=[.105,.122,.101,.135,.128,.142,.132,.107],l=[.017,.088,-.044,.079,.027,.12,.094,.083];t.grid(e?4:6,e?i?12:8:i?17:10,1,(g,p)=>{let f=p*2-1,S=ep(f),v=-.51+l[n]*(1-S*S)+.017*cs(S,10);return n===2&&(v=-.512+.071*cs(S,2.65)),n===5&&(v-=.053*cs(S,6)),[-.257*(1-g)+g*v,f*(.024*(1-g)+c[n]*g)*(1-.11*cs(g,7)),.01*pn(g*In)*Ho(p*In)]});for(let g of[1,-1]){let f=g===1?.84:.68,S=g===1&&n===3;t.grid(e&&!S?i?16:10:i?25:12,e&&!S?3:5,g===1?2:3,(v,y)=>{let w=.075+v*(f-.075),[T,E]=ou(n,w),R=-.31+.81*w,b=(g>0?[.11,.071,.063,.107,.125,.052,.029,.026]:[.099,.052,.047,.086,.121,.035,.023,.023])[n],_=cs(pn(In*cs(v,.65)),.73),C=(1-v)**2;n===2&&g>0&&(_*=1-.38*Math.exp(-((v-.48)**2)/.004));let D=g===1?.0055*(.5+.5*Ho(v*In*30))*y**3:0,F=E+g*(T*.87+y*(b*_+T*.14+D)),z=R-y*(.09*C+.04*_);if(n===3&&g>0){let N=cs(Go(0,1-ep(v-.612)/.2),3.2);z-=y*.53*N,F+=y*.215*N+y*N*(1-N)*.15+.09*N*pn(In*y)}return[z,F,.007*pn(y*In+v*In)]})}let[h,u,d]=n1[n],m=(g,p)=>{let[f,S,v]=ou(n,(g+.31)/.81);return v*t1(Go(0,1-((p-S)/f)**2))};for(let g of[-1,1]){let p=m(h,u);t.grid(e?4:i?8:5,e?i?10:8:i?14:8,6,(f,S)=>{let v=pn(f*In),y=Ho(S*al)*v,w=pn(S*al)*v;return[h+d*y,u+d*w,g*(p-.002+d*.67*Ho(In*f)),y,w]},g<0),t.grid(8,1,7,(f,S)=>{let v=.502-f*(a?.072:.09),y=rp[n]+(S-.5)*.005-.007*pn(f*In)+f*.009;return[v,y,g*(m(v,y)+.002)]}),t.grid(e?4:i?9:5,e?5:8,4,(f,S)=>{let v=.171-(.046*(1-f)+.208*f)*(1-.23*(2*S-1)**2)-.033*S,y=-r*.05+(S-.5)*(.034+f*r*.49)-f*r*.34;return[v,y,g*(o*(.966+.39*f)+.025*pn(In*f)+.016*S)]},g<0),t.grid(e?3:6,e?2:3,5,(f,S)=>[.139-f*(n===3?.253:.156)-S*.054*(1-f),-r*(.79+.51*f+.15*S)+f*.014,g*(.023+.029*f)],g<0)}let x=t.finish();return x.boundingSphere=new jn(new G,.92),x}var r1=`
 attribute vec3 aux;
 uniform vec4 look;
 uniform float phase, power, bend, clockT, gulp, youth, morphSeed, breath;
 varying vec3 A,P,N,S;
 void main(){
   vec3 p=position; P=p; A=aux;
   if(aux.x==6.)p.xy+=aux.yz*(.0069*youth);
   // Keep the feeding point and the whole head fixed to the pose.
   p.yz*=1.-.074*youth*(1.-smoothstep(-.24,.16,p.x));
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
   float slope=2.*d*wave-travel*power*d*d*cos(phi);
   float norm=inversesqrt(1.+slope*slope);
   float sweep=travel*d*power;
   p.x+=d*d*d*(.63*wave*wave+.055*sweep*sweep)+p.z*slope*norm;
   p.z=p.z*norm+d*d*wave;
   vec3 n=vec3(normal.x,normal.yz/profile);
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
 }`,o1=`
 varying vec3 A,P,N,S;
 uniform float clockT, morphSeed, fog, h, daylight, youth, marking, breath;
 uniform vec3 youngTint;
 uniform vec4 look;
 uniform float patina;
 uniform vec2 gaze;
 uniform int kind;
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
   c=mix(c,vec3(.029,.50,.695)+vec3(0.,.09,0.)*(S.y/900.),fog);
   gl_FragColor=vec4(c*vec3(daylight,daylight*.8+.2,daylight*.44+.56),alpha);
 }`,op=1;function ap(n){Number.isFinite(n)&&n>0&&(op=n)}var a1=[],c1=[];function Wo(n,e,t){let i=n?.obj?.material?.uniforms;if(!i?.look||!e)return;let s=e.genes;s?i.look.value.set(s.hue-.5,s.density-.5,s.build-.5,Number(s.rare)):i.look.value.set(0,0,0,0),e.marking!=null&&(i.marking.value=e.marking,i.morphSeed.value=e.marking);let{elder:r,end:o}=e;i.patina.value=t!=null&&r!=null&&o!=null&&o>r?Go(0,ip(1,(t-r)/(o-r))):0}function Ur(n,e,t){let i=a1[n.k]??=np(n.k),s=n.L>1?c1[n.k]??=np(n.k,!0):i,r={gaze:{value:new Ze},gulp:{value:0},phase:{value:0},power:{value:.18},bend:{value:0},clockT:e,daylight:t,kind:{value:n.k},morphSeed:{value:n.seed},fog:{value:0},h:{value:au[n.k]},look:{value:new ct(0,0,0,0)},patina:{value:0},breath:{value:0},youth:{value:0},marking:{value:n.seed},youngTint:{value:i1[n.k]}},o=new st({vertexShader:r1,fragmentShader:o1,uniforms:r,side:It,transparent:!0,depthWrite:!0});o.forceSinglePass=!0;let a=new mt(i,o);Wo({obj:a},n);let c=-1;return{obj:a,pose(l,h,u,d,m,x,g,p){let f=e.value-c,S=c<0||f<0||f>.5?1:1-Math.exp(-f*13.5),v=Math.tanh(g*.58);r.bend.value+=S*(v-r.bend.value),r.power.value+=S*(.095+Math.min(.17,p/n.L*.22)-r.power.value),c=e.value,a.position.set(l,900-h,u),a.rotation.set(-.217*r.bend.value,-d,-m,"YZX"),a.scale.setScalar(n.L*(1+u*85e-5));let y=a.scale.x*op;y<102?a.geometry=s:y>126&&(a.geometry=i);let w=e.value+r.morphSeed.value*47;r.gaze.value.set(.057+.095*Math.tanh(3*pn(w*.96)+pn(w*2.41))+.039*v,.084*pn(w*1.52)-.072*m-.036*r.gulp.value),r.phase.value=x,r.breath.value=pn(e.value*3.34+x*.34+r.morphSeed.value*5),r.fog.value=Math.min(.81,Math.max(.015,(118-u)*.00194)),a.renderOrder=600+Math.round(u)}}}var cp=["hue","density","build","bold","curiosity","activity","aggression"],l1=n=>Math.max(0,Math.min(1,n));function h1(n){let e=(Math.imul(n,2654435761)^1919247718)>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function lp(n,e,t){let i=h1(n),s={};for(let r of cp){let o=.18+.64*i(),a=o*e[r]+(1-o)*t[r],c=(i()+i()-1)*(i()<.075?.32:.105);s[r]=l1(a+c)}return s.rare=i()<[.0125,.27,.61][Number(e.rare)+Number(t.rare)],s}function Nr(n){return n?[n.rare?"\u73CD\u73E0\u5F02\u8272":n.hue<.36?"\u51B7\u8272\u8C03":n.hue>.64?"\u6696\u8272\u8C03":"\u81EA\u7136\u8272",n.density<.36?"\u758F\u7EB9":n.density>.64?"\u5BC6\u7EB9":"\u4E2D\u7EB9",n.build<.36?"\u4FEE\u957F":n.build>.64?"\u5706\u6DA6":"\u5300\u79F0"].join(" \xB7 "):""}function Xo(n,e,t){if(!n||!e||!t)return"";let i=[];n.rare&&i.push(e.rare||t.rare?"\u4E0E\u4EB2\u9C7C\u540C\u4E3A\u73CD\u73E0\u5F02\u8272":"\u51FA\u73B0\u53CC\u4EB2\u672A\u663E\u73B0\u7684\u73CD\u73E0\u5F02\u8272");let s=["\u4F53\u8272","\u82B1\u7EB9","\u4F53\u578B","\u80C6\u91CF","\u597D\u5947\u5FC3","\u6D3B\u8DC3\u5EA6","\u9886\u5730\u6027"],r=cp.map((o,a)=>{let c=Math.abs(n[o]-e[o]),l=Math.abs(n[o]-t[o]),h=n[o]>Math.max(e[o],t[o])+.085||n[o]<Math.min(e[o],t[o])-.085;return{score:h?1+Math.min(c,l):Math.abs(c-l),text:s[a]+(h?"\u8D85\u51FA\u53CC\u4EB2\u8303\u56F4":c<l?"\u66F4\u50CF\u6BCD\u9C7C":"\u66F4\u50CF\u7236\u9C7C")}});for(let{score:o,text:a}of r.sort((c,l)=>l.score-c.score)){if(i.length>=2||o<.055)break;i.push(a)}return i.join("\uFF0C")||"\u5404\u9879\u7279\u5F81\u63A5\u8FD1\u53CC\u4EB2"}var Xt=n=>Math.min(1,Math.max(0,n)),Fi=(n,e,t,i)=>n+(e-n)*-Math.expm1(-t*i),u1={forage:.59,hunters:.4,recyclers:.42,refuge:.35,hunt:0,recycle:0,production:0,competition:0,balance:.88};var kw=Object.keys(u1),d1=12e3;var f1=["algae","phyto","zoo","prey","waste"],p1={algae:46e-5,phyto:36e-5,zoo:36e-5,prey:49e-5,waste:.0011};function cu(){return{algae:0,phyto:0,zoo:0,prey:0,waste:0}}function hp(n,e,t){let i=cu(),s=0,r=0;for(let o of f1){let a=n[o],c=e[o]*p1[o];if(!c)continue;let l=c/t/(a+.045),h=a/(a+(o==="waste"?.032:.139)),u=l/(2.6+l),d=Math.min(a/c,h*(1-.31*u));n[o]=Math.max(0,a-d*c),i[o]=d,s+=c*u,r+=c}return n.web.competition=Fi(n.web.competition,r?s/r:0,32,t),i}function up(n,e,t){let i=n.web,s=n.habitat,r=1-s.flow,o=Xt(.4*n.quality+.6*n.oxygen);i.refuge=Xt(.44*s.grass+.36*s.coral+.12*s.film+.08*r);let a=e*(.84+.36*s.flow+.82*Math.max(0,.77-n.quality)),c=n.waste*-Math.expm1(-(1.13+n.oxygen*(1.48+4.25*i.recyclers))*t);n.waste-=Math.min(n.waste,c+n.waste*a*t*.77);let l=Math.min(.14*(1-i.recyclers),.113*c),h=.14*i.recyclers*(.32+.46*(1-o))*t;i.recyclers=Xt(i.recyclers+(l-h)/.14),i.recyclers=Fi(i.recyclers,.32,.26*a,t),i.recycle=Xt(c/(t*.56)),n.nutrients=Xt(n.nutrients+.72*c+.55*h);let u=n.light*n.nutrients/(.18+n.nutrients)*t,d=4.6*u*n.algae*(1-n.algae),m=9.3*u*n.phyto*(1-n.phyto),x=Math.min(1,n.nutrients/Math.max(1e-20,d+m)),g=d*x,p=m*x;n.nutrients=Xt(n.nutrients-g-p),i.production=Xt((g+p)/(t*1.62));let f=Math.min(n.phyto,.94*n.zoo*n.phyto*t),S=Math.min(n.zoo,.31*n.prey*n.zoo*t),v=Math.min(n.waste,.48*n.prey*n.waste*t),y=(.16*n.algae+.22*n.phyto+.16*n.zoo+.093*n.prey)*t;n.algae=Xt(n.algae+g-.16*n.algae*t),n.phyto=Xt(n.phyto+p-.22*n.phyto*t-f),n.zoo=Xt(n.zoo+.61*f-.16*n.zoo*t-S),n.prey=Xt(n.prey+.6*S+.56*v-.093*n.prey*t),n.waste=Xt(n.waste-v+.53*y+.19*(f+S+v)+.28*h),n.algae=Fi(n.algae,.55,.32*a,t),n.phyto=Fi(n.phyto,.53,.66*a,t),n.zoo=Fi(n.zoo,.57,.85*a,t),n.prey=Fi(n.prey,.54,.38*a,t),n.nutrients=Fi(n.nutrients,.44,1.04*a,t)}function dp(n,e,t,i){let s=n.web,r=Xt(.42*n.quality+.58*n.oxygen),o=(.33+.67*Math.sqrt(n.light))*(1-.72*s.refuge)*(.48+.52*r),a=Math.min(s.forage,.88*o*s.hunters*s.forage*e),c=a/e;s.hunt=Xt(c/.18);let l=a*d1,h=s.pending+l,u=Math.floor(h);s.pending=h-u,u&&(s.captures+=u,s.lastCatch=n.lastUpdate+t*(1-s.pending/l));let d=.59*i*(1-s.forage)*r,m=.49*(.62*a)*(1-s.hunters)*r,x=.62*s.forage*(.057+.16*(1-r))*e,g=.35*s.hunters*(.096+.18*(1-r))*e;s.forage=Xt(s.forage-a+(d-x)/.62),s.hunters=Xt(s.hunters+(m-g)/.35);let p=.15+.46*n.habitat.flow;s.forage=Fi(s.forage,.62+.14*s.refuge,p,e),s.hunters=Fi(s.hunters,.35,.58*p,e),n.waste=Xt(n.waste+.25*(i-d+.62*a-m)+.51*(x+g))}function fp(n){let e=n.web,t=Math.min(1,e.forage/.36,e.hunters/.25,e.recyclers/.21,n.zoo/.25,n.prey/.27,n.phyto/.3,n.algae/.35);e.balance=Xt(.4*n.quality+.27*n.oxygen+.21*t+.12*(1-e.competition))}var ls=n=>Math.min(1,Math.max(0,n));function pp(n){let e=ls(n);return e*e*(3-2*e)}var mp=n=>Math.floor((n+28800)/86400)*86400-28800;function Vt(n){return new Date((n+28800)*1e3).toISOString().slice(11,16)}function m1(n){let e=mp(n),t=new Date((e+28800)*1e3).getUTCFullYear(),i=Date.UTC(t,0,1)/1e3,s=Math.PI/180,r=2*Math.PI*(e+28800-i)/(Date.UTC(t+1,0,1)/1e3-i),{sin:o,cos:a,tan:c,acos:l}=Math,h=229.18*(75e-6+.001868*a(r)-.032077*o(r)-.014615*a(2*r)-.040849*o(2*r)),u=.006918-.399912*a(r)+.070257*o(r)-.006758*a(2*r)+907e-6*o(2*r)-.002697*a(3*r)+.00148*o(3*r),d=l(a(90.833*s)/(a(31.221*s)*a(u))-c(31.221*s)*c(u))/s*240,m=e+28800+(720-4*121.545-h)*60;return{date:e,rise:Math.round(m-d),set:Math.round(m+d)}}function g1(n){return n===0?"\u6674":n===1?"\u5C11\u4E91":n===2?"\u591A\u4E91":n===3?"\u9634":n===45||n===48?"\u96FE":n>=95?"\u96F7\u96E8":n===85||n===86?"\u9635\u96EA":n>=80&&n<=82?"\u9635\u96E8":n>=71&&n<=77?"\u96EA":[56,57,66,67].includes(n)?"\u51BB\u96E8":n>=51&&n<=55?"\u6BDB\u6BDB\u96E8":n===61||n===63||n===65?n===61?"\u5C0F\u96E8":n===63?"\u4E2D\u96E8":"\u5927\u96E8":"\u5929\u6C14\u53D8\u5316\u4E2D"}function Fr(n,e,t=!1){let i=e?.days.find(C=>C.date===mp(n)),{rise:s,set:r}=i||m1(n),o=n<(s+r)/2,a=(o?n-s:r-n)/60,c=1-pp((a+38)/48),l=pp((a+5)/70),h=(1-c)*(1-l),d=[(1-c)*l,o?0:h,c,o?h:0],m=ls(Math.sin(Math.PI*ls((n-s)/(r-s)))),x=ls((n-s)/(r-s)),g=e?n-e.weather.observed:1/0,p=e&&g>=-300&&g<=7200?e.weather:null,f=p?t||g>2100||n-e.fetched>1500?"cached":"fresh":"offline",S=p?.code??-1,v=S>=71&&S<=77||S===85||S===86,y=S>=51&&S<=67||S>=80&&S<=82||S>=95,w=p?ls(Math.sqrt(p.rain/1.65)+(y?.19:v?.1:0)):0,T=p?ls(p.cloud/100):0,E=p?ls(p.wind/12):0,R=S===45||S===48?1:v?.47:0,b=p?g1(S):null,_=c>.56?"\u591C\u95F4":h>.32?o?"\u6668\u66E6":"\u66AE\u8272":"\u767D\u5929";return{now:n,location:"\u4E0A\u6D77 \xB7 \u6D66\u4E1C",zone:"Asia/Shanghai",rise:s,set:r,estimated:!i,mix:d,stage:_,height:m,x,status:f,weather:p?{...p,name:b}:null,cloud:T,wind:E,rain:w,fog:R,rest:ls(c+.27*h+.11*T+.065*w)}}var lu=n=>Math.max(0,Math.min(1,n));function gp(n,e,t){let i=n.habitat,s=n.lastUpdate+t*.5,r=(h,u,d)=>h+(lu(u)-h)*-Math.expm1(-t/(86400*d)),o=.43+.24*Math.sin(s*2*Math.PI/44714);i.flow=r(i.flow,o+.32*lu(e),.004);let a=lu(1.25*Math.min(n.quality,n.oxygen+.12)-.24),c=n.nutrients/(.12+n.nutrients),l=Math.sqrt(n.light);i.plankton=r(i.plankton,.54*n.phyto+.36*n.zoo+.16*i.flow,.11),i.film=r(i.film,n.algae*(.27+.6*l+.33*c)+n.waste*.32-i.flow*.11,.74),i.grass=r(i.grass,a*(.26+c*(.26+1.52*l)),1.65),i.coral=r(i.coral,a*(.39+.44*l+.34*i.plankton+.14*i.flow-.31*Math.max(0,i.film-.57)),3.8)}var x1=[["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,1],["\u6742\u98DF","\u85FB\u7C7B\u3001\u6D6E\u6E38\u52A8\u7269","algae","zoo",.7,1],["\u6742\u98DF","\u6D6E\u6E38\u52A8\u7269\u3001\u85FB\u7C7B","zoo","algae",.72,1.08],["\u6742\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u85FB\u7C7B","prey","algae",.61,.98],["\u8349\u98DF","\u7901\u9762\u85FB\u7C7B","algae","algae",1,1.04],["\u8089\u98DF","\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.12],["\u6742\u98DF","\u6D6E\u6E38\u52A8\u7269\u3001\u6D6E\u6E38\u690D\u7269","zoo","phyto",.8,1.13],["\u8089\u98DF","\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.12],["\u6EE4\u98DF","\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,.68],["\u8349\u98DF","\u6D77\u85FB\u4E0E\u6D77\u8349","algae","algae",1,.72],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,.87],["\u8089\u98DF","\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.18],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,.89,!0],["\u6742\u98DF","\u5C0F\u578B\u5E95\u6816\u52A8\u7269\u3001\u788E\u5C51","prey","waste",.67,.92],["\u8150\u98DF","\u6709\u673A\u788E\u5C51\u3001\u85FB\u7C7B","waste","algae",.76,.83,!0],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u788E\u5C51","prey","waste",.85,.57,!0],["\u6DF7\u5408\u8425\u517B","\u5171\u751F\u85FB\u4F9B\u80FD\u3001\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,.48],["\u6444\u98DF","\u6D6E\u6E38\u690D\u7269\u3001\u6D6E\u6E38\u52A8\u7269","phyto","zoo",.85,.46,!0]],{max:Pn,min:qo,abs:Zw,exp:y1,sin:xp,PI:yp}=Math,_t=n=>qo(1,Pn(0,n)),_p=n=>Number.isFinite(n)&&n>=0;var v1=n=>Number.isSafeInteger(n)&&n>=0;function _1(n){let e=_t(n.height??1-(n.rest??0)),t=(n.mix?.[0]??e)+.23*((n.mix?.[1]??0)+(n.mix?.[3]??0));return _t((.72*e+.28*t)*(1-.39*_t(n.cloud??0)-.14*_t(n.rain??0)-.09*_t(n.fog??0)))}function bp(n){n.quality=_t(1-.65*n.waste-.44*Pn(0,n.nutrients-.53)-.12*Pn(0,n.phyto-.78)-.78*Pn(0,.81-n.oxygen)),fp(n)}var vp=n=>.063+.022*(1-n.activity);function Mp(n,e){if(!v1(e))throw Error("invalid pellet count");let t=n.eco;t.uneaten+=e,t.waste=_t(t.waste+e*.0052),bp(t)}function Or(n,e,t,i){return n+(e-n)*(1-y1(-t*i))}function b1(n){return _t(Pn((.79-n.quality)/.32,(.71-n.oxygen)/.19,(n.waste-.28)/.49))}function Sp(n,e,t){let i=n.eco,s=t/86400,r=i.lastUpdate+t*.5,o=i.light=_1(e),a=_t(e.mix?.[2]??e.rest??1-o),c=.84+.16*xp(r*2*yp/44714);up(i,c,s);let l=cu(),h=0,u=0,d=0;for(let w of n.life?.young??[])r<w.born||r>=w.depart||(d+=.14+.86*_t((r-w.born)/(w.mature-w.born)));u+=d,l.zoo=s*d*10.5,l.phyto=s*d*3.5;let m=i.web.forage*(.48+.52*Math.sqrt(o))*s;l.zoo+=m*420,l.phyto+=m*310;let x=[];for(let w of n.animals){let T=i.fish[w.id],[,,E,R,b,_,C]=x1[w.k],D=C?a:1-a,F=(.52+.48*D)*(.76+.48*T.activity),z=_*(.49+.55*F);u+=F,T.ageDays+=s;let N=w.k===16?.78*o:0;T.hunger=_t(T.hunger+Pn(0,z-N)*s);let O=xp(r%3600*2*yp/3600+w.seed*42+w.id*.94),L=_t((T.hunger-.265+.025*T.curiosity)*4.6),U=_t((O+.22)*1.52+.55*L),W=_t(.135+.76*U+.35*Pn(0,T.hunger-.56)),Y=_t((T.hunger-.6)/.22),te=.34+.66*Pn(D,.78*Y),se=s*_*3.65*L*W*te/vp(T),oe=se*b,Re=se-oe;l[E]+=oe,l[R]+=Re,x.push({p:T,a:E,b:R,first:oe,second:Re,motion:F,foraging:L>.23&&W>.58&&(D>.4||T.hunger>.63)})}let g=hp(i,l,s),p=d*s*(g.zoo*10.5+g.phyto*3.5);i.waste=_t(i.waste+p*14e-5),dp(i,s,t,m*(g.zoo*420+g.phyto*310)*36e-5);for(let{p:w,a:T,b:E,first:R,second:b,foraging:_,motion:C}of x){let D=g[T]*R+g[E]*b,F=D*vp(w);w.hunger=_t(w.hunger-F),w.foraging=D>0&&_,h+=D,w.natural+=D;let z=qo(i.oxygen+.08,i.quality+.11,1),N=_t((w.hunger-.48)*1.88),O=_t(1.02-.128*C-.51*N-.54*(1-z));w.energy=_t(Or(w.energy,O,5.8,s)+.32*F);let L=.65*N+.51*Pn(0,.64-w.energy)+.76*Pn(0,.83-i.quality)+.56*Pn(0,.73-i.oxygen);w.health=_t(Or(w.health,_t(.987-L),L>.2?1.48:.87,s));let U=.86+.26*_t(.622+.93*(.384-w.hunger)-.73*(1-w.health));w.mass=Pn(.86,qo(1.12,Or(w.mass,U,.39,s)))}i.natural+=h,i.waste=_t(i.waste+h*14e-5);let f=b1(i);f>0&&(i.waste*=Math.exp(-3.5*f*s),i.nutrients=Or(i.nutrients,.4,1.9*f,s),i.oxygen=Or(i.oxygen,.91,14*f,s));let S=.846+.03*(e.wind??0)+.021*c,v=.032*o*i.habitat.grass-.014*i.web.recycle-.008*(i.web.forage+i.web.hunters),y=S+v+.143*o*(i.algae+i.phyto)-.41*i.waste-.042*(1-o)*(i.algae+i.phyto)-.021*u/48;i.oxygen=_t(Or(i.oxygen,_t(y),10.4,s)),bp(i),gp(i,e.wind??0,t),i.day+=s,i.lastUpdate+=t}function hu(n,e,t=15){if(!_p(t))throw Error("invalid ecology duration");if(t>86400)return M1(n,n.eco.lastUpdate+t);for(let i=t;i>0;i-=300)Sp(n,e,qo(i,300))}function M1(n,e,t){let i=n.eco;if(!_p(e)||e>253402300799)throw Error("invalid ecology clock");if(e<=i.lastUpdate)return;let s=Pn(0,e-i.lastUpdate-30*86400);if(s){i.day+=s/86400,i.lastUpdate+=s;for(let r of n.animals)i.fish[r.id].ageDays+=s/86400;t?.(i.lastUpdate)}for(;e-i.lastUpdate>1e-6;){let r=qo(300,e-i.lastUpdate);Sp(n,Fr(i.lastUpdate+r/2,null),r),t?.()}i.lastUpdate=e}function wp(n,e){let t=()=>{let{eco:c,animals:l}=structuredClone(n);return{version:5,tick:0,animals:l,eco:c,life:{young:c.life.young}}},i=t(),s=t(),r=[];e==="grass"&&(s.eco.habitat.grass*=.4);let o=c=>[c.quality,c.oxygen,c.waste,c.phyto,c.web.refuge,c.web.forage,c.web.captures-a],a=i.eco.web.captures;for(let c=0;c<=864&&(c%36===0&&r.push({t:c/12,a:o(i.eco),b:o(s.eco)}),c!==864);c++){let l=Fr(i.eco.lastUpdate+150,null);e==="waste"&&c%288===0&&Mp(s,24),hu(i,l,300),hu(s,e==="cloud"?{...l,cloud:1}:l,300)}return r}var cl=n=>document.getElementById(n),Tp=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0"),uu=n=>new Date((n+28800)*1e3).toISOString().slice(0,16).replace("T"," "),ll=n=>(n*100).toFixed(1)+"%",Yo=n=>"fish:"+n;function Qe(n,e="",t=""){let i=document.createElement(n);return i.className=t,i.textContent=e,i}function kr(n,e,t=""){let i=Qe("button",n,t);return i.onclick=e,i}function hs(...n){let e=Qe("div","","brRow");return e.append(...n),e}function Ep(n,e,t,i){let s=document.createElement("select");s.setAttribute("aria-label",i);for(let[r,o]of n)s.add(new Option(o,String(r)));return s.value=String(e),s.onchange=()=>t(s.value),s}function Ap({water:n,animals:e,portrait:t,go:i,showNest:s,wake:r,notify:o}){let a=cl("soundings"),c=cl("brBody"),l=0,h=new Set,u=()=>{a.close(),r()};cl("brExit").onclick=u,a.onclose=()=>{l++,r()},a.onclick=T=>{T.target===a&&u()};function d(T){return l++,cl("brTitle").textContent=T,c.replaceChildren(),c.scrollTop=0,a.open||a.showModal(),l}async function m(T,E){let R=d("\u8DE8\u7A9D\u65CF\u8C31");c.append(Qe("p","\u6B63\u5728\u7FFB\u5F00\u5BB6\u65CF\u8BB0\u5F55\u2026"));let b=async O=>{let L=await fetch(O,{cache:"no-store"});if(!L.ok)throw Error();return L.json()},_,C;try{[_,C]=await Promise.all([b("./lineage"),location.pathname.startsWith("/apps/")?b("/api/island").catch(()=>null):null])}catch{R===l&&c.replaceChildren(Qe("p","\u672A\u8BFB\u5230\u65CF\u8C31\uFF0C\u539F\u6709\u76F8\u518C\u4ECD\u53EF\u4F7F\u7528\u3002"),kr("\u91CD\u65B0\u8BFB\u53D6",()=>m(T,E)));return}if(R!==l)return;let D=new Map(_.members.map(O=>[O.uid,O])),F=O=>[O.name||(O.k===2?"\u5C0F\u4E11\u9C7C":Pt[O.k][0]),Tp(O.uid)].join(" "),z=_.members.sort((O,L)=>L.nest-O.nest||O.uid-L.uid);h=new Set(C?.personal.following.filter(O=>O.app==="tide").map(O=>O.target)||[]);let N=O=>{let L=D.get(O);if(!L){c.replaceChildren(Qe("p","\u6CA1\u6709\u627E\u5230\u8FD9\u6761\u9C7C\u7684\u8BB0\u5F55\u3002"),kr("\u67E5\u770B\u6700\u8FD1\u4E00\u7A9D",()=>m()));return}c.replaceChildren(),c.append(Ep(z.map(J=>[J.uid,F(J)+" \xB7 "+J.stage]),O,J=>N(+J),"\u9009\u62E9\u9C7C\u7684\u7EC8\u8EAB\u7F16\u53F7"));let U=z.filter(J=>J.nest&&J.nest===L.nest&&J.uid!==O),W=z.filter(J=>J.parents.includes(O)),Y=L.parents.map(J=>D.get(J)).filter(Boolean);function te(J,ye,ze=!1){let P=ze?Qe("div","","brFish focal"):kr("",()=>N(J.uid),"brFish"),Ue=new Image;return Ue.alt="",Ue.src=t(J),P.append(Ue,Qe("small",ye+" \xB7 "+J.sex),Qe("b",F(J)),Qe("small","\u7B2C "+J.generation+" \u4EE3 \xB7 "+J.stage)),P}Y.length&&c.append(hs(...Y.map(J=>te(J,J.sex==="\u96CC"?"\u6BCD\u9C7C":"\u7236\u9C7C"))),Qe("div","","twig"));let se=te(L,L.nest?"\u7B2C "+L.nest+" \u7A9D":"\u5BB6\u65CF\u8D77\u70B9",!0);c.append(hs(se,...U.map(J=>te(J,"\u540C\u7A9D"))));let oe=kr("",async()=>{let J=!h.has(Yo(O));oe.disabled=!0;try{if(!(await fetch("/api/island/personal",{method:"POST",headers:{"Content-Type":"application/json","X-Portal":"1"},body:JSON.stringify({op:"follow",app:"tide",target:Yo(O),on:J})})).ok)throw Error();J?h.add(Yo(O)):h.delete(Yo(O))}catch{oe.textContent="\u540C\u6B65\u5931\u8D25\uFF0C\u91CD\u8BD5";return}finally{oe.disabled=!1}Re()},"brHot");function Re(){let J=h.has(Yo(O));oe.textContent=J?"\u5DF2\u5173\u6CE8 \xB7 \u53D6\u6D88":"\u5173\u6CE8 "+Tp(O),oe.setAttribute("aria-pressed",String(J))}Re();let we=hs();C?.personal&&we.append(oe);let B=n().life;if((Object.keys(B.fish).find(J=>B.fish[J].uid===O)||B.young.some(J=>J.id===O))&&we.append(kr("\u5728\u6D45\u6E7E\u8DDF\u968F",()=>{u(),i(O)})),L.nest&&[...B.young,...B.archive].some(J=>J.nest===L.nest)&&we.append(kr("\u770B\u8FD9\u4E00\u7A9D",()=>{u(),s(L.nest)})),c.append(we),W.length){c.append(Qe("h3","\u4E0B\u4E00\u4EE3 \xB7 "+W.length+" \u5C3E"));for(let J of new Set(W.map(ye=>ye.nest)))c.append(hs(...W.filter(ye=>ye.nest===J).map(ye=>te(ye,"\u7B2C "+ye.nest+" \u7A9D"))))}let ee=L.genes;if(ee){c.append(Qe("h3","\u82B1\u7EB9\u4E0E\u6027\u683C"),Qe("p",Nr(ee)));for(let[J,ye]of[["bold","\u5927\u80C6"],["curiosity","\u597D\u5947"],["activity","\u6D3B\u8DC3"],["aggression","\u597D\u6597"]]){let ze=Qe("span","","brScale"),P=Qe("i");P.style.width=ll(ee[J]),ze.append(P);for(let Ue of Y)if(Ue.genes){let Ee=Qe("b");Ee.style.left=ll(Ue.genes[J]),Ee.style.background=Ue.sex==="\u96CC"?"#ffbe89":"#bcdbff",ze.append(Ee)}c.append(hs(Qe("small",ye),ze,Qe("small",Math.round(ee[J]*100)+" / 100")))}Y.length===2&&c.append(Qe("p","\u6A59\u70B9\u4E3A\u6BCD\u9C7C\uFF0C\u84DD\u70B9\u4E3A\u7236\u9C7C\u3002"+Xo(ee,Y[0].genes,Y[1].genes)))}c.append(Qe("h3","\u751F\u5E73\u8BB0\u5F55"));let ge=_.history.filter(J=>J.uid===O);for(let J of ge)c.append(hs(Qe("small",uu(J.at)),Qe("b",(J.nest?"\u7B2C "+J.nest+" \u7A9D \xB7 ":"")+J.action)));ge.length||c.append(Qe("p","\u5C1A\u65E0\u7E41\u80B2\u6216\u8FC1\u5F99\u8BB0\u5F55\u3002")),c.scrollTop=0};N(T??(E?z.find(O=>O.nest===E)?.uid||0:z[0]?.uid))}function x(){d("\u5E73\u884C\u6D45\u6E7E");let T=structuredClone({eco:n(),animals:e()}),E="grass",R=24,b,_=Qe("section"),C=document.createElement("input"),D=N=>{E=N,b=wp(T,E),z()},F=Ep([["grass","\u6D77\u8349\u4E30\u5EA6\u964D\u4F4E\u516D\u6210"],["waste","\u6BCF\u5929\u591A\u51FA 24 \u7C92\u6B8B\u9975"],["cloud","\u8FDE\u7EED\u4E09\u5929\u9634\u4E91\u8986\u76D6"]],E,D,"\u6539\u53D8\u5B9E\u9A8C\u7EC4\u6761\u4EF6");C.type="range",C.min="0",C.max="24",C.value="24",C.setAttribute("aria-label","\u6BCF\u6B65\u4E09\u5C0F\u65F6"),C.oninput=()=>{R=+C.value,z()},c.append(Qe("p",uu(T.eco.lastUpdate)+" \xB7 \u4ECE\u5F53\u524D\u6C34\u4F53\u590D\u5236\u4E24\u4EFD\uFF0C\u6309\u76F8\u540C\u7684\u592A\u9633\u9AD8\u5EA6\u63A8\u6F14\u4E09\u5929\u3002\u53EA\u6539\u53D8\u53F3\u7EC4\u7684\u4E00\u4E2A\u6761\u4EF6\u3002"),F,C,_,Qe("p","\u91C7\u7528\u6D45\u6E7E\u751F\u6001\u6A21\u578B\uFF0C\u56FA\u5B9A\u8D77\u59CB\u9C7C\u7FA4\u4E0E\u80B2\u5E7C\u540D\u5355\uFF0C\u4E0D\u5199\u56DE\u539F\u7F38\u3002\u6355\u98DF\u5C3E\u6570\u7531\u6A21\u578B\u4E2D\u7684\u751F\u7269\u91CF\u6298\u7B97\u3002"));function z(){let{a:N,b:O,t:L}=b[R];_.replaceChildren(hs(Qe("b",L+" \u5C0F\u65F6"),Qe("small","\u5BF9\u7167\u7EC4"),Qe("small","\u5B9E\u9A8C\u7EC4"))),["\u6C34\u8D28","\u6EB6\u6C27","\u5E9F\u7269","\u6D6E\u6E38\u690D\u7269","\u8349\u7901\u5E87\u62A4","\u9975\u9C7C\u4E30\u5EA6","\u65B0\u589E\u6355\u98DF"].forEach((U,W)=>{let Y=oe=>W===6?oe+" \u5C3E":ll(oe),te=hs(Qe("span",U),Qe("span",Y(N[W])),Qe("span",Y(O[W]))),se=Math.max(1,N[W],O[W]);for(let oe=1;oe<=2;oe++)te.children[oe].style.setProperty("--len",ll((oe===1?N[W]:O[W])/se));_.append(te)})}D(E)}let g=0,p=!1,f="",S=()=>{try{return JSON.parse(localStorage.getItem("reef-notes-24")||"[]")}catch{return[]}};function v(T){Date.now()-g>18e3&&!p&&(f=T)}function y(T){if(!f||p||a.open)return;let E=f;f="",p=!0,g=Date.now();try{let R=document.createElement("canvas"),b=Math.min(1,800/Math.max(T.width,T.height));R.width=T.width*b,R.height=T.height*b,R.getContext("2d").drawImage(T,0,0,R.width,R.height);let _=R.toDataURL("image/jpeg",.79),C=[{title:E,at:g/1e3,data:_},...S()].slice(0,10);for(;C.length;)try{localStorage.setItem("reef-notes-24",JSON.stringify(C));break}catch{C.pop()}}catch{}finally{p=!1}}function w(){d("\u6C34\u4E0B\u7559\u5F71");let T=S();c.append(Qe("p","\u89C2\u8D4F\u65F6\u81EA\u52A8\u8BB0\u5F55\u7ED3\u5BF9\u3001\u5B75\u5316\u3001\u62A4\u5375\u548C\u8FFD\u9010\u53D1\u751F\u65F6\u7684\u955C\u5934\u3002\u672C\u673A\u6700\u591A\u4FDD\u7559\u6700\u8FD1 10 \u5F20\uFF0C\u70B9\u7167\u7247\u53EF\u4FDD\u5B58\u3002")),T.length||c.append(Qe("p","\u8FD8\u6CA1\u6709\u81EA\u52A8\u7559\u5F71\u3002\u4E5F\u53EF\u4EE5\u7528\u6D45\u6E7E\u53F3\u4E0A\u89D2\u7684\u76F8\u673A\u624B\u52A8\u62CD\u7167\u3002"));for(let E of T){if(!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(E.data))continue;let R=document.createElement("a"),b=new Image;b.src=E.data,b.alt=E.title,R.href=E.data,R.download="\u6D45\u6E7E-"+Math.floor(E.at)+".jpg",R.append(b,Qe("small",uu(E.at)+" \xB7 "+E.title)),c.append(R)}}return{family:m,compare:x,request:v,capture:y,gallery:w}}var oT=Number.isSafeInteger;var Cp=n=>Math.max(n.mother.generation,n.father.generation)+1;var S1=3600,Vs=24*S1;var Rp=[[473,663,54,8,25,12],[1142,649,42,9,28,14],[320,590,36,7,20,9],[1003,704,60,8,26,13],[1240,590,48,9,27,12],[550,690,30,6,18,8],[437,639,45,6,16,8],[1083,680,33,7,19,10]];var du=n=>{let e=1e4*Math.sin(n*7.81+1.3);return e-Math.floor(e)};function w1(n,e,t,i){let s=t+Rp[n][4]*Vs+Math.round((i-.5)*Vs);return{sex:e,born:t,mature:s,elder:t+Math.round((216+138*i)*Vs),marking:i}}function T1(n,e){return{mother:e.kin?.mother.marking??n.fish[e.mother].marking,father:e.kin?.father.marking??n.fish[e.father].marking,variation:e.variation}}function E1(n,e){let{mother:t,father:i,variation:s}=T1(n,e);return .4*(t+i)+.2*s}function Ip(n,e){let{k:t,x:i,y:s,mother:r,father:o,paired:a,laid:c,hatch:l,count:h}=e,u=[];for(let d=0;d<e.count;d++){let m=1e3+(e.id-1)*2+d,x=du(m),g=structuredClone(e.kin),p=Cp(g),f=E1(n,{mother:r,father:o,variation:x,kin:g}),S=w1(t,du(m+19)<.5?"\u96CC":"\u96C4",l,f),v=l+Rp[t][3]*Vs+Math.round((f-.5)*Vs),y=S.mature+Vs+Math.round(du(m+31)*Vs),w=lp(m,g.mother.genes,g.father.genes);u.push({id:m,kin:g,genes:w,generation:p,nest:e.id,k:t,x:i,y:s,mother:r,father:o,...S,grown:v,depart:y,variation:x,paired:a,laid:c,count:h})}return u}var vT=Number.isSafeInteger;function Zo(n){let e=[...n.young,...n.archive||[]].sort((i,s)=>i.id-s.id);return[...new Set([...n.nests.map(i=>i.id),...e.map(i=>i.nest)])].sort((i,s)=>s-i).map(i=>{let s=n.nests.find(a=>a.id===i),r=e.filter(a=>a.nest===i),o=s||r[0];return{id:i,nest:s,kids:r,mother:o.mother,father:o.father,k:o.k}})}function fu(n,e){let t=Zo(n).find(h=>h.id===e);if(!t)return null;let{nest:i,kids:s}=t,r=s[0];if(i?i.laid>n.now:!r?.laid||r.count!==s.length)return null;let o=i?{...i}:{id:e,k:r.k,x:r.x,y:r.y,mother:r.mother,father:r.father,laid:r.laid,paired:r.paired,hatch:r.born,count:s.length},a=i?Ip(n,i):s.map(h=>({...h})),c=i?o.hatch+12:Math.min(n.now,...a.map(h=>h.depart)),l=c-o.hatch>120?31:10+Math.min(12,c-o.hatch);return{nest:o,young:a,preview:!!i,until:c,length:l}}var Pp=n=>Math.min(1,Math.max(0,n));function Lp(n,e){let{laid:t,hatch:i}=n.nest,s=Math.min(n.length,Math.max(0,e)),r=s<8?t+(i-t-2)*s/8:s<=22?i+(s-10):i+12+(n.until-i-12)*Pp((s-22)/9),o=Pp((r-t)/(i-t)),a=s<8?o<.4?"\u5375\u9EC4\u521D\u73B0":o<.8?"\u80DA\u80CE\u663E\u5F62":"\u5373\u5C06\u7834\u58F3":s<10?"\u5373\u5C06\u7834\u58F3":s<14?"\u7834\u58F3\u800C\u51FA":s<=22?"\u521D\u6B21\u6E38\u52A8":r>=n.young[0].mature?"\u957F\u6210\u6210\u9C7C":r>=n.young[0].grown?"\u5E7C\u9C7C\u6210\u957F":"\u4ED4\u9C7C\u6210\u957F";return{at:r,phase:a,progress:o,elapsed:s}}function A1(n,e){let t=e.web;return!!n&&t.since===n.since&&t.captures>n.captures&&t.lastCatch<=e.lastUpdate&&e.lastUpdate-t.lastCatch<=20}function Dp(n,e){let i=new Uo;i.setAttribute("position",new at([-1,-.5,0,1,-.5,0,1,.5,0,-1,.5,0],3)),i.setIndex([0,1,2,0,2,3]);let s=new En(new Float32Array(68),4);i.setAttribute("pose",s.setUsage(Cr));let r={light:e,time:{value:0},opacity:{value:1}},o=new mt(i,new st({uniforms:r,transparent:!0,depthWrite:!1,side:It,vertexShader:`
  attribute vec4 pose;
  varying vec2 v;
  varying float predator,phase;
  uniform float time;
  void main(){
   v=position.xy;
   predator=step(30.,abs(pose.z));
   phase=time*9.+float(gl_InstanceID)*2.4;
   vec2 p=v*vec2(pose.z,abs(pose.z));
   p.y-=smoothstep(.1,.8,-v.x)*sin(phase)*abs(pose.z)*.089;
   float s=sin(pose.w),c=cos(pose.w);
   vec2 at=vec2(pose.x,900.-pose.y)+mat2(c,s,-s,c)*p;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(at,38.+mod(float(gl_InstanceID)*7.,51.),1.);
  }`,fragmentShader:`
  varying vec2 v;
  varying float predator,phase;
  uniform float light,opacity;
  void main(){
   float x=(v.x+.07)/.76,y=v.y;
   float height=(.187+.042*predator)*sqrt(max(0.,1.-x*x))*(.9+.29*x);
   float d=max(abs(y)-height,abs(x)-1.);
   float fin=max(max(v.x+.56,-.95-v.x),max(abs(y)-(-.55-v.x)*.64,(-.69-v.x)*.39-abs(y)));
   float aa=clamp(fwidth(y)*.78,.008,.135);
   float shape=1.-smoothstep(-aa,aa,min(d,fin));
   if(shape<.02)discard;
   float band=1.-smoothstep(.025,.085,abs(y-.02-.02*x));
   float shine=pow(.5+.5*sin(phase*.37+x*3.9),6.);
   vec3 dorsal=mix(vec3(.05,.43,.56),vec3(.035,.23,.40),predator);
   vec3 col=mix(vec3(.72,.92,.92),dorsal,smoothstep(-.17,.1,y));
   col+=band*(mix(vec3(.19,.36,.32),vec3(.95,.56,.13),predator)+.38*shine);
   col=mix(col,vec3(.98,.66,.22),step(fin,d)*(.44+.52*predator));
   col=mix(col,vec3(.014,.066,.127),1.-smoothstep(.037,.037+aa,length(v-vec2(.419,.037))));
   col*=vec3(.13+.87*light,.38+.62*light,.63+.37*light);
   col+=vec3(.03,.5,.62)*(1.-light)*band*(.4+.55*shine);
   gl_FragColor=vec4(col,opacity*shape);
  }`}));o.material.forceSinglePass=!0,o.frustumCulled=!1,o.renderOrder=4,i.instanceCount=0,n.add(o);let a=null,c=-1e5,l=1,h=0,u=0,d=0,m=0;function x(v,y,w=!1){v?.web&&(!w&&A1(a,v)&&(c=y/15,l=v.web.captures%2?1:-1),a=v.web,w&&(c=-1e5,u=a.forage,d=a.hunters))}let g=v=>{let y=Math.min(1,Math.max(0,v));return y*y*(3-2*y)};function p(v,y,w){if(!a)return;let T=v/15,E=T-c,R=1-Math.exp(-w*.72);u+=R*(a.forage-u),d+=R*(a.hunters-d);let b=Math.min(16,Math.round((6+u*10)*[.46,.76,1][y])),_=T*.091,C=808+159*Math.sin(_)+56*Math.cos(.204*T),D=295+44*Math.cos(.176*T)+17*Math.sin(.47*T),F=Math.tanh(3.8*(Math.cos(_)*.78-.53*Math.sin(.204*T))),z=g(E/2.4)*(1-g((E-3)/2.3)),N=g((E-1.75)/.78)*(1-g((E-2.58)/3.8));m=0;for(let B=0;B<b;B++){let q=B*2.39996,ee=Math.sqrt(B),ge=B===0?1-g((E-2.35)/.32)+g((E-8)/3):1,J=C+ee*(29+23*N)*Math.sin(q+.24*Math.sin(T+q))+l*N*(B?62:0)+(B===0?-l*57:9*Math.sin(T*.84+q)),ye=D+ee*(10+14*N)*Math.cos(q+.16*Math.sin(.79*T+q))+(B?6*Math.cos(.93*T+q):0),ze=F*(1-N)+l*N,P=ze<0?-1:1,Ue=(11+2.7*Math.sin(q))*ge*(.36+.64*Math.abs(ze));Ue>.45&&s.setXYZW(m++,J,ye,P*Ue,.16*Math.sin(T*.93+q))}let O=g(E/2.42),L=g((E-2.43)/3.8),U=275*Math.sin(.064*T+1.4),W=117+28*Math.sin(.32*T),Y=g(E/.96)*(1-g((E-5)/3)),te=l*(-291+217*O+285*L),se=(1-Y)*Math.tanh(4*Math.cos(.064*T+1.4))+Y*l,oe=C+U*(1-Y)+Y*te,Re=D+W*(1-Y)+Y*(104*(1-O)+97*L),we=(36+7*d)*(.85+.15*Math.abs(se));s.setXYZW(m++,oe,Re,(se<0?-1:1)*we,se*(Y*(.44*(1-z)-.64*L)+.16*Math.cos(.32*T))),r.time.value=T%6283.1853,r.opacity.value=.77+.13*z,i.instanceCount=m,s.needsUpdate=!0,h=C}function f(v){if(!m)return;if(v==="hunter")return{x:s.getX(m-1),y:s.getY(m-1)};let y=0;for(let w=0;w<m-1;w++)y+=s.getY(w);return{x:h,y:y/Math.max(1,m-1)}}function S(v,y,w){let T=null,E=1;for(let R=m-1;R>=0;R--){let b=v-s.getX(R),_=y-s.getY(R),C=Math.abs(s.getZ(R)),D=s.getW(R),F=Math.cos(D),z=Math.sin(D),N=Math.hypot((b*F-_*z)/(.96*C+w*.52),(b*z+_*F)/(.27*C+w));N<E&&(E=N,T={kind:R===m-1?"hunter":"school",score:N})}return T}return{sync:x,move:p,focus:f,hit:S,get x(){return h||800}}}var{sin:mn,cos:Up,hypot:hl,atan2:Np,min:ul,max:Bn}=Math,Jo=n=>Bn(0,ul(1,n)),Hr=n=>{let e=Jo(n);return e*e*(3-2*e)},xu=(n,e)=>{let t=Jo((e-n.born)/(n.grown-n.born)),i=Jo((e-n.grown)/(n.mature-n.grown));return .23+.31*t+.46*i},$o=(n,e)=>e>=n.elder?"\u8001\u5E74":e>=n.mature?"\u6210\u5E74":e>=n.grown?"\u5E7C\u9C7C":"\u4ED4\u9C7C",mu=(n,e)=>(n-(e-1)*.5)*13.4,Fp=n=>-4+2*n,gu=1.18;function pu(n,e,t,i,s,r,o,a){let c=o?1:-1,l=t*(.265+.043*mn(r))+r,h=l*3.31+r,u=l+.134*mn(h)+.045*mn(2*h),d=45+118*s,m=14+35*s,x=d*mn(u)+8.2*mn(l*1.84+r),g=-35-51*s+m*Up(.73*l+r)+8*mn(u*1.52),p=270+(.44*d+6)*Up(u)+10*mn(r);if(i>=11)return n.set(e.x+x,e.y+g,p);let f=Bn(0,i),S=Hr(f/1.04),v=Hr((f-.79)/2.3),y=Hr((f-2)/9),w=mu(o,a)+c*(6*S+16*v+2.4*f+.87*mn(2.4*f)),T=Fp(o)-12*S-14*v-2.3*f+2.2*mn(f),E=322+6*v-4*f;return n.set(e.x+w+(x-w)*y,e.y+T+(g-T)*y,E+(p-E)*y)}var Br=new G,zr=new G,Vr=new G;function C1(n,e,t,i,s=i.now,r=s-e.born,o=e.count||1){let a=e.id*2.399963%(Math.PI*2),c=xu(e,s),l=e.id%2,h=r-gu*l;pu(Br,e,t,h,c,a,l,o),pu(Vr,e,t+.075,h+.075,c,a,l,o),pu(zr,e,t-.075,h-.075,c,a,l,o);let u=Vr.x-zr.x,d=Vr.y-zr.y,m=Vr.z-zr.z,x=Np(m,u),g=Np(d,hl(u,m)+.92),p=hl(u,d,m)/.15,f=t*(6.95+mn(a))+a+.92*mn(t*(.265+.043*mn(a))*3.31+4*a)+3.2*Hr(h/1.14),S=(m*(Vr.x+zr.x-2*Br.x)-u*(Vr.z+zr.z-2*Br.z))/(.14+u*u+m*m)*33;n.pose(Bn(36,ul(1564,Br.x)),Bn(78,ul(735,Br.y)),Br.z,x,g,f%(Math.PI*200),S,p),n.obj.scale.multiplyScalar(c*(.025+.975*Hr((h+.02)/1.24)));let v=n.obj.material.uniforms;v.youth&&(v.youth.value=1-Jo((c-.23)/.77)),v.marking&&(v.marking.value=e.marking)}function dl(n,e,t){let i=new An(1,1),s=32,r=new En(new Float32Array(s*4),4);i.setAttribute("clutch",r);let o=new Ii(i,new st({transparent:!0,depthWrite:!1,uniforms:{t:e,sun:t},vertexShader:`
   attribute vec4 clutch;
   varying vec2 st; varying vec4 egg;
   void main(){st=uv*2.-1.;egg=clutch;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
  `,fragmentShader:`
   varying vec2 st;varying vec4 egg;uniform float t,sun;
   float disk(vec2 p,float r,float aa){return 1.-smoothstep(r-aa,r+aa,length(p));}
   void main(){
    if(egg.z>.5){
     // Four ribbon leaves around a folded, waxy green cradle.
     float h=st.y*.5+.5;
     vec3 c=vec3(0.);float opacity=0.;
     for(int i=0;i<4;++i){
      float side=float(i)-1.5;
      float u=h*(1.+abs(side)*(.16+.10*sin(egg.x+side)));
      if(u>1.)continue;
      float arch=sin(3.14159*u);
      float bend=.12*sin(4.3*u+egg.x+sin(.69*t+egg.x))+.043*sin(1.8*t+side+u);
      float x=st.x-side*(.047+.47*u)-bend*arch;
      float width=.019+(.17+.053*cos(9.*u+side))*pow(max(0.,arch),.57);
      float across=x/width;
      float d=abs(across);
      if(d>=1.)continue;
      float edge=1.-smoothstep(.83,1.,d);
      float ridge=pow(max(0.,1.-d),8.);
      float sheen=.52+.48*sin(3.2*across+6.*u+side);
      vec3 leaf=mix(vec3(.022,.132,.195),vec3(.19,.56,.47),.52*u+.33*sheen);
      leaf+=vec3(.18,.185,.077)*(ridge+.68*pow(u,3.)+d*d*.5);
      leaf*=.94+.055*sin(42.*u+3.2*d);
      c=mix(c,leaf,edge);opacity=max(opacity,edge);
     }
     // Two overlapping bracts curl towards the shells, with a pale vein
     // and a softly scalloped upper edge. Height is independent of stem length.
     vec2 local=vec2(st.x*31.,(1.-h)*egg.y);
     for(int i=0;i<2;i++){
      float side=i==0?-1.:1.;
      vec2 a=local-vec2(side*6.7,19.4);
      vec2 b=vec2(a.x*.88-side*.47*a.y,a.y*.88+side*.47*a.x);
      b.y+=.032*b.x*b.x;
      float r=length(b/vec2(13.7,7.2));
      float bract=1.-smoothstep(.91,1.,r);
      vec3 jade=mix(vec3(.026,.186,.209),vec3(.45,.70,.39),clamp(.7-b.y*.077,0.,1.));
      float vein=exp(-abs(b.y)*1.6);
      float rib=cos(2.15*b.x+abs(b.y)*1.8);
      jade+=vec3(.25,.27,.14)*(.64*vein+.11*rib+.65*smoothstep(.72,.96,r));
      c=mix(c,jade,bract);opacity=max(opacity,bract);
     }
     if(opacity<.01)discard;
     gl_FragColor=vec4(c*(.24+.76*sun),opacity*egg.w*smoothstep(0.,.16,h));
     return;
    }
    // A soft membrane parts along a curved seam, then the halves drift apart.
    float f=egg.y,age=egg.w;
    float splitMembrane=smoothstep(0.,1.23,age);
    float lift=smoothstep(.2,3.75,age);
    float swing=sin(egg.x+2.6*t);
    vec2 uv=st*2.;
    float aa=clamp(fwidth(uv.x)*.59,.012,.14);
    uv.y-=.84*lift;
    float seam=.085*sin(6.*uv.y+egg.x)+.047*cos(11.*uv.y);
    float gap=splitMembrane*(.39+.20*uv.y)+.34*lift;
    float face=sign(uv.x-seam);
    uv.x-=face*gap;
    uv.x+=.029*swing*(1.-splitMembrane)*smoothstep(.65,1.,f)*uv.y;
    uv.x*=1.+.135*uv.y;
    float r=length(uv);
    if(r>1.+aa)discard;
    float opacity=(1.-smoothstep(1.-aa,1.+aa,r))*(1.-smoothstep(.83,3.8,age));
    opacity*=mix(1.,smoothstep(-aa,aa,face*(uv.x-seam)),smoothstep(0.,.3,age));
    float rim=smoothstep(.71,1.,r);
    vec3 shell=mix(vec3(.94,.51,.19),vec3(.61,.86,.93),smoothstep(.04,.9,f));
    vec3 c=shell*(.80+.21*uv.y);
    float yolk=disk((uv+vec2(.10,.23))*vec2(1.,1.25),.52-.27*f,.08+aa);
    c=mix(c,vec3(1.,.59,.15)+.19*uv.y,yolk);
    // A spine curled around the yolk untucks as the silvery eye develops.
    vec2 p=uv-vec2(.04*sin(t*1.15+egg.x),.015*swing);
    float curl=abs(length((p+vec2(0.,.085))*vec2(.9,1.))-.42);
    float spine=(1.-smoothstep(.046,.13+aa,curl))*smoothstep(-.35,.2,p.y-p.x);
    float head=disk((p-vec2(.23,.23))*vec2(1.,1.12),.295,aa+.041);
    float young=max(head,spine)*smoothstep(.12,.74,f);
    c=mix(c,vec3(.84,.46,.18)+.22*p.y,young);
    vec2 eye=p-vec2(.28,.29);
    float pigment=smoothstep(.32,.79,f);
    c=mix(c,vec3(.98,.94,.74),pigment*disk(eye,.194,aa));
    c=mix(c,vec3(.026,.072,.13),pigment*disk(eye,.147,aa));
    c+=.91*pigment*disk(eye-vec2(-.041,.057),.044,aa);
    c=mix(c,vec3(.71,.88,.90),smoothstep(.10,.86,age));
    c=mix(c,vec3(1.,.96,.81),.92*rim);
    c+=vec3(.53,.63,.68)*disk((uv-vec2(-.32,.54))*vec2(1.,1.93),.174,.10+aa);
    c+=vec3(.46,.60,.67)*disk(uv-vec2(-.53,.33),.064,.041+aa);
    gl_FragColor=vec4(c*vec3(.36+.64*sun,.55+.45*sun,.71+.29*sun),opacity*(.79+.21*rim-.39*splitMembrane));
   }
  `}),s);o.frustumCulled=!1,o.visible=!1,o.renderOrder=994,n.add(o);let a=new Map,c=new ht,l=new G,h=null,u=[],d=[],m=1,x=!1,g=!1;function p(E,R){let b=h;h=E,u=h.young,d=h.nests.map(_=>({..._}));for(let[_,C]of a)u.some(D=>D.id===_)||(n.remove(C.obj),C.obj.material.dispose(),a.delete(_));for(let _ of u){if(!a.has(_.id)){let F=R.find(L=>L.id===_.mother),z=R.find(L=>L.id===_.father),N=(F.L+z.L)/2,O=Ur({k:_.k,L:N,seed:_.marking,genes:_.genes},e,t);O.obj.visible=!1,a.set(_.id,O),n.add(O.obj)}let C=a.get(_.id);Wo(C,_,h.now);let D=b?.nests.some(F=>F.id===_.nest)&&h.now-_.born<18;(h.now-_.born>=18||C.start>e.value)&&(C.start=void 0),(D||C.start==null&&h.now-_.born<14)&&(C.start=e.value-(D?0:Bn(0,h.now-_.born))),C.count=_.count||u.filter(F=>F.nest===_.nest).length,d.some(F=>F.id===_.nest)||d.push({..._,id:_.nest,laid:_.laid??_.born,hatch:_.born,count:C.count})}S()}function f(E,R){if(R!=null)return R-E.hatch;let b=a.get(1e3+2*(E.id-1))?.start;return b!=null?Bn(0,e.value-b):h.now-E.hatch}function S(E){let R=0;x=!1;for(let b of d){let _=f(b,E);if(E==null&&_>=14)continue;x||=_>=0;let C=Bn(57,(b.k===2?670:747)-b.y)+14;if(c.makeScale(62,C,1).setPosition(b.x,900-b.y+14-C*.5,158),o.setMatrixAt(R,c),r.setXYZW(R++,b.id,C,1,E==null?1-Hr((_-7)/7):1),(E??h.now)<b.laid)continue;let D=_>=0?1:Jo(((E??h.now)-b.laid)/(b.hatch-b.laid));for(let F=0;F<b.count;F++){let z=_-gu*F;if(z>=3.8)continue;let N=12.7+.58*mn(F+b.id);c.makeRotationZ(-mu(F,b.count)*.021+.086*mn(F*7.3+b.id)),c.scale(l.set(N*2,N*2.78,1)),c.setPosition(b.x+mu(F,b.count),900-b.y-Fp(F),317+F),o.setMatrixAt(R,c),r.setXYZW(R++,b.id+F,D,0,Bn(-1,z))}}o.count=R,o.visible=R>0,R&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}function v(E,R,b){if(!h)return;(b!=null||x||g)&&S(b),g=b!=null;let _=[2,6,12][m],C=R?.type==="young"&&u.findIndex(D=>D.id===R.id)>=_;u.forEach((D,F)=>{let z=a.get(D.id),N=b!=null?b-D.born:z.start!=null?Bn(0,e.value-z.start):h.now-D.born;z.obj.visible=N>=gu*(D.id%2)&&(F<_-(C?1:0)||C&&R.id===D.id),(z.obj.visible||R?.type==="young"&&R.id===D.id)&&C1(z,D,E/15,h,b??h.now,N,z.count)})}function y(E){if(!(!E||!h))if(E.type==="young"){let R=a.get(E.id)?.obj;if(R)return{x:R.position.x,y:900-R.position.y}}else return h.nests.find(R=>R.id===E.id)}function w(E,R,b){if(h){for(let _ of u){let C=a.get(_.id).obj;if(C.visible&&hl((E-C.position.x)/Bn(b,.43*C.scale.x),(R+C.position.y-900)/Bn(b,.22*C.scale.x))<1)return{type:"young",id:_.id}}for(let _ of h.nests)if(h.now>=_.laid&&hl(E-_.x,R-_.y+4)<Bn(17,b))return{type:"nest",id:_.id}}}function T(){for(let E of a.values())n.remove(E.obj),E.obj.material.dispose();a.clear(),n.remove(o),o.dispose(),i.dispose(),o.material.dispose(),h=null,u=[],d=[]}return{update:p,position:y,hit:w,animate:v,dispose:T,setLevel(E){m=E},get count(){return ul([2,6,12][m],u.length)}}}var gn=n=>document.getElementById(n),fl=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)},Op=n=>String(Math.floor(n)).padStart(2,"0"),yu=(n,e)=>{gn(n).textContent!==e&&(gn(n).textContent=e)};function kp(n,e,t,i){let s=gn("cinema"),r=gn("seek"),o=new wn,a={value:0},c=gn("play"),l,h=null,u=!1,d=0,m=!1,x=v=>{u=v,c.setAttribute("aria-label",u?"\u6682\u505C":d>=l.length?"\u91CD\u65B0\u64AD\u653E":"\u64AD\u653E"),gn("playIcon").setAttribute("d",u?"M8 5v14m8-14v14":"M7 4l12 8-12 8Z")};function g(){d>=l.length&&(d=0),x(!u)}c.onclick=g,gn("photo").appendChild(gn("snapshot").firstElementChild.cloneNode(!0)),gn("photo").onclick=i,gn("exitFilm").onclick=()=>t(!0),gn("backLive").onclick=()=>t(!1),r.onpointerdown=()=>{m=u,x(!1)},r.oninput=()=>{d=Number(r.value),x(!1)},r.onpointerup=()=>{m&&d<l.length&&x(!0),m=!1},r.onpointercancel=()=>{m=!1};function p(v,y){l=v,d=0,m=!1;let w=v.nest;h=dl(o,a,e),h.update({nests:[w],young:v.young,now:w.laid},y),n.add(o),gn("filmTitle").textContent=(w.k===2?"\u5C0F\u4E11\u9C7C":Pt[w.k][0])+" \xB7 \u7B2C "+w.id+" \u7A9D",gn("filmType").textContent=v.preview?"\u5B75\u5316\u9884\u6F14\u3000/\u3000\u6A21\u62DF\u753B\u9762":"\u6210\u957F\u56DE\u770B\u3000/\u3000\u6839\u636E\u8BB0\u5F55\u91CD\u73B0",gn("filmHint").textContent=v.preview?"\u4EC5\u5728\u5F53\u524D\u9875\u9762\u9884\u6F14\uFF0C\u9C7C\u7F38\u6309\u4E0A\u6D77\u65F6\u95F4\u8FD0\u884C":"\u91CD\u73B0\u751F\u957F\u8FC7\u7A0B\uFF0C\u9C7C\u7F38\u7EE7\u7EED\u8FD0\u884C",s.hidden=!1,document.body.classList.add("watching"),r.max=String(v.length),r.value="0",x(!0),c.focus({preventScroll:!0})}function f(){h&&(h.dispose(),n.remove(o),h=null,s.hidden=!0,document.body.classList.remove("watching"))}function S(v,y,w,T){u&&(d=Math.min(d+v,l.length)),u&&d>=l.length&&x(!1);let{at:E,phase:R,progress:b}=Lp(l,d),_=l.nest,C=new Date((E+28800)*1e3).toISOString().slice(5,10).replace("-","/"),D=E<_.hatch?d<8?"\u5B75\u5316 "+Math.floor(b*100)+"%":"\u7834\u58F3\u524D "+Math.ceil(_.hatch-E)+" \u79D2":E-_.hatch<60?"\u51FA\u751F "+Math.floor(E-_.hatch)+" \u79D2":E-_.hatch<3600?"\u51FA\u751F "+Math.floor((E-_.hatch)/60)+" \u5206\u949F":E-_.hatch<86400?"\u51FA\u751F "+Math.floor((E-_.hatch)/3600)+" \u5C0F\u65F6":"\u51FA\u751F "+Math.floor((E-_.hatch)/86400)+" \u5929";yu("filmDate",C+" "+Vt(E)+" \xB7 "+D),yu("filmPhase",R),yu("filmLength",Op(d)+" / "+Op(l.length)+"s"),r.value=String(d),r.style.setProperty("--progress",(d/l.length*100).toFixed(2)+"%"),a.value=d,h.animate(d*15,null,E);let F=fl((d-9.8)/5.5),z=fl((d-21)/9),N=102-19*fl(d/8)+F*133+z*292,O=86-17*fl(d/8)+F*103+z*160,L=Math.max(1,Math.min(13,y/(T*N),w/(T*O*1.38)));return{x:_.x,y:_.y-4-31*F-34*z+Math.min(28,w*.046)/(L*T),z:L}}return{get active(){return!!h},open:p,end:f,draw:S,toggle:g,get filename(){return(l.preview?"\u5B75\u5316\u9884\u6F14":"\u6210\u957F\u56DE\u770B")+"-\u7B2C"+l.nest.id+"\u7A9D-"+d.toFixed(1)+"s"}}}function Bp(n){let e=new Map,t=240,i=132,s=new Uint8Array(t*i*4),r=new is,o=new Li(-.64,.64,.352,-.352,.1,2500);o.position.z=1500;let a=document.createElement("canvas");a.width=t,a.height=i;let c=a.getContext("2d"),l=c.createImageData(t,i);return(h,u,d=!1,m=h.genes)=>{let x=[h.k,h.uid??h.id,u,d,m?.hue,m?.density,m?.build,m?.rare].join("/");if(e.has(x))return e.get(x);let g=new On(t,i,{samples:2}),p=Ur({k:h.k,L:1,seed:u,marking:u,genes:m},{value:1.1},{value:1}),f=n.getRenderTarget(),S=n.getClearColor(new tt),v=n.getClearAlpha();try{p.pose(0,900,127,0,0,.32,0,.23),p.obj.material.uniforms.youth.value=d?.78:0,p.obj.position.y=h.k===3?-.08:0,p.obj.scale.setScalar((h.k===3?.88:1.04)/(1+.18*Math.max(0,(m?.build??.5)-.5))),r.add(p.obj),n.setRenderTarget(g),n.setClearColor(0,0),n.render(r,o),n.readRenderTargetPixels(g,0,0,t,i,s);for(let w=0;w<i;w++)l.data.set(s.subarray(4*t*w,4*t*(w+1)),(i-1-w)*t*4);c.putImageData(l,0,0);let y=a.toDataURL();return e.size>=64&&e.delete(e.keys().next().value),e.set(x,y),y}finally{r.remove(p.obj),p.obj.material.dispose(),n.setRenderTarget(f),n.setClearColor(S,v),g.dispose()}}}var{sin:bt,cos:Dt,abs:vu,sqrt:_u,pow:UT,PI:di}=Math,Yt=di*2,zp=[["\u7EFF\u6D77\u9F9F","Chelonia mydas","\u524D\u80A2\u5212\u8FC7\u4E00\u9053\u5F27\u7EBF\uFF0C\u63A5\u7740\u6ED1\u7FD4\u4E00\u6BB5\u3002\u7B49\u4E00\u7B49\uFF0C\u80FD\u770B\u89C1\u5B83\u5411\u6C34\u9762\u6362\u6C14\u3002"],["\u84DD\u70B9\u9CD0","Taeniura lymma","\u770B\u80F8\u9CCD\u8FB9\u7F18\u8D77\u4F0F\u7684\u6CE2\u7EB9\uFF0C\u4E00\u8DEF\u4F20\u5230\u8EAB\u540E\u7EC6\u957F\u7684\u5C3E\u5DF4\u3002"],["\u6D77\u9A6C","Hippocampus sp.","\u559C\u6B22\u5F85\u5728\u53F3\u4FA7\u7901\u4E1B\u3002\u5C0F\u5C0F\u7684\u80CC\u9CCD\u5FEB\u901F\u6247\u52A8\uFF0C\u5377\u5C3E\u8F7B\u8F7B\u7ED5\u4F4F\u679D\u68A2\u3002"],["\u7901\u7AE0\u9C7C","Octopus sp.","\u4ECE\u53F3\u4FA7\u7901\u6D1E\u91CC\u63A2\u51FA\u8155\u8DB3\uFF0C\u6E38\u5230\u4EAE\u5904\u65F6\uFF0C\u76AE\u80A4\u9010\u6E10\u8F6C\u6210\u73CA\u745A\u7EA2\u3002"],["\u6E05\u6D01\u867E","Lysmata amboinensis","\u767D\u8272\u89E6\u987B\u5728\u6C34\u6D41\u4E2D\u6446\u52A8\uFF0C\u5076\u5C14\u8DC3\u51FA\u5DE6\u8FB9\u7684\u73CA\u745A\u4E1B\u3002"],["\u5BC4\u5C45\u87F9","Paguroidea","\u5728\u6C99\u5730\u4E0A\u6765\u56DE\u8D70\u52A8\uFF0C\u5230\u4E24\u7AEF\u65F6\u4F1A\u505C\u4E0B\u811A\u6B65\u6362\u4E00\u53EA\u58F3\u3002"],["\u6D77\u661F","Asteroidea","\u6CBF\u6C99\u5E95\u7F13\u6162\u79FB\u52A8\uFF0C\u4E94\u6761\u8155\u4E0A\u5E03\u6EE1\u7EC6\u5C0F\u7684\u6D45\u8272\u9897\u7C92\u3002"],["\u5976\u5634\u6D77\u8475","Entacmaea quadricolor","\u89E6\u624B\u672B\u7AEF\u50CF\u4E00\u9897\u9897\u5C0F\u6C34\u73E0\u3002\u5C0F\u4E11\u9C7C\u4F1A\u94BB\u8FDB\u89E6\u624B\u4E4B\u95F4\uFF0C\u53C8\u5F88\u5FEB\u6E38\u51FA\u53BB\u3002"],["\u591C\u5149\u866B","Noctiluca scintillans","\u767D\u5929\u53EA\u6709\u70B9\u70B9\u5FAE\u5149\u3002\u591C\u91CC\u8F7B\u6572\u6C34\u9762\uFF0C\u9644\u8FD1\u4F1A\u6CDB\u8D77\u84DD\u8272\u8367\u5149\u3002"]],bu=new Map;function R1(n){let e=new ei,t=[],i=G,s=16772027,r=16757575,o=463657,a=15087398,c=16383999,l=9017681;function h(g,p,f,S,v){e.grid(f,S,g,v);for(let y=0;y<(f+1)*(S+1);y++)t.push((p>>16)/255,(p>>8&255)/255,(p&255)/255)}function u(g,p,f,S,v,y,w=y,T=y,E=10,R=7){h(g,p,R,E,(b,_)=>[f+y*bt(di*b)*Dt(Yt*_),S+w*Dt(di*b),v+T*bt(di*b)*bt(Yt*_)])}function d(g,p,f,S,v,y=10,w=6,T=1){let E=new Eo(f.map(_=>new i(..._))),R=[],b=new i(0,0,1);for(let _=0;_<=y;_++){let C=_/y,D=E.getTangent(C);vu(D.dot(b))>.995&&(b=new i(0,1,0));let F=new i().crossVectors(D,b).normalize();b=new i().crossVectors(F,D).normalize(),R.push([E.getPoint(C),b,F])}h(g,p,y,w,(_,C)=>{let[D,F,z]=R[Math.round(_*y)],N=typeof S=="function"?S(_):S*(1-_)+v*_;return D.clone().addScaledVector(F,Dt(Yt*C)*N).addScaledVector(z,bt(Yt*C)*N*T).toArray()})}function m(g,p,f,S,v){u(2,r,g,p,f,S,S,S*.64),u(2,o,g+S*.06,p,f+v*.28*S,.83*S,.83*S,.59*S),u(2,c,g+S*.26,p+S*.31,f+v*.82*S,.19*S,.19*S,.13*S,6,4)}if(n===9){u(3,s,-.059,-.046,0,.329,.09,.242,28,11),h(1,9658679,28,12,(g,p)=>{let f=bt(p*1.64)*(1+.018*Dt(g*Yt*13)*p**4);return[-.061+.356*f*Dt(Yt*g),-.032+.216*Dt(p*1.64),.272*f*bt(Yt*g)*(1+.16*Dt(Yt*g))]}),d(3,l,[[.19,0,0],[.296,.005,0],[.389,.041,0]],.086,.064,8,12),u(3,11383905,.423,.055,0,.114,.091,.09,17,12),u(0,s,.455,.018,0,.081,.043,.077,13,7),d(3,l,[[-.32,-.051,0],[-.483,-.088,0]],.038,.003,4);for(let g of[-1,1]){m(.461,.077,g*.078,.023,g),d(0,4796443,[[.538,.037,0],[.519,.031,g*.052],[.484,.025,g*.071],[.455,.035,g*.078]],.0036,.0012,8,4),u(0,o,.523,.085,g*.029,.006);for(let p of[!0,!1])h(p?4:5,11906400,15,8,(f,S)=>{let v=(p?.096:.079)*(.51+.66*bt(di*f))*(1-.96*f**3);return[(p?.202:-.247)-(p?.238:.216)*f**1.75+v*Dt(Yt*S),-.042-.089*f+.028*bt(di*f)+v*.32*bt(Yt*S),g*((p?.148:.123)+f*(p?.372:.167))]})}}else if(n===10){h(1,3763853,38,26,(g,p)=>{let f=2*g-1,S=vu(f),v=1-S**1.34;return[-.076*S+.339*v*Dt(p*Yt),.009*S+(.009+.064*v*v)*bt(p*Yt),f*.585]}),d(6,3633297,[[-.23,0,0],[-.46,.014,0],[-.769,-.047,-.06],[-.99,.02,.02]],.031,.003,23,8);for(let g of[-1,1])u(0,3633297,.194,.066,.084*g,.053,.038,.045),m(.209,.081,.108*g,.023,g)}else if(n===11){d(1,16292382,[[.024,.328,0],[-.102,.273,0],[-.109,.163,0],[-.006,.014,0],[.017,-.144,0],[-.077,-.264,0],[-.215,-.365,0],[-.18,-.467,0],[-.084,-.455,0],[-.079,-.396,0],[-.127,-.391,0],[-.131,-.421,0]],p=>.062*(1-p)+.067*Math.exp(-((p-.33)**2)*64)+.009,0,60,10),u(1,16758841,.027,.312,0,.123,.11,.093,16,10),d(1,r,[[.082,.322,0],[.173,.274,0],[.278,.247,0]],p=>.069-.056*p+.028*p**7,0,12,9);for(let p=-2;p<=2;p++)d(0,r,[[-.016,.38,0],[-.041+.039*p,.492-.022*vu(p),0]],.036,.005,4);for(let p=0;p<9;p++)d(0,s,[[-.124+.01*p,.24-.045*p,0],[-.201+.012*p,.272-.045*p,0]],.022,.003,4);h(7,16764502,10,3,(p,f)=>[-.12-.113*f*_u(bt(di*p)),.183-.195*p+.044*f,0]);for(let p of[-1,1])m(.073,.336,p*.076,.036,p);d(14,6070900,[[-.116,-.73,.193],[-.12,-.56,.091],[-.128,-.425,.018],[-.21,-.287,-.06]],.033,.008,9,6),d(14,9289828,[[-.135,-.43,.064],[-.056,-.351,.04],[-.02,-.336,.012]],.019,.002,7,6)}else if(n===12){u(1,15231046,-.016,.138,-.018,.194,.239,.174,19,13),u(1,15231046,0,.017,0,.169,.128,.154,16,11);for(let p=0;p<8;p++){let f=Yt*p/8+.29,S=Dt(f),v=bt(f),y=.49+.075*Dt(p*3);d(8,15231046,[[.068*S,.012,.07*v],[.16*S,-.1,.135*v],[y*.59*S+.052*v,-.2,.268*v],[y*.86*S,-.18-.052*Dt(3*p),.375*v],[y*S-.072*v,-.12-.116*bt(p),.43*v],[y*.89*S-.082*v,-.086-.116*bt(p),.469*v]],w=>.076*(1-w)**1.29+.003,0,23,8)}for(let p of[-1,1])u(1,15231046,.118*p,.089,.118,.078,.094,.065),u(2,16760406,.132*p,.092,.168,.046,.049,.027),u(2,o,.132*p,.096,.188,.038,.014,.011),u(2,c,.132*p-.015,.107,.196,.007)}else if(n===13||n===14){let g=n===13;if(g){d(1,a,[[-.426,-.105,0],[-.295,.049,0],[-.107,.099,0],[.142,.061,0],[.338,.089,0]],p=>.01+.093*bt(di*p)**.7,0,22,10);for(let p=-1;p<2;p++)u(0,a,-.459,-.128,p*.065,.116,.031,.085)}else{u(9,16760698,-.099,.063,0,.322,.301,.275,18,14);for(let p of[-1,1]){let f=Array.from({length:28},(S,v)=>{let y=.012+.0085*v;return[-.126+y*Dt(v*.454),.099+y*bt(v*.454),p*(.276-.0033*v)]});d(9,16765841,f,.018,.064,38,7)}u(0,15421738,.142,-.069,0,.17,.113,.135)}for(let p of[-1,1]){let f=g?.226:.215,S=g?.123:.111;d(0,a,[[.166,-.029,.069*p],[f,S,.092*p]],.027,.017,6),m(f,S,.092*p,g?.035:.044,p);for(let v=0;v<4;v++){let y=.153-v*.086;d(10,g?s:a,[[y,.034,.06*p],[y+.04,-.065,.14*p],[y+.086,-.026,.185*p],[y+.072-.04*v,-.243,.269*p]],g?.016:.033,.006,9,5)}for(let v=0;v<2;v++)d(11,g?c:r,[[f,.052,.07*p],[f+.15,.174-v*.093,p*.12],[f+(g?.63:.27),(.373-.36*v)*(g?1:.5),p*.287],[f+(g?.89:.314),.057-.2*v,.33*p]],g?.009:.008,.002,13,4);if(!g){d(10,a,[[.158,-.035,.085*p],[.24,-.164,.171*p],[.35,-.084,.198*p]],.04,.058),u(0,16074017,.347,-.064,.198*p,.102,.076,.061);for(let v of[-1,1])d(0,16741440,[[.404,-.063+v*.032,.198*p],[.502,-.053+v*.036,.206*p]],.042,.003,5)}}}else if(n===15){for(let g=0;g<5;g++){let p=g*Yt/5+.1;h(1,16537128,12,9,(f,S)=>{let v=.049+.457*f,y=.119*(1-f**.67)+.011;return[v*Dt(p)+y*Dt(Yt*S)*bt(p),v*bt(p)-y*Dt(Yt*S)*Dt(p),y*.86*bt(Yt*S)+.038*bt(di*f)]})}u(1,16738088,0,0,0,.136,.136,.119)}else if(n===16){u(0,13986907,0,-.106,0,.346,.129,.192,17,8);for(let g=0;g<42;g++){let p=g*2.399963,f=.419*_u(g/42),S=f*Dt(p),v=f*bt(p)*.79,y=.155+.098*Dt(g*31.1)-f*.154+.113*(v<0?1:0);d(12,16749443,[[S*.6,-.16,v*.49],[S*.79,-.058,v*.94],[S+.022*bt(g),y*.68,v],[S,y,v]],w=>.017+.014*bt(di*w)+.015*Math.exp(-((w-.887)**2)*176)-.016*w**14,0,10,5)}}else for(let g=0;g<42;g++){let p=.45*_u(g/42),f=g*2.4;u(13,6422527,p*Dt(f),p*.68*bt(f),.13*bt(13*f),.009+.008*(.5+.5*bt(g*18)),void 0,void 0,6,4)}let x=e.finish();return x.setAttribute("pigment",new at(t,3)),x}var I1=`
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
}`,P1=`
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
}`;function Vp(n,e,t,i){let s=n.k;bu.has(s)||bu.set(s,R1(s));let r={buried:{value:0},ink:{value:0},shell:{value:0},beat:{value:0},t:e,kind:{value:s},bank:{value:0},daylight:t,seed:{value:n.seed},glow:i},o=new st({vertexShader:I1,fragmentShader:P1,uniforms:r,side:It,transparent:s===17,depthWrite:s!==17});o.forceSinglePass=!0;let a=new mt(bu.get(s),o);return{obj:a,pose(c,l,h,u,d,m,x,g){a.position.set(c,900-l,h),a.rotation.set(s<11?x*Dt(u):s===15?-1.06:s===16?.24:0,-u,-d,"YZX"),a.scale.setScalar(n.L*(1+h*55e-5)),r.beat.value=m,r.bank.value=x,s===14&&(r.shell.value=kh.smoothstep(-Dt(u),-.43,.43)),a.renderOrder=600+Math.round(h)}}}var{sin:Hp,cos:Gp,max:Wp,min:pl,hypot:FT}=Math,ml=18,Xp=[18,29,48],L1=[1,3,5,14,16,17,37,53];function gl(n,e,t){return t===2||t===1&&e<29||t===0&&(n.k<=7?L1.includes(n.id):[93,96,97,98,99,100,101,102,104,106].includes(n.id))}function qp(n,e,t){let i=Wp(0,(t-n.start)/15),s=e*2.39996+n.serial*1.07,r=Math.sqrt(e+.9)*(4.4+pl(i,5)*2.1),o=pl(1567,Wp(33,n.x+Gp(s)*r+Hp(i*.66+e)*pl(17,i))),a=pl(743,n.y-14+i*(6.3+e%5*.57))+Hp(s)*r*.64;return{x:o,y:a,z:96+38*Gp(s*3.1)}}function Yp(n,e,t){let i=new kt,s=500,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new qt(r,3).setUsage(Cr),c=new qt(o,3).setUsage(Cr);i.setAttribute("position",a),i.setAttribute("stylePt",c);let l=new st({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{px:t},vertexShader:`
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
 }`}),h=new Pi(i,l);return h.frustumCulled=!1,h.renderOrder=2100,n.add(h),(u,d,m,x,g)=>{let p=0,f=(v,y,w,T,E)=>{p>=s||(a.setXYZ(p,v,900-y,366),c.setXYZ(p++,w,T,E))},S=u/15;for(let v of d){let y=Math.max(0,(u-v.start)/15);if(!(u>=v.expires)){if(v.type==="feed")for(let w=0;w<ml;w++){let T=v.bites.find(b=>b.i===w);if(T&&u>=T.at)continue;let{x:E,y:R}=qp(v,w,u);f(E,R,5+w%4,1,Math.min(1,(v.expires-u)/18))}else if(y<1.6)for(let w=0;w<3;w++){let T=(y-.185*w)/1.13;T>=0&&T<1&&f(v.x,v.y,16+168*T,2,.65*(1-T))}if(v.type==="tap"&&y<3.36)for(let w=0;w<(g?28:63);w++){let T=w*2.39996,E=(1-Math.exp(-y*2.9))*(37+89*(w%13)/13);f(v.x+E*Math.cos(T),v.y+E*Math.sin(T)-y*9,12+18*(w%7)/7,0,(.35+e.value)*Math.max(0,1-y*.3))}}}e.value>.01&&m.forEach(({obj:v},y)=>{if(!v.visible)return;let w=x[y].k;if(w===17)for(let T=0;T<(g?29:70);T++){let E=T*2.4+S*.03,R=12+Math.sqrt(T)*11;f(v.position.x+R*Math.cos(E)+12*Math.sin(S+T),900-v.position.y+.58*R*Math.sin(E),10+T%23,0,e.value*(.56+.42*Math.sin(S*1.74+T)))}else if((w<5||w===9||w===10)&&(!g||w>4))for(let T=0;T<8;T++){let E=(S*.56+T*.125)%1,R=v.scale.x*(.34+.6*E);f(v.position.x-R*Math.cos(v.rotation.y),900-v.position.y+Math.sin(T*2.4+S)*E*26,9+T%7,0,e.value*.68*(1-E))}}),i.setDrawRange(0,p),h.visible=p>0,p&&(c.needsUpdate=!0,a.needsUpdate=!0)}}function Zp(n,e,t){let s=new An(1,1),r=new En(new Float32Array(52),1);s.setAttribute("strength",r);let o=new Ii(s,new st({transparent:!0,depthWrite:!1,uniforms:{daylight:t},vertexShader:`attribute float strength;varying vec2 v;varying float alpha;
 void main(){v=uv;alpha=strength;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;varying float alpha;uniform float daylight;
 void main(){vec2 d=2.*v-1.;float k=max(0.,1.-dot(d,d));gl_FragColor=vec4(.003,.048,.09,alpha*k*k*daylight);}`}),52);o.frustumCulled=!1,o.renderOrder=-50,n.add(o);let a=new ht;return(c,l,h)=>{let u=0;c.forEach(({obj:d},m)=>{let x=l[m].k;if(!d.visible||x===8||x===11||x===13||x===17||u>=52)return;let{x:g,y:p,z:f}=d.position,S=d.scale.x;if(x>=12)a.makeScale(S*1.44,S*(x===15?.69:.44),1).setPosition(g,p-S*(x===15?.063:.212),-578),r.setX(u,.58);else{if(h===0&&x<9||h===1&&x>=5&&x<8)return;let v=Math.min(207,Math.max(39,114-.33*f)),y=Math.max(0,p-v),w=Math.min(1,y/600),T=g+(g-527)*22e-5*y;if(T<400||T>1260||y>692)return;let E=Math.max(0,Math.min(1,(T-400)/200,(1260-T)/200)),R=S*(1.44+.93*w);a.makeScale(R*(.55+.45*Math.abs(Math.cos(d.rotation.y))),S*((x===10?.76:.31)+.43*w),1),a.setPosition(T,Math.min(v,p-S*.14),-579),r.setX(u,E*(.29-.225*w))}o.setMatrixAt(u++,a)}),o.count=u,o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0}}var fi=null;function Jp(n){try{fi??=new AudioContext,fi.state==="suspended"&&fi.resume().catch(()=>{});let e=fi.createBufferSource(),t=fi.sampleRate,i=fi.createBuffer(1,Math.ceil(t*.32),t),s=i.getChannelData(0),r=1+Math.random()*.036-.018,o=0;for(let a=0;a<s.length;a++){let c=a/t,l=c*6.2831853*r,h=Math.random()*2-1,u=.29*Math.sin(l*932)*Math.exp(-26*c)+.104*Math.sin(l*1666)*Math.exp(-36*c)+.045*Math.sin(l*2827)*Math.exp(-59*c),d=.183*Math.sin(l*294)*Math.exp(-45*c)+.177*Math.sin(l*513)*Math.exp(-25*c);s[a]=(u+d+.124*(h-o)*Math.exp(-325*c))*Math.min(1,c*2900),o=h}if(e.buffer=i,fi.createStereoPanner){let a=fi.createStereoPanner();a.pan.value=Math.max(-.67,Math.min(.67,n)),e.connect(a),a.connect(fi.destination)}else e.connect(fi.destination);return e.start(),!0}catch{return!1}}function $p(n){let e=h=>document.getElementById(h),t=e("linkStats"),i=e("settings"),s=(h,u)=>{let d=e("link"+h);d.textContent!==u&&(d.textContent=u)},r=0,o=null,a=h=>Math.round(h)+" \u6BEB\u79D2";async function c(){let h=new AbortController;o=h;let u=performance.now(),d=setTimeout(()=>h.abort(),3e3);r=u+5e3;try{let m=await fetch("./ping?at="+Math.floor(u),{cache:"no-store",signal:h.signal});o===h&&s("Rtt",m.status===204?a(performance.now()-u):"\u65E0\u6CD5\u6D4B\u91CF")}catch{o===h&&s("Rtt","\u672A\u54CD\u5E94")}finally{clearTimeout(d),o===h&&(o=null)}}function l(){let h=!i.hidden&&!document.hidden;if((!h||!t.open)&&(o&&(o.abort(),o=null),r=0,!h))return;let u=n(),d=performance.now(),m=u.lastArrival<0?0:d-u.lastArrival;s("Brief",u.lastArrival<0?"\u8FDE\u63A5\u4E2D":m>700?"\u7B49\u5F85\u6570\u636E":u.predicted?"\u9884\u6D4B\u6E38\u52A8":u.delay>185?"\u7F13\u51B2\u8C03\u8282\u4E2D":"\u5B9E\u65F6\u64AD\u653E"),t.open&&(s("Buffer",a(u.delay)),s("Max",a(Math.max(u.longestGap,m))),s("Gaps",u.gaps+" \u6B21"),s("Coast",u.predictions+" \u6B21"),s("Stops",u.freezes+" \u6B21"),s("Draw",u.slowFrames+" \u6B21"),!o&&d>=r&&c())}t.addEventListener("toggle",l),document.addEventListener("visibilitychange",l),new MutationObserver(l).observe(i,{attributes:!0,attributeFilter:["hidden"]}),setInterval(l,1e3)}var D1=[20,30,45,60],Su=[20,60,60],wu=(n,e)=>D1.includes(e)?e:Su[n];function Qp(n,e,t){let i=1e3/t;return n<e-1?0:(n-e>=i?n:e)+i}var Mu=2*Math.PI,xl=(n,e)=>e+Mu*Math.round((n-e)/Mu),Hs=(n,e,t)=>Math.max(e,Math.min(n,t)),Kp=(n,e)=>n*e<=0?0:2*n*e/(n+e),Ko=152,U1=460,jp=340,N1=240,F1=[22,60,-409],O1=[1578,850,360],Gr=class{constructor(e=1e3/15){pt(this,"frames",[]);pt(this,"step");pt(this,"delay",Ko);pt(this,"target",Ko);pt(this,"lastArrival",-1);pt(this,"holdUntil",0);pt(this,"lastDraw",-1);pt(this,"predicted",!1);pt(this,"predictions",0);pt(this,"longestGap",0);pt(this,"gaps",0);pt(this,"freezes",0);pt(this,"slowFrames",0);pt(this,"frozenSince",-1);pt(this,"frozen",!1);pt(this,"lateTicks",0);pt(this,"cursor",-1/0);pt(this,"correcting",-1/0);pt(this,"extrapolatedFrom",-1);pt(this,"output",new Float64Array(0));pt(this,"velocity",new Float64Array(0));pt(this,"error",new Float64Array(0));this.step=e}widen(e,t){e<Ko-22||(this.target=Math.max(this.target,Math.min(U1,e+23)),this.holdUntil=t+6e3)}push(e,t){let i=this.frames,s=i.at(-1),r=t;if(s){let o=e[0]-s.packet[0];if(o<=0||e.length!==s.packet.length)return;let a=t-this.lastArrival;this.longestGap=Math.max(a,this.longestGap),a>150&&this.gaps++,this.widen(a,t);let c=s.at+this.step*o;if(Math.abs(c-t)>1150||o>10)i.length=0;else{let l=t-c;this.lateTicks=l>55&&a>this.step*.55?this.lateTicks+1:0,this.lateTicks>=3&&this.widen(l+this.step,t);let h=l>55?this.lateTicks>=3?this.step*.05:0:1;r=c+Hs(l*.035,-this.step*.033,h);for(let u=1;u<e.length;u+=8){e[u+3]=xl(s.packet[u+3],e[u+3]);let d=xl(s.packet[u+5],e[u+5]);e[u+5]=o>1&&d<s.packet[u+5]-.2?d+Mu:d}}}i.length||(this.lastDraw=-1,this.delay=this.target=Ko,this.predicted=!1,this.cursor=-1/0,this.lateTicks=0,this.frozenSince=-1,this.frozen=!1,this.correcting=-1/0,this.output=new Float64Array(e.length),this.velocity=new Float64Array(e.length),this.error=new Float64Array(e.length)),this.lastArrival=t,i.push({at:r,packet:e}),i.length>24&&i.shift()}read(e,t=60){let i=this.frames,s=i.at(-1),r=this.lastDraw<0?0:Math.max(0,e-this.lastDraw);r>Math.max(50,1800/t)&&this.slowFrames++,this.lastDraw=e;let o=e-this.lastArrival;this.widen(o,e),e>this.holdUntil&&(this.target=Math.max(Ko,this.target-r*.012)),this.delay+=Hs(this.target-this.delay,-r*.03,r*.11);let a=this.cursor===-1/0?1/0:this.cursor+r*1.08,c=this.cursor=Math.min(e-this.delay,s.at+jp,a);for(;i.length>3&&c>=i[2].at;)i.shift();let l=i.length>=3&&c>=i[1].at?1:0,h=i[l],u=i[l+1]??h,d=Math.max(1,u.at-h.at),m=h.packet,x=u.packet,g=i[l-1],p=i[l+2],f=Math.max(0,c-u.at),S=h!==u&&f>0,v=Hs((c-h.at)/d,0,1),y=v*(1-v)*(1-v),w=v*v*(v-1),T=g?d/(h.at-g.at):0,E=p?d/(p.at-u.at):0,R=this.output;S&&!this.predicted&&this.predictions++;let b=this.predicted&&(!S||this.extrapolatedFrom!==x[0]);this.extrapolatedFrom=x[0],b&&(this.correcting=e),this.predicted=S;let _=Hs((e-this.correcting)/N1,0,1),C=1-_*_*(3-2*_),D=f/d,F=D*(1-.21*f/jp),z=R[0];R[0]=Math.max(z,m[0]+(x[0]-m[0])*(v+D)),r&&R[0]===z&&e-this.frames[0].at>this.delay?(this.frozenSince<0&&(this.frozenSince=e-r),!this.frozen&&e-this.frozenSince>=100&&(this.freezes++,this.frozen=!0)):(this.frozenSince=-1,this.frozen=!1);for(let N=1;N<m.length;N++){let O=x[N]-m[N],L=(N-1)%8,U=m[N]+v*O;if(S)if(L<3){let Y=L===0?65:L===1?48:40;U+=Hs(O*F,-Y,Y)}else if(L===3||L===4){let Y=L===3?.6:.2;U+=Hs(O*F,-Y,Y)}else L===5&&(U+=O*F);else if(O&&v>0&&v<1){let Y=g?Kp((m[N]-g.packet[N])*T,O):O,te=p?Kp((p.packet[N]-x[N])*E,O):O;U+=(Y-O)*y+(te-O)*w}if(b){let Y=R[N]+this.velocity[N]*Math.min(r,35);this.error[N]=(L===3||L===5?xl(U,Y):Y)-U}C&&(U+=this.error[N]*C),L===7&&C&&(U=Math.max(0,U)),(S||C)&&L<3&&(U=Hs(U,Math.min(m[N],x[N],F1[L]),Math.max(m[N],x[N],O1[L])));let W=U-R[N];this.velocity[N]=r>0?((L===3||L===5)&&Math.abs(W)>Math.PI?xl(R[N],U)-R[N]:W)/r:0,R[N]=U}return R}};var Je=n=>document.getElementById(n),us=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0"),Au=86400,Tu=(n,e)=>e-n.born<Au?Math.floor((e-n.born)/3600)+" \u5C0F\u65F6":Math.floor((e-n.born)/Au)+" \u5929";function mi(n,e=!1){let t=new Date((n+28800)*1e3).toISOString();return e?t.slice(0,10):t.slice(5,10).replace("-","/")+" "+Vt(n)}var em=(n,e,t)=>Math.max(0,Math.min(100,Math.floor((t-n)*100/(e-n)))),Gs=n=>n===2?"\u5C0F\u4E11\u9C7C":Pt[n][0];function yt(n,e){let t=Je(n);t.textContent!==e&&(t.textContent=e)}function Me(n,e="",t=""){let i=document.createElement(n);return t&&(i.className=t),i.textContent=e,i}function pi(n,e){Je(n).hidden=!e,yt(n,e)}function k1(n){let e=Me("div","","incubation"),t=Me("i");return t.style.width=n+"%",e.append(t),e}function Eu(n,e){let t=e>=n.laid,i=t?em(n.laid,n.hatch,e):em(n.paired,n.laid,e),s=t?n.hatch:n.laid,r=t?"\u5B75\u5316":"\u4EA7\u5375",o=s-e,a=o<3600?"\u7EA6 "+Math.max(1,Math.ceil(o/60))+" \u5206\u949F\u540E"+r:"\u9884\u8BA1 "+mi(s)+" "+r;return{laid:t,percent:i,eta:a,status:t?"\u5B75\u5316\u4E2D":"\u7ED3\u4F34\u6C42\u5076"}}function tm(n,e,t,i,s){let r,o,a=0,c=!1,l=0,h="",u="water",d="";try{d=localStorage.getItem("tide-last-family-event")||""}catch{}let m=Je("nick"),x=Je("renameForm"),g=Je("submitName"),p=(L,U)=>(U?U+" ":"")+us(L),f=L=>p(r.life.fish[L]?.uid??L,r.names[L]),S=(L,U)=>{let W=L.kin?.[U],Y=L[U];return!W||r.life.fish[Y]?.uid===W.uid?f(Y):p(W.uid,r.life.succession.log.find(te=>te.uid===W.uid)?.name||W.name)},v=L=>"\u6BCD "+S(L,"mother")+"  \xB7  \u7236 "+S(L,"father");function y(L){let U=typeof L=="boolean"?L?"life":"water":L;u=U;for(let W of["water","garden","life","family"])Je(W+"Body").hidden=W!==U,Je(W+"Tab").setAttribute("aria-pressed",String(W===U));Je("ecoBody").scrollTop=0,_()}Je("waterTab").onclick=()=>y(!1),Je("gardenTab").onclick=()=>y("garden"),Je("lifeTab").onclick=()=>y(!0),Je("familyTab").onclick=()=>y("family");function w(L){l=L,y("family")}function T(L,U){let W=Me("button",U?"\u5B75\u5316\u9884\u6F14":"\u6210\u957F\u56DE\u770B","filmBtn");return W.onclick=()=>{let Y=fu(r.life,L);Y?t(Y):e("\u8FD9\u7A9D\u7684\u8BB0\u5F55\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9")},W}function E(){let L=r.life,U=Zo(L),W=Je("portrait"),Y=Je("clutches"),te=U.find(j=>j.id===l)||U[0];l=te?.id||0;let se=JSON.stringify([l,L.serial,L.hatched,L.departed,L.succession.deaths,L.events.at(-1),r.names]);if(se===h)return;if(h=se,W.replaceChildren(),Y.replaceChildren(),yt("albumCount",U.length+" \u7A9D \xB7 "+L.departed+" \u5C3E\u8FC1\u51FA"),!te){W.append(Me("p","\u7B2C\u4E00\u5BF9\u4EB2\u9C7C\u7ED3\u4F34\u540E\uFF0C\u8FD9\u91CC\u4F1A\u8BB0\u4E0B\u5B83\u4EEC\u7684\u6545\u4E8B\u3002","empty"));return}if(U.length>1){let j=Me("select");j.setAttribute("aria-label","\u9009\u62E9\u5BB6\u65CF");for(let fe of U){let Be=Me("option","\u7B2C "+fe.id+" \u7A9D \xB7 "+Gs(fe.k)+"\u3000"+(fe.nest?Eu(fe.nest,L.now).status:fe.kids.some(Fe=>L.now<Fe.depart)?"\u5728\u7F38":"\u5DF2\u8FC1\u51FA"));Be.value=String(fe.id),Be.selected=fe.id===l,j.add(Be)}j.onchange=()=>w(+j.value),Y.append(j)}let{id:oe,k:Re,mother:we,father:B,kids:q,nest:ee}=te,ge=Me("div","","albumHead");ge.append(Me("b",Gs(Re)+" \xB7 \u7B2C "+oe+" \u7A9D"),Me("small",Pt[Re][1])),W.append(ge);function J(j,fe,Be,Fe,I){let M=Me(Fe?"button":"div","","profile"),X=Me("img");return X.alt="",X.src=i(j,I?.marking??L.fish[j.id]?.marking??j.marking,!!j.born,I?.genes??j.genes),M.append(X,Me("strong",fe),Me("small",Be)),Fe&&(M.onclick=Fe),M}let ye=Me("div","","relatives pair");for(let j of[we,B]){let fe=j===we?"mother":"father",Be=ee||q[0],Fe=Be.kin?.[fe]||L.fish[j],I=L.fish[j].uid===Fe.uid,M=(j===we?"\u6BCD":"\u7236")+" \xB7 \u7B2C "+Fe.generation+" \u4EE3";ye.append(J({k:Re,id:Fe.uid},S(Be,fe),M+(I?" \xB7 \u8DDF\u968F \u203A":" \xB7 \u7559\u5F71"),I?()=>s(j):null,Fe))}let ze=Me("div","","relatives offspring");if(W.append(ye,Me("div","","branch"),ze),ee){let j=L.now>=ee.laid,fe=Me("button","","unborn");if(j)for(let Be=0;Be<ee.count;Be++)fe.append(Me("i"));fe.append(Me("span",j?ee.count+" \u679A\u5375 \xB7 \u770B\u5DE2\u4F4D \u203A":"\u7ED3\u4F34\u6C42\u5076 \xB7 \u770B\u5DE2\u4F4D \u203A")),fe.onclick=()=>n({type:"nest",id:oe}),ze.append(fe)}else for(let j of q){let fe=L.now>=j.depart,Be=Object.keys(L.fish).find(M=>L.fish[M].uid===j.id),Fe=Be?"\u5DF2\u56DE\u6E38 \xB7 \u8DDF\u968F \u203A":fe?j.returned?"\u56DE\u6E38\u7559\u5F71":"\u5DF2\u8FC1\u51FA":$o(j,L.now)+" \xB7 \u8DDF\u968F \u203A",I=Be?()=>s(+Be):fe?null:()=>n({type:"young",id:j.id});ze.append(J(j,Be?f(+Be):fe?p(j.id,j.name):f(j.id),"\u7B2C "+j.generation+" \u4EE3 \xB7 "+Fe,I))}let P=ee||q[0],Ue=ee?ee.hatch:q[0].born,Ee=Me("div","","milestones"),be=(j,fe)=>{if(!fe)return;let Be=Me("div","","");Be.append(Me("small",j),Me("time",(fe>L.now?"\u9884\u8BA1 ":"")+mi(fe))),Ee.append(Be)};be("\u7ED3\u4F34",P.paired),be("\u4EA7\u5375",P.laid),(!ee||L.now>=ee.laid)&&be("\u5B75\u5316",Ue);for(let j of q)be(us(j.id)+" \u6210\u5E74",j.mature),be(us(j.id)+" \u8FC1\u51FA",j.depart),be(us(j.id)+" \u56DE\u6E38",j.returned);W.append(Ee);let xe=fu(L,oe);xe&&W.append(T(oe,!!ee));let Ke=ee?xe?.young:q;if(Ke?.length&&P.kin){let j=Me("details","","inheritance");j.append(Me("summary",ee?"\u5B50\u4EE3\u7279\u5F81\u9884\u89C8":"\u5B50\u4EE3\u7684\u9057\u4F20\u7279\u5F81"));let{mother:fe,father:Be}=P.kin;for(let Fe of Ke){let I=Me("div","","traitBio"),M=Me("img");M.alt="",M.src=i(Fe,Fe.marking,!0,Fe.genes);let X=Me("div");X.append(Me("strong",(ee?"\u9884\u89C8 ":"")+us(Fe.id)+" \xB7 \u7B2C "+Fe.generation+" \u4EE3"),Me("small",Nr(Fe.genes))),I.append(M,X),j.append(I,Me("p",Xo(Fe.genes,fe.genes,Be.genes),"traitSummary"));let Q=Me("div","","traitChart"),ie=Me("div","","traitLegend");ie.append(Me("span","\u6BCD\u9C7C"),Me("span","\u7236\u9C7C"),Me("span","\u5B50\u4EE3")),j.append(ie);for(let[K,Le]of[["hue","\u51B7\u6696"],["density","\u7EB9\u5BC6"],["build","\u4F53\u5BBD"],["bold","\u80C6\u91CF"],["curiosity","\u597D\u5947"],["activity","\u6D3B\u8DC3"],["aggression","\u9886\u5730\u6027"]]){let ue=Me("div");ue.append(Me("small",Le));let Ae=Me("span");for(let[Pe,ce]of[["\u6BCD\u9C7C",fe.genes],["\u7236\u9C7C",Be.genes],["\u5B50\u4EE3",Fe.genes]]){let pe=Me("i"),Oe=Math.round(100*ce[K]);pe.title=Pe+" "+Oe,pe.style.left=Oe+"%",Ae.append(pe)}ue.append(Ae,Me("b",String(Math.round(Fe.genes[K]*100)))),Q.append(ue)}j.append(Q)}j.append(Me("p","\u5404\u9879\u6309 0 \u5230 100 \u663E\u793A\uFF0C\u8D8A\u9760\u53F3\u8272\u8C03\u8D8A\u6696\u3001\u82B1\u7EB9\u8D8A\u5BC6\u3001\u4F53\u578B\u8D8A\u5706\u6DA6\u6216\u76F8\u5E94\u6027\u683C\u8D8A\u660E\u663E\u3002"+(ee?"\u9884\u89C8\u4F7F\u7528\u8FD9\u7A9D\u9C7C\u7684\u9884\u5B9A\u7279\u5F81\uFF0C\u4E0D\u63D0\u524D\u5B75\u5316\u3002":""),"albumNote")),W.append(j)}q.length&&W.append(Me("p","\u5B50\u4EE3\u753B\u50CF\u4FDD\u7559\u521D\u751F\u65F6\u7684\u989C\u8272\u3002\u70B9\u5F00\u9057\u4F20\u7279\u5F81\uFF0C\u53EF\u5BF9\u7167\u53CC\u4EB2\u7684\u4F53\u8272\u3001\u4F53\u578B\u4E0E\u6027\u683C\u3002","albumNote"))}function R(){let{now:L,fish:U,succession:W}=r.life,Y=Object.values(U),te=Y.filter(oe=>oe.elder<=L).length;yt("generation","\u7B2C "+Math.max(...Y.map(oe=>oe.generation))+" \u4EE3"),yt("ageStats",Y.length+" \u5C3E\u5E38\u9A7B\u9C7C \xB7 "+te+" \u5C3E\u8001\u5E74\u9C7C"),yt("reefStats",W.outer.length+" \u5C3E\u5728\u5916\u7901 \xB7 "+W.returns+" \u5C3E\u56DE\u6E38 \xB7 "+W.immigrants+" \u5C3E\u8FC1\u5165"),yt("turnovers",W.deaths?"\u4E16\u4EE3\u66F4\u66FF \xB7 "+W.deaths+" \u6B21":"\u56DE\u6E38\u4E0E\u66F4\u66FF");let se=Je("successionLog");se.replaceChildren(),W.log.length||se.append(Me("p","\u5E38\u9A7B\u9C7C\u81EA\u7136\u7EC8\u8001\u540E\uFF0C\u6D45\u6E7E\u4F1A\u4F18\u5148\u8FCE\u56DE\u540C\u79CD\u7684\u6210\u5E74\u5B50\u4EE3\u3002\u62A4\u5375\u7684\u4EB2\u9C7C\u4F1A\u7B49\u5230\u8FD9\u4E00\u7A9D\u5B75\u5316\u3002","albumNote"));for(let oe of[...W.log].reverse()){let Re=Me("div","","replacement"),we=p(oe.uid,oe.name),B=p(oe.successor,oe.successorName);Re.append(Me("small",mi(oe.at,!0)+" \xB7 "+Gs(oe.k)),Me("span",we+" \u81EA\u7136\u7EC8\u8001\uFF0C\u4EAB\u5E74 "+Math.floor((oe.at-oe.born)/Au)+" \u5929"));let q=U[oe.slot].uid===oe.successor,ee=Me(q?"button":"span","\u7B2C "+oe.nextGeneration+" \u4EE3 \xB7 "+B+" "+oe.origin+(q?"\u3000\u8DDF\u968F \u203A":""));q&&(ee.onclick=()=>s(oe.slot)),Re.append(ee),se.append(Re)}}function b(){let L=r?.life?.events?.at(-1),U=Je("lifeTab").querySelector("i"),W=r?.life?.succession?.log.at(-1),Y=W&&(!L||W.at>L.at)?"succession-"+W.uid:L?[L.at,L.nest,L.type,L.child].join("-"):"";if((u==="life"||u==="family")&&!Je("ecoPanel").hidden&&Y!==d){d=Y;try{localStorage.setItem("tide-last-family-event",Y)}catch{}}U.hidden=!(Y&&Y!==d),Je("habitat").classList.toggle("news",!U.hidden)}function _(){if(!r||(b(),Je("ecoPanel").hidden))return;if(u==="family"){R(),E();return}if(Je("lifeBody").hidden)return;let{now:L,nests:U,young:W,events:Y,hatched:te,departed:se}=r.life;yt("nurseryCount",U.length+" \u7A9D \xB7 "+W.length+" \u5C3E\u5728\u7F38"),yt("historyCount","\u7D2F\u8BA1\u5B75\u5316 "+te+" \u5C3E \xB7 \u8FC1\u51FA "+se+" \u5C3E");let oe=Je("nests"),Re=Je("children"),we=Je("lifeEvents");U.length?oe.replaceChildren(...U.map(B=>{let{laid:q,percent:ee,eta:ge,status:J}=Eu(B,L),ye=Me("button","","nest"),ze=Me("div","","nestTitle"),P=Me("span",J);ze.append(Me("b",Gs(B.k)+" \xB7 \u7B2C "+B.id+" \u7A9D"),P);let Ue=Me("div","","nestFoot");Ue.append(Me("small",ge),Me("span","\u770B\u5DE2\u4F4D \u203A")),ye.append(ze,Me("small",v(B)+(q?"  \xB7  "+B.count+" \u679A\u5375":"")),k1(ee),Ue),ye.onclick=()=>n({type:"nest",id:B.id});let Ee=Me("section","","nestBlock"),be=Me("div","","nestActions"),xe=Me("button","\u67E5\u770B\u5BB6\u8C31");return xe.onclick=()=>w(B.id),be.append(xe),q&&be.append(T(B.id,!0)),Ee.append(ye,be),Ee})):oe.replaceChildren(Me("p","\u76EE\u524D\u6CA1\u6709\u65B0\u7A9D\u3002\u914D\u5BF9\u4F1A\u5728\u6668\u95F4\u548C\u508D\u665A\u8FDB\u884C\uFF0C\u826F\u597D\u7684\u6C34\u8D28\u548C\u5145\u8DB3\u7684\u98DF\u7269\u6709\u5229\u4E8E\u7E41\u80B2\u3002","empty")),Je("youngHead").hidden=!W.length,Re.replaceChildren(...[...W].reverse().map(B=>{let q=Me("button","","fry");q.append(Me("span",r.names[B.id]||Gs(B.k)+" "+us(B.id)),Me("small",$o(B,L)+" \xB7 "+Tu(B,L)+" \u203A")),q.onclick=()=>n({type:"young",id:B.id});let ee=Me("div","","kidRow"),ge=Me("button","\u5BB6\u8C31");return ge.onclick=()=>w(B.nest),ee.append(q,ge),ee})),we.replaceChildren(...[...Y].reverse().map(B=>{let q=Me("li"),ee=B.child&&r.life.archive?.find(ye=>ye.id===B.child)?.name,ge=B.child?ee?ee+" "+us(B.child):f(B.child):"\u7B2C "+B.nest+" \u7A9D",J=B.type==="\u5B75\u5316"?" "+B.count+" \u5C3E":B.type==="\u4EA7\u5375"?" "+B.count+" \u679A":"";return q.append(Me("time",mi(B.at)),Me("span",Gs(B.k)+" \xB7 "+ge+" "+B.type+J)),q}))}function C(L){a=L,Je("rename").hidden=!c||!L,yt("rename",r.names[L]?"\u6539\u540D":"\u53D6\u540D")}function D(L,U){yt("name",r.names[U]||Pt[L][0]),yt("latin",r.names[U]?Pt[L][0]:Pt[L][1]),yt("desc",Pt[L][2]),C(U)}function F(L,U){if(!r||!L)return;let{now:W,fish:Y,nests:te}=r.life,se=Y[L.id];D(L.k,L.id),Je("vitals").hidden=!1,Je("familyBack").hidden=!0;let oe=se&&te.find(B=>B.mother===L.id||B.father===L.id);pi("lifeLine",se?se.sex+" \xB7 "+se.origin+" \xB7 "+$o(se,W)+" \xB7 \u6A21\u62DF\u5E74\u9F84 "+Tu(se,W)+" \xB7 \u751F\u4E8E "+mi(se.born,!0)+(oe?" \xB7 \u7B2C "+oe.id+" \u7A9D"+(W<oe.laid?"\u6C42\u5076\u4E2D":"\u62A4\u5375\u4E2D"):""):""),pi("traitsLine",Nr(se?.genes));let Re=!!se&&Number.isFinite(U?.trust);if(Je("socialBar").hidden=!Re,Re){yt("rapport","\u719F\u6089\u5EA6 "+Math.round(U.trust*100)+"%"+(U.home?" \xB7 "+U.home:""));let B=Je("bestFriend"),q=U.friend;B.hidden=!q,q&&(yt("bestFriend","\u540C\u4F34 "+f(q)+" \u203A"),B.onclick=()=>s(q));let ee=[q?"\u4E0E "+f(q)+" \u7684\u4EB2\u5BC6\u5EA6 "+Math.round(100*U.bond)+"%":"",U.rival?"\u6700\u8FD1\u4E0E "+f(U.rival)+" \u4E89\u8FC7\u9886\u5730":""];pi("socialLine",ee.filter(Boolean).join("\u3002")||"\u5403\u4E0B\u9C7C\u98DF\u3001\u56DE\u5E94\u62DB\u624B\u540E\u9760\u8FD1\uFF0C\u90FD\u80FD\u589E\u52A0\u5BF9\u6295\u5582\u8005\u7684\u719F\u6089\u5EA6\u3002")}else pi("socialLine","");let we=[];if(U?.foodMemory>.07){let B=U.foodX<565?"\u5DE6\u4FA7":U.foodX>1035?"\u53F3\u4FA7":"\u4E2D\u90E8",q=U.foodY<290?"\u4E0A\u5C42":U.foodY>590?"\u4E0B\u5C42":"\u4E2D\u5C42";we.push("\u8BB0\u5F97"+B+q+"\u7684\u6295\u5582\u70B9")}U?.fearMemory>.09&&we.push("\u4ECD\u5728\u907F\u5F00\u53D7\u60CA\u533A\u57DF"),pi("memoryLine",we.join("\uFF0C"))}function z(){if(!o||!r)return;let{now:L,nests:U,young:W}=r.life,Y=o.type==="nest"?U.find(se=>se.id===o.id):null,te=o.type==="young"?W.find(se=>se.id===o.id):null;if(!(!Y&&!te))if(Je("socialBar").hidden=Je("socialLine").hidden=!0,pi("traitsLine",te?.genes?Nr(te.genes)+"\u3002"+Xo(te.genes,te.kin?.mother?.genes,te.kin?.father?.genes):""),Je("vitals").hidden=!0,Je("next").hidden=!0,Je("familyBack").hidden=!1,Y){let{laid:se,status:oe,percent:Re,eta:we}=Eu(Y,L);C(0),yt("name",Gs(Y.k)),yt("latin","\u7B2C "+Y.id+" \u7A9D"),yt("mood",oe+" "+(Re||"\u4E0D\u8DB3 1")+"%"),yt("bioLine",we),yt("which","\u89C2\u5BDF\u5DE2\u4F4D"),pi("lifeLine",v(Y)),pi("memoryLine",se?"\u5DF2\u4EA7 "+Y.count+" \u679A\u5375 \xB7 "+mi(Y.laid):"\u914D\u5BF9\u4E8E "+mi(Y.paired)),yt("desc",se?"\u4EB2\u9C7C\u4F1A\u8F6E\u6D41\u9760\u8FD1\u5DE2\u4F4D\uFF0C\u5375\u5185\u7684\u80DA\u80CE\u9010\u6E10\u663E\u5F62\u3002":"\u7559\u610F\u4EB2\u9C7C\u76F8\u5411\u6E38\u52A8\u7684\u5F27\u7EBF\u3002\u4FDD\u6301\u6C34\u8D28\u7A33\u5B9A\uFF0C\u7B49\u5F85\u5B83\u4EEC\u4EA7\u5375\u3002"),yt("personality",""),yt("mealLog","")}else D(te.k,te.id),yt("mood",$o(te,L)+" \xB7 "+te.sex),yt("bioLine","\u7B2C "+te.nest+" \u7A9D \xB7 \u51FA\u751F "+Tu(te,L)+" \xB7 \u4F53\u957F "+Math.round(100*xu(te,L))+"%"),yt("which",us(te.id)),pi("lifeLine",v(te)),pi("memoryLine","\u5B75\u5316\u4E8E "+mi(te.born,!0)+" "+Vt(te.born)),yt("personality","\u5728\u80B2\u5E7C\u533A\u81EA\u7136\u6444\u98DF\u6D6E\u6E38\u751F\u7269\u3002\u4F53\u957F\u4EE5\u53CC\u4EB2\u5E73\u5747\u4F53\u957F\u4E3A\u57FA\u51C6\u3002"),yt("mealLog",L<te.mature?"\u9884\u8BA1 "+mi(te.mature,!0)+" \u6027\u6210\u719F":"\u9884\u8BA1 "+mi(te.depart,!0)+" \u8FC1\u5F80\u5916\u7901")}function N(){x.hidden=!0,o=null,a=0,Je("vitals").hidden=!1,Je("familyBack").hidden=!0}let O=0;return Je("rename").onclick=()=>{O=r.life.fish[a]?.uid??a,x.hidden=!1,m.value=r.names[a]||"",m.focus(),m.select()},Je("cancelName").onclick=()=>{x.hidden=!0},x.onsubmit=async L=>{L.preventDefault();let U=a,W=m.value.trim();if(!(!c||!U||g.disabled)){if(!/^[\p{L}\p{N}\p{M} ·_-]*$/u.test(W)||[...W].length>12){e("\u540D\u5B57\u9650 12 \u4E2A\u5B57\uFF0C\u53EF\u7528\u4E2D\u82F1\u6587\u3001\u6570\u5B57\u3001\u7A7A\u683C\u548C\u95F4\u9694\u53F7");return}g.disabled=!0;try{let Y=await fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"name",id:U,name:W,uid:O})});if(!Y.ok){e(Y.status===409?"\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9":Y.status===429?"\u64CD\u4F5C\u592A\u5FEB\uFF0C\u8BF7\u7A0D\u7B49\u4E00\u4E0B":"\u540D\u5B57\u6CA1\u6709\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u540D\u5B57");return}a===U&&(x.hidden=!0),e(W?"\u5DF2\u4FDD\u5B58\u540D\u5B57":"\u5DF2\u6062\u590D\u7269\u79CD\u540D")}catch{e("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u540D\u5B57\u6CA1\u6709\u4FDD\u5B58")}finally{g.disabled=!1}}},{paint:_,tab:y,adult:F,end:N,openAlbum:w,update(L,U){!x.hidden&&O!==(L.life.fish[a]?.uid??a)&&(x.hidden=!0,e("\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\uFF0C\u5DF2\u53D6\u6D88\u6539\u540D")),r=L,c=U,_(),z()},observe(L){N(),o=L,z(),Je("bioDetails").open=!0}}}var xn=n=>document.getElementById(n),Ws=n=>Math.round(n*100)+"%",B1=n=>Number(n.toFixed(1)).toLocaleString("zh-CN"),z1=["","quality","oxygen","waste","algae"],V1=["","\u6C34\u8D28\u6307\u6570","\u6EB6\u6C27\u6307\u6570","\u5E9F\u7269\u8D1F\u8377","\u9644\u7740\u85FB\u7C7B"],H1=[["phyto","\u6D6E\u6E38\u690D\u7269","#75e1c6"],["zoo","\u6D6E\u6E38\u52A8\u7269","#b7ddfc"],["prey","\u5C0F\u578B\u730E\u7269","#f7c68e"],["nutrients","\u8425\u517B\u76D0","#afa7f8"]],G1=[["hunger","\u9971\u8179","#f4cf95"],["energy","\u4F53\u529B","#77ddff"],["health","\u5065\u5EB7","#84eac8"]],nm=n=>{let e=Math.floor(n*1440);return e<60?e+" \u5206\u949F":e<1440?Math.floor(e/60)+" \u5C0F\u65F6 "+e%60+" \u5206\u949F":Math.floor(e/1440)+" \u5929 "+Math.floor(e/60)%24+" \u5C0F\u65F6"};function jo(n,e){let t=e.map(([i,s,r])=>{let o=document.createElement("div"),a=document.createElement("span"),c=document.createElement("b"),l=document.createElement("i"),h=document.createElement("u");return o.className="measure",o.style.setProperty("--paint",r),a.append(document.createTextNode(s),c),l.append(h),o.append(a,l),xn(n).append(o),u=>{let d=i==="hunger"?1-u[i]:u[i];h.style.width=c.textContent=Ws(d)}});return i=>t.forEach(s=>s(i))}function Mt(n,e){let t=xn(n);t.textContent!==String(e)&&(t.textContent=String(e))}function W1(n){return[[n.bold,"\u5927\u80C6","\u8C28\u614E"],[n.curiosity,"\u597D\u5947","\u5B89\u9759"],[n.activity,"\u6D3B\u6CFC","\u6C89\u7A33"],[n.aggression,"\u597D\u6597","\u6E29\u548C"]].sort((t,i)=>Math.abs(i[0]-.5)-Math.abs(t[0]-.5)).slice(0,2).map(([t,i,s])=>t>.5?i:s).join("\u3001")}function im(n,e,t){let i=jo("foodFlux",[["forage","\u9975\u9C7C\u7FA4","#80f5ec"],["hunters","\u730E\u9C7C\u7FA4","#f8cb8c"],["recyclers","\u5206\u89E3\u8005","#ace0b0"],["competition","\u7ADE\u4E89\u5F3A\u5EA6","#e5a1bc"]]),s=jo("energyFlux",[["refuge","\u8349\u7901\u5E87\u62A4","#83e7d4"],["hunt","\u6355\u98DF\u5F3A\u5EA6","#facb8d"],["production","\u5149\u5408\u5F3A\u5EA6","#c8ef9c"],["recycle","\u5206\u89E3\u5F3A\u5EA6","#bad2eb"]]),r=jo("gardenMeters",[["coral","\u73CA\u745A\u751F\u957F","#ffa59b"],["grass","\u6D77\u8349\u4E30\u5EA6","#80eac3"],["film","\u7901\u9762\u85FB\u819C","#d5e598"],["plankton","\u6D6E\u6E38\u751F\u7269","#8be2ff"]]),o=jo("foodWeb",H1),a=jo("vitals",G1),c=[],l={},h,u=-1,d=1,m=0,x=y=>l[y]?.mode||"\u89C2\u5BDF\u4E2D",g=Array.from({length:3},()=>{let y=document.createElement("button"),w=document.createElement("span"),T=document.createElement("small"),E=document.createElement("i");return E.textContent="\u203A",y.append(w,T,E),xn("highlights").appendChild(y),y.onclick=()=>n(Number(y.dataset.index)),{b:y,name:w,tag:T}});function p(y=!1){if(!h||xn("ecoPanel").hidden)return;let w=performance.now();if(y||w-m>7500){m=w;let T=new Set,E=c.map((b,_)=>{let C=x(b.id),D=/喷墨|扬沙|更换贝壳|追食|啄食|回应招手|结伴并游|好奇靠近|巡守领地|追逐同伴|潜入沙地|拂沙起游|换壳|清洁|换气|追赶|驱赶|进食|潜沙|求偶|躲避|逃|抢食|争/.test(C)?4:/啃|采|埋|回巢|护|觅|共生|摆动|休息|捕|探索/.test(C)?2:0;return{i:_,f:b,score:D+Math.sin(b.id*4.941+Math.floor(w/7500))*.42}}).filter(({i:b})=>e(b)).sort((b,_)=>_.score-b.score),R=0;for(let{i:b,f:_}of E){if(T.has(_.k))continue;T.add(_.k);let{name:C,b:D}=g[R++];if(D.dataset.index=String(b),C.textContent=h.names?.[_.id]||Pt[_.k][0],R===g.length)break}}for(let{b:T,tag:E}of g){let R=c[Number(T.dataset.index)];T.hidden=!R,R&&E.textContent!==x(R.id)&&(E.textContent=x(R.id))}}function f(){let y=c[u],w=h?.fish[y?.id];if(!w||u<0)return;let T=c.find((_,C)=>_.id===l[y.id]?.target&&e(C));t.adult(y,l[y.id]),Mt("mood",x(y.id)),a(w);let E=h.life.fish[y.id],R=E?.uid??y.id,b=R<0?"\u5916\u7901 "+-R:"\u4E2A\u4F53 "+String(R).padStart(3,"0");Mt("bioLine",b+(E?" \xB7 \u7B2C "+E.generation+" \u4EE3":"")+" \xB7 "+w.kind+" \xB7 "+W1(w)),Mt("personality","\u5165\u7F38\u7EA6 "+nm(w.ageDays)+"\uFF0C\u4E3B\u8981\u98DF\u7269\u4E3A"+w.diet+"\u3002"+(T?"\u6B63\u5728\u4E0E"+Pt[T.k][0]+"\u4E92\u52A8\u3002":"")),Mt("mealLog","\u4EBA\u5DE5\u9975\u6599 "+(w.fed-(E?.fedBase||0))+" \u7C92 \xB7 \u81EA\u7136\u6444\u98DF\u7EA6\u5408 "+B1(Math.max(0,w.natural-(E?.naturalBase||0)))+" \u7C92 \xB7 \u4F53\u51B5 "+Ws(w.mass))}function S(){if(!h||xn("ecoPanel").hidden)return;let y=z1[d],w=h[y];Mt("statName",V1[d]),Mt("statVal",Ws(w));let T=["",w>.77?"\u6E05\u6F88":w>.55?"\u8F7B\u5FAE\u6D51\u6D4A":"\u51CF\u5C11\u6295\u5582",w>.68?"\u6C27\u6C14\u5145\u8DB3":w>.46?"\u6EB6\u6C27\u4E00\u822C":"\u6EB6\u6C27\u504F\u4F4E",w<.25?"\u8D1F\u8377\u8F83\u4F4E":w<.57?"\u5206\u89E3\u4E2D":"\u8D1F\u8377\u504F\u9AD8",w>.7?"\u751F\u957F\u65FA\u76DB":w>.24?"\u53EF\u4F9B\u5543\u98DF":"\u85FB\u91CF\u504F\u5C11"];Mt("statText",T[d]);let R=(h.history?.filter(F=>F[0]>=h.lastUpdate-86400&&F[0]<h.lastUpdate)??[]).map(F=>[F[0],F[d]]);R.push([h.lastUpdate,w]);let b=h.lastUpdate-R[0][0],_=b>=900;xn("noTrend").hidden=_,Mt("timeStart",_?Vt(R[0][0]):"\u5F00\u59CB\u8BB0\u5F55"),Mt("timeEnd",Vt(h.lastUpdate));let C=F=>52-44*F;xn("latest").setAttribute("cx","296"),xn("latest").setAttribute("cy",String(C(w)));let D=_?R.map(([F,z],N)=>{let O=4+292*(F-R[0][0])/b;return(!N||F-R[N-1][0]>1850?"M":"L")+O.toFixed(1)+" "+C(z).toFixed(2)}).join(" "):"";xn("curve").setAttribute("d",D),xn("area").setAttribute("d",_&&D.lastIndexOf("M")===0?D+" L296 58 L4 58 Z":""),document.querySelectorAll("[data-stat]").forEach(F=>F.setAttribute("aria-pressed",String(Number(F.dataset.stat)===d)))}function v(){if(!h||xn("ecoPanel").hidden)return;Mt("ecoTime","\u6D66\u4E1C \xB7 "+Vt(h.lastUpdate)+" \u66F4\u65B0"),Mt("ecoDay","\u7B2C "+(Math.floor(h.day)+1)+" \u5929");let y=h.system;if(y){let _=h.web,C=y.regulation>.01?"\u6362\u6C34\u589E\u6C27\u4E2D":_.balance<.78?"\u9010\u6B65\u6062\u590D":"\u6C34\u4F53\u7A33\u5B9A";Mt("equilibrium",Ws(_.balance)),Mt("healthTitle",C),Mt("serverPulse",y.health==="error"?"\u4E3B\u5B58\u6863\u5199\u5165\u5931\u8D25":y.health==="archive"?"\u8F6E\u6362\u5907\u4EFD\u672A\u5B8C\u6210":(y.recovered?"\u4ECE\u5907\u4EFD\u6062\u590D \xB7 ":"")+Vt(y.lastSave/1e3)+" \u5DF2\u4FDD\u5B58"),Mt("serverMeta","\u5DF2\u8FD0\u884C "+nm(y.age/86400)+" \xB7 \u5185\u5B58 "+y.MB+" MB \xB7 "+y.snapshots+" \u4EFD\u5907\u4EFD"),Mt("reefStatus",y.regulation>.01?"\u81EA\u52A8\u6362\u6C34\u4E0E\u589E\u6C27\u5F3A\u5EA6 "+Ws(y.regulation)+"\u3002\u6B8B\u9975\u51CF\u5C11\u3001\u6EB6\u6C27\u6062\u590D\u540E\u4F1A\u9010\u6E10\u51CF\u5F31\u3002":"\u6D77\u6C34\u81EA\u7136\u4EA4\u6362\u3002\u5E9F\u7269\u8FC7\u591A\u6216\u7F3A\u6C27\u65F6\uFF0C\u6D45\u6E7E\u4F1A\u589E\u52A0\u6362\u6C34\u548C\u589E\u6C27\uFF0C\u5FC5\u8981\u65F6\u6682\u505C\u6295\u5582\u3002")}let w=h.web;w&&(i(w),s(w),Mt("balanceText","\u5E73\u8861\u6307\u6570 "+Ws(w.balance)),Mt("catchName","\u6355\u98DF "+w.captures.toLocaleString("zh-CN")+" \u5C3E"+(w.lastCatch?" \xB7 \u6700\u8FD1 "+Vt(w.lastCatch):"")),Mt("webHint",w.competition>.38?"\u540C\u4E00\u98DF\u7269\u6709\u591A\u4E2A\u53D6\u98DF\u8005\uFF0C\u6BCF\u6761\u9C7C\u5206\u5230\u7684\u98DF\u7269\u4F1A\u51CF\u5C11\u3002":w.recycle>.57?"\u5206\u89E3\u8005\u6B63\u5728\u6D88\u8017\u788E\u5C51\uFF0C\u91CA\u653E\u8425\u517B\u76D0\u3002":h.light<.12?"\u5929\u8272\u6E10\u6697\uFF0C\u730E\u9C7C\u4E0D\u5BB9\u6613\u770B\u6E05\u5C0F\u9C7C\uFF0C\u6355\u98DF\u7684\u673A\u4F1A\u4E5F\u968F\u4E4B\u51CF\u5C11\u3002":"\u5149\u7EBF\u8D8A\u4EAE\uFF0C\u730E\u9C7C\u8D8A\u5BB9\u6613\u53D1\u73B0\u5C0F\u9C7C\u3002\u8302\u5BC6\u7684\u6D77\u8349\u548C\u73CA\u745A\u4E3A\u5C0F\u9C7C\u63D0\u4F9B\u63A9\u62A4\u3002"));let T=h.habitat;T&&(r(T),Mt("flowLabel",(T.flow<.35?"\u5FAE\u6D41":T.flow<.61?"\u7F13\u6D41":"\u6D8C\u6D41")+" \xB7 "+Ws(T.flow)),Mt("gardenClock",Vt(h.lastUpdate)+" \u66F4\u65B0"),Mt("gardenText",(h.light>.21?"\u9633\u5149\u900F\u8FC7\u6C34\u9762\uFF0C\u6D77\u8349\u968F\u6C34\u6D41\u6447\u6446\u3002":"\u5929\u8272\u6E10\u6697\uFF0C\u7559\u610F\u6C34\u91CC\u4E00\u95EA\u4E00\u95EA\u7684\u84DD\u8272\u5FAE\u5149\u3002")+"\u73CA\u745A\u548C\u6D77\u8349\u6309\u771F\u5B9E\u65F6\u95F4\u7F13\u6162\u751F\u957F\u3002\u8FD9\u91CC\u663E\u793A\u7684\u662F\u7F38\u5185\u6A21\u62DF\u6307\u6570\u3002")),o(h),S();let E=c.filter((_,C)=>_.k<8&&e(C)),R=E.filter(_=>h.fish[_.id].hunger<=.055).length;Mt("fullFish",R+"/"+E.length),Mt("totalEaten",h.consumed),Mt("totalWaste",h.uneaten);let b=h.waste>.42||h.quality<.63||h.oxygen<.52?"\u5EFA\u8BAE\u5148\u6682\u505C\u6295\u5582\u3002\u6B8B\u9975\u5206\u89E3\u4F1A\u6D88\u8017\u6C27\u6C14\uFF0C\u91CA\u653E\u7684\u517B\u5206\u53EF\u4F9B\u85FB\u7C7B\u751F\u957F\u3002":E.length&&R===E.length?"\u5F53\u524D\u753B\u9762\u91CC\u7684\u9C7C\u5DF2\u5403\u9971\u3002\u7B49\u5B83\u4EEC\u518D\u6B21\u89C5\u98DF\u65F6\u518D\u6295\u5582\u5427\u3002":E.length&&R>=E.length*.6?"\u591A\u6570\u9C7C\u5DF2\u5403\u9971\uFF0C\u53EF\u4EE5\u5148\u505C\u4E00\u505C\u3002\u5403\u5269\u7684\u9975\u7C92\u4F1A\u589E\u52A0\u6C34\u4E2D\u5E9F\u7269\u3002":h.light>.26?"\u9633\u5149\u6B63\u8BA9\u85FB\u7C7B\u751F\u957F\u3002\u5C0F\u9C7C\u4F1A\u5543\u98DF\u85FB\u7C7B\u6216\u6355\u6349\u6D6E\u6E38\u52A8\u7269\uFF0C\u6B8B\u9975\u4E5F\u4F1A\u9010\u6E10\u5206\u89E3\u3002":"\u5149\u7EBF\u53D8\u5F31\uFF0C\u85FB\u7C7B\u4EA7\u6C27\u653E\u7F13\u3002\u9C7C\u7FA4\u4F1A\u8F6E\u6D41\u4F11\u606F\uFF0C\u591C\u5149\u866B\u9010\u6E10\u4EAE\u8D77\u3002";Mt("tip",b),p()}for(let y of document.querySelectorAll("[data-stat]"))y.onclick=()=>{d=Number(y.dataset.stat),S()};return{open(y){xn("ecoPanel").hidden=!y,xn("habitat").setAttribute("aria-expanded",String(y)),document.body.classList.toggle("observing",y),y&&(v(),p(!0),t.paint())},initial(y,w,T){c=y,h=w,l=T||{},v(),p(!0),f()},readings(y){h=y,v(),f()},movement(y){Object.assign(l,y),p(),u>=0&&y[c[u]?.id]&&f()},selected(y){y!==u&&(xn("bioDetails").open=!1),u=y,f()},get states(){return l},get water(){return h}}}function sm(n,e,t){let i=new An(1,1),s=95,r=new En(new Float32Array(s*3),3);i.setAttribute("styleS",r);let o=new Ii(i,new st({transparent:!0,depthWrite:!1,uniforms:{sun:t,t:e},vertexShader:`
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
   }`}),s);o.frustumCulled=!1,o.renderOrder=1110,o.visible=!1,n.add(o);let a=new ht,{cos:c,sin:l}=Math,h=0,u=0,d=0;return(m,x,g,p,f,S)=>{let v=0,y=(T,E,R,b,_,C,D,F)=>{D<.004||v>=s||(a.makeScale(b,_,1).setPosition(T,E,R),o.setMatrixAt(v,a),r.setXYZ(v++,C,D,F))},w=m/15;x.forEach(({obj:T},E)=>{let{k:R,id:b}=g[E];if(!T.visible||!(R===10||R===12))return;let _=p[b];if(!_)return;let C=T.position,D=T.scale.x,F=1-Math.exp(-S*5.8);if(R===12){if(h+=(_.ink-h)*F,T.material.uniforms.ink&&(T.material.uniforms.ink.value=h),h>.01)for(let z=0;z<(f===0?4:9);z++){let N=z/9,O=z*2.4+w*.26,L=D*(.52+.62*N+.23*h);y(C.x-D*(.22+N*.45)+c(O)*D*.25,C.y+(.02+N*.31)*D+.09*D*l(O),C.z+D*.19,L,L*.9,0,h*(.56-.26*N),O)}}else{if(d+=(_.sand-d)*F,u+=(_.buried-u)*F,T.material.uniforms.buried&&(T.material.uniforms.buried.value=u),u>.01)for(let z=0;z<5;z++){let N=z/4;y(C.x+D*(N-.5)*.56,C.y-D*(.067+.016*c(17*N)),C.z+D*.45,D*.67,D*.34,2,u*.72,z)}if(d>.01){let z=[14,36,67][f];for(let N=0;N<z;N++){let O=(N*.618+w*(.46+.03*(N%7)))%1,L=N%4===0?D*(.17+.27*O):1+N%3;y(C.x+l(27*N)*D*(.38+.46*O),C.y+D*(-.094+.24*O+.08*l(N)),C.z+52,L,L*.75,1,d*l(O*Math.PI)*(N%4===0?.23:.73),O)}}}}),o.visible=v>0,o.count=v,v&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}}var nt=n=>document.getElementById(n),X1=[691200,1179648,2073600],q1=["\u6674\u663C","\u843D\u65E5","\u6708\u591C","\u6668\u66E6"],am="tide-012-";function ra(n,e){try{return Number(localStorage.getItem(am+n)??e)}catch{return e}}function Qo(n,e){try{localStorage.setItem(am+n,String(e))}catch{}}var rm;function Nt(n="",e=2400){clearTimeout(rm),nt("notice").textContent=n,nt("notice").hidden=!n,e&&(rm=setTimeout(()=>{nt("notice").hidden=!0},e))}var vl={value:new ct(1,0,0,0)},bl={value:0},Lu={value:0},rn=ra("pudong",-1),Kt=ra("quality",1),Xs=!1,ea;[0,1,2].includes(Kt)||(Kt=1);[-1,0,1,2,3].includes(rn)||(rn=-1);var Pu=Su.map((n,e)=>wu(e,ra("fps-"+e,n))),Wr=ra("knock",1)!==0,Ys=()=>Kt,cm=()=>Wr,Xr=ra("adaptive",1)!==0,Oi=0,yl=0,ta=0,na=0,ia=0,qr=()=>Math.max(0,Kt-(Oi>0?1:0)),Du=()=>[1,.85,.72][Oi];function sa(){Oi=yl=ta=na=ia=0,nt("perf").textContent="\u6B63\u5728\u6D4B\u91CF\u5E27\u7387\u2026"}function lm(n){if(!ta)return ta=n,!1;yl++;let e=n-ta;if(e<4e3)return!1;let t=yl*1e3/e;if(ta=n,yl=0,!Xr)return nt("perf").textContent="\u5F53\u524D "+Math.round(t)+" \u5E27/\u79D2",!1;na=t<qs()*.92?na+1:0,ia=t>qs()*.97?ia+1:0;let i=Oi;return(na>=2||t<qs()*.79)&&Oi<2&&Oi++,ia>=12&&Oi>0&&Oi--,nt("perf").textContent="\u5F53\u524D "+Math.round(t)+" \u5E27/\u79D2 \xB7 \u5206\u8FA8\u7387 "+Math.round(Du()*100)+"%",i===Oi?!1:(na=ia=0,!0)}var _l={value:new ct},Uu={value:new Ze(.5,1)},qs=()=>Pu[Kt],hm=()=>X1[Kt],Ml=()=>Kt===0;function ki(n=!1){nt("settings").hidden=!n,nt("tune").setAttribute("aria-expanded",String(n))}async function Sl(n){if(!n){ea?.pause();return}if(Xs){ea??=new Audio("lagoon.mp3"),ea.loop=!0,ea.volume=.42;try{await ea.play()}catch{!document.hidden&&Xs&&(Xs=!1,nt("sound").setAttribute("aria-checked","false"),Nt("\u58F0\u97F3\u672A\u80FD\u64AD\u653E\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F"))}}}function um(n,e,t){function i(){nt("auto").setAttribute("aria-pressed",String(rn===-1)),document.querySelectorAll("[data-sky]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.sky===rn))),document.querySelectorAll("[data-quality]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.quality===Kt))),document.querySelectorAll("[data-fps]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.fps===qs()))),nt("budget").textContent=Xp[Kt]+" \u5E38\u4F4F \xB7 \u6700\u591A "+[2,6,12][Kt]+" \u5C3E\u5B50\u4EE3"}function s(r){rn=r,Qo("pudong",r),i(),pm(),e()}nt("auto").onclick=()=>s(-1);for(let r of document.querySelectorAll("[data-sky]"))r.onclick=()=>s(+r.dataset.sky);for(let r of document.querySelectorAll("[data-quality]"))r.onclick=()=>{Kt=+r.dataset.quality,sa(),Qo("quality",Kt),i(),n(),e()};for(let r of document.querySelectorAll("[data-fps]"))r.onclick=()=>{Pu[Kt]=wu(Kt,Number(r.dataset.fps)),Qo("fps-"+Kt,Pu[Kt]),sa(),i(),n(!1),e()};nt("adaptive").setAttribute("aria-checked",String(Xr)),nt("adaptive").onclick=()=>{Xr=!Xr,Qo("adaptive",Number(Xr)),nt("adaptive").setAttribute("aria-checked",String(Xr)),sa(),n(!1),e()},nt("knock").setAttribute("aria-checked",String(Wr)),nt("knock").onclick=()=>{Wr=!Wr,Qo("knock",Number(Wr)),nt("knock").setAttribute("aria-checked",String(Wr)),e()},nt("sound").onclick=()=>{Xs=!Xs,nt("sound").setAttribute("aria-checked",String(Xs)),Sl(Xs),e()},nt("tune").onclick=()=>{t(),ki(nt("settings").hidden),e()},i()}var Cu=new ct,Ru=new ct,Iu=new Ze,om=!1,wl=Fr(Date.now()/1e3,null),dm=performance.now();function fm(n){n&&(wl=n,dm=performance.now(),pm())}function pm(){let{location:n,rise:e,set:t,weather:i,status:s,stage:r,estimated:o}=wl,a=s==="cached",c=rn<0?i?(a?"\u7F13\u5B58 \xB7 ":"")+i.name+" "+Math.round(i.temp)+"\xB0":r:q1[rn];nt("dayName").textContent=c,nt("skyIcon").setAttribute("href",rn<0&&i&&i.code>=51?"#rainIcon":rn===2||rn===-1&&r==="\u591C\u95F4"?"#moonIcon":rn<0&&i&&i.cloud>=35?"#cloudIcon":"#sunIcon"),nt("city").textContent=n,nt("wx").textContent=i?i.name+"  "+i.temp.toFixed(1)+" \xB0C":"\u5929\u6C14\u6682\u4E0D\u53EF\u7528",nt("meteo").textContent=i?"\u4E91\u91CF "+Math.round(i.cloud)+"%  \xB7  \u98CE\u901F "+i.wind.toFixed(1)+" m/s  \xB7  "+Vt(i.observed)+(a?" \u7F13\u5B58":" \u6570\u636E"):"\u7EE7\u7EED\u6309\u4E0A\u6D77\u65F6\u95F4\u5207\u6362\u5149\u5F71",nt("dawn").textContent=(o?"\u7EA6 ":"")+Vt(e),nt("dusk").textContent=(o?"\u7EA6 ":"")+Vt(t),nt("auto").textContent=rn<0?"\u540C\u6B65\u6D66\u4E1C \xB7 "+r:"\u6062\u590D\u6D66\u4E1C\u5B9E\u666F",nt("wxPanel").classList.toggle("manual",rn>=0),mm()}function mm(){let n=Vt(wl.now+(performance.now()-dm)*.001);nt("localTime").textContent!==n&&(nt("localTime").textContent=n)}function gm(n,e,t){nt("settings").hidden||mm();let{mix:i,cloud:s,rain:r,wind:o,fog:a,x:c,height:l}=wl;rn<0?(Cu.fromArray(i),Ru.set(s,r,o,a),Iu.set(c,l)):(Cu.set(0,0,0,0).setComponent(rn,1),Ru.set(0,0,0,0),Iu.set(.5,1));let h=om?1-Math.exp(-n*1.65):1;vl.value.lerp(Cu,h),_l.value.lerp(Ru,h),Uu.value.lerp(Iu,h),om=!0;let u=_l.value,{y:d,z:m,w:x}=vl.value;bl.value=m,e.value=1-.082*d-.328*m-.031*x-(.073*u.x+.039*u.y+.03*u.w)*(1-.55*m),Lu.value=Math.max(0,Math.log2(t)*.82)}var{sin:on,cos:zn,pow:r2,sqrt:o2,PI:ym}=Math,Tl=ym*2;function Y1(){let n=new ei;n.grid(36,14,0,(e,t)=>{let i=e*Tl,s=t*1.7,r=.45*on(s)*(1+.019*zn(16*i)*t*t);return[r*zn(i),.33*zn(s)+.022*on(16*i)*t**5,r*on(i)]});for(let e=0;e<4;e++){let t=e*ym*.5+.26;n.grid(17,4,1,(i,s)=>{let r=i*Tl,o=.118+(.095+.021*zn(Tl*s))*on(r),a=o*zn(t)+.076*zn(r)*on(t),c=o*on(t)-.076*zn(r)*zn(t);return[a,.179+.036*zn(r)+s*.02,c]}),n.grid(24,4,2,(i,s)=>{let r=.048+.14*i+.027*on(i*13+e);return[zn(t)*r+(s-.5)*(.145-.079*i)*on(i*14+t),.085-i*(.75+.23*zn(t*3))+.061*on(s*9+i*18)*i,r*on(t)+.029*on(i*23+s*8)]})}for(let e=0;e<19;e++){let t=e*Tl/19,i=.41+.012*on(e*4.2);n.grid(14,1,3,(s,r)=>[i*zn(t)*(1-.48*s)+(.5-r)*(.012-.009*s),-.026-s*(.42+.79*(.5+.5*on(e*7.45))),i*on(t)*(1-.48*s),s,t])}return n.finish()}var Z1=`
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
}`,J1=`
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
}`,xm;function vm(n,e,t){xm??=Y1();let i={t:e,beat:{value:0},daylight:t},s=new st({vertexShader:Z1,fragmentShader:J1,uniforms:i,side:It,transparent:!0,depthWrite:!1});s.forceSinglePass=!0;let r=new mt(xm,s);return r.scale.setScalar(n.L),{obj:r,pose(o,a,c,l,h,u){i.beat.value=u,r.rotation.set(.18*on(e.value*.4+n.seed),n.seed+.124*e.value,l+.08),r.position.set(o,900-a,c),r.renderOrder=600+Math.round(c)}}}var{PI:El,sin:gi,cos:ds,min:Nu,max:_m,sqrt:$1,abs:Fu}=Math,bm=2*El,an=G,Al=`
uniform vec4 habitat;
uniform vec2 tide;
float current(vec3 p,float seconds){
 float phase=p.x*.005-p.z*.0047+p.y*.002;
 return (.55+.87*tide.x)*(sin(phase+seconds*.76)+.34*sin(phase*1.7+seconds*1.29));
}`,Mm=`
uniform float t;
uniform vec4 conditions;
attribute vec4 bud;
`+Al+`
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
}`,K1=`
attribute vec3 aux,pigment,root;
varying vec3 P,N,C,A;
`+Mm+`
void main(){
 vec3 p=drift(position,root,maturity());
 P=p;N=normal;C=pigment;A=aux;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,j1=`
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
}`,Q1=`
attribute vec3 root;
attribute vec2 tint;
uniform float px;
uniform vec4 skyMix;
varying vec3 C;
varying float alpha;
`+Mm+`
void main(){
 float growth=maturity();
 vec3 p=drift(position,root,growth);
 float h=skyMix.z;
 float pulse=.81+.19*sin(t*1.06-p.y*.041+p.x*.022);
 alpha=(.48+.42*pulse)*h*growth;
 C=mix(vec3(.985,.28,.49),vec3(.084,.919,1.),tint.x);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p+vec3(0.,0.,1.),1.);
 gl_PointSize=max(1.,min(64.,px*tint.y*(.68+.32*pulse)*growth));
}`,eb=`
varying vec3 C;
varying float alpha;
void main(){
 vec2 d=gl_PointCoord*2.-1.;
 float r=dot(d,d);
 if(r>1.)discard;
 float falloff=max(0.,1.-r);
 gl_FragColor=vec4(C,alpha*(.31*falloff*falloff*falloff+.29*(1.-smoothstep(0.,.026,r))));
}`;function Sm(n,e,t,i,s,r,o,a,c){let l=new ei,h=[],u=[],d=[],m=[],x=[],g=[],p=[],f=[],S=[],v=31523;function y(){return v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296}function w(W){return new an((W>>16)/255,(W>>8&255)/255,(W&255)/255)}function T(W,Y,te,se,oe,Re,we,B,q,ee,ge=!1,J=-1){let ye=new Ao(Y,te,se),ze=w(we[0]),P=w(we[1]),Ue=we[2],Ee=.87+.23*y(),be=new an(0,0,1),xe=[];for(let Ke=0;Ke<=B;Ke++){let j=Ke/B,fe=ye.getPoint(j),Be=ye.getTangent(j);Fu(be.dot(Be))>.978&&(be=new an(1,0,0));let Fe=new an().crossVectors(Be,be).normalize();be=new an().crossVectors(Fe,Be).normalize();let I=Nu(1,Fu(fe.y-W.y)*W.x),M=ge?oe*(.76+.38*gi(j*El)+.24*gi(El*j*2.3))*(1-.956*j**13):oe+(Re-oe)*j,X=ze.clone().lerp(P,Nu(.999,.065+.9*I+.14*j)).multiplyScalar(Ee);xe.push({p:fe,side:Fe,front:be,size:M,tone:X,h:I})}return l.grid(B,q,Ue,(Ke,j)=>{let{p:fe,side:Be,front:Fe,size:I,tone:M,h:X}=xe[Math.round(Ke*B)],Q=j*bm,ie=fe.clone().addScaledVector(Be,I*ds(Q)).addScaledVector(Fe,I*gi(Q));return h.push(M.x,M.y,M.z),u.push(ee.x,W.y,W.z),g.push(Y.x,Y.y,Y.z,J),[ie.x,ie.y,ie.z,ge?Ke:Re<1?_m(X*.77,Ke):X*.77,j]}),(ge||Re<1.12&&y()<.43)&&(d.push(se.x,se.y,se.z),m.push(Ue,(ge?26:14)*(.75+y()*.5)),x.push(ee.x,W.y,W.z),p.push(Y.x,Y.y,Y.z,J)),ye}function E(W,Y,te){let{x:se,y:oe,z:Re}=W;l.grid(4,9,-1,(we,B)=>{let q=bm*B,ee=(we-.5)*El,ge=1+.18*ds(3*q+se)+.11*gi(5*q+oe+we*3),J=ds(ee)*ge,ye=se+Y*J*ds(q),ze=oe+te*(gi(ee)-.22+.17*J*ds(q*4+se)),P=.29+.17*gi(q*3+se)+we*.43;return h.push(.11+.25*P,.14+.16*P,.225+.15*P),u.push(se,oe,.002),g.push(se,oe,Re,-1),[ye,ze,Re+Y*.71*J*gi(q),we,B]})}function R(W,Y,te,se,oe,Re,we){let B=new an(1/se,900-Y,.089),q=new an(W,B.y,te);function ee(J,ye,ze,P,Ue,Ee){let be=(y()-.5)*.39,xe=J.clone().add(new an(gi(ye)*ze,ds(ye)*ze,(y()-.45)*ze*.43)),Ke=J.clone().lerp(xe,.54).add(new an(ds(ye)*be*ze,-gi(ye)*be*ze,(y()-.5)*.17*ze)),j=Ue===0,fe=j?.86*(Fu(xe.x*.077+xe.y*.119)%1)**2-.18:-1,Be=T(B,J,Ke,xe,P,j?.63:P*.72,Re,Ue>=2?4:3,Ue>1?5:4,q,!1,fe);if(j)return;let Fe=Ee*(.36+y()*.42);ee(xe,ye*.58+.21*oe+(y()-.52)*.44,ze*(.68+.14*y()),P*.729,Ue-1,-Ee),ee(Be.getPoint(.5+.24*y()),_m(-1.41,Nu(1.41,ye*.78+Fe)),ze*(.65+.24*y()),P*.67,Ue-1,Ee)}E(q,.145*se,.075*se);let ge=q.clone().add(new an(se*.115*oe,.137*se,3));T(B,q,q.clone().lerp(ge,.56),ge,se*.061,se*.029,Re,3,6,q);for(let J=-1;J<=1;J++)ee(ge,oe+.76*J,se*(J===0?.315:.286),se*.024,we,J<0?-1:1)}function b(W,Y,te,se,oe,Re,we){let B=new an(1/oe,900-Y,.11),q=new an(W,B.y,te);E(q,se*.88,se*.32);for(let ee=0;ee<Re;ee++){let ge=ee*2.39996,J=$1((ee+.33)/Re),ye=ds(ge)*se*J,ze=gi(ge)*se*J*.53,P=new an(W+.62*ye,B.y-1-.15*ze,te+ze),Ue=oe*(1.15-.51*J)*(.84+y()*.27),Ee=new an(W+ye+Ue*(.25-y()*.39),P.y+Ue,P.z+ze*.59),be=P.clone().lerp(Ee,.49).add(new an(Ue*(.38-y()*.66),0,Ue*.083));T(B,P,be,Ee,Ue*(.071+.064*y()),0,we,ee<8?6:7,6,q,!0,J>.81?(J-.82)*4-.17:-1)}}let _=[8858957,16755841,.04],C=[5580644,16427479,.24],D=[739666,6605997,.97],F=[8208697,16757858,.125];R(1464,595,74,143,-.38,_,3),b(411,715,236,29,57,10,C),b(1458,770,298,37,64,12,D),b(78,793,264,46,83,10,_),f.push(l.ix.length),S.push(d.length/3),R(137,539,93,101,.44,F,3),b(572,772,152,25,46,10,D),b(1247,746,256,25,42,9,_),b(1561,626,212,31,55,10,C),f.push(l.ix.length),S.push(d.length/3),R(38,694,247,112,.59,C,3),b(236,833,314,38,58,14,D),b(1344,836,320,32,60,13,C),b(1545,790,308,37,83,12,_),f.push(l.ix.length),S.push(d.length/3);let z=l.finish();z.setAttribute("pigment",new at(h,3)),z.setAttribute("root",new at(u,3)),z.setAttribute("bud",new at(g,4));let N={t:e,daylight:t,skyMix:i,conditions:s,px:r,habitat:o,tide:a,reef:{value:c}},O=new mt(z,new st({uniforms:N,vertexShader:K1,fragmentShader:j1,side:It}));O.renderOrder=3,n.add(O);let L=new kt;L.setAttribute("position",new at(d,3)),L.setAttribute("root",new at(x,3)),L.setAttribute("tint",new at(m,2)),L.setAttribute("bud",new at(p,4));let U=new Pi(L,new st({uniforms:N,vertexShader:Q1,fragmentShader:eb,transparent:!0,depthWrite:!1,blending:Ls}));return U.renderOrder=1150,n.add(U),(W,Y)=>{z.setDrawRange(0,f[W]),U.visible=Y>.003,L.setDrawRange(0,S[W])}}var Jr={value:1},aa={value:new G(1,.4,.5)},Tm=aa.value.clone(),zu={value:0},wm={value:0},ku={value:1},Yr=new ct(.35,.35,.18,.45),oa={value:Yr.clone()},Em=Yr.clone(),Zr={value:new Ze(.5,0)},Am=.5,Cm={value:new Ze(0,.22)},Rm=!1,Im=ku,Bu=n=>{};function Pm(n){Jr.value=n===0?0:n===2?2:1,Bu(Jr.value)}function Lm(n){Rm=[95,96,99].includes(n?.weather?.code)}function Vu(n){if(!n)return;let e=(i,s)=>Number.isFinite(i)?Math.max(0,Math.min(1,i)):s;Tm.set(e(n.quality,1),e(n.phyto,.4),e(n.algae,.5));let t=n.habitat;Em.set(e(t?.coral,Yr.x),e(t?.grass,Yr.y),e(t?.film,Yr.z),e(t?.plankton,Yr.w)),Am=e(t?.flow,.5)}var Ou=410228;function Ln(){return Ou=Math.imul(Ou,1664525)+1013904223>>>0,Ou/4294967296}var tb=`
varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,nb=`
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
}`;function ib(){let n=[],e=[];function t(r,o){let a=n.length/3,c=o.map(([l,h])=>new Ze(l,900-h));for(let l of c)n.push(l.x,l.y,r);for(let l of Po.triangulateShape(c,[]))e.push(...l.map(h=>h+a))}t(239,[[1117,786],[1148,771],[1154,760],[1170,756],[1172,747],[1188,744],[1200,730],[1218,725],[1220,710],[1241,702],[1261,688],[1297,684],[1326,763],[1326,859],[1226,859],[1213,821],[1173,810],[1144,810],[1144,800],[1116,795]]),t(72,[[0,519],[32,515],[68,512],[113,511],[116,490],[136,480],[174,481],[197,492],[239,490],[264,495],[294,489],[319,495],[348,509],[371,513],[401,525],[362,536],[317,555],[303,565],[334,569],[290,584],[244,590],[251,605],[300,617],[330,633],[313,671],[191,696],[0,696]]),t(168,[[0,655],[45,683],[112,707],[146,724],[163,754],[194,772],[223,798],[245,826],[267,858],[313,891],[316,900],[0,900]]),t(126,[[1220,786],[1264,754],[1284,748],[1324,747],[1344,733],[1368,718],[1438,715],[1393,690],[1481,678],[1530,648],[1581,641],[1600,629],[1600,900],[1250,900]]),t(51,[[1600,0],[1379,0],[1364,16],[1329,23],[1321,65],[1298,79],[1316,106],[1308,131],[1338,164],[1368,158],[1398,139],[1446,164],[1477,217],[1523,239],[1537,243],[1555,317],[1544,344],[1565,378],[1550,402],[1558,459],[1600,483]]);let i=new kt;i.setAttribute("position",new at(n,3)),i.setIndex(e);let s=new mt(i,new Rs({colorWrite:!1,side:It,depthWrite:!0}));return s.renderOrder=-990,s}async function Dm(n,e,t,i,s,r,o){let a=await new Do().loadAsync("reef.png");a.anisotropy=2;let c={image:{value:a},skyMix:i,focus:s,conditions:r,sunArc:o,t:e,daylight:t,quality:Jr,cellDensity:aa,flash:wm,habitat:oa},l=new mt(new An(1600.5,900.5),new st({vertexShader:tb,fragmentShader:nb,uniforms:c,depthWrite:!1}));l.position.set(800,450,-810),l.renderOrder=-1e3,n.add(l,ib());let h=Sm(n,e,t,i,r,ku,oa,Zr,a),u=0,d=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;l.onBeforeRender=()=>{let m=e.value,x=Math.min(.25,Math.max(.001,m-u));u=m;let g=1-Math.exp(-x*.54);aa.value.lerp(Tm,g),oa.value.lerp(Em,g),Zr.value.set(Zr.value.x+(Am-Zr.value.x)*g,i.value.z),ku.value=Im.value,Cm.value.set(s.value,.22+.37*(o.value.x-.5)),zu.value=r.value.z*.74+r.value.y*.26;let p=(m+39)%67;wm.value=!d&&Rm&&Jr.value>0&&p<2?Math.sin(p*Math.PI*.5)**3*r.value.y:0,h(Jr.value,i.value.z)}}function Um(n,e,t,i){Im=i;let s=new kt,r=[],o=[];for(let l=0;l<780;l++){let h=l%10===9,u=Math.floor(l/10)%5;r.push(h?[98,366,1173,1417,1504][u]+48*Ln():1600*Ln(),900*Ln(),h&&u===0?272+Ln()*154:-440+Ln()*830),o.push(Ln(),Ln(),h?1:l%13===0?2:0)}s.setAttribute("position",new at(r,3)),s.setAttribute("attr",new at(o,3));let a=new st({transparent:!0,depthWrite:!1,blending:Ls,uniforms:{t:e,daylight:t,px:i,cellDensity:aa,swell:zu,optics:Cm,habitat:oa,tide:Zr},vertexShader:`
 ${Al}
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
 }`}),c=new Pi(s,a);return c.frustumCulled=!1,c.renderOrder=1200,n.add(c),c}function Nm(n,e,t){let i=new ei,s=[],r=[],o=[],a=[[46,-10,31,192,95],[143,-7,16,80,58],[460,-12,23,84,80],[1274,-13,22,126,67],[1520,0,31,201,136],[1596,70,8,145,27],[973,-13,13,56,72]];for(let[h,u]of[[0,.55],[.55,.82],[.82,1]]){for(let[d,m,x,g,p]of a)for(let f=Math.floor(h*x);f<Math.floor(u*x);f++){let S=2*Ln()-1,v=d+S*p*.68,y=(.32+Ln()*.78)*g,w=(Ln()-.5)*y*.93,T=(.021+Ln()*.055)*y,E=Ln()*20,R=370+Ln()*32,b=Math.abs(S)**2*1.21-.58+.07*Math.sin(E);i.grid(10,3,E,(_,C)=>{let D=T*(.12+Math.pow(Math.sin(Math.PI*(.07+.925*_)),.56))*(1-.76*_**9);return r.push(y,Math.sin(E)*.38,w/y),o.push(v,m,b),[v+_*w+_*y*.125*Math.sin(E+_*3.75)+(C-.5)*D*(.73+.31*Math.cos(E+_*6)),m+y*_,R+Math.sin(C*Math.PI)*D*.23+_*8]})}s.push(i.ix.length)}let c=i.finish();c.setAttribute("stem",new at(r,3)),c.setAttribute("runner",new at(o,3));let l=new mt(c,new st({side:It,uniforms:{t:e,daylight:t,swell:zu,cellDensity:aa,habitat:oa,tide:Zr},vertexShader:`
 ${Al}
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
 }`}));Bu=h=>l.geometry.setDrawRange(0,s[h]),Bu(Jr.value),l.renderOrder=1,n.add(l)}var re=n=>document.getElementById(n),ln=document.body,jt=re("view"),hn=(n,e,t)=>Math.min(Math.max(n,e),t),Xi,ps,Vi,vi={value:0},yn={value:1},Ll={value:1},St=0,gt=0,Xu=1,ot=1,Et=1,Hn=800,Gn=450,Ut=1,Wn=800,Xn=450,Qt=-1,dt=[],et=[],Wi=new Gr,qi=!1,cn,Il,Fm;Pt.push(...zp);var Cl=0,Vn=0,Hi=[],xs="",zi=!1,Bi=0,ca=0,Dl=0,Xm,qm,Ym,Zm,ms=!1,Ks,qn=!1,ii,ti=null,Ju,Gt,Jm=0,ha=new wn,Zs=new wn,Ul=new wn,ni=-1;function $m(n){let e=et.findIndex(t=>t.id===n);e<0||(Ht(!1),dt[e].obj.visible||(ni=e,ys()),ua(e))}function sb(n){Jm=n.nest.id,Ht(!1),Gi(!1),Zs.visible=Ul.visible=ha.visible=!1,Gt.open(n,et)}function Km(n){Gt.end(),Zs.visible=Ul.visible=ha.visible=!0,Ht(),n&&(Ye.open(!0),si.openAlbum(Jm)),Ot()}var Rl=!1;function jm(){if(!Xi||!qi||Rl)return;let n=Gt.active?Gt.filename:"\u73CA\u745A\u6D45\u6E7E";Rl=!0,requestAnimationFrame(()=>{try{Xi.render(ps,Vi),jt.toBlob(e=>{if(Rl=!1,!e){Nt("\u7167\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");return}let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="\u6F6E\u6C50-"+n+"-"+new Date(Date.now()+288e5).toISOString().slice(0,19).replace(/[T:]/g,"-")+".png",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4),Nt("\u7167\u7247\u5DF2\u751F\u6210 \xB7 "+jt.width+" \xD7 "+jt.height)},"image/png")}catch{Rl=!1,Nt("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u8FD9\u5F20\u7167\u7247")}})}var si=tm(Fl,Nt,sb,(n,e,t,i)=>Ju(et.find(s=>s.id===n.id)||n,e,t,i),$m),Ye=im(n=>{Ye.open(!1),ua(n)},n=>dt[n]?.obj.visible,si),Om=!1,qu="",Yu=null,la=0,Dn=Ap({water:()=>Ye.water,animals:()=>et,wake:Ot,notify:Nt,portrait:n=>Ju(n,n.marking,["\u4ED4\u9C7C","\u5E7C\u9C7C"].includes(n.stage),n.genes),go(n){let e=Ye.water.life,t=Object.keys(e.fish).find(i=>e.fish[i].uid===n);t?$m(+t):e.young.some(i=>i.id===n)?Fl({type:"young",id:n}):Nt("\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\u6D45\u6E7E\uFF0C\u53EF\u5728\u65CF\u8C31\u67E5\u770B")},showNest:n=>{Ht(!1),Ye.open(!0),si.openAlbum(n)}});function Nl(n=null){Yu=n,re("lineButton").hidden=n===null}function Qm(){let n=Ye.water?.web;if(!n||!qn)return;let e=qn==="hunter",t=qn+":"+Ye.water.lastUpdate;if(t===qu)return;qu=t;let i=a=>Math.round(a*100)+"%";re("name").textContent=e?"\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C":"\u94F6\u9CDE\u5C0F\u9C7C\u7FA4",re("latin").textContent="\u7901\u95F4\u98DF\u7269\u7F51",re("mood").textContent=e?"\u6355\u98DF\u8005":"\u9975\u9C7C",re("which").textContent="\u8DDF\u968F\u79CD\u7FA4",re("switchShoal").textContent=e?"\u770B\u94F6\u9CDE\u9C7C\u7FA4":"\u770B\u730E\u9C7C";let s=document.createElement("strong");s.textContent=e?"\u730E\u9C7C\u4E30\u5EA6 "+i(n.hunters)+"\u3000\u6355\u98DF\u5F3A\u5EA6 "+i(n.hunt):"\u9975\u9C7C\u4E30\u5EA6 "+i(n.forage)+"\u3000\u8349\u7901\u5E87\u62A4 "+i(n.refuge);let r=e?"\u5B83\u6CBF\u9C7C\u7FA4\u8FB9\u7F18\u8FFD\u9010\u6389\u961F\u7684\u94F6\u9CDE\u5C0F\u9C7C\u3002\u5E38\u9A7B\u9C7C\u3001\u5E7C\u9C7C\u548C\u9C7C\u5375\u90FD\u4E0D\u5728\u5B83\u7684\u98DF\u8C31\u91CC\u3002":"\u5B83\u4EEC\u4EE5\u6D6E\u6E38\u751F\u7269\u4E3A\u98DF\uFF0C\u501F\u6D77\u8349\u548C\u73CA\u745A\u8EB2\u907F\u730E\u9C7C\u3002\u753B\u9762\u4E2D\u7684\u9C7C\u6570\u4F1A\u968F\u753B\u8D28\u8C03\u6574\u3002",o=document.createElement("small");o.textContent="\u6A21\u62DF\u79CD\u7FA4\uFF0C\u65E0\u4E2A\u4F53\u7F16\u53F7"+(n.lastCatch?" \xB7 \u6700\u8FD1\u6355\u98DF "+Vt(n.lastCatch):""),re("shoalInfo").replaceChildren(s,r,document.createElement("br"),o)}function Qr(n){Ht(!1),Gi(!1),qn=n,qu="",ln.classList.add("tracking"),re("card").classList.remove("lifted"),re("card").classList.add("shoalCard"),re("card").hidden=!1,Qm(),Ut=n==="hunter"?St<gt?2.1:3.18:St<gt?1.42:2.53,Ot()}function rb(){if(Om)return;Om=!0;let n=new URLSearchParams(location.search),e=s=>n.getAll(s).length===1?n.get(s):"",t=e("nest"),i=e("fish");if(e("shoal")==="hunter"||e("shoal")==="school")Qr(e("shoal"));else if(e("lab")==="1")Dn.compare();else if(e("archive")==="photos")Dn.gallery();else if(i&&/^-?[1-9][0-9]{0,12}$/.test(i))Dn.family(+i);else if(e("archive")==="1")Dn.family();else if(t&&/^[1-9][0-9]{0,14}$/.test(t)){let s=Ye.water.life,r=+t;if(Zo(s).some(o=>o.id===r))Ye.open(!0),si.openAlbum(r);else{let o=[...s.events].reverse().findIndex(c=>c.nest===r);if(o<0){Dn.family(void 0,r);return}Ye.open(!0),si.tab(!0);let a=re("lifeEvents").children[o];a&&(a.style.outline="2px solid #8feade",a.scrollIntoView({block:"center"}))}}}function eg(n,e,t){Ht(!1),Wn=n,Xn=e,Ut=t,kl()}re("coralView").onclick=()=>eg(1414,529,St<gt?2.05:2.85);re("grassView").onclick=()=>eg(121,771,St<gt?2.16:2.8);re("huntView").onclick=()=>Qr("school");re("seeHunter").onclick=()=>Qr("hunter");re("switchShoal").onclick=()=>Qr(qn==="hunter"?"school":"hunter");re("openPedigree").onclick=()=>Dn.family();re("openPhotos").onclick=Dn.gallery;re("testWater").onclick=()=>{Ye.water&&Dn.compare()};re("lineButton").onclick=()=>{Yu!==null&&Dn.family(Yu)};function Fl(n){Ht(!1),Gi(!1),ln.classList.add("tracking"),ti=n,si.observe(n),Nl(n.type==="young"?n.id:null),re("card").hidden=!1,Ut=n.type==="young"?4.15:hn(Math.min(St,gt)*.84/(ot*325),1.7,3.45),Ot()}function ob(){if(!ti)return;let n=ii.position(ti);if(!n){let e=Ye.water?.life?.young?.find(i=>i.nest===ti.id);if(ti.type==="nest"&&e){Fl({type:"young",id:e.id}),Nt("\u9C7C\u5375\u5DF2\u5B75\u5316\uFF0C\u6B63\u5728\u8DDF\u968F\u65B0\u751F\u4ED4\u9C7C");return}let t=ti.type==="nest"?"\u6C42\u5076\u7ED3\u675F\uFF0C\u4EB2\u9C7C\u6682\u7F13\u7E41\u6B96":"\u8FD9\u6761\u9C7C\u5DF2\u8FC1\u5F80\u5916\u7901";Ht(),Nt(t);return}Wn=n.x,Xn=n.y+Math.min(gt*.19,re("card").offsetHeight*.58)/(Ut*ot),re("card").classList.remove("lifted")}function km(n){if(Qt>=0&&Ye.water){let e=et[Qt]?.id;Ye.water.life.fish[e]?.uid!==n.life.fish[e]?.uid&&(Ht(),Nt("\u6D45\u6E7E\u8FCE\u6765\u65B0\u4E00\u4EE3\uFF0C\u53EF\u5728\u5BB6\u65CF\u76F8\u518C\u67E5\u770B"))}ii.update(n.life,et),si.update(n,ms);for(let e=0;e<et.length;e++){let t=et[e],i=n.life.fish[t.id];i&&(t.genes=i.genes,Wo(dt[e],i,n.life.now))}}function Bm(n){fm(n),Lm(n)}var tg=n=>n.k>=9?Vp(n,vi,yn,bl):n.k===8?vm(n,vi,yn):Ur(n,vi,yn);function ys(){let n=0,e=ni>=0&&!gl(et[ni],ni,Ys())?et.findIndex((t,i)=>t.k===et[ni].k&&gl(t,i,Ys())):-1;dt.forEach((t,i)=>{t.obj.visible=i!==e&&(i===ni||gl(et[i],i,Ys())),t.obj.visible&&n++}),ii.setLevel(Ys()),re("count").textContent="18 \u7C7B \xB7 "+n+" \u4E2A"+(ii.count?" + "+ii.count+" \u5C3E\u5B50\u4EE3":""),Qt>=0&&(re("next").hidden=Ml()||et.filter((t,i)=>t.k===et[Qt].k&&dt[i].obj.visible).length<2),Pm(qr()),Xm.geometry.setDrawRange(0,[300,540,780][qr()])}function eo(){xs="",Nt(),ln.classList.remove("aiming");for(let n of["feed","tap","wave"])re(n).setAttribute("aria-pressed","false")}function Ol(){zi=!1,re("tour").setAttribute("aria-pressed","false"),re("tourCaption").hidden=!0,yi=-1}function Hu(n){let e=xs===n;Ye.open(!1),ki(),Ol(),eo(),!(e||!ms)&&(xs=n,re(n).setAttribute("aria-pressed","true"),ln.classList.add("aiming"),Nt(n==="wave"?"\u70B9\u4E00\u4E0B\u9C7C\u7FA4\u9644\u8FD1\uFF0C\u5411\u5B83\u4EEC\u62DB\u624B":n==="tap"?"\u70B9\u4E00\u4E0B\u6C34\u9762\uFF0C\u8F7B\u6572\u7F38\u58C1":"\u70B9\u4E00\u4E0B\u6C34\u9762\uFF0C\u6492\u4E0B\u9C7C\u98DF",0),Ot())}async function ab(n){let e=xs,t=hn(Hn+(n.clientX-St/2)/(ot*Et),0,1600),i=hn(Gn+(n.clientY-gt/2)/(ot*Et),0,900);eo(),e==="tap"&&cm()&&!Jp(n.clientX/St*2-1)&&Nt("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u6572\u51FB\u58F0");try{let s=await fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:e,x:t,y:i,tier:Ys()})});if(s.status===429)Nt("\u7A0D\u7B49\u7247\u523B\uFF0C\u8BA9\u9C7C\u7FA4\u7F13\u4E00\u7F13");else if(s.status===409&&e==="feed")Nt("\u6D45\u6E7E\u6B63\u5728\u6362\u6C34\u589E\u6C27\uFF0C\u6C34\u8D28\u6062\u590D\u540E\u518D\u6295\u5582");else if(!s.ok)Nt("\u4E92\u52A8\u672A\u751F\u6548\uFF0C\u8BF7\u68C0\u67E5\u6816\u5C9B\u767B\u5F55\u72B6\u6001");else if(e==="wave"){let{count:r}=await s.json();Nt(r?r+" \u6761\u9C7C\u6CE8\u610F\u5230\u4E86\u4F60":"\u9644\u8FD1\u6CA1\u6709\u9C7C\u56DE\u5E94\uFF0C\u8BD5\u8BD5\u9760\u8FD1\u6E38\u52A8\u7684\u9C7C\u7FA4")}}catch{Nt("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u4E92\u52A8\u672A\u9001\u8FBE")}}var zm=["nest",9,"silver",1,"fan",8,"pearl",10,"grass",3,11,0,12,6,4,14,2,16,7],yi=-1,$u=0,Js=!0;try{Js=localStorage.getItem("tide-subtitles")!=="0"}catch{}function Vm(n){let e=Ye.water?.life,t=(r,o)=>dt[o]?.obj.visible,i=n==="pearl"?et.findIndex((r,o)=>t(r,o)&&e?.fish[r.id]?.genes?.rare):-1;if(i>=0)return i;let s=[];for(let r=0;r<et.length;r++)t(et[r],r)&&et[r].k===n&&s.push(r);return s[$u%s.length]??-1}function cb(n){if(!zi||!dt.length)return;Bi+=n,Bi>22&&(Bi=0,ca=(ca+1)%zm.length,yi=-1,ca||$u++);let e=zm[ca],t=Ye.water?.life,i=t?.nests.find(x=>x.laid<=t.now),s=t?.young[0],r=hn(Math.min(Bi/6,(22-Bi)/5),0,1),o=r*r*(3-2*r),a=800,c=450,l=1.35,h="",u="";if(e==="nest"&&(i||s)){let x=i||s;a=x.x,c=x.y-(i?10:55),l=St<gt?1.9:3.05,h=i?"\u5B88\u5728\u5375\u65C1":"\u65B0\u751F\u7684\u6D45\u6E7E",u=i?"\u7B2C "+x.id+" \u7A9D \xB7 "+x.count+" \u679A"+Pt[x.k][0]+"\u5375":"\u7B2C "+x.nest+" \u7A9D \xB7 "+Pt[x.k][0]+"\u5E7C\u9C7C"}else if(e==="silver")a=Ks.x,c=330,l=St<gt?1.28:2.12,h="\u94F6\u9CDE\u6C34\u9053",u="\u7559\u610F\u9C7C\u7FA4\u8FB9\u7F18\u7684\u8FFD\u9010";else if(e==="fan"||e==="grass"){let x=e==="fan";a=x?1414:128,c=x?529:772,l=St<gt?1.77:2.36,a+=Math.sin(Bi*.16)*26,h=x?"\u6D77\u6247\u7901":"\u6D77\u8349\u6E7E",u=x?"\u679D\u68A2\u968F\u6D77\u6D41\u8212\u5C55":"\u6C14\u6CE1\u6B63\u4ECE\u6D77\u8349\u95F4\u5347\u8D77"}else{(yi<0||!dt[yi]?.obj.visible)&&(yi=Vm(e==="nest"?2:e),yi<0&&(yi=Vm(6)));let x=dt[yi],g=et[yi];if(!x||!g)return;let p=t?.fish[g.id],f=x.obj;a=f.position.x,c=900-f.position.y,l=hn(Math.min(St*.37,gt*.34)/(ot*g.L),1.15,2.6),h=Ye.water.names?.[g.id]||Pt[g.k][0],u=(p?.genes?.rare?"\u73CD\u73E0\u5F02\u8272 \xB7 ":p?"\u7B2C "+p.generation+" \u4EE3 \xB7 ":"")+Pt[g.k][1]}Wn=a,Xn=c,Ut=1+(l-1)*o;let d=re("tourCaption"),m=Js&&Bi>4&&Bi<12;d.hidden===m&&(d.hidden=!m),m&&re("tourTitle").textContent!==h&&(re("tourTitle").textContent=h),m&&re("tourDesc").textContent!==u&&(re("tourDesc").textContent=u)}function gs(n=""){re("warning").textContent=n,re("warning").hidden=!n}function Ot(){ln.classList.remove("quiet"),clearTimeout(Fm),Fm=setTimeout(()=>{re("catalog").hidden&&re("settings").hidden&&re("ecoPanel").hidden&&!xs&&ln.classList.add("quiet")},4500)}function jr(){St=innerWidth,gt=innerHeight,Xu=Math.min(window.devicePixelRatio||1,Math.sqrt(hm()/(St*gt)),2)*Du(),Xi.setDrawingBufferSize(St,gt,Xu),ot=Math.max(St/1600,gt/900)}function lb(){let n=St/(2*Et*ot),e=gt/(2*Et*ot);Hn=hn(Hn,n,1600-n),Gn=hn(Gn,e,900-e),Vi.left=Hn-n,Vi.right=Hn+n,Vi.top=900-Gn+e,Vi.bottom=900-Gn-e,Vi.updateProjectionMatrix(),Ll.value=Et*ot*Xu,ap(Ll.value)}function kl(){let n=St/(2*Ut*ot),e=gt/(2*Ut*ot);Wn=hn(Wn,n,1600-n),Xn=hn(Xn,e,900-e)}function $r(n,e=St/2,t=gt/2){Ol(),ki();let i=hn(n,1,4.5);Qt===-1&&(Wn+=(e-St/2)*(1/Ut-1/i)/ot,Xn+=(t-gt/2)*(1/Ut-1/i)/ot),Ut=i,kl(),Ot()}function Gu(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):ln.requestFullscreen?ln.requestFullscreen().catch(()=>gs("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")):ln.webkitRequestFullscreen?ln.webkitRequestFullscreen():(gs("\u8BF7\u7528\u6D4F\u89C8\u5668\u7684\u5168\u5C4F\u6A21\u5F0F\u89C2\u770B"),setTimeout(()=>gs(),3200))}function Gi(n){Ye.open(!1),ki(),eo(),n&&!re("list").childElementCount&&hb(),re("catalog").hidden=!n,ln.classList.toggle("browsing",n),Ot()}function Ht(n=!0){ni>=0&&(ni=-1,ys()),qn=!1,ti=null,re("card").classList.remove("shoalCard"),Nl(),si.end(),Ye.open(!1),Ye.selected(-1),Ol(),ki(),eo(),Qt=-1,ln.classList.remove("tracking"),re("card").hidden=!0,n&&(Ut=1,Wn=800,Xn=450),Ot()}function ua(n){if(n<0||!dt[n])return;ni>=0&&n!==ni&&(ni=-1,ys()),qn=!1,ti=null,re("card").classList.remove("shoalCard"),Nl(),si.end(),Ol(),Gi(!1),Qt=n,ln.classList.add("tracking");let e=et[n],t=e.k,i=Pt[t];re("name").textContent=i[0],re("latin").textContent=i[1],re("desc").textContent=i[2];let s=et.filter((r,o)=>r.k===t&&dt[o].obj.visible);re("next").hidden=Ml()||s.length===1,re("which").textContent=re("next").hidden?"\u8DDF\u968F\u4E2D":"\u8DDF\u968F\u4E2D  \xB7  "+(s.indexOf(e)+1)+" / "+s.length,Ye.selected(n),Nl(Ye.water?.life.fish[e.id]?.uid??null),re("card").hidden=!1,Ut=hn(Math.min(St*.35,gt*.32)/(ot*e.L),1.58,4.35),Ot()}function hb(){Xi.setDrawingBufferSize(192,132,1),Xi.setClearColor(0,0);for(let n=0;n<Pt.length;n++){let e=new is,t=new Li(-.68,.68,.47,-.47,.1,4400);t.position.set(0,0,1900);let s=tg({k:n,L:1,seed:.55});s.pose(0,900,122,0,0,.09,n===10?.65:n===9?.45:n===12?.89:0,.23),s.obj.position.set(n===13?-.14:n===10?.18:0,n===8?.17:n===3?-.09:0,0),s.obj.scale.setScalar({8:.64,3:.94,9:1.03,10:.87,11:.86,13:.81,15:.9}[n]||1.07),e.add(s.obj),Xi.render(e,t);let r=new Image;r.alt="",r.src=jt.toDataURL("image/png");let o=document.createElement("button");o.append(r,document.createTextNode(Pt[n][0])),re("list").appendChild(o),o.onclick=()=>{let a=1/0,c=-1;et.forEach((l,h)=>{if(l.k!==n||!dt[h].obj.visible)return;let u=dt[h].obj.position,d=Math.abs(u.x-800)+Math.abs(u.y-450)*.65-u.z*.2;d<a&&(a=d,c=h)}),ua(c)},s.obj.material.dispose()}for(let[n,e]of[["hunter","\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C"],["school","\u94F6\u9CDE\u5C0F\u9C7C\u7FA4"]]){let t=document.createElement("button"),i=document.createElement("small");t.className="podLink",i.textContent="\u98DF\u7269\u7F51 \xB7 \u8DDF\u968F\u79CD\u7FA4 \u203A",t.append(e,i),t.onclick=()=>Qr(n),re("list").append(t)}jr()}function ng(){if(document.hidden)return;let n=new EventSource("./live");cn=n,n.addEventListener("lagoon",e=>{if(n!==cn)return;let t=JSON.parse(e.data);Wi=new Gr(t.dt*1e3),et=t.fish,yi=-1,Cl=t.tickBase||0,Bm(t.sky),Hi=t.events,ms=t.canTouch,re("feed").hidden=re("tap").hidden=re("wave").hidden=!ms,re("hoverOption").hidden=!ms||!matchMedia("(any-hover: hover)").matches,!ms&&xs&&eo();for(let i of dt)ha.remove(i.obj),i.obj.material.dispose();dt=et.map(i=>{let s=tg(i);return ha.add(s.obj),s}),km(t.eco),re("foodLeft").hidden=!0,ys(),Ye.initial(et,t.eco,t.behavior),Vu(t.eco),Ks.sync(t.eco,Vn,!0)}),n.addEventListener("sky",e=>{n===cn&&Bm(JSON.parse(e.data))}),n.addEventListener("ecology",e=>{if(n!==cn)return;let t=JSON.parse(e.data),i=ii.count;if(!Gt.active&&Ye.water){let s=t.life.events.at(-1);s&&s.at>Ye.water.life.now?Dn.request("\u7B2C "+s.nest+" \u7A9D \xB7 "+s.type+"\u65F6\u7684\u6D45\u6E7E"):t.web.captures>Ye.water.web.captures&&(la=performance.now()+1850)}km(t),Ye.readings(t),Vu(t),Ks.sync(t,Vn),ii.count!==i&&ys()}),n.addEventListener("names",e=>{if(n!==cn||!Ye.water)return;let t={...Ye.water,names:JSON.parse(e.data)};si.update(t,ms),Ye.readings(t)}),n.addEventListener("behavior",e=>{n===cn&&Ye.movement(JSON.parse(e.data))}),n.addEventListener("bites",e=>{if(n===cn)for(let{serial:t,bite:i}of JSON.parse(e.data)){let s=Hi.find(r=>r.serial===t);s&&!s.bites.some(r=>r.i===i.i)&&s.bites.push(i)}}),n.addEventListener("wave",e=>{if(n!==cn||Gt.active||document.hidden)return;$s=JSON.parse(e.data),$s.until=performance.now()+1750;let t=re("greeting");t.hidden=!1;for(let i of t.getAnimations({subtree:!0}))i.currentTime=0}),n.addEventListener("action",e=>{if(n!==cn)return;let t=JSON.parse(e.data);t.type==="feed"&&t.ids.length===0&&Nt("\u9644\u8FD1\u7684\u9C7C\u5DF2\u5403\u9971\uFF0C\u6B8B\u9975\u4F1A\u8FDB\u5165\u5206\u89E3\u5FAA\u73AF"),Hi=Hi.filter(i=>i.expires>t.start&&(t.type==="feed"||i.type!=="tap")).concat(t)}),n.onmessage=e=>{if(n!==cn)return;let t=atob(e.data),i=new Uint8Array(t.length);for(let r=0;r<i.length;r++)i[r]=t.charCodeAt(r);let s=Array.from(new Float32Array(i.buffer));Wi.frames.length&&s[0]+Cl<Wi.frames.at(-1).packet[0]-4194304&&(Cl+=8388608),s[0]+=Cl,s.length===1+dt.length*8&&(qi||(qi=!0,gs(),clearTimeout(Il),ln.classList.add("ready"),Ot(),rb()),Wi.push(s,performance.now()))},n.onerror=async()=>{if(!(n!==cn||document.hidden)){qi=!1,gs("\u6B63\u5728\u91CD\u8FDE\u6816\u5C9B\u2026");try{let e=await fetch("./health",{cache:"no-store"});if(e.status===401||e.status===403){n.close(),location.replace("/");return}}catch{}n.readyState===2&&setTimeout(()=>{cn===n&&ng()},2400)}}}var Pl=0,Wu=0,Kr=0,Zu=0,$s=null;function ig(n){if(document.hidden){Kr=0;return}Kr=requestAnimationFrame(ig);let e=Qp(n,Dl,qs());if(!e)return;Dl=e,qi&&lm(n)&&(jr(),ys());let t=Pl?hn((n-Pl)/1e3,0,.1):0;if(Pl=n,vi.value=(n-Zu)*.001,Wi.frames.length){let r=Wi.read(n,qs());if(Vn=r[0],Hi.length){Hi=Hi.filter(c=>c.expires>Vn);let o=0;for(let c of Hi)if(c.type==="feed"){let l=0;for(let h of c.bites||[])if(Vn>=h.at&&l++,Vn>=h.at&&Vn-h.at<5){let u=dt[et.findIndex(d=>d.id===h.by)];u&&(u.lastBite=h.at)}o+=ml-l}let a=re("foodLeft");a.hidden=!o,o&&a.textContent!==String(o)&&(a.textContent=String(o))}for(let o=0;o<dt.length;o++){if(!dt[o].obj.visible)continue;if(dt[o].lastBite){let c=dt[o],l=hn((Vn-c.lastBite)/5,0,1);c.obj.material.uniforms.gulp.value=Math.sin(l*Math.PI),l===1&&(c.lastBite=0)}let a=o*8+1;dt[o].pose(r[a],r[a+1],r[a+2],r[a+3]%(2*Math.PI),r[a+4],r[a+5]%(200*Math.PI),r[a+6],r[a+7])}ii.animate(Vn,ti)}if(Gt.active){let r=Gt.draw(t,St,gt,ot);Wn=r.x,Xn=r.y,Ut=r.z}else{if(Ks.move(Vn,qr(),t),qn){let r=Ks.focus(qn);r&&(Wn=r.x,Xn=r.y+Math.min(gt*.22,re("card").offsetHeight*.6)/(Ut*ot)),Qm()}ob(),cb(t)}if(Qt!==-1&&dt[Qt]){let r=dt[Qt].obj;Wn=r.position.x;let o=re("card"),a=900-r.position.y>(o.classList.contains("lifted")?637:687);o.classList.toggle("lifted",a);let c=Math.min(o.offsetHeight*.58,gt*.21)/(Ut*ot);Xn=900-r.position.y+(a?-c:c)}kl();let i=1-Math.exp(-t*(Gt.active?8:zi?.89:Qt===-1?6:3.7));Et+=(Ut-Et)*i,Hn+=(Wn-Hn)*i,Gn+=(Xn-Gn)*i;let s=Math.round(Et*10)/10+"\xD7";if(re("home").textContent!==s&&(re("home").textContent=s),lb(),$s){let r=re("greeting");n>=$s.until||Gt.active?($s=null,r.hidden=!0):r.style.transform="translate("+(St*.5+($s.x-Hn)*ot*Et)+"px,"+(gt*.5+($s.y-Gn)*ot*Et)+"px)"}if(Wi.frames.length&&(gm(t,yn,Et),Gt.active?yn.value=Math.max(.88,yn.value):(qm(Vn,Hi,dt,et,Ml()),Ym(dt,et,qr()),Zm(Vn,dt,et,Ye.states,qr(),t))),Xi.render(ps,Vi),!Gt.active&&qi){if(la&&n>la&&(la=0,Dn.request("\u94F6\u9CDE\u6C34\u9053 \xB7 \u6355\u98DF\u65F6\u7684\u6D45\u6E7E")),!la&&n>Hm){Hm=n+12e4;let o=Object.values(Ye.states).find(a=>/护卵|求偶|结伴并游/.test(a.mode));o&&Dn.request(o.mode+"\u65F6\u7684\u6D45\u6E7E")}Dn.capture(jt)}}var Hm=9e3,xi=new Map,fs=0;function Gm(){let[n,e]=Array.from(xi.values());return Math.hypot(n.x-e.x,n.y-e.y)}function Wm(n){return Ks.hit(Hn+(n.clientX-St/2)/(ot*Et),Gn+(n.clientY-gt/2)/(ot*Et),(n.pointerType==="touch"?18:11)/(ot*Et))}function ub(){$p(()=>Wi),um((o=!0)=>{o&&Ht(),Dl=0,jr(),ys(),ki(!0)},Ot,()=>{Ye.open(!1),eo()}),re("habitat").onclick=()=>{let o=re("ecoPanel").hidden;Ht(!1),Gi(!1),Ye.open(o),Ot()},re("familyBack").onclick=()=>{Ht(),Ye.open(!0),si.tab(!0),Ot()},re("closeEco").onclick=()=>{Ye.open(!1),Ot()},re("bioDetails").ontoggle=()=>{Ot()},re("wave").onclick=()=>Hu("wave"),re("feed").onclick=()=>Hu("feed"),re("tap").onclick=()=>Hu("tap");let n=re("titles");n.setAttribute("aria-checked",String(Js)),n.onclick=()=>{Js=!Js,n.setAttribute("aria-checked",String(Js));try{localStorage.setItem("tide-subtitles",Js?"1":"0")}catch{}},re("tour").onclick=()=>{let o=!zi;Ht(),zi=o,Bi=0,ca=0,$u=0,re("tour").setAttribute("aria-pressed",String(zi)),zi&&Nt("\u81EA\u52A8\u5DE1\u6E38\u4E2D \xB7 \u8F7B\u89E6\u753B\u9762\u5373\u53EF\u505C\u6B62")},re("album").onclick=()=>{Ht(!1),Gi(!0)},re("dismiss").onclick=()=>Gi(!1),re("screen").onclick=Gu,re("snapshot").onclick=jm,re("out").onclick=()=>$r(Ut/1.4),re("in").onclick=()=>$r(Ut*1.4),re("home").onclick=()=>Ht(),re("next").onclick=()=>{for(let o=1;o<=et.length;o++){let a=(o+Qt)%et.length;if(dt[a].obj.visible&&et[a].k===et[Qt].k){ua(a);return}}},re("stop").onclick=()=>Ht(),addEventListener("resize",jr),addEventListener("keydown",o=>{if(!re("soundings").open){if(o.target===re("nick")){o.key==="Escape"&&(re("renameForm").hidden=!0);return}if(Gt.active){o.key==="Escape"&&Km(!0),o.key===" "&&!(o.target instanceof HTMLButtonElement)&&(o.preventDefault(),Gt.toggle()),o.key.toLowerCase()==="f"&&Gu();return}Ot(),o.key==="Escape"&&(re("ecoPanel").hidden?re("catalog").hidden?re("settings").hidden?Ht():ki():Gi(!1):Ye.open(!1)),o.key.toLowerCase()==="f"&&Gu(),(o.key==="+"||o.key==="=")&&$r(Ut*1.35),o.key==="-"&&$r(Ut/1.35)}});let e=!1,t,i=-1/0;try{e=localStorage.getItem("tide-curiosity")==="1"}catch{}let s=re("curious");s.setAttribute("aria-checked",String(e)),s.onclick=()=>{e=!e,s.setAttribute("aria-checked",String(e));try{localStorage.setItem("tide-curiosity",e?"1":"0")}catch{}};let r=()=>e&&ms&&qi&&!document.hidden&&!zi&&!xs&&!Gt.active&&Qt<0&&!ti&&!qn&&!xi.size&&re("catalog").hidden&&re("ecoPanel").hidden&&re("settings").hidden;jt.addEventListener("pointermove",o=>{if(clearTimeout(t),o.pointerType!=="mouse"||o.buttons||!r()||performance.now()-i<12e3)return;let{clientX:a,clientY:c}=o;t=setTimeout(()=>{if(!r()||document.elementFromPoint(a,c)!==jt)return;let l=hn(Hn+(a-St/2)/(ot*Et),0,1600),h=hn(Gn+(c-gt/2)/(ot*Et),0,900);i=performance.now(),fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"hover",tier:Ys(),x:l,y:h})}).catch(()=>{})},1400)});for(let o of["pointerleave","pointerdown","wheel"])jt.addEventListener(o,()=>clearTimeout(t));jt.addEventListener("wheel",o=>{o.preventDefault(),!Gt.active&&$r(Ut*Math.exp(-.0019*o.deltaY),o.clientX,o.clientY)},{passive:!1}),jt.addEventListener("pointerdown",o=>{if(!Gt.active){if(re("ecoPanel").hidden||(Ye.open(!1),Ot()),!re("settings").hidden){ki(),Ot(),fs=25;return}if(zi){Ht(),fs=25;return}jt.setPointerCapture(o.pointerId),xi.set(o.pointerId,{x:o.clientX,y:o.clientY,pod:Wm(o)}),fs=0,xi.size===2&&(Wu=Gm(),fs=20),Ot()}}),addEventListener("pointermove",o=>{Ot();let a=xi.get(o.pointerId);if(!a)return;let c=o.clientX-a.x,l=o.clientY-a.y;if(a.x=o.clientX,a.y=o.clientY,fs+=Math.hypot(c,l),xi.size===2){let h=Gm();$r(Ut*h/Math.max(1,Wu)),Wu=h,fs=30}else fs>4&&Qt===-1&&!qn&&(Wn-=c/(ot*Et),Xn-=l/(ot*Et),kl())}),jt.addEventListener("pointercancel",o=>xi.delete(o.pointerId)),jt.addEventListener("pointerup",o=>{let a=xi.get(o.pointerId);if(xi.delete(o.pointerId),!a||Gt.active||xi.size||fs>6)return;if(!re("catalog").hidden){Gi(!1);return}if(xs){ab(o);return}if(!ii)return;let c=ii.hit(Hn+(o.clientX-St/2)/(ot*Et),Gn+(o.clientY-gt/2)/(ot*Et),15/(ot*Et));if(c){Fl(c);return}let l=1,h=-1;dt.forEach(({obj:d},m)=>{if(!d.visible)return;let x=(d.position.x-Hn)*ot*Et+St/2,g=(900-Gn-d.position.y)*ot*Et+gt/2,p=d.scale.x*ot*Et,f=Math.hypot((x-o.clientX)/Math.max(17,p*.51),(g-o.clientY)/Math.max(16,p*(et[m].k===8?.69:et[m].k===11?.54:.3)));f<l&&(h=m,l=f)});let u=a.pod||Wm(o);u&&u.score<l?Qr(u.kind):h>=0?ua(h):(Qt>=0||ti||qn)&&Ht()}),jt.addEventListener("webglcontextlost",o=>{o.preventDefault(),gs("\u753B\u9762\u6062\u590D\u4E2D\u2026")}),jt.addEventListener("webglcontextrestored",()=>location.reload())}async function db(){Xi=new rl({canvas:jt,alpha:!0,antialias:!0,powerPreference:"low-power"}),ps=new is,Vi=new Li(0,1600,900,0,.1,4e3),Vi.position.z=1500;let n=Dm(ps,vi,yn,vl,Lu,_l,Uu);jr(),Nm(ps,vi,yn),Xm=Um(ps,vi,yn,Ll),ps.add(Zs,ha,Ul),Ks=Dp(Zs,yn),Ju=Bp(Xi),Gt=kp(ps,yn,Km,jm),qm=Yp(Zs,bl,Ll),Ym=Zp(Zs,vi,yn),Zm=sm(Zs,vi,yn),ii=dl(Ul,vi,yn),ub(),await n;function e(){cn?.close(),cn=null,qi=!1,Wi=new Gr,cancelAnimationFrame(Kr),Kr=0,Sl(!1),clearTimeout(Il)}function t(){document.hidden||(cn||ng(),Kr||(performance.now()-Zu>72e5&&(Zu=performance.now()),sa(),jr(),ys(),Pl=Dl=0,Kr=requestAnimationFrame(ig)),Sl(!0),clearTimeout(Il),Il=setTimeout(()=>{qi||gs("\u6B63\u5728\u8FDE\u63A5\u5C0F\u4E3B\u673A\u2026")},6100))}document.addEventListener("visibilitychange",()=>document.hidden?e():t()),addEventListener("pagehide",e),addEventListener("pageshow",i=>{i.persisted&&t()}),t()}db().catch(n=>{console.error(n),ln.classList.add("ready"),gs("\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u6216\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
